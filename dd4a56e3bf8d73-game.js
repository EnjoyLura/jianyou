(()=>{var Lu=0,zl=1,Du=2;var mo=1,Nu=2,Mr=3,us=0,vn=1,lt=2,As=0,br=1,Es=2,Bl=3,kl=4,Uu=5;var Cs=100,Fu=101,Ou=102,zu=103,Bu=104,ku=200,Vu=201,Gu=202,Hu=203,Vl=204,Gl=205,Wu=206,Xu=207,qu=208,Yu=209,Zu=210,Ju=211,$u=212,Ku=213,ju=214,ga=0,xa=1,va=2,hr=3,ya=4,_a=5,Ma=6,ba=7,go=0,Qu=1,ef=2,yi=0,Hl=1,Wl=2,Xl=3,ql=4,Yl=5,Zl=6,Jl=7;var $l=300,Rs=301,Sr=302,qa=303,Ya=304,sn=1e3,pi=1001,Vi=1002,$t=1003,tf=1004;var xo=1005;var ot=1006,Za=1007;var on=1008;var fn=1009,Kl=1010,jl=1011,wr=1012,Ja=1013,yn=1014,En=1015,_n=1016,$a=1017,Ka=1018,Is=1020,Ql=35902,eh=35899,th=1021,nh=1022,Mn=1023,Gi=1026,qi=1027,bn=1028,ja=1029,fs=1030,Qa=1031;var ec=1033,vo=33776,yo=33777,_o=33778,Mo=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,cc=37488,lc=37489,bo=37490,hc=37491,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,xc=37814,vc=37815,yc=37816,_c=37817,Mc=37818,bc=37819,Sc=37820,wc=37821,Tc=36492,Ac=36494,Ec=36495,Cc=36283,Rc=36284,So=36285,Ic=36286;var Xr=2300,Sa=2301,pa=2302,Il=2303,Pl=2400,Ll=2401,Dl=2402;var nf=3200;var wo=0,sf=1,Yi="",On="srgb",qr="srgb-linear",Yr="linear",ft="srgb";var ma=7680;var rf=519,of=512,af=513,cf=514,Ps=515,lf=516,hf=517,ih=518,sh=519,rh=35044,_i=35048,To=35040;var oh="300 es",Yn=2e3,ur=2001;function mp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=Zr("canvas");return i.style.display="block",i}var tu={},fr=null;function Jr(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function ff(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=ff(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=ff(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gr(...i){let e=i.join(" ");e in tu||(tu[e]=!0,Oe(...i))}function df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pf={[ga]:ga,[va]:Ma,[ya]:ya,[hr]:_a,[xa]:xa,[Ma]:va,[ba]:ba,[_a]:hr},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,Hr=Math.PI/180,dr=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function ah(i,e){return(i%e+e)%e}function xp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vp(i,e,t){return i!==e?(t-i)/(e-i):0}function Wr(i,e,t){return(1-t)*i+t*e}function yp(i,e,t,n){return Wr(i,e,1-Math.exp(-t*n))}function _p(i,e=1){return e-Math.abs(ah(i,e*2)-e)}function Mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wp(i,e){return i+Math.random()*(e-i)}function Tp(i){return i*(.5-Math.random())}function Ap(i){i!==void 0&&(nu=i);let e=nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ep(i){return i*Hr}function Cp(i){return i*dr}function Rp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ch(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),c=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,h*f,h*c,a*l);break;case"YZY":i.set(h*c,a*u,h*f,a*l);break;case"ZXZ":i.set(h*f,h*c,a*u,a*l);break;case"XZX":i.set(a*u,h*g,h*d,a*l);break;case"YXY":i.set(h*d,a*u,h*g,a*l);break;case"ZYZ":i.set(h*g,h*d,a*u,a*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lh(i,e){if(e.constructor===Float32Array)return i;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hh(i,e){if(e.constructor===Float32Array)return i;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ls={DEG2RAD:Hr,RAD2DEG:dr,generateUUID:ds,clamp:et,euclideanModulo:ah,mapLinear:xp,inverseLerp:vp,lerp:Wr,damp:yp,pingpong:_p,smoothstep:Mp,smootherstep:bp,randInt:Sp,randFloat:wp,randFloatSpread:Tp,seededRandom:Ap,degToRad:Ep,radToDeg:Cp,isPowerOfTwo:Rp,ceilPowerOfTwo:Ip,floorPowerOfTwo:ch,setQuaternionFromProperEuler:Pp,normalize:hh,denormalize:lh},Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],c=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||h!==c||l!==d||u!==g){let m=h*c+l*d+u*g+f*v;m<0&&(c=-c,d=-d,g=-g,v=-v,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);x=Math.sin(x*y)/w,a=Math.sin(a*y)/w,h=h*x+c*a,l=l*x+d*a,u=u*x+g*a,f=f*x+v*a}else{h=h*x+c*a,l=l*x+d*a,u=u*x+g*a,f=f*x+v*a;let y=1/Math.sqrt(h*h+l*l+u*u+f*f);h*=y,l*=y,u*=y,f*=y}}e[t]=h,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],l=n[s+2],u=n[s+3],f=r[o],c=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*f+h*d-l*c,e[t+1]=h*g+u*c+l*f-a*d,e[t+2]=l*g+u*d+a*c-h*f,e[t+3]=u*g-a*f-h*c-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),c=h(n/2),d=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=c*u*f+l*d*g,this._y=l*d*f-c*u*g,this._z=l*u*g+c*d*f,this._w=l*u*f-c*d*g;break;case"YXZ":this._x=c*u*f+l*d*g,this._y=l*d*f-c*u*g,this._z=l*u*g-c*d*f,this._w=l*u*f+c*d*g;break;case"ZXY":this._x=c*u*f-l*d*g,this._y=l*d*f+c*u*g,this._z=l*u*g+c*d*f,this._w=l*u*f-c*d*g;break;case"ZYX":this._x=c*u*f-l*d*g,this._y=l*d*f+c*u*g,this._z=l*u*g-c*d*f,this._w=l*u*f+c*d*g;break;case"YZX":this._x=c*u*f+l*d*g,this._y=l*d*f+c*u*g,this._z=l*u*g-c*d*f,this._w=l*u*f-c*d*g;break;case"XZY":this._x=c*u*f-l*d*g,this._y=l*d*f-c*u*g,this._z=l*u*g+c*d*f,this._w=l*u*f+c*d*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],l=t[2],u=t[6],f=t[10],c=n+a+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(u-h)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(h+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*h,this._y=s*u+o*h+r*a-n*l,this._z=r*u+o*l+n*h-s*a,this._w=o*u-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let h=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);h=Math.sin(h*l)/u,t=Math.sin(t*l)/u,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+h*l+o*f-a*u,this.y=n+h*u+a*l-r*f,this.z=s+h*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new k,iu=new un,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,l)}set(e,t,n,s,r,o,a,h,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],u=n[4],f=n[7],c=n[2],d=n[5],g=n[8],v=s[0],m=s[3],x=s[6],y=s[1],w=s[4],_=s[7],b=s[2],S=s[5],p=s[8];return r[0]=o*v+a*y+h*b,r[3]=o*m+a*w+h*S,r[6]=o*x+a*_+h*p,r[1]=l*v+u*y+f*b,r[4]=l*m+u*w+f*S,r[7]=l*x+u*_+f*p,r[2]=c*v+d*y+g*b,r[5]=c*m+d*w+g*S,r[8]=c*x+d*_+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*h+s*r*l-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],u=e[8],f=u*o-a*l,c=a*h-u*r,d=l*r-o*h,g=t*f+n*c+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=c*v,e[4]=(u*t-s*h)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*h-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+e,-s*l,s*h,-s*(-l*o+h*a)+a+t,0,0,1),this}scale(e,t){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(e,t)),this}rotate(e){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-e)),this}translate(e,t){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cl=new Ve,su=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:e,whitePoint:n,transfer:Yr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var rt=Lp();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Js===void 0&&(Js=Zr("canvas")),Js.width=e.width,Js.height=e.height;let s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dp=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ll(s[o].image)):r.push(ll(s[o]))}else r=ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Np=0,hl=new k,Ot=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=ot,o=on,a=Mn,h=fn,l=i.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ds(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sn:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Vi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sn:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Vi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=$l;Ot.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,l=h[0],u=h[4],f=h[8],c=h[1],d=h[5],g=h[9],v=h[2],m=h[6],x=h[10];if(Math.abs(u-c)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,_=(d+1)/2,b=(x+1)/2,S=(u+c)/4,p=(f+v)/4,M=(g+m)/4;return w>_&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=p/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=p/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(c-u)*(c-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(c-u)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pt=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,h,l,u,f,c,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,l,u,f,c,d,g,v,m)}set(e,t,n,s,r,o,a,h,l,u,f,c,d,g,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=h,x[2]=l,x[6]=u,x[10]=f,x[14]=c,x[3]=d,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let c=o*u,d=o*f,g=a*u,v=a*f;t[0]=h*u,t[4]=-h*f,t[8]=l,t[1]=d+g*l,t[5]=c-v*l,t[9]=-a*h,t[2]=v-c*l,t[6]=g+d*l,t[10]=o*h}else if(e.order==="YXZ"){let c=h*u,d=h*f,g=l*u,v=l*f;t[0]=c+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+c*a,t[10]=o*h}else if(e.order==="ZXY"){let c=h*u,d=h*f,g=l*u,v=l*f;t[0]=c-v*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-c*a,t[2]=-o*l,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let c=o*u,d=o*f,g=a*u,v=a*f;t[0]=h*u,t[4]=g*l-d,t[8]=c*l+v,t[1]=h*f,t[5]=v*l+c,t[9]=d*l-g,t[2]=-l,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let c=o*h,d=o*l,g=a*h,v=a*l;t[0]=h*u,t[4]=v-c*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+g,t[10]=c-v*f}else if(e.order==="XZY"){let c=o*h,d=o*l,g=a*h,v=a*l;t[0]=h*u,t[4]=-f,t[8]=l*u,t[1]=c*f+v,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=v*f+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Fp)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ns.crossVectors(n,Un),ns.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ns.crossVectors(n,Un)),ns.normalize(),Xo.crossVectors(Un,ns),s[0]=ns.x,s[4]=Xo.x,s[8]=Un.x,s[1]=ns.y,s[5]=Xo.y,s[9]=Un.y,s[2]=ns.z,s[6]=Xo.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],u=n[1],f=n[5],c=n[9],d=n[13],g=n[2],v=n[6],m=n[10],x=n[14],y=n[3],w=n[7],_=n[11],b=n[15],S=s[0],p=s[4],M=s[8],E=s[12],T=s[1],A=s[5],I=s[9],P=s[13],C=s[2],D=s[6],F=s[10],z=s[14],W=s[3],O=s[7],B=s[11],q=s[15];return r[0]=o*S+a*T+h*C+l*W,r[4]=o*p+a*A+h*D+l*O,r[8]=o*M+a*I+h*F+l*B,r[12]=o*E+a*P+h*z+l*q,r[1]=u*S+f*T+c*C+d*W,r[5]=u*p+f*A+c*D+d*O,r[9]=u*M+f*I+c*F+d*B,r[13]=u*E+f*P+c*z+d*q,r[2]=g*S+v*T+m*C+x*W,r[6]=g*p+v*A+m*D+x*O,r[10]=g*M+v*I+m*F+x*B,r[14]=g*E+v*P+m*z+x*q,r[3]=y*S+w*T+_*C+b*W,r[7]=y*p+w*A+_*D+b*O,r[11]=y*M+w*I+_*F+b*B,r[15]=y*E+w*P+_*z+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],l=e[13],u=e[2],f=e[6],c=e[10],d=e[14],g=e[3],v=e[7],m=e[11],x=e[15],y=h*d-l*c,w=a*d-l*f,_=a*c-h*f,b=o*d-l*u,S=o*c-h*u,p=o*f-a*u;return t*(v*y-m*w+x*_)-n*(g*y-m*b+x*S)+s*(g*w-v*b+x*p)-r*(g*_-v*S+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],h=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*h)+s*(r*l-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],u=e[8],f=e[9],c=e[10],d=e[11],g=e[12],v=e[13],m=e[14],x=e[15],y=t*a-n*o,w=t*h-s*o,_=t*l-r*o,b=n*h-s*a,S=n*l-r*a,p=s*l-r*h,M=u*v-f*g,E=u*m-c*g,T=u*x-d*g,A=f*m-c*v,I=f*x-d*v,P=c*x-d*m,C=y*P-w*I+_*A+b*T-S*E+p*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=(a*P-h*I+l*A)*D,e[1]=(s*I-n*P-r*A)*D,e[2]=(v*p-m*S+x*b)*D,e[3]=(c*S-f*p-d*b)*D,e[4]=(h*T-o*P-l*E)*D,e[5]=(t*P-s*T+r*E)*D,e[6]=(m*_-g*p-x*w)*D,e[7]=(u*p-c*_+d*w)*D,e[8]=(o*I-a*T+l*M)*D,e[9]=(n*T-t*I-r*M)*D,e[10]=(g*S-v*_+x*y)*D,e[11]=(f*_-u*S-d*y)*D,e[12]=(a*E-o*A-h*M)*D,e[13]=(t*A-n*E+s*M)*D,e[14]=(v*w-g*b-m*y)*D,e[15]=(u*b-f*w+c*y)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,u*a+n,u*h-s*o,0,l*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,l=r+r,u=o+o,f=a+a,c=r*l,d=r*u,g=r*f,v=o*u,m=o*f,x=a*f,y=h*l,w=h*u,_=h*f,b=n.x,S=n.y,p=n.z;return s[0]=(1-(v+x))*b,s[1]=(d+_)*b,s[2]=(g-w)*b,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(c+x))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+w)*p,s[9]=(m-y)*p,s[10]=(1-(c+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),h=$s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let l=1/o,u=1/a,f=1/h;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,t.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=h,this}makePerspective(e,t,n,s,r,o,a=Yn,h=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),c=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(h)g=r/(o-r),v=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ur)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yn,h=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),c=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(h)g=1/(o-r),v=o/(o-r);else if(a===Yn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ur)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=c,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new k,ri=new Xe,Up=new k(0,0,0),Fp=new k(1,1,1),ns=new k,Xo=new k,Un=new k,ou=new Xe,au=new un,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],u=s[9],f=s[2],c=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Op=0,cu=new k,Ks=new un,Ui=new Xe,qo=new k,Fr=new k,zp=new k,Bp=new un,lu=new k(1,0,0),hu=new k(0,1,0),uu=new k(0,0,1),fu={type:"added"},kp={type:"removed"},js={type:"childadded",child:null},ul={type:"childremoved",child:null},Nt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new gi,n=new un,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ve}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Fr,qo,this.up):Ui.lookAt(qo,Fr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ui),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),js.child=e,this.dispatchEvent(js),js.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kp),ul.child=e,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,u=h.length;l<u;l++){let f=h[l];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),c=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),c.length>0&&(n.skeletons=c),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let h=[];for(let l in a){let u=a[l];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new k(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(l,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],c=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&c>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=ah(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=fl(o,r,e+1/3),this.g=fl(o,r,e),this.b=fl(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=On){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let n=mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return rt.workingToColorSpace(hn.copy(this),e),Math.round(et(hn.r*255,0,255))*65536+Math.round(et(hn.g*255,0,255))*256+Math.round(et(hn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,l,u=(a+o)/2;if(a===o)h=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return e.h=h,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=On){rt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Yo);let n=Wr(is.h,Yo.h,t),s=Wr(is.s,Yo.s,t),r=Wr(is.l,Yo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Le;Le.NAMES=mf;var jr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xr=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new k,Fi=new k,dl=new k,Oi=new k,Qs=new k,er=new k,du=new k,pl=new k,ml=new k,gl=new k,xl=new nt,vl=new nt,yl=new nt,as=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Fi.subVectors(n,t),dl.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Fi),h=oi.dot(dl),l=Fi.dot(Fi),u=Fi.dot(dl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(l*h-a*u)*c,g=(o*u-a*h)*c;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Oi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Oi.x),h.addScaledVector(o,Oi.y),h.addScaledVector(a,Oi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return xl.setScalar(0),vl.setScalar(0),yl.setScalar(0),xl.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xl,r.x),o.addScaledVector(vl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Fi.subVectors(e,t),oi.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),oi.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),er.subVectors(r,n),pl.subVectors(e,n);let h=Qs.dot(pl),l=er.dot(pl);if(h<=0&&l<=0)return t.copy(n);ml.subVectors(e,s);let u=Qs.dot(ml),f=er.dot(ml);if(u>=0&&f<=u)return t.copy(s);let c=h*f-u*l;if(c<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),t.copy(n).addScaledVector(Qs,o);gl.subVectors(e,r);let d=Qs.dot(gl),g=er.dot(gl);if(g>=0&&d<=g)return t.copy(r);let v=d*l-h*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(er,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return du.subVectors(r,s),a=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(du,a);let x=1/(m+v+c);return o=v*x,a=c*x,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),Jo.subVectors(this.max,Or),tr.subVectors(e.a,Or),nr.subVectors(e.b,Or),ir.subVectors(e.c,Or),ss.subVectors(nr,tr),rs.subVectors(ir,nr),bs.subVectors(tr,ir);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-bs.z,bs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,bs.z,0,-bs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-bs.y,bs.x,0];return!_l(t,tr,nr,ir,Jo)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,tr,nr,ir,Jo))?!1:($o.crossVectors(ss,rs),t=[$o.x,$o.y,$o.z],_l(t,tr,nr,ir,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,Zo=new An,tr=new k,nr=new k,ir=new k,ss=new k,rs=new k,bs=new k,Or=new k,Jo=new k,$o=new k,Ss=new k;function _l(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),h=e.dot(Ss),l=t.dot(Ss),u=n.dot(Ss);if(Math.max(-Math.max(h,l,u),Math.min(h,l,u))>a)return!1}return!0}var Ft=new k,Ko=new Ue,Gp=0,Gt=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.array)}};var Qr=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hp=new An,zr=new k,Ml=new k,zn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Ml)),this.expandByPoint(zr.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wp=0,qn=new Xe,bl=new Nt,sr=new k,Fn=new An,Br=new An,Jt=new k,ct=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mp(e)?eo:Qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Fn.min,Br.min),Fn.expandByPoint(Jt),Jt.addVectors(Fn.max,Br.max),Fn.expandByPoint(Jt)):(Fn.expandByPoint(Br.min),Fn.expandByPoint(Br.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Jt.fromBufferAttribute(a,l),h&&(sr.fromBufferAttribute(e,l),Jt.add(sr)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new k,h[E]=new k;let u=new k,f=new k,c=new k,d=new Ue,g=new Ue,v=new Ue,m=new k,x=new k;function y(E,T,A){l[E]=l[T]=l[A]=1,u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),c.fromBufferAttribute(n,A),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),v.fromBufferAttribute(r,A),f.sub(u),c.sub(u),g.sub(d),v.sub(d);let I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(c,-g.y).multiplyScalar(I),x.copy(c).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(I),a[E].add(m),a[T].add(m),a[A].add(m),h[E].add(x),h[T].add(x),h[A].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,T=w.length;E<T;++E){let A=w[E],I=A.start,P=A.count;for(let C=I,D=I+P;C<D;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new k,b=new k,S=new k,p=new k;function M(E){S.fromBufferAttribute(s,E),p.copy(S);let T=a[E];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),b.crossVectors(p,T);let I=b.dot(h[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,I)}for(let E=0,T=n.count;E<T;++E)l[E]&&M(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,d=n.count;c<d;c++)n.setXYZ(c,0,0,0);let s=new k,r=new k,o=new k,a=new k,h=new k,l=new k,u=new k,f=new k;if(e)for(let c=0,d=e.count;c<d;c+=3){let g=e.getX(c+0),v=e.getX(c+1),m=e.getX(c+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),h.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let c=0,d=t.count;c<d;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,h){let l=a.array,u=a.itemSize,f=a.normalized,c=new l.constructor(h.length*u),d=0,g=0;for(let v=0,m=h.length;v<m;v++){a.isInterleavedBufferAttribute?d=h[v]*a.data.stride+a.offset:d=h[v]*u;for(let x=0;x<u;x++)c[g++]=l[d++]}return new Gt(c,u,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=e(h,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let c=l[u],d=e(c,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],u=[];for(let f=0,c=l.length;f<c;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let c=0,d=f.length;c<d;c++)u.push(f[c].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Aa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new k,xn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.data.array)}},Sl=new k,Xp=new k,qp=new Ve,ci=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sl.subVectors(n,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qp.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yp=0,xi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=br,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Gl,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new k,wl=new k,jo=new k,Qo=new k,to=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wl.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Qo.copy(this.origin).sub(wl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=Qo.dot(this.direction),h=-Qo.dot(jo),l=Qo.lengthSq(),u=Math.abs(1-o*o),f,c,d,g;if(u>0)if(f=o*h-a,c=o*a-h,g=r*u,f>=0)if(c>=-g)if(c<=g){let v=1/u;f*=v,c*=v,d=f*(f+o*c+2*a)+c*(o*f+c+2*h)+l}else c=r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*h)+l;else c=-r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*h)+l;else c<=-g?(f=Math.max(0,-(-o*r+a)),c=f>0?-r:Math.min(Math.max(-r,-h),r),d=-f*f+c*(c+2*h)+l):c<=g?(f=0,c=Math.min(Math.max(-r,-h),r),d=c*(c+2*h)+l):(f=Math.max(0,-(o*r+a)),c=f>0?r:Math.min(Math.max(-r,-h),r),d=-f*f+c*(c+2*h)+l);else c=o>0?-r:r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wl).addScaledVector(jo,c),d}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,c=this.origin;return l>=0?(n=(e.min.x-c.x)*l,s=(e.max.x-c.x)*l):(n=(e.max.x-c.x)*l,s=(e.min.x-c.x)*l),u>=0?(r=(e.min.y-c.y)*u,o=(e.max.y-c.y)*u):(r=(e.max.y-c.y)*u,o=(e.min.y-c.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-c.z)*f,h=(e.max.z-c.z)*f):(a=(e.max.z-c.z)*f,h=(e.min.z-c.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,h=a.x,l=a.y,u=a.z,f=e.x-o.x,c=e.y-o.y,d=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,x=n.x-o.x,y=n.y-o.y,w=n.z-o.z,_=Math.abs(h),b=Math.abs(l),S=Math.abs(u),p,M,E,T,A,I,P,C,D,F,z,W;if(_>=b&&_>=S?(E=h,I=f,D=g,W=x,h>=0?(p=l,M=u,T=c,A=d,P=v,C=m,F=y,z=w):(p=u,M=l,T=d,A=c,P=m,C=v,F=w,z=y)):b>=S?(E=l,I=c,D=v,W=y,l>=0?(p=u,M=h,T=d,A=f,P=m,C=g,F=w,z=x):(p=h,M=u,T=f,A=d,P=g,C=m,F=x,z=w)):(E=u,I=d,D=m,W=w,u>=0?(p=h,M=l,T=f,A=c,P=g,C=v,F=x,z=y):(p=l,M=h,T=c,A=f,P=v,C=g,F=y,z=x)),E===0)return null;let O=p/E,B=M/E,q=1/E,se=T-O*I,ae=A-B*I,N=P-O*D,G=C-B*D,ne=F-O*W,ce=z-B*W,ee=ne*G-ce*N,ve=se*ce-ae*ne,ze=N*ae-G*se;if(s){if(ee<0||ve<0||ze<0)return null}else if((ee<0||ve<0||ze<0)&&(ee>0||ve>0||ze>0))return null;let Se=ee+ve+ze;if(Se===0)return null;let we=q*(ee*I+ve*D+ze*W);return(Se>0?we<0:we>0)?null:this.at(we/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vr=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mu=new Xe,ws=new to,ea=new zn,gu=new k,ta=new k,na=new k,ia=new k,Tl=new k,sa=new k,xu=new k,ra=new k,Je=class extends Nt{constructor(e=new ct,t=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let u=a[h],f=r[h];u!==0&&(Tl.fromBufferAttribute(f,e),o?sa.addScaledVector(Tl,u):sa.addScaledVector(Tl.sub(t),u))}t.add(sa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(ea.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ea,gu)===null||ws.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(r).invert(),ws.copy(e.ray).applyMatrix4(mu),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=c.length;g<v;g++){let m=c[g],x=o[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=w;_<b;_+=3){let S=a.getX(_),p=a.getX(_+1),M=a.getX(_+2);s=oa(this,x,e,n,l,u,f,S,p,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,x=v;m<x;m+=3){let y=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=oa(this,o,e,n,l,u,f,y,w,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,v=c.length;g<v;g++){let m=c[g],x=o[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(h.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=w;_<b;_+=3){let S=_,p=_+1,M=_+2;s=oa(this,x,e,n,l,u,f,S,p,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(h.count,d.start+d.count);for(let m=g,x=v;m<x;m+=3){let y=m,w=m+1,_=m+2;s=oa(this,o,e,n,l,u,f,y,w,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Zp(i,e,t,n,s,r,o,a){let h;if(e.side===vn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===us,a),h===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ra);return l<t.near||l>t.far?null:{distance:l,point:ra.clone(),object:i}}function oa(i,e,t,n,s,r,o,a,h,l){i.getVertexPosition(a,ta),i.getVertexPosition(h,na),i.getVertexPosition(l,ia);let u=Zp(i,e,t,n,ta,na,ia,xu);if(u){let f=new k;as.getBarycoord(xu,ta,na,ia,f),s&&(u.uv=as.getInterpolatedAttribute(s,a,h,l,f,new Ue)),r&&(u.uv1=as.getInterpolatedAttribute(r,a,h,l,f,new Ue)),o&&(u.normal=as.getInterpolatedAttribute(o,a,h,l,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a,b:h,c:l,normal:new k,materialIndex:0};as.getNormal(ta,na,ia,c.normal),u.face=c,u.barycoord=f}return u}var zt=class extends Ot{constructor(e=null,t=1,n=1,s,r,o,a,h,l=$t,u=$t,f,c){super(null,o,a,h,l,u,s,r,f,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Xe,vu=new Xe,aa=[],yu=new An,Jp=new Xe,kr=new Je,Vr=new zn,li=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),yu.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Vr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),vu.multiplyMatrices(n,rr),kr.matrixWorld=vu,kr.raycast(e,aa);for(let o=0,a=aa.length;o<a;o++){let h=aa[o];h.instanceId=r,h.object=this,t.push(h)}aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zt(new Float32Array(s*this.count),s,this.count,bn,En));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=a,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new zn,$p=new Ue(.5,.5),ca=new k,vi=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],l=r[3],u=r[4],f=r[5],c=r[6],d=r[7],g=r[8],v=r[9],m=r[10],x=r[11],y=r[12],w=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,x-g,b-y).normalize(),s[1].setComponents(l+o,d+u,x+g,b+y).normalize(),s[2].setComponents(l+a,d+f,x+v,b+w).normalize(),s[3].setComponents(l-a,d-f,x-v,b-w).normalize(),n)s[4].setComponents(h,c,m,_).normalize(),s[5].setComponents(l-h,d-c,x-m,b-_).normalize();else if(s[4].setComponents(l-h,d-c,x-m,b-_).normalize(),t===Yn)s[5].setComponents(l+h,d+c,x+m,b+_).normalize();else if(t===ur)s[5].setComponents(h,c,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=$p.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new Xe,Ea=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ca=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mu=new Xe,Nl=new to,la=new zn,ha=new k,no=class extends Nt{constructor(e=new ct,t=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;Mu.copy(s).invert(),Nl.copy(e.ray).applyMatrix4(Mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,l=n.index,f=n.attributes.position;if(l!==null){let c=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=c,v=d;g<v;g++){let m=l.getX(g);ha.fromBufferAttribute(f,m),bu(ha,m,h,s,e,t,this)}}else{let c=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=c,v=d;g<v;g++)ha.fromBufferAttribute(f,g),bu(ha,g,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bu(i,e,t,n,s,r,o){let a=Nl.distanceSqToPoint(i);if(a<t){let h=new k;Nl.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var io=class extends Ot{constructor(e=[],t=Rs,n,s,r,o,a,h,l,u){super(e,t,n,s,r,o,a,h,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var rn=class extends Ot{constructor(e,t,n=yn,s,r,o,a=$t,h=$t,l,u=Gi,f=1){if(u!==Gi&&u!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:f};super(c,s,r,o,a,h,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},so=class extends rn{constructor(e,t=yn,n=Rs,s,r,o=$t,a=$t,h,l=Gi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,h,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ro=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yr=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],u=[],f=[],c=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function g(v,m,x,y,w,_,b,S,p,M,E){let T=_/p,A=b/M,I=_/2,P=b/2,C=S/2,D=p+1,F=M+1,z=0,W=0,O=new k;for(let B=0;B<F;B++){let q=B*A-P;for(let se=0;se<D;se++){let ae=se*T-I;O[v]=ae*y,O[m]=q*w,O[x]=C,l.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[x]=S>0?1:-1,u.push(O.x,O.y,O.z),f.push(se/p),f.push(1-B/M),z+=1}}for(let B=0;B<M;B++)for(let q=0;q<p;q++){let se=c+q+D*B,ae=c+q+D*(B+1),N=c+(q+1)+D*(B+1),G=c+(q+1)+D*B;h.push(se,ae,G),h.push(ae,N,G),W+=6}a.addGroup(d,W,E),d+=W,c+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ra=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new k,_=new k,b=new k;for(let S=0;S<t.length;S+=3)d(t[S+0],w),d(t[S+1],_),d(t[S+2],b),h(w,_,b,y)}function h(y,w,_,b){let S=b+1,p=[];for(let M=0;M<=S;M++){p[M]=[];let E=y.clone().lerp(_,M/S),T=w.clone().lerp(_,M/S),A=S-M;for(let I=0;I<=A;I++)I===0&&M===S?p[M][I]=E:p[M][I]=E.clone().lerp(T,I/A)}for(let M=0;M<S;M++)for(let E=0;E<2*(S-M)-1;E++){let T=Math.floor(E/2);E%2===0?(c(p[M][T+1]),c(p[M+1][T]),c(p[M][T])):(c(p[M][T+1]),c(p[M+1][T+1]),c(p[M+1][T]))}}function l(y){let w=new k;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(y),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function u(){let y=new k;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let _=m(y)/2/Math.PI+.5,b=x(y)/Math.PI+.5;o.push(_,1-b)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let w=o[y+0],_=o[y+2],b=o[y+4],S=Math.max(w,_,b),p=Math.min(w,_,b);S>.9&&p<.1&&(w<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function c(y){r.push(y.x,y.y,y.z)}function d(y,w){let _=y*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function g(){let y=new k,w=new k,_=new k,b=new k,S=new Ue,p=new Ue,M=new Ue;for(let E=0,T=0;E<r.length;E+=9,T+=6){y.set(r[E+0],r[E+1],r[E+2]),w.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),S.set(o[T+0],o[T+1]),p.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),b.copy(y).add(w).add(_).divideScalar(3);let A=m(b);v(S,T+0,y,A),v(p,T+2,w,A),v(M,T+4,_,A)}}function v(y,w,_,b){b<0&&y.x===1&&(o[w]=y.x-1),_.x===0&&_.z===0&&(o[w]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ia=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,l;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],c=n[s+1]-u,d=(o-u)/c;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ue:new k);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,h=new Xe;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),c<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function uh(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,l){s(o,a,l*(a-r),l*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,l,u,f){let c=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(h-o)/(u+f)+(h-a)/f;c*=u,d*=u,s(o,a,c,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Su=new k,wu=new k,Al=new uh,El=new uh,Cl=new uh,Wi=class extends Ia{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),l=wu);let f=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(c),d),m=Math.pow(c.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Al.initNonuniformCatmullRom(l.x,f.x,c.x,u.x,g,v,m),El.initNonuniformCatmullRom(l.y,f.y,c.y,u.y,g,v,m),Cl.initNonuniformCatmullRom(l.z,f.z,c.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,f.x,c.x,u.x,this.tension),El.initCatmullRom(l.y,f.y,c.y,u.y,this.tension),Cl.initCatmullRom(l.z,f.z,c.z,u.z,this.tension));return n.set(Al.calc(h),El.calc(h),Cl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var oo=class i extends Ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ct=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),l=a+1,u=h+1,f=e/a,c=t/h,d=[],g=[],v=[],m=[];for(let x=0;x<u;x++){let y=x*c-o;for(let w=0;w<l;w++){let _=w*f-r;g.push(_,-y,0),v.push(0,0,1),m.push(w/a),m.push(1-x/h)}}for(let x=0;x<h;x++)for(let y=0;y<a;y++){let w=y+l*x,_=y+l*(x+1),b=y+1+l*(x+1),S=y+1+l*x;d.push(w,_,S),d.push(_,b,S)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Tu(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var gf={clone:Ds,merge:dn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends Ke{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ao=class extends xi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var co=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},La=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ll:r=e,a=2*t-n;break;case Dl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ll:o=e,h=2*n-t;break;case Dl:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,u=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,x=-c*m+2*c*v-c*g,y=(1+c)*m+(-1.5-2*c)*v+(-.5+c)*g+1,w=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let b=0;b!==a;++b)r[b]=x*o[u+b]+y*o[l+b]+w*o[h+b]+_*o[f+b];return r}},Ua=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,u=(n-t)/(s-t),f=1-u;for(let c=0;c!==a;++c)r[c]=o[l+c]*f+o[h+c]*u;return r}},Fa=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends cs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*v+o[h+m]*g;return r}let c=a*2,d=e-1;for(let g=0;g!==a;++g){let v=o[l+g],m=o[h+g],x=d*c+g*2,y=f[x],w=f[x+1],_=e*c+g*2,b=u[_],S=u[_+1],p=tm(n,t,y,b,s);r[g]=xf(p,v,w,S,m)}return r}};function xf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function em(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function tm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=xf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let h=em(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ua(e.settings)&&(n.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case pa:t=this.InterpolantFactoryMethodSmooth;break;case Il:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ua(this.settings)&&(Au(this.settings.inTangents,e),Au(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ua(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){Be("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){Be("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&gp(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)h=!0;else{let f=a*n,c=f-n,d=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[c+g]||v!==t[d+g]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*n,c=o*n;for(let d=0;d!==n;++d)t[c+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,l=0;l!==n;++l)t[h+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Eu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Sa;var ls=class extends Bn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Xr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="color";var Ba=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="number";var ka=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)un.slerpFlat(r,0,o,l-a,o,l,h);return r}},lo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Bn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Xr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,c=l.length;f<c;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new Ga,Ha=class{constructor(e){this.manager=e!==void 0?e:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uo=class extends ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rl=new Xe,Cu=new k,Ru=new k,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Rl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,h=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ur||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fa=new k,da=new un,di=new k,fo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fa,da,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,da,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fa,da,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,da,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new k,Iu=new Ue,Pu=new Ue,nn=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Pu),t.subVectors(Pu,Iu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xi=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends Wa{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var kn=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ar=-90,cr=1,_r=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(ar,cr,e,t);s.layers=this.layers,this.add(s);let r=new nn(ar,cr,e,t);r.layers=this.layers,this.add(r);let o=new nn(ar,cr,e,t);o.layers=this.layers,this.add(o);let a=new nn(ar,cr,e,t);a.layers=this.layers,this.add(a);let h=new nn(ar,cr,e,t);h.layers=this.layers,this.add(h);let l=new nn(ar,cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,u]=this.children,f=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,c,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xa=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",nm=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",im="[^"+dh.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",ph),rm=/(WCOD+)?/.source.replace("WCOD",im),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),cm=new RegExp("^"+sm+rm+om+am+"$"),lm=["material","materials","bones","map"],Fl=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(e){let t=cm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Fl;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Py=new Float32Array(1);var hi=class extends Aa{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Ol=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function mh(i,e,t,n){let s=hm(n);switch(t){case th:return i*e;case bn:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case fs:return i*e*2/s.components*s.byteLength;case Qa:return i*e*2/s.components*s.byteLength;case nh:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case vo:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case oc:case cc:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:case bo:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tc:case Ac:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case So:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(i){switch(i){case fn:case Kl:return{byteLength:1,components:1};case wr:case jl:case _n:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case yn:case Ja:case En:return{byteLength:4,components:1};case Ql:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fm(i){let e=new WeakMap;function t(a,h){let l=a.array,u=a.usage,f=l.byteLength,c=i.createBuffer();i.bindBuffer(h,c),i.bufferData(h,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:c,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,h,l){let u=h.array,f=h.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let c=0;for(let d=1;d<f.length;d++){let g=f[c],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++c,f[c]=v)}f.length=c+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:_m,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:Sm,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Em,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Um,common:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:zm,displacementmap_vertex:Bm,emissivemap_fragment:km,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:_0,map_particle_fragment:M0,map_particle_pars_fragment:b0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:E0,morphtarget_pars_vertex:C0,morphtarget_vertex:R0,normal_fragment_begin:I0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:B0,opaque_fragment:k0,packing:V0,premultiplied_alpha_fragment:G0,project_vertex:H0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:$0,shadowmask_pars_fragment:K0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:cg,uv_pars_vertex:lg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:yg,distance_vert:_g,distance_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Eg,meshlambert_vert:Cg,meshlambert_frag:Rg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:zg,meshtoon_frag:Bg,points_vert:kg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Hg,sprite_vert:Wg,sprite_frag:Xg},Me={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},bi={basic:{uniforms:dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:dn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:dn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:dn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:dn([Me.points,Me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:dn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:dn([Me.common,Me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:dn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:dn([Me.sprite,Me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:dn([Me.common,Me.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:dn([Me.lights,Me.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};bi.physical={uniforms:dn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Lc={r:0,b:0,g:0},qg=new Xe,Vf=new Ve;Vf.set(-1,0,0,0,1,0,0,0,1);function Yg(i,e,t,n,s,r){let o=new Le(0),a=s===!0?0:1,h,l,u=null,f=0,c=null;function d(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let _=y.backgroundBlurriness>0;w=e.get(w,_)}return w}function g(y){let w=!1,_=d(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,w){let _=d(w);_&&_.isCubeTexture?(l===void 0&&(l=new Je(new yr(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Ds(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vf),l.material.toneMapped=rt.getTransfer(_.colorSpace)!==ft,(u!==_||f!==_.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,c=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Je(new Ct(2,2),new Ke({name:"BackgroundMaterial",uniforms:Ds(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=rt.getTransfer(_.colorSpace)!==ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,c=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,w){y.getRGB(Lc,fh(i)),t.buffers.color.setClear(Lc.r,Lc.g,Lc.b,w,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:v,dispose:x}}function Zg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(A,I,P,C,D){let F=!1,z=f(A,C,P,I);r!==z&&(r=z,l(r.object)),F=d(A,C,P,D),F&&g(A,C,P,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(A,I,P,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function h(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function f(A,I,P,C){let D=C.wireframe===!0,F=n[I.id];F===void 0&&(F={},n[I.id]=F);let z=A.isInstancedMesh===!0?A.id:0,W=F[z];W===void 0&&(W={},F[z]=W);let O=W[P.id];O===void 0&&(O={},W[P.id]=O);let B=O[D];return B===void 0&&(B=c(h()),O[D]=B),B}function c(A){let I=[],P=[],C=[];for(let D=0;D<t;D++)I[D]=0,P[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:C,object:A,attributes:{},index:null}}function d(A,I,P,C){let D=r.attributes,F=I.attributes,z=0,W=P.getAttributes();for(let O in W)if(W[O].location>=0){let q=D[O],se=F[O];if(se===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(se=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(se=A.instanceColor)),q===void 0||q.attribute!==se||se&&q.data!==se.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function g(A,I,P,C){let D={},F=I.attributes,z=0,W=P.getAttributes();for(let O in W)if(W[O].location>=0){let q=F[O];q===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let se={};se.attribute=q,q&&q.data&&(se.data=q.data),D[O]=se,z++}r.attributes=D,r.attributesNum=z,r.index=C}function v(){let A=r.newAttributes;for(let I=0,P=A.length;I<P;I++)A[I]=0}function m(A){x(A,0)}function x(A,I){let P=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;P[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),D[A]!==I&&(i.vertexAttribDivisor(A,I),D[A]=I)}function y(){let A=r.newAttributes,I=r.enabledAttributes;for(let P=0,C=I.length;P<C;P++)I[P]!==A[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function w(A,I,P,C,D,F,z){z===!0?i.vertexAttribIPointer(A,I,P,D,F):i.vertexAttribPointer(A,I,P,C,D,F)}function _(A,I,P,C){v();let D=C.attributes,F=P.getAttributes(),z=I.defaultAttributeValues;for(let W in F){let O=F[W];if(O.location>=0){let B=D[W];if(B===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),B!==void 0){let q=B.normalized,se=B.itemSize,ae=e.get(B);if(ae===void 0)continue;let N=ae.buffer,G=ae.type,ne=ae.bytesPerElement,ce=G===i.INT||G===i.UNSIGNED_INT||B.gpuType===Ja;if(B.isInterleavedBufferAttribute){let ee=B.data,ve=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,ze=B.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Se=0;Se<O.locationSize;Se++)x(O.location+Se,ee.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Se=0;Se<O.locationSize;Se++)m(O.location+Se);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Se=0;Se<O.locationSize;Se++)w(O.location+Se,se/O.locationSize,G,q,ve*ne,(ze+se/O.locationSize*Se)*ne,ce)}else{if(B.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)x(O.location+ee,B.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ee=0;ee<O.locationSize;ee++)m(O.location+ee);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ee=0;ee<O.locationSize;ee++)w(O.location+ee,se/O.locationSize,G,q,se*ne,se/O.locationSize*ee*ne,ce)}}else if(z!==void 0){let q=z[W];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(O.location,q);break;case 3:i.vertexAttrib3fv(O.location,q);break;case 4:i.vertexAttrib4fv(O.location,q);break;default:i.vertexAttrib1fv(O.location,q)}}}}y()}function b(){E();for(let A in n){let I=n[A];for(let P in I){let C=I[P];for(let D in C){let F=C[D];for(let z in F)u(F[z].object),delete F[z];delete C[D]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let P in I){let C=I[P];for(let D in C){let F=C[D];for(let z in F)u(F[z].object),delete F[z];delete C[D]}}delete n[A.id]}function p(A){for(let I in n){let P=n[I];for(let C in P){let D=P[C];if(D[A.id]===void 0)continue;let F=D[A.id];for(let z in F)u(F[z].object),delete F[z];delete D[A.id]}}}function M(A){for(let I in n){let P=n[I],C=A.isInstancedMesh===!0?A.id:0,D=P[C];if(D!==void 0){for(let F in D){let z=D[F];for(let W in z)u(z[W].object),delete z[W];delete D[F]}delete P[C],Object.keys(P).length===0&&delete n[I]}}}function E(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Jg(i,e,t){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),t.update(l,n,1)}function o(h,l,u){u!==0&&(i.drawArraysInstanced(n,h,l,u),t.update(l,n,u))}function a(h,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,u);let c=0;for(let d=0;d<u;d++)c+=l[d];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $g(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Mn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let M=p===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==fn&&p!==En&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=h(l);u!==l&&(Oe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:_,maxSamples:b,samples:S}}function Kg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ci,a=new Ve,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||n!==0||s;return s=c,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){t=u(f,c,0)},this.setState=function(f,c,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,w=y*4,_=x.clippingState||null;h.value=_,_=u(g,c,w,d);for(let b=0;b!==w;++b)_[b]=t[b];x.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,c,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=h.value,g!==!0||m===null){let x=d+v*4,y=c.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,_=d;w!==v;++w,_+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Co=class extends pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yr(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:As});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===on&&(t.minFilter=ot),new _r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},yf=256,jg=3,Qg=20,Gf=256,Hf=16,e1=3,t1=new k,n1=new Le,Nc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Je(new yr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=t1}=r,h=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,c=h.autoClearColor,d=h.autoClearDepth,g=h.autoClearStencil,v=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,v===null&&(e.background=h.getClearColor(n1));let m=new _r(n,s,u);return m.position.copy(a),m.update(h,e),h.autoClear=f,h.autoClearColor=c,h.autoClearDepth=d,h.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yf,ch(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===Sr?this._setSize(e.image.length===0?yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_f(e,!1,!1),n=Math.log2(e)-jg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_f(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rs||e.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i1(),this._integrationMaterial=s1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-e1)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let h=a>0?Math.log2(t)+.5*Math.log2(6/(Gf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function _f(i,e,t){return new Co(i,{minFilter:on,generateMipmaps:e,type:_n,colorSpace:qr,depthBuffer:t})}function Ro(i,e,t){return new Ke({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:vn,blending:As,depthTest:!1,depthWrite:!1})}function i1(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function s1(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function r1(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qg}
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
	`)}function Mf(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,d=!1){return c==null?null:d?o(c):r(c)}function r(c){if(c&&c.isTexture){let d=c.mapping;if(d===qa||d===Ya)if(e.has(c)){let g=e.get(c).texture;return a(g,c.mapping)}else{let g=c.image;if(g&&g.height>0){let v=new Co(g.height);return v.fromEquirectangularTexture(i,c),e.set(c,v),c.addEventListener("dispose",l),a(v.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let d=c.mapping,g=d===qa||d===Ya,v=d===Rs||d===Sr;if(g||v){let m=t.get(c),x=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==x)return n===null&&(n=new Nc(i)),m=g?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),m.texture;if(m!==void 0)return m.texture;{let y=c.image;return g&&y&&y.height>0||v&&y&&h(y)?(n===null&&(n=new Nc(i)),m=g?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),c.addEventListener("dispose",u),m.texture):null}}}return c}function a(c,d){return d===qa?c.mapping=Rs:d===Ya&&(c.mapping=Sr),c}function h(c){let d=0,g=6;for(let v=0;v<g;v++)c[v]!==void 0&&d++;return d===g}function l(c){let d=c.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(c){let d=c.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function a1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gr("WebGLRenderer: "+n+" extension not supported."),s}}}function c1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){h(g.target)}function h(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?eo:Qr,_=new w(Math.ceil(y/3)*6,1),b=_.array;if(v!==null){let p=v.array;x=v.version;for(let M=0,E=0;M<y;M+=3){let T=p[M+0],A=p[M+1],I=p[M+2];b[E++]=T,b[E++]=A,b[E++]=A,b[E++]=I,b[E++]=I,b[E++]=T}}else{x=m.version;for(let p=0,M=0;p<y;p+=3){let E=p+0,T=p+1,A=p+2;b[M++]=E,b[M++]=T,b[M++]=T,b[M++]=A,b[M++]=A,b[M++]=E}}_.version=x;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function c(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&h(v)}}return{get:l,update:u,getWireframeAttribute:c,dispose:d}}function l1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,c){i.drawElements(n,c,r,f*o),t.update(c,n,1)}function l(f,c,d){d!==0&&(i.drawElementsInstanced(n,c,r,f*o,d),t.update(c,n,d))}function u(f,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=c[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=u}function h1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function u1(i,e,t){let n=new WeakMap,s=new nt;function r(o,a,h){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,c=n.get(a);if(c===void 0||c.count!==f){let E=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",E)};c!==void 0&&c.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let _=a.attributes.position.count*w,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*b*4*f),p=new $r(S,_,b,f);p.type=En,p.needsUpdate=!0;let M=w*4;for(let T=0;T<f;T++){let A=m[T],I=x[T],P=y[T],C=_*b*4*T;for(let D=0;D<A.count;D++){let F=D*M;d===!0&&(s.fromBufferAttribute(A,D),S[C+F+0]=s.x,S[C+F+1]=s.y,S[C+F+2]=s.z,S[C+F+3]=0),g===!0&&(s.fromBufferAttribute(I,D),S[C+F+4]=s.x,S[C+F+5]=s.y,S[C+F+6]=s.z,S[C+F+7]=0),v===!0&&(s.fromBufferAttribute(P,D),S[C+F+8]=s.x,S[C+F+9]=s.y,S[C+F+10]=s.z,S[C+F+11]=P.itemSize===4?s.w:1)}}c={count:f,texture:p,size:new Ue(_,b)},n.set(a,c),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function f1(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,f=l.geometry,c=e.get(l,f);if(r.get(c)!==u&&(e.update(c),r.set(c,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return c}function a(){r=new WeakMap}function h(l){let u=l.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var d1={[Hl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[Xl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function p1(i,e,t,n,s,r){let o=new pt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,l=null,u=new ct;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let f=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Je(u,f),d=new Xi(-1,1,1,-1,0,1),g=null,v=null,m=!1,x,y=null,w=[],_=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),h!==null&&h.setSize(b,S);for(let p=0;p<w.length;p++){let M=w[p];M.setSize&&M.setSize(b,S)}},this.setEffects=function(b){w=b,_=w.length>0&&w[0].isRenderPass===!0;let S=o.width,p=o.height;w.length>0&&a===null&&(a=new pt(S,p,{type:_n,depthBuffer:!1,stencilBuffer:!1}),h=new pt(S,p,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(E=>E.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new rn(S,p),r===!0&&(l.format=qi,l.type=Is)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let E=0;E<w.length;E++){let T=w[E];T.setSize&&T.setSize(S,p),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(b,S){if(m||b.toneMapping===yi&&w.length===0)return!1;if(y=S,S!==null){let p=S.width,M=S.height;(o.width!==p||o.height!==M)&&this.setSize(p,M)}return _===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return _},this.end=function(b,S){b.toneMapping=x,m=!0;let p=o,M=a;for(let E=0;E<w.length;E++){let T=w[E];T.enabled!==!1&&(T.render(b,M,p,S),T.needsSwap!==!1&&(p=M,M=M===a?h:a))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,f.defines={},rt.getTransfer(g)===ft&&(f.defines.SRGB_TRANSFER="");let E=d1[v];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,b.setRenderTarget(y),b.render(c,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var Wf=new Ot,Xf=new rn(1,1),qf=new so(1),Yf=new $r,Zf=new mr,Jf=new io,Sf=[],wf=[],Tf=new Float32Array(16),Af=new Float32Array(9),Ef=new Float32Array(4);function Ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=wf[e];t===void 0&&(t=new Int32Array(e),wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function m1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),Wt(t,n)}}function _1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),Wt(t,n)}}function M1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),Wt(t,n)}}function b1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function A1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Oc(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function I1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oc(Xf):r=Wf,t.setTexture2D(e||r,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zf,s)}function L1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oc(qf):r=Jf,t.setTextureCube(e||r,s)}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yf,s)}function N1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return x1;case 35666:return v1;case 35674:return y1;case 35675:return _1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return S1;case 35668:case 35672:return w1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return E1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}function U1(i,e){i.uniform1fv(this.addr,e)}function F1(i,e){let t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function O1(i,e){let t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function z1(i,e){let t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function B1(i,e){let t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k1(i,e){let t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V1(i,e){let t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G1(i,e){i.uniform1iv(this.addr,e)}function H1(i,e){i.uniform2iv(this.addr,e)}function W1(i,e){i.uniform3iv(this.addr,e)}function X1(i,e){i.uniform4iv(this.addr,e)}function q1(i,e){i.uniform1uiv(this.addr,e)}function Y1(i,e){i.uniform2uiv(this.addr,e)}function Z1(i,e){i.uniform3uiv(this.addr,e)}function J1(i,e){i.uniform4uiv(this.addr,e)}function $1(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oc(Xf):o=Wf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function K1(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zf,r[o])}function j1(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oc(qf):o=Jf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Q1(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function ex(i){switch(i){case 5126:return U1;case 35664:return F1;case 35665:return O1;case 35666:return z1;case 35674:return B1;case 35675:return k1;case 35676:return V1;case 5124:case 35670:return G1;case 35667:case 35671:return H1;case 35668:case 35672:return W1;case 35669:case 35673:return X1;case 5125:return q1;case 36294:return Y1;case 36295:return Z1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return Q1}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=N1(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ex(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Cf(i,e){i.seq.push(e),i.map[e.id]=e}function tx(i,e,t){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){Cf(t,l===void 0?new vh(a,i,e):new yh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new _h(a),Cf(t,f)),t=f}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),h=e.getUniformLocation(t,a.name);tx(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Rf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var nx=37297,ix=0;function sx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var If=new Ve;function rx(i){rt._getMatrix(If,rt.workingColorSpace,i);let e=`mat3( ${If.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Yr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sx(i.getShaderSource(e),a)}else return r}function ox(i,e){let t=rx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ax={[Hl]:"Linear",[Wl]:"Reinhard",[Xl]:"Cineon",[ql]:"ACESFilmic",[Zl]:"AgX",[Jl]:"Neutral",[Yl]:"Custom"};function cx(i,e){let t=ax[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new k;function lx(){rt.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Eo(i){return i!==""}function Lf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(dx,px)}function px(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mh(t)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(mx,gx)}function gx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var xx={[mo]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function vx(i){return xx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yx={[Sr]:"ENVMAP_MODE_REFRACTION"};function _x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[go]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[i.combine]||"ENVMAP_BLENDING_NONE"}function Sx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=vx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_x(t),f=bx(t),c=hx(t),d=ux(r),g=s.createProgram(),v,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Eo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(v=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?je.tonemapping_pars_fragment:"",t.toneMapping!==yi?cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,ox("linearToOutputTexel",t.outputColorSpace),lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=Mh(o),o=Lf(o,t),o=Df(o,t),a=Mh(a),a=Lf(a,t),a=Df(a,t),o=Nf(o),a=Nf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+v+o,w=x+m+a,_=Rf(s,s.VERTEX_SHADER,y),b=Rf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,_),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(b)||"",C=A.trim(),D=I.trim(),F=P.trim(),z=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,b);else{let O=Pf(s,_,"vertex"),B=Pf(s,b,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+O+`
`+B)}else C!==""?Oe("WebGLProgram: Program Info Log:",C):(D===""||F==="")&&(W=!1);W&&(T.diagnostics={runnable:z,programLog:C,vertexShader:{log:D,prefix:v},fragmentShader:{log:F,prefix:m}})}s.deleteShader(_),s.deleteShader(b),p=new Tr(s,g),M=fx(s,g)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,nx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ix++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}var wx=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=wx++,this.code=e,this.usedTimes=0}};function Tx(i){return i===fs||i===bo||i===So}function Ax(i,e,t,n,s,r){let o=new Kr,a=new bh,h=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return h.add(p),p===0?"uv":`uv${p}`}function g(p,M,E,T,A,I){let P=T.fog,C=A.geometry,D=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||D,F),W=c[p.type],O=n.precision;p.precision!==null&&(O=n.getMaxPrecision(p.precision),O!==p.precision&&Oe("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=B!==void 0?B.length:0,se=0;C.morphAttributes.position!==void 0&&(se=1),C.morphAttributes.normal!==void 0&&(se=2),C.morphAttributes.color!==void 0&&(se=3);let ae,N,G,ne;if(W){let _e=bi[W];ae=_e.vertexShader,N=_e.fragmentShader}else{ae=p.vertexShader,N=p.fragmentShader;let _e=a.getVertexShaderStage(p),dt=a.getFragmentShaderStage(p);a.update(p,_e,dt),G=_e.id,ne=dt.id}let ce=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),ve=A.isInstancedMesh===!0,ze=A.isBatchedMesh===!0,Se=!!p.map,we=!!p.matcap,Pe=!!z,Re=Pe&&z.isPMREMTexture===!0,gt=!!p.aoMap,ke=!!p.lightMap,Mt=!!p.bumpMap&&p.wireframe===!1,xt=!!p.normalMap,en=!!p.displacementMap,wt=!!p.emissiveMap,kt=!!p.metalnessMap,pn=!!p.roughnessMap,Wn=p.anisotropy>0,X=p.clearcoat>0,Xn=p.diffuseRoughness>0,Tt=p.dispersion>0,At=p.retroreflectivity>0,ye=p.iridescence>0,Vt=p.sheen>0,Fe=p.transmission>0,Ge=Wn&&!!p.anisotropyMap,U=X&&!!p.clearcoatMap,R=X&&!!p.clearcoatNormalMap,Z=X&&!!p.clearcoatRoughnessMap,re=Xn&&!!p.diffuseRoughnessMap,ie=ye&&!!p.iridescenceMap,ue=ye&&!!p.iridescenceThicknessMap,ge=Vt&&!!p.sheenColorMap,j=Vt&&!!p.sheenRoughnessMap,Q=!!p.specularMap,de=!!p.specularColorMap,V=!!p.specularIntensityMap,te=Fe&&!!p.transmissionMap,K=Fe&&!!p.thicknessMap,pe=!!p.gradientMap,le=!!p.alphaMap,fe=p.alphaTest>0,Ie=!!p.alphaHash,$e=!!p.extensions,oe=yi;p.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(oe=i.toneMapping);let De=Re?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ze={shaderID:W,shaderType:p.type,shaderName:p.name,vertexShader:ae,fragmentShader:N,defines:p.defines,customVertexShaderID:G,customFragmentShaderID:ne,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:ze,batchingColor:ze&&A._colorsTexture!==null,instancing:ve,instancingColor:ve&&A.instanceColor!==null,instancingMorph:ve&&A.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Se,matcap:we,envMap:Pe,envMapMode:Pe&&z.mapping,envMapPMREM:Re,envMapMaxLod:Re?De.length-1:null,envMapSize:Re?De[0].width:null,aoMap:gt,lightMap:ke,bumpMap:Mt,normalMap:xt,displacementMap:en,emissiveMap:wt,normalMapObjectSpace:xt&&p.normalMapType===sf,normalMapTangentSpace:xt&&p.normalMapType===wo,packedNormalMap:xt&&p.normalMapType===wo&&Tx(p.normalMap.format),metalnessMap:kt,roughnessMap:pn,anisotropy:Wn,anisotropyMap:Ge,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:Xn,diffuseRoughnessMap:re,dispersion:Tt,retroreflection:At,iridescence:ye,iridescenceMap:ie,iridescenceThicknessMap:ue,sheen:Vt,sheenColorMap:ge,sheenRoughnessMap:j,specularMap:Q,specularColorMap:de,specularIntensityMap:V,transmission:Fe,transmissionMap:te,thicknessMap:K,gradientMap:pe,opaque:p.transparent===!1&&p.blending===br&&p.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:Ie,combine:p.combine,mapUv:Se&&d(p.map.channel),aoMapUv:gt&&d(p.aoMap.channel),lightMapUv:ke&&d(p.lightMap.channel),bumpMapUv:Mt&&d(p.bumpMap.channel),normalMapUv:xt&&d(p.normalMap.channel),displacementMapUv:en&&d(p.displacementMap.channel),emissiveMapUv:wt&&d(p.emissiveMap.channel),metalnessMapUv:kt&&d(p.metalnessMap.channel),roughnessMapUv:pn&&d(p.roughnessMap.channel),anisotropyMapUv:Ge&&d(p.anisotropyMap.channel),clearcoatMapUv:U&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(p.sheenRoughnessMap.channel),specularMapUv:Q&&d(p.specularMap.channel),specularColorMapUv:de&&d(p.specularColorMap.channel),specularIntensityMapUv:V&&d(p.specularIntensityMap.channel),transmissionMapUv:te&&d(p.transmissionMap.channel),thicknessMapUv:K&&d(p.thicknessMap.channel),alphaMapUv:le&&d(p.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xt||Wn),vertexNormals:!!C.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(Se||le),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||C.attributes.normal===void 0&&xt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Se&&p.map.isVideoTexture===!0&&rt.getTransfer(p.map.colorSpace)===ft,decodeVideoTextureEmissive:wt&&p.emissiveMap.isVideoTexture===!0&&rt.getTransfer(p.emissiveMap.colorSpace)===ft,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===lt,flipSided:p.side===vn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$e&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&p.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ze.vertexUv1s=h.has(1),Ze.vertexUv2s=h.has(2),Ze.vertexUv3s=h.has(3),h.clear(),Ze}function v(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let E in p.defines)M.push(E),M.push(p.defines[E]);return p.isRawShaderMaterial===!1&&(m(M,p),x(M,p),M.push(i.outputColorSpace)),M.push(p.customProgramCacheKey),M.join()}function m(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbes),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function x(p,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let M=c[p.type],E;if(M){let T=bi[M];E=gf.clone(T.uniforms)}else E=p.uniforms;return E}function w(p,M){let E=u.get(M);return E!==void 0?++E.usedTimes:(E=new Sx(i,M,p,s),l.push(E),u.set(M,E)),E}function _(p){if(--p.usedTimes===0){let M=l.indexOf(p);l[M]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function b(p){a.remove(p)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:_,releaseShaderCache:b,programs:l,dispose:S}}function Ex(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ff(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Of(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function a(c,d,g,v,m,x){let y=i[e];return y===void 0?(y={id:c.id,object:c,geometry:d,material:g,materialVariant:o(c),groupOrder:v,renderOrder:c.renderOrder,z:m,group:x},i[e]=y):(y.id=c.id,y.object=c,y.geometry=d,y.material=g,y.materialVariant=o(c),y.groupOrder=v,y.renderOrder=c.renderOrder,y.z=m,y.group=x),e++,y}function h(c,d,g,v,m,x,y){y.reversedDepth===!0&&(m=-m);let w=a(c,d,g,v,m,x);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function l(c,d,g,v,m,x){let y=a(c,d,g,v,m,x);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(c,d){t.length>1&&t.sort(c||Cx),n.length>1&&n.sort(d||Ff),s.length>1&&s.sort(d||Ff)}function f(){for(let c=e,d=i.length;c<d;c++){let g=i[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:l,finish:f,sort:u}}function Rx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Of,i.set(n,[o])):s>=r.length?(o=new Of,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ix(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Le};break;case"SpotLight":t={position:new k,direction:new k,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Px(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Lx=0;function Dx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nx(i){let e=new Ix,t=Px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new Xe,o=new Xe;function a(l){let u=0,f=0,c=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,g=0,v=0,m=0,x=0,y=0,w=0,_=0,b=0,S=0,p=0,M=0,E=0,T=0;l.sort(Dx);for(let I=0,P=l.length;I<P;I++){let C=l[I],D=C.color,F=C.intensity,z=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===fs?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=D.r*F,f+=D.g*F,c+=D.b*F;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],F);T++}else if(C.isSunLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=W;let se=B.getViewportCount();for(let ae=0;ae<se;ae++)n.sunShadowMatrix[v+ae]=B.getMatrix(ae),n.sunShadowCascade[v+ae]=B._cascadeData[ae];v+=se,g++}n.sun[d]=O,d++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=O,m++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(F),O.distance=z,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[y]=O;let B=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,B.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[y]=B.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=W,p++}y++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(D).multiplyScalar(F),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=O,w++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=C.shadow.matrix,S++}n.point[x]=O,x++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(F),O.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[_]=O,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=c;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==y||A.rectAreaLength!==w||A.hemiLength!==_||A.numSunShadows!==g||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==p||A.numSpotMaps!==M||A.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=x,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.sunLength=d,A.directionalLength=m,A.pointLength=x,A.spotLength=y,A.rectAreaLength=w,A.hemiLength=_,A.numSunShadows=g,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=p,A.numSpotMaps=M,A.numLightProbes=T,n.version=Lx++)}function h(l,u){let f=0,c=0,d=0,g=0,v=0,m=0,x=u.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let _=l[y];if(_.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let b=n.directional[c];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),c++}else if(_.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),g++}else if(_.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(x),m++}}}return{setup:a,setupView:h,state:n}}function zf(i){let e=new Nx(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function h(){e.setup(t),s.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:l,pushLight:o,pushShadow:a}}function Ux(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zf(i),e.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Bx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Bf=new Xe,Ao=new k,xh=new k;function kx(i,e,t){let n=new vi,s=new Ue,r=new Ue,o=new nt,a=new La,h=new Da,l={},u=t.maxTextureSize,f={[us]:vn,[vn]:us,[lt]:lt},c=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let x=this.type;this.render=function(S,p,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Nu&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(As),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=x!==this.type;P&&p.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=S.length;C<D;C++){let F=S[C],z=F.shadow;if(z===void 0){Oe("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let W=z.getFrameExtents();s.multiply(W),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,z.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Mr){if(F.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new pt(s.x,s.y,{format:fs,type:_n,minFilter:ot,magFilter:ot,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new rn(s.x,s.y,En),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Gi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$t,z.map.depthTexture.magFilter=$t}else F.isPointLight?(z.map=new Co(s.x),z.map.depthTexture=new so(s.x,yn)):(z.map=new pt(s.x,s.y),z.map.depthTexture=new rn(s.x,s.y,yn)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Gi,this.type===mo?(z.map.depthTexture.compareFunction=O?ih:Ps,z.map.depthTexture.minFilter=ot,z.map.depthTexture.magFilter=ot):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$t,z.map.depthTexture.magFilter=$t);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let B=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,M);let q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let se=0;se<B;se++){let ae=z.getCamera(se);if(F.isPointLight){let N=z.camera,G=z.matrix,ne=F.distance||N.far;ne!==N.far&&(N.far=ne,N.updateProjectionMatrix()),Ao.setFromMatrixPosition(F.matrixWorld),N.position.copy(Ao),xh.copy(N.position),xh.add(zx[se]),N.up.copy(Bx[se]),N.lookAt(xh),N.updateMatrixWorld(),G.makeTranslation(-Ao.x,-Ao.y,-Ao.z),Bf.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bf,N.coordinateSystem,N.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,se),i.clear();else{se===0&&(i.setRenderTarget(z.map),i.clear());let N=z.getViewport(se);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),I.viewport(o)}n=z.getFrustum(se),_(p,M,ae,F,q,this.type)}z.isPointLightShadow!==!0&&this.type===Mr&&y(z,M),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(E,T,A)};function y(S,p){let M=e.update(v);c.defines.VSM_SAMPLES!==S.blurSamples&&(c.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new pt(s.x,s.y,{format:fs,type:_n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),c.uniforms.shadow_pass.value=S.map.depthTexture,c.uniforms.resolution.value.set(S.map.width,S.map.height),c.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,M,c,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,M,d,v,null)}function w(S,p,M,E){let T=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=M.isPointLight===!0?h:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=T.uuid,P=p.uuid,C=l[I];C===void 0&&(C={},l[I]=C);let D=C[P];D===void 0&&(D=T.clone(),C[P]=D,p.addEventListener("dispose",b)),T=D}if(T.visible=p.visible,T.wireframe=p.wireframe,E===Mr?T.side=p.shadowSide!==null?p.shadowSide:p.side:T.side=p.shadowSide!==null?p.shadowSide:f[p.side],T.alphaMap=p.alphaMap,T.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,T.map=p.map,T.clipShadows=p.clipShadows,T.clippingPlanes=p.clippingPlanes,T.clipIntersection=p.clipIntersection,T.displacementMap=p.displacementMap,T.displacementScale=p.displacementScale,T.displacementBias=p.displacementBias,T.wireframeLinewidth=p.wireframeLinewidth,T.linewidth=p.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=M}return T}function _(S,p,M,E,T,A){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let C=e.update(S),D=S.material;if(Array.isArray(D)){let F=C.groups;for(let z=0,W=F.length;z<W;z++){let O=F[z],B=D[O.materialIndex];if(B&&B.visible){let q=w(S,B,E,A);S.onBeforeShadow(i,S,p,M,C,q,O),i.renderBufferDirect(M,null,C,q,S,O),S.onAfterShadow(i,S,p,M,C,q,O)}}}else if(D.visible){let F=w(S,D,E,A);S.onBeforeShadow(i,S,p,M,C,F,null),i.renderBufferDirect(M,null,C,F,S,null),S.onAfterShadow(i,S,p,M,C,F,null)}}let P=S.children;for(let C=0,D=P.length;C<D;C++)_(P[C],p,M,E,T,A)}function b(S){S.target.removeEventListener("dispose",b);for(let M in l){let E=l[M],T=S.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function Vx(i,e){function t(){let V=!1,te=new nt,K=null,pe=new nt(0,0,0,0);return{setMask:function(le){K!==le&&!V&&(i.colorMask(le,le,le,le),K=le)},setLocked:function(le){V=le},setClear:function(le,fe,Ie,$e,oe){oe===!0&&(le*=$e,fe*=$e,Ie*=$e),te.set(le,fe,Ie,$e),pe.equals(te)===!1&&(i.clearColor(le,fe,Ie,$e),pe.copy(te))},reset:function(){V=!1,K=null,pe.set(-1,0,0,0)}}}function n(){let V=!1,te=!1,K=null,pe=null,le=null;return{setReversed:function(fe){if(te!==fe){let Ie=e.get("EXT_clip_control");fe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),te=fe;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return te},setTest:function(fe){fe?ee(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(fe){K!==fe&&!V&&(i.depthMask(fe),K=fe)},setFunc:function(fe){if(te&&(fe=pf[fe]),pe!==fe){switch(fe){case ga:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case ya:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=fe}},setLocked:function(fe){V=fe},setClear:function(fe){le!==fe&&(le=fe,te&&(fe=1-fe),i.clearDepth(fe))},reset:function(){V=!1,K=null,pe=null,le=null,te=!1}}}function s(){let V=!1,te=null,K=null,pe=null,le=null,fe=null,Ie=null,$e=null,oe=null;return{setTest:function(De){V||(De?ee(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(De){te!==De&&!V&&(i.stencilMask(De),te=De)},setFunc:function(De,Ze,_e){(K!==De||pe!==Ze||le!==_e)&&(i.stencilFunc(De,Ze,_e),K=De,pe=Ze,le=_e)},setOp:function(De,Ze,_e){(fe!==De||Ie!==Ze||$e!==_e)&&(i.stencilOp(De,Ze,_e),fe=De,Ie=Ze,$e=_e)},setLocked:function(De){V=De},setClear:function(De){oe!==De&&(i.clearStencil(De),oe=De)},reset:function(){V=!1,te=null,K=null,pe=null,le=null,fe=null,Ie=null,$e=null,oe=null}}}let r=new t,o=new n,a=new s,h={},l=new WeakMap,u={},f={},c={},d=new WeakMap,g=[],v=null,m=!1,x=null,y=null,w=null,_=null,b=null,S=null,p=null,M=new Le(0,0,0),E=0,T=!1,A=null,I=null,P=null,C=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=W>=2);let B=null,q={},se=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),N=new nt().fromArray(se),G=new nt().fromArray(ae);function ne(V,te,K,pe){let le=new Uint8Array(4),fe=i.createTexture();i.bindTexture(V,fe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<K;Ie++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(te+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return fe}let ce={};ce[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(hr),Mt(!1),xt(zl),ee(i.CULL_FACE),gt(As);function ee(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function ve(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ze(V,te){return c[V]!==te?(i.bindFramebuffer(V,te),c[V]=te,V===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=te),V===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Se(V,te){let K=g,pe=!1;if(V){K=d.get(te),K===void 0&&(K=[],d.set(te,K));let le=V.textures;if(K.length!==le.length||K[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ie=le.length;fe<Ie;fe++)K[fe]=i.COLOR_ATTACHMENT0+fe;K.length=le.length,pe=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,pe=!0);pe&&i.drawBuffers(K)}function we(V){return v!==V?(i.useProgram(V),v=V,!0):!1}let Pe={[Cs]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};Pe[zu]=i.MIN,Pe[Bu]=i.MAX;let Re={[ku]:i.ZERO,[Vu]:i.ONE,[Gu]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Gl]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[Xu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Ku]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(V,te,K,pe,le,fe,Ie,$e,oe,De){if(V===As){m===!0&&(ve(i.BLEND),m=!1);return}if(m===!1&&(ee(i.BLEND),m=!0),V!==Uu){if(V!==x||De!==T){if((y!==Cs||b!==Cs)&&(i.blendEquation(i.FUNC_ADD),y=Cs,b=Cs),De)switch(V){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",V);break}else switch(V){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",V);break}w=null,_=null,S=null,p=null,M.set(0,0,0),E=0,x=V,T=De}return}le=le||te,fe=fe||K,Ie=Ie||pe,(te!==y||le!==b)&&(i.blendEquationSeparate(Pe[te],Pe[le]),y=te,b=le),(K!==w||pe!==_||fe!==S||Ie!==p)&&(i.blendFuncSeparate(Re[K],Re[pe],Re[fe],Re[Ie]),w=K,_=pe,S=fe,p=Ie),($e.equals(M)===!1||oe!==E)&&(i.blendColor($e.r,$e.g,$e.b,oe),M.copy($e),E=oe),x=V,T=!1}function ke(V,te){V.side===lt?ve(i.CULL_FACE):ee(i.CULL_FACE);let K=V.side===vn;te&&(K=!K),Mt(K),V.blending===br&&V.transparent===!1?gt(As):gt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let pe=V.stencilWrite;a.setTest(pe),pe&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),wt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(V){A!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),A=V)}function xt(V){V!==Lu?(ee(i.CULL_FACE),V!==I&&(V===zl?i.cullFace(i.BACK):V===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),I=V}function en(V){V!==P&&(z&&i.lineWidth(V),P=V)}function wt(V,te,K){V?(ee(i.POLYGON_OFFSET_FILL),(C!==te||D!==K)&&(C=te,D=K,o.getReversed()&&(te=-te,K=-K),i.polygonOffset(te,K))):ve(i.POLYGON_OFFSET_FILL)}function kt(V){V?ee(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function pn(V){V===void 0&&(V=i.TEXTURE0+F-1),B!==V&&(i.activeTexture(V),B=V)}function Wn(V,te,K){K===void 0&&(B===null?K=i.TEXTURE0+F-1:K=B);let pe=q[K];pe===void 0&&(pe={type:void 0,texture:void 0},q[K]=pe),(pe.type!==V||pe.texture!==te)&&(B!==K&&(i.activeTexture(K),B=K),i.bindTexture(V,te||ce[V]),pe.type=V,pe.texture=te)}function X(){let V=q[B];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Xn(){try{i.compressedTexImage2D(...arguments)}catch(V){Be("WebGLState:",V)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(V){Be("WebGLState:",V)}}function At(){try{i.texSubImage2D(...arguments)}catch(V){Be("WebGLState:",V)}}function ye(){try{i.texSubImage3D(...arguments)}catch(V){Be("WebGLState:",V)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Be("WebGLState:",V)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Be("WebGLState:",V)}}function Ge(){try{i.texStorage2D(...arguments)}catch(V){Be("WebGLState:",V)}}function U(){try{i.texStorage3D(...arguments)}catch(V){Be("WebGLState:",V)}}function R(){try{i.texImage2D(...arguments)}catch(V){Be("WebGLState:",V)}}function Z(){try{i.texImage3D(...arguments)}catch(V){Be("WebGLState:",V)}}function re(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function ie(V,te){f[V]!==te&&(i.pixelStorei(V,te),f[V]=te)}function ue(V){N.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),N.copy(V))}function ge(V){G.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),G.copy(V))}function j(V,te){let K=l.get(te);K===void 0&&(K=new WeakMap,l.set(te,K));let pe=K.get(V);pe===void 0&&(pe=i.getUniformBlockIndex(te,V.name),i.uniformBlockBinding(te,pe,pe),K.set(V,pe))}function Q(V,te,K){let le=l.get(te).get(V);h[le]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,K),h[le]=K)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},B=null,q={},c={},h={},d=new WeakMap,g=[],v=null,m=!1,x=null,y=null,w=null,_=null,b=null,S=null,p=null,M=new Le(0,0,0),E=0,T=!1,A=null,I=null,P=null,C=null,D=null,N.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ve,bindFramebuffer:ze,drawBuffers:Se,useProgram:we,setBlending:gt,setMaterial:ke,setFlipSided:Mt,setCullFace:xt,setLineWidth:en,setPolygonOffset:wt,setScissorTest:kt,activeTexture:pn,bindTexture:Wn,unbindTexture:X,compressedTexImage2D:Xn,compressedTexImage3D:Tt,texImage2D:R,texImage3D:Z,pixelStorei:ie,getParameter:re,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Ge,texStorage3D:U,texSubImage2D:At,texSubImage3D:ye,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Fe,scissor:ue,viewport:ge,reset:de}}function Gx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,u=new WeakMap,f=new Set,c,d=new WeakMap,g=new Set,v=new FinalizationRegistry(U=>g.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,R){return m?new OffscreenCanvas(U,R):Zr("canvas")}function y(U,R,Z){let re=1,ie=Ge(U);if((ie.width>Z||ie.height>Z)&&(re=Z/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ue=Math.floor(re*ie.width),ge=Math.floor(re*ie.height);c===void 0&&(c=x(ue,ge));let j=R?x(ue,ge):c;return j.width=ue,j.height=ge,j.getContext("2d").drawImage(U,0,0,ue,ge),Oe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ue+"x"+ge+")."),j}else return"data"in U&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),U;return U}function w(U){return U.generateMipmaps}function _(U){i.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,R,Z,re,ie,ue=!1){if(U!==null){if(i[U]!==void 0)return i[U];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=R;if(R===i.RED&&(Z===i.FLOAT&&(j=i.R32F),Z===i.HALF_FLOAT&&(j=i.R16F),Z===i.UNSIGNED_BYTE&&(j=i.R8),Z===i.UNSIGNED_SHORT&&ge&&(j=ge.R16_EXT),Z===i.SHORT&&ge&&(j=ge.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.R8UI),Z===i.UNSIGNED_SHORT&&(j=i.R16UI),Z===i.UNSIGNED_INT&&(j=i.R32UI),Z===i.BYTE&&(j=i.R8I),Z===i.SHORT&&(j=i.R16I),Z===i.INT&&(j=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(j=i.RG32F),Z===i.HALF_FLOAT&&(j=i.RG16F),Z===i.UNSIGNED_BYTE&&(j=i.RG8),Z===i.UNSIGNED_SHORT&&ge&&(j=ge.RG16_EXT),Z===i.SHORT&&ge&&(j=ge.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RG8UI),Z===i.UNSIGNED_SHORT&&(j=i.RG16UI),Z===i.UNSIGNED_INT&&(j=i.RG32UI),Z===i.BYTE&&(j=i.RG8I),Z===i.SHORT&&(j=i.RG16I),Z===i.INT&&(j=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),Z===i.UNSIGNED_INT&&(j=i.RGB32UI),Z===i.BYTE&&(j=i.RGB8I),Z===i.SHORT&&(j=i.RGB16I),Z===i.INT&&(j=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),Z===i.UNSIGNED_INT&&(j=i.RGBA32UI),Z===i.BYTE&&(j=i.RGBA8I),Z===i.SHORT&&(j=i.RGBA16I),Z===i.INT&&(j=i.RGBA32I)),R===i.RGB&&(Z===i.UNSIGNED_SHORT&&ge&&(j=ge.RGB16_EXT),Z===i.SHORT&&ge&&(j=ge.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),R===i.RGBA){let Q=ue?Yr:rt.getTransfer(ie);Z===i.FLOAT&&(j=i.RGBA32F),Z===i.HALF_FLOAT&&(j=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(j=Q===ft?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&ge&&(j=ge.RGBA16_EXT),Z===i.SHORT&&ge&&(j=ge.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function p(U,R){let Z;return U?R===null||R===yn||R===Is?Z=i.DEPTH24_STENCIL8:R===En?Z=i.DEPTH32F_STENCIL8:R===wr&&(Z=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===yn||R===Is?Z=i.DEPTH_COMPONENT24:R===En?Z=i.DEPTH_COMPONENT32F:R===wr&&(Z=i.DEPTH_COMPONENT16),Z}function M(U,R){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==$t&&U.minFilter!==ot?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function E(U){let R=new WeakRef(U);n.get(U).__ref=R,g.add(R),v.register(U,R,R)}function T(U){let R=n.get(U).__ref;R!==void 0&&(g.delete(R),v.unregister(R))}function A(U){P(U.target)}function I(U){C(U.target)}function P(U){U.removeEventListener("dispose",A),T(U),F(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function C(U){U.removeEventListener("dispose",I),T(U),W(U)}function D(){for(let U of g){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?C(R):P(R))}g.clear(),f.clear()}function F(U){let R=n.get(U);if(R.__webglInit===void 0)return;let Z=U.source,re=d.get(Z);if(re){let ie=re[R.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(U),Object.keys(re).length===0&&d.delete(Z)}n.remove(U)}function z(U){let R=n.get(U);i.deleteTexture(R.__webglTexture);let Z=U.source,re=d.get(Z);delete re[R.__cacheKey],o.memory.textures--}function W(U){let R=n.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=U.depthTexture;if(Z&&Z.renderTarget===U&&P(Z),U.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(R.__webglFramebuffer[ie]))for(let ue=0;ue<R.__webglFramebuffer[ie].length;ue++)i.deleteFramebuffer(R.__webglFramebuffer[ie][ue]);else i.deleteFramebuffer(R.__webglFramebuffer[ie]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ie])}else{if(Array.isArray(R.__webglFramebuffer))for(let ie=0;ie<R.__webglFramebuffer.length;ie++)i.deleteFramebuffer(R.__webglFramebuffer[ie]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ie=0;ie<R.__webglColorRenderbuffer.length;ie++)R.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ie]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let re=U.textures;for(let ie=0,ue=re.length;ie<ue;ie++){let ge=n.get(re[ie]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(re[ie])}n.remove(U)}let O=0;function B(){O=0}function q(){return O}function se(U){O=U}function ae(){let U=O;return U>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,U}function N(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function G(U,R){let Z=n.get(U);if(U.isVideoTexture&&Vt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let re=U.image;if(re===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(Z,U,R);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function ne(U,R){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){ke(Z,U,R);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function ce(U,R){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){ke(Z,U,R);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function ee(U,R){let Z=n.get(U);if(U.version>0&&Z.__version!==U.version){Mt(Z,U,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let ve={[sn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Vi]:i.MIRRORED_REPEAT},ze={[$t]:i.NEAREST,[tf]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[ot]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[on]:i.LINEAR_MIPMAP_LINEAR},Se={[of]:i.NEVER,[sh]:i.ALWAYS,[af]:i.LESS,[Ps]:i.LEQUAL,[cf]:i.EQUAL,[ih]:i.GEQUAL,[lf]:i.GREATER,[hf]:i.NOTEQUAL};function we(U,R){if(R.type===En&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ot||R.magFilter===Za||R.magFilter===xo||R.magFilter===on||R.minFilter===ot||R.minFilter===Za||R.minFilter===xo||R.minFilter===on)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ve[R.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ve[R.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ve[R.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ze[R.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ze[R.minFilter]),R.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Se[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===$t||R.minFilter!==xo&&R.minFilter!==on||R.type===En&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Pe(U,R){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",A),E(R));let re=R.source,ie=d.get(re);ie===void 0&&(ie={},d.set(re,ie));let ue=N(R);if(ue!==U.__cacheKey){ie[ue]===void 0&&(ie[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ie[ue].usedTimes++;let ge=ie[U.__cacheKey];ge!==void 0&&(ie[U.__cacheKey].usedTimes--,ge.usedTimes===0&&z(R)),U.__cacheKey=ue,U.__webglTexture=ie[ue].texture}return Z}function Re(U,R,Z){return Math.floor(Math.floor(U/Z)/R)}function gt(U,R,Z,re){let ue=U.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Z,re,R.data);else{ue.sort((V,te)=>V.start-te.start);let ge=0;for(let V=1;V<ue.length;V++){let te=ue[ge],K=ue[V],pe=te.start+te.count,le=Re(K.start,R.width,4),fe=Re(te.start,R.width,4);K.start<=pe+1&&le===fe&&Re(K.start+K.count-1,R.width,4)===le?te.count=Math.max(te.count,K.start+K.count-te.start):(++ge,ue[ge]=K)}ue.length=ge+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let V=0,te=ue.length;V<te;V++){let K=ue[V],pe=Math.floor(K.start/4),le=Math.ceil(K.count/4),fe=pe%R.width,Ie=Math.floor(pe/R.width),$e=le,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,fe,Ie,$e,oe,Z,re,R.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function ke(U,R,Z){let re=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=i.TEXTURE_3D);let ie=Pe(U,R),ue=R.source;t.bindTexture(re,U.__webglTexture,i.TEXTURE0+Z);let ge=n.get(ue);if(ue.version!==ge.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let oe=rt.getPrimaries(rt.workingColorSpace),De=R.colorSpace===Yi?null:rt.getPrimaries(R.colorSpace),Ze=R.colorSpace===Yi||oe===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Q=y(R.image,!1,s.maxTextureSize);Q=Fe(R,Q);let de=r.convert(R.format,R.colorSpace),V=r.convert(R.type),te=S(R.internalFormat,de,V,R.normalized,R.colorSpace,R.isVideoTexture);we(re,R);let K,pe=R.mipmaps,le=R.isVideoTexture!==!0,fe=ge.__version===void 0||ie===!0,Ie=ue.dataReady,$e=M(R,Q);if(R.isDepthTexture)te=p(R.format===qi,R.type),fe&&(le?t.texStorage2D(i.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,te,Q.width,Q.height,0,de,V,null));else if(R.isDataTexture)if(pe.length>0){le&&fe&&t.texStorage2D(i.TEXTURE_2D,$e,te,pe[0].width,pe[0].height);for(let oe=0,De=pe.length;oe<De;oe++)K=pe[oe],le?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,de,V,K.data):t.texImage2D(i.TEXTURE_2D,oe,te,K.width,K.height,0,de,V,K.data);R.generateMipmaps=!1}else le?(fe&&t.texStorage2D(i.TEXTURE_2D,$e,te,Q.width,Q.height),Ie&&gt(R,Q,de,V)):t.texImage2D(i.TEXTURE_2D,0,te,Q.width,Q.height,0,de,V,Q.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){le&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,te,pe[0].width,pe[0].height,Q.depth);for(let oe=0,De=pe.length;oe<De;oe++)if(K=pe[oe],R.format!==Mn)if(de!==null)if(le){if(Ie)if(R.layerUpdates.size>0){let Ze=mh(K.width,K.height,R.format,R.type);for(let _e of R.layerUpdates){let dt=K.data.subarray(_e*Ze/K.data.BYTES_PER_ELEMENT,(_e+1)*Ze/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,_e,K.width,K.height,1,de,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,de,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,te,K.width,K.height,Q.depth,0,K.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,de,V,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,te,K.width,K.height,Q.depth,0,de,V,K.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(i.TEXTURE_2D,$e,te,pe[0].width,pe[0].height);for(let oe=0,De=pe.length;oe<De;oe++)K=pe[oe],R.format!==Mn?de!==null?le?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,de,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,te,K.width,K.height,0,K.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,de,V,K.data):t.texImage2D(i.TEXTURE_2D,oe,te,K.width,K.height,0,de,V,K.data)}else if(R.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,te,Q.width,Q.height,Q.depth),Ie)if(R.layerUpdates.size>0){let oe=mh(Q.width,Q.height,R.format,R.type);for(let De of R.layerUpdates){let Ze=Q.data.subarray(De*oe/Q.data.BYTES_PER_ELEMENT,(De+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,Q.width,Q.height,1,de,V,Ze)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,V,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,de,V,Q.data);else if(R.isData3DTexture)le?(fe&&t.texStorage3D(i.TEXTURE_3D,$e,te,Q.width,Q.height,Q.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,V,Q.data)):t.texImage3D(i.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,de,V,Q.data);else if(R.isFramebufferTexture){if(fe)if(le)t.texStorage2D(i.TEXTURE_2D,$e,te,Q.width,Q.height);else{let oe=Q.width,De=Q.height;for(let Ze=0;Ze<$e;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,te,oe,De,0,de,V,null),oe>>=1,De>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Q.parentNode!==oe){oe.appendChild(Q),f.add(R),oe.onpaint=De=>{let Ze=De.changedElements;for(let _e of f)Ze.includes(_e.image)&&(_e.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let Ze=i.RGBA,_e=i.RGBA,dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,_e,dt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(le&&fe){let oe=Ge(pe[0]);t.texStorage2D(i.TEXTURE_2D,$e,te,oe.width,oe.height)}for(let oe=0,De=pe.length;oe<De;oe++)K=pe[oe],le?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,de,V,K):t.texImage2D(i.TEXTURE_2D,oe,te,de,V,K);R.generateMipmaps=!1}else if(le){if(fe){let oe=Ge(Q);t.texStorage2D(i.TEXTURE_2D,$e,te,oe.width,oe.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,V,Q)}else t.texImage2D(i.TEXTURE_2D,0,te,de,V,Q);w(R)&&R.mipmapsAutoUpdate===!0&&_(re),ge.__version=ue.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Mt(U,R,Z){if(R.image.length!==6)return;let re=Pe(U,R),ie=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Z);let ue=n.get(ie);if(ie.version!==ue.__version||re===!0){t.activeTexture(i.TEXTURE0+Z);let ge=rt.getPrimaries(rt.workingColorSpace),j=R.colorSpace===Yi?null:rt.getPrimaries(R.colorSpace),Q=R.colorSpace===Yi||ge===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=R.isCompressedTexture||R.image[0].isCompressedTexture,V=R.image[0]&&R.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!de&&!V?te[_e]=y(R.image[_e],!0,s.maxCubemapSize):te[_e]=V?R.image[_e].image:R.image[_e],te[_e]=Fe(R,te[_e]);let K=te[0],pe=r.convert(R.format,R.colorSpace),le=r.convert(R.type),fe=S(R.internalFormat,pe,le,R.normalized,R.colorSpace),Ie=R.isVideoTexture!==!0,$e=ue.__version===void 0||re===!0,oe=ie.dataReady,De=M(R,K);we(i.TEXTURE_CUBE_MAP,R);let Ze;if(R.isDepthTexture){if(fe=p(R.format===qi,R.type),$e)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,K.width,K.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,K.width,K.height,0,pe,le,null)}else if(de){Ie&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,fe,K.width,K.height);for(let _e=0;_e<6;_e++){Ze=te[_e].mipmaps;for(let dt=0;dt<Ze.length;dt++){let Yt=Ze[dt];R.format!==Mn?pe!==null?Ie?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,0,0,Yt.width,Yt.height,pe,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,fe,Yt.width,Yt.height,0,Yt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,0,0,Yt.width,Yt.height,pe,le,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,fe,Yt.width,Yt.height,0,pe,le,Yt.data)}}}else{if(Ze=R.mipmaps,Ie&&$e){Ze.length>0&&De++;let _e=Ge(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,fe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(V){Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,pe,le,te[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,te[_e].width,te[_e].height,0,pe,le,te[_e].data);for(let dt=0;dt<Ze.length;dt++){let es=Ze[dt].image[_e].image;Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,0,0,es.width,es.height,pe,le,es.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,fe,es.width,es.height,0,pe,le,es.data)}}else{Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,pe,le,te[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,pe,le,te[_e]);for(let dt=0;dt<Ze.length;dt++){let Yt=Ze[dt];Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,0,0,pe,le,Yt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,fe,pe,le,Yt.image[_e])}}}w(R)&&R.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ue.__version=ie.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function xt(U,R,Z,re,ie,ue){let ge=r.convert(Z.format,Z.colorSpace),j=r.convert(Z.type),Q=S(Z.internalFormat,ge,j,Z.normalized,Z.colorSpace),de=n.get(R),V=n.get(Z);if(V.__renderTarget=R,!de.__hasExternalTextures){let te=Math.max(1,R.width>>ue),K=Math.max(1,R.height>>ue);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,ue,Q,te,K,R.depth,0,ge,j,null):t.texImage2D(ie,ue,Q,te,K,0,ge,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ie,V.__webglTexture,0,At(R)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ie,V.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(U,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,U),R.depthBuffer){let re=R.depthTexture,ie=re&&re.isDepthTexture?re.type:null,ue=p(R.stencilBuffer,ie),ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(R),ue,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(R),ue,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ue,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,U)}else{let re=R.textures;for(let ie=0;ie<re.length;ie++){let ue=re[ie],ge=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),Q=S(ue.internalFormat,ge,j,ue.normalized,ue.colorSpace);ye(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(R),Q,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(R),Q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Q,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(U,R,Z){let re=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(R.depthTexture);ie.__renderTarget=R;let ue=re?R.depthTexture.image[0]:R.depthTexture.image;(!ie.__webglTexture||ue.width!==R.width||ue.height!==R.height)&&(ue.width=R.width,ue.height=R.height,R.depthTexture.needsUpdate=!0),re?ee(R.depthTexture,0):G(R.depthTexture,0);let ge=ie.__webglTexture,j=At(R),Q=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,de=R.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Gi)ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,ge,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,ge,0);else if(R.depthTexture.format===qi)ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,ge,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(U){let R=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let re=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let ie=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),R.__depthDisposeCallback=ie}R.__boundDepthTexture=re}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let re=0;re<6;re++)wt(R.__webglFramebuffer[re],U,re);else U.texture.mipmaps.length>0?wt(R.__webglFramebuffer[0],U,0):wt(R.__webglFramebuffer,U,0);else if(Z){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=i.createRenderbuffer(),en(R.__webglDepthbuffer[re],U,!1);else{let ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ue)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),en(R.__webglDepthbuffer,U,!1);else{let ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(U,R,Z){let re=n.get(U);R!==void 0&&xt(re.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&kt(U)}function Wn(U){let R=U.texture,Z=n.get(U),re=n.get(R);U.addEventListener("dispose",I),E(U);let ie=U.textures,ue=U.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=R.version,o.memory.textures++),ue){Z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(R.mipmaps.length>0){Z.__webglFramebuffer[j]=[];for(let Q=0;Q<R.mipmaps.length;Q++)Z.__webglFramebuffer[j][Q]=i.createFramebuffer()}else Z.__webglFramebuffer[j]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let j=0;j<R.mipmaps.length;j++)Z.__webglFramebuffer[j]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ge)for(let j=0,Q=ie.length;j<Q;j++){let de=n.get(ie[j]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&ye(U)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){let Q=ie[j];Z.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[j]);let de=r.convert(Q.format,Q.colorSpace),V=r.convert(Q.type),te=S(Q.internalFormat,de,V,Q.normalized,Q.colorSpace,U.isXRRenderTarget===!0),K=At(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,te,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Z.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),en(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),we(i.TEXTURE_CUBE_MAP,R);for(let j=0;j<6;j++)if(R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)xt(Z.__webglFramebuffer[j][Q],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else xt(Z.__webglFramebuffer[j],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(R)?_(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let j=0,Q=ie.length;j<Q;j++){let de=ie[j],V=n.get(de),te=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(te=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,V.__webglTexture),we(te,de),xt(Z.__webglFramebuffer,U,de,i.COLOR_ATTACHMENT0+j,te,0),w(de)&&_(te)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(j=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),we(j,R),R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)xt(Z.__webglFramebuffer[Q],U,R,i.COLOR_ATTACHMENT0,j,Q);else xt(Z.__webglFramebuffer,U,R,i.COLOR_ATTACHMENT0,j,0);w(R)?_(j):R.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&kt(U)}function X(U){let R=U.textures;for(let Z=0,re=R.length;Z<re;Z++){let ie=R[Z];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let ue=b(U),ge=n.get(ie).__webglTexture;t.bindTexture(ue,ge),_(ue),t.unbindTexture()}}}let Xn=[];function Tt(U){if(U.samples>0){if(ye(U)===!1){let R=U.textures,Z=U.width,re=U.height,ie=i.COLOR_BUFFER_BIT,ue=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(U),j=R.length>1;if(j)for(let de=0;de<R.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<R.length;de++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let V=n.get(R[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,Z,re,0,0,Z,re,ie,i.NEAREST),h===!0&&(Xn.length=0,Xn.push(i.COLOR_ATTACHMENT0+de),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Xn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let de=0;de<R.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let V=n.get(R[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&h){let R=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function At(U){return Math.min(s.maxSamples,U.samples)}function ye(U){let R=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Vt(U){let R=o.render.frame;u.get(U)!==R&&(u.set(U,R),U.update())}function Fe(U,R){let Z=U.colorSpace,re=U.format,ie=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==qr&&Z!==Yi&&(rt.getTransfer(Z)===ft?(re!==Mn||ie!==fn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",Z)),R}function Ge(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=se,this.setTexture2D=G,this.setTexture2DArray=ne,this.setTexture3D=ce,this.setTextureCube=ee,this.rebindTextures=pn,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ye,this.dispose=D}function Hx(i,e){function t(n,s=Yi){let r,o=rt.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===jl)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===yn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===Mn)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===bn)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===vo||n===yo||n===_o||n===Mo)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac||n===cc||n===lc||n===bo||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Rc||n===So||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ke({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,u=null,f=null,c=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new wh,x={},y=t.getContextAttributes(),w=null,_=null,b=[],S=[],p=new Ue,M=null,E=null,T=new nn;T.viewport=new nt;let A=new nn;A.viewport=new nt;let I=[T,A],P=new Xa,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let G=b[N];return G===void 0&&(G=new gr,b[N]=G),G.getTargetRaySpace()},this.getControllerGrip=function(N){let G=b[N];return G===void 0&&(G=new gr,b[N]=G),G.getGripSpace()},this.getHand=function(N){let G=b[N];return G===void 0&&(G=new gr,b[N]=G),G.getHandSpace()};function F(N){let G=S.indexOf(N.inputSource);if(G===-1)return;let ne=b[G];ne!==void 0&&(ne.update(N.inputSource,N.frame,l||o),ne.dispatchEvent({type:N.type,data:N.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let N=0;N<b.length;N++){let G=S[N];G!==null&&(S[N]=null,b[N].disconnect(G))}C=null,D=null,m.reset();for(let N in x)delete x[N];if(e.setRenderTarget(w),d=null,c=null,f=null,s=null,_=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),E!==null){let N=E.camera;N.fov=E.fov,N.zoom=E.zoom,N.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ce=null,ee=null;y.depth&&(ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?qi:Gi,ce=y.stencil?Is:yn);let ve={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(ve),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),_=new pt(c.textureWidth,c.textureHeight,{format:Mn,type:fn,depthTexture:new rn(c.textureWidth,c.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new pt(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(N){for(let G=0;G<N.removed.length;G++){let ne=N.removed[G],ce=S.indexOf(ne);ce>=0&&(S[ce]=null,b[ce].disconnect(ne))}for(let G=0;G<N.added.length;G++){let ne=N.added[G],ce=S.indexOf(ne);if(ce===-1){for(let ve=0;ve<b.length;ve++)if(ve>=S.length){S.push(ne),ce=ve;break}else if(S[ve]===null){S[ve]=ne,ce=ve;break}if(ce===-1)break}let ee=b[ce];ee&&ee.connect(ne)}}function O(N,G){G===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(G.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let G=N.near,ne=N.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),P.near=A.near=T.near=G,P.far=A.far=T.far=ne,(C!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,D=P.far),P.layers.mask=N.layers.mask|6,T.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let ce=N.parent,ee=P.cameras;O(P,ce);for(let ve=0;ve<ee.length;ve++)O(ee[ve],ce);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&N.isPerspectiveCamera&&(E={camera:N,fov:N.fov,zoom:N.zoom}),B(N,P,ce)};function B(N,G,ne){ne===null?N.matrix.copy(G.matrixWorld):(N.matrix.copy(ne.matrixWorld),N.matrix.invert(),N.matrix.multiply(G.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(G.projectionMatrix),N.projectionMatrixInverse.copy(G.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=dr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(c===null&&d===null))return h},this.setFoveation=function(N){h=N,c!==null&&(c.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(N){return x[N]};let q=null;function se(N,G){if(u=G.getViewerPose(l||o),g=G,u!==null){let ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ce=!1;ne.length!==P.cameras.length&&(P.cameras.length=0,ce=!0);for(let Se=0;Se<ne.length;Se++){let we=ne[Se],Pe=null;if(d!==null)Pe=d.getViewport(we);else{let gt=f.getViewSubImage(c,we);Pe=gt.viewport,Se===0&&(e.setRenderTargetTextures(_,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(_))}let Re=I[Se];Re===void 0&&(Re=new nn,Re.layers.enable(Se),Re.viewport=new nt,I[Se]=Re),Re.matrix.fromArray(we.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(we.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Se===0&&(P.matrix.copy(Re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ce===!0&&P.cameras.push(Re)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Se=f.getDepthInformation(ne[0]);Se&&Se.isValid&&Se.texture&&m.init(Se,s.renderState)}if(ee&&ee.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Se=0;Se<ne.length;Se++){let we=ne[Se].camera;if(we){let Pe=x[we];Pe||(Pe=new ro,x[we]=Pe);let Re=f.getCameraImage(we);Pe.sourceTexture=Re}}}}for(let ne=0;ne<b.length;ne++){let ce=S[ne],ee=b[ne];ce!==null&&ee!==void 0&&ee.update(ce,G,l||o)}q&&q(N,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let ae=new kf;ae.setAnimationLoop(se),this.setAnimationLoop=function(N){q=N},this.dispose=function(){}}},qx=new Xe,$f=new Ve;$f.set(-1,0,0,0,1,0,0,0,1);function Yx(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,fh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,w,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),c(m,x),x.isMeshPhysicalMaterial&&d(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?h(m,x,y,w):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===vn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===vn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),w=y.envMap,_=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($f),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function h(m,x,y,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=w*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function c(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===vn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zx(i,e,t,n){let s={},r={};function o(y,w){let _=w.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,w){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(y,b);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function h(y){let w=i.createBuffer(),_=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,p=_.length;S<p;S++){let M=_[S];if(Array.isArray(M))for(let E=0,T=M.length;E<T;E++)u(M[E],S,E,b);else u(M,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,_,b){if(c(y,w,_,b)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let M=0;for(let E=0;E<p.length;E++){let T=p[E],A=v(T,!0);f(T,y.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,w,_){typeof y=="number"||typeof y=="boolean"?w[_]=y:y.isMatrix3?(w[_]=y.elements[0],w[_+1]=y.elements[1],w[_+2]=y.elements[2],w[_+3]=0,w[_+4]=y.elements[3],w[_+5]=y.elements[4],w[_+6]=y.elements[5],w[_+7]=0,w[_+8]=y.elements[6],w[_+9]=y.elements[7],w[_+10]=y.elements[8],w[_+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-_),_):y.toArray(w,_)}function c(y,w,_,b){let S=y.value,p=w+"_"+_;if(Array.isArray(S)){b[p]===void 0&&(b[p]=[]);let M=b[p],E=!1;for(let T=0;T<S.length;T++)d(S[T],M,T)===!0&&(E=!0);return E}return d(S,b,p)}function d(y,w,_){if(w[_]===void 0)return typeof y=="number"||typeof y=="boolean"?w[_]=y:ArrayBuffer.isView(y)?w[_]=y.slice():w[_]=y.clone(),!0;{let b=w[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function g(y){let w=y.uniforms,_=0,b=16;for(let p=0,M=w.length;p<M;p++){let E=Array.isArray(w[p])?w[p]:[w[p]];for(let T=0,A=E.length;T<A;T++){let I=E[T],P=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(w[p])||Array.isArray(I.value),D=_;for(let z=0,W=P.length;z<W;z++){let O=P[z],B=v(O,C),q=_%b,se=q%B.boundary,ae=q+se;_+=se,ae!==0&&b-ae<B.storage&&(_+=b-ae),z===0&&(D=_),_+=B.storage}let F=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new F((_-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let S=_%b;return S>0&&(_+=b-S),y.__size=_,y.__cache={},this}function v(y,w){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var Jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function $x(){return Mi===null&&(Mi=new zt(Jx,16,16,fs,_n),Mi.name="DFG_LUT",Mi.minFilter=ot,Mi.magFilter=ot,Mi.wrapS=pi,Mi.wrapT=pi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Uc=class{constructor(e={}){let{canvas:t=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:d=fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=d,m=new Set([ec,Qa,ja]),x=new Set([fn,yn,wr,Is,$a,Ka]),y=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,S=null,p=[],M=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,I=null,P=null,C=null,D=null;this._outputColorSpace=On;let F=0,z=0,W=null,O=-1,B=null,q=new nt,se=new nt,ae=null,N=new Le(0),G=0,ne=t.width,ce=t.height,ee=1,ve=null,ze=null,Se=new nt(0,0,ne,ce),we=new nt(0,0,ne,ce),Pe=!1,Re=new vi,gt=new Ea,ke=!1,Mt=!1,xt=new Xe,en=new k,wt=new nt,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pn=!1;function Wn(){return W===null?ee:1}let X=n;function Xn(L,H){return t.getContext(L,H)}let Tt,At,ye,Vt,Fe,Ge,U,R,Z,re,ie,ue,ge,j,Q,de,V,te,K,pe,le,fe,Ie;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",_e,!1),X===null){let H="webgl2";if(X=Xn(H,L),X===null)throw Xn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(L){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Be("WebGLRenderer: "+L.message),L}function $e(){Tt=new a1(X),Tt.init(),le=new Hx(X,Tt),At=new $g(X,Tt,e,le),ye=new Vx(X,Tt),At.reversedDepthBuffer&&c&&ye.buffers.depth.setReversed(!0),P=X.createFramebuffer(),C=X.createFramebuffer(),D=X.createFramebuffer(),Vt=new h1(X),Fe=new Ex,Ge=new Gx(X,Tt,ye,Fe,At,le,Vt),U=new o1(T),R=new fm(X),fe=new Zg(X,R),Z=new c1(X,R,Vt,fe),re=new f1(X,Z,R,fe,Vt),te=new u1(X,At,Ge),Q=new Kg(Fe),ie=new Ax(T,U,Tt,At,fe,Q),ue=new Yx(T,Fe),ge=new Rx,j=new Ux(Tt),V=new Yg(T,U,ye,re,g,h),de=new kx(T,re,At),Ie=new Zx(X,Vt,At,ye),K=new Jg(X,Tt,Vt),pe=new l1(X,Tt,Vt),Vt.programs=ie.programs,T.capabilities=At,T.extensions=Tt,T.properties=Fe,T.renderLists=ge,T.shadowMap=de,T.state=ye,T.info=Vt}v!==fn&&(E=new p1(v,t.width,t.height,a,s,r));let oe=new Th(T,X);this.xr=oe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=Tt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Tt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(L){L!==void 0&&(ee=L,this.setSize(ne,ce,!1))},this.getSize=function(L){return L.set(ne,ce)},this.setSize=function(L,H,$=!0){if(oe.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=L,ce=H,t.width=Math.floor(L*ee),t.height=Math.floor(H*ee),$===!0&&(t.style.width=L+"px",t.style.height=H+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(ne*ee,ce*ee).floor()},this.setDrawingBufferSize=function(L,H,$){ne=L,ce=H,ee=$,t.width=Math.floor(L*$),t.height=Math.floor(H*$),this.setViewport(0,0,L,H)},this.setEffects=function(L){if(v===fn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let H=0;H<L.length;H++)if(L[H].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(q)},this.getViewport=function(L){return L.copy(Se)},this.setViewport=function(L,H,$,Y){L.isVector4?Se.set(L.x,L.y,L.z,L.w):Se.set(L,H,$,Y),ye.viewport(q.copy(Se).multiplyScalar(Wn()).round())},this.getScissor=function(L){return L.copy(we)},this.setScissor=function(L,H,$,Y){L.isVector4?we.set(L.x,L.y,L.z,L.w):we.set(L,H,$,Y),ye.scissor(se.copy(we).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(L){ye.setScissorTest(Pe=L)},this.setOpaqueSort=function(L){ve=L},this.setTransparentSort=function(L){ze=L},this.getClearColor=function(L){return L.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(L=!0,H=!0,$=!0){let Y=0;if(L){let J=!1;if(W!==null){let xe=W.texture.format;J=m.has(xe)}if(J){let xe=W.texture.type,Te=x.has(xe),me=V.getClearColor(),be=V.getClearAlpha(),Ce=me.r,He=me.g,it=me.b;Te?(y[0]=Ce,y[1]=He,y[2]=it,y[3]=be,X.clearBufferuiv(X.COLOR,0,y)):(w[0]=Ce,w[1]=He,w[2]=it,w[3]=be,X.clearBufferiv(X.COLOR,0,w))}else Y|=X.COLOR_BUFFER_BIT}H&&(Y|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&X.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),I=L},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),V.dispose(),ge.dispose(),j.dispose(),Ge.dispose(),Fe.dispose(),U.dispose(),re.dispose(),Z.dispose(),fe.dispose(),Ie.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Xh),oe.removeEventListener("sessionend",qh),ys.stop()};function De(L){L.preventDefault(),Jr("WebGLRenderer: Context Lost."),A=!0}function Ze(){Jr("WebGLRenderer: Context Restored."),A=!1;let L=Vt.autoReset,H=de.enabled,$=de.autoUpdate,Y=de.needsUpdate,J=de.type;$e(),Vt.autoReset=L,de.enabled=H,de.autoUpdate=$,de.needsUpdate=Y,de.type=J}function _e(L){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function dt(L){let H=L.target;H.removeEventListener("dispose",dt),Yt(H)}function Yt(L){es(L),Fe.remove(L)}function es(L){let H=Fe.get(L).programs;H!==void 0&&(H.forEach(function($){ie.releaseProgram($)}),L.isShaderMaterial&&ie.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,$,Y,J,xe){H===null&&(H=kt);let Te=J.isMesh&&J.matrixWorld.determinantAffine()<0,me=fp(L,H,$,Y,J);ye.setMaterial(Y,Te);let be=$.index,Ce=1;if(Y.wireframe===!0){if(be=Z.getWireframeAttribute($),be===void 0)return;Ce=2}let He=$.drawRange,it=$.attributes.position,Ae=He.start*Ce,st=(He.start+He.count)*Ce;xe!==null&&(Ae=Math.max(Ae,xe.start*Ce),st=Math.min(st,(xe.start+xe.count)*Ce)),be!==null?(Ae=Math.max(Ae,0),st=Math.min(st,be.count)):it!=null&&(Ae=Math.max(Ae,0),st=Math.min(st,it.count));let Ut=st-Ae;if(Ut<0||Ut===1/0)return;fe.setup(J,Y,me,$,be);let _t,vt=K;if(be!==null&&(_t=R.get(be),vt=pe,vt.setIndex(_t)),J.isMesh)Y.wireframe===!0?(ye.setLineWidth(Y.wireframeLinewidth*Wn()),vt.setMode(X.LINES)):vt.setMode(X.TRIANGLES);else if(J.isLine){let an=Y.linewidth;an===void 0&&(an=1),ye.setLineWidth(an*Wn()),J.isLineSegments?vt.setMode(X.LINES):J.isLineLoop?vt.setMode(X.LINE_LOOP):vt.setMode(X.LINE_STRIP)}else J.isPoints?vt.setMode(X.POINTS):J.isSprite&&vt.setMode(X.TRIANGLES);if(J.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))vt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let an=J._multiDrawStarts,Ee=J._multiDrawCounts,mn=J._multiDrawCount,ut=be?R.get(be).bytesPerElement:1,_s=Fe.get(Y).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)_s.setValue(X,"_gl_DrawID",cn),vt.render(an[cn]/ut,Ee[cn])}else if(J.isInstancedMesh)vt.renderInstances(Ae,Ut,J.count);else if($.isInstancedBufferGeometry){let an=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ee=Math.min($.instanceCount,an);vt.renderInstances(Ae,Ut,Ee)}else vt.render(Ae,Ut)};function Wh(L,H,$,Y){I!==null&&L.isNodeMaterial&&I.setObject(Y,L),ke===!0&&Q.setState(L,$,!1),L.transparent===!0&&L.side===lt&&L.forceSinglePass===!1?(L.side=vn,L.needsUpdate=!0,Ur(L,H,Y),L.side=us,L.needsUpdate=!0,Ur(L,H,Y),L.side=lt):Ur(L,H,Y)}this.compile=function(L,H,$=null){$===null&&($=L),I!==null&&I.renderStart(L,H,$),S=j.get($),S.init(H),M.push(S),$.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),L!==$&&L.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Mt=this.localClippingEnabled,ke=Q.init(this.clippingPlanes,Mt),ke===!0&&Q.setGlobalState(this.clippingPlanes,H),I!==null&&de.render(S.state.shadowsArray,$,H);let Y=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xe=J.material;if(xe)if(Array.isArray(xe))for(let Te=0;Te<xe.length;Te++){let me=xe[Te];Wh(me,$,H,J),Y.add(me)}else Wh(xe,$,H,J),Y.add(xe)}),S=M.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(L,H,$=null){let Y=this.compile(L,H,$);return new Promise(J=>{function xe(){if(Y.forEach(function(Te){let be=Fe.get(Te).currentProgram;(be===void 0||be.isReady())&&Y.delete(Te)}),Y.size===0){J(L);return}setTimeout(xe,10)}Tt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let rl=null;function hp(L){rl&&rl(L)}function Xh(){ys.stop()}function qh(){ys.start()}let ys=new kf;ys.setAnimationLoop(hp),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(L){rl=L,oe.setAnimationLoop(L),L===null?ys.stop():ys.start()},oe.addEventListener("sessionstart",Xh),oe.addEventListener("sessionend",qh),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(L,H);let $=oe.enabled===!0&&oe.isPresenting===!0,Y=E!==null&&(W===null||$)&&E.begin(T,W);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(H),H=oe.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,H,W),S=j.get(L,M.length),S.init(H),S.state.textureUnits=Ge.getTextureUnits(),M.push(S),xt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?gt.setFromArrayCamera(H):Re.setFromProjectionMatrix(xt,Yn,H.reversedDepth),Mt=this.localClippingEnabled,ke=Q.init(this.clippingPlanes,Mt),b=ge.get(L,p.length),b.init(),p.push(b),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Te=T.xr.getDepthSensingMesh();Te!==null&&ol(Te,H,-1/0,T.sortObjects)}ol(L,H,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(S.state.lightsArray),T.sortObjects===!0&&b.sort(ve,ze),pn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,pn&&V.addToRenderList(b,L),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Q.beginShadows();let J=S.state.shadowsArray;if(de.render(J,L,H),ke===!0&&Q.endShadows(),(Y&&E.hasRenderPass())===!1){let Te=b.opaque,me=b.transmissive;if(S.setupLights(),H.isArrayCamera){let be=H.cameras;if(me.length>0)for(let Ce=0,He=be.length;Ce<He;Ce++){let it=be[Ce];Zh(Te,me,L,it)}pn&&V.render(L);for(let Ce=0,He=be.length;Ce<He;Ce++){let it=be[Ce];Yh(b,L,it,it.viewport)}}else me.length>0&&Zh(Te,me,L,H),pn&&V.render(L),Yh(b,L,H)}W!==null&&z===0&&(Ge.updateMultisampleRenderTarget(W),Ge.updateRenderTargetMipmap(W)),Y&&E.end(T),L.isScene===!0&&L.onAfterRender(T,L,H),fe.resetDefaultState(),O=-1,B=null,M.pop(),M.length>0?(S=M[M.length-1],Ge.setTextureUnits(S.state.textureUnits),ke===!0&&Q.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,I!==null&&I.renderEnd()};function ol(L,H,$,Y){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)$=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Te=H.isArrayCamera?gt:Re;if(!L.frustumCulled||L.intersectsFrustum(Te)){Y&&wt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(xt);let me=re.update(L),be=L.material;be.visible&&b.push(L,me,be,$,wt.z,null,H)}}else if(L.isMesh||L.isLine||L.isPoints){let Te=H.isArrayCamera?gt:Re;if(!L.frustumCulled||L.intersectsFrustum(Te)){let me=re.update(L),be=L.material;if(Y&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),wt.copy(L.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),wt.copy(me.boundingSphere.center)),wt.applyMatrix4(L.matrixWorld).applyMatrix4(xt)),Array.isArray(be)){let Ce=me.groups;for(let He=0,it=Ce.length;He<it;He++){let Ae=Ce[He],st=be[Ae.materialIndex];st&&st.visible&&b.push(L,me,st,$,wt.z,Ae,H)}}else be.visible&&b.push(L,me,be,$,wt.z,null,H)}}}let xe=L.children;for(let Te=0,me=xe.length;Te<me;Te++)ol(xe[Te],H,$,Y)}function Yh(L,H,$,Y){let{opaque:J,transmissive:xe,transparent:Te}=L;S.setupLightsView($),ke===!0&&Q.setGlobalState(T.clippingPlanes,$),Y&&ye.viewport(q.copy(Y)),J.length>0&&Ho(J,H,$),xe.length>0&&Ho(xe,H,$),Te.length>0&&Ho(Te,H,$),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Zh(L,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Ae=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new pt(1,1,{generateMipmaps:!0,type:Ae?_n:fn,minFilter:on,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let xe=S.state.transmissionRenderTarget[Y.id],Te=Y.viewport||q;xe.setSize(Te.z*T.transmissionResolutionScale,Te.w*T.transmissionResolutionScale);let me=T.getRenderTarget(),be=T.getActiveCubeFace(),Ce=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(N),G=T.getClearAlpha(),G<1&&T.setClearColor(16777215,.5),T.clear(),pn&&V.render($);let He=T.toneMapping;T.toneMapping=yi;let it=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),ke===!0&&Q.setGlobalState(T.clippingPlanes,Y),Ho(L,$,Y),Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let st=0,Ut=H.length;st<Ut;st++){let _t=H[st],{object:vt,geometry:an,material:Ee,group:mn}=_t;if(Ee.side===lt&&vt.layers.test(Y.layers)){let ut=Ee.side;Ee.side=vn,Ee.needsUpdate=!0,Jh(vt,$,Y,an,Ee,mn),Ee.side=ut,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe))}T.setRenderTarget(me,be,Ce),T.setClearColor(N,G),it!==void 0&&(Y.viewport=it),T.toneMapping=He}function Ho(L,H,$){let Y=H.isScene===!0?H.overrideMaterial:null;for(let J=0,xe=L.length;J<xe;J++){let Te=L[J],{object:me,geometry:be,group:Ce}=Te,He=Te.material;He.allowOverride===!0&&Y!==null&&(He=Y),me.layers.test($.layers)&&Jh(me,H,$,be,He,Ce)}}function Jh(L,H,$,Y,J,xe){I!==null&&J.isNodeMaterial&&I.setObject(L,J),L.onBeforeRender(T,H,$,Y,J,xe),L.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(T,H,$,Y,L,xe),J.transparent===!0&&J.side===lt&&J.forceSinglePass===!1?(J.side=vn,J.needsUpdate=!0,T.renderBufferDirect($,H,Y,J,L,xe),J.side=us,J.needsUpdate=!0,T.renderBufferDirect($,H,Y,J,L,xe),J.side=lt):T.renderBufferDirect($,H,Y,J,L,xe),L.onAfterRender(T,H,$,Y,J,xe)}function $h(L){let H=0;for(let $ of L)$.texture!==null&&H++;return H}function Ur(L,H,$){H.isScene!==!0&&(H=kt);let Y=Fe.get(L),J=S.state.lights,xe=S.state.shadowsArray,Te=J.state.version,me=ie.getParameters(L,J.state,xe,H,$,S.state.lightProbeGridArray),be=ie.getProgramCacheKey(me),Ce=Y.programs;Y.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let He=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Y.envMap=U.get(L.envMap||Y.environment,He),Y.envMapRotation=Y.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,Ce===void 0&&(L.addEventListener("dispose",dt),Ce=new Map,Y.programs=Ce,Y.programVariants=new Map);let it=Ce.get(be);if(it!==void 0){if(Y.currentProgram===it&&Y.lightsStateVersion===Te)return jh(L,me),it}else me.uniforms=ie.getUniforms(L),I!==null&&L.isNodeMaterial&&I.build(L,$,me),L.onBeforeCompile(me,T),it=ie.acquireProgram(me,be),Ce.set(be,it),Y.uniforms=me.uniforms;let Ae=Y.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ae.clippingPlanes=Q.uniform),jh(L,me),Y.needsLights=pp(L),Y.lightsStateVersion=Te,Y.needsLights&&(Ae.ambientLightColor.value=J.state.ambient,Ae.lightProbe.value=J.state.probe,Ae.sunLights.value=J.state.sun,Ae.sunLightShadows.value=J.state.sunShadow,Ae.directionalLights.value=J.state.directional,Ae.directionalLightShadows.value=J.state.directionalShadow,Ae.spotLights.value=J.state.spot,Ae.spotLightShadows.value=J.state.spotShadow,Ae.rectAreaLights.value=J.state.rectArea,Ae.ltc_1.value=J.state.rectAreaLTC1,Ae.ltc_2.value=J.state.rectAreaLTC2,Ae.pointLights.value=J.state.point,Ae.pointLightShadows.value=J.state.pointShadow,Ae.hemisphereLights.value=J.state.hemi,Ae.sunShadowMatrix.value=J.state.sunShadowMatrix,Ae.sunShadowCascade.value=J.state.sunShadowCascade,Ae.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ae.spotLightMatrix.value=J.state.spotLightMatrix,Ae.spotLightMap.value=J.state.spotLightMap,Ae.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=$h(S.state.lightProbeGridArray),Y.currentProgram=it,Y.uniformsList=null,it}function up(L,H,$,Y,J){let xe=Fe.get(L),Te=xe.currentProgram.id+","+Y+","+J,me=xe.programVariants.get(Te);return me===void 0?(me=Ur(L,H,$),xe.programVariants.set(Te,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=Y,xe.toneMapping=J),me}function Kh(L){if(L.uniformsList===null){let H=L.currentProgram.getUniforms();L.uniformsList=Tr.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function jh(L,H){let $=Fe.get(L);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function fp(L,H,$,Y,J){H.isScene!==!0&&(H=kt),Ge.resetTextureUnits();let xe=H.fog,Te=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,me=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:rt.workingColorSpace,be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ce=U.get(Y.envMap||Te,be),He=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,it=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ae=!!$.morphAttributes.position,st=!!$.morphAttributes.normal,Ut=!!$.morphAttributes.color,_t=yi;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(_t=T.toneMapping);let vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,an=vt!==void 0?vt.length:0,Ee=Fe.get(Y),mn=S.state.lights;if(ke===!0&&(Mt===!0||L!==B)){let Et=L===B&&Y.id===O;Q.setState(Y,L,Et)}let ut=!1,_s=!1;Y.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==mn.state.version||J.isBatchedMesh&&Ee.batching===!1||!J.isBatchedMesh&&Ee.batching===!0||J.isBatchedMesh&&Ee.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ee.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ee.instancing===!1||!J.isInstancedMesh&&Ee.instancing===!0||J.isSkinnedMesh&&Ee.skinning===!1||!J.isSkinnedMesh&&Ee.skinning===!0||J.isInstancedMesh&&Ee.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ee.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ee.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ee.instancingMorph===!1&&J.morphTexture!==null||Ee.envMap!==Ce||Y.fog===!0&&Ee.fog!==xe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Q.numPlanes||Ee.numIntersection!==Q.numIntersection)||Ee.vertexAlphas!==He||Ee.vertexTangents!==it||Ee.morphTargets!==Ae||Ee.morphNormals!==st||Ee.morphColors!==Ut||Ee.morphTargetsCount!==an||Ee.numLightProbeGrids!==$h(S.state.lightProbeGridArray)?ut=!0:(Ee.outputColorSpace!==me||Ee.toneMapping!==_t)&&(_s=!0):(ut=!0,Ee.__version=Y.version);let cn=Ee.currentProgram;(ut===!0||_s===!0)&&(cn=_s===!0?up(Y,H,J,me,_t):Ur(Y,H,J),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,cn,Ee));let Wo=!1,ts=!1,Ms=!1,at=cn.getUniforms(),tn=Ee.uniforms;if(ye.useProgram(cn.program)&&(Wo=!0,ts=!0,Ms=!0),Y.id!==O&&(O=Y.id,ts=!0),Wo||B!==L){ye.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),at.setValue(X,"projectionMatrix",L.projectionMatrix),at.setValue(X,"viewMatrix",L.matrixWorldInverse);let Zt=at.map.cameraPosition;Zt!==void 0&&Zt.setValue(X,en.setFromMatrixPosition(L.matrixWorld)),At.logarithmicDepthBuffer&&at.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&at.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),B!==L&&(B=L,ts=!0,Ms=!0)}if(Ee.needsLights&&(mn.state.sunShadowMap.length>0&&at.setValue(X,"sunShadowMap",mn.state.sunShadowMap,Ge),mn.state.directionalShadowMap.length>0&&at.setValue(X,"directionalShadowMap",mn.state.directionalShadowMap,Ge),mn.state.spotShadowMap.length>0&&at.setValue(X,"spotShadowMap",mn.state.spotShadowMap,Ge),mn.state.pointShadowMap.length>0&&at.setValue(X,"pointShadowMap",mn.state.pointShadowMap,Ge)),J.isSkinnedMesh){at.setOptional(X,J,"bindMatrix"),at.setOptional(X,J,"bindMatrixInverse");let Et=J.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),at.setValue(X,"boneTexture",Et.boneTexture,Ge))}J.isBatchedMesh&&(at.setOptional(X,J,"batchingTexture"),at.setValue(X,"batchingTexture",J._matricesTexture,Ge),at.setOptional(X,J,"batchingIdTexture"),at.setValue(X,"batchingIdTexture",J._indirectTexture,Ge),at.setOptional(X,J,"batchingColorTexture"),J._colorsTexture!==null&&at.setValue(X,"batchingColorTexture",J._colorsTexture,Ge));let si=$.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&te.update(J,$,cn),(ts||Ee.receiveShadow!==J.receiveShadow)&&(Ee.receiveShadow=J.receiveShadow,at.setValue(X,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(tn.envMapIntensity.value=H.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=$x()),ts){if(at.setValue(X,"toneMappingExposure",T.toneMappingExposure),Ee.needsLights&&dp(tn,Ms),xe&&Y.fog===!0&&ue.refreshFogUniforms(tn,xe),ue.refreshMaterialUniforms(tn,Y,ee,ce,S.state.transmissionRenderTarget[L.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Et=_,Zt=0;for(let Ni of S.state.lightProbeGridArray)Ni.texture!==null&&(Et.textures[Zt]=Ni.texture,Et.min[Zt]=Ni.boundingBox.min,Et.max[Zt]=Ni.boundingBox.max,Et.resolution[Zt]=Ni.resolution,Zt++);for(let Ni in Et)Et[Ni].length=Zt;tn.probesSH.value=Et.textures,tn.probesMin.value=Et.min,tn.probesMax.value=Et.max,tn.probesResolution.value=Et.resolution}Tr.upload(X,Kh(Ee),tn,Ge)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Tr.upload(X,Kh(Ee),tn,Ge),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&at.setValue(X,"center",J.center),at.setValue(X,"modelViewMatrix",J.modelViewMatrix),at.setValue(X,"normalMatrix",J.normalMatrix),at.setValue(X,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Et=Y.uniformsGroups;for(let Zt=0,Ni=Et.length;Zt<Ni;Zt++){let eu=Et[Zt];Ie.update(eu,cn),Ie.bind(eu,cn)}}return cn}function dp(L,H){L.ambientLightColor.needsUpdate=H,L.lightProbe.needsUpdate=H,L.sunLights.needsUpdate=H,L.sunLightShadows.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function pp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(L,H,$){let Y=Fe.get(L);Y.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Fe.get(L.texture).__webglTexture=H,Fe.get(L.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,H){let $=Fe.get(L);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(L,H=0,$=0){W=L,F=H,z=$;let Y=null,J=!1,xe=!1;if(L){let me=Fe.get(L);if(me.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(X.FRAMEBUFFER,me.__webglFramebuffer),q.copy(L.viewport),se.copy(L.scissor),ae=L.scissorTest,ye.viewport(q),ye.scissor(se),ye.setScissorTest(ae),O=-1;return}else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(L);else if(me.__hasExternalTextures)Ge.rebindTextures(L,Fe.get(L.texture).__webglTexture,Fe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let He=L.depthTexture;if(me.__boundDepthTexture!==He){if(He!==null&&Fe.has(He)&&(L.width!==He.image.width||L.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(L)}}let be=L.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(xe=!0);let Ce=Fe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ce[H])?Y=Ce[H][$]:Y=Ce[H],J=!0):L.samples>0&&Ge.useMultisampledRTT(L)===!1?Y=Fe.get(L).__webglMultisampledFramebuffer:Array.isArray(Ce)?Y=Ce[$]:Y=Ce,q.copy(L.viewport),se.copy(L.scissor),ae=L.scissorTest}else q.copy(Se).multiplyScalar(ee).floor(),se.copy(we).multiplyScalar(ee).floor(),ae=Pe;if($!==0&&(Y=P),ye.bindFramebuffer(X.FRAMEBUFFER,Y)&&ye.drawBuffers(L,Y),ye.viewport(q),ye.scissor(se),ye.setScissorTest(ae),J){let me=Fe.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+H,me.__webglTexture,$)}else if(xe){let me=H;for(let be=0;be<L.textures.length;be++){let Ce=Fe.get(L.textures[be]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+be,Ce.__webglTexture,$,me)}}else if(L!==null&&$!==0){let me=Fe.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,me.__webglTexture,$)}O=-1};function Qh(L){let H=Fe.get(L);return(H.__readFormat!==L.format||H.__readType!==L.type)&&(H.__readFormat=L.format,H.__readType=L.type,H.__formatReadable=At.textureFormatReadable(L.format),H.__typeReadable=At.textureTypeReadable(L.type)),H}this.readRenderTargetPixels=function(L,H,$,Y,J,xe,Te,me=0){if(!(L&&L.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te],Array.isArray(be)&&(be=be[0])),be){ye.bindFramebuffer(X.FRAMEBUFFER,be);try{let Ce=L.textures[me],He=Ce.format,it=Ce.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+me);let Ae=Qh(Ce);if(Ae.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-Y&&$>=0&&$<=L.height-J&&X.readPixels(H,$,Y,J,le.convert(He),le.convert(it),xe)}finally{let Ce=W!==null?Fe.get(W).__webglFramebuffer:null;ye.bindFramebuffer(X.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(L,H,$,Y,J,xe,Te,me=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te],Array.isArray(be)&&(be=be[0])),be)if(H>=0&&H<=L.width-Y&&$>=0&&$<=L.height-J){ye.bindFramebuffer(X.FRAMEBUFFER,be);let Ce=L.textures[me],He=Ce.format,it=Ce.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+me);let Ae=Qh(Ce);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,st),X.bufferData(X.PIXEL_PACK_BUFFER,xe.byteLength,X.STREAM_READ),X.readPixels(H,$,Y,J,le.convert(He),le.convert(it),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Ut=W!==null?Fe.get(W).__webglFramebuffer:null;ye.bindFramebuffer(X.FRAMEBUFFER,Ut);let _t=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await df(X,_t,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,st),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,xe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(st),X.deleteSync(_t),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,H=null,$=0){let Y=Math.pow(2,-$),J=Math.floor(L.image.width*Y),xe=Math.floor(L.image.height*Y),Te=H!==null?H.x:0,me=H!==null?H.y:0;Ge.setTexture2D(L,0),X.copyTexSubImage2D(X.TEXTURE_2D,$,0,0,Te,me,J,xe),ye.unbindTexture()},this.copyTextureToTexture=function(L,H,$=null,Y=null,J=0,xe=0){let Te,me,be,Ce,He,it,Ae,st,Ut,_t=L.isCompressedTexture?L.mipmaps[xe]:L.image;if($!==null)Te=$.max.x-$.min.x,me=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Ce=$.min.x,He=$.min.y,it=$.isBox3?$.min.z:0;else{let at=Math.pow(2,-J);Te=Math.floor(_t.width*at),me=Math.floor(_t.height*at),L.isDataArrayTexture?be=_t.depth:L.isData3DTexture?be=Math.floor(_t.depth*at):be=1,Ce=0,He=0,it=0}Y!==null?(Ae=Y.x,st=Y.y,Ut=Y.z):(Ae=0,st=0,Ut=0);let vt=le.convert(H.format),an=le.convert(H.type),Ee;H.isData3DTexture?(Ge.setTexture3D(H,0),Ee=X.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ge.setTexture2DArray(H,0),Ee=X.TEXTURE_2D_ARRAY):(Ge.setTexture2D(H,0),Ee=X.TEXTURE_2D),ye.activeTexture(X.TEXTURE0),ye.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,H.flipY),ye.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ye.pixelStorei(X.UNPACK_ALIGNMENT,H.unpackAlignment);let mn=ye.getParameter(X.UNPACK_ROW_LENGTH),ut=ye.getParameter(X.UNPACK_IMAGE_HEIGHT),_s=ye.getParameter(X.UNPACK_SKIP_PIXELS),cn=ye.getParameter(X.UNPACK_SKIP_ROWS),Wo=ye.getParameter(X.UNPACK_SKIP_IMAGES);ye.pixelStorei(X.UNPACK_ROW_LENGTH,_t.width),ye.pixelStorei(X.UNPACK_IMAGE_HEIGHT,_t.height),ye.pixelStorei(X.UNPACK_SKIP_PIXELS,Ce),ye.pixelStorei(X.UNPACK_SKIP_ROWS,He),ye.pixelStorei(X.UNPACK_SKIP_IMAGES,it);let ts=L.isDataArrayTexture||L.isData3DTexture,Ms=H.isDataArrayTexture||H.isData3DTexture;if(L.isDepthTexture){let at=Fe.get(L),tn=Fe.get(H),si=Fe.get(at.__renderTarget),Et=Fe.get(tn.__renderTarget);ye.bindFramebuffer(X.READ_FRAMEBUFFER,si.__webglFramebuffer),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Zt=0;Zt<be;Zt++)ts&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Fe.get(L).__webglTexture,J,it+Zt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Fe.get(H).__webglTexture,xe,Ut+Zt)),X.blitFramebuffer(Ce,He,Ce+Te,He+me,Ae,st,Ae+Te,st+me,X.DEPTH_BUFFER_BIT,X.NEAREST);ye.bindFramebuffer(X.READ_FRAMEBUFFER,null),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||Fe.has(L)){let at=Fe.get(L),tn=Fe.get(H);ye.bindFramebuffer(X.READ_FRAMEBUFFER,C),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,D);for(let si=0;si<be;si++)ts?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,at.__webglTexture,J,it+si):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,at.__webglTexture,J),Ms?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,tn.__webglTexture,xe,Ut+si):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,tn.__webglTexture,xe),J!==0?X.blitFramebuffer(Ce,He,Ce+Te,He+me,Ae,st,Ae+Te,st+me,X.COLOR_BUFFER_BIT,X.NEAREST):Ms?X.copyTexSubImage3D(Ee,xe,Ae,st,Ut+si,Ce,He,Te,me):X.copyTexSubImage2D(Ee,xe,Ae,st,Ce,He,Te,me);ye.bindFramebuffer(X.READ_FRAMEBUFFER,null),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ms?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Ee,xe,Ae,st,Ut,Te,me,be,vt,an,_t.data):H.isCompressedArrayTexture?X.compressedTexSubImage3D(Ee,xe,Ae,st,Ut,Te,me,be,vt,_t.data):X.texSubImage3D(Ee,xe,Ae,st,Ut,Te,me,be,vt,an,_t):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,xe,Ae,st,Te,me,vt,an,_t.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,xe,Ae,st,_t.width,_t.height,vt,_t.data):X.texSubImage2D(X.TEXTURE_2D,xe,Ae,st,Te,me,vt,an,_t);ye.pixelStorei(X.UNPACK_ROW_LENGTH,mn),ye.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ut),ye.pixelStorei(X.UNPACK_SKIP_PIXELS,_s),ye.pixelStorei(X.UNPACK_SKIP_ROWS,cn),ye.pixelStorei(X.UNPACK_SKIP_IMAGES,Wo),xe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&X.generateMipmap(Ee),ye.unbindTexture()},this.initRenderTarget=function(L){Fe.get(L).__webglFramebuffer===void 0&&Ge.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ge.setTextureCube(L,0):L.isData3DTexture?Ge.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ge.setTexture2DArray(L,0):Ge.setTexture2D(L,0),ye.unbindTexture()},this.resetState=function(){F=0,z=0,W=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Kx=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,jx=`
varying vec2 v;
uniform sampler2D currentImage,previousImage,sceneDepth;
uniform mat4 reprojection,subject;
uniform vec2 cameraRange;
uniform float enable,moving,boost;
uniform vec4 focus;
vec3 compress(vec3 c){
  // YCoCg with a luminance shoulder for translucent HDR trails.
  float y=dot(c,vec3(.25,.5,.25));
  return vec3(y,.5*(c.r-c.b),c.g-y)/(1.+y);
}
vec3 expand(vec3 q){
  vec3 c=vec3(q.x+q.y-q.z,q.x+q.z,q.x-q.y-q.z);
  return max(vec3(.0),c/max(.02,1.-q.x));
}
void main(){
  vec2 px=1./vec2(textureSize(currentImage,0));
  float z=texture2D(sceneDepth,v).r;
  float depth=cameraRange.x*cameraRange.y/(cameraRange.y-z*(cameraRange.y-cameraRange.x));
  float logD=log2(1.+depth)/15.;
  vec3 now=texture2D(currentImage,v).rgb;
  vec4 ndc=vec4(v*2.-1.,z*2.-1.,1.);
  vec4 past=reprojection*ndc;
  bool rider=abs(depth-focus.z)<2.17 && length((v-focus.xy)*vec2(px.y/px.x,1.))<focus.w;
  if(rider)past=subject*ndc;
  vec2 history=past.xy/past.w*.5+.5;
  if(enable<.1||past.w<=0.||min(min(history.x,history.y),min(1.-history.x,1.-history.y))<.001){
    gl_FragColor=vec4(now,logD);return;
  }
  vec4 src=textureLod(previousImage,history,0.);
  float pred=log2(1.+max(.0,depth*past.w))/15.;
  float match=1.-smoothstep(.006,.037,abs(src.a-pred));
  float pixels=length((history-v)/px);
  vec3 low=vec3(16.),high=-low,mean=vec3(0.),power=vec3(0.);
  vec3 fresh=compress(now);
  // Clip history to the local distribution, so the disoccluded background
  // at tree edges and the changing pressure wave do not retain afterimages.
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec3 q=compress(textureLod(currentImage,v+vec2(float(i),float(j))*px,0.).rgb);
    low=min(low,q);high=max(high,q);mean+=q;power+=q*q;
  }
  mean*=1./9.;
  vec3 sigma=sqrt(max(vec3(0.),power/9.-mean*mean));
  vec3 bounds=(1.63-.42*moving)*sigma+vec3(.002);
  high=min(high,mean+bounds);low=max(low,mean-bounds);
  vec3 prior=compress(src.rgb);
  vec3 center=(high+low)*.5,halfSize=(high-low)*.5+vec3(.0007);
  vec3 rel=abs(prior-center)/halfSize;
  float outlier=max(rel.r,max(rel.g,rel.b));
  prior=center+(prior-center)/max(1.,outlier);
  float weight=mix(.856,.484,smoothstep(.94,19.,pixels));
  weight*=mix(1.,.32,smoothstep(1.23,4.6,outlier));
  weight*=mix(.44,1.,match);
  if(depth<14.)weight*=1.-.39*moving;
  if(rider)weight*=1.-.22*moving;
  weight*=1.-boost*.51;
  gl_FragColor=vec4(expand(mix(fresh,prior,weight)),logD);
}`;function Kf(i,e){let t=1,n=0;for(;i>0;i=Math.floor(i/e))t/=e,n+=t*(i%e);return n}function jf(i){let e=new Xe,t=new Xe,n=new Xe,s=new k,r=new k,o=new un,a=new k,h=new k,l=Array.from({length:2},()=>new pt(1,1,{...i,depthBuffer:!1})),u=Object.fromEntries(Object.entries({currentImage:null,previousImage:null,sceneDepth:null,reprojection:new Xe,subject:new Xe,cameraRange:new Ue,focus:new nt,enable:0,moving:0,boost:0}).map(([x,y])=>[x,{value:y}])),f=new Je(new Ct(2,2),new Ke({vertexShader:Kx,fragmentShader:jx,uniforms:u,depthTest:!1,depthWrite:!1}));f.frustumCulled=!1;let c=0,d=-1,g=0;function v(x,y,w){let _=c%12+1,b=x.projectionMatrix;b.elements[8]=(Kf(_,2)-.5)*1.83/y.width,b.elements[9]=(Kf(_,3)-.5)*1.83/y.height,x.projectionMatrixInverse.copy(b).invert(),w.jitter?.(c)}function m(x,y,w,_,b,S){let p=l[c&1],M=l[1-(c&1)],E=M.width!==w.width||M.height!==w.height;p.setSize(w.width,w.height);let T=y.position,A=o.angleTo(y.quaternion),I=r.distanceTo(T);e.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),u.enable.value=+(c>0&&!E&&Math.abs(d-_)<.124&&Math.abs(g-y.fov)<5&&I<22&&A<.27),u.moving.value=Math.min(1,I*3.3+A*86);let P=y.matrixWorld,C=y.projectionMatrixInverse;u.reprojection.value.copy(t).multiply(P).multiply(C),h.subVectors(s,b),n.makeTranslation(h),u.subject.value.copy(t).multiply(n).multiply(P).multiply(C),u.currentImage.value=w.texture,u.previousImage.value=M.texture,u.sceneDepth.value=w.depthTexture,u.cameraRange.value.set(y.near,y.far),u.boost.value=S,a.copy(b),a.y+=1,a.applyMatrix4(y.matrixWorldInverse);let D=-a.z;return a.applyMatrix4(y.projectionMatrix),u.focus.value.set(a.x*.5+.5,a.y*.5+.5,D,D>.1?1.05*y.projectionMatrix.elements[5]/D:0),x.setRenderTarget(p),x.render(f,y),r.copy(T),o.copy(y.quaternion),g=y.fov,d=_,t.copy(e),s.copy(b),c++,y.updateProjectionMatrix(),p}return{begin:v,filter:m}}var Qx="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ev=`
uniform sampler2D inputTex;
uniform vec2 stepSize;
uniform float first;
varying vec2 v;
void main(){
 vec3 b=vec3(0.);
 for (int i=-4;i<=4;i++){
  vec3 c=texture2D(inputTex,v+stepSize*float(i)).rgb;
  if(first>.5)c*=smoothstep(.75,1.7,max(max(c.r,c.g),c.b));
  b+=min(c,vec3(6.))*exp(-.11*float(i*i));
 }
 gl_FragColor=vec4(b*.193,1.);
}`,tv=`
uniform sampler2D original;
uniform vec2 lens;
void main(){
  ivec2 base=ivec2(gl_FragCoord.xy)*4;
  ivec2 size=textureSize(original,0)-1;
  vec2 range=log2(vec2(1.)+lens.x*vec2(1.164,1.73))/15.;
  vec4 sum=vec4(0.);
  for(int j=0;j<4;j++)for(int i=0;i<4;i++){
    vec4 tap=texelFetch(original,min(size,base+ivec2(i,j)),0);
    float light=dot(tap.rgb,vec3(.22,.69,.09));
    float weight=smoothstep(range.x,range.y,tap.a)*(.651+.34*smoothstep(.21,1.18,light));
    sum+=vec4(tap.rgb,1.)*weight;
  }
  gl_FragColor=sum*(1./16.);
}`,nv=`
uniform sampler2D original,blurred,wide,backplate;
uniform vec2 focus,delta;
uniform float boost,pulse,at,aspect;
uniform vec2 lens;
uniform vec3 slip;
varying vec2 v;
vec3 depthOfField(vec3 color){
 // The temporal resolve stores logarithmic linear depth in alpha.
 // Keep the focal plane intact. For larger circles of confusion gather
 // the resolved backdrop, so even a 4K frame has continuous defocus.
 float depth=exp2(texture2D(original,v).a*15.)-1.;
 float coc=smoothstep(.093,.823,1.-lens.x/max(depth,.01));
 if(coc<.005)return color;
 vec2 scale=.0118*lens.y*coc*vec2(1./aspect,1.);
 vec2 dir=vec2(.3,.953939);
 vec3 sum=color*.14;
 float weight=.14;
 if(coc<.41){
   float limit=log2(1.+max(lens.x*1.11,depth*.872))/15.;
   for(int i=0;i<16;i++){
     float a=(float(i)+.52)/16.;
     vec4 tap=textureLod(original,v+scale*dir*sqrt(a),0.);
     float b=smoothstep(limit-.003,limit+.004,tap.a)*(1.-.19*a);
     sum+=tap.rgb*b;weight+=b;
     dir=mat2(-.7373689,.6754903,-.6754903,-.7373689)*dir;
   }
 }
 if(coc>.21){
   vec2 fit=vec2(textureSize(original,0))/(4.*vec2(textureSize(backplate,0)));
   vec4 acc=vec4(0.);
   for(int i=0;i<39;i++){
     float a=(float(i)+.51)/39.;
     acc+=textureLod(backplate,(v+scale*dir*sqrt(a))*fit,0.)*(1.-.21*a);
     dir=mat2(-.7373689,.6754903,-.6754903,-.7373689)*dir;
   }
   float k=smoothstep(.21,.41,coc)*smoothstep(.01,1.04,acc.a);
   sum=mix(sum/weight,acc.rgb/max(.001,acc.a),k);weight=1.;
 }
 return mix(color,sum/weight,smoothstep(.0,.13,coc));
}
float noise(vec2 p){return fract(52.982*fract(.06711056*p.x+.00583715*p.y));}
void main(){
 vec2 q=(v-focus),p=q*vec2(aspect,1.);
 float r=length(p),z=dot(v-.5,v-.5);
 float impact=clamp(.72*boost+1.35*pulse,0.,1.);
 float strength=impact*smoothstep(.19,1.1,r);
 vec3 c=texture2D(original,v).rgb;
 vec3 a=texture2D(original,v+delta).rgb+texture2D(original,v-delta).rgb+texture2D(original,v+vec2(delta.x,-delta.y)).rgb+texture2D(original,v+vec2(-delta.x,delta.y)).rgb;
 vec3 diff=abs(c-a*.25);
 float aa=smoothstep(.038,.185,max(diff.r,max(diff.g,diff.b)));
 c+=clamp((4.*c-a)*(.042-.028*aa),vec3(-.018),vec3(.018));
 c=max(vec3(0.),c);
 if(lens.y>0.)c=depthOfField(c);
 if(strength>.012){
   float j=noise(gl_FragCoord.xy);
   vec2 trajectory=q*slip.z-slip.xy*vec2(.67/aspect,.67);
   vec3 motion=vec3(0.);
   for(int i=0;i<12;i++){
     float k=(float(i)+.39+.22*j)/12.;
     motion+=textureLod(original,v-trajectory*strength*.174*k,0.).rgb;
   }
   c=mix(c,motion/12.,smoothstep(0.,.54,strength)*.8);
   c.r=mix(c.r,texture2D(original,v-trajectory*strength*.013).r,strength*.4);
   c.b=mix(c.b,texture2D(original,v+trajectory*strength*.013).b,strength*.4);
   float theta=atan(p.y,p.x);
   float w=theta*57.29578;
   float line=noise(vec2(floor(w),2.));
   float stripe=pow(max(1.-abs(fract(w)-.5)*2.,0.),10.);
   float k=fract(.07*line+line*64.-r*.62+at*(1.55+line*1.15));
   c+=vec3(.38,.79,1.)*stripe*strength*abs(slip.z)*(1.-smoothstep(.0,.062,abs(k-.5)))*(.78+pulse*2.);
 }
 c+=texture2D(blurred,v).rgb*.215+texture2D(wide,v).rgb*.315;
 c+=vec3(.32,.8,1.)*pulse*.084;
 c*=1.047-z*.58;
 c=mix(vec3(dot(c,vec3(.23,.64,.13))),c,1.06);
 c=clamp(c,0.,16.);
 vec3 hi=max(c-.74,vec3(0.));
 c=min(c,vec3(.74))+.26*(1.-exp(-hi/.26));
 c=pow(c,vec3(1.071,1.066,1.043));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(noise(gl_FragCoord.xy)-.5)/492.;
}`;function Qf(i){let e=new Uc({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new xr,n=new xr,s=new nn(56,1,.12,24e3);t.fog=new jr(11589358,46e-5);let r=new po(16773075,2.4);r.position.set(-.52,.63,-.52),t.add(new uo(16775666,10070698,2),r);let o={type:e.extensions.has("EXT_color_buffer_float")?_n:fn},a=jf(o),h=new pt(2,2,{...o,depthTexture:new rn(2,2)}),l=new pt(2,2,{...o,depthBuffer:!1}),u=new pt(1,1,{...o,depthBuffer:!1}),[f,c,d,g]=Array.from({length:4},()=>new pt(2,2,{...o,depthBuffer:!1})),v=Object.fromEntries(Object.entries({original:h.texture,inputTex:null,blurred:c.texture,wide:g.texture,backplate:u.texture,boost:0,pulse:0,at:0,aspect:1,lens:new Ue,slip:new k(0,0,1),stepSize:new Ue,first:0,focus:new Ue,delta:new Ue}).map(([T,A])=>[T,{value:A}])),m=new Ct(2,2),x=T=>{let A=new Je(m,new Ke({uniforms:v,vertexShader:Qx,fragmentShader:T,depthTest:!1,depthWrite:!1}));return A.frustumCulled=!1,A},y=x(ev),w=x(tv),_=x(nv),b=1;function S(T){b=T;let A=innerWidth/innerHeight,I=Math.min(Math.max(innerWidth*innerHeight<55e4?1.14:.8,devicePixelRatio*[.82,1.21,1.5][T]),Math.sqrt([108e4,266e4,8294400][T]/(innerWidth*innerHeight))),P=Math.round(innerWidth*I),C=Math.round(innerHeight*I);e.setSize(P,C,!1),h.setSize(P,C);for(let D of[f,c,d,g])D.setSize(Math.ceil(P/(D===f||D===c?3:9)),Math.ceil(C/(D===f||D===c?3:9)));v.aspect.value=A,v.delta.value.set(1/P,1/C),s.aspect=A,s.updateProjectionMatrix()}function p(T,A,I,P,C=0){v.inputTex.value=T.texture,v.stepSize.value.set(I/A.width,P/A.height),v.first.value=C,e.setRenderTarget(A),e.render(y,s)}let M=new k;function E(T,A,I,P,C,D){P*=D?.impact??1,C*=D?.impact??1;for(let O of t.children)O.userData.prepareShadow?.(e,s,b,A);t.userData.clipmap?.(s,b),t.userData.cloudShadows?.(e,s,b,A),t.userData.strata?.(s,b),t.userData.sunDepth?.draw(e,s,b,A),t.userData.grassShadow?.(e,s,b,A),t.userData.lake?.(e,s,h,T,b),a.begin(s,h,T),e.autoClear=!0,e.setRenderTarget(h),e.render(t,s),T.composite(e,s,h);let F=n.userData.condensation;F?.group.visible&&(l.setSize(h.width,h.height),e.initRenderTarget(l),e.copyTextureToTexture(h.texture,l.texture),F.texture.value=l.texture),e.autoClear=!1,e.setRenderTarget(h),e.render(n,s);let z=a.filter(e,s,h,A,I,P);v.original.value=z.texture,p(z,f,1,0,1),p(f,c,0,1),p(c,d,1.7,0),p(d,g,0,1.7),M.copy(I),M.y+=.87,M.project(s),(!Number.isFinite(M.x)||Math.abs(M.x)+Math.abs(M.y)>1.3)&&M.set(0,0,0),v.focus.value.set(.5+M.x*.5,.5+M.y*.5),v.lens.value.set(D?.focusDistance||1,D?.aperture||0),v.lens.value.y>0&&(u.setSize(Math.ceil(h.width/4),Math.ceil(h.height/4)),e.setRenderTarget(u),e.render(w,s));let W=v.slip.value.set(0,0,1);D?.speed>6&&P>.04&&(W.copy(D.v).transformDirection(s.matrixWorldInverse),W.z=-W.z),v.at.value=A,v.boost.value=P,v.pulse.value=C,e.setRenderTarget(null),e.render(_,s)}return{scene:t,fx:n,camera:s,resize:S,render:E,renderer:e}}var Qe=(i,e=0,t=1)=>i<e?e:i>t?t:i;function he(i,e,t){return t=Qe((t-i)/(e-i)),t*t*(3-2*t)}function ed(i){let e=document.createElement("canvas");e.width=e.height=2304;let t=e.getContext("2d");return t.drawImage(i,0,0),t.getImageData(0,0,2304,2304).data}function iv(i){let e=new Float32Array(5308416);for(let t=0;t<e.length;){let n=0;for(let s=0;s<2304;s++,t++){let r=i[t]+256*i[t+e.length];n=n+(r>>1^-(r&1))&65535,e[t]=n*.05-80}}return e}function td(i){let e=iv(i["relief.bin"]),t=ed(i["biomes.webp"]),n=ed(i["sun.webp"]),s=h=>2304-Math.abs(Math.abs(h*.25+2304/2)%(2304*2)-2304);function r(h,l){let u=s(h),f=s(l),c=Math.min(u|0,2302),d=Math.min(f|0,2302),g=u-c,v=f-d,m=c+d*2304;return(e[m]*(1-g)+e[m+1]*g)*(1-v)+(e[m+2304]*(1-g)+e[m+2304+1]*g)*v}let o=(h,l)=>4*(Math.min(2303,Math.round(s(h)))+2304*Math.min(2303,Math.round(s(l))));function a(h,l){let u=r(h-3,l)-r(h+3,l),f=r(h,l-3)-r(h,l+3);return Math.sqrt(u*u+f*f)/6}return{assets:i,heights:e,height:r,slope:a,forest:(h,l)=>t[o(h,l)]/255,flower:(h,l)=>t[o(h,l)+1]/255,flowerHue:(h,l)=>t[o(h,l)+2]/255,shade:(h,l)=>{let u=o(h,l);return n[u]*(.43+.57*n[u+1]/255)/255},ground:(h,l)=>Math.max(0,r(h,l))}}async function nd(i){let e=window.JIANYOU.assets,t={},n=Object.keys(e).filter(r=>/\.(webp|bin|avif|png)$/.test(r)),s=0;return await Promise.all(n.map(async r=>{let o=e[r];if(r.endsWith(".bin")){let a=await fetch(o);t[r]=new Uint8Array(await new Response(a.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}else{let a=new Image;a.src=o,await a.decode(),t[r]=a}i(++s/n.length)})),td(t)}function sv(){let t=231,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=new Uint8Array(884736*4);function r(c){let d=new Float32Array(884736),g=Float32Array.from({length:c*c*c},n),v=new Int32Array(96),m=new Int32Array(96),x=new Float32Array(96);for(let w=0;w<96;w++){let _=w*c/96;v[w]=Math.floor(_),m[w]=(v[w]+1)%c;let b=_-v[w];x[w]=b*b*(3-2*b)}let y=0;for(let w=0;w<96;w++)for(let _=0;_<96;_++){let b=(v[w]*c+v[_])*c,S=(v[w]*c+m[_])*c,p=(m[w]*c+v[_])*c,M=(m[w]*c+m[_])*c,E=x[w],T=x[_];for(let A=0;A<96;A++){let I=v[A],P=m[A],C=x[A];d[y++]=((g[b+I]*(1-C)+g[b+P]*C)*(1-T)+(g[S+I]*(1-C)+g[S+P]*C)*T)*(1-E)+((g[p+I]*(1-C)+g[p+P]*C)*(1-T)+(g[M+I]*(1-C)+g[M+P]*C)*T)*E}}return d}let o=r(6),a=r(12),h=r(24),l=r(48),u=new Float32Array(884736);for(let c=0;c<950;c++){let d=n()*96,g=n()*96,v=n()*96,m=6+n()*6,x=1/(m*m);for(let y=Math.ceil(v-m);y<=v+m;y++){let w=(y-v)**2;for(let _=Math.ceil(g-m);_<=g+m;_++){let b=w+(_-g)**2;if(b>m*m)continue;let S=((y+96)%96*96+(_+96)%96)*96;for(let p=Math.ceil(d-m);p<=d+m;p++){let M=1-(b+(p-d)**2)*x,E=S+(p+96)%96;M>u[E]&&(u[E]=M)}}}}for(let c=0;c<884736;c++)s[c*4]=255*(.58*o[c]+.25*a[c]+.12*h[c]+.05*l[c]),s[c*4+1]=255*(.64*u[c]+.22*h[c]+.14*l[c]),s[c*4+2]=255*o[c],s[c*4+3]=255*(.55*a[c]+.3*h[c]+.15*l[c]);let f=new mr(s,96,96,96);return f.minFilter=f.magFilter=ot,f.wrapS=f.wrapT=f.wrapR=sn,f.needsUpdate=!0,f}function rv(i){let t=new Float32Array(589824),n=new Uint8Array(768*768);if(i?.heights)for(let r=0;r<768;r++)for(let o=0;o<768;o++){let a=r*768+o,h=i.heights[r*3*(768*3)+o*3],l=o&&r?t[a-768-1]-12*.63/.52:0;t[a]=Math.max(h,l),n[a]=Math.max(0,Math.min(255,Math.round(t[a]/8)))}let s=new zt(n,768,768,bn);return s.minFilter=s.magFilter=ot,s.needsUpdate=!0,s}function ov(){let t=new Uint8Array(1024),n=new Float32Array(1024),s=[];for(let a=-5;a<=5;a++)for(let h=-5;h<=5;h++)s.push([a,h,Math.exp(-(a*a+h*h)/3.5)]);let r=427;for(let a=0;a<1024;a++)n[a]=.007*((r=Math.imul(196314165,r)+907633515>>>0)/4294967296);for(let a=0;a<1024;a++){let h=0;for(let f=1;f<1024;f++)n[f]<n[h]&&(h=f);let l=h%32,u=h>>5;t[h]=a>>2,n[h]=1e3;for(let[f,c,d]of s)n[(u+c&31)*32+(l+f&31)]+=d}let o=new zt(t,32,32,bn);return o.wrapS=o.wrapT=sn,o.needsUpdate=!0,o}var id=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
uniform vec3 uSun;
varying vec2 vUv;
varying vec3 vRay;
`,av=`
${id}
void main(){
  vec3 rd = normalize(vRay);
  float h = max(0.,rd.y);
  float mu = max(0.,dot(rd,uSun));
  float halo = 1./(1.04-mu);
  float altitude=clamp(cameraPosition.y/3500.,0.,1.);
  vec3 horizon=vec3(.434,.672,.855);
  vec3 zenith = mix(vec3(.008,.165,.536),vec3(.003,.061,.255),altitude);
  vec3 sky = mix(zenith,horizon,exp(-h*(vec3(10.7,5.7,3.5)+2.4*altitude)));
  sky += vec3(.048,.078,.102)*mu*mu*smoothstep(0.,.29,h);
  if (h>.002){
    // Thin swept cirrus above the traversable layer.
    vec3 p=cameraPosition+rd*((5200.-cameraPosition.y)/sqrt(.04+h*h));
    vec2 st=(p.xz+uTime*vec2(-5.,.8))*.000029;
    float n=texture(uNoise,vec3(st,.45)).r;
    st.y=st.y*3.+n*.14;
    vec4 f=texture(uNoise,vec3(st*1.6,.132));
    float g=texture(uNoise,vec3(st*5.7,.824)).r;
    float veil=smoothstep(.44,.77,n*.5+f.r*.32+.18*g)*smoothstep(0.,.22,h);
    sky=mix(sky,vec3(.94,.967,1.),veil*.214);
  }
  sky+=vec3(1.,.85,.63)*((.009*halo-.008)*smoothstep(0.,.36,h)+.39*pow(mu,55.)+1.35*pow(mu,500.)+14.*smoothstep(.99992,.99998,mu));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,sd=`
${id}
uniform sampler2D uDepth;
uniform sampler2D uCeiling;
uniform vec2 uClip;
uniform float uQuality;

uniform sampler2D uJitter;
uniform float uShift;
float body(vec3 p, bool detail){
  float h=(p.y-780.)*(1./760.);
  vec3 q=(p-vec3(1060.,0.,500.))*vec3(.000138,.000206,.000138);
  vec4 n=textureLod(uNoise,q,0.);
  // Anchor weather to the landmarks while advecting the turbulence.
  vec2 region=p.xz+vec2(1.65,-.482)*uTime;
  vec2 loc=region-vec2(1500.,-2550.);
  float overcast=1.-smoothstep(680.*680.,2350.*2350.,dot(loc,loc));
  // A lower blanket of cloud extends to the high northern ridges.
  float stratus=(1.-smoothstep(-5230.,-2330.,region.y))*(1.-smoothstep(.18,.56,h));
  float h0 = h+(n.a-.47)*.27+(.5-n.r)*.115;
  float valley=1.-smoothstep(840.,2200.,length(region-vec2(380.,-420.)));
  float profile = valley*.22+.32*(1.-smoothstep(0.,.22,h0)) + .32*h*h;
  float f = n.r+.18*(n.b-.5)+.252*overcast+.388*stratus-profile-.695;
  if(f<-.27) return 0.;
  vec4 cell = textureLod(uNoise,p*.00069+n.a*.057,0.);
  f += .278*(cell.g-.54)+.172*(cell.r-.5);
  if(detail && f<.22){
    vec4 edge = textureLod(uNoise,p*.00236+vec3(.1,uTime*.00072,.4)+cell.r*.11,0.);
    f+=.094*(edge.g-.54)+.069*(edge.r-.5);
    if (uQuality>.5) {
      vec4 turbulence=textureLod(uNoise,p*.00671+edge.r*.09+vec3(0.,uTime*.001,.1),0.);
      f+=.037*(turbulence.g-.54)+.027*(turbulence.a-.5);
    }
  }
  return smoothstep(.003,.136,f)*smoothstep(0.,.13,h0)*(1.-smoothstep(.83,1.,h));
}
`,cv=`
${sd}
uniform vec3 cloudOrigin;
void main(){
  vec2 foot=cloudOrigin.xy+(vUv-.5)/cloudOrigin.z;
  vec3 p=vec3(foot.x,0.,foot.y);
  vec3 wind=vec3(-1.65,0.,.482)*uTime;
  float sum=0.;
  for(int i=0;i<14;i++){
    vec3 place=p+uSun*((767.+float(i)*54.)/uSun.y)+wind;
    sum+=body(place,false);
  }
  float shade=1.-exp(-.47*sum);
  gl_FragColor=vec4(shade,shade,shade,1.);
}
`,lv=`
${sd}
vec3 illuminate(vec3 p, float density,float mu,float farFog) {
  float top=clamp((p.y-775.)/730.,0.,1.);
  float shadow=.185*density + .76*body(p+uSun*38.,true)
                         + .83*body(p+uSun*91.,false)
                         + 1.18*body(p+uSun*226.,false);
  if(uQuality>1.5) shadow+=1.4*body(p+uSun*448.,false);
  float sun=exp(-shadow*2.11);
  float scatter=exp(-shadow*.68);
  float forward=pow(mu,8.)*.38+pow(mu,40.)*1.65;
  vec3 skyLight = mix(vec3(.349,.429,.541),vec3(.236,.315,.442),top);
  vec3 lit=skyLight+vec3(1.,.918,.792)*((.589+forward)*sun + .179*scatter);
  lit+=vec3(.03,.021,.009)*pow(1.-density,3.);
  return mix(lit,vec3(.625,.749,.902)+.095*mu,farFog);
}
vec2 slab(float y,float direction, float floorY, float ceiling, float limit){
  float inv = 1./(abs(direction)<.00001?.00001:direction);
  vec2 q=(vec2(floorY,ceiling)-y)*inv;
  return vec2(max(15.,min(q.x,q.y)),min(limit,max(q.x,q.y)));
}
vec4 cumulus(vec3 ro,vec3 rd, float farPoint,float xi) {
  vec2 span=slab(ro.y,rd.y,640.,1540.,min(13800.,farPoint));
  if(span.y<=span.x) return vec4(0.);
  vec4 sum=vec4(0.);
  float mu=max(dot(rd,uSun),0.);
  float grain=uQuality<.5?.83:(uQuality<1.5?.435:.293);
  float distanceAlong=span.x;
  float stepSize=0.;
  vec3 wind=vec3(-1.65,0.,.482)*uTime;
  for(int i=0;i<276;i++){
    if(distanceAlong>=span.y || sum.a>.992)break;
    stepSize=min(span.y-distanceAlong,min(134.,15.8+distanceAlong*.036)*grain);
    float d=distanceAlong+stepSize*xi;
    vec3 p=ro+rd*d+wind;
    float den=body(p,true);
    if(den>.002){
      float farFog=1.-exp(-d*.000088);
      vec3 color=illuminate(p,den,mu,farFog);
      float coverage=1.-exp(-den*stepSize*.032);
      coverage *= smoothstep(0.,85.,d)*(1.-smoothstep(8200.,13800.,d));
      sum+=vec4(color,1.)*(coverage*(1.-sum.a));
    }
    distanceAlong+=stepSize;
  }
  return sum;
}
vec4 mountainMist(vec3 ro,vec3 rd,float endT,float xi){
  vec2 span=slab(ro.y,rd.y,45.,687.,min(endT,4100.));
  if(span.y<=span.x)return vec4(0.);
  vec2 a=ro.xz-vec2(0.,-1450.);
  float nearest=clamp(-dot(a,rd.xz)/max(.001,dot(rd.xz,rd.xz)),span.x,span.y);
  if(length(a+rd.xz*nearest)>2040.)return vec4(0.);
  float stepSize=(span.y-span.x)/23.;
  vec4 mist=vec4(0.);
  float forward=pow(max(dot(uSun,rd),.0),3.);
  for(int i=0;i<23;i++){
    float k=span.x+(float(i)+xi)*stepSize;
    vec3 p=ro+rd*k;
    float edge=1.-smoothstep(490.,2020.,length(p.xz-vec2(0.,-1450.)));
    if(edge<.003)continue;
    vec3 q=p*vec3(.00029,.00113,.00029)+vec3(-.00056,0.,.00018)*uTime;
    vec4 n=textureLod(uNoise,q,0.);
    float f=textureLod(uNoise,q*3.92,0.).r;
    float dy=abs(p.y-308.-143.*(n.a-.5));
    float den=smoothstep(.509,.79,.65*n.r+.35*f)*(1.-smoothstep(0.,119.,dy));
    float gateY=textureLod(uCeiling,p.xz/9216.+.50065,0.).r*2040.;
    float lit=smoothstep(-21.,27.,p.y-gateY);
    float extinction=den*.00146*edge*smoothstep(235.,721.,k)*(1.-smoothstep(2240.,3720.,k));
    float alpha=1.-exp(-extinction*stepSize);
    vec3 color=mix(vec3(.208,.328,.445),vec3(.678,.785,.88),lit)+vec3(.337,.28,.204)*forward*lit;
    mist+=vec4(color,1.)*(alpha*(1.-mist.a));
  }
  return mist;
}
void main(){
  float z=texture2D(uDepth,vUv).r;
  float viewDepth=(uClip.x*uClip.y)/(uClip.y-z*(uClip.y-uClip.x));
  vec3 rd=normalize(vRay);
  float farPoint=viewDepth<15.?24000.:viewDepth*length(vRay);
  float xi=mix(.5,fract(texture2D(uJitter,gl_FragCoord.xy/32.).r+uShift),.867);
  vec4 cloud=cumulus(cameraPosition,rd,farPoint,xi);
  vec4 mist=mountainMist(cameraPosition,rd,farPoint,xi);
  gl_FragColor=rd.y>0.?mist+cloud*(1.-mist.a):cloud+mist*(1.-cloud.a);
}
`,hv=`
uniform sampler2D uLayer;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 d=uTexel*.72;
  vec4 c=texture2D(uLayer,vUv)*.176;
  c+=.086*(texture2D(uLayer,vUv+vec2(0.,d.y))+texture2D(uLayer,vUv-vec2(0.,d.y))+texture2D(uLayer,vUv+vec2(d.x,0.))+texture2D(uLayer,vUv-vec2(d.x,0.)));
  c+=.12*(texture2D(uLayer,vUv+d)+texture2D(uLayer,vUv-d)
           +texture2D(uLayer,vUv+vec2(d.x,-d.y))+texture2D(uLayer,vUv+vec2(-d.x,d.y)));
  gl_FragColor=c;
}
`;function zc(i,e,t=1,n=!1){let s=new ct;s.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));let r=new Ke({uniforms:i,depthWrite:!1,depthTest:!0,transparent:n,premultipliedAlpha:n,vertexShader:`
      varying vec2 vUv;
      varying vec3 vRay;
      void main(){
        vUv=position.xy*.5+.5;
        vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],(position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.) *mat3(viewMatrix);
        gl_Position=vec4(position.xy,${t===1?"1.":"-projectionMatrix[2][2]+projectionMatrix[3][2]/15."},1.);
      }
    `,fragmentShader:e}),o=new Je(s,r);return o.frustumCulled=!1,o.renderOrder=9998,o}function rd(i,e){let t=Array.from({length:2},()=>new pt(2,2,{depthBuffer:!1,type:_n}));for(let d of t)d.texture.name="Cloud radiance and coverage";let n={uJitter:{value:ov()},uShift:{value:0},uCeiling:{value:rv(e)},uNoise:{value:sv()},uTime:{value:0},uSun:{value:new k(-.52,.63,-.52).normalize()},uQuality:{value:1},uClip:{value:new Ue},uDepth:{value:null},uTexel:{value:new Ue},uLayer:{value:t[0].texture}},s=new pt(512,512,{depthBuffer:!1}),r=new k,o=i.userData.weather={cloudShade:{value:s.texture},cloudOrigin:{value:r}},a=zc({...n,...o},cv);a.material.depthTest=!1;let h=new k(1e6,1e6,0),l=-1e6;i.userData.cloudShadows=(d,g,v,m)=>{if(!v){r.z=0,l=-1e6;return}let{x,z:y}=g.position;(Math.hypot(x-h.x,y-h.y)>1760||Math.abs(m-l)>6.4)&&(h.set(24*Math.round(x/24),24*Math.round(y/24),1/12288),r.copy(h),d.autoClear=!0,d.setRenderTarget(s),d.render(a,g),l=m),r.set(h.x+1.65*(m-l),h.y-.482*(m-l),h.z)};let u=zc(n,av);i.add(u);let f=zc(n,lv),c=zc(n,hv,15,!0);return f.material.depthTest=!1,{jitter(d){n.uShift.value=d*.61803398875%1},update(d,g,v,m=1){n.uTime.value=d,n.uQuality.value=m},composite(d,g,v,m=!1){let x=t[+m];if(n.uLayer.value=x.texture,!v.depthTexture)return;let y=Math.min(2,Math.max(0,Math.round(n.uQuality.value))),w=Math.min([.37,.557,.65][y],Math.sqrt([164e3,639e3,147e4][y]/(v.width*v.height))),_=Math.max(1,Math.ceil(v.width*w)),b=Math.max(1,Math.ceil(v.height*w));x.texture.type!==v.texture.type&&(x.dispose(),x.texture.type=v.texture.type),x.setSize(_,b),n.uDepth.value=v.depthTexture,n.uClip.value.set(g.near,g.far),n.uTexel.value.set(1/_,1/b);let S=d.getRenderTarget(),p=d.autoClear;d.autoClear=!1,d.setRenderTarget(x),d.render(f,g),d.setRenderTarget(v),d.render(c,g),d.setRenderTarget(S),d.autoClear=p}}}var Cn=`
uniform highp sampler2DShadow uShade;
uniform mat4 uSolar;
uniform vec4 uShadowRegion;
float contactShadow(vec3 pos,float bias){
  float fade=1.-smoothstep(.67,.994,length(pos-uShadowRegion.xyz)*uShadowRegion.w);
  if(uShadowRegion.w<=0.||fade<=.001)return 1.;
  vec3 q=(uSolar*vec4(pos,1.)).xyz*.5+.5;
  q.z-=bias;
  vec2 d=vec2(.92)/vec2(textureSize(uShade,0));
  float a=texture(uShade,q+vec3(d*vec2(-.38,-.77),0.));
  a+=texture(uShade,q+vec3(d*vec2(.76,-.37),0.));
  a+=texture(uShade,q+vec3(d*vec2(.38,.77),0.));
  a+=texture(uShade,q+vec3(d*vec2(-.76,.37),0.));
  return mix(1.,a*.25,fade);
}
`,ps=i=>(i.layers.enable(3),i);function Er(i){if(i.userData.sunDepth)return i.userData.sunDepth;let e=new k(-.52,.66,-.52).normalize(),t=new Xi(-1,1,1,-1,.1,1200);t.position.copy(e).multiplyScalar(520),t.lookAt(0,0,0),t.layers.set(3);let n=new rn(2,2,yn);n.compareFunction=Ps,n.minFilter=n.magFilter=ot;let s=new pt(2,2,{depthTexture:n,depthBuffer:!0}),r=new k,o=new Xe,a=new nt(0,0,0,0),h={uSolar:{value:o},uShadowRegion:{value:a},uShade:{value:null},uCaster:{value:0}},l=-9;function u(f,c,d,g){if(d===0){a.w=0,l=-9;return}let v=d===1?148:224,m=d===1?1792:3072,x=2*v/m,y=c.position;g-l<1/40&&g>=l&&r.distanceToSquared(y)<.54&&s.width===m||(l=g,s.setSize(m,m),r.copy(y).divideScalar(x).round().multiplyScalar(x),t.position.copy(r).addScaledVector(e,520),t.left=t.bottom=-v,t.top=t.right=v,t.updateProjectionMatrix(),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.set(r.x,r.y,r.z,1/v),h.uCaster.value=1,h.uShade.value=null,f.autoClear=!0,f.setRenderTarget(s),f.render(i,t),h.uCaster.value=0,h.uShade.value=n)}return i.userData.sunDepth={uniforms:h,draw:u}}function od(i){let e=new k(-.52,.63,-.52).normalize(),t=new Xi(-1.42,1.42,1.42,-1.42,.1,6.1),n=new rn(2,2,yn);n.compareFunction=Ps,n.minFilter=n.magFilter=ot;let s=new pt(2,2,{depthTexture:n,depthBuffer:!0}),r=new k,o=new Xe,a={figMap:{value:null},figVP:{value:o},figShadow:{value:0}},h=-10,l=0;return i.userData.prepareShadow=(u,f,c,d)=>{let g=f.position.distanceTo(i.position);if(a.figShadow.value=c&&i.visible?1-Ls.smoothstep(g,6.3,13):0,!a.figShadow.value)return;let v=g<3.9&&c>0?1536:c===2?1024:640;if(d===h&&l===v&&r.distanceToSquared(i.position)<1e-5)return;s.setSize(v,v),l=v,h=d,r.copy(i.position),t.position.copy(r).addScaledVector(e,3.1),t.position.y+=1,t.lookAt(r.x,r.y+1,r.z),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let m=a.figShadow.value;a.figMap.value=null,a.figShadow.value=0,u.autoClear=!0,u.setRenderTarget(s),u.render(i,t),a.figMap.value=n,a.figShadow.value=m},a}function ad(i){let e=new Xi(-1,1,1,-1,.1,95),t=new k(-.52,.66,-.52).normalize(),n=new k;e.position.copy(t),e.lookAt(0,0,0),e.layers.set(5);let s=new rn(2,2,yn);s.compareFunction=Ps,s.minFilter=s.magFilter=ot;let r=new pt(2,2,{depthTexture:s}),o=new Xe,a=new nt,h={herbMap:{value:null},herbVP:{value:o},herbArea:{value:a}},l=-10;return i.userData.grassShadow=(u,f,c,d)=>{if(!c||!i.userData.inGrass){a.w=0,l=-10;return}let g=c===1?12:16,v=c===1?1280:2048;if(d>=l&&d-l<1/48&&r.width===v&&n.distanceToSquared(f.position)<.13)return;l=d;let m=2*g/v;r.setSize(v,v),n.copy(f.position).divideScalar(m).round().multiplyScalar(m),a.set(n.x,n.y,n.z,1/g),e.position.copy(n).addScaledVector(t,48),e.left=e.bottom=-g,e.right=e.top=g,e.updateProjectionMatrix(),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u.autoClear=!0,u.setRenderTarget(r),u.render(i,e),h.herbMap.value=s},h}var cd=`
uniform highp sampler2DShadow herbMap;
uniform vec4 herbArea;
uniform mat4 herbVP;
float grassLight(vec3 p){
 if(herbArea.w<=.001)return 1.;
 float d=distance(p,herbArea.xyz)*herbArea.w;
 if(d>.995)return 1.;
 vec3 q=(herbVP*vec4(p,1.)).xyz*.5+.5;
 q.z-=.000063;
 vec2 stepUV=.854/vec2(textureSize(herbMap,0));
 float sum=texture(herbMap,q+vec3(stepUV,0.))+texture(herbMap,q-vec3(stepUV,0.));
 stepUV.y=-stepUV.y;
 sum+=texture(herbMap,q+vec3(stepUV,0.))+texture(herbMap,q-vec3(stepUV,0.));
 return 1.-(1.-sum*.25)*(1.-smoothstep(.56,.99,d));
}
`;var{sin:We,cos:Jn,pow:Si,PI:It,abs:Ns,max:wi,min:Vc,sqrt:uv,exp:Eh}=Math,kc=It*2,Vn=(i,e,t)=>i+t*(e-i),Gc=i=>wi(0,Vc(i,1)),Xt=(i,e,t)=>{let n=Gc((t-i)/(e-i));return n*n*(3-2*n)},Cr=i=>Eh(-i*i),ht=(i,e)=>Eh(-i*i-e*e),Bc=(...i)=>new k(...i),$n=i=>new Le(i),Po=(i,e,t)=>[i*.001,e*.001,t*.001],Io=[-1,1],ld=[[-1,.12,-69,-68.9,0],[0,7,-75,-58,0],[4,18.3,-82,-42,0],[9,26.5,-86.1,-29,1],[17,34.3,-88.1,-16,3],[24,40.3,-86.2,2,5],[34,47.3,-87.24,21,9],[45,53.4,-89.6,45,12],[55,58.5,-88.3,63,13],[69,63.6,-87,80,9],[80,68,-87.6,94,5],[92,71.6,-87.5,102,2],[105,72,-87.3,106,0],[117,71.1,-88.8,108,0],[130,71.5,-89,108,0],[151,72.2,-86.7,104,0],[170,69,-82.5,97,0],[190,60,-70,85,0],[205,51,-56,66,0],[219,32,-32,43,0],[226,.12,8.9,9,0]];function hd(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=i[wi(0,t-2)],o=i[Vc(i.length-1,t+1)],a=s[0]-n[0],h=Gc((e-n[0])/a),l=1-h,u=[];for(let f=1;f<n.length;f++)u.push(l*l*h*a*(s[f]-r[f])/(s[0]-r[0])+h*h*l*a*(n[f]-o[f])/(o[0]-n[0])+l*l*(1+2*h)*n[f]+h*h*(1+2*l)*s[f]);return u}function ud(i,e,t,n,s){let r=(s-n)*.5,o=Ns(i),a=Vc(.9999999,o/t),h=1-uv(1-a*a),l=.38*Xt(10,39,e)*(1-.41*Xt(113,178,e)),u=n+r*h*(1-l*(1-h)),f=(o-31)/20,c=e-105-.14*(o-31);u+=5.88*ht(f,c/12.18)+1.41*ht((o-19)/7.7,(e-111)/12),u-=3.34*ht((o-29)/24,(e-122-.155*(o-24))/8.96),u-=4.36*ht((o-40)/24,(e-86-.143*(o-41))/16.1),u+=1.76*ht((o-43)/12,(e-57)/15),u-=1.29*ht((o-29)/14,(e-95-.11*(o-32))/4.7);let d=Xt(59,73.84,e)*(1-Xt(91,139,e)),g=15.6-7.16*Xt(67,109,e);return u-=g*d*Cr(i/(10.65+2.82*Xt(79,116,e))),u-=5.38*ht(i/8.48,(e-71.8)/6.32)+2.89*ht(i/12.8,(e-78)/17),u-=5.37*ht(i/4.86,(e-65.2)/4.95),u-=7.27*ht((o-11.33)/5.08,(e-68.9)/5.69),u+=2.8*ht((o-8.67)/3.97,(e-65.1-.29*(o-9))/1.94),u+=1.76*ht((o-16.7)/2.47,(e-69)/5.3),u+=.97*ht((o-11.64+.67*(e-72))/2.41,(e-73)/4.65),u+=1.35*ht(i/3.19,(e-56.8)/6.92),u-=3.49*ht(i/20,(e-48.7)/11.8),u+=1.5*ht((o-23.2)/4.14,(e-42.7)/4.11)+1.16*ht(i/14,(e-31)/3.95),u-=1.49*ht(i/18,(e-18)/9.8),u}function Rr(i,e,t=0){return Po(i,e,ud(i,e,...hd(ld,e))-t)}var fv=$n(16044477),dv=$n(15046547),pv=$n(7875886),Ah=$n(12353646);function fd(i,e){let t=Ns(i),n=e-105-.135*(t-31),s=ht((t-31)/20.4,n/11.9),r=ht((t-16)/10,(e-110)/14),o=ht((t-10)/4.7,(e-86)/17),a=1-Xt(0,32,e),h=fv.clone();h.lerp(Ah,.31*Xt(39,76,t)+.16*ht((t-45)/12,(e-55)/13)+.09*a),h.lerp(dv,.214*ht((t-40)/23,(e-83)/15)+.43*ht(i/18,(e-70)/9)+.29*ht(i/20,(e-43)/10)),h.lerp(pv,Gc(.31*r+.25*o+.72*s+.29*ht((t-32)/19,(n-7.5)/6.2)+.37*ht((t-22)/4.2,(e-44)/3.7)+.284*ht(i/16,(e-63.3)/3.55)+.32*ht(i/13,(e-33)/4.3)+.125*ht((t-16.67+.13*(e-69))/2.4,(e-69)/6.9)+.133*ht(i/4.13,(e-57)/6.6))),h.lerp($n(5516075),.65*ht((t-8.4)/4.1,(e-64.74-.26*(t-9))/1.64));let l=119+43*Xt(3,27,-i)-.105*wi(0,i-29)-.22*wi(0,-i-31)+4*We(i*.14);return h.multiplyScalar(1-.507*Xt(l-21,l+22,e)-.25*Xt(41,74,t)-.17*a),h}function mv({surface:i}){i(204,159,(e,t)=>{let n=kc*e,s=Jn(n),r=Vn(-1,226,t),[o,a,h,l]=hd(ld,r),u=o*We(n),f=s>=0?ud(u,r,o,a,h):Vn(a,h,.5-.5*s),c=r+l*(1-s)*.81+3.83*(1-Xt(1,35,r)),d=s>-.1?fd(u,r).lerp(Ah,1-Xt(-.1,.23,s)):Ah;return[...Po(u,c,f),d,0,u,r]},!0,0,.125,5)}function gv({surface:i,eyelids:e,line:t},n){let s=a=>{let h=Gc(a),l=14.8+36.1*a,u=Si(wi(0,We(h*It)),.75),f=102.97+4.42*a+.17*We(a*It),c=f+4.72*u*(1.021-.098*h)+.562*We(2*It*h),d=f-4.46*u*(.906+.197*h)-.14*We(2*It*h);return[l,c,d,u]},r=(a,h,l=0,u=0)=>{let[f,c,d,g]=s(a),v=Vn(d,c,h)+u;return[...Rr(f*n,v,l+.86+g*(3.53+1.48*We(It*h)))]};e(!0),i(38,12,(a,h)=>{let l=r(a,h);return[...l,16777215,0,(Ns(l[0])*1e3-31.58)/7.63,(l[1]*1e3-105.32)/7.59]},!1,0,.006,6);for(let a of[0,1])i(40,6,(h,l)=>{let[,u,f,c]=s(h),d=a?1:-1,g=r(h,a,.19,d*(a?-.32:.03)),v=Rr(n*(14.8+36.1*h),(a?u:f)+d*(a?5.3:3.65)*c,.07),m=g.map((y,w)=>Vn(y,v[w],l));m[2]-=.00127*c*We(l*It);let x=a?$n(4134685).lerp($n(9854289),l):$n(8732224).lerp($n(15643802),l);return[...m,x]},!1,0,.06,7),i(46,4,(h,l)=>{let u=h*(a?1.068:1),f=Si(wi(0,We(h*It)),.54),c=a?Vn(-.92,1.46,l):Vn(-.58,.13,l);return[...r(u,a,.51,c*f*(.78+.62*h)),a?1313808:4858662]},!1,0,.01,7);e(!1),t(Array.from({length:11},(a,h)=>{let l=5.4+h*.68,u=63.68+.21*h+.16*We(h*.57);return Rr(l*n,u,.27)}),a=>61e-5*We(a*It),7027249,11,5,.01),t(Array.from({length:17},(a,h)=>r(.066+.784*h/16,0,.562,-.31)),a=>245e-6*Si(We(a*It),.52),15183259,23,5,.81);for(let a=0;a<7;a++){let h=.712+.038*a,l=r(h,1,.637,.27),u=.001+.00135*a/7;t([l,[l[0]+n*.0012,l[1]+58e-5,l[2]-.00167],[l[0]+n*u*1.87,l[1]+.00136+a%3*34e-5,l[2]-.0021]],f=>27e-5*(1-f*f),2758166,5,3,.04)}let o=Array.from({length:18},(a,h)=>{let l=.07+.9*h/17,[u,f,,c]=s(l);return Rr(n*u,f+4.25*c,.54+c*1.55)});t(o,a=>52e-5*We(It*a),7881784,20,5,.04),i(42,9,(a,h)=>{let l=10.75+49.6*a,u=We(It*a),f=115.18+11.37*a+1.49*u-2.82*Xt(.695,1,a),c=(3.13+4.66*Si(wi(1e-5,u),.53))*(1-.58*a)*(1-Xt(.615,1,a)),d=f+(h-.5)*c;return[...Rr(n*l,d,.95+.64*u),2627864,0,a,h]},!1,0,.014,8)}function xv({surface:i,line:e}){let t=(n,s)=>{let r=49.7*(n-.5),o=Ns(r),a=43.24+2.12*Si(o/25.8,2.03)+.37*Cr((o-8.52)/4.69)-.224*Cr(o/3.91)+.31*Cr((r-20)/5),h=Si(wi(0,We(n*It)),.86),l=s>0?5.68+1.16*Cr((o-6.4)/3.62):7.52,u=(s>0?.93:1.38)*We(Ns(s)*It)+1.53*(1-s*s);return Rr(r,a+l*s*h,.23+h*u)};i(58,20,(n,s)=>{let r=2*s-1,o=Ns(r),a=Ns(n-.5),h=$n(r>=0?10377045:13401456);return h.lerp($n(5905190),.49*Cr(r/.28)+.21*Xt(.24,.5,a)),h.lerp(fd(a*49.1,42+r*6),.98*Xt(.33,1,o)),[...t(n,r),h,0,n,s]},!1,0,.146,10),e(Array.from({length:25},(n,s)=>t(s/24,0)),n=>55e-5*Si(We(It*n),.51),4529440,34,6,.03)}function vv({surface:i,oval:e,line:t},n){let s=[[62,108,-8],[72,116,-10],[80,112,-6],[81,99,-5],[77,83,-10],[74,74,-10],[69,72,-11]],r=o=>o.map(([a,h,l])=>Po(a*n,h,l));e(n*.071,.095,-.001,.0108,.0238,.0123,15183759,24,14,.09),e(n*.072,.094,-.011,.0062,.0152,.003,11693145,16,10,.07),t(r(s),o=>.0037*(1-.58*o),15841433,24,9,.1),t(r([[70,104,-14],[75,107,-14],[76,99,-15],[71,93,-14],[70,84,-11]]),o=>.0023*We(o*It),15642250,18,7,.11),e(n*.069,.078,-.008,.0064,.008,.006,15644060,16,11,.11),n>0&&(t(r([[68,77,-14],[70,71,-16],[71,69,-13],[72,72,-6],[71,77,-5]]),.00134,13737569,17,8,.75),e(.071,.069,-.012,.0021,.0033,.0023,10018018,10,7,.55))}function dd(i,e){mv(i);for(let t of Io)gv(i,t),vv(i,t);xv(i)}function pd(i,e){let{surface:t}=i,n=$n(e?1579299:1972253),s=47,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=l=>n.clone().multiplyScalar(l);function a(l,u,f,c,d=1,g=0,v=27){let m=new Wi(l.map(M=>Bc(...M))),x=u<2.6,y=x?18:v,w=m.getSpacedPoints(y),_=Bc(...c).normalize(),b=w.map((M,E)=>{let T=w[Vc(y,E+1)].clone().sub(w[wi(0,E-1)]).normalize(),A=Bc().crossVectors(T,_).normalize();return _=Bc().crossVectors(A,T).normalize(),[A,_]}),S=r()*23,p=.94+.28*r();t(x?5:12,y,(M,E,T,A)=>{let I=Math.round(y*E),[P,C]=b[I],D=M*kc,F=We(D),z=Jn(D),O=((.36+.67*We(It*Si(E,.76))+.16*(1-E))*(1-Si(E,4.87))*Xt(0,.172,E)+.002)*(1+.065*We(E*13+S)),B=(.6+.4*We(It*E))*(1-E*E*E)*Xt(0,.152,E)+.003,q=w[I].clone().addScaledVector(P,F*u*O).addScaledVector(C,z*f*B*(1+.1*Jn(F*11+E*6+S))),se=d*p*(.74+.29*wi(-.79,z))*(.71+.28*We(E*It));return[...Po(q.x,q.y,q.z),o(se),E,S+F*u*.29,E]},!0,g,.11,9,!1)}t(97,34,(l,u)=>{let f=l*kc,c=Jn(f),d=1.826-.612*c-.037*Jn(3*f+.3)-.073*We(f)**2-.087*Eh(-((6.1*We(f)+1.8)**2))+.009*We(f*31)+.007*Jn(f*13),g=(1-u)*d,v=.91*We(27*f+g*4)+.87*We(43*f+6*g),m=(82+v)*We(f)*We(g),x=10-(109+v)*c*We(g),y=134+105*Jn(g);return[...Po(m,y,x),o(.79+.14*We(23*f-3*g)),u,l*148,u]},!0,0,.11,9);for(let l of Io){for(let u=0;u<11;u++){let f=u/10,c=We(f*It)*16,d=r(),g=-58+f*82;a([[l*(51-10*f),179-94*f,g-14],[l*(78-17*f),151+17*d-65*f,g+2],[l*(83-14*f),138-35*f+15*d,4+62*f],[l*(66-27*f),148-42*f+14*d,73+28*f],[l*(39-21*f),191-27*f+10*d,109+9*f],[l*12,236,95]],13.1+c*.17,5.73,[l,0,.69-f],.71+.36*d)}for(let u=0;u<8;u++){let f=u/7,c=r(),d=u%3*3.3,g=[[l*13,222-13*f,-57-14*f],[l*(45+f*13),232-23*f,-68-14*f],[l*(74+8*f),205-35*f,-45-10*f],[l*(83+7*f),186-45*f+d,-7+5*f],[l*(73+5*f),182-47*f,45+8*f+d],[l*(47+8*f),193-48*f,93+7*c],[l*(13+6*f),219+c*9,98+11*f]];a(g,12.6-1.74*f,4.4+2*c,[.6*l,.6,-.43],.91+.39*c),e||a(g.map(([v,m,x],y)=>[v+l*4.8,m+6*We(1.52*y+f*2.6),x-2]),1.28+1.38*c,1.07+.7*c,[l,.45,-.31],1.2)}for(let u=0;u<5;u++){let f=u/4;a([[l*(22+37*f),97+f*11,34-21*f],[l*(38+26*f),77+24*f,52-14*f],[l*(43+19*f),85+18*f,78-14*f],[l*34,123+4*f,109],[l*19,199,119]],17-5*f,9.6,[l,.3,.68],.7+.15*f)}for(let u=0;u<8;u++){let f=u/7;a([[l*53,204,-61],[l*77,165,-56+24*f],[l*77,136,-42+27*f],[l*73,106,-37+f*21],[l*(65+13*r()),78-22*r(),-32+21*f]],u<3?7.4:1.1,u<3?4.2:.97,[l,.13,-.3],.86)}}let h=e?5:-17;for(let l of Io){let u=l>0;for(let f=0;f<11;f++){let c=f/10,d=r(),g=f%2,v=u?Vn(9,85,c):Vn(24,84,c),m=h+l*Vn(4,32,c),x=[[h+l*(1+4*d),235+9*d,-19+19*c],[m,248+8*d-13*c,-53+19*c],[Vn(m,l*v,.55),217+8*d-20*c,-89+29*c-7*g],[l*(v*.64+(u?1:14)),177+6*d-21*c,-111+49*c*c-3*g],[l*(v*.87+(u?-2:9)),142-26*c+11*d+(u?0:18),-109+68*c*c],[l*(v-4+9*d),u?109+20*d-36*c:137+17*d-54*c,-105+96*c*c+7*d]];u?(x[1][0]-=11*c,x[2][0]+=25*c,x[2][1]+=7*g,x[3][0]+=11+7*We(It*c),x[4][0]+=14,x[3][1]+=8+14*g,x[4][1]+=4+12*g+13*We(c*It),x[5][0]+=7*c-4+22*g*c,x[5][1]+=3+We(5*c)*9+10*g+5*d,x[5][2]+=35*c*g+8*c,x[4][2]+=18*c*g):(x[3]=[Vn(h-9,-81,c),197-39*c,-108+45*c*c],x[4]=[Vn(-57,-92,c),157-50*c+16*d,-83+63*c*c],x[5]=[Vn(-85,-71,c),134-55*c-13*d,-8+69*c*c]),a(x,(u?15.6:14.1)-2.4*d,6.71+2.7*d,[0,.73,-.72],1.01+.32*d);for(let y=0;y<(e?1:3);y++){let w=r()-.5;a(x.map(([_,b,S],p)=>[_+(p<2?4:18)*w,b+11*r()-5+g*4,S-4-6*r()+8*c]),.73+1.46*r(),.48+.94*r(),[0,1,-.73],.87+.58*r())}}}for(let l of Io)for(let u=0;u<(e?4:10);u++){let f=r(),c=r(),d=u/10;a([[l*27,224,-51],[l*66,204,-76+f*9],[l*(81+13*d),161,-62+13*f],[l*(76+7*c),109,-39-11*d],[l*(72-4*c),86,-41-16*d],[l*(70+8*c),68-17*f,-39-16*d]],u<2?1.66:.49+.76*c,u<2?1.14:.32+.53*c,[l,.4,-.58],.85+r()*.42)}for(let l=0;l<(e?12:21);l++){let u=2.4*l,f=r(),c=(l<9?33:52)*We(u),d=(l<9?41:71)*Jn(u),g=820-129*f+98*We(2.35*u),v=[[.24*d,232+.13*c,98],[.39*d,253+c*.55,154],[.76*d,205+c*.89,236],[d+36,117+c,364],[d+11,76+c*.88,489],[d-14,65+c*.75,g*.786],[d+13,92+c,g]];a(v,24-9*f,19-6*f,[Jn(u),We(u),.1],.76+.33*f,2,28),e||a(v.map(([m,x,y],w)=>[m+24*r()-9,x+22*r()-11,y+(w===6?24:0)]),1.42,.96,[Jn(u),We(u),.1],1+f*.28,2,21)}for(let l=0;l<6;l++){let u=l/5;a([[h-8,225,-24],[h-3,225+14*u,-81],[h-8,189,-102-9*u],[-36-12*u,165-12*u,-97],[-61-6*u,135-11*u,-67],[-73,109-19*u,-36]],l<3?5.9:1.48,l<3?3:1.41,[0,.63,-.73],.9+.14*u)}for(let l=0;l<13;l++){let u=l/12,f=r();a([[h,227,-43],[h+5,210,-88],[h+14+11*u,176,-111-f*8],[h+15+16*u,145+10*f,-115],[h+4+u*13,114+f*18,-101+3*f]],l%3===0?4.7:1.55,.94+2*f,[0,1,-.46],1+.35*f)}for(let l=0;l<(e?13:31);l++){let u=r(),f=r(),c=r(),d=r(),g=r(),v=r(),m=13+u*54,x=m-16+8*f+4*u,y=108+c*17+7*We(6*u)-7*Si(u,5);a([[h+3,231,-65],[m*.42-4,223+g*18,-96+13*u],[m*.69+3,188+11*f,-115+17*u*u],[m+2,151+g*19,-117+24*u*u],[m-1+4*d,136+9*f,-112+28*u*u],[x,y,-97+18*u*u-8*g]],l%6===0?3.8:.24+.81*v,l%6===0?2.46:.24+.48*f,[.13,.56,-.92],.78+.46*g,0,23)}for(let l=0;l<14;l++){let u=l/14,f=r();a([[h+4,226,-85],[h+4+12*u,191+9*f,-101-4*f],[h-2+18*u,165+9*f,-105-3*f],[h+2+17*u,152+6*f,-102-5*f],[h-5+19*u,132+9*u+14*f,-93-7*f]],l%4===0?5:.54+1.4*f,1.4+1.2*f,[0,.52,-.85],.76+.39*u)}for(let l=0;l<(e?9:19);l++){let u=r(),f=r(),c=r(),d=r();a([[h+7,233,-62],[h-6,214+11*f,-97+7*u],[-29-17*u,185+21*c,-106+11*u],[-43-13*u,164+22*c,-96+3*u],[-68+11*d,148+23*f,-73+13*c],[-76-8*c,117+34*f,-37-12*f]],.42+.77*d,.62+.41*c,[0,.43,-.89],.93+.27*f)}for(let l=0;l<20;l++){let u=l/20*kc,f=e?35:0,c=r(),d=(v,m,x)=>[Jn(v)*x,m+f,85-13*e+x*We(v)],g=[d(u,222,39),d(u+.19,246,45),d(u+.52,259,38+3*c),d(u+1.07,271+4*c,21),d(u+1.94,273+2*c,9),d(u+2.49,258,6)];a(g,7.4+2*c,4.94,[Jn(u),0,We(u)],.92+.17*c,0,15)}for(let l of Io)for(let u=0;u<(e?7:15);u++){let f=u/15,c=r(),d=r(),g=[[l*(26-5*c),211,-48],[l*(53+7*c),224-35*f,-69+17*f],[l*(80+8*d),189-31*f,-41-11*c],[l*(87+6*d),171-46*f,3+7*d],[l*(77+6*d),165-38*f,59+15*f],[l*(46+8*f),193-56*f,106+14*f],[l*20,214+8*c,103+7*f]];a(g,u%4===0?3.38:.94+.698*c,u%4===0?1.88:.66,[l,.36,-.38],.911+.33*c)}}var{sin:Ne,cos:tt,max:Us,min:Do,abs:xd,sqrt:yv,exp:_v,pow:md,PI:Pt}=Math,Kt=2*Pt,vd=(...i)=>new k(...i),Lt=(i,e,t)=>i+(e-i)*t,Zi=i=>Do(1,Us(0,i)),Rn=i=>_v(-i*i),Kn=i=>(i=Zi(i),i*i*(3-2*i)),Mv=(i,e)=>new Le(i).multiplyScalar(e),Sn=(i,e,t)=>new Le(i).lerp(new Le(e),Zi(t)),Ji=(i,e=0,t=0,n=0)=>{let s=new Zn;return i.add(s),s.position.set(e,t,n),s};function Rh(i,e){for(let t=1;t<i.length;t++){let n=i[t],s=i[t-1];if(e<=n[0]||t===i.length-1){let r=Zi((e-s[0])/(n[0]-s[0]));return[Lt(s[1],n[1],r),Lt(s[2],n[2],r),Lt(s[3]||0,n[3]||0,r),Lt(s[4]||0,n[4]||0,r)]}}}function Fs(i,e,t=0){let n=[],s=[],r=[],o=[],a=[],h=e.userData.companion,l=!1;function u(v,m,x,y=!1,w=0,_=.25,b=0,S=!0){h&&S&&(v>=12&&(v=Math.round(.69*v)),m>=8&&(m=Math.round(.7*m)));let p=n.length/3,M=y?v:v+1;for(let E=0;E<=m;E++)for(let T=0;T<M;T++){let A=T/v,I=E/m,[P,C,D,F,z=0,W=A,O=I]=x(A,I,T,E),B=F?.isColor?F:new Le(F);if(n.push(P,C,D),s.push(B.r,B.g,B.b),o.push(l?6:w+t,z,_,b),a.push(W,O),E<m&&T<v){let q=p+E*M+T,se=p+E*M+(T+1)%M;r.push(q,q+M,se,se,q+M,se+M)}}}function f(v,m,x=24,y=.25,w=0){u(h?Math.max(8,Math.round(x*.6)):x,v.length-1,(_,b,S,p)=>{let[M,E,T,A=0,I=0,P=m]=v[p];return[I+E*Ne(Kt*_),M,A-T*tt(Kt*_),P]},!0,w,y,0,!1)}function c(v,m,x,y,w,_,b,S=16,p=9,M=.25){u(S,p,(E,T)=>{let A=Pt*(T-.5);return[v+y*tt(A)*Ne(E*Kt),m+w*Ne(A),x-_*tt(A)*tt(E*Kt),b]},!0,0,M,b===Gn?14:0)}function d(v,m,x,y=16,w=6,_=.52,b=0){h?(y=Math.max(3,Math.round(y*.65)),w=Math.max(3,Math.round(w*.7))):typeof m=="number"&&m<.008&&(y=Math.max(5,Math.round(y*.86)),w=4);let S=new Wi(v.map(E=>vd(...E))),p=S.computeFrenetFrames(y,!1),M=S.getSpacedPoints(y);u(w,y,(E,T,A,I)=>{let P=M[I],C=p.normals[I],D=p.binormals[I],F=typeof m=="function"?m(T):m,z=typeof x=="function"?x(T,E):x,W=tt(Kt*E)*F,O=Ne(Kt*E)*F;return[P.x+C.x*W+D.x*O,P.y+C.y*W+D.y*O,P.z+C.z*W+D.z*O,z,T]},!0,b,_,0,!1)}function g(){let v=new ct;for(let[x,y,w]of[["position",n,3],["color",s,3],["heroData",o,4],["uv",a,2]])v.setAttribute(x,new Ye(y,w));v.setIndex(r),v.computeVertexNormals(),v.computeBoundingSphere(),v.boundingSphere.radius+=.55;let m=ps(new Je(v,e));return i.add(m),m}return{surface:u,shape:f,oval:c,line:d,finish:g,eyelids:v=>{l=v}}}function bv(i,e,t,n){let s=new ao({vertexColors:!0,side:lt,specular:6449016,shininess:32});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.uniforms.heroMotion=i,r.uniforms.heroBlink=e,r.uniforms.heroHover=t,r.vertexShader=`
      attribute vec4 heroData;
      uniform mat4 figVP;
      varying vec3 lightSpace;
      uniform vec4 heroMotion;
      uniform float heroBlink,heroHover;
      varying vec4 hInfo;
      varying vec3 hLocal;
    `+r.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      float bend=0.;
      if(heroData.x>9.) {
        float gesture=heroData.x<19.?2.145-.26*heroMotion.z+.031*sin(heroMotion.x*.48):.41;
        gesture=mix(gesture,heroData.x<19.?2.101+.026*sin(heroMotion.x*.34):.564,heroHover);
        bend=gesture*(1.-smoothstep(.0,.69,heroMotion.y))*smoothstep(.16,.411,-position.y);
      }
      mat2 elbow=mat2(cos(bend),sin(bend),-sin(bend),cos(bend));
      if(bend>.0)objectNormal.yz=elbow*objectNormal.yz;
    `).replace("#include <begin_vertex>",`
      vec3 transformed=position;
      hInfo=vec4(uv,heroData.zw);
      hLocal=position;
      float wt=heroMotion.x, f=heroMotion.y, v=heroMotion.z, roll=heroMotion.w;
      float type=mod(heroData.x,10.), k=heroData.y;
      if(type>0.5 && type<1.5){
        // The overcoat billows back from the waist with increasing speed.
        float a=wt*1.35-k*7.2+position.x*8.0;
        float force=(.12+.76*v+.29*heroHover)*(1.-f);
        float sail=smoothstep(-.23,.07,position.z);
        transformed.x+=k*k*(.018*sin(a)+.016*cos(a*1.4)+.04*roll+heroHover*(.019+.016*sin(.397*wt)));
        transformed.y+=k*k*(.016+.028*sin(a)+force*(.13+.12*sail)+.046*heroHover*(.5+cos(position.x*7.))+heroHover*.113*smoothstep(-.14,.16,position.x)*(1.-sail));
        transformed.z+=k*k*(.016*cos(a)+sail*(.44*force+.046)-.21*f*position.z+.035*heroHover*sail*sin(wt*.85-5.*k)-.13*heroHover*(1.-sail)*smoothstep(-.14,.16,position.x));
      }else if(type>1.5 && type<2.5){
        // Long hair, direction preserved while looking over the shoulder.
        float a=wt*1.75-k*8.+position.x*5.0;
        transformed.x+=k*(.048*sin(a)+.033*cos(a*.6)+.135*roll+.083*(1.-f));
        transformed.y+=k*(.036*sin(a*1.3)-(.59+.045*heroHover)*(1.-v)*(1.-f)*k-.105*f);
        transformed.z+=k*(.14*v+.06*f-.61*k*(1.-v)*(1.-f));
      }else if(type>2.5 && type<3.5){
        float a=wt*1.68-k*10.+position.x*4.;
        transformed.x+=k*(.064*cos(a)-.12*roll);
        transformed.y+=k*(.18*v*(1.-f)+.057*sin(a)-.20*f);
        transformed.z+=k*(.48*v*(1.-f)+.064*cos(a*1.3)-.57*f-.49*k*(1.-v)*(1.-f));
      }else if(type>3.5 && type<4.5){
        float a=wt*1.35-k*4.2+position.x*4.;
        transformed.z+=k*k*(.018*cos(a)+.083*v*(1.-f));
        transformed.x+=k*k*.024*sin(a);
      }else if(type>4.5 && type<5.5){
        transformed.x+=k*k*(.072*cos(wt*1.3-k*8.)+.17*roll);
        transformed.y+=k*(.036*sin(wt*1.6-k*6.)-.26*(1.-v));
      }else if(type>6.5){
        // The nape compresses when the head pivots up into the slipstream.
        float tilt=smoothstep(1.59,1.715,position.y)*f;
        if(heroData.w>12.5){
          float facing=cos(uv.x*6.2831853);
          tilt=smoothstep(1.595,1.734,position.y)*f;
          transformed.y-=tilt*(.031-.013*facing);
          transformed.z-=tilt*(.022-.007*facing);
          transformed.x*=1.-.151*tilt;
        }else{
          transformed.y-=tilt*.058;
          transformed.z-=tilt*.031;
        }
      }else if(type>5.5){
        float u=clamp((abs(position.x)-.0148)/.0361,0.,1.);
        float closed=.10297+.00442*u-.00274*sin(3.14159265*u);
        transformed.y=mix(transformed.y,closed,heroBlink*(heroData.w>6.5?.85:1.));
      }
      if(type<.5 && heroData.w>8.5 && heroData.w<9.5){
        float temple=smoothstep(.035,.078,abs(position.x));
        float edge=1.-smoothstep(.103,.193,position.y);
        float freeTip=smoothstep(.52,1.,k)*edge;
        float wind=(sin(.84*wt+7.*k+141.*position.x)+.54*cos(.71*wt+61.*position.z));
        transformed.x+=freeTip*(.0032*wind+sign(position.x)*.007*temple*v);
        transformed.y+=freeTip*(.00196*wind+(.013+.012*temple)*v);
        transformed.z+=freeTip*(.002*wind+.026*temple*v-.008*(1.-temple)*v);
      }
      if(heroData.x>9. && heroData.x<19. && position.y<-.558 && type<.5){
        float mudra=heroHover*smoothstep(.572,.64,-position.y);
        float angle=.286*mudra;
        vec2 palm=vec2(-.588,.019);
        transformed.yz=palm+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(transformed.yz-palm);
        transformed.x+=.26*mudra*max(-position.y-.575,0.);
      }
      if(bend>.0){
        vec2 joint=vec2(-.29,.038);
        transformed.yz=joint+elbow*(transformed.yz-joint);
        if(type>3.5 && type<4.5 && heroData.x<19.){
          transformed.y-=smoothstep(.039,.273,position.z)*k*.133*heroHover;
          transformed.z+=smoothstep(.016,.256,position.z)*k*.047*heroHover;
        }
      }
      lightSpace=(figVP*modelMatrix*vec4(transformed,1.)).xyz*.5+.5;
    `),r.fragmentShader=`
      varying vec3 lightSpace;
      uniform highp sampler2DShadow figMap;
      uniform float figShadow;
      uniform vec4 heroMotion;
      varying vec4 hInfo;
      varying vec3 hLocal;
    `+r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(hInfo.w>.5 && hInfo.w<1.5) {
        vec2 st=hInfo.xy;
        float blade=sin(st.x*12.566+sin(st.y*12.566)*1.08);
        float fern=.65+.11*cos(st.x*6.283)+.07*blade;
        float stripe=abs(st.y-fern);
        float aa=clamp(fwidth(stripe),.001,.15);
        float thread=(1.-smoothstep(.003,.009+aa,stripe))*.012/(.012+aa);
        float leaf=abs(blade*.28 + sin(st.y*34.+st.x*6.283)*.18 +
                      cos(st.x*12.566+st.y*5.35)*.35);
        thread+=smoothstep(.68,.96,st.y)*(1.-smoothstep(.03,.14+aa,leaf))*.032/(.032+aa);
        diffuseColor.rgb*=mix(.40,1.,smoothstep(.0,.29,st.y));
        diffuseColor.rgb+=vec3(.49,.55,.60)*thread;
      }else if(hInfo.w>1.5 && hInfo.w<2.5){
        float saw=abs(fract(hInfo.x*24.)-.5);
        float edge=abs(saw+hInfo.y*6.-5.48);
        float aa=fwidth(edge);
        diffuseColor.rgb+=vec3(.55,.65,.72)*(1.-smoothstep(.018,.06+aa,edge))*.08/(.08+aa);
        // Silk damask embedded in the sleeve UVs, following the same folds
        // and elbow as the sewn border. Resolve the fine stitches only up close.
        vec2 p=vec2((fract(hInfo.x*2.)-.5)/.368,(hInfo.y-.19)/.135);
        float r=length(p);
        float pix=clamp(length(fwidth(p)),.004,.37);
        float disk=(1.-smoothstep(.917-pix,.969+pix,r))*smoothstep(.044,.069,abs(hLocal.x));
        if(disk>.001){
          float a=atan(p.y,p.x);
          float bloom=.5+.5*cos(7.*a+.96*sin(3.*r-.36));
          float inside=.27+.42*pow(bloom,.64);
          float twin=.37+.42*pow(1.-bloom,.79);
          float blade=abs(r-inside);
          float needle=abs(r-twin);
          float fleck=.61+.39*cos(a*14.+6.*r);
          float cord=abs(r-.806-.033*cos(14.*a));
          float edge=min(min(blade,needle),min(cord,abs(r-.162)));
          float satin=.5+.5*cos(r*235.+a*16.);
          float stitch=satin*(1.-smoothstep(.004,.036,pix));
          float leaf=1.-smoothstep(.018,.213+pix,blade);
          float lit=(1.-smoothstep(.0,.031+pix,edge))*.033/(.033+pix);
          float hem=(1.-smoothstep(.0,.022+pix,abs(r-.864)))*.022/(.022+pix);
          vec3 silk=diffuseColor.rgb*(.603+.105*fleck+.14*leaf+.115*stitch);
          silk+=vec3(.23,.319,.396)*lit*(.936+.25*stitch);
          silk+=vec3(.537,.382,.191)*(hem+.58*lit*leaf);
          diffuseColor.rgb=mix(diffuseColor.rgb,silk,disk);
        }
      }else if(hInfo.w>2.5 && hInfo.w<3.5){
        diffuseColor.rgb+=vec3(.13,.76,1.)*(.62+.28*sin(hInfo.y*50.+cos(hInfo.x*45.)));
      }else if(hInfo.w>3.5 && hInfo.w<4.5){
        float neck=smoothstep(.084,.19,length(hLocal-vec3(0.,1.58,0.)));
        float belt=smoothstep(1.135,1.26,hLocal.y);
        float arm=1.-smoothstep(.11,.198,abs(hLocal.x))*(1.-smoothstep(1.41,1.55,hLocal.y));
        diffuseColor.rgb*=vec3(.35,.40,.52)+vec3(.65,.60,.48)*neck*belt*arm;
      }else if(hInfo.w>4.5 && hInfo.w<5.5){
        float nose=exp(-pow(abs(hInfo.x)/5.,2.)-pow(abs(hInfo.y-79.)/15.,2.));
        diffuseColor.rgb+=vec3(.075,.049,.03)*nose;
      }else if(hInfo.w>5.5 && hInfo.w<6.5){
        // Subtle binocular fixations. Both irises share a world-space shift.
        float phase=heroMotion.x*.25;
        float lateral=.071*tanh(6.*sin(phase*.69+.33*sin(phase*1.73)))+.019*sin(phase*1.39);
        vec2 pt=hInfo.xy-vec2(lateral*sign(hLocal.x),.045*sin(phase*1.3)-.047)
                         *(1.-.76*heroMotion.z);
        float r=length(pt),phi=atan(pt.y,pt.x);
        float ring=sin(phi*41.+sin(r*8.)*.85)+.55*cos(phi*27.+cos(r*4.6));
        float sun=clamp(-pt.y-.11,.0,1.);
        vec3 iris=mix(vec3(.022,.013,.019),vec3(.22,.083,.039),sun);
        iris+=vec3(.03,.018,.007)*ring*sun;
        iris+=vec3(.028,.012,.005)*exp(-43.*(r-.61)*(r-.61));
        iris*=.185+.815*smoothstep(.365,.484,r)*(1.-smoothstep(.77,.99,r));
        float lid=1.-smoothstep(.106,.77,pt.y-.14*pt.x);
        vec3 sclera=mix(vec3(.535,.508,.521),vec3(.224,.126,.116),smoothstep(1.25,2.54,r));
        diffuseColor.rgb=mix(iris,sclera,smoothstep(.97,1.06,r))*(.26+.74*lid);
      }else if(hInfo.w>7.5 && hInfo.w<8.5){
        vec2 p=hInfo.xy;
        float hair=.55+.45*sin(194.*p.x-p.y*10.+sin(37.*p.x+2.*p.y));
        float feather=smoothstep(.0,.114,p.x+.007*hair)*smoothstep(.0,.29,.99-p.y+.113*hair);
        float density=(.76+.24*hair)*(.23+.77*feather)*(1.-.41*smoothstep(.44,.96,p.y));
        diffuseColor.rgb=mix(vec3(.406,.195,.144),vec3(.024,.014,.015),smoothstep(.016,.789,density));
      }
      if(hInfo.w>.5 && (hInfo.w<2.5 || (hInfo.w>3.5 && hInfo.w<4.5))){
        vec2 threadUV=vec2(hLocal.x+hLocal.z,hLocal.y);
        vec2 period=fwidth(threadUV);
        float yarn=sin(dot(threadUV,vec2(1061.,470.)))*sin(dot(threadUV,vec2(349.,-1162.)));
        float woven=.076*yarn*(1.-smoothstep(.0006,.003,max(period.x,period.y)));
        diffuseColor.rgb*=1.+woven;
      }
    `).replace("#include <specularmap_fragment>",`
      float specularStrength=hInfo.z;
    `).replace("#include <opaque_fragment>",`
      float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
      if(hInfo.w>4.5 && hInfo.w<5.5){
        // Diffuse wrap at the cheek and the bridge avoids a hard terminator.
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.971,.854,.823),.211);
        outgoingLight+=.059*rim*vec3(1.,.65,.55);
        float chin=smoothstep(.063,.108,hLocal.y);
        vec3 key=normalize(mat3(viewMatrix)*vec3(-.51,.61,-.59));
        float sheen=pow(max(0.,dot(normal,normalize(key+normalize(vViewPosition)))),28.);
        outgoingLight+=vec3(.051,.043,.04)*sheen;
        outgoingLight*=mix(vec3(.927,.894,.875),vec3(1.),chin);
        vec2 x=vec2(abs(hInfo.x),hInfo.y);
        float h=length((x-vec2(32.,105.))/vec2(23.,8.8));
        outgoingLight*=mix(vec3(.57,.383,.41),vec3(1.),smoothstep(.32,1.48,h));
        float cheek=length((x-vec2(42.,85.))/vec2(23.,12.));
        outgoingLight+=vec3(.011,-.009,-.003)*exp(-cheek*cheek);
        float wing=length((x-vec2(10.,67.))/vec2(8.,3.5));
        outgoingLight*=1.-.22*exp(-wing*wing);
        float nose=length((x-vec2(.1,75.))/vec2(3.9,5.5));
        outgoingLight+=vec3(.076,.041,.027)*exp(-nose*nose);
        vec2 alar=(x-vec2(8.93,64.63+.29*(x.x-9.)))/vec2(4.1,1.31);
        outgoingLight*=1.-.483*exp(-dot(alar,alar));
        vec2 line=(x-vec2(15.75,67.8-.14*x.x))/vec2(1.8,3.4);
        outgoingLight*=1.-.204*exp(-dot(line,line));
        float e=(x.y-104.28-.131*(x.x-30.));
        vec2 lid=(vec2(x.x-33.,e-1.1))/vec2(21.,7.61);
        vec3 sienna=vec3(.33,.235,.274);
        outgoingLight*=mix(vec3(1.),sienna,.82*exp(-dot(lid,lid)));
        // Soft reflected light along the plane of the cheek and jaw.
        vec2 plane=(x-vec2(47.,75.+.33*(x.x-44.)))/vec2(21.,24.);
        outgoingLight+=vec3(.041,.022,.019)*exp(-dot(plane,plane))*rim;
        float hairline=154.+6.*sin(.12*hInfo.x)-.27*x.x;
        outgoingLight*=1.-.59*smoothstep(hairline-13.,hairline+22.,x.y);
        vec2 sculpt=(x-vec2(33.,95.+.15*(x.x-33.)))/vec2(19.,2.1);
        outgoingLight+=vec3(.036,.024,.02)*exp(-dot(sculpt,sculpt));
      }else if(hInfo.w>5.5 && hInfo.w<6.5){
        vec2 pt=vec2(hInfo.x*sign(hLocal.x),hInfo.y);
        float light=1.-smoothstep(.035,.124,length(pt-vec2(-.281,.24)));
        light+=.51*(1.-smoothstep(.022,.088,length(pt-vec2(-.061,.33))));
        light+=.28*(1.-smoothstep(.021,.094,length(pt-vec2(.344,-.337))));
        float reflected=exp(-.5*pow(abs((pt.y-.226+.09*pt.x*pt.x)*12.),2.));
        outgoingLight+=vec3(.031,.045,.063)*reflected;
        outgoingLight+=vec3(1.52,1.55,1.88)*light;
      }else if(hInfo.w>13.5){
        vec3 key=normalize(mat3(viewMatrix)*vec3(-.52,.63,-.52));
        vec3 eye=normalize(vViewPosition);
        float fresnel=pow(1.-abs(dot(eye,normal)),1.65);
        float k=dot(normal,key);
        float spec=max(.0,dot(normal,normalize(key+eye)));
        vec3 gemstone=mix(vec3(.003,.108,.139),vec3(.051,.678,.631),smoothstep(-.54,.75,k));
        float stripe=sin(hInfo.y*17.+cos(hInfo.x*17.5)+.62*sin(hInfo.y*38.));
        gemstone*=.907+.081*stripe;
        gemstone+=vec3(.066,.398,.417)*fresnel+vec3(.104,.297,.313)*pow(max(.0,-k),3.);
        gemstone+=vec3(.827,.991,1.3)*(1.529*pow(spec,99.)+.22*pow(spec,13.));
        outgoingLight=mix(outgoingLight,gemstone,.88);
      }else if(hInfo.w>12.5){
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.937,.821,.783),.219);
      }else if(hInfo.w>10.5){
        vec2 p=hInfo.xy;
        if(hInfo.w<11.5){
          float weave=sin(6.28*p.x+sin(197.*p.y))*sin(126.*p.y);
          float edge=abs(p.x-.49-.24*sin(76.*p.y));
          float detail=1.-smoothstep(.012,.058+fwidth(p.x),edge);
          outgoingLight*=.85+.12*weave;
          outgoingLight+=vec3(.084,.169,.168)*detail;
        }else{
          float a=abs(p.x-.5)*2.;
          float line=abs(fract(a*6.+p.y*.63)-.5);
          float aa=fwidth(a)*5.;
          float silk=(1.-smoothstep(.009,.055+aa,line))*.085/(.085+aa);
          outgoingLight+=vec3(.14,.147,.146)*silk*smoothstep(.36,.82,p.y);
        }
      }else if(hInfo.w>9.5){
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.96,.825,.8),.48);
        float ripple=.95+.052*sin(hInfo.x*206.+sin(hInfo.x*126.+hInfo.y*6.))+.019*cos(hInfo.x*321.);
        outgoingLight*=mix(1.,ripple,1.-smoothstep(.002,.012,fwidth(hInfo.x)));
      }else if(hInfo.w>8.5){
        // Tangent-aligned fibres. Suppress unresolved threads at gameplay distance.
        float y=hInfo.y,x=hInfo.x+.12*sin(y*10.+hInfo.x*.85);
        float aa=fwidth(x);
        float fiber=sin(x*16.+sin(x*4.3+y*6.))*.26+sin(x*35.+y*4.)*.23;
        float volume=.97+.21*sin(x*4.7+y*4.)+.19*sin(x*2.12-y*3.);
        volume+=fiber*(1.-smoothstep(.02,.17,aa));
        float v=abs(dot(normal,normalize(vViewPosition)));
        float silky=1.04*exp(-pow(abs(y-.388-.036*sin(x*.74))*14.,2.))+.55*exp(-pow(abs(y-.654-.029*sin(x*.57))*17.,2.));
        vec3 key=normalize(mat3(viewMatrix)*vec3(-.52,.63,-.52));
        float nDotL=dot(key,normal);
        float gloss=pow(max(.0,dot(normal,normalize(key+normalize(vViewPosition)))),6.);
        outgoingLight=outgoingLight*volume*.78+vec3(.049,.04,.039)*silky*volume*
          (.139+.41*v+.88*gloss+.316*nDotL)+vec3(.018,.027,.04)*rim;
        outgoingLight+=vec3(.013,.01,.011)*gloss*volume;
      }else if(hInfo.w<4.5){
        outgoingLight+=vec3(.36,.75,1.)*rim*(.06+.19*hInfo.z);
      }
      if(hInfo.w<.5 && hInfo.z>=.44 && diffuseColor.r>diffuseColor.b*1.51){
        vec3 halfV=normalize(normalize(mat3(viewMatrix)*vec3(-.52,.63,-.52))+normalize(vViewPosition));
        float glint=max(.0,dot(normal,halfV));
        float facing=dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
        float reflected=.44+.54*smoothstep(-.22,.81,facing)+.33*exp(-.5*pow(abs((facing+.347)*5.6),2.));
        outgoingLight*=vec3(.99,.913,.791)*reflected;
        outgoingLight+=vec3(1.2,.974,.636)*(pow(glint,76.)+.24*pow(glint,9.)+.083*rim);
      }
      if(figShadow>.005){
        vec3 q=lightSpace;
        vec3 dir=normalize(mat3(viewMatrix)*vec3(-.52,.63,-.52));
        float cosA=max(.0,dot(normal,dir));
        vec2 d=1./vec2(textureSize(figMap,0));
        q.z-=.000245+d.x*min(2.96,.386+.946*sqrt(max(.0,1.-cosA*cosA))/max(.174,cosA));
        float coverage=texture(figMap,q+vec3(d*vec2(.33,.86),0.));
        coverage+=texture(figMap,q+vec3(d*vec2(-.86,.33),0.));
        coverage+=texture(figMap,q+vec3(d*vec2(-.33,-.86),0.));
        coverage+=texture(figMap,q+vec3(d*vec2(.86,-.33),0.));
        float shadowed=figShadow*(1.-coverage*.25);
        float facial=step(4.5,hInfo.w)*(1.-step(10.5,hInfo.w));
        float lightLoss=mix(.125,.082,facial)+cosA*mix(.458,.428,facial);
        outgoingLight*=1.-shadowed*lightLoss*vec3(1.,.928,.772);
      }
      #include <opaque_fragment>
    `)},s}var Ti=1120299,gd=1578534,mt=15849109,wn=10910275,Gn=4577243,Lo=15137279,Ch=15381138,Ai=[-1,1];function Sv(i,e,t){let{surface:n,shape:s,line:r,oval:o,finish:a}=Fs(i,e),{light:h,blue:l,deep:u,edge:f,base:c}=t,d=[[.97,.14,.102],[1.075,.15,.11],[1.15,.139,.103],[1.2,.149,.106],[1.28,.17,.117],[1.39,.205,.128,-.004],[1.46,.222,.116],[1.5,.229,.103],[1.54,.207,.087],[1.571,.12,.071],[1.585,.063,.057]],g=(_,b,S=0)=>{let[p,M,E]=Rh(d,b),T=(.0045*tt(12*_+5*b)+.0035*Ne(20*_-4*b)+.0035*Ne(b*68+_*6)*Rn((b-1.18)/.09))*(1-.86*Kn((b-1.488)/.079));return[(p+S+T)*Ne(_),b,E-(M+S+T)*tt(_)]};n(56,32,(_,b)=>{let S=Kt*_,p=.974+b*.61,M=Sn(l,h,Kn(b*.86));return[...g(S,p),M.multiplyScalar(.89+.1*Ne(17*S+5*b))]},!0,0,.142,4);let v=_=>.046+Kn((_-1.125)/.43)*.68;n(32,42,(_,b)=>{let S=1.129+.45*b;return[...g((2*_-1)*v(S),S,.008),Ti,0,_,b]},!1,0,.11,12);for(let _ of Ai){let b=(S,p)=>{let M=1.116+.455*p;return g(_*(v(M)+S*.256-.033),M,(.013+.007*Ne(Pt*S))*(1-.95*Kn((M-1.519)/.049)))};n(8,32,(S,p)=>[...b(S,p),Sn(u,l,p),0,S,p],!1,0,.16,11);for(let S of[0,.12,.94])r(Array.from({length:13},(p,M)=>b(S,M/12)),S===0?.0038:.0017,S===0?mt:f,32,5);for(let S=0;S<6;S++){let p=1.295+S*.032,M=v(p);r([g(_*.08,p,.012),g(_*M*.48,p+.01,.012),g(_*M*.75,p+.035,.012),g(_*M*.57,p+.04,.012)],.0019,S===5?mt:wn,10,5)}for(let S=0;S<3;S++){let p=Pt+_*(.28+S*.085);r([g(p,1.55,.009),g(p+_*.32,1.49,.009),g(p+_*.32,1.425,.009),g(Pt+_*.16,1.308+S*.037,.009),g(Pt,1.28+S*.038,.009)],.0026,S===0?f:h,24,5)}for(let S=0;S<6;S++){let p=(E,T)=>g(Pt+_*E,T,.012),M=1.319+.021*S;r([p(.019,M),p(.15,M+.03),p(.21+.04*S,M+.058),p(.28+.078*S,M+.063),p(.33+.087*S,M+.074)],E=>.0041*Ne(Pt*E),S%3?f:mt,14,4,.53)}r([g(Pt,1.187,.012),g(Pt+_*.1,1.25,.012),g(Pt+_*.121,1.335,.012),g(Pt,1.394,.012)],.0024,mt,18,4,.63)}o(0,1.384,.128,.021,.033,.009,mt),o(0,1.384,.134,.015,.027,.012,u),o(0,1.384,.141,.009,.022,.009,Gn);let m=(_,b)=>{let S=Kt*_,p=Us(0,tt(S)),M=1.57-.022*md(p,3),E=Lt(M,1.59,b),T=.0139+.004*Rn((p-.79)/.18),[A,,I]=g(S,M,T),P=b*(1.27-.27*b);return[Lt(A,.083*Ne(S),P),E,Lt(I,-.078*tt(S),P)]};n(112,10,(_,b)=>[...m(_,b),Ti],!0,0,.134),n(112,2,(_,b)=>{let[S,p,M]=m(_,0),E=1-b*.31;return[S*E,p-.005*b,M*E,725024]},!0,0,.082),n(112,2,(_,b)=>{let[S,p,M]=m(_,.042+b*.058);return[S*1.01,p,M*1.01,wn]},!0,0,.62),s([[1.59,.083,.078],[1.617,.079,.075],[1.622,.071,.068]],Ti,60);for(let _ of[1.586,1.598,1.614])s([[_,.084,.078],[_+.003,.084,.078]],_===1.614?mt:wn,44,.55);for(let _ of Ai){for(let S=0;S<7;S++){let p=_*(S+1)*.175,M=(E,T,A)=>[Ne(E)*(.085+A),T,-tt(E)*(.079+A)];r([M(p-.08,1.59,0),M(p,1.597,4e-4),M(p+.08,1.599,0),M(p,1.606,0),M(p-.08,1.607,0)],83e-5,wn,12,4,.47)}let b=(S,p)=>g(_*(v(p)+S*.256-.033),p,.016+.007*Ne(Pt*S));for(let S=0;S<6;S++){let p=1.353+.029*S;r([b(.25,p),b(.39,p+.011),b(.77,p+.014),b(.82,p+.024),b(.58,p+.029),b(.49,p+.022),b(.66,p+.022)],M=>.00145*Ne(M*Pt),Lo,19,5,.46)}}r([[0,1.59,-.085],[.018,1.578,-.091],[.024,1.559,-.098],[0,1.526,-.109],[-.024,1.559,-.098],[-.018,1.578,-.091],[0,1.59,-.085]],.0029,mt,37,8,.75),o(0,1.559,-.098,.014,.021,.01,wn,31,17,.76),o(0,1.559,-.106,.01,.016,.007,Gn,31,17,.86),n(64,21,(_,b)=>{let S=_*Kt,p=1.568+.166*b,M=Rn((tt(S)-.59+.5*b)/.214)*Ne(Pt*b),E=Rn((tt(S)-1)/.055)*Rn((b-.465)/.143),T=.053+.011*Rn((b-.07)/.21)+.0054*M+.009*Kn((b-.65)/.31),A=.052+.007*Rn(b/.122)+.004*M+.005*E,I=.21+.58*Kn((.69*tt(S)+.89)*.89*b)+.11*Rn((b-.256)/.062),P=Sn(15385259,8075566,I).multiplyScalar(.91+.067*M+.043*E);return[T*Ne(S),p,.006*b-A*tt(S),P]},!0,7,.072,13);let y=(_,b)=>{let S=_*Kt,p=.066+.012*(1-b)**2;return[p*Ne(S),1.601+b*(.036-.012*tt(S)),-.001-(p-.004)*tt(S)]};n(80,6,(_,b)=>[...y(_,b),Sn(1776948,593434,b)],!0,7,.094),n(80,1,(_,b)=>{let[S,p,M]=y(_,.889+.067*b);return[S*1.012,p,M*1.014,11701345]},!0,7,.49),n(80,6,(_,b)=>{let[S,p,M]=y(_,1);return[S*(1-.43*b),p-.022*b*b,M*(1-.43*b),593432]},!0,7,.054);function w(_,b,S){let p=_*Kt,E=(.007+(S?.044:.018)*b)*(.79*tt(11*p+.52*Ne(7*b))+.31*Ne(18*p-3*b)),T=S?.267+.21*md(xd(Ne(p*1.5)),2)+.099*tt(p):.19+.026*tt(p*6),A=.146+.128*b+.013*Ne(b*Pt)+E+(S?.018:0),I=.104+.213*b+E+(S?.02:0),P=Lt(1.095,T,b);return[Ne(p+.085*Ne(b*3))*A,P,-tt(p+.085*Ne(b*3))*I]}n(78,29,(_,b)=>{let S=Sn(c,Ti,b).multiplyScalar(.91+.13*Ne(_*Kt*11+b*1.5));return b>.947&&(S=Sn(u,Ti,.37)),[...w(_,b,!1),S,b,_*13,b]},!0,1,.22,1);for(let _ of Ai){let b=function(S,p){return w(.5+_*Lt(.012*p*p,.482-.13*p*p,S),p,!0)};n(55,35,(S,p)=>{let M=b(S,p),E=Sn(l,h,p*.79+.12*Ne(23*S+3*p));return(S>.947||S<.035||p>.945)&&(E=Sn(u,l,.26)),[...M,E,p,S*6,p]},!1,1,.24,1);for(let S of[0,.035,.942,.993])n(1,46,(p,M)=>{let[E,T,A]=b(S+p*.007,M);return[E*1.028,T,A*1.028,S===.035||S===.942?mt:f,M]},!1,1,.51);for(let S of[.929,.952,.987])n(60,1,(p,M)=>{let[E,T,A]=b(p,S+M*.013);return[E*1.024,T-.004,A*1.024,S===.952?mt:f,S+M*.013]},!1,1,.51);for(let S=0;S<2;S++)n(10,42,(p,M)=>{let E=M*6+_*1.2+S*.76,T=(S?.015:.038)*(.94+.14*Ne(9*M)),A=M*(S?.75:.99),I=Do(p,1-p),P=_*(.113+.24*M+.089*M*tt(E))+T*(p*2-1)*tt(E*.68),C=1.129-A+.04*M*M*(1-p)+.07*M*Ne(E),D=.099+.86*M+.06*M*Ne(E)+T*(p*2-1)*Ne(E*.68),F=S?Sn(Lo,Gn,.61):Sn(u,l,M);return[P,C,D,I<.1?S?Lo:mt:F,M]},!1,3,.49)}s([[1.041,.192,.163],[1.074,.186,.152],[1.13,.169,.138],[1.165,.161,.13]],Ti,50);for(let _=0;_<9;_++){let b=1.038+.015*_,S=.196-_*.004,p=.167-_*.004;s([[b,S,p],[b+(_%4===0?.007:.003),S,p]],_%4===0?mt:u,48,.52)}for(let _ of Ai){for(let b of Ai)r([[0,1.06,b*.16],[.076*_,1.093,b*.14],[.135*_,1.132,b*.09]],.0045,wn,12,6),o(_*.083,1.104,b*.133,.014,.025,.011,mt),o(_*.083,1.104,b*.138,.009,.018,.01,Gn);o(0,1.102,_*.152,.054,.059,.02,wn),o(0,1.102,_*.161,.047,.055,.02,mt),o(0,1.102,_*.175,.035,.043,.014,u),o(0,1.102,_*.18,.015,.035,.018,Gn)}a()}function wv(i,e,t){let n=Fs(i,e),{surface:s,shape:r,line:o,oval:a,finish:h}=n;dd(n,t),pd(n,t),a(0,.218,.087,.055,.055,.055,gd,38,21,.09),t&&a(0,.254,.073,.047,.055,.05,gd,40,24,.09),r([[.205,.051,.051,.088],[.216,.055,.053,.088],[.241,.048,.048,.088],[.248,.051,.05,.088]],wn,28,.72);for(let l of[.208,.221,.238,.248])r([[l,.056,.055,.088],[l+.003,.057,.055,.088]],mt,44,.68);o([[-.127,.233,.083],[0,.233,.085],[.096,.233,.087]],l=>.0046*(1.25-l),mt,12,8,.9);for(let l of Ai){o([[0,.221,.126],[l*.051,.246,.109],[l*.056,.265,.081],[l*.064,.281,.093]],u=>.007*(1-u),mt,15,7);for(let u=-2;u<=2;u++){let f=u*.43,c=(d,g,v)=>[l*(.056+v)*tt(d),g,.088+(.055+v)*Ne(d)];o([c(f-.187,.215,0),c(f-.093,.226,.002),c(f+.046,.228,.001),c(f+.152,.237,0),c(f+.125,.243,0),c(f,.244,0),c(f-.031,.239,0)],d=>.00158*(.78+.22*Ne(Pt*d)),mt,19,6,.617)}a(.056*l,.232,.086,.009,.013,.011,Gn,22,14,.61)}a(-.108,.233,.083,.012,.009,.009,Gn,22,14,.63),a(-.12,.233,.083,.003,.006,.006,mt,18,12,.76),a(-.096,.233,.083,.0025,.0076,.0076,mt,17,12,.76),h()}function Tv(i,e,t,n){let s=Ji(i,e*.189,1.471,.007),{shape:r,line:o,oval:a,surface:h,finish:l}=Fs(s,t,e>0?10:20),{blue:u,light:f,deep:c,edge:d}=n,g=(_,b)=>{let S=Kt*_,p=Ne(7*S+3*b)*Ne(Pt*b)*.009+.021*b*b*tt(S*6+Ne(5*b)),M=Kn(b*5)**.26,E=(.076+.012*Ne(b*Pt)+.027*b*b+p)*M,T=(.092+.012*Ne(b*Pt)+.065*b*b+p)*M,A=.079-b*(.601-.071*tt(S)+.022*Ne(4*S)*b),I=.092*b*b+.034*Ne(Pt*b)-T*tt(S);return[E*Ne(S)+e*.029*Ne(b*Pt),A,I]};h(64,48,(_,b)=>{let S=Sn(f,u,.12+b*.7).multiplyScalar((.89+.115*tt(7*Kt*_+3*b))*(1-.56*Us(0,-Ne(_*Kt)*e)*Rn((b-.3)/.3)));return[...g(_,b),b>.927?c:S,b,_,b]},!0,4,.169,2),h(42,8,(_,b)=>{let[S,p,M]=g(_,1);return[S*(1-b*.83),p+.074*b,Lt(M,.035,.8*b),Ti,1]},!0,4,.13);for(let _ of[.886,.926,.952,.978])h(42,1,(b,S)=>{let p=_+S*.014,[M,E,T]=g(b,p);return[M*1.025,E,(T-.095)*1.03+.095,_===.952?mt:d,p]},!0,4,.45);for(let[_,b,S]of[[1,.00214,mt],[.938,.00142,d],[.901,73e-5,wn]])h(96,7,(p,M)=>{let E=Kt*p,T=Kt*M,A=_+b/.078*tt(T),I=.25*e+.184*A*Ne(E),P=.19+.135*A*tt(E),[C,D,F]=g(I,P),z=.00112+b*Ne(T);return[C+z*e,D,F,S,P]},!0,4,.62);let v=[[-.593,.034,.04,.024],[-.546,.047,.055,.032],[-.449,.052,.057,.048],[-.365,.048,.046,.049],[-.271,.032,.034,.044]];r(v,c);for(let _ of[-.589,-.569,-.556,-.465]){let[b,S,p]=Rh(v,_);r([[_,b+.003,S+.003,p],[_+.007,b+.005,S+.005,p]],_===-.569?d:mt,20,.52)}let m=15381399,x=14194042,y=13075056,w=[[-.681,.007,.025,.006,-.003*e,13142128],[-.67,.012,.034,.006,0,14195842],[-.655,.017,.038,.009],[-.638,.02,.04,.013],[-.615,.022,.038,.017],[-.592,.021,.033,.021],[-.569,.024,.033,.026,0,11235424]];h(41,24,(_,b)=>{let S=Lt(-.681,-.569,b),[p,M,E,T]=Rh(w,S),A=Kt*_,I=E-M*tt(A),P=tt((I+.016-.009*b)*389)*Rn((b-.31)/.36)*Us(0,e*Ne(A)),C=Rn((b-.23)/.076)*(.85+.19*tt((I+.013)*396)),D=Sn(x,Ch,Kn((b+.05)*2.91)-C*.45).multiplyScalar(.96+.043*P+.031*Ne(A));return[T+p*Ne(A)+(78e-5*P+.0019*C)*e,S,I,D]},!0,0,.072);for(let _=0;_<4;_++){let b=[.073,.079,.072,.054][_],S=.016*_-.016,p=e>0&&_>1,M=p?[-.031,-.645,S-.009]:[-.012*e,-.673-b,S-.011+.001*_],E=p?[[-.002,-.671,S],[-.015,-.689,S-.002],[-.034,-.684,S-.005],[-.04,-.666,S-.008]]:[[.001*e,-.67,S-.002],[-.001*e,-.674-b*.43,S-.005],[-.007*e,-.674-b*.79,S-.009]],T=P=>.64*Rn((P-.18)/.063)+.54*Rn((P-.547)/.067)+.48*Rn((P-.797)/.073),A=p?[-.028,-.639,S-.0095]:[M[0]-4e-4*e,M[1]-.0066,M[2]-17e-5],I=P=>yv(Us(6e-5,1-Zi((P-.926)/.074)**2));o([[0,-.647,S],...E,M,A],P=>(_===3?.00827:.00907)*(1-.303*P+.11*T(P))*I(P),(P,C)=>Mv(Sn(Ch,x,T(P)*.65+.24*P),.94+.084*P+.036*tt(C*6.28)),39,12,.094),p||h(10,9,(P,C)=>{let D=(P-.5)*2,F=(C-.5)*2,z=Sn(15052702,C<.22?16571081:y,Zi(.86*(1-Kn(C*5))+.59*Kn((C-.84)*6)+.28*D*D));return[M[0]+e*(.00719+.0014*F-.00165*D*D),M[1]+.0038+F*.0058*(1-.27*D*D),M[2]+.00487*D,z]},!1,0,.31)}return o([[-.012*e,-.614,0],[-.021*e,-.64,-.023],[-.026*e,-.662,-.033],[-.03*e,-.681,-.035]],_=>.015-.007*_+7e-4*tt(14*_),_=>Sn(Ch,x,_*.55),15,10,.093),a(-.03*e,-.681,-.035,.008,.008,.008,m),l(),s}function Av(i,e,t){let n=Ji(i,.074*e,.989,0),s=Fs(n,t);s.shape([[-.509,.057,.056],[-.458,.072,.081],[-.362,.071,.085],[-.14,.085,.104],[0,.084,.098]],Ti),s.finish();let r=Ji(n,0,-.445,0),o=Ji(r,0,.445,0),a=Fs(o,t);a.shape([[-.883,.04,.054],[-.757,.045,.056],[-.625,.058,.067],[-.553,.062,.079],[-.465,.07,.076],[-.41,.064,.061]],Ti),a.shape([[-.902,.053,.067],[-.839,.047,.056],[-.696,.064,.079],[-.567,.067,.083]],1778231,21,.19);for(let u of[-.578,-.603,-.814]){let f=u<-.72?.053:.068;a.shape([[u,f,f+.017],[u+.009,f+.003,f+.019]],wn)}a.finish();let h=Ji(o,0,-.886,0),l=Fs(h,t);return l.shape([[-.071,.043,.121,-.051],[-.06,.053,.127,-.058],[-.039,.054,.128,-.058],[-.022,.052,.119,-.056],[-.01,.048,.094,-.029],[.016,.048,.067,-.005],[.07,.049,.058]],1579561),l.shape([[-.077,.05,.121,-.054],[-.071,.054,.124,-.054],[-.06,.054,.131,-.056]],1053993),l.shape([[-.06,.055,.131,-.055],[-.055,.055,.132,-.056]],wn),l.line([[-.048,.036,.003],[0,.011,-.071],[.048,.036,.003]],.0042,mt),l.finish(),{thigh:n,knee:r,foot:h,sign:e}}function Ev(i,e){let t=Ji(i),{surface:n,line:s,oval:r,finish:o}=Fs(t,e),a=h=>.117*(1-.19*h)*Do(1,4.5*h+.005);for(let h of Ai){for(let l of Ai){let u=(f,c)=>{let d=a(c);return[h*d*f,l*d*(.247-.238*f),-1.827+2.63*c]};for(let[f,c,d,g]of[[0,.102,13303807,Gn],[.102,.213,734290,3498880],[.213,.27,mt,wn],[.27,.811,8903148,16317183],[.811,.92,4495538,8637673],[.92,1,13236991,Lo]])n(1,21,(v,m)=>[...u(Lt(f,c,v),m),v?g:d],!1,0,.82,f===0?3:0);for(let f=0;f<4;f++){let c=.93-f*.063;s([u(.19,c-.102),u(.59,c),u(.27,c-.019),u(.22,c+.009)],.003,mt,10,5)}for(let f=0;f<3;f++){let c=.248-f*.048,d=.554-f*.072,g=[[0,.02*l,.838],[h*.104,.029*l,.774],[h*c,.034*l,.724],[h*(c+.044),l*.048,d]];s(g,v=>.029*(1-v*v),f===1?4234410:mt,15,7,.75)}}r(h*.127,.017,.768,.035,.03,.072,wn),r(h*.127,.044,.768,.021,.015,.045,Gn)}s([[0,0,.68],[0,0,1.249]],.038,Ti,4,12,.46);for(let h=0;h<11;h++){let l=.763+h*.046;s([[0,0,l],[0,0,l+.012]],h%5===0?.048:.041,h%5===0?mt:wn,2,12,.8)}r(0,0,.743,.089,.066,.135,wn),r(0,.046,.747,.054,.036,.099,mt),r(0,.067,.737,.041,.028,.07,Gn),r(0,0,1.254,.071,.049,.077,mt),r(0,.041,1.252,.036,.022,.045,Gn);for(let h=0;h<8;h++){let l=.023*Ne(2.4*h),u=1.79+.14*tt(4*h);s([[0,0,1.3],[l,-.04,1.424],[l*2,-.076,1.53],[l*4,-.114,u]],f=>.007*(1-.86*f),h%3?Gn:Lo,12,5,.32,5)}return o(),t}function Ih(i=!1){let e=new Zn;e.name=i?"\u540C\u6E38":"\u5FA1\u5251";let t=Ji(e,0,1,0),n=Ji(t,0,-1,0),s=Ji(n,0,1.642,0),r={value:new nt},o={value:0},a={value:0},h=bv(r,o,a,od(e));h.userData.companion=i;let l=i?{light:16777215,blue:12371669,deep:3755632,edge:16055039,base:4739951}:{light:8904186,blue:2327985,deep:1198706,edge:14087935,base:1390935};Sv(n,h,l),wv(s,h,i);let u=Ai.map(m=>Tv(n,m,h,l)),f=Ai.map(m=>Av(n,m,h)),c=Ev(e,h);function d(m,x,y=0,w=0,_=0,b=y){let S=Zi(y),p=Zi(b),M=a.value=Zi(S-p),E=Zi(w),T=Us(-1,Do(1,_)),A=m+(i?7:0);r.value.set(A*(4+1.2*i),p,E,T),o.value=x===0?0:Kn((Ne(A*1.47+.32*tt(A*.83))-.992)*125);let I=Ne(1.87*A),P=Lt(-.105*E,-1.49,p)+M*(.036+.011*I);t.rotation.x=P,t.position.z=-(1-S)*.105*E,t.position.y=Lt(1,1.03,p)+M*.011*I,s.rotation.x=-P*.903-.041+.021*Ne(1.81*A)-.16*p*Us(-.42,Do(.53,e.rotation.x)),s.rotation.y=.16*T+.085*Ne(.7*A)*(1-E),s.rotation.x+=M*.045,s.rotation.y-=M*(.434+.068*Ne(A*.71)),s.rotation.z=-M*.039,s.position.y=1.642+.012*p,s.position.z=-.074*p;for(let C=0;C<2;C++){let D=u[C],{thigh:F,knee:z,foot:W,sign:O}=f[C],B=O>0;D.rotation.z=O*(Lt(.273,.148,p)+.045*Ne(2*A+O)+.08*xd(T))+.048*T,D.rotation.x=Lt(-.15-.14*E+O*.22,-.102,p)+.039*tt(1.3*A+O),D.rotation.y=O>0?.28*(1-p):0,D.rotation.x=Lt(D.rotation.x,(B?.273:-.779)+.033*I,M),D.rotation.y=Lt(D.rotation.y,B?.443:-.43,M),D.rotation.z=Lt(D.rotation.z,(B?.281:-.309)+.042*tt(A*1.58),M),F.rotation.x=Lt(O*.193,O*.038,p)+M*(B?.418:.127)+M*.025*I,F.rotation.z=M*O*.048,z.rotation.x=M*(B?-.899:-.155),F.position.y=.977-.019*O*E*(1-p),F.position.x=O*Lt(.043,.068,p),W.rotation.x=-F.rotation.x-P*(1-p)-1.109*p,W.rotation.x=Lt(W.rotation.x,(B?-.576:-.442)-.042*I,M),W.rotation.y=-O*(.132+.12*M)}c.scale.setScalar(1-Kn(S*1.8)),c.visible=S<.555}d(0,0);function g(m){return s.localToWorld(m.set(0,.044,-.029))}function v(){let m=s.getWorldQuaternion(new un),x=vd(0,0,-1).applyQuaternion(m);return Math.atan2(x.x,-x.z)}return{root:e,update:d,portraitCenter:g,faceAngle:v}}var{sin:Dt,cos:In,abs:uM,PI:Ei,max:yd,min:fM}=Math,Hc=Ei*2,Cv=(...i)=>new k(...i),Tn=2106161,Ph=4805223,Os=16776689,Wc=12963802;function Rv(){let i=[],e=[],t=[],n=[];function s(h,l,u,f=!1){let c=i.length/3,d=f?h:h+1;for(let g=0;g<=l;g++)for(let v=0;v<d;v++){let[m,x,y,w,_=0]=u(v/h,g/l,v,g),b=new Le(w);if(i.push(m,x,y),e.push(b.r,b.g,b.b),n.push(_),g<l&&v<h){let S=c+g*d+v,p=c+g*d+(v+1)%d;t.push(S,p,S+d,p,p+d,S+d)}}}function r(h,l=0,u=9){s(u,h.length-1,(f,c,d,g)=>{let[v,m,x,y,w,_=0]=h[g];return[l+_+x*Dt(Hc*f),m+y*In(Hc*f),v,w]},!0)}function o(h,l,u,f,c,d,g,v=8){s(v,5,(m,x)=>{let y=Ei*(x-.5);return[h+f*Dt(m*Hc)*In(y),l+c*In(m*Hc)*In(y),u+d*Dt(y),g]},!0)}r([[-.344,.01,.015,.021,Tn],[-.246,.008,.075,.086,Wc],[-.12,0,.108,.124,Os],[.01,0,.127,.124,Os],[.191,.009,.088,.075,Os],[.322,.016,.042,.034,Wc],[.43,.014,.014,.013,Tn]],0,12),r([[-.913,.096,.004,.004,Tn],[-.835,.102,.043,.049,Tn],[-.742,.088,.028,.031,Tn],[-.621,.089,.029,.03,Tn],[-.491,.059,.031,.034,Tn],[-.344,.014,.036,.044,Tn],[-.243,.012,.047,.049,Os]]),r([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),o(0,.115,-.836,.044,.043,.073,Os),o(0,.148,-.845,.032,.015,.044,12657686);for(let h of[-1,1]){o(h*.041,.117,-.859,.009,.012,.013,Tn,6),r([[.156,-.02,.024,.025,Ph],[.323,-.038,.014,.013,Tn],[.551,-.047,.009,.009,Tn],[.597,-.044,.014,.014,Ph],[.648,-.051,.009,.009,Tn],[.941,-.063,.007,.008,Tn],[1.031,-.068,.001,.001,Ph,.022*h]],h*.034,5),s(7,12,(l,u)=>{let f=Dt(u*Ei),c=.065+.979*u,d=-.18-.072*Dt(u*Ei)+.149*u*u+l*(.312+.178*f-.148*u),g=.058+.041*f+.062*Dt(Ei*l)-.036*l-.089*u*u;return[h*c,g,d,l>.91?Wc:Os,.93]});for(let l=0;l<19;l++){let u=l/18,f=yd(0,(u-.56)/.44),c=.111+.88*u,d=.006+.33*f,g=.046+.022*u+.015*f,v=.272+.14*Dt(Ei*u)-.151*f*f,m=-.025+.038*In(Ei*u);s(3,6,(x,y)=>{let w=c+d*y+(x-.5)*g*1.58*(1-y**4),_=m+y*v-(x-.5)*d*.23,b=.059+.075*Dt(Ei*u)-.084*u*u-.049*y+.028*Dt(Ei*y)-.015*x+.009*Dt(4*l)*y;return[w*h,b,_,y<.25?Wc:l%3?Tn:3158852,1+.34*y]})}for(let l=0;l<4;l++)s(2,4,(u,f)=>[(.016+l*.024+.051*f+(u-.5)*.054*(1-f**4))*h,.075-.042*f+.024*Dt(Ei*f),.15+f*(.335-.033*l),f<.34?Os:Tn])}let a=new ct;return a.setAttribute("position",new Ye(i,3)),a.setAttribute("color",new Ye(e,3)),a.setAttribute("plume",new Ye(n,1)),a.setIndex(t),a.computeVertexNormals(),a}function Iv(i){let e=new co({vertexColors:!0,side:lt});return e.onBeforeCompile=t=>{t.uniforms.stamp=i,t.vertexShader=`
      attribute float plume;
      attribute vec3 stroke;
      uniform float stamp;
      mat2 hinge(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
      }
    `+t.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      float phase=stroke.x-(plume-1.)*.97;
      float spread=stroke.y, side=sign(position.x);
      float flap=.095+spread*.57*sin(phase);
      float fold=-.095+spread*(.59*sin(phase-.89)-.20);
      float outer=smoothstep(.32,.79,abs(position.x));
      if(plume>.1) objectNormal.xy=hinge(side*(flap+outer*fold))*objectNormal.xy;
    `).replace("#include <begin_vertex>",`
      vec3 transformed=position;
      if(plume>.1){
        vec2 p=vec2(abs(position.x)-.07, position.y-.055);
        vec2 joint=vec2(.48,.038);
        p=mix(p,joint+hinge(fold)*(p-joint),outer);
        p=hinge(flap)*p;
        transformed.xy=vec2((p.x+.07)*side, p.y+.055);
        transformed.z+=outer*(.059*spread*cos(phase-.74)+.008*sin(stamp*3.+stroke.z));
      }
    `)},e}var Lh=[[112,172,2487,86,59,1.46,13,8],[42,135,2285,129,131,2.01,-12,5],[241,83,2023,70,162,2.66,11,6],[-202,68,1308,150,115,1.18,14,7],[-540,129,1050,153,138,2.66,-13,5],[-18,20,310,246,178,1.17,15,9],[39,82,135,280,310,2.36,-13,7],[-2090,56,-1530,235,180,3.48,14,7],[2370,41,1840,248,354,4.72,-12,6],[-75,74,-745,89,120,1.76,12,5],[1487,1587,-2642,121,64,1.38,14,8],[1408,1581,-2510,162,88,2.21,-13,5]];function _d(i,e){let t=Lh.reduce((u,f)=>u+f[7],0),n=Rv(),s={value:0},r=new Hi(new Float32Array(t*3),3);r.setUsage(_i),n.setAttribute("stroke",r);let o=new li(n,Iv(s),t);o.name="\u4E91\u4E2D\u9E64",o.instanceMatrix.setUsage(_i),o.frustumCulled=!1,o.count=0,i.add(o);let a=new Nt,h=Cv();function l(u,f,c){let d=0;s.value=u;for(let g=0;g<Lh.length;g++){let[v,m,x,y,w,_,b,S]=Lh[g],p=_+u*b/((y+w)*.5),M=v+y*In(p),E=x+w*Dt(p);if(h.set(M,m,E).distanceToSquared(c.position)>530**2)continue;let T=Math.atan2(b*y*Dt(p),-b*w*In(p));for(let A=0;A<S;A++){let I=A+g*8,P=Math.ceil(A/2),C=(A%2?1:-1)*P*(4.65+.67*In(I*13))+.76*Dt(u*.93+I),D=P*(4.74+.95*Dt(1.25*I))+.38*Dt(u*.64+I),F=M+In(T)*C+Dt(T)*D,z=E-Dt(T)*C+In(T)*D,W=u*(8.88+.62*In(I*3.1))+I*2.16,O=.06+.94*Ls.smoothstep(Dt(u*.84+I*.94),-.65,.09),B=yd(m,e.ground(F,z)+29)+2.4*Dt(u*.5+I*.93)+.058*O*In(W);a.position.set(F,B,z),a.rotation.set(.034*In(u*.5+I*.93),T+.035*Dt(u*.94+I*.91),-.008*b+.054*Dt(u*.71+I),"YXZ"),a.scale.setScalar(1.028+.089*In(I*5.7)),a.updateMatrix(),o.setMatrixAt(d,a.matrix),r.setXYZ(d,W,O,I),d++}}o.count=d,d&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}return{update:l}}var jn=`
vec4 airPath(vec3 direction,float range,float altitude){
  float height=max(abs(cameraPosition.y)+altitude-240.,0.);
  float density=exp(-height*.00054);
  float travel=max(.0,range-96.);
  float amount=1.-exp(-pow(travel*.000245,1.53)*(.235+.765*density));
  vec3 color=mix(vec3(.147,.297,.488),vec3(.492,.698,.891),smoothstep(460.,7090.,range));
  color+=pow(max(.0,dot(direction,vec3(-.52,.66,-.52))),4.)*vec3(.254,.206,.15);
  return vec4(color,max(amount,smoothstep(6900.,13200.,range)));
}
vec3 atmosphere(vec3 base,vec3 point){
  vec3 ray=point-cameraPosition;
  vec4 fog=airPath(normalize(ray),length(ray),point.y);
  return mix(base,fog.rgb,fog.a);
}
`,Qn=`
uniform sampler2D cloudShade;
uniform vec3 cloudOrigin;
float sunVisibility(vec3 p){
 if(cloudOrigin.z<=0.)return 1.;
 vec2 uv=(p.xz+p.y*vec2(.8254)-cloudOrigin.xy)*cloudOrigin.z+.5;
 float edge=smoothstep(.0,.124,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
 float shadow=textureLod(cloudShade,uv,0.).r;
 return 1.-.43*edge*shadow*(1.-smoothstep(756.,1320.,p.y));
}
`;function St(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,i|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Gs=358.5,Hs=1766,Ir=.996,zs=Math.cos(Ir),Bs=Math.sin(Ir),ms=(i,e)=>(i-Gs)*zs+(e-Hs)*Bs,gs=(i,e)=>(e-Hs)*zs-(i-Gs)*Bs,qc=(i,e)=>[Gs+zs*i-Bs*e,Hs+Bs*i+zs*e],No=15.8,Yc=10.7,Zc=-.72,Md=i=>Zc+Yc*Math.sqrt(Math.max(0,1-(i/No)**2)),ei=i=>8.35+3.96*Math.cos(Math.PI*Qe(Math.abs(i)/32)),ks=25.4,Vs=ei(21),Ci=(i,e)=>Math.abs(i-Gs)+Math.abs(e-Hs)<83;function Uo(i,e,t=0){if(!Ci(i,e))return!1;let n=ms(i,e),s=Math.abs(gs(i,e));return Math.abs(n)<35+t&&s<(n>18?5.6:3.64)+t}var Xc=i=>Md(i+.6)-2.78,bd=(i,e)=>i<13.53&&e<=Xc(i)+1.59;function Sd(i,e,t,n){if(!Ci(i,e))return n;let s=ms(i,e),r=Math.abs(gs(i,e)),o=Math.abs(s);if(r>20||o>42||bd(o,t))return n;let a=Math.max(r-4.35,o-33.35),h=ei(s)+(o<22?2.52:1.62),l=Math.hypot(s-ks,r),u=Vs+12.3-2.43*he(.5,4.1,l),f=Math.max(Math.abs(s-ks),r);return Math.max(n,h*(1-he(0,9.4,a)),u*(1-he(6.5,16.8,f)))}function Jc(i){if(!Ci(i.x,i.z))return i.y;let e=Math.abs(ms(i.x,i.z)),t=Math.abs(gs(i.x,i.z));return t>=14.5||!bd(e,i.y)?i.y:Math.min(i.y,Xc(e)+1.61*he(4.37,14.5,t))}function wd(i,e,t){if(!Ci(i.x,i.z))return;let n=Math.abs(gs(i.x,i.z));if(n>14.5)return;let s=ms(i.x,i.z),r=ms(t.x,t.z);if(!(Math.abs(gs(t.x,t.z))<=4.37&&t.y<=Xc(Math.abs(r))+.05)){let f=Jc(i);i.y>f&&(i.y=f,e.y=Math.min(0,e.y));return}if(n>4.37)return;let a=(Math.max(1.05,Math.min(t.y,i.y))+2.78-Zc)/Yc,h=Math.max(Math.abs(r),No*Math.sqrt(Math.max(0,1-a*a))-.6),l=Qe(s,-h,h)-s;if(l){i.x+=l*zs,i.z+=l*Bs;let f=e.x*zs+e.z*Bs;f*l<0&&(e.x-=f*zs,e.z-=f*Bs)}let u=Xc(Math.abs(s+l));i.y>u&&(i.y=u,e.y=Math.min(0,e.y))}function Td(i,e,t){if(!Ci(i,t))return!1;let n=ms(i,t),s=Math.abs(gs(i,t));return Math.abs(n-ks)<5.66&&s<5.66&&e>Vs+3.64&&e<Vs+9.7?!0:Math.abs(n)<32&&s<3.4&&e>Md(n)-.37&&e<ei(n)+1.34}var Pv=`
attribute vec4 paint;
uniform float tm;
varying vec3 wp,nor,p;
varying vec4 glaze;
void main(){
  p=position;glaze=paint;
  if(paint.w>4.){
    vec2 gust=vec2(sin(tm*1.83+p.x*.44)+.45*sin(tm*3.4),cos(tm*2.17+p.z));
    p.xz+=(paint.w-4.)*(gust+vec2(.78,.26))*.12;
  }
  wp=(modelMatrix*vec4(p,1.)).xyz;
  nor=mat3(modelMatrix)*normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,Lv=`
${jn}
${Qn}
${Cn}
uniform sampler2D weather,cliff,farmland;
uniform float uCaster;
varying vec3 wp,nor,p;
varying vec4 glaze;
float salt(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.11369,.13787));
  r+=dot(r,r.yzx+19.19);
  return fract((r.x+r.y)*r.z);
}
void main(){
  if(uCaster>.5){gl_FragColor=vec4(1.);return;}
  if(cameraPosition.y<0.&&wp.y<-.01)discard;
  vec3 n=normalize(nor)*(gl_FrontFacing?1.:-1.);
  vec3 sun=vec3(-.52,.66,-.52);
  vec3 view=normalize(cameraPosition-wp);
  vec3 c=glaze.rgb;
  float kind=glaze.w;
  float d=length(cameraPosition-wp);
  float shade=.22+.78*contactShadow(wp,.000254);
  float basin=texture2D(weather,(wp.xz+4610.)/9216.).r;
  float key=shade*sunVisibility(wp)*(.29+.71*basin);
  float stone=1.-step(1.5,kind);
  if(stone>.5){
    vec2 coord=abs(n.y)>.61?p.xz:p.xy+vec2(.58,.109)*p.z;
    vec3 grit=texture2D(cliff,coord*vec2(.224,.27)).rgb;
    float lichen=texture2D(farmland,coord*vec2(.173,.37)).g;
    if(kind>.5){
      vec2 q=p.xy/vec2(1.215,.473);
      q.x+=.5*mod(floor(q.y),2.)+.213;
      vec2 hw=.5-abs(fract(q)-.5);
      float joint=min(hw.x*2.53,hw.y);
      float a=min(.32,fwidth(q.y));
      float seam=smoothstep(.019-a*.5,.036+a*.5,joint);
      c*=mix(.51+.52*seam,1.,smoothstep(.15,.5,a));
      c*=.84+.31*salt(floor(q));
      float arcade=length(vec2(p.x/16.82,(p.y+.72)/11.726));
      c*=.8+.2*smoothstep(.993,1.053,arcade);
    }
    c*=mix(vec3(1.),vec3(.52,.694,.437),smoothstep(.39,.573,lichen+.153*(1.-smoothstep(1.,4.,wp.y))));
    c*=.543+grit*1.21;
    c*=.54+.46*smoothstep(.1,1.46,wp.y+.21*grit.r);
    c*=.69+.31*smoothstep(1.,3.23,abs(p.z))+.14*max(0.,n.y);
  }else{
    float grain=texture2D(cliff,vec2(.46*dot(p.xz,vec2(.93,1.17)),.073*p.y)).r;
    c*=.842+.41*grain;
  }
  float bounce=.41+.59*smoothstep(-.9,.38,n.y);
  vec3 ambient=vec3(.321,.435,.606)*bounce+vec3(.106,.122,.13);
  vec3 diffuse=max(0.,dot(sun,n))*vec3(1.265,1.12,.937)*key;
  float shine=pow(max(dot(n,normalize(view+sun)),0.),31.)*key;
  vec3 finalColor=c*(ambient+diffuse)+shine*mix(vec3(.17),vec3(.046),stone);
  if(kind>2.5&&kind<3.5)finalColor+=c*1.54;
  gl_FragColor=vec4(atmosphere(finalColor,wp),1.);
}`,Rd=Math.PI*2,Fo=(i,e,t)=>new k(i,e,t),Ln=(i,e=0,t=1)=>[...new Le(i).multiplyScalar(t).toArray(),e],Oo=(i,e)=>i.map((t,n)=>n<3?t*e:t),$c=Ln(10065805,1),Pn=Ln(7766406),$i=Ln(14143150),Hn=Ln(12500142),Ri=Ln(11487024,2),Dh=Ln(13126445,2),Ws=Ln(5516840,2),Ii=Ln(2178117,2),Dv=Ln(4482413,2),Ad=Ln(7117211,2),yt=Ln(15250518,2),Nv=Ln(15952934,3),zo=Ln(2397323,2),Uv=Ln(1195328,2);function Ed(){let i=[],e=[];function t(l,u,f,c){i.push(...l,...u,...f),e.push(...c,...c,...c)}function n(l,u,f,c,d){t(l,u,f,d),t(f,c,l,d)}function s(l,u,f,c,d,g,v){let m=l-c/2,x=l+c/2,y=f-g/2,w=f+g/2,_=u-d/2,b=u+d/2,S=[m,_,y],p=[x,_,y],M=[x,_,w],E=[m,_,w],T=[m,b,y],A=[x,b,y],I=[x,b,w],P=[m,b,w];n(S,p,M,E,v),n(T,A,I,P,v),n(S,T,A,p,v),n(p,A,I,M,v),n(M,I,P,E,v),n(E,P,T,S,v)}function r(l,u,f,c,d=f,g=8){let v=Fo(...u).sub(Fo(...l)).normalize(),m=v.clone().cross(Math.abs(v.z)<.913?Fo(0,0,1):Fo(1,0,0)).normalize(),x=m.clone().cross(v);function y(b,S,p){let M=(b+.5)/g*Rd;return Fo(...S).addScaledVector(m,p*Math.cos(M)).addScaledVector(x,p*Math.sin(M)).toArray()}let w=y(0,l,f),_=y(0,u,d);for(let b=1;b<=g;b++){let S=y(b,l,f),p=y(b,u,d);n(w,_,p,S,c),b>1&&b<g&&(t(y(0,l,f),w,S,c),t(y(0,u,d),_,p,c)),w=S,_=p}}let o=(l,u,f,c,d,g,v=d,m)=>r([l,u,f],[l,u+c,f],d,g,v,m);function a(){let l=new ct;return l.setAttribute("position",new Ye(i,3)),l.setAttribute("paint",new Ye(e,4)),l.computeVertexNormals(),l.computeBoundingSphere(),l}function h(l,u,f,c){for(let d of[l,u,f,f,c,l])i.push(...d.p),e.push(...d.col)}return{tri:t,square:n,block:s,rod:r,post:o,finish:a,banner:h}}function Fv(i,e){let{square:t,block:n,post:s,rod:r}=i,o=St(20170318),a=(u,f,c)=>[Math.sin(u)*(No+f),Zc+Math.cos(u)*(Yc+f),c],h=43,l=Math.PI/h;for(let u=0;u<h;u++){let f=-Math.PI/2+l*u,c=f+l,d=f+.00118,g=c-.00118,v=u===Math.floor(h/2),m=Oo(Hn,.77+.35*o()),x=v?1.54:.921;for(let y of[1,-1]){let w=y*2.72,_=y*(v?3.12:2.905+.047*o()),b=S=>{let[p]=a(S,0,w);return[p,ei(p)-.15,w]};t(a(f,0,w),a(c,0,w),b(c),b(f),$c),t(a(d,-.035,_),a(g,-.035,_),a(g,x,_),a(d,x,_),v?$i:m),t(a(d,x,w),a(g,x,w),a(g,x,_),a(d,x,_),Hn),t(a(d,0,w),a(g,0,w),a(g,-.035,_),a(d,-.035,_),m);for(let S of[d,g])t(a(S,0,w),a(S,x,w),a(S,x,_),a(S,-.035,_),Pn);e.rod(a(f,1.037,y*2.783),a(c,1.037,y*2.783),.109,$i,.109,6)}t(a(f,.018,-2.725),a(c,.018,-2.725),a(c,.018,2.725),a(f,.018,2.725),Pn);for(let y=-2;y<=2;y++){let w=y*1.09-.534,_=w+1.068;e.square(a(d,0,w),a(g,0,w),a(g,0,_),a(d,0,_),Oo(m,.64+.15*o()))}}for(let u of[-1,1]){for(let f=No;f<32-.001;){let c=Math.min(32,f+1.25);for(let d of[-2.72,2.72])t([f*u,-2.6,d],[c*u,-2.6,d],[c*u,ei(c)-.14,d],[f*u,ei(f)-.14,d],$c);f=c}n(u*23.9,-1.21,0,16.2,1.56,5.42,Pn);for(let f of[-1,1]){let c=u*18.42,d=f*2.78;n(c,1.04,d,2.56,4.98,1.67,$c),n(c,3.68,d,2.8,.34,1.962,Hn),n(c,3.97,d,2.42,.25,1.63,Pn),n(c,4.176,d,2.11,.19,1.36,$i);for(let g=0;g<5;g++)e.block(c,.05+.51*g,d,2.596,.464,1.704,Oo(Pn,.84+o()*.41))}}for(let u of[-1,1]){for(let[f,c,d,g]of[[.69,3.09,.19,Pn],[.602,3.24,.08,$i],[.501,3.31,.06,Uv],[.301,3.36,.11,yt],[.21,3.465,.15,zo]])r([0,10.81,c*u],[0,10.81,(c+d)*u],f,g,f*.94,12);for(let f of[-1,1])for(let c=0;c<3;c++){let d=10.362+c*.281;r([f*.43,d,3.041*u],[f*(1.82+.45*c),d+.615,3.041*u],.151,$i,.049,6)}}for(let u=-64;u<42;u++){let f=u*.5,c=f+.5,d=ei(f+.25);n(f+.25,d-.245,0,.503,.441,5.86,Oo(Hn,.84+o()*.18));for(let g of[-1,1]){let v=2.93*g,m=(x,y,w)=>[x,ei(x)+y,v+w*g];t(m(f,-.45,.115),m(c,-.45,.115),m(c,-.15,.115),m(f,-.15,.115),Pn),t(m(f,-.15,.115),m(c,-.15,.115),m(c,-.15,-.31),m(f,-.15,-.31),Hn),t(m(f,-.45,.115),m(c,-.45,.115),m(c,-.45,-.31),m(f,-.45,-.31),Pn),t(m(f,-.19,-.09),m(c,-.19,-.09),m(c,.18,-.09),m(f,.18,-.09),Hn),t(m(f,.18,-.09),m(c,.18,-.09),m(c,.18,-.71),m(f,.18,-.71),$i),t(m(f,.18,-.71),m(c,.18,-.71),m(c,-.21,-.71),m(f,-.21,-.71),Pn)}}for(let u of[-1,1]){let f=u*2.567;for(let c=0;c<=22;c++){let d=-31.5+52.5*c/22,g=ei(d);if(n(d,g+.654,f,.362,1.371,.367,Hn),n(d,g+1.364,f,.478,.132,.478,Pn),s(d,g+1.431,f,.177,.205,$i,.147),s(d,g+1.6,f,.21,.139,Hn,.016),c===22)break;let v=d+52.5/22,m=ei(v),x=(y,w,_)=>r([d,g+y,f],[v,m+y,f],w,_,w,4);x(1.146,.154,$i),x(.421,.115,Hn);for(let y=1;y<=4;y++){let w=y*.2,_=d+(v-d)*w,b=g+(m-g)*w;e.block(_,b+.77,f,.108,.689,.173,Hn),e.block(_,b+.767,f,.213,.211,.202,Pn)}}}}function Cd(i,e,t,n,s,r=1){let o=(a,h,l,u,f,c=8)=>i.post(t,n-h*r,s,(h-a)*r,l*r,f,u*r,c);o(0,.43,.019,.02,yt),o(.39,.57,.311,.061,Ii),o(.54,.6,.264,.264,yt),o(.6,.749,.311,.213,Dh),o(.741,1.09,.314,.314,Nv),o(1.08,1.238,.199,.314,Dh),o(1.239,1.31,.223,.223,yt),o(1.3,1.4,.026,.186,Ii);for(let a=0;a<8;a++){let h=(a+.5)*Rd/8,l=Math.sin(h)*r,u=Math.cos(h)*r,f=(c,d)=>[t+d*l,n-c*r,s+d*u];e.rod(f(.603,.221),f(.76,.316),.014,yt,.015,4),e.rod(f(.76,.316),f(1.08,.316),.016,yt,.016,4),e.rod(f(1.08,.316),f(1.216,.22),.016,yt,.014,4)}for(let a of[-1,0,1]){let h=(g,v)=>[t+r*g,n-r*v,s+a*.036*r],l=(g,v,m)=>({p:h(g,v),col:[...Dh.slice(0,3),4+m*r]}),u=l(-.047,1.38,0),f=l(.047,1.38,0),c=l(.069+a*.071,1.988-a*.061,.77),d=l(-.051+a*.071,1.991-a*.061,.77);e.banner(u,f,c,d)}}function Ov(i,e){let{square:t,block:n,post:s,rod:r}=i,o=ks,a=Vs,h=St(6312);n(o,a*.5-1,0,8.75,a+1.6,8.39,$c),n(o,a-.56,0,9,.41,8.61,Pn),n(o,a-.192,0,9.12,.361,8.821,Hn);for(let u=0;u<5;u++)n(o+4.54+.46*u,a-.528-.183*u,0,.496,.754,5.436,Hn);for(let u of[-1,1]){for(let g of[-1,1]){let v=o+u*3.039,m=g*3.039;n(v,a+.132,m,.932,.29,.93,Hn),s(v,a+.21,m,.311,.486,Pn,.342),s(v,a+.489,m,.158,.335,$i,.41),s(v,a+.63,m,4.18,.269,Ri,.219,12);for(let[x,y]of[[.697,.14],[.919,.054],[3.46,.09],[3.937,.049],[4.071,.128]])s(v,a+x,m,y,.279,yt,.278,12);for(let x=0;x<3;x++){let y=3.962+x*.241;n(v+u*x*.25,a+y,m+g*x*.25,.946+x*.4,.25,.4,Ws),n(v+u*x*.25,a+y+.052,m+g*x*.25,.47,.245,.9+x*.4,x===1?zo:Ri),e.block(v+u*x*.25,a+y+.122,m+g*x*.25,.959+x*.4,.063,.43,yt)}for(let[x,y]of[[-u,0],[0,-g],[u,0],[0,g]]){let w=x*u+y*g<0?1.265:1.496,_=[v+x*w,a+4.358,m+y*w];r([v,a+3.396,m],_,.135,Ri,.181,6),e.rod([v,a+3.287,m],[_[0],a+4.24,_[2]],.041,yt,.052,6)}Cd(i,e,o+u*4.264,a+5.226,g*4.264,1.28);for(let x=0;x<4;x++){let y=o+u*(2.91+.287*x),w=g*(2.919+.287*x);r([y,a+4.397+x*.061,w],[y+u*.831,a+4.895+x*.149,w+g*.831],.101,Ws,.076)}}for(let g=0;g<2;g++){let v=(m,x,y,w,_,b=3.04)=>{g?n(o+b*u,a+m,0,w,y,x,_):n(o,a+m,b*u,x,y,w,_)};v(4.339,8.6,.474,.34,Ws),v(4.178,7.81,.276,.378,zo),v(4.005,7.998,.061,.381,yt),v(4.411,7.655,.062,.388,yt),v(4.618,9.772,.228,.419,Ri,4.134);for(let m=-5;m<=5;m++){let x=o+(g?u*3.047:m*.437),y=g?m*.437:u*3.047;e.block(x,a+4.199,y,g?.399:.165,.163,g?.165:.399,yt)}v(6.459,4.116,1.567,.209,Ii,1.956),v(6.832,4.62,.209,.314,Ri,1.956),v(6.155,4.213,.074,.243,yt,1.956);for(let m=-6;m<=6;m++){let x=o+(g?u*2.06:m*.317),y=g?m*.317:u*2.06;e.block(x,a+6.449,y,g?.111:.054,.65,g?.051:.119,yt)}}let f=3.172*u;n(o,a+.526,f,6.14,.176,.806,Ws),n(o,a+1.109,f+.168*u,6.11,.156,.223,Ri);for(let g=-6;g<=6;g++){let v=o+g*.436;n(v,a+.808,f+.168*u,.086,.532,.125,Ri),g%4===0&&n(v,a+.236,f,.397,.507,.48,Ri)}let c=-23.02,d=ei(c);s(c,d,2.633*u,.811,.364,Pn,.243),s(c,d+.731,2.633*u,4.239,.163,Ws,.108),s(c,d+4.872,2.633*u,.506,.192,yt,.024),r([c,d+4.59,1.81*u],[c,d+4.59,4.531*u],.127,Ri,.119,4),r([c,d+3.669,2.633*u],[c,d+4.59,3.671*u],.083,Ws,.086,4),Cd(i,e,c,d+4.57,4.089*u,1.226)}function l(u,f,c,d,g,v){let m=(y,w,_,b=0)=>{let S=u*_,p=S*w,M=[S,p,-S,-p][y],E=[p,-S,-p,S][y],T=_**3*(w*w*.24+.76*w**4);return[o+M,a+f+c*(1-_)**2+d*T+b,E]},x=g?9:7;for(let y=0;y<4;y++){for(let S=0;S<x;S++){let p=g?.016:.299,M=p+(1-p)*S/x,E=p+(1-p)*(S+1)/x;for(let T=0;T<v;T++){let A=-1+T*2/v,I=A+2/v;t(m(y,A,M),m(y,I,M),m(y,I,E),m(y,A,E),Oo(Dv,.866+.213*h())),e.square(m(y,A,M,-.247),m(y,I,M,-.247),m(y,I,E,-.247),m(y,A,E,-.247),Ws);for(let P of[-1,1]){let C=.247/v*P;e.square(m(y,A+C,M),m(y,A,M,.103*M),m(y,A,E,.103*E),m(y,A+C,E),Ad)}S===x-1&&(t(m(y,A,1,-.247),m(y,I,1,-.247),m(y,I,1),m(y,A,1),Ii),e.rod(m(y,A,1,-.111),m(y,A,1.013,-.111),.102,Ad,.088),e.rod(m(y,A,1.013,-.111),m(y,A,1.016,-.111),.044,yt,.044),r(m(y,A,1,-.238),m(y,I,1,-.238),.047,yt,.047,4))}r(m(y,1,M,.071),m(y,1,E,.071),.174,Ii,.175),e.rod(m(y,1,M,.235),m(y,1,E,.235),.06,yt,.06,6)}for(let S=0;S<=6;S++){let p=S/3-1;for(let M=0;M<3;M++){let E=.54+.153*M;r(m(y,p,E,-.291),m(y,p,E+.153,-.291),.098,Ri,.085,4)}}let w=m(y,1,1,.071),_=m(y,1,1.059,.212),b=m(y,1,1.097,.678);if(r(w,_,.177,Ii,.17),r(_,b,.164,Ii,.019),e.rod(m(y,1,1,.257),m(y,1,1.061,.36),.068,yt,.051),e.rod(m(y,1,1.061,.36),b,.049,yt,.033),!g){let[S,p,M]=m(y,1,.987,-.24);e.post(S,p-.37,M,.38,.019,yt),e.post(S,p-.72,M,.39,.193,yt,.067),e.post(S,p-.719,M,.093,.235,Ii,.176),e.post(S,p-.891,M,.22,.032,yt),e.post(S,p-1.252,M,.36,.015,zo,.075,6)}}}l(5.365,4.986,3.08,1.173,!1,31),l(3.648,7.353,2.237,.862,!0,23);for(let[u,f,c,d,g]of[[9.196,.264,.611,.421,Ii],[9.46,.191,.421,.371,yt],[9.651,.273,.41,.48,zo],[9.924,.361,.48,.121,yt],[10.261,.322,.124,.205,Ii],[10.577,.86,.159,.018,yt]])s(o,a+u,0,f,c,g,d,12)}function zv(){let i=Ed(),e=Ed();return Fv(i,e),Ov(i,e),[i.finish(),e.finish()]}function Id(i,e){let t=new Ke({uniforms:e,vertexShader:Pv,fragmentShader:Lv,side:lt}),[n,s]=zv().map(r=>{let o=ps(new Je(r,t));return o.rotation.y=-Ir,o.name="\u6843\u6EAA\u6E21",o.position.set(Gs,0,Hs),i.add(o),o});return r=>{let o=r.position,a=(o.x-Gs)**2+(o.z-Hs)**2+o.y**2;s.visible=a<320**2,n.visible=a<3180**2}}var Nh=new WeakMap;function Bv(i){if(Nh.has(i))return Nh.get(i);let e=new Set,t=new vi,n=new Xe,s=i.onBeforeRender;return i.onBeforeRender=function(r,o,a,h){s.call(this,r,o,a,h),t.setFromProjectionMatrix(n.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(let l of e)l(a,t)},Nh.set(i,e),e}function Kc(i,e,t){let n=Bv(i),s=[],r=!0;function o(a,h){if(!a.layers.test(e.layers))return;for(let u of s){let f=h.intersectsBox(u.box);f!==u.shown&&(u.shown=f,r=!0)}if(!r)return;r=!1;let l=0;for(let u of s)u.shown&&(t.array.set(u.points,l),l+=u.points.length);e.geometry.instanceCount=l/t.stride,e.visible=l>0,l&&(t.clearUpdateRanges(),t.addUpdateRange(0,l),t.needsUpdate=!0)}return n.add(o),{reset(){return r=!0,s.length=0,s},dispose(){n.delete(o),s.length=0}}}var Bo=[{x:252,z:-1656,inward:1,width:9.2,origin:1.4,steps:[[0,12,43],[20,32,84],[40,52,127]],rise:6.4},{x:-2616,z:-1616,inward:-1,width:13.9,origin:-1.3,steps:[[0,16,96],[24,40,159],[52,68,218]],rise:12.6}];var{sin:Pi,cos:ko}=Math,xs=(i,e)=>i.z+i.width*(.27*Pi(e*.088+i.origin)+.14*Pi(e*.168+i.origin)),jc=(i,e)=>i.width*(.902+.119*ko(e*.203-i.origin)+.077*Pi(e*.42));function Pr(i,e,t=1){for(let n of Bo){if(Math.abs(e-n.z)>40+t)continue;let s=(i-n.x)*n.inward;if(!(s<-9-t||s>n.steps.at(-1)[1]+36+t)&&Math.abs(e-xs(n,s))<jc(n,s)+t)return!0}return!1}function Vv(){let e=new Uint8Array(65536),t=St(32881),n=[4,8,16,32,64,128].map(r=>{let o=Float32Array.from({length:r*r},()=>t()-.5),a=(h,l)=>o[h%r+r*(l%r)];return(h,l)=>{let u=h*r/256,f=l*r/256,c=Math.floor(u),d=Math.floor(f),g=he(0,1,u-c),v=he(0,1,f-d);return(a(c,d)*(1-g)+a(c+1,d)*g)*(1-v)+(a(c,d+1)*(1-g)+a(c+1,d+1)*g)*v}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=.5;for(let h=0;h<6;h++)a+=n[h](o,r)*.723*.793**h;e[o+r*256]=Math.min(255,Math.max(0,a*255))}let s=new zt(e,256,256,bn);return s.wrapS=s.wrapT=sn,s.generateMipmaps=!0,s.minFilter=on,s.magFilter=ot,s.needsUpdate=!0,s}var Pd=(i,e)=>.68*Pi(i*8+e)+.43*ko(i*18.6-e)+1.05*Pi(e*.4+3.4*i);function Gv(i){let e=[],t=[],n=[],s=[],r=(a,h,l)=>{let u=e.length/3;for(let f=0;f<=h;f++)for(let c=0;c<=a;c++){let d=c/a*2-1,g=f/h,[v,m,x,y,w,_,b,S]=l(d,g);if(e.push(i.x+v*i.inward,m,x),t.push(d,g,y,w),n.push(_,b,S,i.inward),c<a&&f<h){let p=u+c+(a+1)*f,M=p+a+1;s.push(p,M,p+1,p+1,M,M+1)}}};for(let a=0;a<i.steps.length;a++){let[h,l,u]=i.steps[a],f=a?i.steps[a-1][2]+.94:0,c=a===i.steps.length-1,d=c?l+38:i.steps[a+1][0],g=u-f,v=a*.43+i.origin*.86;r(60,30,(m,x)=>{let y=d+(l-d-.47)*x+Pd(m,v)*x,w=xs(i,y)+m*jc(i,y)*1.16,_=u+(c?i.rise:1)*(1-x)+.272*Pi(7*m+x*11)+.197*ko(m*13.4-x*8);return[y,_,w,1,(d-l)*.23,c?0:1,v,0]});for(let m=0;m<3;m++)r(95,53,(x,y)=>{let w=x*11+v+.35*m,_=.44*Pi(w*2.15)+.55*ko(w*1.454)+.33*Pi(w*4.419),b=(1+.021*m)*(1+.03*y+.124*y*y),S=l+Pd(x,v)*(1-.43*y)-y*(l-h+1.53+m*1.67+_*1.083),p=xs(i,l)+(xs(i,h)-xs(i,l))*y+jc(i,l)*x*b+.53*Pi(y*6.8+w)*y,M=u-(g+1.2)*y*y+.278*Pi(7*x+(1-y)*11)+.192*ko(x*13.4-8);return[S,M,p,m===0?0:2,Math.sqrt(2*g/9.81),1-m*.224,v+m*.193,_]});a===0&&r(69,33,(m,x)=>[h+4-x*36,.021,xs(i,h)+m*i.width*1.86,3,1,1,v,0])}let o=new ct;return o.setAttribute("position",new Ye(e,3)),o.setAttribute("channel",new Ye(t,4)),o.setAttribute("flow",new Ye(n,4)),o.setIndex(s),o.computeBoundingSphere(),o}var Hv=`
attribute vec4 channel,flow;
uniform float tm;
varying vec3 local;
varying vec4 st,cap;
void main(){
  vec3 p=position;
  if(channel.z<.5||channel.z==2.){
     float sway=.143*sin(channel.y*28.-3.61*tm+flow.y+channel.x*7.)+.082*cos(channel.y*49.-5.36*tm+flow.z*1.68);
     p.x+=sway*channel.y;
     p.z+=channel.y*.14*sin(tm*3.1+channel.y*6.87+flow.z);
  }
  st=channel;cap=flow;local=p;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Wv=`
${jn}
uniform float tm;
uniform sampler2D foamMap,weather;
varying vec3 local;
varying vec4 st,cap;
float eddy(vec2 p){return texture2D(foamMap,p).r;}
void main(){
  float u=st.x,t=st.y,d=length(cameraPosition-local);
  float time=tm*.81,phase=cap.y;
  vec2 q=vec2(u+.067*sin(t*4.1+phase)+phase,t*st.w);
  float under=eddy(vec2(q.x*.57,q.y*.104-time*.088));
  vec2 uv=q*vec2(1.67,.513);
  uv.x+=.059*(under-.5);
  float curl=eddy(uv-vec2(.0,time*.554));
  float spout=eddy(uv*vec2(2.95,1.18)-vec2(0.,time*.736));
  float lane=eddy(vec2(q.x*.946,.34+phase));
  float density=.36*under+.39*curl+.25*spout;
  vec2 env=texture2D(weather,(local.xz+4610.)/9216.).rg;
  float light=clamp(1.15*env.r*env.g,.0,1.);
  vec3 sky=mix(vec3(.074,.165,.207),vec3(.29,.426,.465),light);
  vec3 white=mix(vec3(.21,.324,.418),vec3(1.02,1.087,1.096),light);
  float edge=1.-smoothstep(.56,.987,abs(u)+.36*(lane-.46)+.092*(spout-.39));
  float visible=1.;
  vec3 c;
  if(st.z<.5||st.z==2.){
    float gap=eddy(vec2(q.x*.67+phase,.172+.016*sin(tm+t*4.1)));
    float holes=smoothstep(.173,.704,lane*.37+density*.38+.119*cap.z+.24*gap);
    float split=.49+.51*smoothstep(.19,.49,gap);
    float spray=eddy(vec2(uv.x*.392+phase,uv.y*.49-tm*.141));
    holes*=split*(.74+.42*spray+.26*t);
    float slope=1.-smoothstep(.0,.16,t);
    float bubbles=smoothstep(.11,.82,.42*t+density*.736+spout*.166);
    float cut=smoothstep(.24,.42,density);
    if(st.z>1.5)visible=cap.x*.48*sqrt(t)*cut;
    else visible=.91-.31*t*t+.076*slope;
    visible*=smoothstep(.0,.65,edge)*mix(holes,.884,.43*slope);
    c=mix(sky,white,.162+.751*bubbles+.121*spout);
    c*=.732+.251*curl+.061*cap.z+.156*spray;
    c+=vec3(.134,.158,.174)*smoothstep(.72,.97,t);
  }else{
    float f=length(vec2(u*.72,t*1.31));
    float fizz=1.-smoothstep(.23,.94,f+.38*(under-.52));
    float fast=eddy(vec2(q.x*.747,q.y*.51-tm*.19));
    if(st.z>2.5){
       float ring=sin(f*42.-tm*5.4+fast*4.1)*.5+.5;
       visible=edge*((.49+.51*fast)*fizz+.14*ring*(1.-smoothstep(.52,1.12,f)));
       c=mix(vec3(.051,.285,.361),white,smoothstep(.25,.81,density+.26*fizz));
    }else{
       float froth=smoothstep(.23,.79,density+.53*fizz*cap.x);
       c=mix(vec3(.032,.219,.246),white,.096+.72*froth);
       visible=edge*.965*mix(smoothstep(.04,.23,t),1.,cap.x);
    }
  }
  visible*=1.-smoothstep(1960.,3410.,d);
  if(visible<.011)discard;
  gl_FragColor=vec4(atmosphere(c,local),visible);
}
`;function Ld(i,e){let t=new Ke({uniforms:{tm:e.tm,weather:e.weather,foamMap:{value:Vv()}},vertexShader:Hv,fragmentShader:Wv,side:lt,transparent:!0,depthWrite:!1,forceSinglePass:!0});for(let n of Bo){let s=new Je(Gv(n),t);s.name="\u98DE\u7011",s.renderOrder=5,i.add(s),Xv(i,n,t.uniforms)}}function Dd(i,e,t,n,s){for(let r of Bo){if(Math.abs(t-r.z)>n+40||Math.abs(e-r.x)>n+101)continue;let o=St(442905);for(let a=0;a<r.steps.length;a++){let[h,l,u]=r.steps[a],f=a?r.steps[a-1][2]+.9:0;for(let c=0;c<175;c++){let d=o(),g=o()<.5?1:-1,v,m,x,y=.67+o()**1.45*2.93;d<.345?(x=(.735+.729*o())*g,v=l-2.8+o()*6.1,m=u-y*(.24+.66*o())):d<.81?(x=(.881+.614*o())*g,v=h+(l-h)*o(),m=f+(u-f)*((v-h)/(l-h))**1.15):(x=(.23+1.25*o())*g,v=h-2-7*o(),m=f-y*(.51+.45*o()));let w=r.x+v*r.inward,_=xs(r,v)+x*jc(r,v),b=.92+.876*o(),S=.64+.775*o(),p=.5+.42*o(),M=o(),E=o()*.81;if(w<e||_<t||w>=e+n||_>=t+n)continue;let T=i.height(w,_);if(m-T>y*.48)continue;let A=d<.81?y*1.01:0,I=Math.min(m-.382*y,T-.13*y);s.push(w+A*r.inward,I,_,M,b*y*1.19,S*y,p*y*1.41,E*.63),d<.81&&y>1.6&&s.push(w+(A+y*.24)*r.inward,I-S*y,_,E,b*y*1.075,S*y*1.56,p*y*1.62,M*.26)}}}}function Xv(i,e,t){let n=new kn,s=new Ct(1,1);n.setAttribute("position",s.attributes.position),n.setIndex(s.index);let r=[],o=St(7331);for(let l=0;l<e.steps.length;l++){let u=e.steps[l][0],f=l?e.steps[l-1][2]+1.15:.35;for(let c=0;c<62;c++)r.push(e.x+e.inward*(u-2-o()*2),f,xs(e,u)+(o()-.5)*e.width*1.98,o())}n.setAttribute("base",new Hi(new Float32Array(r),4)),n.instanceCount=r.length/4;let a=new Ke({uniforms:t,side:lt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
     attribute vec4 base;
     varying vec4 f;
     uniform float tm;
     void main(){
       float seed=base.w;
       float stage=fract(.482*tm+seed*5.166);
       vec3 p=base.xyz;
       float t=sin(3.14159*stage);
       p.y+=stage*(1.04+5.14*seed);
       p.xz+=vec2(cos(seed*75.),sin(seed*68.))*stage*(1.1+5.6*seed);
       vec4 v=modelViewMatrix*vec4(p,1.);
       f=vec4(position.xy,seed,t*(1.-smoothstep(330.,1170.,-v.z))*smoothstep(2.,9.,-v.z));
       v.xy+=position.xy*(5.+stage*6.+4.2*seed);
       gl_Position=projectionMatrix*v;
     }`,fragmentShader:`
     uniform sampler2D foamMap;
     uniform float tm;
     varying vec4 f;
     void main(){
       float n=texture2D(foamMap,f.xy*.43+f.z*6.-vec2(.0,tm*.13)).r;
       float alpha=1.-smoothstep(.073,.489,length(f.xy)+.23*(n-.51));
       gl_FragColor=vec4(.683,.861,.974,f.w*alpha*.149*(.46+n));
     }`}),h=new Je(n,a);n.boundingSphere=new zn(new k(e.x,98,e.z),195),h.renderOrder=6,i.add(h)}function Nd(i){let e=0;for(let t of Bo){let n=Math.hypot(i.x-t.x-t.inward*22,i.z-t.z,.76*(i.y-55));e=Math.max(e,1-he(8,198,n))}return e}var qv=`
attribute vec4 site,axis;
uniform sampler2D relief;
uniform float reach,uCaster;
uniform vec4 uShadowRegion;
varying vec3 worldPoint,geomN;
varying vec3 wp;
varying vec4 strata;
void main(){
  vec3 view=mix(cameraPosition,uShadowRegion.xyz,uCaster);
  float d=length(view-site.xyz);
  float fade=1.-smoothstep(.79*reach,reach,d);
  if(fade<.001){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec3 p=position;
  float wave=site.w*6.283185;
  p.x+=.136*sin(4.9*p.z+wave)+p.y*(site.w-.5)*.51;
  p.z+=.11*sin(4.3*p.x+wave*.76);
  p.y+=p.x*.114*cos(wave)+.076*sin(wave+p.z*4.);
  #ifdef OUTCROP
    // Granite sheets: the uphill face is buried and the exposed side
    // forms a broken ledge. Keep the overhang coherent across triangles.
    float split=smoothstep(-.31,.28,p.y+.14*p.z*cos(wave));
    p.x+=.118*(split-.5)+.076*sin(4.*p.y+wave*.4);
    p.z+=.115*(split-.5)*cos(wave);
    p.y+=.106*sin(2.71*p.z+wave)-.144*p.x;
    p.xz*=.87;
  #endif
  p*=axis.xyz;
  p.y-=(1.-fade)*axis.y*1.18;
  mat2 turn=mat2(cos(axis.w),sin(axis.w),-sin(axis.w),cos(axis.w));
  p.xz=turn*p.xz;
  worldPoint=site.xyz+p;
  geomN=normal/axis.xyz;geomN.xz=turn*geomN.xz;
  #ifdef OUTCROP
    float base=texture2D(relief,(site.xz+4610.)/9216.).r;
    float ground=texture2D(relief,(worldPoint.xz+4610.)/9216.).r;
    float offset=ground-base;
    // Capping the gradient of the supporting plane prevents steep
    // ravines from folding a single slab all the way over a cliff edge.
    float core=clamp(offset*.719,-axis.y*1.38,axis.y*1.32);
    float support=1.-smoothstep(-.67,.59,position.y);
    float cap=mix(core,offset,smoothstep(.57,2.46,abs(offset)/axis.y)*.63);
    worldPoint.y+=mix(offset,cap,fade)-(support*1.22+.15)*axis.y;
    worldPoint.y-=axis.y*1.41*(1.-smoothstep(-.27,3.5,ground));
  #endif
  strata=vec4(site.w,position.y,axis.y,fade);
  wp=worldPoint;
  gl_Position=projectionMatrix*viewMatrix*vec4(worldPoint,1.);
}
`,Yv=`
${jn}
${Qn}
${Cn}
uniform sampler2D weather,basin,biome,cliff,stone,treeCover;
uniform float uCaster;
varying vec3 worldPoint,geomN;
varying vec4 strata;
void main(){
  if(uCaster>.5){gl_FragColor=vec4(1.);return;}
  vec3 p=worldPoint;
  if(cameraPosition.y<0.&&p.y<.0)discard;
  vec3 n=normalize(mix(normalize(geomN),normalize(cross(dFdx(p),dFdy(p))),.56));
  vec3 w=pow(abs(n),vec3(3.));
  w/=max(.01,w.x+w.y+w.z);
  vec3 a=p*.186+strata.x*13.2;
  vec2 map=(p.xz+4610.)/9216.;
  float grey=texture2D(cliff,a.zy).r*w.x+texture2D(cliff,a.xz).r*w.y+texture2D(cliff,a.xy).r*w.z;
  vec2 s=vec2(p.x*.77-p.z*.66,p.y+.17*p.z)*.041;
  float low=texture2D(cliff,s).g;
  vec2 gritty=texture2D(stone,s*7.12).xy-.5;
  float f=texture2D(biome,map).r;
  vec3 det=texture2D(basin,map).rgb;
  vec3 occ=texture2D(weather,map).rgb;
  float mantle=sin(p.y*3.5+p.z*.661+grey*4.19+low*9.11);
  float facet=clamp(.47+1.14*(grey-.3)+.51*(low-.326)+.064*mantle+.16*(strata.x-.5),0.,1.);
  vec3 base=mix(vec3(.195,.206,.23),vec3(.693,.663,.556),facet);
  float moss=smoothstep(.67,1.17,n.y+det.r*.24+f*.161+low*.51-.27+gritty.y*.39)*.65;
  float snow=smoothstep(760.,1100.,p.y-(1.-n.y)*411.+grey*126.);
  base=mix(base,vec3(.246,.393,.184)*(.84+grey*.66),moss*smoothstep(1.,17.,p.y)*(1.-snow));
  base=mix(base,vec3(.835,.918,1.),snow);
  base*=.61+.39*smoothstep(.031,.49,p.y);
  n=normalize(n+vec3(gritty.x,.0,gritty.y)*.51);
  float light=max(0.,dot(n,vec3(-.52,.66,-.52)))*occ.r*occ.g*sunVisibility(p);
  float penumbra=contactShadow(worldPoint,.000196);
  float ao=mix(.67,1.,smoothstep(-.3,.75,strata.y))*(.7+.51*det.g);
  float shade=texture2D(treeCover,map).r;
  vec3 sky=vec3(.26,.363,.551)*(.77+.23*n.y);
  vec3 color=base*base*ao*(sky+vec3(1.343,1.201,.934)*light*(.1+.9*penumbra));
  color*=1.-shade*.41;
  color*=mix(vec3(.541,.613,.715),vec3(1.),smoothstep(1.,83.,p.y));
  if(p.y<0.)color=mix(color,vec3(.011,.224,.22),1.-exp(p.y*.813));
  gl_FragColor=vec4(atmosphere(color,p),1.);
}
`,Uh=[[224,12,1224,2,18200],[80,12,389,1,17300],[32,14,152,1,14300],[12,16,52,1,18600]];function Zv(i,e,t,n){let[s,r]=Uh[e],o=St(Math.imul(t,1748741)^Math.imul(n,531149)^Math.imul(71372,e+1)),a=[],{height:h}=i;for(let l=0;l<r*r;l++){let u=(t+(l%r+o())/r)*s,f=(n+(Math.floor(l/r)+o())/r)*s,c=h(u,f);if(c<-1.08||c>794)continue;let d=i.slope(u,f),g=1-he(.6,4.8,c),v=.5+.26*Math.sin(u*.117+f*.158)+.24*Math.sin(f*.051-u*.037),m=he(.373,1.09,d),x=he(.119,.674,d),y=e===0,w=he(.65,1.68,d),_=y?m*(.39+.731*v):e===1?(.327*x+.34*g)*(.38+.71*v)*(1-.97*m):e===2?(.21*x+.5*g+.012)*(1-.91*m)*(.38+1.04*v):(.1+.65*g+.15*x)*(.2+1.17*v)*(1-.9*m);if(o()>_)continue;let b=y?(5.7+9.89*o())*(.58+.51*m+.215*w):e===1?(.63+2.449*o())*(.52+.53*x+.291*w):e===2?.12+.54*o()**1.6:.021+.133*o()**1.5,S=Math.atan2(h(u,f+3)-h(u,f-3),h(u+3,f)-h(u-3,f)),p=1+Math.floor(3.1*o());for(let M=0;M<p;M++){let E=b*1.46*M,T=S+1.574+(o()-.5)*1.47,A=u+E*Math.cos(T),I=f+E*Math.sin(T),P=h(A,I),C=b*(M===0?1:.311+.62*o())*(y?.39+.61*he(3,45,P):1),D=C*(y?.367+.349*o():.4+.392*o()+m*.14),F=C*(y?.61+.34*o():.537+.486*o()),z=C*(y?.871+1.11*o():.823+.673*o());!y&&e>0&&i.slope(A,I)>.95+o()*.16||Pr(A,I,C*.29)||Uo(A,I,C*.58)||a.push(A,P-D*(y?.41+.29*o():.26+.43*o()),I,o(),F,D,z,S+(o()-.5)*(y?.63:1.3))}}return e===1&&Dd(i,t*s,n*s,s,a),new Float32Array(a)}function Jv(i,e){let t=[];for(let n=0;n<i.length;n+=256){let s=i.subarray(n,n+256),r=new An,{min:o,max:a}=r;for(let h=0;h<s.length;h+=8){let l=s[h],u=s[h+1],f=s[h+2],c=1.94*Math.max(s[h+4],s[h+6])+.14,d=3.21*s[h+5]+(e===0?3.8*c:.05);o.x=Math.min(o.x,l-c),a.x=Math.max(a.x,l+c),o.y=Math.min(o.y,u-d),a.y=Math.max(a.y,u+d),o.z=Math.min(o.z,f-c),a.z=Math.max(a.z,f+c)}t.push({box:r,points:s,shown:!1})}return t}function $v(i,e,t,n,s){let[r,,o,a,h]=Uh[n],l=new oo(1,a),u=l.attributes.position;for(let b=0;b<u.count;b++){let S=u.getX(b),p=u.getY(b),M=u.getZ(b),E=n===0?5.9:4,A=1+(1/Math.pow(Math.abs(S)**E+Math.abs(p)**E+Math.abs(M)**E,1/E)-1)*(n===3?.44:n===0?.882:.698);u.setXYZ(b,S*A,p*A,M*A)}l.computeVertexNormals();let f=new kn;f.setAttribute("position",u),f.setAttribute("normal",l.attributes.normal);let c=new hi(new Float32Array(h*8),8);c.setUsage(To),f.setAttribute("site",new xn(c,4,0)),f.setAttribute("axis",new xn(c,4,4));let d={value:1},g=new Ke({defines:n===0?{OUTCROP:1}:{},uniforms:{...t,reach:d},vertexShader:qv,fragmentShader:n===0?s:Yv}),v=ps(new Je(f,g));v.name="\u5CA9\u5C42"+n,v.frustumCulled=!1,v.visible=!1,i.add(v);let m=new Map,x=-1,y=Kc(i,v,c),w=new k(2e6,2e6,2e6);function _(b,S){let p=b.position,M=Math.min(r*.46,o*.061);if(x===S&&p.distanceToSquared(w)<M**2)return;let{x:E,y:T,z:A}=w.copy(p);x=S;let I=d.value=o*[.53,.87,1.147][S],P=Math.ceil(I/r)+1,C=Math.floor(E/r),D=Math.floor(A/r),F=[];for(let O=D-P;O<=D+P;O++)for(let B=C-P;B<=C+P;B++){let q=(B+.5)*r,se=(O+.5)*r;if((q-E)**2+(se-A)**2>(I+r*.87)**2)continue;let ae=e.height(q,se),N=(q-E)**2+(se-A)**2+(ae-T)**2;if(N>(I+r*2.31)**2)continue;let G=B+":"+O,ne=m.get(G);if(!ne){let ce=Zv(e,n,B,O);ne={i:B,j:O,array:ce,rows:Jv(ce,n)},m.set(G,ne)}F.push({batch:ne,d2:N})}F.sort((O,B)=>O.d2-B.d2);let z=y.reset(),W=0;for(let{batch:O}of F){if(W+O.array.length>c.array.length)break;z.push(...O.rows),W+=O.array.length}for(let[O,B]of m)(Math.abs(B.i-C)>P+1||Math.abs(B.j-D)>P+1)&&m.delete(O)}return _}function Ud(i,e,t,n){let s=Uh.map((r,o)=>$v(i,e,t,o,n));i.userData.strata=(r,o)=>s.forEach(a=>a(r,o))}var Qc=`
float terrainSample(vec2 p) {
  return textureLod(relief,(p+4610.)/9216.,0.).r;
}
float gridDistance(vec2 p,vec2 eye){
  vec2 d=abs(p-eye);
  return max(d.x,d.y);
}
float ringWeight(float cell){
  return smoothstep(93.,119.,cell);
}
// Each fine vertex is either a coarse vertex or a midpoint on one of
// three coarse edges. Interpolate height in place, so camera motion never
// moves the actual peaks and valleys sideways.
float terrainNode(vec2 p,float spacing,vec2 eye){
  float fine=terrainSample(p);
  float r=gridDistance(p,eye)/spacing;
  if(r<=93.)return fine;
  vec2 edge=mod(round(p/spacing),2.)*vec2(spacing,-spacing);
  float outer=.5*(terrainSample(p-edge)+terrainSample(p+edge));
  return mix(fine,outer,ringWeight(r));
}
float terrainFace(vec2 p,float spacing){
  vec2 f=fract(p/spacing);
  float flip=step(1.,f.x+f.y);
  vec2 o=(floor(p/spacing)+flip)*spacing;
  vec2 e=vec2(spacing*(1.-2.*flip),0.);
  vec2 w=abs(f-flip);
  return terrainSample(o)*(1.-w.x-w.y)+terrainSample(o+e)*w.x+terrainSample(o+e.yx)*w.y;
}
float terrainAnchor(vec2 p,vec2 eye){
  float r=gridDistance(p,eye);
  if(r<=155.)return 0.;
  // The finest dynamically selected centre grid is at most four metres.
  // Shorter spacings all lie inside a single source height texel.
  float g=r<476.?4.:r<952.?8.:r<1904.?16.:r<3808.?32.:64.;
  float t=ringWeight(r/g);
  float surface=terrainFace(p,g);
  if(t>0.)surface=mix(surface,terrainFace(p,2.*g),t);
  return (surface-terrainSample(p))*smoothstep(155.,249.,r);
}
`;function Fd(){let t=new Uint8Array(1048576),n=St(82365),s=Math.PI*2,{sqrt:r,cos:o,sin:a}=Math;for(let u=0;u<512*512;u++)t[4*u+3]=74+109*n();function h(u,f,c,d,g,v,m){let x=a(d),y=o(d),w=g>0,_=w?.72+n()*.26:.18+n()*.234,b=w?.827:.7,S=Math.ceil(c+.5);for(let p=(f|0)-S;p<=(f|0)+S;p++)for(let M=(u|0)-S;M<=(u|0)+S;M++){let E=(M-u)/c,T=(p-f)/c,A=E*y+T*x,I=(T*y-E*x)/_,P=A*A+I*I;if(P>1)continue;let C=4*((M&511)+(p&511)*512);if(w){if(P>.462&&P>b+.17*o(g*Math.atan2(A,I)))continue;t[C]=255,t[C+1]=Math.min(255,v*(.887+.113*P+.049*A)),t[C+2]=P<.042?147:m}else t[C+3]=v*(1-.31*P+.092*A)}}for(let u=0;u<18823;u++)h(n()*512,n()*512,2.7+5*n(),s*n(),0,105+144*n(),0);for(let u=0;u<617;u++){let f=n()*512,c=n()*512,d=2.5+15*n(),g=4+Math.floor(21*n()),v=n()<.088;for(let m=0;m<g;m++){let x=d*r(n()),y=s*n();h(f+x*o(y),c+x*a(y),1.39+1.83*n(),y,6+(n()*5|0),186+68*n(),v||n()<.043?255:0)}}let l=new zt(t,512,512,Mn);return l.generateMipmaps=!0,l.wrapS=l.wrapT=sn,l.magFilter=ot,l.minFilter=on,l.anisotropy=4,l.needsUpdate=!0,l}function Kv(i=256){let e=new Float32Array(i*i*4),t=new Uint8Array(e.length),n=2*Math.PI,s=61,r=11735468,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s;h++){let l=1.25+.69*(o()+o()-1),u=3+Math.floor(27*o()**1.62),f=Math.round(Math.cos(l)*u),c=Math.round(Math.sin(l)*u),d=o()*n,g=(.6+o()*.62)/Math.hypot(f,c),v=Math.cos(n*f/i),m=Math.sin(n*f/i),x=f*g,y=c*g;for(let w=0;w<i;w++){let _=Math.cos(n*w*c/i+d),b=Math.sin(n*w*c/i+d);for(let S=4*w*i,p=S+i*4;S<p;S+=4){e[S]+=x*_,e[S+1]+=y*_,e[S+2]+=x*b,e[S+3]+=y*b;let M=_*v-b*m;b=_*m+b*v,_=M}}}for(let h=0;h<t.length;h++)t[h]=Math.max(0,Math.min(255,Math.round(e[h]*7.02+127.5)));let a=new zt(t,i,i,Mn);return a.wrapS=a.wrapT=sn,a.generateMipmaps=!0,a.magFilter=ot,a.minFilter=on,a.anisotropy=4,a.needsUpdate=!0,a}var el=16;function jv(){let i=Array.from({length:el},()=>new nt(0,0,0,-4)),e=1/12,t={value:0};return{line:{value:i},live:t,update(n,s,r,o=0){let a=i[0],h=r?Math.hypot(r.x,r.z):0,l=(1-he(.96,7.15,s.y))*he(.34,27,h)*(1+.37*o),u=n-a.w,f=s.x-a.x,c=s.z-a.y;if(u<0||u>.195||f*f+c*c>(3.52+u*231)**2)for(let v of i)v.set(s.x,s.z,0,n);else{let v=i[1].w;for(;n>=v+e;){v+=e;let m=Math.min(1,Math.max(0,(v-a.w)/Math.max(1e-6,u)));for(let x=el-1;x>1;x--)i[x].copy(i[x-1]);i[1].set(a.x+f*m,a.y+c*m,a.z+(l-a.z)*m,v)}}a.set(s.x,s.z,l,n);let g=0;for(let v of i)g=Math.max(g,v.z);t.value=g}}}function Qv(){let i=[0];for(let o=1;o<=112;o++)i.push(o/8);for(let o=1;o<=58;o++)i.push(14+o/8+.0034*o*o);i.push(37,42,51,65,82,121,210,490,1050,2400,5600,11400,18e3);let e=[...i.slice(1).reverse().map(o=>-o),...i],t=e.length,n=new Float32Array(t*t*3),s=new Uint32Array((t-1)*(t-1)*6);for(let o=0,a=0;o<t;o++)for(let h=0;h<t;h++){let l=h+o*t;n[3*l]=e[h],n[3*l+2]=e[o],!(h===t-1||o===t-1)&&(s[a++]=l,s[a++]=l+t,s[a++]=l+1,s[a++]=l+1,s[a++]=l+t,s[a++]=l+t+1)}let r=new ct;return r.setIndex(new Gt(s,1)),r.setAttribute("position",new Gt(n,3)),r}function Od(i,e,t){let n=e.geometry,s,r=jv();t.wakeLine=r.line,t.waterEnergy=r.live,t.movingSurface={value:0};let o=new nn,a=new k,h=new Xe,l=new pt(1,1,{depthTexture:new rn(1,1)});return l.texture.name="Lake \xB7 planar reflection",Object.assign(t,{ripples:{value:Kv()},surfaceImage:{value:l.texture},surfaceMatrix:{value:h},reflectionAmount:{value:0}}),i.userData.lake=(u,f,c,d,g)=>{let v=r.live.value>.014&&g>0&&f.position.y<103;v&&!s&&(s=Qv()),e.geometry=v?s:n,t.movingSurface.value=+v,f.getWorldDirection(a);let m=f.matrixWorld.elements,y=a.y-(Math.abs(m[1])*f.aspect+Math.abs(m[5]))*Math.tan(f.fov*Math.PI/360)/f.zoom>.003?0:1-he(g===0?280:534,g===0?810:1306,f.position.y);if(t.reflectionAmount.value=y,!y)return;l.texture.type!==c.texture.type&&(l.dispose(),l.texture.type=c.texture.type);let w=Math.min([.39,.576,.735][g],Math.sqrt([218e3,99e4,227e4][g]/(c.width*c.height)));l.setSize(Math.ceil(c.width*w),Math.ceil(c.height*w)),o.position.copy(f.position),o.position.y*=-1,a.y*=-1,o.up.set(0,1,0).applyQuaternion(f.quaternion),o.up.y*=-1,o.lookAt(a.add(o.position)),o.aspect=f.aspect,o.fov=f.fov,o.near=f.near,o.far=f.far,o.zoom=.893,o.updateProjectionMatrix(),o.updateMatrixWorld(),h.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),e.visible=!1,u.autoClear=!0,u.setRenderTarget(l),u.render(i,o),d.composite(u,o,l,!0),e.visible=!0},r.update}var zd=`
uniform vec4 wakeLine[${el}];
uniform float waterEnergy;
vec4 imprint(vec2 p){
  float nearest=1.e6;
  vec4 result=vec4(0.);
  for(int i=1;i<${el};i++){
    vec4 a=wakeLine[i-1],b=wakeLine[i];
    vec2 ab=b.xy-a.xy;
    float c=clamp(dot(p-a.xy,ab)/max(.00001,dot(ab,ab)),.0,1.);
    vec4 q=mix(a,b,c);
    vec2 side=p-q.xy;
    float d2=dot(side,side);
    if(d2<nearest){
      nearest=d2;
      result=vec4(side,max(.0,tm-q.w),q.z);
    }
  }
  return result;
}
float energy(vec4 trail){
 return trail.w*smoothstep(.0,.076,trail.z)*(1.-smoothstep(.177,1.141,trail.z));
}
float front(float gap,float age,float strength,float edge){
 return (gap-.178-age*(4.23+1.14*strength)+edge*.446)/(.84+1.61*age);
}
`,Bd=zd+`
uniform float movingSurface;
void main(){
  vec2 local=position.xz;
  // Snap to a fixed lattice in world space. The field follows the flown
  // track even when the camera circles around or the player stops.
  wp=vec3(local.x,0.,local.y);
  if(movingSurface>.5){
    wp.xz+=floor(rider.xz*8.+.5)*.125;
    vec4 trail=imprint(wp.xz);
    float strength=energy(trail);
    float gap=length(trail.xy);
    if(strength>.003&&gap<12.){
      float d=max(abs(local.x),abs(local.y));
      float amount=strength*(1.-smoothstep(14.,31.,d))*smoothstep(.013,.47,-high(wp.xz));
      float edge=textureLod(farmland,wp.xz*.214+tm*vec2(.034,-.021),.41).g-.395;
      float k=front(gap,trail.z,trail.w,edge);
      float lifted=exp(-k*k*6.91);
      float second=.37*exp(-pow(abs(k+.728)*3.27,2.));
      float trough=.42*exp(-pow(abs(k+.36)*2.67,2.));
      float furrow=.26*exp(-gap*gap*.374-trail.z*5.);
      wp.y+=amount*(.194+.087*trail.w)*(lifted+second-trough-furrow)*(.86+.28*edge);
    }
  }else{
    wp.xz+=cameraPosition.xz;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,kd=zd+`
${Cn}
uniform sampler2D surfaceImage,ripples;
uniform float reflectionAmount;
uniform mat4 surfaceMatrix;
float sq(float v){return v*v;}
vec2 slopes(vec2 st,float phase){
  vec4 f=texture2D(ripples,st)-.5;
  return f.xy*cos(phase)+f.zw*sin(phase);
}
vec3 bed(vec2 p,vec2 slope,float depth,vec3 view,float lit){
  // Refract into the lake and re-sample the depth at the bottom intersection.
  vec3 dir=refract(-view,normalize(vec3(slope.x,1.,slope.y)),.7502);
  vec3 soil=texture2D(basin,uvAt(p)).rgb;
  float span=min(35.,depth/max(.49,-dir.y));
  vec2 sampleAt=p+dir.xz*span;
  float h=mix(depth,max(.0,-high(sampleAt)),.74*smoothstep(.05,1.17,depth));
  float sediment=texture2D(farmland,sampleAt*.028+slope*.24).r;
  float line=sin(h*2.5+soil.r*6.+sediment*2.);
  float bar=(.48+1.24*soil.b)*(1.274-.56*soil.g);
  float dunes=texture2D(farmland,sampleAt*.00522+.043*soil.gb).b-.142;
  float bankDetail=smoothstep(23.,218.,distance(cameraPosition,wp));
  h=max(.02,h*(.76+.25*bar)+(.26+.06*line)*line+(sediment-.392)*1.2+
      bankDetail*(.45+.87*smoothstep(1.,6.,h))*(2.7*dunes+.17*line));
  float path=h/max(.63,-dir.y);
  vec3 trans=exp(-vec3(.41,.21,.174)*path);
  vec3 caustic=texture2D(farmland,sampleAt*.073).rgb;
  vec3 grit=texture2D(meadow,sampleAt*.315).rgb;
  float sand=clamp(.22*grit.g+.44*caustic.r+.44*soil.b+.09*line+.087,0.,1.);
  vec3 stone=mix(vec3(.174,.172,.127),vec3(.566,.552,.404),sand);
  float light=clamp(1.-abs(dot(slope,vec2(5.,-11.))),.0,1.);
  stone*=.916+light*light*.098;
  float shore=smoothstep(.0,.61,depth+.31*(sediment-.349));
  stone*=mix(vec3(.38,.45,.426)+vec3(.296,.241,.246)*smoothstep(47.,434.,length(cameraPosition-wp)),vec3(1.),shore);
  stone*=.68+.41*smoothstep(.1,.68,soil.g+.23*sediment);
  float refraction=1.-smoothstep(.01,.061,abs(slopes(sampleAt*.262+.031*tm,tm*.926).x+.051*line));
  stone+=vec3(.039,.068,.056)*refraction*refraction*(1.-smoothstep(0.,4.,h))*smoothstep(.0,.227,depth)*lit;
  vec3 deep=vec3(.004,.09,.192);
  vec3 mid=mix(vec3(.023,.276,.297),deep,smoothstep(.57,11.3+soil.b*2.1,h));
  vec3 body=mix(mid,stone,trans);
  body=mix(body,vec3(.004,.062,.157),smoothstep(8.,44.,h)*.76);
  float runoff=(.5-soil.b)*.09+.055*(soil.g-.45);
  return body*(.447+.634*lit*lit+runoff+.22*dunes*bankDetail);
}
vec3 reflected(vec3 v,vec3 n,float d,float depth,float lit){
  vec3 r=reflect(-v,n);
  vec3 unperturbed=vec3(-v.x,v.y,-v.z);
  vec3 sky=mix(vec3(.296,.505,.688),vec3(.035,.202,.443),smoothstep(.0,.84,r.y));
  if(reflectionAmount>.0){
    float scale=mix(.43,.98,smoothstep(0.,.16,v.y))*(1.-.36*smoothstep(41.,940.,d));
    vec4 clip=surfaceMatrix*vec4(wp+(r-unperturbed)*(d*scale),1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
    vec3 im=textureLod(surfaceImage,uv,0.).rgb;
    sky=mix(sky,min(im,vec3(1.27)),reflectionAmount*smoothstep(.002,.029,edge));
  }
  float h=max(0.,dot(r,normalize(sun)));
  sky+=vec3(1.,.948,.844)*lit*(.28*pow(h,145.)+2.1*pow(h,3661.));
  return sky;
}
void main(){
  vec2 p=wp.xz;
  vec3 ray=wp-cameraPosition;
  float d=length(ray),depth=max(.0,-waterline(p,high(p)));
  vec3 v=-ray/d;
  float lit=texture2D(weather,uvAt(p)).r*sqrt(sunVisibility(wp));
  vec2 off=p-rider.xz;
  vec4 track=vec4(0.);
  if(waterEnergy>.001&&dot(off,off)<76000.)track=imprint(p);
  float age=track.z,gap=length(track.xy);
  float strength=energy(track);
  vec2 ortho=track.xy/max(.086,gap);
  float curtain=texture2D(farmland,p*.214+tm*vec2(.034,-.021)).g-.395;
  float crest=front(gap,age,track.w,curtain);
  float waves=exp(-sq(crest*3.93))+.47*exp(-sq((crest+.731)*4.78));
  float push=strength*waves;
  mat2 rot=mat2(.766,.643,-.643,.766);
  vec2 s=slopes(p*.079+tm*vec2(-.009,-.038),tm*1.43)*.039;
  s+=rot*slopes(rot*p*.291-tm*vec2(.069,.087),tm*2.31)*.021;
  s+=slopes(p*.845+tm*vec2(-.079,-.171),tm*3.61)*.017;
  // Gravity waves stretch into long, clean reflections, while the shorter
  // capillary band disappears below the projected footprint of the pixel.
  vec2 uv=p*vec2(.178,.697);
  uv.y+=.072*sin(p.x*1.27+tm*.62)+.067*cos(p.y*1.14+p.x*.94);
  float f=p.y+.47*sin(.73*p.x+.31*p.y)+.073*cos(p.x*1.87+tm);
  float phase=f*10.17+tm*5.33;
  float freq=1.-smoothstep(1.5,4.3,fwidth(phase));
  float breeze=.78+.19*sin(f*.17+p.x*.071-tm*.63);
  vec2 transverse=slopes(uv+tm*vec2(-.019,-.228),tm*.71);
  s+=vec2(.061,.11)*transverse*breeze;
  s+=vec2(.07,1.)*(.016*sin(phase)+.0079*sin(f*17.93+p.x*.71+tm*3.96))*freq*breeze;
  s+=vec2(.38,.93)*(.0076*cos(dot(p,vec2(1.47,5.02))+tm*4.13)+.0048*sin(f*3.38+tm*3.75));
  s+=vec2(.872,.488)*sin(dot(vec2(.94,.522),p)-tm*3.08)*.0057;
  s+=vec2(.341,.94)*sin(dot(vec2(.66,1.846),p)-tm*4.4)*.00439;
  s+=vec2(-.881,.469)*sin(dot(vec2(-2.32,1.267),p)-tm*5.14)*.00362;
  s*=.72+.23*smoothstep(.0,4.,depth)+.12*sin(dot(p,vec2(.109,.057))-tm*.81);
  s*=1.-.784*smoothstep(22.,439.,d);
  float windLine=sin(dot(p,vec2(.474,.176))+sin(p.y*.614)+tm*.71);
  s+=vec2(.00195*windLine,.0026*sin(windLine*1.6+p.y*.09+tm*.9))*(1.-smoothstep(74.,1352.,d));
  // Resolve bands of wind across the lake from the sky, after the
  // centimetre-scale ripples have faded below a pixel. Reuse the same
  // directional spectrum, filtered according to distance.
  float airborne=smoothstep(96.,470.,d)*smoothstep(.033,.31,v.y);
  vec2 windward=rot*p;
  vec2 stretch=slopes(windward*vec2(.00121,.00364)+tm*vec2(.000071,-.000241),tm*.215);
  vec2 crosswind=slopes(p*vec2(.00219,.0103)+stretch.xy*.018+vec2(.00062,-.00118)*tm,tm*.527);
  s+=airborne*(rot*stretch*.0134+crosswind*.0087);
  s*=.53+.56*smoothstep(.0,1.65,depth);
  s+=ortho*strength*(waves*.206*sin(crest*12.4)+.051*exp(-abs(crest)*.617)*cos(crest*11.71));
  s+=transverse*push*.182;
  s+=off/(length(off)+.1)*exp(-length(off)*.62)*sin(length(off)*6.5-tm*3.6)*.081*(1.-smoothstep(.91,4.8,rider.y));
  vec3 n=normalize(vec3(s.x,1.,s.y));
  float cosine=clamp(dot(n,v),.0,1.);
  float fresnel=.024+.875*pow(1.-cosine,4.81)+airborne*.024;
  vec3 water=bed(p,s,depth,v,lit);
  water*=.994+dot(s,vec2(.76,1.04));
  vec3 sky=reflected(v,n,d,depth,lit);
  vec3 color=mix(water,sky,fresnel);
  float gust=clamp(.527+stretch.y*1.9+.41*crosswind.y,.0,1.);
  color*=1.+airborne*(gust-.5)*.091;
  float glitter=pow(max(0.,dot(reflect(-v,n),normalize(sun))),6400.);
  color+=vec3(1.94,1.751,1.59)*glitter*lit;
  float shallow=exp(-depth*1.5);
  float shade=texture2D(treeCover,uvAt(p)).r;
  vec2 stepUV=vec2(16.,0.);
  float bank=max(max(high(p+stepUV),high(p-stepUV)),max(high(p+stepUV.yx),high(p-stepUV.yx)));
  float scar=smoothstep(2.,19.,bank);
  float enclosed=1.-smoothstep(-811.,-281.,p.y);
  float basinLight=texture2D(weather,uvAt(p)).g;
  color*=mix(vec3(.59,.694,.772),vec3(1.),basinLight);
  color*=mix(vec3(1.),vec3(.53,.581,.735),max(scar,.58*enclosed)*(.49+.48*exp(-depth*.128)));
  color*=1.-shade*.53*shallow;
  float foam=texture2D(farmland,vec2(p.x-p.y,p.x+p.y)*.21+tm*.016).r;
  float rim=abs(depth-.049-.032*sin(dot(p,vec2(.868,.614))+tm*1.61)-s.x-.054*(foam-.395));
  color+=vec3(.069,.103,.11)*exp(-rim*42.)*(.65+.33*windLine)*(1.-smoothstep(27.,214.,d));
  color+=vec3(.151,.163,.172)*exp(-rim*74.)*smoothstep(.307,.62,foam)*(1.-smoothstep(12.,47.,d));
  float froth=smoothstep(.041,.187,abs(s.x+s.y)+.15*curtain+.076*(foam-.33));
  color+=vec3(.432,.699,.827)*push*(.156+.8*froth)*(.84+curtain+.63*foam);
  color+=vec3(.027,.155,.33)*track.w*exp(-2.8*gap*gap-11.1*age);
  float nearShade=contactShadow(wp,.000157);
  color*=mix(vec3(.486,.614,.728),vec3(1.),nearShade+.46*(1.-nearShade)*fresnel)*shadow();
  // The reflected image already contains aerial perspective.
  gl_FragColor=vec4(mix(air(color,-v,d),color,.81*fresnel*reflectionAmount),1.);
}
`;var ey=["oak","fir","peach","pine","poplar"],ti=3,ji=ey.length*ti,vs=4,Lr=3,Oh=1.4,{sin:Li,cos:Ki,PI:Vo,sqrt:qM,pow:Vd,max:ty,min:Fh}=Math,Nn=(...i)=>new k(...i),ny=Nn(0,1,0),Dn=(i,e,t,n)=>i.clone().add(Nn(Ki(e)*t,n,Li(e)*t));function iy(i){let e=Math.floor(i/ti),t=i%ti,n=St(8353+i*149),s=e===1,r=e===2,o=e===3,a=e===4,h=[],l=[],u=(n()-.5)*(s?.052:o?.37:a?.131:.21),f=n()*2*Vo,c=(_,b,S,p,M)=>h.push({a:_,b,s:S,e:p,order:M}),d=(_,b,S,p,M,E)=>l.push({o:_,w:b,h:S,az:p,tilt:M,density:E,f:n()}),g=s?.014:o?.024:a?.016:r?.028:.026;for(let _=0;_<7;_++){let b=_*.898+n()*.4,S=Dn(Nn(),b,g*(1.74+n()),.011);c(Nn(0,.072,0),S,g*.64,g*.31,1),c(S,Dn(S,b+.13,g*(2.32+n()),-.025),g*.31,.001,2)}if(s){let _=Nn(0,-.16,0),b=10+t,S=.152+.047*t;for(let p=0;p<=b;p++){let M=p/b,E=S+M*(.961-S)+.009*Li(p*3.72),T=f+p*2.14,A=Dn(Nn(),f,E*E*u,E),I=g*(1-.94*M);c(_,A,I*(p?1.1:1.6),I,0),_=A;let P=5+p%3;for(let C=0;C<P;C++){let D=T+(C+.32*n())*Vo*2/P,F=(.015+(.197+.034*t)*Vd(1-M,.747))*(.61+.514*n())*(.93+.199*Ki(2.27*p+t)),z=(.172+.353*n())*F,W=Dn(A,D,F*.54,-z*.78),O=Dn(W,D+.13*n(),F*.594,-z*.09+.022);if(c(A,W,I*.41,.0018,1),c(W,O,.002,4e-4,2),d(W,.067+F*.838,.044+F*.173,D,-.33,.84),d(O,.042+F*.566,.028+F*.147,D,.267,1.11),p<b*.81)for(let B of[-1,1]){let q=D+B*(.63+.32*n()),se=Dn(W,q,F*.326,-z*.44);d(se,F*.67,.029+F*.29,q,-.57,1.01)}}}return d(Nn(_.x,.977,_.z),.125,.067,0,1.42,1.16),{wood:h,crown:l}}let v=a?16:o?10:12,m=a?.154:o?.247+t*.064:r?.148:.147+t*.064,x=Nn(0,-.16,0),y=Dn(Nn(),f,-u*.128,m*.57);c(x,y,1.64*g,g,0),x=y;let w=2*Vo*n();for(let _=0;_<=v;_++){let b=_/v,S=m+((o||a?.938:.873)-m)*b,p=w+.89*b,M=Li(2.5*b+1.3)*(o?.089:.024)+b*u,E=Dn(Nn(),p,M,S);E.x+=(n()-.5)*(o?.085:a?.012:.029),E.z+=(n()-.5)*(o?.071:.028);let T=g*(1-.91*b);c(x,E,T*(_===0?1.08:1.16),T,0),x=E;let A=a?3:o?1+(n()>.48):_%3===0?2:1;for(let I=0;I<A;I++){let P=2.39996*_+I*2.93+n()*.61,C=.99-S,D=o?.329:r?.362:a?.104:.332,F=Vd(Li((.19+.805*b)*Vo),.59);D*=sy(t)*(.646+.517*n())*(.198+.802*F),!a&&!o&&(D*=1.096+.192*Ki(6.2*b+.6*t)),o&&(D*=.964+.18*Li(3*P));let z=(.143+.311*n())*C+.028;a&&(z=Fh(.247,C*.8)),o&&(z=-.033+n()*.113),r&&(z*=.75);let W=Dn(E,P,D*.334,z*.49),O=Dn(W,P+(n()-.5)*.73,D*.347,z*.23+(n()-.51)*.066),B=Dn(O,P+(n()-.5)*.49,D*.31,z*.27),q=Fh(T*.79,g*.59);c(E,W,q,q*.74,1),c(W,O,q*.74,q*.418,1),c(O,B,q*.418,q*.153,2);let se=a?3:o?6:5+_%3;for(let ae=0;ae<se;ae++){let N=ae%2?1:-1,G=P+N*(.53+.926*n()),ne=ae===0?B:ae<3?O:W,ce=D*(.127+.28*n()),ee=Dn(ne,G,ce,o?-.006+.056*n():ty(.014,(.981-ne.y)*(.071+.245*n())));a&&(ee.y=Fh(ee.y,1.01)),c(ne,ee,q*.38,q*.097,2);let ve=(.092+n()*.094)*(o?1.07:a?.811:r?1.16:1.23)*(.77+F*.23),ze=o?.757:a?1.28:r?.93:1.01;d(ee,ve,ve*ze,G,a?.98:o?.102:r?-.068:.37,.98);for(let Se=0;Se<2;Se++){let we=Se?1:-1,Pe=G+we*(.81+.56*n()),Re=Dn(ee,Pe,ve*(.203+.31*n()),ve*(o?.123:r?-.268:-.054+.338*n()));c(ee,Re,q*.131,19e-5,3),d(Re,ve*.74,ve*ze*.71,Pe,o?.08:r?-.51:.22,1.07)}}(r||!a&&!o)&&d(Dn(W,P+.67,.078,.071),.197,.181,P,.428,.75)}}return{wood:h,crown:l}}function sy(i){return[.96,1.097,.871][i]}function ry(i){let t=new Float32Array(4913),n=(r,o,a)=>r+17*(o+a*17),s=(r,o,a)=>n(Math.round(8+r*10),Math.round(1+o*11),Math.round(8+a*10));for(let{o:r,w:o,h:a}of i)t[s(r.x,r.y,r.z)]+=o*a*2.7;for(let r=15;r>=0;r--)for(let o=1;o<16;o++)for(let a=1;a<16;a++){let h=n(a,r+1,o);t[h-17]+=.32*t[h]+.141*(t[h-289]+t[h+289]+t[h+1]+t[h-1])}return r=>.54+.46*Math.exp(-1.37*(t[s(r.x,r.y,r.z)+17]||0))}function Gd(i,e=!1){let{wood:t,crown:n}=iy(i),s=St(88191+i*501),r=ry(n),o=Math.floor(i/ti),a=o===3,h=o===1,l=[],u=[],f=[],c=[],d=[];function g(x,y,w,_,b,S,p,M){l.push(x.x,x.y,x.z),u.push(y.x,y.y,y.z),f.push(b,S,p,M),c.push(w,_)}for(let{a:x,b:y,s:w,e:_,order:b}of t){if(e&&(b>1||w<.0019))continue;let S=y.clone().sub(x).normalize(),p=S.clone().cross(Nn(.43,.1,.83)).normalize(),M=p.clone().cross(S).normalize(),E=e?b?3:5:b===0?10:b===1?6:4,T=r(x);for(let A=0;A<=E;A++){let I=l.length/3,P=A/E,C=P*2*Vo,D=p.clone().multiplyScalar(Ki(C)).addScaledVector(M,Li(C)),F=.98+.07*Li(C*3)+.036*Ki(C*5+x.y*2);g(x.clone().addScaledVector(D,F*w),D,P,x.y,-1,T,0,0),g(y.clone().addScaledVector(D,F*_),D,P,y.y,-1,T,0,0),A<E&&d.push(I,I+1,I+2,I+2,I+1,I+3)}}let v=0;for(let{o:x,w:y,h:w,az:_,tilt:b,density:S,f:p}of n){let M=v++%3;if(e&&M===2)continue;let E=r(x),A=(h?2:a?4:o===2?6:0)+(p<.5?0:1),I=Nn(x.x*1.49,(x.y-(a?.62:.71))*1.13+.095,x.z*1.49).normalize(),P=e?2:M===0?4:3,C=.84+.31*p,D=s()*6.283;for(let F=0;F<P;F++){let z=_+(F===0?0:F===1?1.5:F===2?3.32:4.78)+(s()-.5)*.46,W=F===1?(h?.862:a?.54:1.35)+.23*s():F===2?-.44:b+(s()-.5)*.25,O=(e?1.29:1.016)*(.934+.201*s()),B=Nn(Ki(z)*Ki(W),Li(W),Li(z)*Ki(W)),q=Nn(-Li(z),0,Ki(z)).applyAxisAngle(B,.78*(s()-.5)),se=B.clone().cross(q).normalize();se.y<0&&se.negate();let ae=l.length/3;for(let[N,G]of[[0,0],[1,0],[1,1],[0,1]]){let ne=(G-.49)*O,ce=(N-.5)*O,ee=x.clone().addScaledVector(B,ne*(h?y:w)).addScaledVector(q,ce*(h?w*1.32:y)),ve=I.clone().multiplyScalar(.69).addScaledVector(se,.49).addScaledVector(q,.79*ce).addScaledVector(B,.89*ne).addScaledVector(ny,.12).normalize();g(ee,ve,N,G,A,E*C*S,p,D)}d.push(ae,ae+1,ae+2,ae+2,ae+3,ae)}}let m=new ct;for(let[x,y,w]of[["position",l,3],["normal",u,3],["uv",c,2],["detail",f,4]])m.setAttribute(x,new Ye(y,w));return m.setIndex(d),m}var zh=new WeakMap;function Go(i){if(zh.has(i))return zh.get(i);let e=i.heights,t=new Uint8Array(2304*2304),n=new zt(t,2304,2304,bn);n.wrapS=n.wrapT=Vi,n.minFilter=n.magFilter=ot,n.needsUpdate=!0;let s=new Set,r=!1;function o(l,u,f){let c=l+":"+u;if(!s.has(c)){s.add(c);for(let d=0;d<f.length;d+=8){let g=f[d+6]>=ji,v=f[d+6]/ti|0,m=f[d+3]*.25,x=f[d]*.25+2304*.5,y=f[d+2]*.25+2304*.5,w=f[d+1],_=1/m,b=v===1,S=v===4,p=g?.5:b?.263:S?.235:v===3?.339:.434,M=g?.164:b?.495:S?.649:v===3?.72:.76,E=g?.485:b?.592:S?.544:v===3?.491:.612,T=.092*_+.031,A=1/(p+T),I=1/(E+T),P=(g?116:161+91*f[d+5])*Math.min(1,m*.72),C=Math.ceil(m*.49),D=Math.ceil(m*(g?.74:1.28)),F=Math.max(0,Math.floor(x)-C),z=Math.min(2303,Math.ceil(x)+D),W=Math.max(0,Math.floor(y)-C),O=Math.min(2303,Math.ceil(y)+D);for(let B=W;B<=O;B++){let q=(B-y)*_,se=2304*B;for(let ae=F;ae<=z;ae++){let N=(ae-x)*_,G=.707107*(N-q)*A;if(Math.abs(G)>1.17)continue;let ne=(e[se+ae]-w)*.25*_,ce=(.707107*(N+q)+1.11423*ne-M)*I,ee=1-(b?.31:S?.11:.044)*Math.min(.94,Math.max(-1,ce)),ve=1-ce*ce-G*G/(ee*ee),ze=1-(N*N+q*q)*6.4,Se=Math.max(ve,ze*.537);if(Se<=0)continue;let we=P*Se*(2-Se);t[se+ae]<we&&(t[se+ae]=we)}}}f.length&&(r=!0)}}function a(){r&&(n.needsUpdate=!0,r=!1)}let h={texture:n,paint:o,upload:a,rider:new k(0,-100,0)};return zh.set(i,h),h}var tl=`
uniform sampler2D petalMap,relief,treeCover,biome,basin,weather,cliff,stone,farmland,meadow,grass,pebble;
uniform vec3 rider;
uniform float tm,power,uTreeRange;
varying vec3 wp;
const vec3 sun=vec3(-.52,.66,-.52);
vec2 uvAt(vec2 x){return (x+4610.)/9216.;}
float high(vec2 p){return texture2D(relief,uvAt(p)).r;}
float waterline(vec2 p,float h){
  // Sculpt the last few centimetres with the same profile on both sides of
  // the contact line. Fade out before the fine clipmap runs out of samples.
  float reach=length(vec3(p-cameraPosition.xz,cameraPosition.y));
  float influence=(1.-smoothstep(.11,.59,abs(h)))*(1.-smoothstep(18.,76.,reach));
  if(influence<.001)return h;
  float sand=textureLod(farmland,p*.077,1.).g-.41;
  float wave=.034*sin(dot(p,vec2(1.484,1.38)))+.028*cos(dot(p,vec2(.64,-2.31)));
  float drift=.015*sin(dot(p,vec2(-5.77,5.31)))+.012*cos(dot(p,vec2(3.25,.101)));
  return h+(sand*.213+wave+drift)*influence;
}
${jn}
${Qn}
vec3 air(vec3 c,vec3 rd,float d){
  vec4 fog=airPath(rd,d,wp.y);
  return mix(c,fog.rgb,fog.a);
}
float shadow(){
  vec3 q=wp-rider;
  vec2 u=(q.xz+q.y*.79)*vec2(1.5,1.);
  return 1.-.55*exp(-dot(u,u)/(1.+abs(q.y)*.24)-abs(q.y)*.23);
}
`,oy=tl+`
${Qc}
uniform float baseScale;
void main(){
  float zoom=position.y<.4?baseScale:1.;
  float grid=position.y*zoom;
  vec2 c=cameraPosition.xz,cell=position.xz*zoom;
  vec2 v=floor((c+cell)/grid+.5)*grid;
  float k=max(abs(cell.x),abs(cell.y))/grid;
  // Maintain a stationary tessellation until the last strip. The strip
  // already lies on the coarse surface, so only its seam needs stitching.
  vec2 p=v;
  float y;
  if(k>120.){
    vec2 seam=floor((c+cell)/(2.*grid)+.5)*(2.*grid);
    p=mix(v,seam,smoothstep(120.,127.,k));
    y=terrainFace(p,2.*grid);
  }else y=terrainNode(p,grid,c);
  wp=vec3(p.x,waterline(p,y),p.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,Hd=tl+Cn+cd+`
#ifdef OUTCROP
 uniform float uCaster;
#endif
void main(){
  #ifdef OUTCROP
    if(uCaster>.5){gl_FragColor=vec4(1.);return;}
  #endif
  if(cameraPosition.y<0. && wp.y<.0)discard;
  vec3 ray=wp-cameraPosition;
  float dist=length(ray);
  vec2 p=wp.xz,uv=uvAt(p); float h=wp.y;
  vec3 mask=texture2D(biome,uv).rgb, occ=texture2D(weather,uv).rgb;
  vec3 land=texture2D(basin,uv).rgb;
  float k=2.87+smoothstep(800.,4900.,dist)*3.61;
  vec2 s=vec2(k,0.);
  vec3 n=normalize(vec3(high(p-s)-high(p+s),k*2.,high(p-s.yx)-high(p+s.yx)));
  #ifdef OUTCROP
    vec3 facetN=normalize(cross(dFdx(wp),dFdy(wp)));
    n=normalize(mix(n,facetN,.496-.269*smoothstep(-.6,-.17,-dot(n,facetN))));
  #endif
  vec2 puv=p*.021+vec2(.38,-.053)*h*.018;
  vec3 rough=texture2D(farmland,puv).rgb;
  float turf=texture2D(farmland,p*.0058+vec2(.62,.47)).g;
  float fine=texture2D(meadow,p*.181).g;
  float fadeDetail=1.-smoothstep(680.,3250.,dist);
  float l=((rough.g-.42)*.96+(fine-.526)*.54)*fadeDetail;
  float riparian=1.-smoothstep(3.,35.,h);
  float wet=land.r,convex=land.g,silt=land.b;
  float channel=smoothstep(.44,.89,wet);
  float drainage=smoothstep(.235,.71,wet);
  float m=clamp(occ.b*1.04-.016+(turf-.39)*.54+l*.158+.32*(convex-.5),0.,1.);
  // Wide tracts of green on the open plateau, cool grass in the folds and
  // reeds at the water's edge. The fine relief follows the drainage map.
  vec3 c=mix(vec3(.265,.463,.232),vec3(.669,.741,.277),m);
  c=mix(c,vec3(.246,.473,.272),drainage*.45);
  c=mix(c,vec3(.353,.569,.234)+vec3(.21,.145,.025)*silt,riparian*.44);
  c*=.982+l*.49+(turf-.38)*.18;
  // The meadow breaks up into long leeward grass beds, stony washes
  // and dry climbs. Follow the folds of the valley, not the texture axes.
  vec2 lee=mat2(.877,-.481,.481,.877)*p;
  vec2 bend=vec2(h*.31+convex*7.2,wet*7.1+h*.53-silt*11.5);
  vec3 thatch=texture2D(farmland,(lee+bend)*vec2(.00315,.0093)).rgb;
  vec3 scree=texture2D(farmland,p*.00218+bend*.00233).rgb;
  float striation=thatch.g-.383+.45*(rough.g-.39);
  float dry=smoothstep(.005,.081,thatch.r-thatch.g+.033*convex-.022*wet);
  float bars=smoothstep(.016,.148,scree.b-.25+.23*(convex-.42)+.13*dry);
  float ravine=smoothstep(.46,.87,wet+.071*(dry-.5));
  float shortGrass=clamp((.17+.59*bars)*(.24+.88*dry)+.16*convex-.11*ravine,0.,.85);
  vec3 straw=mix(vec3(.553,.563,.241),vec3(.867,.781,.413),clamp(m+striation,0.,1.));
  vec3 stubble=mix(c,straw,.57*shortGrass);
  float gully=smoothstep(.65,.99,wet+.53*striation);
  vec3 moss=mix(vec3(.285,.435,.177),vec3(.67,.618,.473),.16+.47*dry+.17*convex);
  stubble=mix(stubble,moss,.53*gully);
  stubble*=.99+.69*striation+.41*(scree.g-.393);
  c=mix(c,stubble,.24+.68*smoothstep(41.,227.,dist));
  float trees=mask.r;
  c=mix(c,mix(vec3(.17,.308,.151),vec3(.282,.433,.183),m)*(.91+occ.b*.19+l*.31),trees);
  c*=1.-.184*channel+.14*(convex-.5);
  // The view from the sky integrates many thousands of individual
  // flowers. Root both the colour runs and petal cover in ground space.
  vec2 bedUV=mat2(.6,-.8,.8,.6)*(p+vec2(h*.514,h*.357));
  vec2 swale=vec2(h*.064+silt*1.47,wet*1.83+convex*.95);
  vec3 field=texture2D(farmland,p*.0081+.032*swale+vec2(.173,.62)).rgb;
  float drifts=texture2D(farmland,bedUV*vec2(.0131,.042)+field.rg*.15).g;
  float fold=1.4*(field.g-.387)+.71*(drifts-.39)+.17*(silt-.35)-.33*(wet-.37);
  vec2 sweep=mat2(.894,-.448,.448,.894)*p;
  vec2 swell=vec2(h*.61+wet*13.02,h*.347+convex*3.9);
  vec3 patches=texture2D(farmland,(sweep+swell+21.*field.rg)*vec2(.00419,.0147)).rgb;
  float lobe=(patches.b-.14)*.89+(field.b-.141)*.91+(drifts-.38)*.81;
  float ridge=wet+.394*(patches.r-.415)-.64*(convex-.46);
  float greenLine=smoothstep(.187,.44,lobe+.35*(ridge-.37));
  float hue=mask.b+.234*fold+.26*(rough.r-.428)+.377*lobe+.117*(silt-.4);
  // Grass grows up the drainage lines while drier terraces expose warm
  // mineral deposits. Keep both scales visible below a high camera.
  float travel=smoothstep(15.,197.,dist);
  float strip=smoothstep(.108,.36,.81*(field.b-.132)+.53*(patches.b-.158)-.44*striation+.136*(.5-wet));
  float sunlit=clamp(.4+1.71*striation+2.16*(drifts-.39)+.364*convex,0.,1.);
  vec3 earth=mix(vec3(.378,.401,.204),vec3(.813,.699,.413),sunlit);
  float bare=clamp(.74*strip+.39*smoothstep(.165,.44,lobe),.0,1.);
  c=mix(c,earth,travel*(1.-.923*trees)*bare*(1.-.83*mask.g));
  c*=1.+travel*(.59*(patches.g-.382)+.91*(drifts-.38)+.65*(field.g-.38));
  c=mix(c,vec3(.219,.436,.262),travel*smoothstep(.6,.914,ridge)*.25);
  vec3 flowers=mix(vec3(.639,.404,.968),vec3(1.11,.312,.522),smoothstep(.204,.354,hue));
  flowers=mix(flowers,vec3(1.081,.916,.865),smoothstep(.506,.682,hue));
  flowers=mix(flowers,vec3(1.055,.736,.198),smoothstep(.70,.844,hue));
  vec4 heads=texture2D(petalMap,(p+.71*swale)/12.);
  vec4 beds=texture2D(petalMap,bedUV*.111+swale*.053);
  float petalGroup=smoothstep(-.184,.123,fold+.39*(thatch.g-.36)-.242*lobe);
  float above=smoothstep(.11,.67,-ray.y/dist);
  float meadowMix=smoothstep(11.,mix(81.,32.,above),dist);
  float lift=smoothstep(42.,235.,dist);
  float occupancy=mix(heads.r,max(heads.r,beds.r),.51+.22*petalGroup);
  float bloom=mix(.171,min(.971,.172+.76*occupancy+.185*petalGroup),meadowMix);
  float coverage=bloom*(.32+.67*petalGroup)*mask.g*(1.-.217*smoothstep(390.,1978.,dist));
  coverage*=1.-meadowMix*(.698*greenLine+.18*strip);
  vec3 flecks=mix(flowers,vec3(1.,.935,.796),.69*heads.b);
  flecks*=.884+.29*(heads.g-.281)+.37*(drifts-.373)+.21*striation;
  c*=1.+mask.g*meadowMix*(heads.a+beds.a-1.01)*(.44-.16*lift);
  c=mix(c,flecks,coverage);
  vec2 st=vec2(p.x+p.y*.39,p.y-h*.81)*.035;
  vec3 axis=pow(abs(n),vec3(4.));
  axis/=max(.001,axis.x+axis.y+axis.z);
  vec2 wall=vec2(p.x+p.y*.29,h*.74+p.y*.033);
  vec3 fracture=texture2D(cliff,wall*.0078).rgb;
  vec3 rc=texture2D(cliff,p*.031).rgb*axis.y
      +texture2D(cliff,wp.zy*vec2(.027,.018)).rgb*axis.x
      +texture2D(cliff,wp.xy*vec2(.027,.018)).rgb*axis.z;
  rc=rc*.83+fracture*.42-.078;
  float grain=texture2D(cliff,st*5.1).r*1.78-.5;
  float layer=h*.113+dot(p,vec2(.036,-.038))+fracture.g*13.8+rc.r*4.1;
  float band=sin(layer)+.66*sin(layer*2.41+fracture.g*4.7)+.29*sin(layer*6.51+grain*2.1);
  float fissure=abs(sin(wall.x*.337+h*.067+6.*rc.r+2.*fracture.g));
  float fractureShade=mix(.777,1.,smoothstep(.0,.37,fissure));
  float edge=1.-n.y+(occ.b-.5)*.112+(rc.r-.283)*.19+max(h-473.,0.)*.00059;
  float split=mix(.16,.7,smoothstep(.17,.44,edge));
  float face=smoothstep(.116,.324,edge+split*(.044*band+.177*(convex-.5)));
  float growth=trees*clamp(.5+1.13*(.368-rc.r)+wet*.259,0.,1.);
  float seep=smoothstep(.43,.806,.56*wet+.44*(1.-convex)+.38*(scree.g-.39)+.62*(.4-rc.g));
  float bank=smoothstep(2.,47.,h)*(1.-smoothstep(530.,870.,h));
  float rootMoss=texture2D(treeCover,uv).r;
  // Damp seams and tree roots stain pocketed ledges below the treeline.
  float mat=clamp(.32*trees+.22*seep+.47*rootMoss+.182*(1.-convex)+.29*(rough.g-.4),0.,1.);
  float shelf=smoothstep(.159,.805,n.y+.38*mat+.3*(.44-rc.r)+.211*(turf-.39));
  float garden=bank*smoothstep(.09,.59,mat)*shelf;
  face*=1.-.57*growth*(1.-smoothstep(.12,.44,edge));
  float bedding=clamp(.45+(rc.r-.31)*1.34+(grain-.23)*.348+(convex-.45)*.31+band*.012,0.,1.);
  vec3 rock=mix(vec3(.213,.239,.278),vec3(.65,.618,.553),bedding);
  rock*=.951+.036*band+.121*fracture.r;
  rock*=mix(1.,fractureShade,(1.-smoothstep(221.,893.,dist))*face);
  rock*=mix(vec3(.633,.692,.739),vec3(1.),smoothstep(2.,86.,h+18.*(fracture.r-.41)));
  rock=mix(rock,vec3(.212,.313,.172)*(.74+rc.g),.49*growth*(1.-smoothstep(372.,799.,h)));
  vec3 lichens=mix(vec3(.155,.244,.145),vec3(.469,.551,.243),smoothstep(.18,.612,rc.r+field.g-.392));
  lichens*=.91+.62*(rough.g-.39)+.344*convex;
  rock=mix(rock,lichens,.793*garden);
  rock*=1.-.184*seep*bank*(1.-shelf)+.153*bank*striation;
  #ifdef OUTCROP
    float ledge=smoothstep(.76,.97,n.y)*smoothstep(.29,.56,rc.g+wet*.13)*smoothstep(7.,39.,h);
    rock=mix(rock,c*.722,ledge*.813);
    face=1.;
  #endif
  float talus=smoothstep(.12,.65,channel)*(1.-smoothstep(.02,.51,convex))*smoothstep(95.,340.,h);
  float exposed=smoothstep(.68,1.14,bars*.62+.54*dry-.31*wet+.34*convex+.13*band+.64*(scree.b-.25));
  float crag=exposed*smoothstep(.004,.046,1.-n.y)*smoothstep(5.,46.,h)*(1.-trees*.815)*(1.-mask.g);
  c=mix(c,rock,max(face,max(.45*crag,.71*talus)));
  float beach=(1.-smoothstep(.06,1.4+silt*2.98,h+(m-.45)*1.67+l*3.75+travel*.94*lobe))*(1.-.87*face);
  vec3 gravel=mix(vec3(.411,.384,.312),vec3(.874,.786,.612),clamp(.204+.78*silt+.58*l,0.,1.));
  float tidemark=h-.324*(rough.r-.317)+.229*(fine-.5)+.045*sin(p.x*4.+p.y*1.12);
  float washed=1.-smoothstep(.027,.313,tidemark);
  float dampness=washed*mix(1.,.26,smoothstep(26.,474.,dist));
  float fleck=texture2D(cliff,p*.61).r;
  gravel*=(.888+.126*smoothstep(.014,1.,tidemark))*(1.+travel*(.38*lobe+.51*striation));
  gravel*=mix(vec3(1.),vec3(.719,.788,.821),dampness)*(.917+.29*fleck);
  c=mix(c,gravel,beach);
  float snow=smoothstep(725.,909.,h-(1.-n.y)*786.+(occ.b-.5)*361.+(rc.r-.3)*343.);
  c=mix(c,vec3(.96,.99,1.)*(1.01+grain*.19),snow);
  vec2 dn=mix(texture2D(grass,p*.187).rg-.5,texture2D(stone,st*3.73).rg-.5,face);
  dn+=.55*(texture2D(pebble,puv).rg-.5);
  n=normalize(n+vec3(dn.x,0.,dn.y)*(.46+face*.66)*fadeDetail);
  float diff=max(dot(n,sun),0.);
  float rim=pow(max(dot(n,vec3(.7,.32,.63)),0.),2.);
  float sh=(.204+.796*occ.r)*occ.g*sqrt(sunVisibility(wp));
  vec3 light=vec3(.24,.36,.58)*(.57+.43*n.y)+vec3(1.42,1.24,.92)*diff*sh*sh;
  light*=(.598+.402*occ.g)*(.702+.501*convex);
  light+=vec3(.085,.113,.172)*rim*face;
  light=mix(light,vec3(.28,.43,.66)*(.66+.39*n.y)+vec3(1.06,.98,.81)*max(.0,dot(n,vec3(-.68,.634,.363)))*(.42+.58*occ.g),snow*.84);
  float forestDist=length(ray*vec3(1.,.44,1.));
  float cover=rootMoss*(1.-smoothstep(.65,1.,forestDist/uTreeRange));
  float local=contactShadow(wp,.00015);
  float farTrees=cover*(.29+.71*smoothstep(88.,175.,dist))*(.63+.37*sh);
  vec3 col=c*c*light*shadow()*mix(vec3(1.),vec3(.22,.31,.47),farTrees);
  col*=mix(mix(vec3(.234,.29,.45),vec3(.464,.526,.68),face*.87),vec3(1.),local);
  col*=mix(vec3(.427,.515,.663),vec3(1.),grassLight(wp));
  col+=vec3(.014,.016,.006)*diff*(1.-face)*sh;
  float spec=pow(max(.0,dot(normalize(sun-normalize(ray)),n)),43.);
  col+=vec3(.143,.166,.179)*washed*spec*sh*local*beach;
  gl_FragColor=vec4(air(col,normalize(ray),dist),1.);
}
`,ay=tl+kd;function cy(){let i=[],e=[],n=[];for(let r of[.25,128,64,32,16,8,4,2,1,.5]){let o=i.length/3;for(let a=-128;a<=128;a++)for(let h=-128;h<=128;h++){let l=i.length/3;if(i.push(h*r,r,a*r),a===128||h===128||r!==.25&&h>=-128/2&&h<128/2&&a>=-128/2&&a<128/2)continue;let u=l+256+1;e.push(l,u,l+1,l+1,u,u+1)}r<=8&&r>.25&&n.unshift(e.length)}let s=new ct;return s.userData.indices=n,s.setAttribute("position",new Ye(i,3)),s.setIndex(e),s}function Wd(i,e){let t=(u,f=!1)=>{let c=new Ot(e.assets[u+".webp"]);return c.flipY=!1,c.wrapS=c.wrapT=f?Vi:sn,c.anisotropy=4,c.needsUpdate=!0,c},n=new zt(e.heights,2304,2304,bn,En);n.magFilter=n.minFilter=ot,n.wrapS=n.wrapT=Vi,n.needsUpdate=!0,i.userData.relief=n;let s={baseScale:1,uTreeRange:1,petalMap:Fd(),relief:n,treeCover:Go(e).texture,weather:t("sun",!0),biome:t("biomes",!0),basin:t("basin",!0),cliff:t("rock_face_04diff"),stone:t("rock_face_04nor_gl"),farmland:t("aerial_grass_rockdiff"),pebble:t("aerial_grass_rocknor_gl"),meadow:t("leafy_grassdiff"),grass:t("leafy_grassnor_gl"),rider:Go(e).rider,tm:0,power:0},r=Object.fromEntries(Object.entries(s).map(([u,f])=>[u,{value:f}]));Object.assign(r,Er(i).uniforms,ad(i),i.userData.weather);let o=new Je(cy(),new Ke({uniforms:r,vertexShader:oy,fragmentShader:Hd}));o.frustumCulled=!1;let a=Id(i,r);i.userData.clipmap=(u,f)=>{a(u);let c=Math.abs(u.position.y),d=Math.max(f===0?2:0,c>143?4:c>72?3:c>36?2:c>16?1:0);r.uTreeRange.value=[2090,3420,4410][f],r.baseScale.value=1<<d,o.geometry.setDrawRange(0,o.geometry.userData.indices[d])};let h=new Je(new Ct(35e3,35e3,20,20).rotateX(-Math.PI/2),new Ke({uniforms:r,vertexShader:tl+Bd,fragmentShader:ay}));h.frustumCulled=!1,i.add(o,h);let l=Od(i,h,r);return Ld(i,r),Ud(i,e,r,Hd),(u,f,c,d)=>{l(u,f,d,c),r.tm.value=u,r.rider.value.copy(f),r.power.value=c}}function Xd(i,e,t){let n=Array.from({length:7},()=>new nt(0,-100,0,0)),s=new k(0,-100,0),r=new k,o=new k,a=new k,h=0,l=0,u=St(34792),f=148,c=new ct,d=[-.48,0,0,-.25,.09,-.27,.17,.08,-.3,.49,0,-.15,.395,-.05,0,.47,0,.16,.19,.13,.33,-.26,.12,.29,-.06,-.09,0];c.setAttribute("position",new Ye(d,3)),c.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]),c.computeVertexNormals();let g=new vr({side:lt,vertexColors:!0});c.setAttribute("color",new Ye(Array.from({length:9},(p,M)=>M===8?[.88,.48,.55]:M<3?[.72,.6,.82]:[1,1,1]).flat(),3));let v=new li(c,g,f);v.name="Windborne blossom",v.frustumCulled=!1,v.instanceMatrix.setUsage(_i),v.count=0,i.add(v);let m=new Nt,x=[16774125,16748717,16737928,16760137,13872383,16774892].map(p=>new Le(p)),y=Array.from({length:f},()=>({p:new k,v:new k,t:0,duration:0,color:new Le,r:0,radius:0})),w=0;function _(p,M,E,T){let A=u()*Math.PI*2,I=u()*1.42+.31,P=y[w++%f];P.p.set(p.x+Math.sin(A)*I,p.y,p.z+Math.cos(A)*I),P.p.y=e.height(P.p.x,P.p.z)+.68+u()*.5,P.v.copy(r).multiplyScalar(.11+.34*u()),P.v.x+=Math.sin(A)*(2+E*1.9),P.v.z+=Math.cos(A)*(2+E*1.9),P.v.y=2.34+u()*3.89+E*1.23,P.r=u()*Math.PI*2,P.radius=.051+u()*.054,P.t=0,P.duration=.94+u()*.52;let C=u()<.48?Math.floor(u()*6):M<.28?4:M<.59?2:M<.75?0:3;P.color.copy(x[C]).multiplyScalar((.71+.85*u())*T)}function b(p,M,E,T){a.subVectors(t,s);let A=a.length();if(M=Math.min(.1,Math.max(0,M)),A>42||!isFinite(A)){for(let D of n)D.set(t.x,t.y,t.z,0);for(let D of y)D.duration=0;a.set(0,0,0),r.set(0,0,0)}r.lerp(o.copy(a).divideScalar(Math.max(.005,M)),1-Math.exp(-18*M));let I=Math.min(1,r.length()*.029);if(h+=M,h>.076){h=0;for(let D=n.length-1;D>0;D--)n[D].copy(n[D-1])}if(n[0].set(t.x,t.y,t.z,I),I>.08&&A<42){let D=e.height(t.x,t.z),F=Math.max(0,Math.min(1,(5.6+I*1.6-t.y+D)*.24)),z=e.flower(t.x,t.z);if(F>0&&z>.05){let W=e.flowerHue(t.x,t.z),O=e.shade(t.x,t.z);l+=Math.min(21,A*F*z*(1.2+E*.56));let B=l|0;l-=B;for(let q=0;q<B;q++)o.lerpVectors(s,t,(q+u())/B),_(o,W,I,O)}}s.copy(t);let P=0,C=Math.exp(-2*M);for(let D of y){if(D.t>=D.duration)continue;D.t+=M;let F=D.t/D.duration,z=D.radius*Math.min(1,Math.max(0,5*(1-F)));D.v.x=D.v.x*C+M*(.49+Math.sin(D.r+5*p)),D.v.z=D.v.z*C+M*Math.cos(D.r+p*7),D.v.y=D.v.y*Math.exp(-1.5*M)-M*4.3,D.p.addScaledVector(D.v,M),m.position.copy(D.p),m.rotation.set(D.r+D.t*8,D.r*.81+D.t*4,Math.sin(6*p+D.r)*1.7);let W=Ls.smoothstep(D.p.distanceTo(T.position),.77,2.3);W<.001||(m.scale.setScalar(z*W),m.updateMatrix(),v.setMatrixAt(P,m.matrix),v.setColorAt(P++,D.color))}v.visible=P>0,v.count=P,P&&(v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0)}function S(){i.remove(v),v.dispose(),c.dispose(),g.dispose()}return{update:b,path:n,dispose:S}}var ly=`
${jn}
${Qn}
attribute vec4 root,variant;
uniform float uTime,uFar,uNear,uSolid,uCaster;
uniform vec4 uShadowRegion;
varying vec2 st;
varying vec4 tree,part,atmos;
varying vec3 pos,N;
#ifdef CARD
  uniform sampler2D relief;
  ${Qc}
  varying vec4 atlas;
  varying vec3 side,upper;
#else
  attribute vec4 detail;
#endif
vec3 turn(vec3 p,vec2 rot){
  return vec3(p.x*rot.x-p.z*rot.y,p.y,p.z*rot.x+p.x*rot.y);
}
void main(){
  vec3 delta=mix(cameraPosition,uShadowRegion.xyz,uCaster)-root.xyz;
  float bush=step(${ji}.,variant.z);
  float id=mod(variant.z,${ji}.);
  float d=length(delta),species=floor(id/${ti}.);
  float breeze=sin(root.x*.096+root.z*.145-uTime*1.72)*.63+.31*cos(root.z*.29+uTime*2.31);
  float phase=variant.x*6.283185;
  float h=root.w;
  float reach=mix(uNear*clamp(.58+h*.031,.84,1.29),uSolid*.95,bush);
  float quality=mix(uSolid*clamp(.68+h*.024,.86,1.22),0.,bush);
  float fadeOut=1.-smoothstep(.84*reach,reach,d);
  float high=1.-smoothstep(.73*quality,max(.01,quality),d);
  tree=vec4(species,variant.y,variant.w,0.);
  st=uv;
  #ifdef CARD
    // Reconstruct a camera-facing basis, then select azimuth and elevation
    // relative to the actual rotation of this tree, not the world axes.
    vec3 center=root.xyz+vec3(0.,h*mix(.5,.324,bush),0.);
    center.y+=terrainAnchor(root.xz,mix(cameraPosition.xz,uShadowRegion.xz,uCaster));
    vec3 dir=normalize(cameraPosition-center);
    side=normalize(vec3(dir.z+.00001,0.,-dir.x));
    // Seen from below a ridge, using a fully tilted card lifts the trunk
    // out of the surface. Retain an upright base for the lowest atlas row.
    upper=dir.y<0.?vec3(0.,1.,0.):cross(dir,side);
    pos=center+(side*position.x*mix(1.,1.32,bush)+upper*position.y*mix(1.,.638+.63*abs(dir.y),bush))*h*${Oh.toFixed(3)};
    float heading=mod((atan(dir.x,dir.z)+phase)*(${vs}./6.2831853),${vs}.);
    float pitch=asin(clamp(dir.y,0.,1.))*(${Lr-1}./1.57079633);
    atlas=vec4(heading,pitch,id,dir.y);
    pos.x+=h*breeze*.004*uv.y*uv.y;
    N=dir;
    float limit=length(vec3(delta.x,delta.y*.44,delta.z));
    float farEnd=mix(uFar,min(1150.,uFar*.5),bush);
    float ink=1.-smoothstep(farEnd*.78,farEnd,limit);
    tree.w=(1.-fadeOut)*ink;
    part=vec4(0.);
  #else
    #ifdef COARSE
      tree.w=(1.-high)*fadeOut;
    #else
      tree.w=high;
    #endif
    vec2 az=vec2(cos(phase),sin(phase));
    vec3 base=turn(position,az)*mix(vec3(1.),vec3(1.3,.638,1.3),bush);
    float lift=clamp(base.y,0.,1.);
    base.x+=breeze*.004*lift*lift;
    if(detail.x>-.5){
      float billow=.00194*sin(dot(root.xz,vec2(.7,.41))+detail.w+uTime*3.71);
      base.y+=uv.y*billow;
      base.z+=uv.y*billow*.76;
    }
    pos=root.xyz+base*h;
    N=turn(normal,az);
    part=detail;
  #endif
  if(tree.w<.003){gl_Position=vec4(2.,2.,2.,1.);return;}
  tree.y*=sqrt(sunVisibility(root.xyz));
  atmos=airPath(-delta/max(.001,d),d,pos.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`,hy=`
${Cn}
uniform float uCaster;
varying vec2 st;
varying vec4 tree,part,atmos;
varying vec3 pos,N;
uniform sampler2D uAtlas;
uniform vec3 rider;
#ifdef CARD
  varying vec4 atlas;
  varying vec3 side,upper;
  vec4 samplePose(float heading,float pitch){
    vec2 q=st-.5;
    float theta=pitch*(1.57079633/${Lr-1}.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/${vs}.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/${Oh.toFixed(3)})*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,${vs}.)+pitch*${vs}.;
    vec2 at=vec2(atlas.z,${vs*Lr-1}.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(${ji}.,${vs*Lr}.));
    raw.rg=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*(raw.rg-.5*raw.a)+.5*raw.a;
    return raw;
  }
  vec4 pose(float pitch){
    float a=floor(atlas.x),blend=smoothstep(.28,.72,fract(atlas.x));
    vec4 p=samplePose(a,pitch);
    if(blend>.003)p=mix(p,samplePose(a+1.,pitch),blend);
    return p;
  }
#endif
void main(){
  vec3 n=normalize(N);
  float value=0.,alpha=1.,bark=0.;
  #ifdef CARD
    float slope=min(${Lr-1}.,atlas.y);
    float lo=floor(slope),blend=smoothstep(.157,.843,fract(slope));
    vec4 b=pose(lo);
    if(blend>.003)b=mix(b,pose(lo+1.),blend);
    alpha=b.a;
    if(alpha<.204+(1.-tree.w)*.78)discard;
    b.rgb/=max(.001,b.a);
    vec2 normal=clamp(2.*b.rg-1.,-1.,1.);
    n=normalize(side*normal.x+upper*normal.y+n*sqrt(max(.0,1.-dot(normal,normal))));
    value=clamp((b.b-.284)/.67,.148,1.);
    bark=1.-smoothstep(.164,.296,b.b);
  #else
    vec3 rel=pos-cameraPosition;
    vec3 aim=rider+vec3(0.,1.,0.)-cameraPosition;
    float proj=clamp(dot(rel,aim)/max(.001,dot(aim,aim)),0.,1.);
    float gap=length(rel-proj*aim);
    if(length(rel)<.44 || gap<.96)discard;
    if(part.x<-.5){
      if(tree.w<.35)discard;
      float grain=sin(st.x*105.+cos(st.y*91.)*.4+sin(st.y*19.)*1.7);
      float barkRidge=.24*sin(st.x*43.+sin(st.y*43.)*.8)+.14*grain;
      value=part.y*(.75+barkRidge);
      bark=1.;
    }else{
      vec2 cell=vec2(mod(part.x,4.),1.-floor(part.x*.25));
      vec4 b=texture2D(uAtlas,(cell+st*.971+.0145)*vec2(.25,.5));
      alpha=b.a;
      if(alpha<.31+(1.-tree.w)*.68)discard;
      value=clamp(part.y*b.r/alpha,.17,1.12);
      bark=1.-smoothstep(.19,.59,b.b/alpha);
    }
  #endif
  if(uCaster>.5){gl_FragColor=vec4(1.);return;}
  float type=tree.x,lit=tree.y,variation=tree.z;
  float contact=contactShadow(pos,.000119);
  vec3 pigment=mix(vec3(.179,.316,.204),vec3(.516,.589,.218),variation);
  if(type>.5&&type<1.5)pigment=mix(vec3(.124,.224,.191),vec3(.318,.433,.249),variation);
  if(type>1.5&&type<2.5)pigment=mix(vec3(.859,.354,.497),vec3(1.,.841,.82),variation);
  if(type>2.5&&type<3.5)pigment=mix(vec3(.117,.262,.199),vec3(.367,.458,.197),variation);
  if(type>3.5)pigment=mix(vec3(.274,.418,.226),vec3(.653,.713,.305),variation);
  vec3 sun=normalize(vec3(-.52,.66,-.52));
  float exposure=clamp(dot(n,sun)*.68+.32,.0,1.);
  float thin=clamp(dot(-sun,normalize(cameraPosition-pos)),.0,1.);
  float luminosity=clamp(value*1.48-.056,.29,1.274);
  pigment*=mix(vec3(.871,.92,.974),vec3(1.,1.,1.),smoothstep(.43,.83,variation));
  vec3 leaf=pigment*pigment*luminosity*luminosity;
  vec3 sky=vec3(.282,.39,.557)*(.817+.29*n.y);
  vec3 light=vec3(1.25,1.177,.841)*exposure*lit*lit;
  light+=vec3(.224,.25,.091)*thin*thin*lit*value*exposure;
  light*=.116+.884*contact;
  sky*=.7+.3*contact;
  vec3 color=leaf*(sky+light)+vec3(.006,.009,.011)*(1.-.67*exposure);
  vec3 stem=vec3(.168,.113,.079)*(.82+.44*value)*(sky*.76+light);
  color=mix(color,stem,bark);
  gl_FragColor=vec4(mix(color,atmos.rgb,atmos.a),1.);
}
`,jt=384,Bh=i=>((i+12)%48+48)%48,qd=i=>11.5-Math.abs(Bh(i)-23.5);function uy(i,e,t,n){let s=qd(e),r=qd(t),o=St(Math.imul(s,2654435769)^Math.imul(r,1884655161)),a=St(Math.imul(s,50467)^Math.imul(r,870561)),h=[],l=1e9,u=-1e9;for(let d=0;d<3136;d++){let g=(s+(d%56+o())/56)*jt,v=(r+((d/56|0)+o())/56)*jt,m=i.height(g,v);if(m<.37||m>955)continue;let x=i.forest(g,v),y=i.flower(g,v),w=y>.38&&Math.sin(g*.022+v*.008)*.53+Math.sin(v*.031)*.47>.39,_=.5+.29*Math.cos(.028*g+1.4*Math.sin(.039*v))+.21*Math.sin(.061*v+.017*g),b=1-he(3,17,m),S=he(.04,.97,_),p=.5+.29*Math.sin(.23*g+.09*v)+.21*Math.cos(.186*v-.157*g),M=x*(.65+.36*S+.13*p),E=b*(.15+.33*_)*he(.29,.77,p)*he(.54,2.18,m);if(o()>Math.max(M,w?.073:0,E))continue;let T=i.slope(g,v);if(T>1.26+.29*o()||o()<he(.48,1.42,T)*.68)continue;let A=he(.16,.68,T),I=he(69,344,m),P=he(272,665,m),C=.5+.28*Math.sin(.018*g+.004*v)+.22*Math.sin(.019*v+.013*g),D=0;w||y>.28&&o()<.49?D=2:o()<b*(.31+.56*C)?D=4:o()<.045+I*(.19+.52*C)+.31*P?D=1:o()<.054+A*(.49+.43*S)+.32*I?D=3:o()<.115*C&&(D=4);let F=D*ti+Math.floor(o()*ti),z=o()<.178?.42+.27*o():.755+.586*o(),W=[13.9,17.8,9.6,12.3,14.6][D]*z*(.823+.334*p)*(.85+.253*x)*(1-.395*A)*(1-.32*b)*(1-.263*P),O=i.height(g+3,v)-i.height(g-3,v),B=i.height(g,v+3)-i.height(g,v-3),q=Qe((.86+.087*(O+B))/Math.sqrt(1+T*T),.235,1),se=i.shade(g,v)*(.48+.52*q),ae=Qe(.343*o()+.272*S+.194*C+.186*p+.017+(D===2?.32*(o()-.37):0));if(Pr(g,v,1.18))continue;let N=o();Uo(g,v,.25*W)||h.push(g,m-.116-T*.48,v,W,N,se,F,ae),l=Math.min(l,m-W*.21),u=Math.max(u,m+W*1.23);let G=Math.floor((.96+1.33*A+.76*S+.34*b)*a()*1.42);for(let ne=0;ne<G;ne++){let ce=a()*Math.PI*2,ee=W*(.17+a()*.29),ve=g+Math.sin(ce)*ee,ze=v+Math.cos(ce)*ee,Se=i.height(ve,ze);if(Se<.15||i.slope(ve,ze)>1.29)continue;let we=Math.min(6.6,W*(.144+.287*a()));Uo(ve,ze,.9)||h.push(ve,Se-.21*we-.12,ze,we,a(),se*(.56+.37*a()),ji+Math.floor(a()*3),.18+.42*a())}}let f=St(Math.imul(s,265298999)^Math.imul(r,112587234)^12733);for(let d=0;d<729;d++){let g=(s+(d%27+f())/27)*jt,v=(r+((d/27|0)+f())/27)*jt,m=i.height(g,v);if(m<49||m>849)continue;let x=i.forest(g,v),y=i.slope(g,v),w=he(.29,.86,y)*(1-he(1.17,1.83,y)),_=.53+.28*Math.sin(g*.032+v*.067)+.19*Math.sin(g*.153-v*.049),b=he(49,131,m)*(1-he(544,849,m))*(1-.84*x);if(f()>_*b*w*.817||Pr(g,v,2))continue;let S=i.height(g-4,v)-i.height(g+4,v),p=i.height(g,v-4)-i.height(g,v+4),M=Math.atan2(p,S),E=f()<.7?1:2;for(let T=0;T<E;T++){let A=3.1+6.4*f(),I=g-Math.sin(M)*A*T,P=v+Math.cos(M)*A*T,C=i.height(I,P),D=(6.4+5.7*f())*(1-.23*T)*(.81+_*.23),F=f()<.13+he(301,650,C)*.27?1:3;if(T>0&&(i.slope(I,P)>1.46||Pr(I,P,1)))continue;let z=F*ti+Math.floor(f()*ti),W=i.shade(I,P)*(.83+.156*f());h.push(I,C-.214-.38*y,P,D,f(),W,z,.14+.43*f()),l=Math.min(l,C-D*.22),u=Math.max(u,C+D*1.23)}}let c=new Float32Array(h);if(n.paint(s,r,c),s!==e||r!==t){let d=Bh(e)<24?1:-1,g=Bh(t)<24?1:-1;for(let v=0;v<c.length;v+=8)c[v]=(e+.5)*jt+d*(c[v]-(s+.5)*jt),c[v+2]=(t+.5)*jt+g*(c[v+2]-(r+.5)*jt)}return{data:c,lo:l,hi:u}}function Yd(i,e,t,n,s){let r=new kn;for(let[h,l]of Object.entries(t.attributes))r.setAttribute(h,l);r.setIndex(t.index);let o=new hi(s||new Float32Array(n*8),8);s||o.setUsage(_i),r.setAttribute("root",new xn(o,4,0)),r.setAttribute("variant",new xn(o,4,4)),r.instanceCount=s?n:0;let a=ps(new Je(r,e));return a.frustumCulled=!1,a.name=s?"\u6797\u51A0":"\u4E54\u6728",i.add(a),{mesh:a,n:0,push(h,l){if(this.n>=n)return;let u=this.n++*8;for(let f=0;f<8;f++)o.array[u+f]=h[l+f]},publish(){r.instanceCount=this.n,a.visible=this.n>0,this.n&&(o.clearUpdateRanges(),o.addUpdateRange(0,this.n*8),o.needsUpdate=!0)},dispose(){i.remove(a),r.dispose()}}}function Zd(i,e,t){let n=S=>{let p=new Ot(e.assets[S+".webp"]);return p.premultiplyAlpha=!0,p.needsUpdate=!0,p.anisotropy=2,p},s=n("canopy"),r=n("sprigs"),o={relief:{value:i.userData.relief},...Er(i).uniforms,...i.userData.weather,uTime:{value:0},uFar:{value:0},uNear:{value:0},uSolid:{value:0},rider:{value:t.rider}};function a(S,p){return new Ke({defines:{[S]:1},uniforms:{...o,uAtlas:{value:p}},side:lt,vertexShader:ly,fragmentShader:hy})}let h=[a("DETAIL",r),a("COARSE",r),a("CARD",s)],l=[new Map,new Map],u=new Map,f=[],c=new k(1e8,1e8,1e8),d=new Ue(1e8,1e8),g=-1,v=0,m=new k,x=new Ue,y=new Ct(1,1);function w(S,p){let M=o.uFar.value;f.length=0,d.set(S,p),x.set(m.x,m.z);let E=Math.ceil(M/jt)+1,T=Math.floor(S/jt),A=Math.floor(p/jt);for(let I=T-E;I<=T+E;I++)for(let P=A-E;P<=A+E;P++){let C=(I+.5)*jt,D=(P+.5)*jt,F=Math.hypot(C-S,D-p),z=I+":"+P;if(F<M+jt*.98&&!u.has(z)){let W=((C-S)*m.x+(D-p)*m.z)/Math.max(1,F),O=F+Math.max(0,F-658)*(1-he(-.42,.78,W))*1.86;f.push({i:I,j:P,d:F,priority:O,key:z,cx:C,cz:D})}}f.sort((I,P)=>P.priority-I.priority);for(let[I,P]of u)Math.hypot(P.cx-S,P.cz-p)>M+jt*1.42&&(P.draw?.dispose(),u.delete(I))}function _(){let S=performance.now(),p=!1;for(;f.length;){let{i:M,j:E,d:T,key:A,cx:I,cz:P}=f.at(-1);if(T>652&&performance.now()-S>(g===0?1.5:2.34))break;T<=652&&(p=!0),f.pop();let{data:C,lo:D,hi:F}=uy(e,M,E,t),z={data:C,cx:I,cz:P};if(C.length){z.draw=Yd(i,h[2],y,C.length/8,C);let W=z.draw.mesh;W.geometry.boundingSphere=new zn(new k(I,(D+F)/2,P),Math.hypot(jt*.708+27,(F-D)*.5)),W.frustumCulled=!0}u.set(A,z)}(p||!f.length||++v>=5)&&(t.upload(),v=0)}function b(S){let{x:p,y:M,z:E}=S.position;for(let A of l)for(let I of A.values())I.n=0;let T=o.uNear.value*1.29+8;for(let{data:A,cx:I,cz:P}of u.values())if(!(Math.abs(I-p)>jt*.5+T||Math.abs(P-E)>jt*.5+T))for(let C=0;C<A.length;C+=8){let D=(A[C]-p)**2+(A[C+1]-M)**2+(A[C+2]-E)**2;if(D>T*T)continue;let F=A[C+3],z=A[C+6],W=z>=ji,O=W?0:o.uSolid.value*Qe(.68+F*.024,.86,1.22),B=W?o.uSolid.value*.95:o.uNear.value*Qe(.58+F*.031,.84,1.29);for(let q=0;q<2;q++){if(q===0?W||D>(O+8)**2:D>(B+8)**2||!W&&D<(O*.73-8)**2)continue;let se=l[q].get(z);se||(se=Yd(i,h[q],Gd(z%ji,q===1),q===0?412:1900),l[q].set(z,se)),se.push(A,C)}}for(let A of l)for(let I of A.values())I.publish();c.copy(S.position)}return{update(S,p,M){let{x:E,z:T}=p.position;o.uTime.value=S,o.uFar.value=[2090,3420,4410][M],o.uNear.value=[63,117,165][M],o.uSolid.value=[19,39,59][M];let A=g!==M;g=M,p.getWorldDirection(m),(f.length&&Math.abs(x.x-m.x)+Math.abs(x.y-m.z)>.71||Math.hypot(E-d.x,T-d.y)>104||A)&&w(E,T),_(),(A||c.distanceToSquared(p.position)>36)&&b(p)},dispose(){for(let S of u.values())S.draw?.dispose();for(let S of l)for(let p of S.values())p.dispose();y.dispose(),s.dispose(),r.dispose();for(let S of h)S.dispose();u.clear(),f.length=0}}}var Dr=Math.PI*2,{sin:Bt,cos:Qt}=Math;function fy(i){let e=[],t=[],n=[],s=St(5337+i*776),r=(u,f,c,d,g)=>(e.push(u,f,c),t.push(d,g),e.length/3-1);function o(u,f){for(let c=0;c<=u;c++){let d=f(c/u);c>0&&n.push(d-3,d-2,d-1,d-1,d-2,d)}}function a(u,f,c,d,g,v,m,x,y,w=3){return o(w,_=>{let b=Bt(g),S=Qt(g),p=m*(_*.42+.58*_*_),M=v*(.52+.49*Bt(_*3.71))*(1-.98*_**4),E=f+_*d+x*Bt(_*Math.PI),T=y*(.38+.74*_);return r(u+S*p+b*M,E,c+b*p-S*M,0,T*1.16),r(u+S*p-b*M,E,c+b*p+S*M,0,T)})}function h(u,f,c,d,g=1){for(let v=0;v<2;v++)o(3,m=>{let x=v?d:0,y=v?0:d,w=g*(.59+m*.34),_=-.049+(f+.049)*m;return r(u*m*m-x,_,c*m*m-y,0,w),r(u*m*m+x,_,c*m*m+y,0,w)})}if(i===0||i===4){let u=i===4;for(let f=0;f<(u?21:17);f++){let c=s()*Dr,d=.08+s()*.14,g=s(),v=u?.47+.78*g:.115+.257*g;a(d*Qt(c),-.041,d*Bt(c),v,c+.97*s(),u?.015:.0084,.083+v*s()*.71,.03+.07*s(),.72+s()*.54,u?5:3)}if(u)for(let f=0;f<4;f++){let c=2.39*f,d=.32*Qt(c),g=.32*Bt(c),v=.72+s()*.64;h(d,v,g,.006);let m=.17+.15*s();for(let x=0;x<6;x++){let y=Dr*x/6,w=Dr*(x+1)/6;o(4,_=>{let b=.021*(.14+Bt(_*Math.PI)**.49),S=d+_*.041,p=v+m*_,M=g+_*.023;return r(S+Qt(y)*b,p,M+Bt(y)*b,3,.81+.24*Qt(y)),r(S+Qt(w)*b,p,M+Bt(w)*b,3,.81+.24*Qt(w))})}}}else{let u=i===3,f=u?.815:.537,c=.075+(s()-.5)*.2,d=.101-s()*.237;h(c,f,d,.0038,.89);for(let g=0;g<6;g++){let v=.15+g*.097,m=g*2.39;a(v*v*c,f*v,v*v*d,.044+.091*s(),m,.012+.015*s(),.069+s()*.104,.044,.87+.19*s())}if(u)for(let g=0;g<46;g++){let v=g/45,m=g*2.4+.39*s(),x=.58+.41*(1-v),y=(.019+.013*s())*x,w=f-.294+v*.298,_=c*(w/f)**2,b=d*(w/f)**2,S=r(_,w,b,1,.48);for(let p=0;p<6;p++){let M=Dr*p/5,E=y*(1.12+.48*Qt(M)),T=r(_+Qt(m)*E+Bt(m)*y*Qt(M)*.88,w+.7*y+y*Bt(M)*.88,b+Bt(m)*E-Qt(m)*y*Qt(M)*.88,1,.76+.4*v+.12*Bt(M));p&&n.push(S,T-1,T)}}else{let g=i===1,v=g?.059:.046,m=g?8:12,x=(w,_,b,S,p)=>r(c+w,f+_+.31*w+.29*b,d+b,S,p),y=x(0,.014,0,2,1.16);for(let w=0;w<m;w++){let _=Dr*w/m,b=v*(.83+.28*s()),S=(g?.22:.11)+.4*s(),p=.88+.22*s(),M=(O,B,q)=>{let se=b*O,ae=b*B*(g?.53:.346);return x(Qt(_)*se-Bt(_)*ae,b*S*O**1.76+.008*B*B,Bt(_)*se+Qt(_)*ae,1,p*q)},E=M(0,0,.43),T=M(.52,-.71,.9),A=M(.62,0,.97),I=M(.54,.66,.92),P=M(.924,-.48,1.09),C=M(1.01,0,1.12),D=M(.91,.47,1.09);n.push(E,T,A,A,I,E,A,T,P,A,P,C,A,C,D,A,D,I);let F=x(.014*Qt(_),.006,.014*Bt(_),2,.81),z=_+Dr/m,W=x(.014*Qt(z),.006,.014*Bt(z),2,.83);n.push(y,F,W)}}}let l=new kn;return l.setAttribute("position",new Ye(e,3)),l.setAttribute("petal",new Ye(t,2)),l.setIndex(n),l.computeVertexNormals(),l}var dy=`
${Cn}
${Qn}
attribute vec4 root,variant;
attribute vec2 petal;
uniform float uTime;
uniform vec4 uWake[7];
uniform sampler2D treeCover;
varying vec3 pigment;
uniform vec3 observer;
void main(){
  float dist=length(root.xyz-observer);
  float range=variant.w;
  float proximity=1.-smoothstep(range*.61,range,dist);
  if(proximity<.005){gl_Position=vec4(2.,2.,2.,1.);return;}
  float a=variant.x*6.283185;
  mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
  vec3 d=position*root.w;
  d.xz=rot*d.xz;
  vec3 norm=normal;norm.xz=rot*norm.xz;
  float y=max(0.,d.y);
  float bend=.112*sin(dot(root.xz,vec2(.39,.28))-1.97*uTime)+.049*sin(root.z*.76+3.4*uTime+a*.53);
  d.xz+=vec2(.94,.48)*bend*y*y*1.44;
  float gust=0.;
  vec2 offset=vec2(0.);
  for(int i=0;i<4;i++){
    vec4 at=uWake[i],to=uWake[i+1];
    vec3 delta=to.xyz-at.xyz;
    float f=clamp(dot(delta,root.xyz-at.xyz)/max(.001,dot(delta,delta)),0.,1.);
    vec4 anchor=mix(at,to,f);
    vec3 gap=root.xyz-anchor.xyz;
    float wind=(1.-smoothstep(.34,4.82,length(gap.xz)))*(1.-smoothstep(1.3,6.2,abs(gap.y)))*anchor.w;
    wind*=1.-smoothstep(1.,4.,float(i)+f);
    if(wind>gust){gust=wind;offset=gap.xz/max(.31,length(gap.xz));}
  }
  d.xz+=offset*gust*y*.84;
  d.y-=gust*y*.72;
  d.y*=.46+.54*proximity;
  d.y-=.136*(1.-proximity);
  // Part meadow stems near the observer so a low lens is not engulfed.
  float clearance=smoothstep(.39,1.03,length(root.xz-observer.xz)+max(.0,observer.y-root.y-1.25));
  d.y=d.y*clearance-.23*(1.-clearance);
  vec3 p=root.xyz+d;
  float hue=variant.z;
  vec3 blossom=hue<.28?vec3(.517,.251,.896):hue<.59?vec3(.955,.106,.247):
    hue<.75?vec3(.98,.901,.779):vec3(1.,.501,.028);
  vec3 leaf=mix(vec3(.042,.112,.016),vec3(.279,.439,.052),variant.x);
  leaf*=mix(vec3(.31,.35,.47),vec3(1.13,1.03,.89),smoothstep(-.031,.33,y));
  vec3 albedo=petal.x<.5?leaf:petal.x<1.5?blossom:petal.x<2.5?vec3(1.,.484,.037):vec3(.294,.121,.047);
  vec3 N=normalize(norm+vec3(.0001,.07,.0));
  float scatter=abs(dot(N,normalize(vec3(-.52,.66,-.52))));
  float cover=texture2D(treeCover,(root.xz+4610.)/9216.).r;
  float light=variant.y*sunVisibility(root.xyz)*(1.-cover*.36)*(.22+.78*contactShadow(p,.00014));
  float glow=.3+.72*scatter;
  vec3 illum=vec3(.256,.314,.464)+light*glow*vec3(1.27,1.146,.816);
  pigment=albedo*petal.y*petal.y*illum*(.91+.19*variant.x)*(1.-gust*.16);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,py=`varying vec3 pigment;
void main(){gl_FragColor=vec4(pigment,1.);}`,ii=6;function my(i,e,t){let n=St(Math.imul(e,2269958457)^Math.imul(t,2851823201)),s=Array.from({length:5},()=>[]);for(let r=0;r<416;r++){let o=ii*(e+n()),a=ii*(t+n()),h=i.height(o,a);if(h<-.38||h>714)continue;let l=.46+.21*Bt(o*.67+a*.41)+.12*Bt(a*.94+o*.13),u=.51+.253*Bt(o*1.21+a*.51)+.224*Qt(a*1.67-o*.36),f=i.slope(o,a);if(f>.85||n()<i.forest(o,a)*.58)continue;let c=i.forest(o,a),d=i.shade(o,a)*(1-.38*c);if(h<l+.26){let y=.58+.23*Qt(o*.813+a*.338)+.12*Bt(a*.53);h>.142&&n()<he(.12,.71,h)*.37&&s[0].push(o,h,a,.46+.43*n(),n(),d,0),y>.62&&n()<.028+.14*u&&s[4].push(o,h-.06,a,.55+.46*n()+.236*u,n(),d,0);continue}let g=i.flower(o,a),v=(.57+.54*n()+.31*u)*(1-.47*he(.2,.89,f));if(n()<.85&&s[0].push(o,h,a,v,n(),d,0),n()>.79*g+.027)continue;let m=n()<.13?n():i.flowerHue(o,a),x=m<.28&&n()<.67?3:n()<.53?1:2;s[x].push(o,h,a,v,n(),d,m)}return s.map(r=>new Float32Array(r))}function Jd(i,e,t){let n=t.observer={value:new k},s=new Ke({uniforms:t,side:lt,vertexShader:dy,fragmentShader:py}),r=[0,1,2,3,4].map(u=>{let f=fy(u),c=[24e3,5500,5500,5500,4200][u],d=new hi(new Float32Array(8*c),8);d.setUsage(To),f.setAttribute("root",new xn(d,4,0)),f.setAttribute("variant",new xn(d,4,4)),f.instanceCount=0;let g=new Je(f,s);return g.layers.enable(5),g.name=["\u8349\u53F6","\u79CB\u82F1","\u96CF\u83CA","\u7FE0\u96C0","\u9999\u84B2"][u],g.frustumCulled=!1,g.visible=!1,i.add(g),{m:g,geo:f,staging:new Float32Array(8*c),capacity:c,id:u,visibility:Kc(i,g,d)}}),o=new Map,a=new k(1e8,1e8,1e8),h=-1;function l(u,f){if(n.value.copy(u.position),a.distanceToSquared(u.position)<7.5&&h===f)return;a.copy(u.position),h=f;let c=[0,14,19][f],{x:d,y:g,z:v}=a,m=Math.floor(d/ii),x=Math.floor(v/ii),y=[];if(f!==0&&g<775){let w=c+ii+3,_=Math.ceil(w/ii);for(let b=m-_;b<=m+_;b++)for(let S=x-_;S<=x+_;S++){let p=(b+.5)*ii,M=(S+.5)*ii,E=(p-d)**2+(e.height(p,M)-g)**2+(M-v)**2;if(E>w**2)continue;let T=b*1e5+S,A=o.get(T);A||(A={i:b,j:S,patch:my(e,b,S)},o.set(T,A)),y.push([E,A])}}y.sort((w,_)=>w[0]-_[0]),i.userData.inGrass=!1;for(let{staging:w,visibility:_,id:b,capacity:S}of r){let p=_.reset(),M=c*(b===4?1.12:b===3?.637:b===0?1:.786),E=0;for(let[T,A]of y){if(T>(M+7.3)**2)break;let I=A.patch[b],P=E,C=1/0,D=-1/0;for(let F=0;F<I.length&&E<S;F+=7){if((d-I[F])**2+(g-I[F+1])**2+(v-I[F+2])**2>(M+3.2)**2)continue;let z=8*E++;for(let W=0;W<7;W++)w[z+W]=I[F+W];w[z+7]=M,C=Math.min(C,I[F+1]),D=Math.max(D,I[F+1])}if(E>P){let F=A.i*ii,z=A.j*ii,W=b===4?2.73:1.83,O=new An(new k(F-W,C-.54,z-W),new k(F+ii+W,D+W,z+ii+W));p.push({box:O,points:w.subarray(P*8,E*8),shown:!1})}}E&&(i.userData.inGrass=!0)}for(let[w,{i:_,j:b}]of o)(Math.abs(m-_)>5||Math.abs(x-b)>5||!y.length)&&o.delete(w)}return{update:l,dispose(){o.clear();for(let{m:u,geo:f,visibility:c}of r)c.dispose(),i.remove(u),f.dispose();s.dispose()}}}var gy=`
${jn}
${Qn}
${Cn}
uniform float uTime, uField, uBlades;
uniform sampler2D treeCover,relief;
uniform vec4 uWake[7];
attribute vec4 root, variant;
varying vec2 vUv;
varying vec3 vColor;
varying vec4 vFx;
varying float vDist;
varying vec3 vAtmosphere;
void main(){
  vec3 origin = root.xyz;
  vec3 toward = cameraPosition - origin;
  float dist = length(toward);
  vec2 away = normalize(toward.xz + vec2(0.0002,0.0003));
  vec3 right = vec3(away.y, 0., -away.x);
  vec3 up = vec3(0.,1.,0.);
  float slope = clamp(toward.y / max(dist,.01),0.,1.);
  float phase = variant.x*6.2831853;
  vec2 sc=vec2(sin(phase),cos(phase));
  float spec = variant.z;
  float size = root.w;
  float sun = variant.y*sqrt(sunVisibility(root.xyz));

  float wind = sin(dot(origin.xz,vec2(.39,.28)) - uTime*1.97)
    * .62 + .31*sin(origin.z*.76 + uTime*3.4 + phase*.53);
  vUv=uv;
  vFx=vec4(spec,1.,0.,0.);
  vec3 p;
  vColor=vec3(1.);
  #ifdef HERBS
    float density = variant.w;
    float bloom = (spec==0. || spec==3.) ? 0. : 1.;
    float distant = step(2.5,spec);
    float bed = step(4.5,spec);
    float fade = mix(mix(33.,42.,bloom),mix(103.,202.,bloom),distant);
    fade = mix(fade,350.,bed)*uField;
    float start = mix(0., mix(14.,19.,bloom),distant);
    start = mix(start,108.,bed)*uField;
    float enter = smoothstep(start-.002,start*1.85,dist);
    float visibility = enter * (1.-smoothstep(.52*fade,fade,dist));
    if(uBlades>.1&&distant<.5){
      float begin=uBlades*mix(.66,.44,bloom)*(.78+.34*variant.x);
      visibility*=mix(.06+.07*sc.y,1.,smoothstep(.44*begin,1.3*begin,dist));
    }
    // At a grazing angle thin cards supply parallax. Move to the
    // ground cover before a view from above can expose their spacing.
    float forwardH=textureLod(relief,(origin.xz+3.5*away+4610.)/9216.,0.).r;
    float tangent=(forwardH-origin.y)/3.5;
    float face=clamp((toward.y-length(toward.xz)*tangent)*inversesqrt(1.+tangent*tangent)/max(.01,dist),0.,1.);
    float aerialView=smoothstep(.068,.373,max(.82*slope,face));
    float cutoff=mix(1.,1.-smoothstep(16.+6.*sc.x,49.+7.*sc.y,dist),aerialView);
    float drift=3.7*sc.x+2.2*sc.y;
    float incline=smoothstep(.043,.231,max(.77*slope,face)+density*.08);
    float tufts=1.-smoothstep(14.+drift,38.+drift,dist)*incline;
    visibility*=mix(tufts,cutoff,bloom);
    if(visibility<.092){gl_Position=vec4(2.,2.,2.,1.);return;}
    float thick = mix(1.,1.27,distant);
    float above=smoothstep(.34,.85,slope);
    float a = mix(slope*slope*1.21,1.57079,above);
    if(bloom<.5)visibility*=1.-.93*above;
    vec3 lift = vec3(-away.x*sin(a),cos(a),-away.y*sin(a));
    float w=size*mix(1.,.84,bloom)*mix(1.,1.85,distant)*(1.+.12*above);
    float h=size*(.91+.22*sc.y);
    if (spec==0. || spec==3.) {
      w=size*1.43*thick;
      h=size*.72*thick;
    }
    float ground = h*(.29+.22*slope);
    if(bloom<.5){
      float settle=smoothstep(8.,41.,dist)*(.62+.38*incline);
      ground-=h*settle*(.136+.065*sc.x);
      w*=1.+.24*settle;
    }
    float skew=.18*sc.y*slope+above*atan(sc.x*away.y-sc.y*away.x,dot(sc,away));
    vec2 leafCard=mat2(cos(skew),sin(skew),-sin(skew),cos(skew))*position.xy;
    // Far aerial flowers turn into a tightly packed bed of blossoms.
    if (bed>.5) {
      lift = normalize(cross(normalize(toward),right));
      h=size*mix(.37,.97,slope)*(.9+.29*sc.x);
      w=size*(1.09+.18*sc.y);
      ground=.38+variant.x*.174;
    }
    if (variant.x>.5) vUv.x=1.-uv.x;
    if(bed>.5&&sc.y<.0)vUv.y=1.-uv.y;
    p=origin + right*w*leafCard.x + up*ground + lift*h*leafCard.y;
    float terrain=texture2D(relief,(p.xz+4610.)/9216.).r;
    p.y+=clamp(terrain-origin.y,-.7,.7)*mix(.63,1.,above);
    p.y+=above*.023;
    p.x += h*uv.y*uv.y*(.21*wind+.18*sc.x)*(1.-bed);
    p.z += h*uv.y*uv.y*(.06*wind+.09*sc.y)*(1.-bed);
    vFx.x = 4. + (spec==0. || spec==3. ? 0.: (bed>.5?3.:(density<.28?2.:1.)));
    vFx.y = visibility;
    vFx.z = density;
    vFx.w = above;
    vColor = mix(vec3(.83,.9,1.),vec3(1.14,1.06,.86),variant.x)*
      mix(vec3(.39,.62,.85),vec3(1.06,1.03,1.04),sun);
    if (dist<28.) {
      float gust = 0.;
      vec2 push=vec2(0.);
      for(int k=1;k<7;k++){
        vec4 a=uWake[k-1], b=uWake[k];
        vec3 seg=b.xyz-a.xyz;
        float blend=clamp(dot(origin-a.xyz,seg)/max(.0001,dot(seg,seg)),0.,1.);
        vec4 track=mix(a,b,blend);
        vec3 between=origin-track.xyz;
        float envelope=1.-smoothstep(.45,3.4+1.4*track.w,length(between.xz));
        envelope *= (1.-smoothstep(1.4,7.,abs(between.y))) * track.w;
        envelope *= (1.-smoothstep(1.5,6.,float(k-1)+blend));
        if(envelope>gust){
          gust=envelope;
          push=between.xz/max(.33,length(between.xz));
        }
      }
      p.xz+=push*(h*gust*uv.y);
      p.y-=gust*h*.49*uv.y;
      vColor*=1.-gust*.32;
      vec3 riderDelta=origin-uWake[0].xyz;
      vec2 occluded=riderDelta.xz+riderDelta.y*.79;
      vColor*=1.-.38*exp(-dot(occluded,occluded)/1.73-abs(riderDelta.y)*.38);
    }
    float canopyShade=texture2D(treeCover,(origin.xz+4610.)/9216.).r;
    vColor*=mix(vec3(1.),vec3(.49,.62,.79),max(canopyShade*.7,1.-contactShadow(p,.00013)));
    vColor*=.855+.115*sc.y+.14*uv.y+.049*wind;
    if(visibility<.001) {gl_Position=vec4(2.,2.,2.,1.);return;}
  #endif
  vec4 mv=viewMatrix*vec4(p,1.);
  vDist=max(0.,-mv.z);
  vec4 fog=airPath(-normalize(toward),dist,p.y);
  vAtmosphere=fog.rgb*fog.a;
  vColor*=sqrt(1.-fog.a);
  gl_Position=projectionMatrix*mv;
}
`,xy=`
varying vec3 vAtmosphere;
uniform sampler2D uAtlas;
varying vec2 vUv;
varying vec3 vColor;
varying vec4 vFx;
varying float vDist;
vec4 pigment(float cell){
  vec2 ij = vec2(mod(cell,4.),1.-floor(cell*.25));
  return texture2D(uAtlas,(ij+vUv*.97+.015)*vec2(.25,.5));
}
void main(){
    vec3 outColor;
      vec4 tex=pigment(vFx.x);
      if(vFx.w>.002){
        vec4 top=pigment(vFx.x-4.);
        if(vFx.x>4.5&&vFx.x<6.9)top=mix(top,pigment(3.),smoothstep(21.,48.,vDist));
        tex=mix(tex,top,vFx.w);
      }
      vec3 rgb=tex.rgb / max(.001,tex.a);
      #ifdef HERBS
        float cutoff = mix(.25,.095,smoothstep(6.,40.,vDist));
        float carpet=step(4.9,vFx.x)*vFx.w*smoothstep(17.,48.,vDist);
        if(vFx.x<4.5){
          vec2 edges=abs(vUv-.5);
          float tip=min(1.,2.75*vUv.y);
          float taper=1.-smoothstep(.18,.50,edges.x)*(.8-.31*tip);
          tex.a*=mix(1.,taper*(.29+.71*tip),smoothstep(5.,23.,vDist));
        }
        if (tex.a*vFx.y<cutoff+.108-.078*carpet) discard;
        if(vFx.x>4.5) {
          float flower = smoothstep(-.03,.083,rgb.b-rgb.g);
          float h=vFx.z;
          vec3 hue= h<.28 ? vec3(.81,.59,1.04) :
             (h<.59 ? vec3(1.19,.46,.63) : (h<.75 ? vec3(1.12,1.13,1.) : vec3(1.18,.76,.2)));
          rgb*=mix(vec3(1.),hue,flower);
          if(carpet>.01){
            float edge=smoothstep(.02,.5,tex.a*vFx.y);
            vec3 meadow=mix(vec3(.408,.529,.246),hue,.213);
            float cloud=smoothstep(30.,103.,vDist);
            rgb=mix(rgb,mix(meadow,rgb,.377+.46*edge-.21*cloud),carpet);
          }
        }
      #endif
      outColor=rgb*vColor;
    gl_FragColor=vec4(pow(max(vec3(.0),outColor),vec3(2.2))+vAtmosphere,1.);
  #include <colorspace_fragment>
}
`;function vy(i,e,t){let n=new Ct,s=new kn;s.setIndex(n.getIndex());for(let a in n.attributes)s.setAttribute(a,n.attributes[a]);let r=new hi(new Float32Array(t*8),8);r.setUsage(_i),s.setAttribute("root",new xn(r,4,0)),s.setAttribute("variant",new xn(r,4,4)),s.instanceCount=0;let o=new Je(s,e);return o.name="\u8349\u7538",o.frustumCulled=!1,i.add(o),{mesh:o,buffer:r,publish(a){s.instanceCount=a,o.visible=a>0,a&&(r.clearUpdateRanges(),r.addUpdateRange(0,a*8),r.needsUpdate=!0)},dispose(){i.remove(o),s.dispose()}}}var nl=[[12,30,33,0],[12,25,42,1],[24,14,103,3],[24,18,202,4],[48,19,350,5]];function yy(i,e,t,n){let[s,r,,o]=nl[e],a=St(Math.imul(t,3272800465)^Math.imul(n,2602814467)^Math.imul(o,998201)),h=[],l=o===0||o===3,u=[.76,.75,0,1.14,1.31,3.68][o],f=o===1?.029:o===4?.009:0;for(let c=0;c<r*r;c++){let d=(t+(c%r+a())/r)*s,g=(n+((c/r|0)+a())/r)*s,v=i.height(d,g);if(v<.27+a()*.53||v>725)continue;let m=i.flower(d,g,v);if(!l&&a()>m*.97+f)continue;let x=i.forest(d,g,v);if(a()<x*.69||i.slope(d,g)>(o>=3?.52:.72))continue;let y=.85+.1*Math.sin(d*.41+g*.648)+.06*Math.cos(g*.143-d*.6),w=u*(.66+a()*.86)*y*(v<2.1?.31+.69*Math.min(1,v/1.72):1),_=i.shade(d,g)*(1-.48*x),b=l?m:a()<(o>=4?.091:.146)?a():i.flowerHue(d,g)+.146*(o>=4?1:.62)*(a()-.5)+.057*Math.cos(.18*d+.394*g+Math.sin(g*.119)*1.76);h.push(d,v,g,w,a(),_,o,b)}return new Float32Array(h)}function $d(i,e){let t=Go(e),n=Xd(i,e,t.rider),s=new Ot(e.assets["flora.webp"]);s.premultiplyAlpha=!0,s.needsUpdate=!0;let r={...Er(i).uniforms,...i.userData.weather,uTime:{value:0},uAtlas:{value:s},uField:{value:1},uBlades:{value:0},treeCover:{value:t.texture},relief:{value:i.userData.relief},uWake:{value:n.path}},o=Zd(i,e,t),a=Jd(i,e,r),h=new Ke({uniforms:r,defines:{HERBS:1},vertexShader:gy,fragmentShader:xy,side:lt}),l=vy(i,h,25e4),u=nl.map(()=>new Map),f=1e8,c=1e8,d=1e8,g=-1;function v(y,w,_){let b=0,S=l.buffer.array;for(let p=0;p<nl.length;p++){let[M,,E]=nl[p],T=E*r.uField.value,A=Math.ceil(T/M)+1,I=u[p],P=Math.floor(y/M),C=Math.floor(_/M),D=T+M*.8+10;for(let F=P-A;F<=P+A;F++)for(let z=C-A;z<=C+A;z++){let W=(F+.5)*M,O=(z+.5)*M;if((W-y)**2+(O-_)**2+(e.height(W,O)-w)**2>D**2)continue;let B=F*1e5+z,q=I.get(B);if(q||(q={i:F,j:z,data:yy(e,p,F,z)},I.set(B,q)),b+q.data.length>S.length)break;S.set(q.data,b),b+=q.data.length}for(let[F,z]of I)(Math.abs(P-z.i)>A+1||Math.abs(C-z.j)>A+1)&&I.delete(F)}l.publish(b/8)}function m(y,w,_,b=2){n.update(y,w,b,_),r.uTime.value=y,o.update(y,_,b),a.update(_,b),r.uBlades.value=[0,14,19][b],r.uField.value=[.53,.76,1][b];let{x:S,y:p,z:M}=_.position;((S-f)**2+(M-c)**2+(p-d)**2>64||b!==g)&&(v(S,p,M),f=S,d=p,c=M,g=b)}function x(){o.dispose(),a.dispose(),l.dispose(),n.dispose(),h.dispose(),s.dispose(),u.forEach(y=>y.clear())}return{update:m,dispose:x}}var qs=[0,187,324,513,598,719,831,862,1082,1163,1412,1572,1625,1800].map(i=>i/30),Kd=[24.62,30.68];var Xs=()=>new k;function jd(i){let e=0;for(;e<qs.length-2&&qs[e+1]<=i+1e-6;)e++;return e}function Qd(i,e,t,n){let s=i.film,r=jd(s),o=he(qs[r],qs[r+1],s),a=2.7+.36*Math.cos(s),h=.16+.34*Math.sin(s*1.13),l=-1.8-1.1*Math.cos(s*.74);switch(r){case 0:a=1.55+o*3.8,h=.12-.8*o,l=-.9-2.1*o;break;case 1:a=4.23+.55*o,h=-.513-.36*o,l=-1.87-1.74*o;break;case 2:a=2.78+2*o,h=-.8,l=-3-1.4*o;break;case 3:a=2.32,h=-.135,l=-3.49;break;case 4:a=1.8,h=-1.49,l=-5.44;break;case 5:a=2+1.7*o,h=.13-.63*o,l=-1-.2*o;break;case 6:a=3.48,h=-.26,l=-1.28;break;case 7:a=2.3+7*o,h=-1-3.8*o,l=-2-7.3*o;break;case 8:a=3.11,h=-2.8,l=-10;break;case 9:a=1.03,h=-.35-.53*o,l=-1.99-.66*o;break;case 10:a=3.4+o*1.2,h=-.56-o,l=-3.6-o*6.3;break;case 11:a=2.17-.08*o,h=-.19-o*.09,l=-1.22;break;case 12:a=1.75+o*.17,h=-.61-.42*o,l=-2.49-1.84*o;break}e.copy(i.p).addScaledVector(t,a).addScaledVector(n,l*Math.cos(i.glide)),e.y+=h+l*Math.sin(i.glide)}function ep(i,e,t,n,s,r,o){let a=Xs(),h=Xs(),l=Xs(),u=Xs(),f=Xs(),c=Xs(),d=Xs().set(0,0,-1),g=new un;function v(m,x){return m.portraitCenter?m.portraitCenter(x):m.root.localToWorld(x.set(0,1.1,-.72))}return function(x){let y=x.film,w=x.p,_=jd(y),b=y-qs[_],S=Qe(b/(qs[_+1]-qs[_])),p=S*S*(3-2*S);h.copy(o).multiplyScalar(Math.cos(x.glide)),h.y=Math.sin(x.glide),a.crossVectors(r,h),v(i,l),v(e,u);let M=0,E=0,T=0,A=42,I=0,P=0,C=(O,B,q,se,ae=0,N=0)=>{n.copy(O).addScaledVector(r,B).addScaledVector(a,q).addScaledVector(h,se),s.copy(O),M=ae,E=N},D=(O,B,q,se=0,ae=0)=>{f.copy(w),f.y+=1,C(f,O,B,q,se,ae)};switch(_){case 0:{let O=he(.04,1.956,b),B=he(1.3,6.62,b);D(1.41+2.8*B,1.16+5.3*(1-O)+7.1*B,-2.57-33*B,-.24+.39*B,-2.8*(1-O)+.26*O-.32*B),A=51+5*O-12*B,T=.029-.111*B;break}case 1:C(u,1.01+.08*p,-.049-.04*p,.027-.396*he(2.545,4.63,b),-.28-.076*p,-.09+.034*p),T=-.034+.062*p,A=25.8,I=.51;break;case 2:D(.74-5.9*p,2.319+7.92*p,-5.964-54*p,-.24+.13*p,.43-.42*p),A=47-6*p,T=-.381+.221*p;break;case 3:{let O=he(.22,1.2,b),B=he(1.47,2.77,b);f.lerpVectors(l,u,O),C(f,-.195+.125*O,.09-.11*O-.24*B,1.12+1.98*O-2.36*B,.46-.59*O-.26*B,-.04+.18*O+1.24*B),A=28+6*O,T=.134-.26*p,I=.78-.3*O;break}case 4:{n.set(232-S*1,1.27+.14*p,542-228*S),s.copy(w),M=-.565+1.736*S,E=.416+.076*p,A=23.1;break}case 5:{let O=he(.05,1.55,b);D(.52+p*2.26,1.41+.44*O+1.7*p,-2.21-2.11*O-5.88*p,-.32+.113*p,-.88*(1-O)+.21*O+.59*Math.sin(O*3.14)),A=54+3.4*Math.sin(p*Math.PI),T=-.12+.22*p,P=.72;break}case 6:C(u,-.975,-.058,.27+.07*p,.213,-.21+.1*p),A=26,T=-.038,I=.72;break;case 7:{let O=he(1.25,7.79,b),B=he(.6,3.9,b);D(3.4-15*O,6.45-5.33*B+19*O,-9-101*O,-.23+.21*B,-.024+.23*B-.2*O),A=52-12*O,T=.29-.38*p,P=.86;break}case 8:D(113+31*p,49+18*p,-39+24*p,-.89+1.78*S,-.74+1.21*S),A=31,T=.096;break;case 9:{let O=he(0,2.17,b),B=he(.17,2.71,b),q=he(.3,4.67,b),se=-.42+2.22*B+.17*Math.sin(p*6.28),ae=.91+2.55*O+2.52*q;C(l,Math.sin(se)*ae,.017+.21*O-.31*p,Math.cos(se)*ae,-.06+.49*O-.21*p,.064+.25*O+.076*p),A=27.5+11.6*O,T=.17-.27*O+.095*p,I=.77-.57*O-.2*q;break}case 10:D(6.51-3.29*p,-1.43+.62*p,-2.04+2.28*p,.35-.2*p,.24-.18*p),A=36-4.4*p,T=.166-.11*p;break;case 11:C(l,-.336+.033*p,-.026-.017*p,.692-.041*p,.307+.07*p,.053-.121*p),A=27.3,T=-.134+.079*p,I=.8;break;case 12:D(-.61+15.4*p,-2.08+7.31*he(.47,5.59,b),4.7+8.7*p-9.51*he(1.64,6.1,b),.2-.194*p,.106+.11*p),A=45+4*p,T=.015-.152*p;break}let F=t.aspect,z=Math.tan(A*Math.PI/360),W=Math.min(1.14,z*Math.max(1,2.238/F));return c.set(M*Math.min(2.238*z,W*F),E*z,-1).normalize(),g.setFromUnitVectors(c,d),x.focusDistance=n.distanceTo(s),x.aperture=I,x.impact=P,x.shot=_,[Math.atan(W)*360/Math.PI,T,g]}}var fi=[["\u5F52\u4E91\u5DDD",125,2600,170,-.36,-.177,"\u4E24\u6C34\u5206\u6D41\uFF0C\u6CB3\u8C37\u5411\u5317\u5EF6\u4F38"],["\u7167\u82B1\u539F",-350,1020,-1.85,.093,-.097,"\u63A0\u8FC7\u7E41\u82B1\uFF0C\u6CBF\u5761\u98DE\u5411\u6E56\u9762"],["\u660E\u955C\u6E56",138,390,2.4,-.38,-.038,"\u8D34\u6C34\u800C\u884C\uFF0C\u671B\u89C1\u96EA\u5C71\u5012\u5F71"],["\u70DF\u841D\u6DA7",113,-1457,138,.258,-.236,"\u4E09\u6298\u98DE\u7011\uFF0C\u677E\u5F71\u5165\u9752\u6F6D"],["\u4E07\u4EDE\u96EA",-3050,-3e3,1530,-.09,-.15,"\u6CBF\u7740\u96EA\u810A\u98DE\u5411\u5317\u65B9"],["\u5929\u5916\u5929",1500,-2550,1590,-.67,-.24,"\u4E91\u6D77\u4E4B\u4E0A\uFF0C\u7FA4\u5CF0\u5982\u5C9B"],["\u6843\u6EAA\u6E21",...qc(0,73),2.3,Ir,-.151,"\u6CBF\u6EAA\u5411\u524D\uFF0C\u7A7F\u8FC7\u77F3\u62F1\u4E0E\u6843\u82B1"],["\u9752\u5C9A\u6CFD",2260,1900,74,.25,-.12,"\u7FA4\u5C71\u73AF\u6E56\uFF0C\u4E00\u6C34\u78A7\u4E8E\u5929"]],ui=(...i)=>new k(...i),Ys=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),tp=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),_y=[[95,133,2650],[-124,168,2260],[-188,221,1920],[-18,212,1540],[61,116,1030],[182,21,610],[161,21.5,235],[-102,116,-60],[-214,148,-376],[-166,185,-642],[-67,249,-926],[-72,315,-1210],[91,352,-1552],[327,467,-1830],[470,617,-2080],[700,849,-2360]],np=new Wi(_y.map(i=>ui(...i)),!1,"catmullrom",.46),kh=i=>np.getPoint(Qe(i/60));function ip(i,e,t,n){let s=ui(),r=ui(),o=ui(),a=ui(),h=ui(),l=ui(),u=ui(),f=ep(e,t,n,u,o,a,h),c={p:s,v:r,heading:0,pitch:0,look:0,roll:0,boost:0,flight:0,dive:0,hover:0,light:!1,auto:!1,paired:!1,speed:0,clock:0,film:null,burst:10,pulse:0,zoom:1,takeoff:0,fp:!1,photo:null,shake:!0,gold:!1,mark:-1,found:new Set,spin:0,glide:0,orbitX:0,orbitY:0,watch:!1,recenter:!1},d=ui(),g=(T,A,I=s.y)=>{let P=i.height?i.height(T,A):i.ground(T,A),C=Math.max(0,P),D=(i.slope&&P>-.47?he(.14,.91,i.slope(T,A)):0)*(.66+11.04*he(-.47,27,P));return Sd(T,A,I,C+1.05+Math.max(D,i.forest(T,A)*13.2))};function v(T,A=null){let[,I,P,C,D,F]=A||fi[T];c.heading=c.look=D,c.pitch=F,c.auto=!1,c.film=c.photo=null,c.speed=c.boost=c.roll=c.spin=c.glide=c.takeoff=c.dive=c.pulse=0,c.flight=c.hover=+c.light,c.burst=10,c.fp=!1,c.zoom=1,c.orbitX=c.orbitY=0,c.watch=c.recenter=!1,s.set(I,C<0?i.ground(I,P)-C:C,P),s.y=Math.max(s.y,g(I,P)),s.y=Jc(s),r.set(0,0,0)}function m(){v(0),c.light=!0,c.flight=c.dive=1,c.hover=0,c.film=0,c.burst=10}function x(){c.film=null,c.auto=!1,c.takeoff=0,c.look=c.heading,c.pitch=-.155,r.copy(h).multiplyScalar(26)}function y(T,A){c.orbitX=tp(0,c.orbitX+T),c.orbitY=Qe(c.orbitY+A,-1.41-c.pitch,1.34-c.pitch)}function w(T,A){c.photo?(c.photo.yaw+=T,c.photo.pitch=Qe(c.photo.pitch+A,-1.48,1.48)):((T||A)&&(c.recenter=!0),c.look+=T,c.pitch=Qe(c.pitch+A,-1.43,1.26))}function _(T){let A=c.film=Math.min(60,c.film+T),I=np.getTangent(A/60);s.copy(kh(A)),s.y=Math.max(s.y,g(s.x,s.z)),r.copy(I).multiplyScalar(kh(A+.05).distanceTo(kh(A-.05))*10),c.heading=c.look=Math.atan2(I.x,-I.z),c.glide=Math.asin(I.y),c.roll=.53*Math.sin(A*.74)*Math.cos(A*.24),c.speed=r.length(),c.boost=.045+.91*he(24.18,24.91,A)*(1-he(26.7,27.7,A))+.95*he(30.1,31,A)*(1-he(34,36.06,A));for(let P of Kd)A>=P&&A-T<P+1e-7&&(c.burst=A-P);c.pulse=Math.max(0,1-c.burst/.425)**1.85}function b(T,A,I){let P=ce=>+A.has(ce),C=P("ArrowRight")-P("ArrowLeft");w(C*T*1.68,(P("ArrowUp")-P("ArrowDown"))*T*1.14);let D=P("Space")-Math.max(P("KeyC"),P("ControlLeft")),F=!!(P("ShiftLeft")||P("ShiftRight")||P("Boost")),z=Qe(P("KeyD")-P("KeyA")+I.x,-1,1),W=Qe(P("KeyW")-P("KeyS")+I.y,-1,1);!W&&(c.auto||F&&!D&&!z)&&(W=1),!c.watch&&(c.speed>1.2||W||z||D||c.recenter||c.fp)&&(c.recenter=!0,c.orbitX=Ys(c.orbitX,0,6.8,T),c.orbitY=Ys(c.orbitY,0,6.8,T),Math.abs(c.orbitX)+Math.abs(c.orbitY)<7e-4&&(c.orbitX=c.orbitY=0,c.recenter=!1)),F&&c.takeoff===0&&(c.burst=0),c.takeoff=+F,c.boost=Ys(c.boost,+F,F?9.5:5.2,T),c.pulse=Math.max(0,1-c.burst/.46)**1.67;let O=tp(c.heading,c.look);c.heading+=O*(1-Math.exp(-T*10)),c.roll=Ys(c.roll,Qe(-O*2.36-z*.56,-1,1),7.9,T);let B=c.heading,q=Qe(c.pitch+.158,-1.31,1.26),se=D||Math.sin(q)*W,ae=W*Math.cos(q);o.set(Math.sin(B)*ae+Math.cos(B)*z,se,-Math.cos(B)*ae+Math.sin(B)*z),o.lengthSq()>1&&o.normalize();let N=(c.light?60:36)+(c.light?137:116)*c.boost,G=s.y-i.ground(s.x,s.z);o.multiplyScalar(N*(.53+.47*Math.max(c.boost,he(1,18,G),Math.abs(D)))),r.lerp(o,1-Math.exp(-T*(F?10.8:6.3))),d.copy(s),s.addScaledVector(r,T);let ne=g(s.x,s.z);for(let ce=1;ce<=9;ce++){let ee=ce*.038;ne=Math.max(ne,g(s.x+r.x*ee,s.z+r.z*ee)-ee*(6+ee*N*.59))}s.y<ne&&(s.y=ne,r.y=Math.max(r.y,0)),wd(s,r,d),s.y=Math.min(3690,s.y),s.y===3690&&(r.y=Math.min(0,r.y)),c.speed=r.length(),c.glide=Ys(c.glide,Qe(Math.atan2(r.y,Math.hypot(r.x,r.z)+7),-.8,.8),6,T)}function S(){let T=c.photo;if(T){if(T.close){c.photo=T.wide;return}c.photo={wide:T,close:!0,yaw:e.faceAngle()+Math.PI+.33,pitch:-.055,dist:1.56,fov:25.5,hide:!1}}}function p(T,A,I,P=0,C=0){o.copy(s),o.y+=1+C;let D=ui(Math.sin(T)*Math.cos(A),Math.sin(A),-Math.cos(T)*Math.cos(A));o.addScaledVector(a,P),u.copy(o).addScaledVector(D,-I)}function M(T,A){let I=c.heading;h.set(Math.sin(I),0,-Math.cos(I)),a.set(Math.cos(I),0,Math.sin(I));let P=Qe(c.speed/96)**.65;e.root.position.copy(s);let C=c.hover;e.root.position.y+=.048*Math.sin(T*2.7)*(1-C)+C*(.105+.087*Math.sin(T*1.93)),e.root.rotation.set(c.glide*(.45+.55*c.dive)*(1-.77*C),-I+(1-P)*.245*(1-c.flight)+C*(.5+.037*Math.sin(T*1.1)),c.roll*.52-.047*C,"YXZ"),e.root.visible=!c.fp&&!c.photo?.hide,e.update(T,A,c.flight,P,c.roll,c.dive);let D=c.paired||c.film!==null;if(t.root.visible=D&&!c.photo?.hide,D){let B=t.root.position;if(c.film!==null)Qd(c,B,a,h);else{let q=4+.82*Math.sin(T*.78);B.copy(s).addScaledVector(a,4.1+.54*Math.sin(T*.46)).addScaledVector(h,q),B.y+=.45+.64*Math.sin(T*1.17)+q*Math.sin(c.glide)}B.y=Math.max(g(B.x,B.z,B.y),B.y),B.y=Jc(B),t.root.rotation.copy(e.root.rotation),t.update(T+.4,A,c.flight,P,c.roll*.86,c.dive)}let F=c.shake?Math.sin(Math.PI*he(.08,.47,c.burst)):0,z=53+4*P+15*c.boost+4*c.pulse+7*F,W=c.roll*.084,O=null;if(c.impact=1,c.aperture=0,c.shot=-1,c.photo)p(c.photo.yaw,c.photo.pitch,c.photo.dist),c.photo.close&&(u.sub(o),e.portraitCenter(o),u.add(o),c.focusDistance=c.photo.dist,c.aperture=.91),z=c.photo.fov,W=0;else if(c.film!==null)[z,W,O]=f(c);else if(c.fp){u.copy(s),u.y+=1.14;let B=c.pitch+.125;o.copy(u).add(ui(Math.sin(I)*Math.cos(B),Math.sin(B),-Math.cos(I)*Math.cos(B))),z+=12}else{let B=c.zoom*(6.34-.88*c.dive-.39*C+.47*P+1.02*c.boost+.64*F),q=1-he(.027,1,Math.abs(c.orbitX)+Math.abs(c.orbitY)*.78);p(c.look+c.orbitX,Qe(c.pitch+c.orbitY-.088*c.dive*q,-1.49,1.39),B,(.075+.66*c.dive)*q,(.5+.05*P+.018*C+.17*c.dive)*(.29+.71*q))}if(u.y=Math.max(u.y,i.ground(u.x,u.z)+.67),!c.photo&&!c.fp&&c.film===null)for(let B=.1;B<1;B+=.1)l.lerpVectors(o,u,B),u.y+=Math.max(0,(i.ground(l.x,l.z)+.47-l.y)/B);if(Ci(s.x,s.z)&&c.film===null&&!c.fp){for(let B=.045;B<=1;B+=.035)if(l.lerpVectors(o,u,B),Td(l.x,l.y,l.z)){u.lerpVectors(o,u,Math.max(.03,B-.046));break}}if(c.shake&&!c.photo&&c.impact>0){let B=.026*c.pulse+.006*c.boost+.048*F*F;u.y+=B*Math.sin(T*87),u.x+=B*Math.sin(T*77)}n.position.copy(u),n.lookAt(o),n.rotateZ(W),O&&n.quaternion.multiply(O),n.fov=z+(!O&&n.aspect<1?12:0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function E(T,A,I){if(!c.photo){if(c.clock+=T,c.burst+=T,c.flight=Ys(c.flight,+c.light,7.8,T),c.film!==null)_(T);else if(T>.017&&Ci(s.x,s.z)){let z=Math.ceil(T*60);for(let W=0;W<z;W++)b(T/z,A,I)}else b(T,A,I);let P=Math.hypot(r.x,r.z),C=Math.sin(c.heading)*r.x-Math.cos(c.heading)*r.z,D=c.film!==null?1:he(2,16,P)*he(-.83,.07,C/Math.max(.01,P)),F=c.flight*D;c.dive=Ys(c.dive,F,F>c.dive?11:8.7,T),c.dive<2e-4&&(c.dive=0),c.hover=Qe(c.flight-c.dive)}M(c.clock,c.photo?0:T)}return v(0),Object.assign(c,{step:E,jump:v,begin:m,stop:x,aim:w,swivel:y,safe:g,portrait:S})}var sp=new k(0,0,1),My=`
uniform vec4 plume;
uniform float flow, layer;
varying vec3 curve, viewP;
varying vec2 radial;
void main(){
 float u=uv.x*6.2831853;
 float s=uv.y;
 vec2 p=vec2(cos(u),sin(u));
 float d=sin(u*5.-3.*s+flow*8.)*.018+sin(u*3.-s*5.-flow*3.)*.029;
 float ripple=sin(u*19.+flow*9.-s*4.)*.012+sin(u*32.-flow*13.)*.009;
 float ridge=smoothstep(.06,.69,s);
 float r=(.045+.865*pow(s,.84)+.143*ridge-.092*smoothstep(.61,.92,s))*plume.z;
 float curl=sin(u*7.-flow*5.)*.24+sin(u*13.+flow*7.8)*.15;
 float z=plume.x+plume.y*s+plume.y*(.046*d+.076*curl)*s*s;
 vec3 p3=vec3(p*r*(1.+d+ripple*s*s),z);
 vec4 q=modelViewMatrix*vec4(p3,1.);
 radial=(modelViewMatrix*vec4(p,0.,0.)).xy;
 curve=vec3(p,s);
 viewP=q.xyz;
 gl_Position=projectionMatrix*q;
}`,by=`
uniform vec4 plume;
uniform sampler2D sceneColor, turbulence;
uniform vec3 tint;
uniform float flow,layer;
varying vec3 curve,viewP;
varying vec2 radial;
float sq(float x){return x*x;}
float puff(vec2 p){return texture2D(turbulence,p*(1./256.)).r;}
void main(){
 float u=curve.z;
 vec2 axis=normalize(curve.xy);
 float advance=u-flow*2.75;
 float n=puff(axis*4.+advance*vec2(1.,-3.2))-.5;
 float w=puff(axis*13.+vec2(advance*6.,n*4.))-0.5;
 float t=puff(axis*35.+vec2(advance*11.,n*5.+w))-.5;
 float d=puff(axis*91.+vec2(advance*21.,n*6.+t))-.5;
 float roll=n*.168+w*.081+t*.046+d*.027;
 float lip=.679+roll;
 float cap=1.-smoothstep(.012,.256,u-lip);
 float wave=exp(-sq((u-lip)*29.))*.36+exp(-sq((u-lip)*9.))*.65;
 float dense=exp(-sq((u-lip+.192)*3.4))*smoothstep(.04,.51,u);
 float jet=smoothstep(.35,.87,puff(axis*36.+(n+w)*2.1+advance*.56));
 float filaments=exp(-sq((u-lip+.076)*2.9))*jet;
 float run=fract(u*1.71-flow*3.51+n*.063+w*.041);
 float sweep=exp(-sq((run-.52)*29.));
 float thin=exp(-sq((u-.329-n*.017)*75.));
 float rim=exp(-sq((u-.667-n*.021-w*.011)*97.));
 float visible=smoothstep(.21,.91,-viewP.z)*(1.-smoothstep(.88,1.,u));
 float low=smoothstep(.035,.27,u);
 float veil=(dense*(.398+n*.39+w*.48+t*.24+d*.14)+.254*wave+.31*filaments)*cap;
 veil*=smoothstep(.1,.47,u);
 vec3 N=normalize(cross(dFdx(viewP),dFdy(viewP)));
 float grazing=1.-abs(dot(N,normalize(viewP)));
 float crest=(.61*sweep+.71*thin+.34*wave)*(.51+.24*(n+w)+.59*jet)+rim*.71;
 float opacity=clamp((veil*(.94+.79*grazing)+.52*crest)*plume.w,0.,.85)*visible*low;
 if(opacity<.002)discard;
 vec2 dim=vec2(textureSize(sceneColor,0));
 vec2 st=gl_FragCoord.xy/dim;
 float optical=(.005+.027*wave+.021*thin+.011*sweep)*plume.w;
 vec2 dir=radial*dim.y/dim;
 vec3 back=texture2D(sceneColor,st-dir*optical).rgb;
 vec3 shade=mix(vec3(.26,.382,.483),vec3(.884,.931,.993),.65+axis.y*.37+.51*n);
 // Refract the unlit slipstream separately from the luminous pressure ridges.
 vec3 color=mix(back,shade,clamp(.23+veil*.7+grazing*.21,.0,.91));
 color+=(vec3(.699,.63,.46)+tint*.51)*crest*.814;
 color+=tint*.149*(jet+.4*sweep)*smoothstep(.09,.56,u);
 gl_FragColor=vec4(color,opacity);
}`;function Sy(i,e,t){if(t===2)return[-.64,3.94+.6*Math.sin(i*7),1.39+.24*Math.cos(i*6.3),.289*e*he(.174,.52,i)];let n=i-t*.156,s=Qe(n/.36),r=-1.26+t*.48+1.51*s+Math.max(0,n-.197)**2*145,o=.71+he(.02,.238,n)*(3.34-t*.81),a=.22+he(.012,.218,n)*1.92+he(.19,.405,n)*3.65,h=he(.005,.068,n)*(1-he(.225,.495,n))*(t?.546:.96);return[r,o,a*(1-.13*t),h]}function wy(){let i=new Uint8Array(65536),e=9327181;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new zt(i,256,256,bn);return t.wrapS=t.wrapT=sn,t.magFilter=ot,t.generateMipmaps=!0,t.minFilter=on,t.needsUpdate=!0,t}function Ty(i){let e=new li(new Ct(1,1,39,2),new Ke({uniforms:i,side:lt,transparent:!0,forceSinglePass:!0,blending:Es,depthWrite:!1,vertexShader:`
    uniform float flow,layer;
    uniform vec4 plume;
    varying vec3 w;
    void main(){
      float i=float(gl_InstanceID),arc=i*2.3999632,seed=fract(arc*.4187);
      float s=uv.x, width=uv.y*2.-1.;
      float h=fract(flow*(1.64+.81*seed)-i*.717);
      float twist=sin(arc+flow*4.9)*.146;
      float dx=(s-.47)*(.58+.36*seed);
      float k=h+dx;
      float a=arc+twist*cos(k*4.+flow*2.3)+k*(.55+.36*seed)*(seed>.5?1.:-1.);
      float wave=.04*sin(11.*k+arc-flow*9.5);
      float r=plume.z*(.25+.97*k+wave+sin(i*17.)*.055);
      float z=plume.x+plume.y*(.24+1.05*k+.19*k*k);
      vec3 p=vec3(cos(a)*r,sin(a)*r,z);
      float taper=sin(s*3.141593);
      float b=width*(.018+.059*seed)*taper*plume.z;
      p+=vec3(-sin(a),cos(a),.1)*b;
      vec4 q=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*q;
      float life=smoothstep(.045,.31,k)*(1.-smoothstep(.67,1.3,k))*sin(3.14159*h);
      w=vec3(width,taper*life*smoothstep(.36,1.38,-q.z),seed);
    }`,fragmentShader:`
    uniform vec3 tint;
    uniform vec4 plume;
    varying vec3 w;
    void main(){
      float e=exp(-w.x*w.x*4.)*.28+exp(-w.x*w.x*78.)*.84;
      gl_FragColor=vec4(mix(tint,vec3(.92,1.,1.08),w.z),plume.w*w.y*e*.73);
    }`}),24);return e.frustumCulled=!1,e.renderOrder=-1,e}function Vh(i){let e=new Zn,t=new k,n=new Ct(1,1,176,42),s={value:null},r={value:wy()},o={value:new k},a=Array.from({length:3},(h,l)=>{let u=new Ke({uniforms:{plume:{value:new nt},flow:{value:0},layer:{value:l},sceneColor:s,turbulence:r,tint:o},vertexShader:My,fragmentShader:by,transparent:!0,depthWrite:!1,side:lt,forceSinglePass:!0}),f=new Je(n,u);return f.frustumCulled=!1,f.renderOrder=-5+l,l!==1&&f.add(Ty(u.uniforms)),e.add(f),f});return i.add(e),i.userData.condensation={group:e,texture:s},function(l,u,f,c){let d=c?.speed||0,g=(c?.boost||0)*he(76,151,d),v=(c?.film!=null||c?.takeoff||f<.71)&&!c?.fp&&!c?.photo?.hide;if(e.visible=v&&(f<.67||g>.018),!!e.visible){o.value.set(...c.gold?[1.48,.61,.21]:[.106,.69,1.13]),d>1?t.copy(c.v).normalize().negate():t.copy(sp).applyQuaternion(u),e.quaternion.setFromUnitVectors(sp,t),e.position.copy(l),e.position.y+=.9;for(let m=0;m<a.length;m++){let x=a[m],y=x.material.uniforms,w=Sy(f,g,m);x.visible=w[3]>.001,y.plume.value.set(...w),y.flow.value=c.clock+m*.716}}}}var Di=()=>new k,il={transparent:!0,depthTest:!0,depthWrite:!1,blending:Es,side:lt,forceSinglePass:!0};function Ay(i,e){let t=new Ct(1,1,90,8),n=new Ke({...il,uniforms:e,vertexShader:`
   uniform float clock;
   varying vec3 u;
   void main(){
     float id=float(gl_InstanceID), k=uv.x, edge=uv.y*2.-1.;
     float w=mod(id,2.), h=clock*(1.56-.137*id)+id*2.621;
     float arc=k*(4.3+.27*id)+h;
     float tap=sin(k*3.141592);
     float r=.188+.47*k+.071*sin(arc*2.+id);
     float y=.016-.19*tap+.16*sin(arc+.8*id)+k*k*(.13+.24*w)+.074*sin(h);
     float width=mix(.039,.012,w)*pow(max(.0001,tap),.65)*edge;
     r+=width*.8;
     vec3 p=vec3(cos(arc)*r,y+width,sin(arc)*r)+vec3(0.,.045,0.);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     u=vec3(edge,tap,id);
   }`,fragmentShader:`
    varying vec3 u;
    uniform vec3 tint;
    uniform float still,clock;
    void main(){
      float core=exp(-45.*u.x*u.x), edge=exp(-2.7*u.x*u.x);
      float shine=.56+.36*cos(3.2*clock+u.z+u.y*4.);
      gl_FragColor=vec4(tint+core*vec3(.23,.51,.63),(.44*edge+.98*core)*shine*still*u.y);
    }`}),s=new li(t,n,5);return s.frustumCulled=!1,i.add(s),s}function Gh(i,e=!1){let n=e?8:14,s=121*n*2,r=new ct,o=new Gt(new Float32Array(3*s),3),a=[],h=[];for(let C=0;C<n;C++)for(let D=0;D<121;D++){let F=(C*121+D)*2;a.push(-1,D/120,C,1,D/120,C),D>0&&h.push(F-2,F-1,F,F,F-1,F+1)}r.setAttribute("position",o),r.setAttribute("strip",new Ye(a,3)),r.setIndex(h);let l={speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new k(...e?[.4,.69,1]:[.018,.41,1.65])},amp:{value:1}},u=Ay(i,l),f=new Je(r,new Ke({...il,uniforms:l,vertexShader:`
   attribute vec3 strip;varying vec3 u;
   void main(){u=strip;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`
   varying vec3 u;uniform vec3 tint;uniform float strength,clock,amp,speed;
   void main(){
     float x=abs(u.x),y=u.y,id=u.z;
     float fade=(1.-smoothstep(.044,.99,y))*smoothstep(-.03,.021,y);
     fade*=1.-smoothstep(.2,.94,y)*.32;
     float alpha=exp(-x*x*(id<.5?4.:2.7));
     float axial=y*2.45-clock*2.61;
     float pitch=clock*8.3-76.*y+id;
     float fire=sin(35.*axial+sin(pitch*1.17)+u.x*3.1+.83*id);
     float noise=sin(124.*y-clock*19.+id+u.x*2.)*.12+sin(47.*y-clock*12.+u.x+id)*.14+.93;
     float shear=sin(6.2831*axial+1.94*id+u.x*.877+fire*.16);
     float wave=max(0.,sin(pitch-.91*fire+.693*u.x));
     float jet=speed*smoothstep(.0,.036,y);
     noise*=1.+jet*(.15*shear+.19*fire+.26*wave*wave-.12);
     vec3 col=tint*.64+vec3(.24,.47,.52)*(1.-x);
     if(id<.5){
       col=tint*(.58-.164*jet);
       alpha*=1.-jet*(.13+.13*shear);
     }
     else if(id<1.5)col=mix(tint*.75,vec3(1.18,2.,2.8),(.24+.48*noise)*(1.-x));
     else if(id<3.5)col=tint*(.39+.17*jet*shear);
     else if(id>9.5){
       float pulse=pow(max(.0,sin(12.6*axial+id*3.73)),3.);
       fade*=jet*max(0.,.2+.61*pulse+.25*shear);
       col=mix(tint,vec3(1.09,1.81,2.03),.44*wave);
     }
     else {
       float turn=sin(id*4.1+y*10.-2.*clock);
       fade*=.11+.54*turn*turn+jet*(.21+.225*wave);
       col=mix(tint,vec3(1.33,1.69,1.85),.39*abs(sin(id)));
     }
     gl_FragColor=vec4(col*noise,alpha*fade*strength*amp);
   }`}));f.frustumCulled=!1,i.add(f);let c=new Je(new Ct(1,1),new Ke({...il,uniforms:l,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+vec3(1.,1.65,2.24)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));c.frustumCulled=!1,i.add(c);let d=new ct,g=e?23:64,v=new Gt(new Float32Array(g*3),3),m=new Gt(new Float32Array(g),1);d.setAttribute("position",v),d.setAttribute("size",m);let x=new no(d,new Ke({...il,uniforms:l,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint+vec3(.72,1.2,1.5))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));x.frustumCulled=!1,i.add(x);let y=[],w=Di(),_=Di(),b=Di(),S=Di(),p=Di(),M=Di(),E=Di(),T=Di(),A=Di(),I=Array.from({length:g},(C,D)=>[D*.61803%1,Math.sin(D*124.25),Math.sin(D*85.2+.7),Math.sin(D*87.48)]),P=Array.from({length:121},Di);return function(C,D,F,z,W,O,B,q=!0,se=!1,ae=null){let N=ae?.hover||0,G=ae?.dive??W;if(u.visible=q&&N>.015,f.visible=q&&(O>.008||G>.06||W<.96),x.visible=q&&O>.32,c.visible=!1,u.visible&&(u.position.copy(F.position),l.still.value=N),l.clock.value=C,l.speed.value=.55*B+.45*O,!q){y.length=0;return}if(e||l.tint.value.set(...se?[1.35,.58,.08]:[.018,.41,1.65]),!f.visible){y.length=0;return}let ne=F.quaternion;w.set(1,0,0).applyQuaternion(ne),_.set(0,1,0).applyQuaternion(ne),b.set(0,0,1).applyQuaternion(ne),S.copy(F.position).addScaledVector(b,.677-.371*G).addScaledVector(_,-.037+1.054*G);let ce=.22*(1-W)+.72*O+.19*B+.23*G,ee=z.position.distanceTo(F.position),ve=ae?.film,ze=he(17,63,ee);for(ve!=null&&(ce*=.52+.29*B,(ae.shot===7||ae.shot===8)&&(ze=Math.max(ze,he(30.8,31.49,ve))),[1,3,4,6,9,10,11,12].includes(ae.shot)&&(ce*=ae.shot===4?.26:.43)),l.strength.value=ce,l.amp.value=e?.76:1,G>.58&&ze>.02&&ce>.005&&(c.visible=!0,c.position.copy(F.position).addScaledVector(_,1).addScaledVector(b,-.4),c.scale.setScalar((1.4+Math.min(8,ee*.097))*ze),c.quaternion.copy(z.quaternion)),y.length&&y[0].p.distanceToSquared(S)>850&&(y.length=0),(!y.length||y[0].t<C-.006)&&y.unshift({t:C,p:S.clone()});y.length>2&&y[y.length-2].t<C-.725;)y.pop();let Se=0;for(let we=0;we<121;we++){let Pe=we/120,Re=Pe*(.372+.628*Pe),gt=C-Re*(.207+.125*G+.182*B);for(;Se+2<y.length&&y[Se+1].t>gt;)Se++;let ke=y[Se],Mt=y[Se+1]||ke;P[we].lerpVectors(ke.p,Mt.p,Qe((ke.t-gt)/Math.max(ke.t-Mt.t,.001))).addScaledVector(b,Pe*(1.96+1.35*G)),P[we].addScaledVector(w,.088*Pe*Math.sin(C*4.41-9*Pe)),P[we].y+=.124*Pe*Math.sin(C*4.7-11*Pe)}for(let we=0;we<121;we++){let Pe=we/120;A.subVectors(P[Math.min(120,we+1)],P[Math.max(0,we-1)]).normalize(),M.subVectors(z.position,P[we]),T.crossVectors(A,M).normalize(),we===0&&T.lengthSq()<.3&&T.copy(w),we!==0&&T.dot(E)<0&&T.negate(),E.copy(T);let Re=l.speed.value*he(0,.051,Pe),gt=(.078+.174*G+.072*O+.065*B)*(1+Pe*.96+ze*1.43)*(1+.109*Re*Math.sin(52*Pe-10*C));for(let ke=0;ke<n;ke++){let Mt=(ke*121+we)*2,xt=ke*2.39996-C*(1.9+ke*.088)+Pe*(6.88+ke*.913)+Math.sin(Pe*12-C*4+ke)*.34,en=.73*Math.sin(21*Pe-C*6+ke*1.321)+.26*Math.sin(15*Pe-C*3.1+ke*7),wt=ke<2?0:gt*(.64+.118*ke)*(.24+.53*Math.sin(Pe*6.1+ke)*Math.sin(Pe*6.1+ke))*(.56+.74*he(.025,.4,Pe)+Re*he(.02,.094,Pe)*(.71+.49*en)),kt=ke===0?gt*2.29:ke===1?gt*(.508-.187*Re):ke<4?gt*(.612-.19*Re):(ke>9?gt*(.067+.114*Re):.008+.0135*O+.014*Re)*(1-Pe*.61),pn=xt+Re*(1.54*en+.053*ke+3.76*Pe);p.copy(P[we]).addScaledVector(w,wt*Math.sin(pn)).addScaledVector(_,wt*Math.cos(pn)),o.setXYZ(Mt,p.x-kt*T.x,p.y-kt*T.y,p.z-kt*T.z),o.setXYZ(Mt+1,p.x+kt*T.x,p.y+kt*T.y,p.z+kt*T.z)}}if(x.visible)for(let we=0;we<g;we++){let[Pe,Re,gt,ke]=I[we],Mt=(Pe+C*(.7+O*.39+ke*.21))%1,xt=Mt*120,en=xt|0;p.lerpVectors(P[en],P[en+1],xt-en);let wt=(.44+.58*O+.46*B)*(.15+Mt*1.85);p.addScaledVector(w,Re*wt).addScaledVector(_,gt*wt+.33*Mt),v.setXYZ(we,p.x,p.y,p.z),m.setX(we,(.108+.078*ke+.136*O)*Math.sin(Mt*Math.PI)*(.76+.48*Math.sin(we+C*11)))}o.needsUpdate=v.needsUpdate=m.needsUpdate=!0}}var Ey={map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.75 2.8 2.5 1.45 2.8-.75 2 3.5-2 2v2l2 2-2 3.5-2.8-.75-2.5 1.45L14 22h-4l-.75-2.8-2.5-1.45-2.8.75-2-3.5 2-2v-2l-2-2 2-3.5 2.8.75 2.5-1.45z"/>',alt:'<path d="M2 19L12 4l10 15H2zm6-9 4 3 4-3"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',play:'<path d="M5 3v18l15-9z" fill="currentColor" stroke-width=".7"/>',blade:'<g stroke-width=".65"><path fill="currentColor" d="M21.7 2.3 19 8 9.1 16.9l-2-2L16 5z"/><path stroke="#23768a" d="m8.4 15.6 11.5-11.5"/><path d="M3 21 8 16M5 12q2 5 7 7M3 11q-.2 3 3 5l2 2q2 3 5 3M4 19l1 1m2-2-1-1" stroke-width=".94"/><path d="M2 15Q5 3 15 3M9 23q10 .4 13-13"/></g>',light:'<path fill="currentColor" stroke-width=".5" d="M2 18Q9 4 19 5L11 13l9-5Q10 18 2 18M3 22l16-10Q12 20 3 22M2 14Q6 4 16 2Q9 5 2 14"/><path d="m18 4h5m-2.5-2.5v5" stroke-width=".8"/>'},Nr=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+Ey[i]+"</svg>";var[rp,op]=qc(ks,0);function ap(i,e){let t,n,s,r,o,a,h,l,u,f,c,d;function g(p,M){let E=t.createBufferSource(),T=t.createBiquadFilter(),A=t.createGain();return E.buffer=s,E.loop=!0,T.type=p,T.frequency.value=M,A.gain.value=0,E.connect(T).connect(A).connect(n),E.start(0,Math.random()*2),[E,T,A]}function v(){t&&(n.gain.setTargetAtTime(i.muted?0:i.volume*.01,t.currentTime,.04),l.gain.setTargetAtTime(i.music?.78:0,t.currentTime,.2))}function m(){if(t){t.state==="suspended"&&t.resume();return}t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination),s=t.createBuffer(2,t.sampleRate*4,t.sampleRate);for(let p=0;p<2;p++){let M=s.getChannelData(p);for(let E=0;E<M.length;E++)M[E]=Math.random()*2-1}[r,a,o]=g("lowpass",500),u=g("bandpass",918)[2],f=g("bandpass",2270)[2],c=g("bandpass",247)[2],d=t.createStereoPanner(),d.connect(n),l=t.createGain(),l.connect(n),v(),fetch(window.JIANYOU.assets["flight.mp3"]).then(p=>p.arrayBuffer()).then(p=>t.decodeAudioData(p)).then(p=>{h=t.createBufferSource(),h.buffer=p,h.loop=!0,h.connect(l),h.start()}).catch(()=>{})}function x(p,M,E,T,A=0,I=n){let P=t.currentTime+A,C=t.createOscillator(),D=t.createGain();C.frequency.setValueAtTime(p,P),C.frequency.exponentialRampToValueAtTime(M,P+E),C.connect(D).connect(I),D.gain.setValueAtTime(0,P),D.gain.linearRampToValueAtTime(T,P+.017),D.gain.exponentialRampToValueAtTime(1e-4,P+E),C.start(P),C.stop(P+E)}function y(p,M){let E=t.currentTime+p,[T,A,I]=g("lowpass",6400);A.frequency.setValueAtTime(6400,E),A.frequency.exponentialRampToValueAtTime(390,E+.165),A.frequency.exponentialRampToValueAtTime(85,E+.88),I.gain.setValueAtTime(0,E),I.gain.linearRampToValueAtTime(.45*M,E+.004),I.gain.exponentialRampToValueAtTime(.095*M,E+.094),I.gain.exponentialRampToValueAtTime(.001,E+.9),T.stop(E+.91),x(117,36,.46,.31*M,p),x(65,32,.95,.14*M,p+.05)}function w(p){if(!(!t||i.muted))if(p==="dash"||p==="change"){let M=t.currentTime,[E,T,A]=g("lowpass",1800);T.frequency.setValueAtTime(p==="dash"?4700:2800,M),T.frequency.exponentialRampToValueAtTime(90,M+.73),A.gain.setValueAtTime(0,M),A.gain.linearRampToValueAtTime(.49,M+.051),A.gain.exponentialRampToValueAtTime(.001,M+.81),E.stop(M+.86),p==="dash"?(x(157,63,.31,.18),y(.186,1),y(.347,.58)):(x(523,1046,1.1,.08),x(1568,1570,1.9,.047,.12))}else p==="visit"?[523,784,1174,1568].forEach((M,E)=>x(M,M*.998,2.1,.062-E*.011,.14*E)):x(659,660,.59,.032)}let _=4,b=0;function S(p,M,E){if(!t)return;let T=p.clock,{x:A,y:I,z:P}=p.p,C=!E&&I<7.15?(1-he(.96,7.15,I))*he(0,.7,-e.height(A,P))*he(.5,33,Math.hypot(p.v.x,p.v.z)):0;f.gain.setTargetAtTime(C*(.087+.081*p.boost),t.currentTime,.134);let D=0;if(!E&&Ci(A,P)){let F=Math.hypot(rp-A,op-P,Vs+5-I),z=p.look+p.orbitX,W=((rp-A)*Math.cos(z)+(op-P)*Math.sin(z))/Math.max(1,F);d.pan.setTargetAtTime(.87*W,t.currentTime,.093);let O=.032*(1-he(8,53,F));if(O>.004&&T>b&&!i.muted){b=T+5.3+5.2*Math.random();let B=Math.random()<.45?1174.65:1567.98;x(B,B*.997,2.4,O,0,d),x(B*2.617,B*2.61,.8,O*.135,.015,d),x(B*1.333,B*1.329,1.68,O*.48,.29,d)}D=(1-he(3,12,Math.abs(gs(A,P))))*(1-he(9,16,Math.abs(ms(A,P))))*(1-he(7,12,I))}c.gain.setTargetAtTime(D*he(.5,33,p.speed)*(.23+.24*p.boost),t.currentTime,.062),u.gain.setTargetAtTime(E?0:.204*Nd(p.p),t.currentTime,.23),o.gain.setTargetAtTime(E?.003:.037+.012*Math.sin(T*.85)+Math.min(.13,p.speed*.002)+.239*p.boost,t.currentTime,.12),a.frequency.setTargetAtTime(390+Math.min(977,p.speed*6)+Math.sin(T*3)*88,t.currentTime,.18),!E&&T>_&&p.p.y<500&&p.speed<42&&(_=T+6+13*Math.random(),x(2100,3700,.179,.011),x(3200,1700,.228,.008,.13),x(2330,3e3,.18,.006,.46))}return{start:m,sync:v,cue:w,update:S,suspend:()=>t?.suspend(),resume:()=>t?.resume()}}var qe=i=>document.getElementById(i),cp="jianyou-sky-1",Qi=(i,e)=>qe(i).hidden=e,qt=(i,e)=>{qe(i).textContent!==String(e)&&(qe(i).textContent=e)},Cy=[["\u79FB\u52A8","\u5DE6\u4FA7\u6447\u6746"],["\u8F6C\u5411\u4FEF\u4EF0","\u5355\u6307\u62D6\u52A8\u7A7A\u767D\u5904"],["\u4FDD\u6301\u822A\u5411\u73AF\u89C6","\u53CC\u6307\u540C\u5411\u62D6\u52A8"],["\u955C\u5934\u8FDC\u8FD1","\u53CC\u6307\u634F\u5408\u6216\u5F20\u5F00"],["\u4E0A\u5347 / \u4E0B\u964D","\u6309\u4F4F\u5347 / \u964D"],["\u51B2\u523A","\u6309\u4F4F\u51B2"],["\u5FA1\u5251 / \u9041\u5149","\u8F7B\u70B9\u5F62\u6001\u56FE\u6807"],["\u76F4\u8EAB\u60AC\u6D6E","\u9041\u5149\u65F6\u677E\u5F00\u6447\u6746"],["\u5C71\u6CB3\u56FE","\u8F7B\u70B9\u5730\u540D"],["\u7559\u5F71 / \u4EBA\u50CF","\u8F7B\u70B9\u76F8\u673A\u540E\u9009\u4EBA\u50CF"]],Ry=[["\u524D\u540E\u5DE6\u53F3","W A S D"],["\u8F6C\u5411\u4FEF\u4EF0","\u5DE6\u952E\u62D6\u52A8 / \u65B9\u5411\u952E"],["\u73AF\u89C6\u89D2\u8272","\u53F3\u952E\u62D6\u52A8"],["\u4E0A\u5347 / \u4E0B\u964D","\u7A7A\u683C / C"],["\u51B2\u523A","\u6309\u4F4F Shift"],["\u5FA1\u5251 / \u9041\u5149","Q"],["\u81EA\u52A8\u524D\u884C / \u540C\u884C","R / E"],["\u5C71\u6CB3\u56FE / \u4F34\u98DE","M / T"],["\u955C\u5934\u8FDC\u8FD1 / \u89C6\u89D2","\u6EDA\u8F6E / V"],["\u7559\u5F71 / \u9690\u85CF\u754C\u9762","P / H"],["\u7559\u5F71\u65F6\u5207\u6362\u4EBA\u50CF","Q"],["\u58F0\u97F3 / \u5168\u5C4F","K / F"],["\u9501\u5B9A\u9F20\u6807","L / \u53CC\u51FB\u753B\u9762"]],Hh=(i,e)=>Math.hypot(i.x-fi[e][1],i.z-fi[e][2]);function lp(i,e,t,n){let s={music:!0,shake:!0,volume:63,muted:!1,quality:matchMedia("(pointer:coarse)").matches?0:1,visits:[0],paired:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(cp)))}catch{}e.found=new Set(s.visits),e.gold=!!s.gold,e.paired=s.paired,e.shake=s.shake;let r=new Set,o={x:0,y:0},a=ap(s,i),h=new Map,l=0;function u(N){e.photo?e.photo.fov=Qe(e.photo.fov*N,e.photo.close?13:18,94):e.zoom=Qe(e.zoom*N,.59,2.7)}function f(){let[N,G]=h.values();return N&&G?Math.hypot(N.x-G.x,N.y-G.y):0}let c=null,d="",g=!1,v=!1,m=!1,x=0,y=performance.now(),w,_=null,b=null,S=()=>{s.visits=[...e.found];try{localStorage.setItem(cp,JSON.stringify(s))}catch{}};function p(N,G=1860){g||(qt("message",N),qe("message").classList.add("on"),clearTimeout(w),w=setTimeout(()=>qe("message").classList.remove("on"),G))}function M(){document.pointerLockElement&&document.exitPointerLock(),r.clear(),_=null,b=null,e.watch=!1,h.clear(),l=0,o.x=o.y=0,qe("joy").firstElementChild.style.transform=""}function E(){qe("portrait").textContent=e.photo?.close?"\u5168\u666F":"\u4EBA\u50CF",Qi("hud",!!d||g||e.film!==null||!!e.photo),Qi("panel",!d),Qi("menu",d!=="menu"),Qi("map",d!=="map"),Qi("cinema",e.film===null||!!d||g),Qi("photo",!e.photo||g||!!d),Qi("auto",!e.auto),qe("sound").innerHTML=Nr(s.muted?"mute":"sound"),qe("form").innerHTML=Nr(e.light?"light":"blade"),qt("styleName",e.light?"\u9041\u5149":"\u5FA1\u5251"),qt("quality",["\u6D41\u7545","\u7CBE\u7EC6","\u6781\u81F4"][s.quality]+"  \u203A"),qt("shake",s.shake?"\u5F00":"\u5173"),qt("music",s.music?"\u5F00":"\u5173"),qt("friend",e.paired?"\u7ED3\u4F34":"\u72EC\u884C"),qt("fp",e.fp?"\u7B2C\u4E00\u4EBA\u79F0":"\u8DDF\u968F"),qt("gold",e.found.size<8?"\u516B\u666F\u89E3\u9501\u91D1\u8272":e.gold?"\u91D1\u8272":"\u51B0\u84DD"),qt("pause",v?"\u7EE7\u7EED":"\u6682\u505C"),qe("tips").lastElementChild.innerHTML="<i>"+Nr("mouse")+"</i> \u5DE6\u952E\u8F6C\u5411\u3000\u53F3\u952E\u73AF\u89C6\u3000<kbd>Q</kbd> "+(e.light?"\u5FA1\u5251":"\u9041\u5149")+"\u3000<kbd>M</kbd> \u5C71\u6CB3\u56FE",qe("volume").value=s.volume,(g||d||e.film!==null||e.photo)&&qe("message").classList.remove("on"),qe("filmbar").classList.remove("hide"),a.sync()}function T(){if(!m){let N=qe("scroll").getContext("2d"),G=N.createImageData(768,768),ne=[86,131,116],ce=[235,227,199];for(let ee=0;ee<768**2;ee++){let ve=(ee%768-384)*12,ze=(Math.floor(ee/768)-384)*12,Se=i.height(ve,ze),we=Qe((Math.max(0,Se)/1480)**.6),Pe=Qe((i.height(ve+12,ze+12)-i.height(ve-12,ze-12))/61,-.59,.49);for(let Re=0;Re<3;Re++)G.data[4*ee+Re]=Se<0?[22,66,81][Re]+Se*.22:(ne[Re]*(1-we)+ce[Re]*we)*(1+Pe-i.forest(ve,ze)*.33)+i.flower(ve,ze)*[78,14,12][Re]+(Se/113%1<.04?17:0);G.data[4*ee+3]=255}N.putImageData(G,0,0),m=!0}qe("player").style.cssText="left:"+Qe(50+e.p.x/92.16,1,99)+"%;top:"+Qe(50+e.p.z/92.16,1,99)+"%;transform:rotate("+e.heading+"rad)",qe("pins").innerHTML=fi.map((N,G)=>'<button style="left:'+(50+N[1]/92.16)+"%;top:"+(50+N[2]/92.16)+'%" data-index="'+G+'" title="'+N[0]+'">'+(G+1)+"</button>").join(""),qe("list").innerHTML=fi.map((N,G)=>'<button data-index="'+G+'"><span>'+(e.found.has(G)?"\u2713":"0"+(G+1))+"</span>"+N[0]+"</button>").join(""),qt("count","\u5DF2\u6E38\u5386 "+e.found.size+" / 8\u3000"+(e.found.size<8?"\u96C6\u9F50\u516B\u666F\u89E3\u9501\u91D1\u8272\u5C3E\u8FF9":"\u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501")),A(x)}function A(N){if(x=N,N!==-2&&(c=null,qe("customPin")?.remove()),document.querySelectorAll("[data-index]").forEach(G=>G.classList.toggle("active",+G.dataset.index===N)),N===-2){qt("desc","\u81EA\u9009\u843D\u70B9\u3000"+Math.round(Math.hypot(c[1]-e.p.x,c[2]-e.p.z))+" m"),qt("mark","\u6E05\u9664\u9009\u70B9");return}qt("desc",fi[N][6]+"\u3000"+Math.round(Hh(e.p,N))+" m"),qt("mark",e.mark===N?"\u53D6\u6D88\u6307\u5F15":"\u6307\u5F15")}qe("pins").addEventListener("click",N=>{if(N.target!==qe("pins"))return;let G=qe("chart").getBoundingClientRect(),ne=Qe((N.clientX-G.left)/G.width),ce=Qe((N.clientY-G.top)/G.height);c=["\u968F\u5FC3\u6E38",9216*(ne-.5),9216*(ce-.5),-58,e.look,-.2],qe("customPin")?.remove();let ee=document.createElement("span");ee.id="customPin",ee.style.cssText="left:"+ne*100+"%;top:"+ce*100+"%",qe("pins").appendChild(ee),A(-2)});function I(){e.film!==null&&e.stop(),v=!1,d="",g=!1,E()}function P(N){switch(y=performance.now(),a.start(),N!=="mode"&&a.cue("select"),N){case"menu":case"map":N==="map"&&e.film!==null&&I(),N==="map"&&(e.photo=null),d=d===N?"":N,g=!1,M(),d==="map"&&(x=e.mark>=0?e.mark:B,c=null,T());break;case"back":d?d="":e.photo?e.photo=null:g?g=!1:e.film!==null?I():d="menu",M();break;case"mark":if(x===-2){A(B);break}e.mark=e.mark===x?-1:x,d="";break;case"go":e.jump(x,c),d="",M(),e.mark=-1,p((c||fi[x])[0]);break;case"tour":if(e.film!==null&&!d){I();return}d="",g=!1,v=!1,M(),e.begin();break;case"pause":e.film!==null&&(v=!v);break;case"take":I();break;case"mode":e.film!==null&&I(),e.light=!e.light,a.cue("change");break;case"photo":e.film!==null&&I(),e.photo?e.photo=null:(e.fp=!1,g=!1,e.photo={yaw:e.look+e.orbitX,pitch:e.pitch+e.orbitY,dist:6*e.zoom,fov:49,hide:!1}),M();break;case"portrait":e.portrait();break;case"model":e.photo&&(e.photo.hide=!e.photo.hide);break;case"save":{let G=document.createElement("a");G.download="\u5251\u6E38-"+qe("loc").textContent+"-"+Date.now()+".png",G.href=t.toDataURL("image/png"),G.click(),p("\u5DF2\u4FDD\u5B58\u7559\u5F71");break}case"audio":s.muted=!s.muted;break;case"auto":e.auto=!e.auto;break;case"quality":s.quality=(s.quality+1)%3,n(s.quality);break;case"shake":e.shake=s.shake=!s.shake;break;case"friend":e.paired=s.paired=!e.paired;break;case"fp":e.fp=!e.fp;break;case"music":s.music=!s.music;break;case"gold":e.found.size===8&&(e.gold=s.gold=!e.gold);break;case"hide":g=!g;break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>p("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break}E(),S()}document.querySelectorAll("[data-icon]").forEach(N=>N.innerHTML=Nr(N.dataset.icon)),qe("controls").innerHTML=(matchMedia("(pointer:coarse)").matches?Cy:Ry).map(([N,G])=>"<div><span>"+N+"</span><b>"+G+"</b></div>").join(""),qe("volume").oninput=N=>{s.volume=+N.target.value,s.muted=!1,qe("sound").innerHTML=Nr("sound"),a.sync(),S()};let C=new WeakMap,D=new Map;document.addEventListener("pointerdown",N=>{if(N.pointerType!=="touch")return;let G=N.target.closest("button[data-act],button[data-index]");G&&D.set(N.pointerId,{el:G,x:N.clientX,y:N.clientY,time:N.timeStamp,id:N.pointerId})}),document.addEventListener("pointercancel",N=>D.delete(N.pointerId)),document.addEventListener("pointermove",N=>{let G=D.get(N.pointerId);G&&Math.hypot(G.x-N.clientX,G.y-N.clientY)>12&&D.delete(G.id)}),document.addEventListener("pointerup",N=>{let G=D.get(N.pointerId);if(D.delete(N.pointerId),!G||N.timeStamp-G.time>610||Math.hypot(G.x-N.clientX,G.y-N.clientY)>12)return;let ne=G.el;C.set(ne,G),setTimeout(()=>{G.delivered||C.get(ne)!==G||!ne.contains(document.elementFromPoint(G.x,G.y))||(G.replayed=!0,ne.click())},96)}),document.addEventListener("click",N=>{let G=N.target.closest("button"),ne=G&&C.get(G);if(ne&&N.isTrusted&&N.detail&&N.timeStamp-ne.time<1100&&N.pointerType!=="mouse"&&(!N.pointerId||N.pointerId===ne.id)){if(ne.replayed)return;ne.delivered=!0}G&&(G.blur(),G.dataset.act&&P(G.dataset.act),G.dataset.index!==void 0&&A(+G.dataset.index)),N.target===qe("panel")&&P("back")});let F={KeyT:"tour",KeyM:"map",Escape:"back",KeyP:"photo",KeyF:"full",KeyK:"audio",KeyR:"auto",KeyE:"friend",KeyQ:"mode",KeyV:"fp",KeyH:"hide",KeyB:"pause"},z="KeyW KeyS KeyA KeyD Space ShiftLeft ShiftRight ControlLeft KeyC ArrowUp ArrowDown ArrowLeft ArrowRight".split(" ");window.addEventListener("keydown",N=>{let G=N.code;if(!(N.altKey||N.metaKey||N.ctrlKey&&G!=="ControlLeft")){if(G==="KeyL"&&!d&&e.film===null&&!e.photo){document.pointerLockElement?document.exitPointerLock():t.requestPointerLock?.()?.catch(()=>{});return}if(!(!z.includes(G)&&!F[G]&&G!=="Enter")&&(N.preventDefault(),!N.repeat&&(a.start(),!(d&&G!=="Escape"&&G!=="KeyM"&&G!=="KeyK")))){if(e.photo){G==="Enter"&&P("save"),["KeyP","KeyH","KeyK","Escape","KeyF","KeyM"].includes(G)&&P(F[G]),G==="KeyV"&&P("model"),G==="KeyQ"&&P("portrait");return}z.includes(G)?(e.film!==null&&I(),G==="KeyS"&&(e.auto=!1,Qi("auto",!0)),r.add(G)):F[G]&&P(F[G])}}}),window.addEventListener("keyup",N=>r.delete(N.code)),window.addEventListener("blur",M),document.addEventListener("visibilitychange",()=>{M(),document.hidden?a.suspend():a.resume()}),t.addEventListener("pointerdown",N=>{if(a.start(),y=performance.now(),e.film!==null){qe("filmbar").classList.remove("hide");return}document.pointerLockElement!==t&&t.setPointerCapture(N.pointerId);let G=!e.photo&&!e.fp&&N.button===2;e.watch=G,e.recenter=!G&&!e.photo,_={id:N.pointerId,x:N.clientX,y:N.clientY,side:G},N.pointerType==="touch"&&(h.set(N.pointerId,_),l=f(),h.size>1&&!e.photo&&!e.fp&&(e.watch=!0,e.recenter=!1))}),window.addEventListener("pointermove",N=>{if(e.film!==null&&(y=performance.now(),qe("filmbar").classList.remove("hide")),document.pointerLockElement===t){e.watch?e.swivel(N.movementX*.0048,-N.movementY*.0039):e.aim(N.movementX*.0026,-N.movementY*.0021);return}if(h.size>=2&&h.has(N.pointerId)){let G=h.get(N.pointerId);e.watch&&e.swivel((N.clientX-G.x)*.00421,(G.y-N.clientY)*.00348),G.x=N.clientX,G.y=N.clientY;let ne=f();ne>6&&l>6&&u(l/ne),l=ne;return}if(_&&_.id===N.pointerId){let G=N.pointerType==="touch"?.0056:.0038;_.side?e.swivel((N.clientX-_.x)*.00625,(_.y-N.clientY)*.00481):e.aim((N.clientX-_.x)*G,(_.y-N.clientY)*G*.82),_.x=N.clientX,_.y=N.clientY}if(b&&b.id===N.pointerId){let G=N.clientX-b.x,ne=N.clientY-b.y,ce=Math.max(37,Math.hypot(G,ne));o.x=G/ce,o.y=-ne/ce,qe("joy").firstElementChild.style.transform="translate("+o.x*37+"px,"+-o.y*37+"px)"}});for(let N of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(N,G=>{h.delete(G.pointerId)&&h.size<2&&(e.watch=!1,l=0),_?.id===G.pointerId&&(_=h.values().next().value||null,e.watch=!1),b?.id===G.pointerId&&(b=null,o.x=o.y=0,qe("joy").firstElementChild.style.transform=""),G.target.dataset?.hold&&r.delete(G.target.dataset.hold)});qe("joy").onpointerdown=N=>{qe("joy").setPointerCapture(N.pointerId),b={id:N.pointerId,x:N.clientX,y:N.clientY},a.start()},document.querySelectorAll("[data-hold]").forEach(N=>N.onpointerdown=G=>{a.start(),N.setPointerCapture(G.pointerId),r.add(N.dataset.hold)}),t.onwheel=N=>{u(Math.exp(Qe(N.deltaY,-333,333)*92e-5))},t.oncontextmenu=N=>N.preventDefault(),t.ondblclick=N=>{N.button===0&&!e.photo&&e.film===null&&matchMedia("(pointer:fine)").matches&&t.requestPointerLock?.()?.catch(()=>{})};let W=0,O="",B=0,q=0,se=10;for(let N=-72;N<144;N++){let G=N*20;O+='<i style="left:'+G+"px;height:"+(N%3===0?9:4)+'px"></i>',N%9===0&&(O+='<b style="left:'+G+'px">'+["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][(N/9+8)%8]+"</b>")}qe("ticks").innerHTML=O,qe("ticks").style.width="4320px";function ae(N){let G=performance.now();if(a.update(e,N,!!d||v||!!e.photo),d||e.photo)return;if(e.burst<se&&e.burst<.08&&!v&&a.cue("dash"),se=e.burst,e.film!==null){let ee=Math.floor(e.film);qt("time","00:"+String(Math.min(59,ee)).padStart(2,"0")+" / 01:00"),qe("filmbar").firstElementChild.style.width=e.film/60*100+"%",qe("filmbar").classList.toggle("hide",!v&&G-y>3100),e.film>=60&&(I(),p("\u81EA\u5728\u98DE\u884C"));return}let ne=0,ce=1e9;if(fi.forEach((ee,ve)=>{let ze=Hh(e.p,ve);ze<ce&&(ne=ve,ce=ze),ze<(ve===5?470:215)&&Math.abs(e.p.y-(ee[3]>0?ee[3]:i.ground(ee[1],ee[2])-ee[3]))<(ve===5?410:270)&&(e.found.has(ve)||(e.found.add(ve),S(),a.cue("visit"),p(e.found.size===8?"\u516B\u666F\u5DF2\u9F50 \xB7 \u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501":"\u5C71\u6CB3\u7559\u5370 \xB7 "+ee[0])),e.mark===ve&&(e.mark=-1))}),B=ne,qt("loc",ne===4&&ce<850&&e.p.y>1100?"\u4E07\u4EDE\u96EA":e.p.y>1340?"\u5929\u5916\u5929":e.p.y>835?"\u6D41\u4E91\u95F4":ce>1950?"\u65E0\u6DAF\u5883":fi[ne][0]),qt("score",e.found.size+" / 8"),qt("velocity",Math.round(e.speed)),qt("elevation",Math.round(e.p.y)),qe("meter").setAttribute("stroke-dasharray",15+85*Qe(e.speed/196)+" 100"),W=(e.heading*180/Math.PI%360+360)%360,qe("ticks").style.transform="translateX("+-4*W+"px)",e.speed>6&&(q=G),qe("hud").classList.toggle("flying",e.speed>6||q>0&&G-q<1450),Qi("guide",e.mark<0),e.mark>=0){let ee=fi[e.mark],ve=Math.atan2(ee[1]-e.p.x,e.p.z-ee[2])-e.look,ze=Math.atan2(Math.sin(ve),Math.cos(ve));qe("guide").style.left=Qe(50+ze*44,10,90)+"%",qe("guide").lastElementChild.textContent=ee[0]+" \xB7 "+Math.round(Hh(e.p,e.mark))+" m"+(ee[3]>e.p.y+270?" \u2191":e.p.y>Math.max(0,ee[3])+380?" \u2193":"")}}return addEventListener("resize",()=>n(s.quality)),E(),n(s.quality),{keys:r,joy:o,ui:ae,pref:s,get halt(){return v||!!d},get photo(){return!!e.photo}}}var Zs=document.querySelector("#sky"),sl=document.querySelector("#load");async function Iy(){let{scene:i,fx:e,camera:t,resize:n,render:s}=Qf(Zs),r=await nd(S=>sl.textContent="\u6B63\u5728\u94FA\u5C55\u5C71\u6CB3\u3000"+Math.round(90*S)+"%"),o=rd(i,r),a=Ih(),h=Ih(!0);i.add(a.root,h.root);let l=Wd(i,r),u=$d(i,r),f=_d(i,r),c=ip(r,a,h,t),d=Gh(e),g=Gh(e,!0),v=Vh(e),m=lp(r,c,Zs,n),x=performance.now(),y=!0,w=0,_=0;function b(S){let p=Math.min(.064,Math.max(0,(S-x)*.001));x=S;let M=m.pref.quality;if(!m.halt||Zs.width!==w||Zs.height!==_){(m.halt||y)&&(p=0),c.step(p,m.keys,m.joy);let E=c.clock,T=Math.min(1,c.speed/96);if(l(E,c.p,c.boost,c.v),y)for(let A=0;A<24;A++)u.update(E,0,t,M);u.update(E,p,t,M),f.update(E,p,t),o.update(E,p,t,M),d(E,p,a.root,t,c.flight,T,c.boost,a.root.visible,c.gold,c),g(E,p,h.root,t,c.flight,T,c.boost,h.root.visible,!1,c),v(c.p,a.root.quaternion,a.root.visible?c.burst:2,c,t),s(o,E,c.p,c.photo?0:c.boost,c.photo?0:c.pulse,c),w=Zs.width,_=Zs.height}m.ui(p),y&&(y=!1,sl.textContent="\u98CE\u8D77",document.getElementById("splash").style.opacity="0",setTimeout(()=>document.getElementById("splash").hidden=!0,770)),requestAnimationFrame(b)}requestAnimationFrame(b)}Zs.addEventListener("webglcontextlost",i=>{i.preventDefault(),sl.textContent="\u56FE\u5F62\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";let e=document.getElementById("splash");e.hidden=!1,e.style.opacity=1});Iy().catch(i=>{console.error(i),sl.textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5"});})();
