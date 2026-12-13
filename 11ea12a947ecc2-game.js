(()=>{var Yf=0,Fh=1,Zf=2;var jo=1,$f=2,$r=3,zi=0,zn=1,mt=2,ir=0,Us=1,ki=2,Uh=3,zh=4,jf=5;var sr=100,Jf=101,Kf=102,Qf=103,ed=104,td=200,nd=201,id=202,sd=203,kh=204,Oh=205,rd=206,od=207,ad=208,ld=209,cd=210,hd=211,ud=212,fd=213,dd=214,ol=0,al=1,ll=2,Or=3,cl=4,hl=5,ul=6,fl=7,Jo=0,pd=1,md=2,Oi=0,Bh=1,Vh=2,Gh=3,Hh=4,Wh=5,qh=6,Xh=7;var Yh=300,rr=301,jr=302,zl=303,kl=304,Ht=1e3,Li=1001,cs=1002,ln=1003,gd=1004;var Ko=1005;var dt=1006,Ol=1007;var Wt=1008;var Cn=1009,Zh=1010,$h=1011,Jr=1012,Bl=1013,kn=1014,Zn=1015,On=1016,Vl=1017,Gl=1018,or=1020,jh=35902,Jh=35899,Kh=1021,Qh=1022,xn=1023,hs=1026,ds=1027,yn=1028,Hl=1029,zs=1030,Wl=1031;var ql=1033,Qo=33776,ea=33777,ta=33778,na=33779,Xl=35840,Yl=35841,Zl=35842,$l=35843,jl=36196,Jl=37492,Kl=37496,Ql=37488,ec=37489,ia=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,vc=36494,xc=36495,yc=36283,_c=36284,sa=36285,bc=36286;var Eo=2300,dl=2301,sl=2302,Eh=2303,Ch=2400,Rh=2401,Ph=2402;var vd=3200;var ra=0,xd=1,ps="",ii="srgb",Co="srgb-linear",Ro="linear",Tt="srgb";var rl=7680;var yd=519,_d=512,bd=513,Md=514,ar=515,wd=516,Sd=517,eu=518,tu=519,nu=35044,ks=35048,ms=35040;var iu="300 es",ui=2e3,Br=2001;function d0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function p0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){let i=Po("canvas");return i.style.display="block",i}var gf={},Vr=null;function Io(...i){let e="THREE."+i.shift();Vr?Vr("log",e,...i):console.log(e,...i)}function Ad(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Ad(i);let e="THREE."+i.shift();if(Vr)Vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Ad(i);let e="THREE."+i.shift();if(Vr)Vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function So(...i){let e=i.join(" ");e in gf||(gf[e]=!0,Ke(...i))}function Ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cd={[ol]:ol,[ll]:ul,[cl]:cl,[Or]:hl,[al]:al,[ul]:ll,[fl]:fl,[hl]:Or},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vf=1234567,To=Math.PI/180,Gr=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function su(i,e){return(i%e+e)%e}function m0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function g0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ao(i,e,t){return(1-t)*i+t*e}function v0(i,e,t,n){return Ao(i,e,1-Math.exp(-t*n))}function x0(i,e=1){return e-Math.abs(su(i,e*2)-e)}function y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function b0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function M0(i,e){return i+Math.random()*(e-i)}function w0(i){return i*(.5-Math.random())}function S0(i){i!==void 0&&(vf=i);let e=vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(i){return i*To}function A0(i){return i*Gr}function E0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function C0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function R0(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),h=o(t/2),c=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),a=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(l*f,h*u,h*a,l*c);break;case"YZY":i.set(h*a,l*f,h*u,l*c);break;case"ZXZ":i.set(h*u,h*a,l*f,l*c);break;case"XZX":i.set(l*f,h*m,h*d,l*c);break;case"YXY":i.set(h*d,l*f,h*m,l*c);break;case"ZYZ":i.set(h*m,h*d,l*f,l*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ou(i,e){if(e.constructor===Float32Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function au(i,e){if(e.constructor===Float32Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Rn={DEG2RAD:To,RAD2DEG:Gr,generateUUID:Os,clamp:ft,euclideanModulo:su,mapLinear:m0,inverseLerp:g0,lerp:Ao,damp:v0,pingpong:x0,smoothstep:y0,smootherstep:_0,randInt:b0,randFloat:M0,randFloatSpread:w0,seededRandom:S0,degToRad:T0,radToDeg:A0,isPowerOfTwo:E0,ceilPowerOfTwo:C0,floorPowerOfTwo:ru,setQuaternionFromProperEuler:R0,normalize:au,denormalize:ou},$e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let h=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],a=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||h!==a||c!==d||f!==m){let p=h*a+c*d+f*m+u*_;p<0&&(a=-a,d=-d,m=-m,_=-_,p=-p);let g=1-l;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);g=Math.sin(g*x)/S,l=Math.sin(l*x)/S,h=h*g+a*l,c=c*g+d*l,f=f*g+m*l,u=u*g+_*l}else{h=h*g+a*l,c=c*g+d*l,f=f*g+m*l,u=u*g+_*l;let x=1/Math.sqrt(h*h+c*c+f*f+u*u);h*=x,c*=x,f*=x,u*=x}}e[t]=h,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],h=n[s+1],c=n[s+2],f=n[s+3],u=r[o],a=r[o+1],d=r[o+2],m=r[o+3];return e[t]=l*m+f*u+h*d-c*a,e[t+1]=h*m+f*a+c*u-l*d,e[t+2]=c*m+f*d+l*a-h*u,e[t+3]=f*m-l*u-h*a-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,h=Math.sin,c=l(n/2),f=l(s/2),u=l(r/2),a=h(n/2),d=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=a*f*u+c*d*m,this._y=c*d*u-a*f*m,this._z=c*f*m+a*d*u,this._w=c*f*u-a*d*m;break;case"YXZ":this._x=a*f*u+c*d*m,this._y=c*d*u-a*f*m,this._z=c*f*m-a*d*u,this._w=c*f*u+a*d*m;break;case"ZXY":this._x=a*f*u-c*d*m,this._y=c*d*u+a*f*m,this._z=c*f*m+a*d*u,this._w=c*f*u-a*d*m;break;case"ZYX":this._x=a*f*u-c*d*m,this._y=c*d*u+a*f*m,this._z=c*f*m-a*d*u,this._w=c*f*u+a*d*m;break;case"YZX":this._x=a*f*u+c*d*m,this._y=c*d*u+a*f*m,this._z=c*f*m-a*d*u,this._w=c*f*u-a*d*m;break;case"XZY":this._x=a*f*u-c*d*m,this._y=c*d*u-a*f*m,this._z=c*f*m+a*d*u,this._w=c*f*u+a*d*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],h=t[9],c=t[2],f=t[6],u=t[10],a=n+l+u;if(a>0){let d=.5/Math.sqrt(a+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(f-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,h=t._y,c=t._z,f=t._w;return this._x=n*f+o*l+s*c-r*h,this._y=s*f+o*h+r*l-n*c,this._z=r*f+o*c+n*h-s*l,this._w=o*f-n*l-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let h=1-t;if(l<.9995){let c=Math.acos(l),f=Math.sin(c);h=Math.sin(h*c)/f,t=Math.sin(t*c)/f,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,h=e.w,c=2*(o*s-l*n),f=2*(l*t-r*s),u=2*(r*n-o*t);return this.x=t+h*c+o*u-l*f,this.y=n+h*f+l*c-r*u,this.z=s+h*u+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*o-n*h,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sh.copy(this).projectOnVector(e),this.sub(sh)}reflect(e){return this.sub(sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sh=new B,xf=new cn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,h,c)}set(e,t,n,s,r,o,l,h,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=l,f[3]=t,f[4]=r,f[5]=h,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],h=n[6],c=n[1],f=n[4],u=n[7],a=n[2],d=n[5],m=n[8],_=s[0],p=s[3],g=s[6],x=s[1],S=s[4],y=s[7],w=s[2],b=s[5],v=s[8];return r[0]=o*_+l*x+h*w,r[3]=o*p+l*S+h*b,r[6]=o*g+l*y+h*v,r[1]=c*_+f*x+u*w,r[4]=c*p+f*S+u*b,r[7]=c*g+f*y+u*v,r[2]=a*_+d*x+m*w,r[5]=a*p+d*S+m*b,r[8]=a*g+d*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],f=e[8];return t*o*f-t*l*c-n*r*f+n*l*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],f=e[8],u=f*o-l*c,a=l*h-f*r,d=c*r-o*h,m=t*u+n*a+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-f*n)*_,e[2]=(l*n-s*o)*_,e[3]=a*_,e[4]=(f*t-s*h)*_,e[5]=(s*r-l*t)*_,e[6]=d*_,e[7]=(n*h-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*l)+o+e,-s*c,s*h,-s*(-c*o+h*l)+l+t,0,0,1),this}scale(e,t){return So("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rh.makeScale(e,t)),this}rotate(e){return So("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rh.makeRotation(-e)),this}translate(e,t){return So("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rh=new st,yf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){let i={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Co]:{primaries:e,whitePoint:n,transfer:Ro,toXYZ:yf,fromXYZ:_f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:yf,fromXYZ:_f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),i}var xt=P0();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=Po("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I0=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(oh(s[o].image)):r.push(oh(s[o]))}else r=oh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var L0=0,ah=new B,Yt=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=dt,o=Wt,l=xn,h=Cn,c=i.DEFAULT_ANISOTROPY,f=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Os(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ht:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ht:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Yh;Yt.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],f=h[4],u=h[8],a=h[1],d=h[5],m=h[9],_=h[2],p=h[6],g=h[10];if(Math.abs(f-a)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+a)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,w=(g+1)/2,b=(f+a)/4,v=(u+_)/4,M=(m+p)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=v/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(a-f)*(a-f));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-_)/x,this.z=(a-f)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lo=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,h,c,f,u,a,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,h,c,f,u,a,d,m,_,p)}set(e,t,n,s,r,o,l,h,c,f,u,a,d,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=h,g[2]=c,g[6]=f,g[10]=u,g[14]=a,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),h=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let a=o*f,d=o*u,m=l*f,_=l*u;t[0]=h*f,t[4]=-h*u,t[8]=c,t[1]=d+m*c,t[5]=a-_*c,t[9]=-l*h,t[2]=_-a*c,t[6]=m+d*c,t[10]=o*h}else if(e.order==="YXZ"){let a=h*f,d=h*u,m=c*f,_=c*u;t[0]=a+_*l,t[4]=m*l-d,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-l,t[2]=d*l-m,t[6]=_+a*l,t[10]=o*h}else if(e.order==="ZXY"){let a=h*f,d=h*u,m=c*f,_=c*u;t[0]=a-_*l,t[4]=-o*u,t[8]=m+d*l,t[1]=d+m*l,t[5]=o*f,t[9]=_-a*l,t[2]=-o*c,t[6]=l,t[10]=o*h}else if(e.order==="ZYX"){let a=o*f,d=o*u,m=l*f,_=l*u;t[0]=h*f,t[4]=m*c-d,t[8]=a*c+_,t[1]=h*u,t[5]=_*c+a,t[9]=d*c-m,t[2]=-c,t[6]=l*h,t[10]=o*h}else if(e.order==="YZX"){let a=o*h,d=o*c,m=l*h,_=l*c;t[0]=h*f,t[4]=_-a*u,t[8]=m*u+d,t[1]=u,t[5]=o*f,t[9]=-l*f,t[2]=-c*f,t[6]=d*u+m,t[10]=a-_*u}else if(e.order==="XZY"){let a=o*h,d=o*c,m=l*h,_=l*c;t[0]=h*f,t[4]=-u,t[8]=c*f,t[1]=a*u+_,t[5]=o*f,t[9]=d*u-m,t[2]=m*u-d,t[6]=l*f,t[10]=_*u+a}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D0,e,N0)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Es.crossVectors(n,ti),Es.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Es.crossVectors(n,ti)),Es.normalize(),Fa.crossVectors(ti,Es),s[0]=Es.x,s[4]=Fa.x,s[8]=ti.x,s[1]=Es.y,s[5]=Fa.y,s[9]=ti.y,s[2]=Es.z,s[6]=Fa.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],h=n[8],c=n[12],f=n[1],u=n[5],a=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],S=n[7],y=n[11],w=n[15],b=s[0],v=s[4],M=s[8],T=s[12],C=s[1],R=s[5],P=s[9],A=s[13],E=s[2],I=s[6],D=s[10],F=s[14],z=s[3],U=s[7],O=s[11],V=s[15];return r[0]=o*b+l*C+h*E+c*z,r[4]=o*v+l*R+h*I+c*U,r[8]=o*M+l*P+h*D+c*O,r[12]=o*T+l*A+h*F+c*V,r[1]=f*b+u*C+a*E+d*z,r[5]=f*v+u*R+a*I+d*U,r[9]=f*M+u*P+a*D+d*O,r[13]=f*T+u*A+a*F+d*V,r[2]=m*b+_*C+p*E+g*z,r[6]=m*v+_*R+p*I+g*U,r[10]=m*M+_*P+p*D+g*O,r[14]=m*T+_*A+p*F+g*V,r[3]=x*b+S*C+y*E+w*z,r[7]=x*v+S*R+y*I+w*U,r[11]=x*M+S*P+y*D+w*O,r[15]=x*T+S*A+y*F+w*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],h=e[9],c=e[13],f=e[2],u=e[6],a=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],x=h*d-c*a,S=l*d-c*u,y=l*a-h*u,w=o*d-c*f,b=o*a-h*f,v=o*u-l*f;return t*(_*x-p*S+g*y)-n*(m*x-p*w+g*b)+s*(m*S-_*w+g*v)-r*(m*y-_*b+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10];return t*(o*f-l*c)-n*(r*f-l*h)+s*(r*c-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],f=e[8],u=e[9],a=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],x=t*l-n*o,S=t*h-s*o,y=t*c-r*o,w=n*h-s*l,b=n*c-r*l,v=s*c-r*h,M=f*_-u*m,T=f*p-a*m,C=f*g-d*m,R=u*p-a*_,P=u*g-d*_,A=a*g-d*p,E=x*A-S*P+y*R+w*C-b*T+v*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=(l*A-h*P+c*R)*I,e[1]=(s*P-n*A-r*R)*I,e[2]=(_*v-p*b+g*w)*I,e[3]=(a*b-u*v-d*w)*I,e[4]=(h*C-o*A-c*T)*I,e[5]=(t*A-s*C+r*T)*I,e[6]=(p*y-m*v-g*S)*I,e[7]=(f*v-a*y+d*S)*I,e[8]=(o*P-l*C+c*M)*I,e[9]=(n*C-t*P-r*M)*I,e[10]=(m*b-_*y+g*x)*I,e[11]=(u*y-f*b-d*x)*I,e[12]=(l*T-o*R-h*M)*I,e[13]=(t*R-n*T+s*M)*I,e[14]=(_*S-m*w-p*x)*I,e[15]=(f*w-u*S+a*x)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,h=e.z,c=r*o,f=r*l;return this.set(c*o+n,c*l-s*h,c*h+s*l,0,c*l+s*h,f*l+n,f*h-s*o,0,c*h-s*l,f*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,h=t._w,c=r+r,f=o+o,u=l+l,a=r*c,d=r*f,m=r*u,_=o*f,p=o*u,g=l*u,x=h*c,S=h*f,y=h*u,w=n.x,b=n.y,v=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+y)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(a+g))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(m+S)*v,s[9]=(p-x)*v,s[10]=(1-(a+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Tr.set(s[0],s[1],s[2]).length(),l=Tr.set(s[4],s[5],s[6]).length(),h=Tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bi.copy(this);let c=1/o,f=1/l,u=1/h;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=f,bi.elements[5]*=f,bi.elements[6]*=f,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=o,n.y=l,n.z=h,this}makePerspective(e,t,n,s,r,o,l=ui,h=!1){let c=this.elements,f=2*r/(t-e),u=2*r/(n-s),a=(t+e)/(t-e),d=(n+s)/(n-s),m,_;if(h)m=r/(o-r),_=o*r/(o-r);else if(l===ui)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Br)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=f,c[4]=0,c[8]=a,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=ui,h=!1){let c=this.elements,f=2/(t-e),u=2/(n-s),a=-(t+e)/(t-e),d=-(n+s)/(n-s),m,_;if(h)m=1/(o-r),_=o/(o-r);else if(l===ui)m=-2/(o-r),_=-(o+r)/(o-r);else if(l===Br)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=f,c[4]=0,c[8]=0,c[12]=a,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new B,bi=new rt,D0=new B(0,0,0),N0=new B(1,1,1),Es=new B,Fa=new B,ti=new B,bf=new rt,Mf=new cn,di=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],h=s[1],c=s[5],f=s[9],u=s[2],a=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(a,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(a,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(a,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F0=0,wf=new B,Ar=new cn,is=new rt,Ua=new B,xo=new B,U0=new B,z0=new cn,Sf=new B(1,0,0),Tf=new B(0,1,0),Af=new B(0,0,1),Ef={type:"added"},k0={type:"removed"},Er={type:"childadded",child:null},lh={type:"childremoved",child:null},Jt=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new di,n=new cn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new st}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(Sf,e)}rotateY(e){return this.rotateOnAxis(Tf,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sf,e)}translateY(e){return this.translateOnAxis(Tf,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(xo,Ua,this.up):is.lookAt(Ua,xo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(is),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ef),Er.child=e,this.dispatchEvent(Er),Er.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k0),lh.child=e,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ef),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,f=h.length;c<f;c++){let u=h[c];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){let l=o(e.geometries),h=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),a=o(e.skeletons),d=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),a.length>0&&(n.skeletons=a),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let h=[];for(let c in l){let f=l[c];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new B(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],a=f.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&a>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&a<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},za={h:0,s:0,l:0};function ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=su(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ch(o,r,e+1/3),this.g=ch(o,r,e),this.b=ch(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=ii){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return xt.workingToColorSpace(En.copy(this),e),Math.round(ft(En.r*255,0,255))*65536+Math.round(ft(En.g*255,0,255))*256+Math.round(ft(En.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),l=Math.min(n,s,r),h,c,f=(l+o)/2;if(l===o)h=0,c=0;else{let u=o-l;switch(c=f<=.5?u/(o+l):u/(2-o-l),o){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=f,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=ii){xt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(za);let n=Ao(Cs.h,za.h,t),s=Ao(Cs.s,za.s,t),r=Ao(Cs.l,za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new qe;qe.NAMES=Rd;var No=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xr=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new B,ss=new B,hh=new B,rs=new B,Cr=new B,Rr=new B,Cf=new B,uh=new B,fh=new B,dh=new B,ph=new Je,mh=new Je,gh=new Je,Ls=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),ss.subVectors(n,t),hh.subVectors(e,t);let o=Mi.dot(Mi),l=Mi.dot(ss),h=Mi.dot(hh),c=ss.dot(ss),f=ss.dot(hh),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let a=1/u,d=(c*h-l*f)*a,m=(o*f-l*h)*a;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,o,l,h){return this.getBarycoord(e,t,n,s,rs)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,rs.x),h.addScaledVector(o,rs.y),h.addScaledVector(l,rs.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,n),gh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),ss.subVectors(e,t),Mi.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Mi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Cr.subVectors(s,n),Rr.subVectors(r,n),uh.subVectors(e,n);let h=Cr.dot(uh),c=Rr.dot(uh);if(h<=0&&c<=0)return t.copy(n);fh.subVectors(e,s);let f=Cr.dot(fh),u=Rr.dot(fh);if(f>=0&&u<=f)return t.copy(s);let a=h*u-f*c;if(a<=0&&h>=0&&f<=0&&h-f>0)return o=h/(h-f),t.copy(n).addScaledVector(Cr,o);dh.subVectors(e,r);let d=Cr.dot(dh),m=Rr.dot(dh);if(m>=0&&d<=m)return t.copy(r);let _=d*c-h*m;if(_<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(Rr,l);let p=f*m-d*u;if(p<=0&&u-f>=0&&d-m>=0)return Cf.subVectors(r,s),l=(u-f)/(u-f+(d-m)),t.copy(s).addScaledVector(Cf,l);let g=1/(p+_+a);return o=_*g,l=a*g,t.copy(n).addScaledVector(Cr,o).addScaledVector(Rr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),Oa.subVectors(this.max,yo),Pr.subVectors(e.a,yo),Ir.subVectors(e.b,yo),Lr.subVectors(e.c,yo),Rs.subVectors(Ir,Pr),Ps.subVectors(Lr,Ir),Qs.subVectors(Pr,Lr);let t=[0,-Rs.z,Rs.y,0,-Ps.z,Ps.y,0,-Qs.z,Qs.y,Rs.z,0,-Rs.x,Ps.z,0,-Ps.x,Qs.z,0,-Qs.x,-Rs.y,Rs.x,0,-Ps.y,Ps.x,0,-Qs.y,Qs.x,0];return!vh(t,Pr,Ir,Lr,Oa)||(t=[1,0,0,0,1,0,0,0,1],!vh(t,Pr,Ir,Lr,Oa))?!1:(Ba.crossVectors(Rs,Ps),t=[Ba.x,Ba.y,Ba.z],vh(t,Pr,Ir,Lr,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new B,new B,new B,new B,new B,new B,new B,new B],wi=new B,ka=new hn,Pr=new B,Ir=new B,Lr=new B,Rs=new B,Ps=new B,Qs=new B,yo=new B,Oa=new B,Ba=new B,er=new B;function vh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let l=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),h=e.dot(er),c=t.dot(er),f=n.dot(er);if(Math.max(-Math.max(h,c,f),Math.min(h,c,f))>l)return!1}return!0}var Xt=new B,Va=new $e,B0=0,jt=class extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):au(e,this.array)}};var Fo=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uo=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},V0=new hn,_o=new B,xh=new B,si=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):V0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(xh)),this.expandByPoint(_o.copy(e.center).sub(xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},G0=0,hi=new rt,yh=new Jt,Dr=new B,ni=new hn,bo=new hn,an=new B,bt=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d0(e)?Uo:Fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];bo.setFromBufferAttribute(l),this.morphTargetsRelative?(an.addVectors(ni.min,bo.min),ni.expandByPoint(an),an.addVectors(ni.max,bo.max),ni.expandByPoint(an)):(ni.expandByPoint(bo.min),ni.expandByPoint(bo.max))}ni.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],h=this.morphTargetsRelative;for(let c=0,f=l.count;c<f;c++)an.fromBufferAttribute(l,c),h&&(Dr.fromBufferAttribute(e,c),an.add(Dr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],h=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new B,h[T]=new B;let f=new B,u=new B,a=new B,d=new $e,m=new $e,_=new $e,p=new B,g=new B;function x(T,C,R){c[T]=c[C]=c[R]=1,f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),a.fromBufferAttribute(n,R),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),u.sub(f),a.sub(f),m.sub(d),_.sub(d);let P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(a,-m.y).multiplyScalar(P),g.copy(a).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(P),l[T].add(p),l[C].add(p),l[R].add(p),h[T].add(g),h[C].add(g),h[R].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,C=S.length;T<C;++T){let R=S[T],P=R.start,A=R.count;for(let E=P,I=P+A;E<I;E+=3)x(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let y=new B,w=new B,b=new B,v=new B;function M(T){b.fromBufferAttribute(s,T),v.copy(b);let C=l[T];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),w.crossVectors(v,C);let P=w.dot(h[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,P)}for(let T=0,C=n.count;T<C;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let a=0,d=n.count;a<d;a++)n.setXYZ(a,0,0,0);let s=new B,r=new B,o=new B,l=new B,h=new B,c=new B,f=new B,u=new B;if(e)for(let a=0,d=e.count;a<d;a+=3){let m=e.getX(a+0),_=e.getX(a+1),p=e.getX(a+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),l.fromBufferAttribute(n,m),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),l.add(f),h.add(f),c.add(f),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let a=0,d=t.count;a<d;a+=3)s.fromBufferAttribute(t,a+0),r.fromBufferAttribute(t,a+1),o.fromBufferAttribute(t,a+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(a+0,f.x,f.y,f.z),n.setXYZ(a+1,f.x,f.y,f.z),n.setXYZ(a+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(l,h){let c=l.array,f=l.itemSize,u=l.normalized,a=new c.constructor(h.length*f),d=0,m=0;for(let _=0,p=h.length;_<p;_++){l.isInterleavedBufferAttribute?d=h[_]*l.data.stride+l.offset:d=h[_]*f;for(let g=0;g<f;g++)a[m++]=c[d++]}return new jt(a,f,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],c=e(h,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let h=[],c=r[l];for(let f=0,u=c.length;f<u;f++){let a=c[f],d=e(a,n);h.push(d)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,h=o.length;l<h;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],f=[];for(let u=0,a=c.length;u<a;u++){let d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(s[h]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],u=r[c];for(let a=0,d=u.length;a<d;a++)f.push(u[a].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=Os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new B,Zt=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):au(e,this.data.array)}},_h=new B,H0=new B,W0=new st,Si=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_h.subVectors(n,t).cross(H0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||W0.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},q0=0,Ni=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Us,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Oh,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let h=r[l];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var as=new B,bh=new B,Ga=new B,Ha=new B,zo=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bh.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Ha.copy(this.origin).sub(bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ga),l=Ha.dot(this.direction),h=-Ha.dot(Ga),c=Ha.lengthSq(),f=Math.abs(1-o*o),u,a,d,m;if(f>0)if(u=o*h-l,a=o*l-h,m=r*f,u>=0)if(a>=-m)if(a<=m){let _=1/f;u*=_,a*=_,d=u*(u+o*a+2*l)+a*(o*u+a+2*h)+c}else a=r,u=Math.max(0,-(o*a+l)),d=-u*u+a*(a+2*h)+c;else a=-r,u=Math.max(0,-(o*a+l)),d=-u*u+a*(a+2*h)+c;else a<=-m?(u=Math.max(0,-(-o*r+l)),a=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+a*(a+2*h)+c):a<=m?(u=0,a=Math.min(Math.max(-r,-h),r),d=a*(a+2*h)+c):(u=Math.max(0,-(o*r+l)),a=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+a*(a+2*h)+c);else a=o>0?-r:r,u=Math.max(0,-(o*a+l)),d=-u*u+a*(a+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bh).addScaledVector(Ga,a),d}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,h=n+o;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,h,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,a=this.origin;return c>=0?(n=(e.min.x-a.x)*c,s=(e.max.x-a.x)*c):(n=(e.max.x-a.x)*c,s=(e.min.x-a.x)*c),f>=0?(r=(e.min.y-a.y)*f,o=(e.max.y-a.y)*f):(r=(e.max.y-a.y)*f,o=(e.min.y-a.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(e.min.z-a.z)*u,h=(e.max.z-a.z)*u):(l=(e.max.z-a.z)*u,h=(e.min.z-a.z)*u),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,h=l.x,c=l.y,f=l.z,u=e.x-o.x,a=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(h),w=Math.abs(c),b=Math.abs(f),v,M,T,C,R,P,A,E,I,D,F,z;if(y>=w&&y>=b?(T=h,P=u,I=m,z=g,h>=0?(v=c,M=f,C=a,R=d,A=_,E=p,D=x,F=S):(v=f,M=c,C=d,R=a,A=p,E=_,D=S,F=x)):w>=b?(T=c,P=a,I=_,z=x,c>=0?(v=f,M=h,C=d,R=u,A=p,E=m,D=S,F=g):(v=h,M=f,C=u,R=d,A=m,E=p,D=g,F=S)):(T=f,P=d,I=p,z=S,f>=0?(v=h,M=c,C=u,R=a,A=m,E=_,D=g,F=x):(v=c,M=h,C=a,R=u,A=_,E=m,D=x,F=g)),T===0)return null;let U=v/T,O=M/T,V=1/T,$=C-U*P,ie=R-O*P,Z=A-U*I,se=E-O*I,re=D-U*z,fe=F-O*z,he=re*se-fe*Z,ge=$*fe-ie*re,J=Z*ie-se*$;if(s){if(he<0||ge<0||J<0)return null}else if((he<0||ge<0||J<0)&&(he>0||ge>0||J>0))return null;let j=he+ge+J;if(j===0)return null;let ye=V*(he*P+ge*I+J*z);return(j>0?ye<0:ye>0)?null:this.at(ye/j,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vl=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pf=new rt,tr=new zo,Wa=new si,If=new B,qa=new B,Xa=new B,Ya=new B,Mh=new B,Za=new B,Lf=new B,$a=new B,Qe=class extends Jt{constructor(e=new bt,t=new vl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Za.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let f=l[h],u=r[h];f!==0&&(Mh.fromBufferAttribute(u,e),o?Za.addScaledVector(Mh,f):Za.addScaledVector(Mh.sub(t),f))}t.add(Za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(Wa.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Wa,If)===null||tr.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),tr.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,h=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,a=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,_=a.length;m<_;m++){let p=a[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,w=S;y<w;y+=3){let b=l.getX(y),v=l.getX(y+1),M=l.getX(y+2);s=ja(this,g,e,n,c,f,u,b,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=l.getX(p),S=l.getX(p+1),y=l.getX(p+2);s=ja(this,o,e,n,c,f,u,x,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,_=a.length;m<_;m++){let p=a[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(h.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,w=S;y<w;y+=3){let b=y,v=y+1,M=y+2;s=ja(this,g,e,n,c,f,u,b,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=p,S=p+1,y=p+2;s=ja(this,o,e,n,c,f,u,x,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function X0(i,e,t,n,s,r,o,l){let h;if(e.side===zn?h=n.intersectTriangle(o,r,s,!0,l):h=n.intersectTriangle(s,r,o,e.side===zi,l),h===null)return null;$a.copy(l),$a.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:i}}function ja(i,e,t,n,s,r,o,l,h,c){i.getVertexPosition(l,qa),i.getVertexPosition(h,Xa),i.getVertexPosition(c,Ya);let f=X0(i,e,t,n,qa,Xa,Ya,Lf);if(f){let u=new B;Ls.getBarycoord(Lf,qa,Xa,Ya,u),s&&(f.uv=Ls.getInterpolatedAttribute(s,l,h,c,u,new $e)),r&&(f.uv1=Ls.getInterpolatedAttribute(r,l,h,c,u,new $e)),o&&(f.normal=Ls.getInterpolatedAttribute(o,l,h,c,u,new B),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let a={a:l,b:h,c,normal:new B,materialIndex:0};Ls.getNormal(qa,Xa,Ya,a.normal),f.face=a,f.barycoord=u}return f}var Ut=class extends Yt{constructor(e=null,t=1,n=1,s,r,o,l,h,c=ln,f=ln,u,a){super(null,o,l,h,c,f,s,r,u,a),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new rt,Df=new rt,Ja=[],Nf=new hn,Y0=new rt,Mo=new Qe,wo=new si,Fi=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Nf.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),wo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),e.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Df.multiplyMatrices(n,Nr),Mo.matrixWorld=Df,Mo.raycast(e,Ja);for(let o=0,l=Ja.length;o<l;o++){let h=Ja[o];h.instanceId=r,h.object=this,t.push(h)}Ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ut(new Float32Array(s*this.count),s,this.count,yn,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new si,Z0=new $e(.5,.5),Ka=new B,Ui=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],h=r[2],c=r[3],f=r[4],u=r[5],a=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,d-f,g-m,w-x).normalize(),s[1].setComponents(c+o,d+f,g+m,w+x).normalize(),s[2].setComponents(c+l,d+u,g+_,w+S).normalize(),s[3].setComponents(c-l,d-u,g-_,w-S).normalize(),n)s[4].setComponents(h,a,p,y).normalize(),s[5].setComponents(c-h,d-a,g-p,w-y).normalize();else if(s[4].setComponents(c-h,d-a,g-p,w-y).normalize(),t===ui)s[5].setComponents(c+h,d+a,g+p,w+y).normalize();else if(t===Br)s[5].setComponents(h,a,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=Z0.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ff=new rt,xl=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Ff,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var yl=class extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uf=new rt,Ih=new zo,Qa=new si,el=new B,ko=class extends Jt{constructor(e=new bt,t=new yl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Uf.copy(s).invert(),Ih.copy(e.ray).applyMatrix4(Uf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=n.index,u=n.attributes.position;if(c!==null){let a=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=a,_=d;m<_;m++){let p=c.getX(m);el.fromBufferAttribute(u,p),zf(el,p,h,s,e,t,this)}}else{let a=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=a,_=d;m<_;m++)el.fromBufferAttribute(u,m),zf(el,m,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function zf(i,e,t,n,s,r,o){let l=Ih.distanceSqToPoint(i);if(l<t){let h=new B;Ih.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends Yt{constructor(e=[],t=rr,n,s,r,o,l,h,c,f){super(e,t,n,s,r,o,l,h,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var vn=class extends Yt{constructor(e,t,n=kn,s,r,o,l=ln,h=ln,c,f=hs,u=1){if(f!==hs&&f!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let a={width:e,height:t,depth:u};super(a,s,r,o,l,h,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bo=class extends vn{constructor(e,t=kn,n=rr,s,r,o=ln,l=ln,h,c=hs){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,l,h,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vo=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yr=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],f=[],u=[],a=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(u,2));function m(_,p,g,x,S,y,w,b,v,M,T){let C=y/v,R=w/M,P=y/2,A=w/2,E=b/2,I=v+1,D=M+1,F=0,z=0,U=new B;for(let O=0;O<D;O++){let V=O*R-A;for(let $=0;$<I;$++){let ie=$*C-P;U[_]=ie*x,U[p]=V*S,U[g]=E,c.push(U.x,U.y,U.z),U[_]=0,U[p]=0,U[g]=b>0?1:-1,f.push(U.x,U.y,U.z),u.push($/v),u.push(1-O/M),F+=1}}for(let O=0;O<M;O++)for(let V=0;V<v;V++){let $=a+V+I*O,ie=a+V+I*(O+1),Z=a+(V+1)+I*(O+1),se=a+(V+1)+I*O;h.push($,ie,se),h.push(ie,Z,se),z+=6}l.addGroup(d,z,T),d+=z,a+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _l=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),f(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let S=new B,y=new B,w=new B;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],y),d(t[b+2],w),h(S,y,w,x)}function h(x,S,y,w){let b=w+1,v=[];for(let M=0;M<=b;M++){v[M]=[];let T=x.clone().lerp(y,M/b),C=S.clone().lerp(y,M/b),R=b-M;for(let P=0;P<=R;P++)P===0&&M===b?v[M][P]=T:v[M][P]=T.clone().lerp(C,P/R)}for(let M=0;M<b;M++)for(let T=0;T<2*(b-M)-1;T++){let C=Math.floor(T/2);T%2===0?(a(v[M][C+1]),a(v[M+1][C]),a(v[M][C])):(a(v[M][C+1]),a(v[M+1][C+1]),a(v[M+1][C]))}}function c(x){let S=new B;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function f(){let x=new B;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=p(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(y,1-w)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let S=o[x+0],y=o[x+2],w=o[x+4],b=Math.max(S,y,w),v=Math.min(S,y,w);b>.9&&v<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function a(x){r.push(x.x,x.y,x.z)}function d(x,S){let y=x*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function m(){let x=new B,S=new B,y=new B,w=new B,b=new $e,v=new $e,M=new $e;for(let T=0,C=0;T<r.length;T+=9,C+=6){x.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),w.copy(x).add(S).add(y).divideScalar(3);let R=p(w);_(b,C+0,x,R),_(v,C+2,S,R),_(M,C+4,y,R)}}function _(x,S,y,w){w<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var bl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,h=r-1,c;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let f=n[s],a=n[s+1]-f,d=(o-f)/a;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),h=t||(o.isVector2?new $e:new B);return h.copy(l).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],l=new B,h=new rt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),a=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),a<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function lu(){let i=0,e=0,t=0,n=0;function s(r,o,l,h){i=r,e=l,t=-3*r+3*o-2*l-h,n=2*r-2*o+l+h}return{initCatmullRom:function(r,o,l,h,c){s(o,l,c*(l-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,l,h,c,f,u){let a=(o-r)/c-(l-r)/(c+f)+(l-o)/f,d=(l-o)/f-(h-o)/(f+u)+(h-l)/u;a*=f,d*=f,s(o,l,a,d)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var kf=new B,Of=new B,wh=new lu,Sh=new lu,Th=new lu,us=class extends bl{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),h=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let c,f;this.closed||l>0?c=s[(l-1)%r]:(Of.subVectors(s[0],s[1]).add(s[0]),c=Of);let u=s[l%r],a=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(a),d),p=Math.pow(a.distanceToSquared(f),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),wh.initNonuniformCatmullRom(c.x,u.x,a.x,f.x,m,_,p),Sh.initNonuniformCatmullRom(c.y,u.y,a.y,f.y,m,_,p),Th.initNonuniformCatmullRom(c.z,u.z,a.z,f.z,m,_,p)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(c.x,u.x,a.x,f.x,this.tension),Sh.initCatmullRom(c.y,u.y,a.y,f.y,this.tension),Th.initCatmullRom(c.z,u.z,a.z,f.z,this.tension));return n.set(wh.calc(h),Sh.calc(h),Th.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Go=class i extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ct=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),h=Math.floor(s),c=l+1,f=h+1,u=e/l,a=t/h,d=[],m=[],_=[],p=[];for(let g=0;g<f;g++){let x=g*a-o;for(let S=0;S<c;S++){let y=S*u-r;m.push(y,-x,0),_.push(0,0,1),p.push(S/l),p.push(1-g/h)}}for(let g=0;g<h;g++)for(let x=0;x<l;x++){let S=x+c*g,y=x+c*(g+1),w=x+1+c*(g+1),b=x+1+c*g;d.push(S,y,b),d.push(y,w,b)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bf(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let s in n)e[s]=n[s]}return e}function Bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Pd={clone:lr,merge:Pn},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,et=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ho=class extends Ni{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wo=class extends Ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wl=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends Ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],h=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Rh:r=e,l=2*t-n;break;case Ph:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Rh:o=e,h=2*n-t;break;case Ph:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(h-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,f=this._offsetPrev,u=this._offsetNext,a=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,p=_*m,g=-a*p+2*a*_-a*m,x=(1+a)*p+(-1.5-2*a)*_+(-.5+a)*m+1,S=(-1-d)*p+(1.5+d)*_+.5*m,y=d*p-d*_;for(let w=0;w!==l;++w)r[w]=g*o[f+w]+x*o[c+w]+S*o[h+w]+y*o[u+w];return r}},Al=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,f=(n-t)/(s-t),u=1-f;for(let a=0;a!==l;++a)r[a]=o[c+a]*u+o[h+a]*f;return r}},El=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends Ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,f=this.inTangents,u=this.outTangents;if(!f||!u){let m=(n-t)/(s-t),_=1-m;for(let p=0;p!==l;++p)r[p]=o[c+p]*_+o[h+p]*m;return r}let a=l*2,d=e-1;for(let m=0;m!==l;++m){let _=o[c+m],p=o[h+m],g=d*a+m*2,x=u[g],S=u[g+1],y=e*a+m*2,w=f[y],b=f[y+1],v=Q0(n,t,x,w,s);r[m]=Id(v,_,S,b,p)}return r}};function Id(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function K0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Q0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=Id(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let h=K0(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fr(t,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fr(e.times,Array),values:Fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),tl(e.settings)&&(n.settings={inTangents:Fr(e.settings.inTangents,Array),outTangents:Fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case dl:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case Eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;tl(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;tl(this.settings)&&(Gf(this.settings.inTangents,e),Gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){tt("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(o!==null&&o>h){tt("KeyframeTrack: Out of order keys.",this,l,h,o),e=!1;break}o=h}if(s!==void 0&&p0(s))for(let l=0,h=s.length;l!==h;++l){let c=s[l];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,o=1;for(let l=1;l<r;++l){let h=!1,c=e[l],f=e[l+1];if(c!==f&&(l!==1||c!==e[0]))if(s)h=!0;else{let u=l*n,a=u-n,d=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[a+m]||_!==t[d+m]){h=!0;break}}}if(h){if(l!==o){e[o]=e[l];let u=l*n,a=o*n;for(let d=0;d!==n;++d)t[a+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=dl;var Ns=class extends ri{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Eo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Rl.prototype.ValueTypeName="color";var Pl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Pl.prototype.ValueTypeName="number";var Il=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(n-t)/(s-t),c=e*l;for(let f=c+l;c!==f;c+=4)cn.slerpFlat(r,0,o,c-l,o,c,h);return r}},qo=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ri{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Eo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,l),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,a=c.length;u<a;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new Dl,Nl=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yo=class extends Xo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ah=new rt,Hf=new B,Wf=new B,Fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nl=new B,il=new cn,Ii=new B,Zo=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,il,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nl,il,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new B,qf=new $e,Xf=new $e,gn=class extends Zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,qf,Xf),t.subVectors(Xf,qf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fs=class extends Zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lh=class extends Fl{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$o=class extends Xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Kt=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ur=-90,zr=1,Zr=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Ur,zr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Ur,zr,e,t);r.layers=this.layers,this.add(r);let o=new gn(Ur,zr,e,t);o.layers=this.layers,this.add(o);let l=new gn(Ur,zr,e,t);l.layers=this.layers,this.add(l);let h=new gn(Ur,zr,e,t);h.layers=this.layers,this.add(h);let c=new gn(Ur,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,h]=t;for(let c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,h,c,f]=this.children,u=e.getRenderTarget(),a=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,a,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ul=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",e1=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",t1="[^"+hu.replace("\\.","")+"]",n1=/((?:WC+[\/:])*)/.source.replace("WC",uu),i1=/(WCOD+)?/.source.replace("WCOD",t1),s1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),r1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),o1=new RegExp("^"+n1+i1+s1+r1+"$"),a1=["material","materials","bones","map"],Dh=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e1,"")}static parseTrackName(e){let t=o1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);a1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Dh;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q3=new Float32Array(1);var Un=class extends gl{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Nh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function fu(i,e,t,n){let s=l1(n);switch(t){case Kh:return i*e;case yn:return i*e/s.components*s.byteLength;case Hl:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case Qh:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case ql:return i*e*4/s.components*s.byteLength;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Xl:case Zl:return Math.max(i,8)*Math.max(e,8)/2;case jl:case Jl:case Ql:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:case ia:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case vc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sa:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l1(i){switch(i){case Cn:case Zh:return{byteLength:1,components:1};case Jr:case $h:case On:return{byteLength:2,components:1};case Vl:case Gl:return{byteLength:2,components:4};case kn:case Bl:case Zn:return{byteLength:4,components:1};case jh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ep(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function h1(i){let e=new WeakMap;function t(l,h){let c=l.array,f=l.usage,u=c.byteLength,a=i.createBuffer();i.bindBuffer(h,a),i.bufferData(h,c,f),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:a,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let f=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,f);else{u.sort((d,m)=>d.start-m.start);let a=0;for(let d=1;d<u.length;d++){let m=u[a],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++a,u[a]=_)}u.length=a+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];i.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:o}}var u1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f1=`#ifdef USE_ALPHAHASH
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
#endif`,d1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v1=`#ifdef USE_AOMAP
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
#endif`,x1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y1=`#ifdef USE_BATCHING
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
#endif`,_1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S1=`#ifdef USE_IRIDESCENCE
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
#endif`,T1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N1=`#define PI 3.141592653589793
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
} // validated`,F1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",V1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J1=`#ifdef USE_GRADIENTMAP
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
}`,K1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,lg=`uniform sampler2D dfgLUT;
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
}`,cg=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform float backgroundBlurriness;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,xv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Cv=`#define MATCAP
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
}`,Rv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Iv=`#define NORMAL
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
}`,Lv=`#define PHONG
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
}`,Dv=`#define PHONG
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
}`,Nv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,Uv=`#define TOON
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
}`,zv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:u1,alphahash_pars_fragment:f1,alphamap_fragment:d1,alphamap_pars_fragment:p1,alphatest_fragment:m1,alphatest_pars_fragment:g1,aomap_fragment:v1,aomap_pars_fragment:x1,batching_pars_vertex:y1,batching_vertex:_1,begin_vertex:b1,beginnormal_vertex:M1,bsdfs:w1,iridescence_fragment:S1,bumpmap_pars_fragment:T1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:E1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:R1,color_fragment:P1,color_pars_fragment:I1,color_pars_vertex:L1,color_vertex:D1,common:N1,defaultnormal_vertex:F1,displacementmap_pars_vertex:U1,displacementmap_vertex:z1,emissivemap_fragment:k1,emissivemap_pars_fragment:O1,colorspace_fragment:B1,colorspace_pars_fragment:V1,envmap_fragment:G1,envmap_common_pars_fragment:H1,envmap_pars_fragment:W1,envmap_pars_vertex:q1,envmap_physical_pars_fragment:ng,envmap_vertex:X1,fog_vertex:Y1,fog_pars_vertex:Z1,fog_fragment:$1,fog_pars_fragment:j1,gradientmap_pars_fragment:J1,lightmap_pars_fragment:K1,lights_lambert_fragment:Q1,lights_lambert_pars_fragment:eg,lights_pars_begin:tg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:og,lights_physical_fragment:ag,lights_physical_pars_fragment:lg,lights_fragment_begin:cg,lights_fragment_maps:hg,lights_fragment_end:ug,lightprobes_pars_fragment:fg,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:vg,map_pars_fragment:xg,map_particle_fragment:yg,map_particle_pars_fragment:_g,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:wg,morphcolor_vertex:Sg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Eg,normal_fragment_begin:Cg,normal_fragment_maps:Rg,normal_pars_fragment:Pg,normal_pars_vertex:Ig,normal_vertex:Lg,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:zg,opaque_fragment:kg,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:Vg,dithering_fragment:Gg,dithering_pars_fragment:Hg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Zg,shadowmask_pars_fragment:$g,skinbase_vertex:jg,skinning_pars_vertex:Jg,skinning_vertex:Kg,skinnormal_vertex:Qg,specularmap_fragment:ev,specularmap_pars_fragment:tv,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:sv,transmission_pars_fragment:rv,uv_pars_fragment:ov,uv_pars_vertex:av,uv_vertex:lv,worldpos_vertex:cv,background_vert:hv,background_frag:uv,backgroundCube_vert:fv,backgroundCube_frag:dv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:vv,distance_vert:xv,distance_frag:yv,equirect_vert:_v,equirect_frag:bv,linedashed_vert:Mv,linedashed_frag:wv,meshbasic_vert:Sv,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Ev,meshmatcap_vert:Cv,meshmatcap_frag:Rv,meshnormal_vert:Pv,meshnormal_frag:Iv,meshphong_vert:Lv,meshphong_frag:Dv,meshphysical_vert:Nv,meshphysical_frag:Fv,meshtoon_vert:Uv,meshtoon_frag:zv,points_vert:kv,points_frag:Ov,shadow_vert:Bv,shadow_frag:Vv,sprite_vert:Gv,sprite_frag:Hv},Ne={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Vi={basic:{uniforms:Pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Pn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Pn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Pn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Pn([Ne.points,Ne.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Pn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Pn([Ne.common,Ne.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Pn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Pn([Ne.sprite,Ne.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Pn([Ne.common,Ne.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Pn([Ne.lights,Ne.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Vi.physical={uniforms:Pn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var wc={r:0,b:0,g:0},Wv=new rt,tp=new st;tp.set(-1,0,0,0,1,0,0,0,1);function qv(i,e,t,n,s,r){let o=new qe(0),l=s===!0?0:1,h,c,f=null,u=0,a=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=e.get(S,y)}return S}function m(x){let S=!1,y=d(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new Qe(new Yr(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:lr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tp),c.material.toneMapped=xt.getTransfer(y.colorSpace)!==Tt,(f!==y||u!==y.version||a!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,a=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Qe(new Ct(2,2),new et({name:"BackgroundMaterial",uniforms:lr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=xt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||a!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,a=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function p(x,S){x.getRGB(wc,cu(i)),t.buffers.color.setClear(wc.r,wc.g,wc.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:m,addToRenderList:_,dispose:g}}function Xv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=a(null),r=s,o=!1;function l(R,P,A,E,I){let D=!1,F=u(R,E,A,P);r!==F&&(r=F,c(r.object)),D=d(R,E,A,I),D&&m(R,E,A,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(R,P,A,E),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function h(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function f(R){return i.deleteVertexArray(R)}function u(R,P,A,E){let I=E.wireframe===!0,D=n[P.id];D===void 0&&(D={},n[P.id]=D);let F=R.isInstancedMesh===!0?R.id:0,z=D[F];z===void 0&&(z={},D[F]=z);let U=z[A.id];U===void 0&&(U={},z[A.id]=U);let O=U[I];return O===void 0&&(O=a(h()),U[I]=O),O}function a(R){let P=[],A=[],E=[];for(let I=0;I<t;I++)P[I]=0,A[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:E,object:R,attributes:{},index:null}}function d(R,P,A,E){let I=r.attributes,D=P.attributes,F=0,z=A.getAttributes();for(let U in z)if(z[U].location>=0){let V=I[U],$=D[U];if($===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),V===void 0||V.attribute!==$||$&&V.data!==$.data)return!0;F++}return r.attributesNum!==F||r.index!==E}function m(R,P,A,E){let I={},D=P.attributes,F=0,z=A.getAttributes();for(let U in z)if(z[U].location>=0){let V=D[U];V===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(V=R.instanceColor));let $={};$.attribute=V,V&&V.data&&($.data=V.data),I[U]=$,F++}r.attributes=I,r.attributesNum=F,r.index=E}function _(){let R=r.newAttributes;for(let P=0,A=R.length;P<A;P++)R[P]=0}function p(R){g(R,0)}function g(R,P){let A=r.newAttributes,E=r.enabledAttributes,I=r.attributeDivisors;A[R]=1,E[R]===0&&(i.enableVertexAttribArray(R),E[R]=1),I[R]!==P&&(i.vertexAttribDivisor(R,P),I[R]=P)}function x(){let R=r.newAttributes,P=r.enabledAttributes;for(let A=0,E=P.length;A<E;A++)P[A]!==R[A]&&(i.disableVertexAttribArray(A),P[A]=0)}function S(R,P,A,E,I,D,F){F===!0?i.vertexAttribIPointer(R,P,A,I,D):i.vertexAttribPointer(R,P,A,E,I,D)}function y(R,P,A,E){_();let I=E.attributes,D=A.getAttributes(),F=P.defaultAttributeValues;for(let z in D){let U=D[z];if(U.location>=0){let O=I[z];if(O===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){let V=O.normalized,$=O.itemSize,ie=e.get(O);if(ie===void 0)continue;let Z=ie.buffer,se=ie.type,re=ie.bytesPerElement,fe=se===i.INT||se===i.UNSIGNED_INT||O.gpuType===Bl;if(O.isInterleavedBufferAttribute){let he=O.data,ge=he.isInterleavedBuffer===!0?he.stride:he.itemSize,J=O.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)g(U.location+j,he.meshPerAttribute);R.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let j=0;j<U.locationSize;j++)p(U.location+j);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let j=0;j<U.locationSize;j++)S(U.location+j,$/U.locationSize,se,V,ge*re,(J+$/U.locationSize*j)*re,fe)}else{if(O.isInstancedBufferAttribute){for(let he=0;he<U.locationSize;he++)g(U.location+he,O.meshPerAttribute);R.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let he=0;he<U.locationSize;he++)p(U.location+he);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let he=0;he<U.locationSize;he++)S(U.location+he,$/U.locationSize,se,V,$*re,$/U.locationSize*he*re,fe)}}else if(F!==void 0){let V=F[z];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(U.location,V);break;case 3:i.vertexAttrib3fv(U.location,V);break;case 4:i.vertexAttrib4fv(U.location,V);break;default:i.vertexAttrib1fv(U.location,V)}}}}x()}function w(){T();for(let R in n){let P=n[R];for(let A in P){let E=P[A];for(let I in E){let D=E[I];for(let F in D)f(D[F].object),delete D[F];delete E[I]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let A in P){let E=P[A];for(let I in E){let D=E[I];for(let F in D)f(D[F].object),delete D[F];delete E[I]}}delete n[R.id]}function v(R){for(let P in n){let A=n[P];for(let E in A){let I=A[E];if(I[R.id]===void 0)continue;let D=I[R.id];for(let F in D)f(D[F].object),delete D[F];delete I[R.id]}}}function M(R){for(let P in n){let A=n[P],E=R.isInstancedMesh===!0?R.id:0,I=A[E];if(I!==void 0){for(let D in I){let F=I[D];for(let z in F)f(F[z].object),delete F[z];delete I[D]}delete A[E],Object.keys(A).length===0&&delete n[P]}}}function T(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Yv(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),t.update(c,n,f))}function l(h,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let a=0;for(let d=0;d<f;d++)a+=c[d];t.update(a,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Zv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==xn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let M=v===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Cn&&v!==Zn&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=h(c);f!==c&&(Ke("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),a=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:a,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:b}}function $v(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Si,l=new st,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,a){let d=u.length!==0||a||n!==0||s;return s=a,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,a){t=f(u,a,0)},this.setState=function(u,a,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?f(null):c();else{let x=r?0:n,S=x*4,y=g.clippingState||null;h.value=y,y=f(m,a,S,d);for(let w=0;w!==S;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,a,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=h.value,m!==!0||p===null){let g=d+_*4,x=a.matrixWorldInverse;l.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,y=d;S!==_;++S,y+=4)o.copy(u[S]).applyMatrix4(x,l),o.normal.toArray(p,y),p[y+3]=o.constant}h.value=p,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var la=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yr(5,5,5),r=new et({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:ir});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),l=t.minFilter;return t.minFilter===Wt&&(t.minFilter=dt),new Zr(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Dd=256,jv=3,Jv=20,np=256,ip=16,Kv=3,Qv=new B,ex=new qe,Tc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Qe(new Yr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=Qv}=r,h=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,a=h.autoClearColor,d=h.autoClearDepth,m=h.autoClearStencil,_=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,_===null&&(e.background=h.getClearColor(ex));let p=new Zr(n,s,f);return p.position.copy(l),p.update(h,e),h.autoClear=u,h.autoClearColor=a,h.autoClearDepth=d,h.autoClearStencil=m,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dd,ru(e))}_fromTexture(e,t){e.mapping===rr||e.mapping===jr?this._setSize(e.image.length===0?Dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nd(e,!1,!1),n=Math.log2(e)-jv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rr||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tx(),this._integrationMaterial=nx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ip);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Kv)r.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{let h=l>0?Math.log2(t)+.5*Math.log2(6/(np*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Nd(i,e,t){return new la(i,{minFilter:Wt,generateMipmaps:e,type:On,colorSpace:Co,depthBuffer:t})}function ca(i,e,t){return new et({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:zn,blending:ir,depthTest:!1,depthWrite:!1})}function tx(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`)}function nx(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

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
	`)}function ix(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jv}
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
	`)}function Fd(){return ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ud(){return ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,d=!1){return a==null?null:d?o(a):r(a)}function r(a){if(a&&a.isTexture){let d=a.mapping;if(d===zl||d===kl)if(e.has(a)){let m=e.get(a).texture;return l(m,a.mapping)}else{let m=a.image;if(m&&m.height>0){let _=new la(m.height);return _.fromEquirectangularTexture(i,a),e.set(a,_),a.addEventListener("dispose",c),l(_.texture,a.mapping)}else return null}}return a}function o(a){if(a&&a.isTexture&&a.isPMREMTexture!==!0){let d=a.mapping,m=d===zl||d===kl,_=d===rr||d===jr;if(m||_){let p=t.get(a),g=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return n===null&&(n=new Tc(i)),p=m?n.fromEquirectangular(a,p):n.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let x=a.image;return m&&x&&x.height>0||_&&x&&h(x)?(n===null&&(n=new Tc(i)),p=m?n.fromEquirectangular(a):n.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",f),p.texture):null}}}return a}function l(a,d){return d===zl?a.mapping=rr:d===kl&&(a.mapping=jr),a}function h(a){let d=0,m=6;for(let _=0;_<m;_++)a[_]!==void 0&&d++;return d===m}function c(a){let d=a.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(a){let d=a.target;d.removeEventListener("dispose",f);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&So("WebGLRenderer: "+n+" extension not supported."),s}}}function ox(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function l(m){h(m.target)}function h(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",l),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function f(m){let _=m.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,S=p.count>=65535?Uo:Fo,y=new S(Math.ceil(x/3)*6,1),w=y.array;if(_!==null){let v=_.array;g=_.version;for(let M=0,T=0;M<x;M+=3){let C=v[M+0],R=v[M+1],P=v[M+2];w[T++]=C,w[T++]=R,w[T++]=R,w[T++]=P,w[T++]=P,w[T++]=C}}else{g=p.version;for(let v=0,M=0;v<x;v+=3){let T=v+0,C=v+1,R=v+2;w[M++]=T,w[M++]=C,w[M++]=C,w[M++]=R,w[M++]=R,w[M++]=T}}y.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,y)}function a(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&h(_)}}return{get:c,update:f,getWireframeAttribute:a,dispose:d}}function ax(i,e,t){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function h(u,a){i.drawElements(n,a,r,u*o),t.update(a,n,1)}function c(u,a,d){d!==0&&(i.drawElementsInstanced(n,a,r,u*o,d),t.update(a,n,d))}function f(u,a,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=a[p];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=f}function lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,e,t){let n=new WeakMap,s=new Je;function r(o,l,h){let c=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=f!==void 0?f.length:0,a=n.get(l);if(a===void 0||a.count!==u){let T=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",T)};a!==void 0&&a.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let y=l.attributes.position.count*S,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*u),v=new Lo(b,y,w,u);v.type=Zn,v.needsUpdate=!0;let M=S*4;for(let C=0;C<u;C++){let R=p[C],P=g[C],A=x[C],E=y*w*4*C;for(let I=0;I<R.count;I++){let D=I*M;d===!0&&(s.fromBufferAttribute(R,I),b[E+D+0]=s.x,b[E+D+1]=s.y,b[E+D+2]=s.z,b[E+D+3]=0),m===!0&&(s.fromBufferAttribute(P,I),b[E+D+4]=s.x,b[E+D+5]=s.y,b[E+D+6]=s.z,b[E+D+7]=0),_===!0&&(s.fromBufferAttribute(A,I),b[E+D+8]=s.x,b[E+D+9]=s.y,b[E+D+10]=s.z,b[E+D+11]=A.itemSize===4?s.w:1)}}a={count:u,texture:v,size:new $e(y,w)},n.set(l,a),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",a.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",a.size)}return{update:r}}function hx(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,u=c.geometry,a=e.get(c,u);if(r.get(a)!==f&&(e.update(a),r.set(a,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return a}function l(){r=new WeakMap}function h(c){let f=c.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:l}}var ux={[Bh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Hh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function fx(i,e,t,n,s,r){let o=new Et(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,c=null,f=new bt;f.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),a=new Qe(f,u),d=new fs(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,x=null,S=[],y=!1;this.setSize=function(w,b){o.setSize(w,b),l!==null&&l.setSize(w,b),h!==null&&h.setSize(w,b);for(let v=0;v<S.length;v++){let M=S[v];M.setSize&&M.setSize(w,b)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let b=o.width,v=o.height;S.length>0&&l===null&&(l=new Et(b,v,{type:On,depthBuffer:!1,stencilBuffer:!1}),h=new Et(b,v,{type:On,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(T=>T.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new vn(b,v),r===!0&&(c.format=ds,c.type=or)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let T=0;T<S.length;T++){let C=S[T];C.setSize&&C.setSize(b,v),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,b){if(p||w.toneMapping===Oi&&S.length===0)return!1;if(x=b,b!==null){let v=b.width,M=b.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return y===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Oi,!0},this.hasRenderPass=function(){return y},this.end=function(w,b){w.toneMapping=g,p=!0;let v=o,M=l;for(let T=0;T<S.length;T++){let C=S[T];C.enabled!==!1&&(C.render(w,M,v,b),C.needsSwap!==!1&&(v=M,M=M===l?h:l))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,u.defines={},xt.getTransfer(m)===Tt&&(u.defines.SRGB_TRANSFER="");let T=ux[_];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(x),w.render(a,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}var sp=new Yt,rp=new vn(1,1),op=new Bo(1),ap=new Lo,lp=new Wr,cp=new Oo,zd=[],kd=[],Od=new Float32Array(16),Bd=new Float32Array(9),Vd=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ec(i,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),en(t,n)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),en(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),en(t,n)}}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function Sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Cc(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cc(rp):r=sp,t.setTexture2D(e||r,s)}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lp,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cc(op):r=cp,t.setTextureCube(e||r,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ap,s)}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return vx;case 35675:return xx;case 35676:return yx;case 5124:case 35670:return _x;case 35667:case 35671:return bx;case 35668:case 35672:return Mx;case 35669:case 35673:return wx;case 5125:return Sx;case 36294:return Tx;case 36295:return Ax;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}function Dx(i,e){i.uniform1fv(this.addr,e)}function Nx(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Fx(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ux(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function zx(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kx(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ox(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bx(i,e){i.uniform1iv(this.addr,e)}function Vx(i,e){i.uniform2iv(this.addr,e)}function Gx(i,e){i.uniform3iv(this.addr,e)}function Hx(i,e){i.uniform4iv(this.addr,e)}function Wx(i,e){i.uniform1uiv(this.addr,e)}function qx(i,e){i.uniform2uiv(this.addr,e)}function Xx(i,e){i.uniform3uiv(this.addr,e)}function Yx(i,e){i.uniform4uiv(this.addr,e)}function Zx(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cc(rp):o=sp;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function $x(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lp,r[o])}function jx(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cc(op):o=cp;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function Jx(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ap,r[o])}function Kx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Fx;case 35666:return Ux;case 35674:return zx;case 35675:return kx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return Vx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return qx;case 36295:return Xx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Jx}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lx(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function Qx(i,e,t){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h&&(l=l|0),c===void 0||c==="["&&o+2===s){Gd(t,c===void 0?new mu(l,i,e):new gu(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new vu(l),Gd(t,u)),t=u}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),h=e.getUniformLocation(t,l.name);Qx(l,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ey=37297,ty=0;function ny(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var Wd=new st;function iy(i){xt._getMatrix(Wd,xt.workingColorSpace,i);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Ro:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ny(i.getShaderSource(e),l)}else return r}function sy(i,e){let t=iy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ry={[Bh]:"Linear",[Vh]:"Reinhard",[Gh]:"Cineon",[Hh]:"ACESFilmic",[qh]:"AgX",[Xh]:"Neutral",[Wh]:"Custom"};function oy(i,e){let t=ry[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new B;function ay(){xt.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function cy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function aa(i){return i!==""}function Xd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(uy,fy)}function fy(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xu(t)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(dy,py)}function py(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var my={[jo]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function gy(i){return my[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vy={[jr]:"ENVMAP_MODE_REFRACTION"};function xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yy={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function _y(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yy[i.combine]||"ENVMAP_BLENDING_NONE"}function by(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,h=gy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=xy(t),u=_y(t),a=ly(t),d=cy(r),m=s.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(aa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(_=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?ut.tonemapping_pars_fragment:"",t.toneMapping!==Oi?oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=xu(o),o=Xd(o,t),o=Yd(o,t),l=xu(l),l=Xd(l,t),l=Yd(l,t),o=Zd(o),l=Zd(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[a,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+_+o,S=g+p+l,y=Hd(s,s.VERTEX_SHADER,x),w=Hd(s,s.FRAGMENT_SHADER,S);s.attachShader(m,y),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(y)||"",A=s.getShaderInfoLog(w)||"",E=R.trim(),I=P.trim(),D=A.trim(),F=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,w);else{let U=qd(s,y,"vertex"),O=qd(s,w,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+U+`
`+O)}else E!==""?Ke("WebGLProgram: Program Info Log:",E):(I===""||D==="")&&(z=!1);z&&(C.diagnostics={runnable:F,programLog:E,vertexShader:{log:I,prefix:_},fragmentShader:{log:D,prefix:p}})}s.deleteShader(y),s.deleteShader(w),v=new Kr(s,m),M=hy(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,ey)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var My=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}};function wy(i){return i===zs||i===ia||i===sa}function Sy(i,e,t,n,s,r){let o=new Do,l=new yu,h=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,a={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function m(v,M,T,C,R,P){let A=C.fog,E=R.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||I,D),z=a[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let O=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,V=O!==void 0?O.length:0,$=0;E.morphAttributes.position!==void 0&&($=1),E.morphAttributes.normal!==void 0&&($=2),E.morphAttributes.color!==void 0&&($=3);let ie,Z,se,re;if(z){let De=Vi[z];ie=De.vertexShader,Z=De.fragmentShader}else{ie=v.vertexShader,Z=v.fragmentShader;let De=l.getVertexShaderStage(v),At=l.getFragmentShaderStage(v);l.update(v,De,At),se=De.id,re=At.id}let fe=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ge=R.isInstancedMesh===!0,J=R.isBatchedMesh===!0,j=!!v.map,ye=!!v.matcap,pe=!!F,ve=pe&&F.isPMREMTexture===!0,te=!!v.aoMap,me=!!v.lightMap,Le=!!v.bumpMap&&v.wireframe===!1,G=!!v.normalMap,q=!!v.displacementMap,oe=!!v.emissiveMap,Ue=!!v.metalnessMap,Oe=!!v.roughnessMap,Ze=v.anisotropy>0,H=v.clearcoat>0,lt=v.diffuseRoughness>0,it=v.dispersion>0,Te=v.retroreflectivity>0,xe=v.iridescence>0,yt=v.sheen>0,ze=v.transmission>0,Xe=Ze&&!!v.anisotropyMap,k=H&&!!v.clearcoatMap,L=H&&!!v.clearcoatNormalMap,K=H&&!!v.clearcoatRoughnessMap,_e=lt&&!!v.diffuseRoughnessMap,le=xe&&!!v.iridescenceMap,be=xe&&!!v.iridescenceThicknessMap,Pe=yt&&!!v.sheenColorMap,ce=yt&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Ae=!!v.specularColorMap,W=!!v.specularIntensityMap,de=ze&&!!v.transmissionMap,ae=ze&&!!v.thicknessMap,Ee=!!v.gradientMap,we=!!v.alphaMap,Se=v.alphaTest>0,We=!!v.alphaHash,ht=!!v.extensions,Me=Oi;v.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Me=i.toneMapping);let je=ve?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ct={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:ie,fragmentShader:Z,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:J,batchingColor:J&&R._colorsTexture!==null,instancing:ge,instancingColor:ge&&R.instanceColor!==null,instancingMorph:ge&&R.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:j,matcap:ye,envMap:pe,envMapMode:pe&&F.mapping,envMapPMREM:ve,envMapMaxLod:ve?je.length-1:null,envMapSize:ve?je[0].width:null,aoMap:te,lightMap:me,bumpMap:Le,normalMap:G,displacementMap:q,emissiveMap:oe,normalMapObjectSpace:G&&v.normalMapType===xd,normalMapTangentSpace:G&&v.normalMapType===ra,packedNormalMap:G&&v.normalMapType===ra&&wy(v.normalMap.format),metalnessMap:Ue,roughnessMap:Oe,anisotropy:Ze,anisotropyMap:Xe,clearcoat:H,clearcoatMap:k,clearcoatNormalMap:L,clearcoatRoughnessMap:K,diffuseRoughness:lt,diffuseRoughnessMap:_e,dispersion:it,retroreflection:Te,iridescence:xe,iridescenceMap:le,iridescenceThicknessMap:be,sheen:yt,sheenColorMap:Pe,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:Ae,specularIntensityMap:W,transmission:ze,transmissionMap:de,thicknessMap:ae,gradientMap:Ee,opaque:v.transparent===!1&&v.blending===Us&&v.alphaToCoverage===!1,alphaMap:we,alphaTest:Se,alphaHash:We,combine:v.combine,mapUv:j&&d(v.map.channel),aoMapUv:te&&d(v.aoMap.channel),lightMapUv:me&&d(v.lightMap.channel),bumpMapUv:Le&&d(v.bumpMap.channel),normalMapUv:G&&d(v.normalMap.channel),displacementMapUv:q&&d(v.displacementMap.channel),emissiveMapUv:oe&&d(v.emissiveMap.channel),metalnessMapUv:Ue&&d(v.metalnessMap.channel),roughnessMapUv:Oe&&d(v.roughnessMap.channel),anisotropyMapUv:Xe&&d(v.anisotropyMap.channel),clearcoatMapUv:k&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:L&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(v.sheenRoughnessMap.channel),specularMapUv:ue&&d(v.specularMap.channel),specularColorMapUv:Ae&&d(v.specularColorMap.channel),specularIntensityMapUv:W&&d(v.specularIntensityMap.channel),transmissionMapUv:de&&d(v.transmissionMap.channel),thicknessMapUv:ae&&d(v.thicknessMap.channel),alphaMapUv:we&&d(v.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(G||Ze),vertexNormals:!!E.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!E.attributes.uv&&(j||we),fog:!!A,useFog:v.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||E.attributes.normal===void 0&&G===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:$,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:P.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:j&&v.map.isVideoTexture===!0&&xt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:oe&&v.emissiveMap.isVideoTexture===!0&&xt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mt,flipSided:v.side===zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ht&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&v.extensions.multiDraw===!0||J)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=h.has(1),ct.vertexUv2s=h.has(2),ct.vertexUv3s=h.has(3),h.clear(),ct}function _(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)M.push(T),M.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(p(M,v),g(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let M=a[v.type],T;if(M){let C=Vi[M];T=Pd.clone(C.uniforms)}else T=v.uniforms;return T}function S(v,M){let T=f.get(M);return T!==void 0?++T.usedTimes:(T=new by(i,M,v,s),c.push(T),f.set(M,T)),T}function y(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){l.remove(v)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function Ty(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,h){i.get(o)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ay(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(a){let d=0;return a.isInstancedMesh&&(d+=2),a.isSkinnedMesh&&(d+=1),d}function l(a,d,m,_,p,g){let x=i[e];return x===void 0?(x={id:a.id,object:a,geometry:d,material:m,materialVariant:o(a),groupOrder:_,renderOrder:a.renderOrder,z:p,group:g},i[e]=x):(x.id=a.id,x.object=a,x.geometry=d,x.material=m,x.materialVariant=o(a),x.groupOrder=_,x.renderOrder=a.renderOrder,x.z=p,x.group=g),e++,x}function h(a,d,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let S=l(a,d,m,_,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(a,d,m,_,p,g){let x=l(a,d,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function f(a,d){t.length>1&&t.sort(a||Ay),n.length>1&&n.sort(d||jd),s.length>1&&s.sort(d||jd)}function u(){for(let a=e,d=i.length;a<d;a++){let m=i[a];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:u,sort:f}}function Ey(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jd,i.set(n,[o])):s>=r.length?(o=new Jd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new qe};break;case"SpotLight":t={position:new B,direction:new B,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Py=0;function Iy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ly(i){let e=new Cy,t=Ry(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new rt,o=new rt;function l(c){let f=0,u=0,a=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,x=0,S=0,y=0,w=0,b=0,v=0,M=0,T=0,C=0;c.sort(Iy);for(let P=0,A=c.length;P<A;P++){let E=c[P],I=E.color,D=E.intensity,F=E.distance,z=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===zs?z=E.shadow.map.texture:z=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)f+=I.r*D,u+=I.g*D,a+=I.b*D;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],D);C++}else if(E.isSunLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,V=t.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=V,n.sunShadowMap[m]=z;let $=O.getViewportCount();for(let ie=0;ie<$;ie++)n.sunShadowMatrix[_+ie]=O.getMatrix(ie),n.sunShadowCascade[_+ie]=O._cascadeData[ie];_+=$,m++}n.sun[d]=U,d++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,V=t.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=E.shadow.matrix,w++}n.directional[p]=U,p++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(I).multiplyScalar(D),U.distance=F,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[x]=U;let O=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,O.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,E.castShadow){let V=t.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=z,v++}x++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(I).multiplyScalar(D),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=U,S++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let O=E.shadow,V=t.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=U,g++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(D),U.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[y]=U,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=a;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==M||R.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=M,R.numLightProbes=C,n.version=Py++)}function h(c,f){let u=0,a=0,d=0,m=0,_=0,p=0,g=f.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[a];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),a++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:l,setupView:h,state:n}}function Kd(i){let e=new Ly(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function h(){e.setup(t),s.sort((u,a)=>u.priority-a.priority||u.id-a.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:l}}function Dy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Kd(i),e.set(s,[l])):r>=o.length?(l=new Kd(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fy=`uniform sampler2D shadow_pass;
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
}`,Uy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],zy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Qd=new rt,oa=new B,pu=new B;function ky(i,e,t){let n=new Ui,s=new $e,r=new $e,o=new Je,l=new wl,h=new Sl,c={},f=t.maxTextureSize,u={[zi]:zn,[zn]:zi,[mt]:mt},a=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Ny,fragmentShader:Fy}),d=a.clone();d.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(m,a),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let g=this.type;this.render=function(b,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===$f&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let T=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ir),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let A=g!==this.type;A&&v.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(I=>I.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,I=b.length;E<I;E++){let D=b[E],F=D.shadow;if(F===void 0){Ke("WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===$r){if(D.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Et(s.x,s.y,{format:zs,type:On,minFilter:dt,magFilter:dt,generateMipmaps:!1}),F.map.texture.name=D.name+".shadowMap",F.map.depthTexture=new vn(s.x,s.y,Zn),F.map.depthTexture.name=D.name+".shadowMapDepth",F.map.depthTexture.format=hs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ln,F.map.depthTexture.magFilter=ln}else D.isPointLight?(F.map=new la(s.x),F.map.depthTexture=new Bo(s.x,kn)):(F.map=new Et(s.x,s.y),F.map.depthTexture=new vn(s.x,s.y,kn)),F.map.depthTexture.name=D.name+".shadowMap",F.map.depthTexture.format=hs,this.type===jo?(F.map.depthTexture.compareFunction=U?eu:ar,F.map.depthTexture.minFilter=dt,F.map.depthTexture.magFilter=dt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ln,F.map.depthTexture.magFilter=ln);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let O=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();D.isPointLight!==!0&&F.updateMatrices(D,M);let V=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let $=0;$<O;$++){let ie=F.getCamera($);if(D.isPointLight){let Z=F.camera,se=F.matrix,re=D.distance||Z.far;re!==Z.far&&(Z.far=re,Z.updateProjectionMatrix()),oa.setFromMatrixPosition(D.matrixWorld),Z.position.copy(oa),pu.copy(Z.position),pu.add(Uy[$]),Z.up.copy(zy[$]),Z.lookAt(pu),Z.updateMatrixWorld(),se.makeTranslation(-oa.x,-oa.y,-oa.z),Qd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Qd,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,$),i.clear();else{$===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport($);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),P.viewport(o)}n=F.getFrustum($),y(v,M,ie,D,V,this.type)}F.isPointLightShadow!==!0&&this.type===$r&&x(F,M),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(T,C,R)};function x(b,v){let M=e.update(_);a.defines.VSM_SAMPLES!==b.blurSamples&&(a.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,a.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Et(s.x,s.y,{format:zs,type:On}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),a.uniforms.shadow_pass.value=b.map.depthTexture,a.uniforms.resolution.value.set(b.map.width,b.map.height),a.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,M,a,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,M,d,_,null)}function S(b,v,M,T){let C=null,R=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)C=R;else if(C=M.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=C.uuid,A=v.uuid,E=c[P];E===void 0&&(E={},c[P]=E);let I=E[A];I===void 0&&(I=C.clone(),E[A]=I,v.addEventListener("dispose",w)),C=I}if(C.visible=v.visible,C.wireframe=v.wireframe,T===$r?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=i.properties.get(C);P.light=M}return C}function y(b,v,M,T,C,R){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===$r)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let E=e.update(b),I=b.material;if(Array.isArray(I)){let D=E.groups;for(let F=0,z=D.length;F<z;F++){let U=D[F],O=I[U.materialIndex];if(O&&O.visible){let V=S(b,O,T,R);b.onBeforeShadow(i,b,v,M,E,V,U),i.renderBufferDirect(M,null,E,V,b,U),b.onAfterShadow(i,b,v,M,E,V,U)}}}else if(I.visible){let D=S(b,I,T,R);b.onBeforeShadow(i,b,v,M,E,D,null),i.renderBufferDirect(M,null,E,D,b,null),b.onAfterShadow(i,b,v,M,E,D,null)}}let A=b.children;for(let E=0,I=A.length;E<I;E++)y(A[E],v,M,T,C,R)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let T=c[M],C=b.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function Oy(i,e){function t(){let W=!1,de=new Je,ae=null,Ee=new Je(0,0,0,0);return{setMask:function(we){ae!==we&&!W&&(i.colorMask(we,we,we,we),ae=we)},setLocked:function(we){W=we},setClear:function(we,Se,We,ht,Me){Me===!0&&(we*=ht,Se*=ht,We*=ht),de.set(we,Se,We,ht),Ee.equals(de)===!1&&(i.clearColor(we,Se,We,ht),Ee.copy(de))},reset:function(){W=!1,ae=null,Ee.set(-1,0,0,0)}}}function n(){let W=!1,de=!1,ae=null,Ee=null,we=null;return{setReversed:function(Se){if(de!==Se){let We=e.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),de=Se;let ht=we;we=null,this.setClear(ht)}},getReversed:function(){return de},setTest:function(Se){Se?he(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!W&&(i.depthMask(Se),ae=Se)},setFunc:function(Se){if(de&&(Se=Cd[Se]),Ee!==Se){switch(Se){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Se}},setLocked:function(Se){W=Se},setClear:function(Se){we!==Se&&(we=Se,de&&(Se=1-Se),i.clearDepth(Se))},reset:function(){W=!1,ae=null,Ee=null,we=null,de=!1}}}function s(){let W=!1,de=null,ae=null,Ee=null,we=null,Se=null,We=null,ht=null,Me=null;return{setTest:function(je){W||(je?he(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(je){de!==je&&!W&&(i.stencilMask(je),de=je)},setFunc:function(je,ct,De){(ae!==je||Ee!==ct||we!==De)&&(i.stencilFunc(je,ct,De),ae=je,Ee=ct,we=De)},setOp:function(je,ct,De){(Se!==je||We!==ct||ht!==De)&&(i.stencilOp(je,ct,De),Se=je,We=ct,ht=De)},setLocked:function(je){W=je},setClear:function(je){Me!==je&&(i.clearStencil(je),Me=je)},reset:function(){W=!1,de=null,ae=null,Ee=null,we=null,Se=null,We=null,ht=null,Me=null}}}let r=new t,o=new n,l=new s,h={},c=new WeakMap,f={},u={},a={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,S=null,y=null,w=null,b=null,v=null,M=new qe(0,0,0),T=0,C=!1,R=null,P=null,A=null,E=null,I=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=z>=2);let O=null,V={},$=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),Z=new Je().fromArray($),se=new Je().fromArray(ie);function re(W,de,ae,Ee){let we=new Uint8Array(4),Se=i.createTexture();i.bindTexture(W,Se),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<ae;We++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(de+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Se}let fe={};fe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),he(i.DEPTH_TEST),o.setFunc(Or),Le(!1),G(Fh),he(i.CULL_FACE),te(ir);function he(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function ge(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function J(W,de){return a[W]!==de?(i.bindFramebuffer(W,de),a[W]=de,W===i.DRAW_FRAMEBUFFER&&(a[i.FRAMEBUFFER]=de),W===i.FRAMEBUFFER&&(a[i.DRAW_FRAMEBUFFER]=de),!0):!1}function j(W,de){let ae=m,Ee=!1;if(W){ae=d.get(de),ae===void 0&&(ae=[],d.set(de,ae));let we=W.textures;if(ae.length!==we.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,We=we.length;Se<We;Se++)ae[Se]=i.COLOR_ATTACHMENT0+Se;ae.length=we.length,Ee=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ae)}function ye(W){return _!==W?(i.useProgram(W),_=W,!0):!1}let pe={[sr]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};pe[Qf]=i.MIN,pe[ed]=i.MAX;let ve={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[kh]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[rd]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function te(W,de,ae,Ee,we,Se,We,ht,Me,je){if(W===ir){p===!0&&(ge(i.BLEND),p=!1);return}if(p===!1&&(he(i.BLEND),p=!0),W!==jf){if(W!==g||je!==C){if((x!==sr||w!==sr)&&(i.blendEquation(i.FUNC_ADD),x=sr,w=sr),je)switch(W){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",W);break}else switch(W){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",W);break}S=null,y=null,b=null,v=null,M.set(0,0,0),T=0,g=W,C=je}return}we=we||de,Se=Se||ae,We=We||Ee,(de!==x||we!==w)&&(i.blendEquationSeparate(pe[de],pe[we]),x=de,w=we),(ae!==S||Ee!==y||Se!==b||We!==v)&&(i.blendFuncSeparate(ve[ae],ve[Ee],ve[Se],ve[We]),S=ae,y=Ee,b=Se,v=We),(ht.equals(M)===!1||Me!==T)&&(i.blendColor(ht.r,ht.g,ht.b,Me),M.copy(ht),T=Me),g=W,C=!1}function me(W,de){W.side===mt?ge(i.CULL_FACE):he(i.CULL_FACE);let ae=W.side===zn;de&&(ae=!ae),Le(ae),W.blending===Us&&W.transparent===!1?te(ir):te(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ee=W.stencilWrite;l.setTest(Ee),Ee&&(l.setMask(W.stencilWriteMask),l.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),l.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),oe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(W){R!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),R=W)}function G(W){W!==Yf?(he(i.CULL_FACE),W!==P&&(W===Fh?i.cullFace(i.BACK):W===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),P=W}function q(W){W!==A&&(F&&i.lineWidth(W),A=W)}function oe(W,de,ae){W?(he(i.POLYGON_OFFSET_FILL),(E!==de||I!==ae)&&(E=de,I=ae,o.getReversed()&&(de=-de,ae=-ae),i.polygonOffset(de,ae))):ge(i.POLYGON_OFFSET_FILL)}function Ue(W){W?he(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function Oe(W){W===void 0&&(W=i.TEXTURE0+D-1),O!==W&&(i.activeTexture(W),O=W)}function Ze(W,de,ae){ae===void 0&&(O===null?ae=i.TEXTURE0+D-1:ae=O);let Ee=V[ae];Ee===void 0&&(Ee={type:void 0,texture:void 0},V[ae]=Ee),(Ee.type!==W||Ee.texture!==de)&&(O!==ae&&(i.activeTexture(ae),O=ae),i.bindTexture(W,de||fe[W]),Ee.type=W,Ee.texture=de)}function H(){let W=V[O];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function Te(){try{i.texSubImage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function xe(){try{i.texSubImage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function Xe(){try{i.texStorage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function k(){try{i.texStorage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function L(){try{i.texImage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function K(){try{i.texImage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function _e(W){return u[W]!==void 0?u[W]:i.getParameter(W)}function le(W,de){u[W]!==de&&(i.pixelStorei(W,de),u[W]=de)}function be(W){Z.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Z.copy(W))}function Pe(W){se.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),se.copy(W))}function ce(W,de){let ae=c.get(de);ae===void 0&&(ae=new WeakMap,c.set(de,ae));let Ee=ae.get(W);Ee===void 0&&(Ee=i.getUniformBlockIndex(de,W.name),i.uniformBlockBinding(de,Ee,Ee),ae.set(W,Ee))}function ue(W,de,ae){let we=c.get(de).get(W);h[we]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ae),h[we]=ae)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},O=null,V={},a={},h={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,S=null,y=null,w=null,b=null,v=null,M=new qe(0,0,0),T=0,C=!1,R=null,P=null,A=null,E=null,I=null,Z.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:he,disable:ge,bindFramebuffer:J,drawBuffers:j,useProgram:ye,setBlending:te,setMaterial:me,setFlipSided:Le,setCullFace:G,setLineWidth:q,setPolygonOffset:oe,setScissorTest:Ue,activeTexture:Oe,bindTexture:Ze,unbindTexture:H,compressedTexImage2D:lt,compressedTexImage3D:it,texImage2D:L,texImage3D:K,pixelStorei:le,getParameter:_e,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:Xe,texStorage3D:k,texSubImage2D:Te,texSubImage3D:xe,compressedTexSubImage2D:yt,compressedTexSubImage3D:ze,scissor:be,viewport:Pe,reset:Ae}}function By(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,f=new WeakMap,u=new Set,a,d=new WeakMap,m=new Set,_=new FinalizationRegistry(k=>m.delete(k)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,L){return p?new OffscreenCanvas(k,L):Po("canvas")}function x(k,L,K){let _e=1,le=Xe(k);if((le.width>K||le.height>K)&&(_e=K/Math.max(le.width,le.height)),_e<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let be=Math.floor(_e*le.width),Pe=Math.floor(_e*le.height);a===void 0&&(a=g(be,Pe));let ce=L?g(be,Pe):a;return ce.width=be,ce.height=Pe,ce.getContext("2d").drawImage(k,0,0,be,Pe),Ke("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+be+"x"+Pe+")."),ce}else return"data"in k&&Ke("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),k;return k}function S(k){return k.generateMipmaps}function y(k){i.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(k,L,K,_e,le,be=!1){if(k!==null){if(i[k]!==void 0)return i[k];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Pe;_e&&(Pe=e.get("EXT_texture_norm16"),Pe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=L;if(L===i.RED&&(K===i.FLOAT&&(ce=i.R32F),K===i.HALF_FLOAT&&(ce=i.R16F),K===i.UNSIGNED_BYTE&&(ce=i.R8),K===i.UNSIGNED_SHORT&&Pe&&(ce=Pe.R16_EXT),K===i.SHORT&&Pe&&(ce=Pe.R16_SNORM_EXT)),L===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.R8UI),K===i.UNSIGNED_SHORT&&(ce=i.R16UI),K===i.UNSIGNED_INT&&(ce=i.R32UI),K===i.BYTE&&(ce=i.R8I),K===i.SHORT&&(ce=i.R16I),K===i.INT&&(ce=i.R32I)),L===i.RG&&(K===i.FLOAT&&(ce=i.RG32F),K===i.HALF_FLOAT&&(ce=i.RG16F),K===i.UNSIGNED_BYTE&&(ce=i.RG8),K===i.UNSIGNED_SHORT&&Pe&&(ce=Pe.RG16_EXT),K===i.SHORT&&Pe&&(ce=Pe.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RG8UI),K===i.UNSIGNED_SHORT&&(ce=i.RG16UI),K===i.UNSIGNED_INT&&(ce=i.RG32UI),K===i.BYTE&&(ce=i.RG8I),K===i.SHORT&&(ce=i.RG16I),K===i.INT&&(ce=i.RG32I)),L===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),K===i.UNSIGNED_INT&&(ce=i.RGB32UI),K===i.BYTE&&(ce=i.RGB8I),K===i.SHORT&&(ce=i.RGB16I),K===i.INT&&(ce=i.RGB32I)),L===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),K===i.UNSIGNED_INT&&(ce=i.RGBA32UI),K===i.BYTE&&(ce=i.RGBA8I),K===i.SHORT&&(ce=i.RGBA16I),K===i.INT&&(ce=i.RGBA32I)),L===i.RGB&&(K===i.UNSIGNED_SHORT&&Pe&&(ce=Pe.RGB16_EXT),K===i.SHORT&&Pe&&(ce=Pe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),L===i.RGBA){let ue=be?Ro:xt.getTransfer(le);K===i.FLOAT&&(ce=i.RGBA32F),K===i.HALF_FLOAT&&(ce=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ce=ue===Tt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Pe&&(ce=Pe.RGBA16_EXT),K===i.SHORT&&Pe&&(ce=Pe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(k,L){let K;return k?L===null||L===kn||L===or?K=i.DEPTH24_STENCIL8:L===Zn?K=i.DEPTH32F_STENCIL8:L===Jr&&(K=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===kn||L===or?K=i.DEPTH_COMPONENT24:L===Zn?K=i.DEPTH_COMPONENT32F:L===Jr&&(K=i.DEPTH_COMPONENT16),K}function M(k,L){return S(k)===!0||k.isFramebufferTexture&&k.minFilter!==ln&&k.minFilter!==dt?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function T(k){let L=new WeakRef(k);n.get(k).__ref=L,m.add(L),_.register(k,L,L)}function C(k){let L=n.get(k).__ref;L!==void 0&&(m.delete(L),_.unregister(L))}function R(k){A(k.target)}function P(k){E(k.target)}function A(k){k.removeEventListener("dispose",R),C(k),D(k),k.isVideoTexture&&f.delete(k),k.isHTMLTexture&&u.delete(k)}function E(k){k.removeEventListener("dispose",P),C(k),z(k)}function I(){for(let k of m){let L=k.deref();L!==void 0&&(L.isRenderTarget===!0?E(L):A(L))}m.clear(),u.clear()}function D(k){let L=n.get(k);if(L.__webglInit===void 0)return;let K=k.source,_e=d.get(K);if(_e){let le=_e[L.__cacheKey];le.usedTimes--,le.usedTimes===0&&F(k),Object.keys(_e).length===0&&d.delete(K)}n.remove(k)}function F(k){let L=n.get(k);i.deleteTexture(L.__webglTexture);let K=k.source,_e=d.get(K);delete _e[L.__cacheKey],o.memory.textures--}function z(k){let L=n.get(k);L.__depthDisposeCallback&&L.__depthDisposeCallback();let K=k.depthTexture;if(K&&K.renderTarget===k&&A(K),k.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(L.__webglFramebuffer[le]))for(let be=0;be<L.__webglFramebuffer[le].length;be++)i.deleteFramebuffer(L.__webglFramebuffer[le][be]);else i.deleteFramebuffer(L.__webglFramebuffer[le]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[le])}else{if(Array.isArray(L.__webglFramebuffer))for(let le=0;le<L.__webglFramebuffer.length;le++)i.deleteFramebuffer(L.__webglFramebuffer[le]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let le=0;le<L.__webglColorRenderbuffer.length;le++)L.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[le]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let _e=k.textures;for(let le=0,be=_e.length;le<be;le++){let Pe=n.get(_e[le]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(_e[le])}n.remove(k)}let U=0;function O(){U=0}function V(){return U}function $(k){U=k}function ie(){let k=U;return k>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,k}function Z(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.mipmapsAutoUpdate),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function se(k,L){let K=n.get(k);if(k.isVideoTexture&&yt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&K.__version!==k.version){let _e=k.image;if(_e===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{me(K,k,L);return}}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+L)}function re(k,L){let K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){me(K,k,L);return}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+L)}function fe(k,L){let K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){me(K,k,L);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+L)}function he(k,L){let K=n.get(k);if(k.version>0&&K.__version!==k.version){Le(K,k,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+L)}let ge={[Ht]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[cs]:i.MIRRORED_REPEAT},J={[ln]:i.NEAREST,[gd]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[dt]:i.LINEAR,[Ol]:i.LINEAR_MIPMAP_NEAREST,[Wt]:i.LINEAR_MIPMAP_LINEAR},j={[_d]:i.NEVER,[tu]:i.ALWAYS,[bd]:i.LESS,[ar]:i.LEQUAL,[Md]:i.EQUAL,[eu]:i.GEQUAL,[wd]:i.GREATER,[Sd]:i.NOTEQUAL};function ye(k,L){if(L.type===Zn&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===dt||L.magFilter===Ol||L.magFilter===Ko||L.magFilter===Wt||L.minFilter===dt||L.minFilter===Ol||L.minFilter===Ko||L.minFilter===Wt)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ge[L.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ge[L.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ge[L.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,J[L.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,J[L.minFilter]),L.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,j[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===ln||L.minFilter!==Ko&&L.minFilter!==Wt||L.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function pe(k,L){let K=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",R),T(L));let _e=L.source,le=d.get(_e);le===void 0&&(le={},d.set(_e,le));let be=Z(L);if(be!==k.__cacheKey){le[be]===void 0&&(le[be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),le[be].usedTimes++;let Pe=le[k.__cacheKey];Pe!==void 0&&(le[k.__cacheKey].usedTimes--,Pe.usedTimes===0&&F(L)),k.__cacheKey=be,k.__webglTexture=le[be].texture}return K}function ve(k,L,K){return Math.floor(Math.floor(k/K)/L)}function te(k,L,K,_e){let be=k.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,K,_e,L.data);else{be.sort((W,de)=>W.start-de.start);let Pe=0;for(let W=1;W<be.length;W++){let de=be[Pe],ae=be[W],Ee=de.start+de.count,we=ve(ae.start,L.width,4),Se=ve(de.start,L.width,4);ae.start<=Ee+1&&we===Se&&ve(ae.start+ae.count-1,L.width,4)===we?de.count=Math.max(de.count,ae.start+ae.count-de.start):(++Pe,be[Pe]=ae)}be.length=Pe+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let W=0,de=be.length;W<de;W++){let ae=be[W],Ee=Math.floor(ae.start/4),we=Math.ceil(ae.count/4),Se=Ee%L.width,We=Math.floor(Ee/L.width),ht=we,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Se,We,ht,Me,K,_e,L.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function me(k,L,K){let _e=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(_e=i.TEXTURE_3D);let le=pe(k,L),be=L.source;t.bindTexture(_e,k.__webglTexture,i.TEXTURE0+K);let Pe=n.get(be);if(be.version!==Pe.__version||le===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Me=xt.getPrimaries(xt.workingColorSpace),je=L.colorSpace===ps?null:xt.getPrimaries(L.colorSpace),ct=L.colorSpace===ps||Me===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let ue=x(L.image,!1,s.maxTextureSize);ue=ze(L,ue);let Ae=r.convert(L.format,L.colorSpace),W=r.convert(L.type),de=b(L.internalFormat,Ae,W,L.normalized,L.colorSpace,L.isVideoTexture);ye(_e,L);let ae,Ee=L.mipmaps,we=L.isVideoTexture!==!0,Se=Pe.__version===void 0||le===!0,We=be.dataReady,ht=M(L,ue);if(L.isDepthTexture)de=v(L.format===ds,L.type),Se&&(we?t.texStorage2D(i.TEXTURE_2D,1,de,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,de,ue.width,ue.height,0,Ae,W,null));else if(L.isDataTexture)if(Ee.length>0){we&&Se&&t.texStorage2D(i.TEXTURE_2D,ht,de,Ee[0].width,Ee[0].height);for(let Me=0,je=Ee.length;Me<je;Me++)ae=Ee[Me],we?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ae,W,ae.data):t.texImage2D(i.TEXTURE_2D,Me,de,ae.width,ae.height,0,Ae,W,ae.data);L.generateMipmaps=!1}else we?(Se&&t.texStorage2D(i.TEXTURE_2D,ht,de,ue.width,ue.height),We&&te(L,ue,Ae,W)):t.texImage2D(i.TEXTURE_2D,0,de,ue.width,ue.height,0,Ae,W,ue.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){we&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,de,Ee[0].width,Ee[0].height,ue.depth);for(let Me=0,je=Ee.length;Me<je;Me++)if(ae=Ee[Me],L.format!==xn)if(Ae!==null)if(we){if(We)if(L.layerUpdates.size>0){let ct=fu(ae.width,ae.height,L.format,L.type);for(let De of L.layerUpdates){let At=ae.data.subarray(De*ct/ae.data.BYTES_PER_ELEMENT,(De+1)*ct/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,De,ae.width,ae.height,1,Ae,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,ue.depth,Ae,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,de,ae.width,ae.height,ue.depth,0,ae.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,ue.depth,Ae,W,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,de,ae.width,ae.height,ue.depth,0,Ae,W,ae.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{we&&Se&&t.texStorage2D(i.TEXTURE_2D,ht,de,Ee[0].width,Ee[0].height);for(let Me=0,je=Ee.length;Me<je;Me++)ae=Ee[Me],L.format!==xn?Ae!==null?we?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ae,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,de,ae.width,ae.height,0,ae.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ae,W,ae.data):t.texImage2D(i.TEXTURE_2D,Me,de,ae.width,ae.height,0,Ae,W,ae.data)}else if(L.isDataArrayTexture)if(we){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,de,ue.width,ue.height,ue.depth),We)if(L.layerUpdates.size>0){let Me=fu(ue.width,ue.height,L.format,L.type);for(let je of L.layerUpdates){let ct=ue.data.subarray(je*Me/ue.data.BYTES_PER_ELEMENT,(je+1)*Me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,ue.width,ue.height,1,Ae,W,ct)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ae,W,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,ue.width,ue.height,ue.depth,0,Ae,W,ue.data);else if(L.isData3DTexture)we?(Se&&t.texStorage3D(i.TEXTURE_3D,ht,de,ue.width,ue.height,ue.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ae,W,ue.data)):t.texImage3D(i.TEXTURE_3D,0,de,ue.width,ue.height,ue.depth,0,Ae,W,ue.data);else if(L.isFramebufferTexture){if(Se)if(we)t.texStorage2D(i.TEXTURE_2D,ht,de,ue.width,ue.height);else{let Me=ue.width,je=ue.height;for(let ct=0;ct<ht;ct++)t.texImage2D(i.TEXTURE_2D,ct,de,Me,je,0,Ae,W,null),Me>>=1,je>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ue.parentNode!==Me){Me.appendChild(ue),u.add(L),Me.onpaint=je=>{let ct=je.changedElements;for(let De of u)ct.includes(De.image)&&(De.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{let ct=i.RGBA,De=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,De,At,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(we&&Se){let Me=Xe(Ee[0]);t.texStorage2D(i.TEXTURE_2D,ht,de,Me.width,Me.height)}for(let Me=0,je=Ee.length;Me<je;Me++)ae=Ee[Me],we?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ae,W,ae):t.texImage2D(i.TEXTURE_2D,Me,de,Ae,W,ae);L.generateMipmaps=!1}else if(we){if(Se){let Me=Xe(ue);t.texStorage2D(i.TEXTURE_2D,ht,de,Me.width,Me.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,W,ue)}else t.texImage2D(i.TEXTURE_2D,0,de,Ae,W,ue);S(L)&&L.mipmapsAutoUpdate===!0&&y(_e),Pe.__version=be.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function Le(k,L,K){if(L.image.length!==6)return;let _e=pe(k,L),le=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+K);let be=n.get(le);if(le.version!==be.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);let Pe=xt.getPrimaries(xt.workingColorSpace),ce=L.colorSpace===ps?null:xt.getPrimaries(L.colorSpace),ue=L.colorSpace===ps||Pe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ae=L.isCompressedTexture||L.image[0].isCompressedTexture,W=L.image[0]&&L.image[0].isDataTexture,de=[];for(let De=0;De<6;De++)!Ae&&!W?de[De]=x(L.image[De],!0,s.maxCubemapSize):de[De]=W?L.image[De].image:L.image[De],de[De]=ze(L,de[De]);let ae=de[0],Ee=r.convert(L.format,L.colorSpace),we=r.convert(L.type),Se=b(L.internalFormat,Ee,we,L.normalized,L.colorSpace),We=L.isVideoTexture!==!0,ht=be.__version===void 0||_e===!0,Me=le.dataReady,je=M(L,ae);ye(i.TEXTURE_CUBE_MAP,L);let ct;if(L.isDepthTexture){if(Se=v(L.format===ds,L.type),ht)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ae.width,ae.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Se,ae.width,ae.height,0,Ee,we,null)}else if(Ae){We&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Se,ae.width,ae.height);for(let De=0;De<6;De++){ct=de[De].mipmaps;for(let At=0;At<ct.length;At++){let rn=ct[At];L.format!==xn?Ee!==null?We?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,0,0,rn.width,rn.height,Ee,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,Se,rn.width,rn.height,0,rn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,0,0,rn.width,rn.height,Ee,we,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,Se,rn.width,rn.height,0,Ee,we,rn.data)}}}else{if(ct=L.mipmaps,We&&ht){ct.length>0&&je++;let De=Xe(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Se,De.width,De.height)}for(let De=0;De<6;De++)if(W){We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,de[De].width,de[De].height,Ee,we,de[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Se,de[De].width,de[De].height,0,Ee,we,de[De].data);for(let At=0;At<ct.length;At++){let Ts=ct[At].image[De].image;We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,0,0,Ts.width,Ts.height,Ee,we,Ts.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,Se,Ts.width,Ts.height,0,Ee,we,Ts.data)}}else{We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Ee,we,de[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Se,Ee,we,de[De]);for(let At=0;At<ct.length;At++){let rn=ct[At];We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,0,0,Ee,we,rn.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,Se,Ee,we,rn.image[De])}}}S(L)&&L.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),be.__version=le.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function G(k,L,K,_e,le,be){let Pe=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),ue=b(K.internalFormat,Pe,ce,K.normalized,K.colorSpace),Ae=n.get(L),W=n.get(K);if(W.__renderTarget=L,!Ae.__hasExternalTextures){let de=Math.max(1,L.width>>be),ae=Math.max(1,L.height>>be);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,be,ue,de,ae,L.depth,0,Pe,ce,null):t.texImage2D(le,be,ue,de,ae,0,Pe,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),xe(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,le,W.__webglTexture,0,Te(L)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,le,W.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(k,L,K){if(i.bindRenderbuffer(i.RENDERBUFFER,k),L.depthBuffer){let _e=L.depthTexture,le=_e&&_e.isDepthTexture?_e.type:null,be=v(L.stencilBuffer,le),Pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(L),be,L.width,L.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(L),be,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,be,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,k)}else{let _e=L.textures;for(let le=0;le<_e.length;le++){let be=_e[le],Pe=r.convert(be.format,be.colorSpace),ce=r.convert(be.type),ue=b(be.internalFormat,Pe,ce,be.normalized,be.colorSpace);xe(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(L),ue,L.width,L.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(L),ue,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ue,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(k,L,K){let _e=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(L.depthTexture);le.__renderTarget=L;let be=_e?L.depthTexture.image[0]:L.depthTexture.image;(!le.__webglTexture||be.width!==L.width||be.height!==L.height)&&(be.width=L.width,be.height=L.height,L.depthTexture.needsUpdate=!0),_e?he(L.depthTexture,0):se(L.depthTexture,0);let Pe=le.__webglTexture,ce=Te(L),ue=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ae=L.depthTexture.format===ds?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===hs)xe(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ue,Pe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ue,Pe,0);else if(L.depthTexture.format===ds)xe(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ue,Pe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ue,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(k){let L=n.get(k),K=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let _e=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),_e){let le=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,_e.removeEventListener("dispose",le)};_e.addEventListener("dispose",le),L.__depthDisposeCallback=le}L.__boundDepthTexture=_e}if(k.depthTexture&&!L.__autoAllocateDepthBuffer)if(K)for(let _e=0;_e<6;_e++)oe(L.__webglFramebuffer[_e],k,_e);else k.texture.mipmaps.length>0?oe(L.__webglFramebuffer[0],k,0):oe(L.__webglFramebuffer,k,0);else if(K){L.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[_e]),L.__webglDepthbuffer[_e]===void 0)L.__webglDepthbuffer[_e]=i.createRenderbuffer(),q(L.__webglDepthbuffer[_e],k,!1);else{let le=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=L.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,be)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),q(L.__webglDepthbuffer,k,!1);else{let le=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(k,L,K){let _e=n.get(k);L!==void 0&&G(_e.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ue(k)}function Ze(k){let L=k.texture,K=n.get(k),_e=n.get(L);k.addEventListener("dispose",P),T(k);let le=k.textures,be=k.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=L.version,o.memory.textures++),be){K.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(L.mipmaps.length>0){K.__webglFramebuffer[ce]=[];for(let ue=0;ue<L.mipmaps.length;ue++)K.__webglFramebuffer[ce][ue]=i.createFramebuffer()}else K.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(L.mipmaps.length>0){K.__webglFramebuffer=[];for(let ce=0;ce<L.mipmaps.length;ce++)K.__webglFramebuffer[ce]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ce=0,ue=le.length;ce<ue;ce++){let Ae=n.get(le[ce]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&xe(k)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ce=0;ce<le.length;ce++){let ue=le[ce];K.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);let Ae=r.convert(ue.format,ue.colorSpace),W=r.convert(ue.type),de=b(ue.internalFormat,Ae,W,ue.normalized,ue.colorSpace,k.isXRRenderTarget===!0),ae=Te(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,de,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,K.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),q(K.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),ye(i.TEXTURE_CUBE_MAP,L);for(let ce=0;ce<6;ce++)if(L.mipmaps.length>0)for(let ue=0;ue<L.mipmaps.length;ue++)G(K.__webglFramebuffer[ce][ue],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else G(K.__webglFramebuffer[ce],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);S(L)?y(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ce=0,ue=le.length;ce<ue;ce++){let Ae=le[ce],W=n.get(Ae),de=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(de=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,W.__webglTexture),ye(de,Ae),G(K.__webglFramebuffer,k,Ae,i.COLOR_ATTACHMENT0+ce,de,0),S(Ae)&&y(de)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ce=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,_e.__webglTexture),ye(ce,L),L.mipmaps.length>0)for(let ue=0;ue<L.mipmaps.length;ue++)G(K.__webglFramebuffer[ue],k,L,i.COLOR_ATTACHMENT0,ce,ue);else G(K.__webglFramebuffer,k,L,i.COLOR_ATTACHMENT0,ce,0);S(L)?y(ce):L.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Ue(k)}function H(k){let L=k.textures;for(let K=0,_e=L.length;K<_e;K++){let le=L[K];if(S(le)&&le.mipmapsAutoUpdate===!0){let be=w(k),Pe=n.get(le).__webglTexture;t.bindTexture(be,Pe),y(be),t.unbindTexture()}}}let lt=[];function it(k){if(k.samples>0){if(xe(k)===!1){let L=k.textures,K=k.width,_e=k.height,le=i.COLOR_BUFFER_BIT,be=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(k),ce=L.length>1;if(ce)for(let Ae=0;Ae<L.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<L.length;Ae++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let W=n.get(L[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,K,_e,0,0,K,_e,le,i.NEAREST),h===!0&&(lt.length=0,lt.push(i.COLOR_ATTACHMENT0+Ae),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&lt.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ae=0;Ae<L.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let W=n.get(L[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,W,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&h){let L=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Te(k){return Math.min(s.maxSamples,k.samples)}function xe(k){let L=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function yt(k){let L=o.render.frame;f.get(k)!==L&&(f.set(k,L),k.update())}function ze(k,L){let K=k.colorSpace,_e=k.format,le=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||K!==Co&&K!==ps&&(xt.getTransfer(K)===Tt?(_e!==xn||le!==Cn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",K)),L}function Xe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=O,this.getTextureUnits=V,this.setTextureUnits=$,this.setTexture2D=se,this.setTexture2DArray=re,this.setTexture3D=fe,this.setTextureCube=he,this.rebindTextures=Oe,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=G,this.useMultisampledRTT=xe,this.dispose=I}function Vy(i,e){function t(n,s=ps){let r,o=xt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===xn)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===yn)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===Qo||n===ea||n===ta||n===na)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===Yl||n===Zl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Jl||n===Kl||n===Ql||n===ec||n===ia||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Jl)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===vc||n===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===_c||n===sa||n===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new et({vertexShader:Gy,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",h=1,c=null,f=null,u=null,a=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new bu,g={},x=t.getContextAttributes(),S=null,y=null,w=[],b=[],v=new $e,M=null,T=null,C=new gn;C.viewport=new Je;let R=new gn;R.viewport=new Je;let P=[C,R],A=new Ul,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=w[Z];return se===void 0&&(se=new qr,w[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=w[Z];return se===void 0&&(se=new qr,w[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=w[Z];return se===void 0&&(se=new qr,w[Z]=se),se.getHandSpace()};function D(Z){let se=b.indexOf(Z.inputSource);if(se===-1)return;let re=w[se];re!==void 0&&(re.update(Z.inputSource,Z.frame,c||o),re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<w.length;Z++){let se=b[Z];se!==null&&(b[Z]=null,w[Z].disconnect(se))}E=null,I=null,p.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(S),d=null,a=null,u=null,s=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return a!==null?a:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,fe=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?ds:hs,fe=x.stencil?or:kn);let ge={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),a=u.createProjectionLayer(ge),s.updateRenderState({layers:[a]}),e.setPixelRatio(1),e.setSize(a.textureWidth,a.textureHeight,!1),y=new Et(a.textureWidth,a.textureHeight,{format:xn,type:Cn,depthTexture:new vn(a.textureWidth,a.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1,storeMultisampledDepthBuffer:a.ignoreDepthValues===!1,storeMultisampledStencilBuffer:a.ignoreDepthValues===!1})}else{let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Et(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(l),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(Z){for(let se=0;se<Z.removed.length;se++){let re=Z.removed[se],fe=b.indexOf(re);fe>=0&&(b[fe]=null,w[fe].disconnect(re))}for(let se=0;se<Z.added.length;se++){let re=Z.added[se],fe=b.indexOf(re);if(fe===-1){for(let ge=0;ge<w.length;ge++)if(ge>=b.length){b.push(re),fe=ge;break}else if(b[ge]===null){b[ge]=re,fe=ge;break}if(fe===-1)break}let he=w[fe];he&&he.connect(re)}}function U(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let se=Z.near,re=Z.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(re=p.depthFar)),A.near=R.near=C.near=se,A.far=R.far=C.far=re,(E!==A.near||I!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),E=A.near,I=A.far),A.layers.mask=Z.layers.mask|6,C.layers.mask=A.layers.mask&-5,R.layers.mask=A.layers.mask&-3;let fe=Z.parent,he=A.cameras;U(A,fe);for(let ge=0;ge<he.length;ge++)U(he[ge],fe);A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),O(Z,A,fe)};function O(Z,se,re){re===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Gr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(a===null&&d===null))return h},this.setFoveation=function(Z){h=Z,a!==null&&(a.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(A)},this.getCameraTexture=function(Z){return g[Z]};let V=null;function $(Z,se){if(f=se.getViewerPose(c||o),m=se,f!==null){let re=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;re.length!==A.cameras.length&&(A.cameras.length=0,fe=!0);for(let j=0;j<re.length;j++){let ye=re[j],pe=null;if(d!==null)pe=d.getViewport(ye);else{let te=u.getViewSubImage(a,ye);pe=te.viewport,j===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let ve=P[j];ve===void 0&&(ve=new gn,ve.layers.enable(j),ve.viewport=new Je,P[j]=ve),ve.matrix.fromArray(ye.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(ye.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(pe.x,pe.y,pe.width,pe.height),j===0&&(A.matrix.copy(ve.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),fe===!0&&A.cameras.push(ve)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let j=u.getDepthInformation(re[0]);j&&j.isValid&&j.texture&&p.init(j,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let j=0;j<re.length;j++){let ye=re[j].camera;if(ye){let pe=g[ye];pe||(pe=new Vo,g[ye]=pe);let ve=u.getCameraImage(ye);pe.sourceTexture=ve}}}}for(let re=0;re<w.length;re++){let fe=b[re],he=w[re];fe!==null&&he!==void 0&&he.update(fe,se,c||o)}V&&V(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),m=null}let ie=new ep;ie.setAnimationLoop($),this.setAnimationLoop=function(Z){V=Z},this.dispose=function(){}}},Wy=new rt,hp=new st;hp.set(-1,0,0,0,1,0,0,0,1);function qy(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,cu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),f(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),a(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?h(p,g,x,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===zn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===zn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,y=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function h(p,g,x,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function a(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xy(i,e,t,n){let s={},r={};function o(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function l(x,S){let y=s[x.id];y===void 0&&(m(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",p));let w=S.program;n.updateUBOMapping(x,w);let b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function h(x){let S=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,v=y.length;b<v;b++){let M=y[b];if(Array.isArray(M))for(let T=0,C=M.length;T<C;T++)f(M[T],b,T,w);else f(M,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,S,y,w){if(a(x,S,y,w)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let T=0;T<v.length;T++){let C=v[T],R=_(C,!0);u(C,x.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function u(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function a(x,S,y,w){let b=x.value,v=S+"_"+y;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let M=w[v],T=!1;for(let C=0;C<b.length;C++)d(b[C],M,C)===!0&&(T=!0);return T}return d(b,w,v)}function d(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let w=S[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function m(x){let S=x.uniforms,y=0,w=16;for(let v=0,M=S.length;v<M;v++){let T=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,R=T.length;C<R;C++){let P=T[C],A=Array.isArray(P.value)?P.value:[P.value],E=Array.isArray(S[v])||Array.isArray(P.value),I=y;for(let F=0,z=A.length;F<z;F++){let U=A[F],O=_(U,E),V=y%w,$=V%O.boundary,ie=V+$;y+=$,ie!==0&&w-ie<O.storage&&(y+=w-ie),F===0&&(I=y),y+=O.storage}let D=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new D((y-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}let b=y%w;return b>0&&(y+=w-b),x.__size=y,x.__cache={},this}function _(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let S=x.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:l,dispose:g}}var Yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function Zy(){return Bi===null&&(Bi=new Ut(Yy,16,16,zs,On),Bi.name="DFG_LUT",Bi.minFilter=dt,Bi.magFilter=dt,Bi.wrapS=Li,Bi.wrapT=Li,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Ac=class{constructor(e={}){let{canvas:t=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:a=!1,outputBufferType:d=Cn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,p=new Set([ql,Wl,Hl]),g=new Set([Cn,kn,Jr,or,Vl,Gl]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,b=null,v=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,P=null,A=null,E=null,I=null;this._outputColorSpace=ii;let D=0,F=0,z=null,U=-1,O=null,V=new Je,$=new Je,ie=null,Z=new qe(0),se=0,re=t.width,fe=t.height,he=1,ge=null,J=null,j=new Je(0,0,re,fe),ye=new Je(0,0,re,fe),pe=!1,ve=new Ui,te=new xl,me=!1,Le=!1,G=new rt,q=new B,oe=new Je,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Ze(){return z===null?he:1}let H=n;function lt(N,X){return t.getContext(N,X)}let it,Te,xe,yt,ze,Xe,k,L,K,_e,le,be,Pe,ce,ue,Ae,W,de,ae,Ee,we,Se,We;try{let N={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",De,!1),H===null){let X="webgl2";if(H=lt(X,N),H===null)throw lt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(N){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",De,!1),tt("WebGLRenderer: "+N.message),N}function ht(){it=new rx(H),it.init(),we=new Vy(H,it),Te=new Zv(H,it,e,we),xe=new Oy(H,it),Te.reversedDepthBuffer&&a&&xe.buffers.depth.setReversed(!0),A=H.createFramebuffer(),E=H.createFramebuffer(),I=H.createFramebuffer(),yt=new lx(H),ze=new Ty,Xe=new By(H,it,xe,ze,Te,we,yt),k=new sx(C),L=new h1(H),Se=new Xv(H,L),K=new ox(H,L,yt,Se),_e=new hx(H,K,L,Se,yt),de=new cx(H,Te,Xe),ue=new $v(ze),le=new Sy(C,k,it,Te,Se,ue),be=new qy(C,ze),Pe=new Ey,ce=new Dy(it),W=new qv(C,k,xe,_e,m,h),Ae=new ky(C,_e,Te),We=new Xy(H,yt,Te,xe),ae=new Yv(H,it,yt),Ee=new ax(H,it,yt),yt.programs=le.programs,C.capabilities=Te,C.extensions=it,C.properties=ze,C.renderLists=Pe,C.shadowMap=Ae,C.state=xe,C.info=yt}_!==Cn&&(T=new fx(_,t.width,t.height,l,s,r));let Me=new Mu(C,H);this.xr=Me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let N=it.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=it.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(N){N!==void 0&&(he=N,this.setSize(re,fe,!1))},this.getSize=function(N){return N.set(re,fe)},this.setSize=function(N,X,ne=!0){if(Me.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}re=N,fe=X,t.width=Math.floor(N*he),t.height=Math.floor(X*he),ne===!0&&(t.style.width=N+"px",t.style.height=X+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,N,X)},this.getDrawingBufferSize=function(N){return N.set(re*he,fe*he).floor()},this.setDrawingBufferSize=function(N,X,ne){re=N,fe=X,he=ne,t.width=Math.floor(N*ne),t.height=Math.floor(X*ne),this.setViewport(0,0,N,X)},this.setEffects=function(N){if(_===Cn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let X=0;X<N.length;X++)if(N[X].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(V)},this.getViewport=function(N){return N.copy(j)},this.setViewport=function(N,X,ne,Q){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,X,ne,Q),xe.viewport(V.copy(j).multiplyScalar(Ze()).round())},this.getScissor=function(N){return N.copy(ye)},this.setScissor=function(N,X,ne,Q){N.isVector4?ye.set(N.x,N.y,N.z,N.w):ye.set(N,X,ne,Q),xe.scissor($.copy(ye).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(N){xe.setScissorTest(pe=N)},this.setOpaqueSort=function(N){ge=N},this.setTransparentSort=function(N){J=N},this.getClearColor=function(N){return N.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(N=!0,X=!0,ne=!0){let Q=0;if(N){let ee=!1;if(z!==null){let Ie=z.texture.format;ee=p.has(Ie)}if(ee){let Ie=z.texture.type,ke=g.has(Ie),Re=W.getClearColor(),Fe=W.getClearAlpha(),Ge=Re.r,ot=Re.g,gt=Re.b;ke?(x[0]=Ge,x[1]=ot,x[2]=gt,x[3]=Fe,H.clearBufferuiv(H.COLOR,0,x)):(S[0]=Ge,S[1]=ot,S[2]=gt,S[3]=Fe,H.clearBufferiv(H.COLOR,0,S))}else Q|=H.COLOR_BUFFER_BIT}X&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),P=N},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",De,!1),W.dispose(),Pe.dispose(),ce.dispose(),Xe.dispose(),ze.dispose(),k.dispose(),_e.dispose(),K.dispose(),Se.dispose(),We.dispose(),le.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",of),Me.removeEventListener("sessionend",af),js.stop()};function je(N){N.preventDefault(),Io("WebGLRenderer: Context Lost."),R=!0}function ct(){Io("WebGLRenderer: Context Restored."),R=!1;let N=yt.autoReset,X=Ae.enabled,ne=Ae.autoUpdate,Q=Ae.needsUpdate,ee=Ae.type;ht(),yt.autoReset=N,Ae.enabled=X,Ae.autoUpdate=ne,Ae.needsUpdate=Q,Ae.type=ee}function De(N){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function At(N){let X=N.target;X.removeEventListener("dispose",At),rn(X)}function rn(N){Ts(N),ze.remove(N)}function Ts(N){let X=ze.get(N).programs;X!==void 0&&(X.forEach(function(ne){le.releaseProgram(ne)}),N.isShaderMaterial&&le.releaseShaderCache(N))}this.renderBufferDirect=function(N,X,ne,Q,ee,Ie){X===null&&(X=Ue);let ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Re=h0(N,X,ne,Q,ee);xe.setMaterial(Q,ke);let Fe=ne.index,Ge=1;if(Q.wireframe===!0){if(Fe=K.getWireframeAttribute(ne),Fe===void 0)return;Ge=2}let ot=ne.drawRange,gt=ne.attributes.position,Be=ot.start*Ge,vt=(ot.start+ot.count)*Ge;Ie!==null&&(Be=Math.max(Be,Ie.start*Ge),vt=Math.min(vt,(Ie.start+Ie.count)*Ge)),Fe!==null?(Be=Math.max(Be,0),vt=Math.min(vt,Fe.count)):gt!=null&&(Be=Math.max(Be,0),vt=Math.min(vt,gt.count));let qt=vt-Be;if(qt<0||qt===1/0)return;Se.setup(ee,Q,Re,ne,Fe);let Nt,It=ae;if(Fe!==null&&(Nt=L.get(Fe),It=Ee,It.setIndex(Nt)),ee.isMesh)Q.wireframe===!0?(xe.setLineWidth(Q.wireframeLinewidth*Ze()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(ee.isLine){let Sn=Q.linewidth;Sn===void 0&&(Sn=1),xe.setLineWidth(Sn*Ze()),ee.isLineSegments?It.setMode(H.LINES):ee.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else ee.isPoints?It.setMode(H.POINTS):ee.isSprite&&It.setMode(H.TRIANGLES);if(ee.isBatchedMesh)if(it.get("WEBGL_multi_draw"))It.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Sn=ee._multiDrawStarts,Ve=ee._multiDrawCounts,Nn=ee._multiDrawCount,St=Fe?L.get(Fe).bytesPerElement:1,Js=ze.get(Q).currentProgram.getUniforms();for(let Tn=0;Tn<Nn;Tn++)Js.setValue(H,"_gl_DrawID",Tn),It.render(Sn[Tn]/St,Ve[Tn])}else if(ee.isInstancedMesh)It.renderInstances(Be,qt,ee.count);else if(ne.isInstancedBufferGeometry){let Sn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ve=Math.min(ne.instanceCount,Sn);It.renderInstances(Be,qt,Ve)}else It.render(Be,qt)};function rf(N,X,ne,Q){P!==null&&N.isNodeMaterial&&P.setObject(Q,N),me===!0&&ue.setState(N,ne,!1),N.transparent===!0&&N.side===mt&&N.forceSinglePass===!1?(N.side=zn,N.needsUpdate=!0,vo(N,X,Q),N.side=zi,N.needsUpdate=!0,vo(N,X,Q),N.side=mt):vo(N,X,Q)}this.compile=function(N,X,ne=null){ne===null&&(ne=N),P!==null&&P.renderStart(N,X,ne),b=ce.get(ne),b.init(X),M.push(b),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),N!==ne&&N.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),Le=this.localClippingEnabled,me=ue.init(this.clippingPlanes,Le),me===!0&&ue.setGlobalState(this.clippingPlanes,X),P!==null&&Ae.render(b.state.shadowsArray,ne,X);let Q=new Set;return N.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let ke=0;ke<Ie.length;ke++){let Re=Ie[ke];rf(Re,ne,X,ee),Q.add(Re)}else rf(Ie,ne,X,ee),Q.add(Ie)}),b=M.pop(),P!==null&&P.renderEnd(),Q},this.compileAsync=function(N,X,ne=null){let Q=this.compile(N,X,ne);return new Promise(ee=>{function Ie(){if(Q.forEach(function(ke){let Fe=ze.get(ke).currentProgram;(Fe===void 0||Fe.isReady())&&Q.delete(ke)}),Q.size===0){ee(N);return}setTimeout(Ie,10)}it.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let nh=null;function l0(N){nh&&nh(N)}function of(){js.stop()}function af(){js.start()}let js=new ep;js.setAnimationLoop(l0),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(N){nh=N,Me.setAnimationLoop(N),N===null?js.stop():js.start()},Me.addEventListener("sessionstart",of),Me.addEventListener("sessionend",af),this.render=function(N,X){if(X!==void 0&&X.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(N,X);let ne=Me.enabled===!0&&Me.isPresenting===!0,Q=T!==null&&(z===null||ne)&&T.begin(C,z);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(X),X=Me.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,X,z),b=ce.get(N,M.length),b.init(X),b.state.textureUnits=Xe.getTextureUnits(),M.push(b),G.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?te.setFromArrayCamera(X):ve.setFromProjectionMatrix(G,ui,X.reversedDepth),Le=this.localClippingEnabled,me=ue.init(this.clippingPlanes,Le),w=Pe.get(N,v.length),w.init(),v.push(w),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let ke=C.xr.getDepthSensingMesh();ke!==null&&ih(ke,X,-1/0,C.sortObjects)}ih(N,X,0,C.sortObjects),w.finish(),P!==null&&P.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(ge,J),Oe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Oe&&W.addToRenderList(w,N),this.info.autoReset===!0&&this.info.reset(),me===!0&&ue.beginShadows();let ee=b.state.shadowsArray;if(Ae.render(ee,N,X),me===!0&&ue.endShadows(),(Q&&T.hasRenderPass())===!1){let ke=w.opaque,Re=w.transmissive;if(b.setupLights(),X.isArrayCamera){let Fe=X.cameras;if(Re.length>0)for(let Ge=0,ot=Fe.length;Ge<ot;Ge++){let gt=Fe[Ge];cf(ke,Re,N,gt)}Oe&&W.render(N);for(let Ge=0,ot=Fe.length;Ge<ot;Ge++){let gt=Fe[Ge];lf(w,N,gt,gt.viewport)}}else Re.length>0&&cf(ke,Re,N,X),Oe&&W.render(N),lf(w,N,X)}z!==null&&F===0&&(Xe.updateMultisampleRenderTarget(z),Xe.updateRenderTargetMipmap(z)),Q&&T.end(C),N.isScene===!0&&N.onAfterRender(C,N,X),Se.resetDefaultState(),U=-1,O=null,M.pop(),M.length>0?(b=M[M.length-1],Xe.setTextureUnits(b.state.textureUnits),me===!0&&ue.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,P!==null&&P.renderEnd()};function ih(N,X,ne,Q){if(N.visible===!1)return;if(N.layers.test(X.layers)){if(N.isGroup)ne=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(X);else if(N.isLight)b.pushLight(N),N.castShadow&&b.pushShadow(N);else if(N.isSprite){let ke=X.isArrayCamera?te:ve;if(!N.frustumCulled||N.intersectsFrustum(ke)){Q&&oe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(G);let Re=_e.update(N),Fe=N.material;Fe.visible&&w.push(N,Re,Fe,ne,oe.z,null,X)}}else if(N.isMesh||N.isLine||N.isPoints){let ke=X.isArrayCamera?te:ve;if(!N.frustumCulled||N.intersectsFrustum(ke)){let Re=_e.update(N),Fe=N.material;if(Q&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),oe.copy(N.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),oe.copy(Re.boundingSphere.center)),oe.applyMatrix4(N.matrixWorld).applyMatrix4(G)),Array.isArray(Fe)){let Ge=Re.groups;for(let ot=0,gt=Ge.length;ot<gt;ot++){let Be=Ge[ot],vt=Fe[Be.materialIndex];vt&&vt.visible&&w.push(N,Re,vt,ne,oe.z,Be,X)}}else Fe.visible&&w.push(N,Re,Fe,ne,oe.z,null,X)}}}let Ie=N.children;for(let ke=0,Re=Ie.length;ke<Re;ke++)ih(Ie[ke],X,ne,Q)}function lf(N,X,ne,Q){let{opaque:ee,transmissive:Ie,transparent:ke}=N;b.setupLightsView(ne),me===!0&&ue.setGlobalState(C.clippingPlanes,ne),Q&&xe.viewport(V.copy(Q)),ee.length>0&&Da(ee,X,ne),Ie.length>0&&Da(Ie,X,ne),ke.length>0&&Da(ke,X,ne),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function cf(N,X,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Be=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new Et(1,1,{generateMipmaps:!0,type:Be?On:Cn,minFilter:Wt,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ie=b.state.transmissionRenderTarget[Q.id],ke=Q.viewport||V;Ie.setSize(ke.z*C.transmissionResolutionScale,ke.w*C.transmissionResolutionScale);let Re=C.getRenderTarget(),Fe=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(Z),se=C.getClearAlpha(),se<1&&C.setClearColor(16777215,.5),C.clear(),Oe&&W.render(ne);let ot=C.toneMapping;C.toneMapping=Oi;let gt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),me===!0&&ue.setGlobalState(C.clippingPlanes,Q),Da(N,ne,Q),Xe.updateMultisampleRenderTarget(Ie),Xe.updateRenderTargetMipmap(Ie),it.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let vt=0,qt=X.length;vt<qt;vt++){let Nt=X[vt],{object:It,geometry:Sn,material:Ve,group:Nn}=Nt;if(Ve.side===mt&&It.layers.test(Q.layers)){let St=Ve.side;Ve.side=zn,Ve.needsUpdate=!0,hf(It,ne,Q,Sn,Ve,Nn),Ve.side=St,Ve.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(Ie),Xe.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Re,Fe,Ge),C.setClearColor(Z,se),gt!==void 0&&(Q.viewport=gt),C.toneMapping=ot}function Da(N,X,ne){let Q=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Ie=N.length;ee<Ie;ee++){let ke=N[ee],{object:Re,geometry:Fe,group:Ge}=ke,ot=ke.material;ot.allowOverride===!0&&Q!==null&&(ot=Q),Re.layers.test(ne.layers)&&hf(Re,X,ne,Fe,ot,Ge)}}function hf(N,X,ne,Q,ee,Ie){P!==null&&ee.isNodeMaterial&&P.setObject(N,ee),N.onBeforeRender(C,X,ne,Q,ee,Ie),N.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ee.onBeforeRender(C,X,ne,Q,N,Ie),ee.transparent===!0&&ee.side===mt&&ee.forceSinglePass===!1?(ee.side=zn,ee.needsUpdate=!0,C.renderBufferDirect(ne,X,Q,ee,N,Ie),ee.side=zi,ee.needsUpdate=!0,C.renderBufferDirect(ne,X,Q,ee,N,Ie),ee.side=mt):C.renderBufferDirect(ne,X,Q,ee,N,Ie),N.onAfterRender(C,X,ne,Q,ee,Ie)}function uf(N){let X=0;for(let ne of N)ne.texture!==null&&X++;return X}function vo(N,X,ne){X.isScene!==!0&&(X=Ue);let Q=ze.get(N),ee=b.state.lights,Ie=b.state.shadowsArray,ke=ee.state.version,Re=le.getParameters(N,ee.state,Ie,X,ne,b.state.lightProbeGridArray),Fe=le.getProgramCacheKey(Re),Ge=Q.programs;Q.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let ot=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;Q.envMap=k.get(N.envMap||Q.environment,ot),Q.envMapRotation=Q.environment!==null&&N.envMap===null?X.environmentRotation:N.envMapRotation,Ge===void 0&&(N.addEventListener("dispose",At),Ge=new Map,Q.programs=Ge,Q.programVariants=new Map);let gt=Ge.get(Fe);if(gt!==void 0){if(Q.currentProgram===gt&&Q.lightsStateVersion===ke)return df(N,Re),gt}else Re.uniforms=le.getUniforms(N),P!==null&&N.isNodeMaterial&&P.build(N,ne,Re),N.onBeforeCompile(Re,C),gt=le.acquireProgram(Re,Fe),Ge.set(Fe,gt),Q.uniforms=Re.uniforms;let Be=Q.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Be.clippingPlanes=ue.uniform),df(N,Re),Q.needsLights=f0(N),Q.lightsStateVersion=ke,Q.needsLights&&(Be.ambientLightColor.value=ee.state.ambient,Be.lightProbe.value=ee.state.probe,Be.sunLights.value=ee.state.sun,Be.sunLightShadows.value=ee.state.sunShadow,Be.directionalLights.value=ee.state.directional,Be.directionalLightShadows.value=ee.state.directionalShadow,Be.spotLights.value=ee.state.spot,Be.spotLightShadows.value=ee.state.spotShadow,Be.rectAreaLights.value=ee.state.rectArea,Be.ltc_1.value=ee.state.rectAreaLTC1,Be.ltc_2.value=ee.state.rectAreaLTC2,Be.pointLights.value=ee.state.point,Be.pointLightShadows.value=ee.state.pointShadow,Be.hemisphereLights.value=ee.state.hemi,Be.sunShadowMatrix.value=ee.state.sunShadowMatrix,Be.sunShadowCascade.value=ee.state.sunShadowCascade,Be.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Be.spotLightMatrix.value=ee.state.spotLightMatrix,Be.spotLightMap.value=ee.state.spotLightMap,Be.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=uf(b.state.lightProbeGridArray),Q.currentProgram=gt,Q.uniformsList=null,gt}function c0(N,X,ne,Q,ee){let Ie=ze.get(N),ke=Ie.currentProgram.id+","+Q+","+ee,Re=Ie.programVariants.get(ke);return Re===void 0?(Re=vo(N,X,ne),Ie.programVariants.set(ke,Re)):(Ie.currentProgram=Re,Ie.uniformsList=null,Ie.outputColorSpace=Q,Ie.toneMapping=ee),Re}function ff(N){if(N.uniformsList===null){let X=N.currentProgram.getUniforms();N.uniformsList=Kr.seqWithValue(X.seq,N.uniforms)}return N.uniformsList}function df(N,X){let ne=ze.get(N);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function h0(N,X,ne,Q,ee){X.isScene!==!0&&(X=Ue),Xe.resetTextureUnits();let Ie=X.fog,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,Re=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:xt.workingColorSpace,Fe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ge=k.get(Q.envMap||ke,Fe),ot=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,gt=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Be=!!ne.morphAttributes.position,vt=!!ne.morphAttributes.normal,qt=!!ne.morphAttributes.color,Nt=Oi;Q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Nt=C.toneMapping);let It=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Sn=It!==void 0?It.length:0,Ve=ze.get(Q),Nn=b.state.lights;if(me===!0&&(Le===!0||N!==O)){let kt=N===O&&Q.id===U;ue.setState(Q,N,kt)}let St=!1,Js=!1;Q.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Nn.state.version||ee.isBatchedMesh&&Ve.batching===!1||!ee.isBatchedMesh&&Ve.batching===!0||ee.isBatchedMesh&&Ve.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ve.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ve.instancing===!1||!ee.isInstancedMesh&&Ve.instancing===!0||ee.isSkinnedMesh&&Ve.skinning===!1||!ee.isSkinnedMesh&&Ve.skinning===!0||ee.isInstancedMesh&&Ve.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ve.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ve.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ve.instancingMorph===!1&&ee.morphTexture!==null||Ve.envMap!==Ge||Q.fog===!0&&Ve.fog!==Ie||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ue.numPlanes||Ve.numIntersection!==ue.numIntersection)||Ve.vertexAlphas!==ot||Ve.vertexTangents!==gt||Ve.morphTargets!==Be||Ve.morphNormals!==vt||Ve.morphColors!==qt||Ve.morphTargetsCount!==Sn||Ve.numLightProbeGrids!==uf(b.state.lightProbeGridArray)?St=!0:(Ve.outputColorSpace!==Re||Ve.toneMapping!==Nt)&&(Js=!0):(St=!0,Ve.__version=Q.version);let Tn=Ve.currentProgram;(St===!0||Js===!0)&&(Tn=Js===!0?c0(Q,X,ee,Re,Nt):vo(Q,X,ee),P&&Q.isNodeMaterial&&P.onUpdateProgram(Q,Tn,Ve));let Na=!1,As=!1,Ks=!1,Mt=Tn.getUniforms(),mn=Ve.uniforms;if(xe.useProgram(Tn.program)&&(Na=!0,As=!0,Ks=!0),Q.id!==U&&(U=Q.id,As=!0),Na||O!==N){xe.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Mt.setValue(H,"projectionMatrix",N.projectionMatrix),Mt.setValue(H,"viewMatrix",N.matrixWorldInverse);let on=Mt.map.cameraPosition;on!==void 0&&on.setValue(H,q.setFromMatrixPosition(N.matrixWorld)),Te.logarithmicDepthBuffer&&Mt.setValue(H,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Mt.setValue(H,"isOrthographic",N.isOrthographicCamera===!0),O!==N&&(O=N,As=!0,Ks=!0)}if(Ve.needsLights&&(Nn.state.sunShadowMap.length>0&&Mt.setValue(H,"sunShadowMap",Nn.state.sunShadowMap,Xe),Nn.state.directionalShadowMap.length>0&&Mt.setValue(H,"directionalShadowMap",Nn.state.directionalShadowMap,Xe),Nn.state.spotShadowMap.length>0&&Mt.setValue(H,"spotShadowMap",Nn.state.spotShadowMap,Xe),Nn.state.pointShadowMap.length>0&&Mt.setValue(H,"pointShadowMap",Nn.state.pointShadowMap,Xe)),ee.isSkinnedMesh){Mt.setOptional(H,ee,"bindMatrix"),Mt.setOptional(H,ee,"bindMatrixInverse");let kt=ee.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Mt.setValue(H,"boneTexture",kt.boneTexture,Xe))}ee.isBatchedMesh&&(Mt.setOptional(H,ee,"batchingTexture"),Mt.setValue(H,"batchingTexture",ee._matricesTexture,Xe),Mt.setOptional(H,ee,"batchingIdTexture"),Mt.setValue(H,"batchingIdTexture",ee._indirectTexture,Xe),Mt.setOptional(H,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Mt.setValue(H,"batchingColorTexture",ee._colorsTexture,Xe));let _i=ne.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&de.update(ee,ne,Tn),(As||Ve.receiveShadow!==ee.receiveShadow)&&(Ve.receiveShadow=ee.receiveShadow,Mt.setValue(H,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(mn.envMapIntensity.value=X.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Zy()),As){if(Mt.setValue(H,"toneMappingExposure",C.toneMappingExposure),Ve.needsLights&&u0(mn,Ks),Ie&&Q.fog===!0&&be.refreshFogUniforms(mn,Ie),be.refreshMaterialUniforms(mn,Q,he,fe,b.state.transmissionRenderTarget[N.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let kt=y,on=0;for(let ns of b.state.lightProbeGridArray)ns.texture!==null&&(kt.textures[on]=ns.texture,kt.min[on]=ns.boundingBox.min,kt.max[on]=ns.boundingBox.max,kt.resolution[on]=ns.resolution,on++);for(let ns in kt)kt[ns].length=on;mn.probesSH.value=kt.textures,mn.probesMin.value=kt.min,mn.probesMax.value=kt.max,mn.probesResolution.value=kt.resolution}Kr.upload(H,ff(Ve),mn,Xe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Kr.upload(H,ff(Ve),mn,Xe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Mt.setValue(H,"center",ee.center),Mt.setValue(H,"modelViewMatrix",ee.modelViewMatrix),Mt.setValue(H,"normalMatrix",ee.normalMatrix),Mt.setValue(H,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let kt=Q.uniformsGroups;for(let on=0,ns=kt.length;on<ns;on++){let mf=kt[on];We.update(mf,Tn),We.bind(mf,Tn)}}return Tn}function u0(N,X){N.ambientLightColor.needsUpdate=X,N.lightProbe.needsUpdate=X,N.sunLights.needsUpdate=X,N.sunLightShadows.needsUpdate=X,N.directionalLights.needsUpdate=X,N.directionalLightShadows.needsUpdate=X,N.pointLights.needsUpdate=X,N.pointLightShadows.needsUpdate=X,N.spotLights.needsUpdate=X,N.spotLightShadows.needsUpdate=X,N.rectAreaLights.needsUpdate=X,N.hemisphereLights.needsUpdate=X}function f0(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(N,X,ne){let Q=ze.get(N);Q.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ze.get(N.texture).__webglTexture=X,ze.get(N.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,X){let ne=ze.get(N);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(N,X=0,ne=0){z=N,D=X,F=ne;let Q=null,ee=!1,Ie=!1;if(N){let Re=ze.get(N);if(Re.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(H.FRAMEBUFFER,Re.__webglFramebuffer),V.copy(N.viewport),$.copy(N.scissor),ie=N.scissorTest,xe.viewport(V),xe.scissor($),xe.setScissorTest(ie),U=-1;return}else if(Re.__webglFramebuffer===void 0)Xe.setupRenderTarget(N);else if(Re.__hasExternalTextures)Xe.rebindTextures(N,ze.get(N.texture).__webglTexture,ze.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ot=N.depthTexture;if(Re.__boundDepthTexture!==ot){if(ot!==null&&ze.has(ot)&&(N.width!==ot.image.width||N.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(N)}}let Fe=N.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);let Ge=ze.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ge[X])?Q=Ge[X][ne]:Q=Ge[X],ee=!0):N.samples>0&&Xe.useMultisampledRTT(N)===!1?Q=ze.get(N).__webglMultisampledFramebuffer:Array.isArray(Ge)?Q=Ge[ne]:Q=Ge,V.copy(N.viewport),$.copy(N.scissor),ie=N.scissorTest}else V.copy(j).multiplyScalar(he).floor(),$.copy(ye).multiplyScalar(he).floor(),ie=pe;if(ne!==0&&(Q=A),xe.bindFramebuffer(H.FRAMEBUFFER,Q)&&xe.drawBuffers(N,Q),xe.viewport(V),xe.scissor($),xe.setScissorTest(ie),ee){let Re=ze.get(N.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,Re.__webglTexture,ne)}else if(Ie){let Re=X;for(let Fe=0;Fe<N.textures.length;Fe++){let Ge=ze.get(N.textures[Fe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Fe,Ge.__webglTexture,ne,Re)}}else if(N!==null&&ne!==0){let Re=ze.get(N.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,ne)}U=-1};function pf(N){let X=ze.get(N);return(X.__readFormat!==N.format||X.__readType!==N.type)&&(X.__readFormat=N.format,X.__readType=N.type,X.__formatReadable=Te.textureFormatReadable(N.format),X.__typeReadable=Te.textureTypeReadable(N.type)),X}this.readRenderTargetPixels=function(N,X,ne,Q,ee,Ie,ke,Re=0){if(!(N&&N.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ze.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){xe.bindFramebuffer(H.FRAMEBUFFER,Fe);try{let Ge=N.textures[Re],ot=Ge.format,gt=Ge.type;N.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);let Be=pf(Ge);if(Be.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=N.width-Q&&ne>=0&&ne<=N.height-ee&&H.readPixels(X,ne,Q,ee,we.convert(ot),we.convert(gt),Ie)}finally{let Ge=z!==null?ze.get(z).__webglFramebuffer:null;xe.bindFramebuffer(H.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(N,X,ne,Q,ee,Ie,ke,Re=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ze.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(X>=0&&X<=N.width-Q&&ne>=0&&ne<=N.height-ee){xe.bindFramebuffer(H.FRAMEBUFFER,Fe);let Ge=N.textures[Re],ot=Ge.format,gt=Ge.type;N.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);let Be=pf(Ge);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.bufferData(H.PIXEL_PACK_BUFFER,Ie.byteLength,H.STREAM_READ),H.readPixels(X,ne,Q,ee,we.convert(ot),we.convert(gt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let qt=z!==null?ze.get(z).__webglFramebuffer:null;xe.bindFramebuffer(H.FRAMEBUFFER,qt);let Nt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ed(H,Nt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ie),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(vt),H.deleteSync(Nt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,X=null,ne=0){let Q=Math.pow(2,-ne),ee=Math.floor(N.image.width*Q),Ie=Math.floor(N.image.height*Q),ke=X!==null?X.x:0,Re=X!==null?X.y:0;Xe.setTexture2D(N,0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,ke,Re,ee,Ie),xe.unbindTexture()},this.copyTextureToTexture=function(N,X,ne=null,Q=null,ee=0,Ie=0){let ke,Re,Fe,Ge,ot,gt,Be,vt,qt,Nt=N.isCompressedTexture?N.mipmaps[Ie]:N.image;if(ne!==null)ke=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,ot=ne.min.y,gt=ne.isBox3?ne.min.z:0;else{let Mt=Math.pow(2,-ee);ke=Math.floor(Nt.width*Mt),Re=Math.floor(Nt.height*Mt),N.isDataArrayTexture?Fe=Nt.depth:N.isData3DTexture?Fe=Math.floor(Nt.depth*Mt):Fe=1,Ge=0,ot=0,gt=0}Q!==null?(Be=Q.x,vt=Q.y,qt=Q.z):(Be=0,vt=0,qt=0);let It=we.convert(X.format),Sn=we.convert(X.type),Ve;X.isData3DTexture?(Xe.setTexture3D(X,0),Ve=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Xe.setTexture2DArray(X,0),Ve=H.TEXTURE_2D_ARRAY):(Xe.setTexture2D(X,0),Ve=H.TEXTURE_2D),xe.activeTexture(H.TEXTURE0),xe.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),xe.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),xe.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let Nn=xe.getParameter(H.UNPACK_ROW_LENGTH),St=xe.getParameter(H.UNPACK_IMAGE_HEIGHT),Js=xe.getParameter(H.UNPACK_SKIP_PIXELS),Tn=xe.getParameter(H.UNPACK_SKIP_ROWS),Na=xe.getParameter(H.UNPACK_SKIP_IMAGES);xe.pixelStorei(H.UNPACK_ROW_LENGTH,Nt.width),xe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Nt.height),xe.pixelStorei(H.UNPACK_SKIP_PIXELS,Ge),xe.pixelStorei(H.UNPACK_SKIP_ROWS,ot),xe.pixelStorei(H.UNPACK_SKIP_IMAGES,gt);let As=N.isDataArrayTexture||N.isData3DTexture,Ks=X.isDataArrayTexture||X.isData3DTexture;if(N.isDepthTexture){let Mt=ze.get(N),mn=ze.get(X),_i=ze.get(Mt.__renderTarget),kt=ze.get(mn.__renderTarget);xe.bindFramebuffer(H.READ_FRAMEBUFFER,_i.__webglFramebuffer),xe.bindFramebuffer(H.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let on=0;on<Fe;on++)As&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(N).__webglTexture,ee,gt+on),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(X).__webglTexture,Ie,qt+on)),H.blitFramebuffer(Ge,ot,Ge+ke,ot+Re,Be,vt,Be+ke,vt+Re,H.DEPTH_BUFFER_BIT,H.NEAREST);xe.bindFramebuffer(H.READ_FRAMEBUFFER,null),xe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ee!==0||N.isRenderTargetTexture||ze.has(N)){let Mt=ze.get(N),mn=ze.get(X);xe.bindFramebuffer(H.READ_FRAMEBUFFER,E),xe.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let _i=0;_i<Fe;_i++)As?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.__webglTexture,ee,gt+_i):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mt.__webglTexture,ee),Ks?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mn.__webglTexture,Ie,qt+_i):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mn.__webglTexture,Ie),ee!==0?H.blitFramebuffer(Ge,ot,Ge+ke,ot+Re,Be,vt,Be+ke,vt+Re,H.COLOR_BUFFER_BIT,H.NEAREST):Ks?H.copyTexSubImage3D(Ve,Ie,Be,vt,qt+_i,Ge,ot,ke,Re):H.copyTexSubImage2D(Ve,Ie,Be,vt,Ge,ot,ke,Re);xe.bindFramebuffer(H.READ_FRAMEBUFFER,null),xe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ks?N.isDataTexture||N.isData3DTexture?H.texSubImage3D(Ve,Ie,Be,vt,qt,ke,Re,Fe,It,Sn,Nt.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,Ie,Be,vt,qt,ke,Re,Fe,It,Nt.data):H.texSubImage3D(Ve,Ie,Be,vt,qt,ke,Re,Fe,It,Sn,Nt):N.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ie,Be,vt,ke,Re,It,Sn,Nt.data):N.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ie,Be,vt,Nt.width,Nt.height,It,Nt.data):H.texSubImage2D(H.TEXTURE_2D,Ie,Be,vt,ke,Re,It,Sn,Nt);xe.pixelStorei(H.UNPACK_ROW_LENGTH,Nn),xe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,St),xe.pixelStorei(H.UNPACK_SKIP_PIXELS,Js),xe.pixelStorei(H.UNPACK_SKIP_ROWS,Tn),xe.pixelStorei(H.UNPACK_SKIP_IMAGES,Na),Ie===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(Ve),xe.unbindTexture()},this.initRenderTarget=function(N){ze.get(N).__webglFramebuffer===void 0&&Xe.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Xe.setTextureCube(N,0):N.isData3DTexture?Xe.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Xe.setTexture2DArray(N,0):Xe.setTexture2D(N,0),xe.unbindTexture()},this.resetState=function(){D=0,F=0,z=null,xe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function _t(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,i|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $y(i=1024){let e=new Uint8Array(i*i),t=_t(929225),n=(o,l,h)=>{let c=(o+i)%i+(l+i)%i*i;e[c]=Math.min(255,e[c]+h)};function s(o,l,h,c,f,u){let a=Math.ceil(1.5*h),d=Math.cos(u),m=Math.sin(u),_=h>2.9;for(let p=-a;p<=a;p++)for(let g=-a;g<=a;g++){let x=o+g-Math.floor(o),S=l+p-Math.floor(l),y=(x*d+S*m)/h,w=(x*m-S*d)/(f*h),b=y*y+w*w;if(b>1.64)continue;let v=Math.exp(-2.14*b);_&&(v=.37*v+.446*Math.exp(-18*(b-.62)**2)),n(Math.floor(o)-g,Math.floor(l)-p,v*c)}}for(let o=0;o<16500;o++){let l=t()*i,h=t()*i,c=t()**6;s(l,h,.68+2.02*c,38+t()**3*187,.61+.39*t(),6.283*t())}for(let o=0;o<653;o++){let l=t()*i,h=t()*i,c=1.83+6.1*t()**3;s(l,h,c,43+92*t(),.71+.29*t(),6.283*t());for(let f=0;f<6;f++)s(l+(t()-.5)*c*5,h+(t()-.5)*c*5,1.07,51+t()*111,.781,1)}let r=new Ut(e,i,i,yn);return r.generateMipmaps=!0,r.minFilter=Wt,r.magFilter=dt,r.wrapS=r.wrapT=Ht,r.needsUpdate=!0,r}var up=`
varying vec2 v;
varying float directLight;
uniform sampler2D lensDepth,cloudMask;
uniform vec4 solarDisc;
uniform float aspect;
void main(){
  v=uv;
  gl_Position=vec4(position.xy,0.,1.);
  directLight=0.;
  if(solarDisc.z>.0001){
    vec2 dir=vec2(.125,.992);
    float visible=0.;
    for(int i=0;i<29;i++){
      vec2 sampleUV=solarDisc.xy+dir*sqrt((float(i)+.12)/29.)*solarDisc.w*vec2(1./aspect,1.);
      float depth=textureLod(lensDepth,sampleUV,0.).r;
      float clear=1.-textureLod(cloudMask,sampleUV,0.).a;
      visible+=smoothstep(.999998,1.,depth)*clear;
      dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
    }
    directLight=solarDisc.z*smoothstep(.004,.931,visible/29.);
  }
}
`,fp=`
varying float directLight;
uniform vec4 solarDisc;
uniform sampler2D lensTexture;
uniform float warmth;
vec3 sunGlare(vec3 c,vec2 v,float aspect){
 if(directLight<.001)return c;
 vec2 axis=(solarDisc.xy-.5)*vec2(aspect,1.);
 vec2 here=(v-.5)*vec2(aspect,1.);
 vec2 d=here-axis;
 float r=length(d),falloff=exp(-1.98*r);
 float glare=falloff*(.103+.393*exp(-6.3*r));
 float horizontal=exp(-abs(d.y)*296.)*exp(-abs(d.x)*3.5);
 vec3 gold=mix(vec3(1.,.884,.696),vec3(1.,.677,.357),warmth);
 c+=gold*(glare+.094*horizontal)*directLight;
 float ghost=length(here+axis*.64);
 float iris=abs(ghost-.144);
 c+=vec3(.026,.084,.091)*min(1.,length(axis)*3.)*directLight*
    (.48*exp(-ghost*7.1)+.337*exp(-iris*156.));
 // Dust stays registered to the glass as the light sweeps across it.
 vec2 plane=here*1.28+.5;
 float sharp=textureLod(lensTexture,plane,0.).r;
 float soft=textureLod(lensTexture,plane*.613+vec2(.43,.76),1.).r;
 float dust=sharp*.787+soft*.419;
 float grain=fract(52.982*fract(dot(floor(plane*1527.),vec2(.06711056,.00583715))));
 float trapped=max(0.,grain-.591);
 float mist=.043*trapped*trapped+.009*grain;
 c+=directLight*gold*(.053+.947*falloff)*(dust+mist);
 return c;
}
`;function dp(){return{solarDisc:{value:new Je},warmth:{value:0},lensDepth:{value:null},cloudMask:{value:null},lensTexture:{value:$y()}}}var eo=new B;function pp(i,e,t,n,s){let r=i.solarDisc.value,o=e.sunward.value;eo.copy(o).transformDirection(t.matrixWorldInverse);let l=Math.max(0,Math.min(1,(o.y+.012)/.069));if(r.set(.5,.5,0,0),i.lensDepth.value=n,i.cloudMask.value=s,i.warmth.value=e.climate.value.z,eo.z>=-.05||l<=0)return;let h=-.5*t.projectionMatrix.elements[5]/eo.z,c=eo.x*h/t.aspect,f=eo.y*h,u=1-Rn.smoothstep(Math.max(Math.abs(c),Math.abs(f)),.38,.519),a=Rn.smoothstep(-eo.z,.68,.969);r.set(c+.5,f+.5,l*u*a,(.014+.005*e.climate.value.z)*h)}var jy=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Jy=`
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
// Unjitter with a small bicubic reconstruction footprint. The negative
// lobes keep subpixel branch edges from broadening every time the history
// is reprojected. Variance clipping below still rejects disocclusions.
vec4 historyTap(vec2 uv,vec2 px){
  vec2 t=uv/px,base=floor(t-.5)+.5,u=t-base;
  vec2 l=u*(-.5+u*(1.-.5*u));
  vec2 r=.5*u*u*(u-1.);
  vec2 c=1.-l-r;
  vec2 m=base+u*(.5+u*(2.-1.5*u))/c;
  vec2 lo=(base-1.)*px,hi=(base+2.)*px,mid=m*px;
  vec4 center=textureLod(previousImage,mid,0.);
  vec3 sum=center.rgb*c.x*c.y;
  sum+=c.y*(textureLod(previousImage,vec2(lo.x,mid.y),0.).rgb*l.x+
            textureLod(previousImage,vec2(hi.x,mid.y),0.).rgb*r.x);
  sum+=c.x*(textureLod(previousImage,vec2(mid.x,lo.y),0.).rgb*l.y+
            textureLod(previousImage,vec2(mid.x,hi.y),0.).rgb*r.y);
  return vec4(max(vec3(0.),sum/(c.x+c.y-c.x*c.y)),center.a);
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
  vec4 src=historyTap(history,px);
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
  float weight=mix(.797,.385,smoothstep(.93,13.,pixels));
  weight*=mix(1.,.32,smoothstep(1.23,4.6,outlier));
  weight*=mix(.44,1.,match);
  if(depth<14.)weight*=1.-.39*moving;
  if(rider)weight*=1.-.22*moving;
  weight*=1.-boost*.51;
  gl_FragColor=vec4(expand(mix(fresh,prior,weight)),logD);
}`;function mp(i,e){let t=1,n=0;for(;i>0;i=Math.floor(i/e))t/=e,n+=t*(i%e);return n}function gp(i){let e=new rt,t=new rt,n=new rt,s=new B,r=new B,o=new cn,l=new B,h=new B,c=Array.from({length:2},()=>new Et(1,1,{...i,depthBuffer:!1})),f=Object.fromEntries(Object.entries({currentImage:null,previousImage:null,sceneDepth:null,reprojection:new rt,subject:new rt,cameraRange:new $e,focus:new Je,enable:0,moving:0,boost:0}).map(([g,x])=>[g,{value:x}])),u=new Qe(new Ct(2,2),new et({vertexShader:jy,fragmentShader:Jy,uniforms:f,depthTest:!1,depthWrite:!1}));u.frustumCulled=!1;let a=0,d=-1,m=0;function _(g,x,S){let y=a%12+1,w=g.projectionMatrix,b=x.height<930?1.86:1.59;w.elements[8]=(mp(y,2)-.5)*b/x.width,w.elements[9]=(mp(y,3)-.5)*b/x.height,g.projectionMatrixInverse.copy(w).invert(),S.jitter?.(a)}function p(g,x,S,y,w,b){let v=c[a&1],M=c[1-(a&1)],T=M.width!==S.width||M.height!==S.height;v.setSize(S.width,S.height);let C=x.position,R=o.angleTo(x.quaternion),P=r.distanceTo(C);e.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),f.enable.value=+(a>0&&!T&&Math.abs(d-y)<.124&&Math.abs(m-x.fov)<5&&P<22&&R<.27),f.moving.value=Math.min(1,P*3.3+R*86);let A=x.matrixWorld,E=x.projectionMatrixInverse;f.reprojection.value.copy(t).multiply(A).multiply(E),h.subVectors(s,w),n.makeTranslation(h),f.subject.value.copy(t).multiply(n).multiply(A).multiply(E),f.currentImage.value=S.texture,f.previousImage.value=M.texture,f.sceneDepth.value=S.depthTexture,f.cameraRange.value.set(x.near,x.far),f.boost.value=b,l.copy(w),l.y+=1,l.applyMatrix4(x.matrixWorldInverse);let I=-l.z;return l.applyMatrix4(x.projectionMatrix),f.focus.value.set(l.x*.5+.5,l.y*.5+.5,I,I>.1?1.05*x.projectionMatrix.elements[5]/I:0),g.setRenderTarget(v),g.render(u,x),r.copy(C),o.copy(x.quaternion),m=x.fov,d=y,t.copy(e),s.copy(w),a++,x.updateProjectionMatrix(),v}return{begin:_,filter:p}}var vp=`
uniform vec4 emergence;
uniform vec3 lightFan;
uniform sampler2D cloudMask;
vec3 breakLight(vec3 color,vec2 uv,float aspect,float depth){
  float shade=emergence.x,energy=emergence.y,core=emergence.z;
  if(shade>.001){
    vec3 inner=vec3(.735,.825,.93)*color;
    inner*=.77+.23*smoothstep(.34,2.,dot(color,vec3(.27,.61,.12)));
    color=mix(color,inner,shade*(1.-energy));
  }
  if(energy<.001)return color;
  vec2 to=lightFan.xy-uv;
  vec2 ray=to*vec2(aspect,1.);
  float radius=length(ray);
  float direction=atan(ray.y,ray.x);
  float hot=lightFan.z;
  vec3 gold=mix(vec3(1.,.661,.297),vec3(1.,.416,.109),warmth);
  vec3 shine=mix(vec3(1.,.89,.665),gold,.24+.58*warmth);
  float thin=.0,open=.0;
  for(int i=0;i<13;i++){
    float s=(float(i)+.42)/13.;
    vec2 p=uv+to*(s*.591);
    float humidity=textureLod(cloudMask,clamp(p,.0,1.),0.).a;
    float w=1.-s*.53;
    thin+=humidity*(1.-humidity)*w;
    open+=(1.-humidity)*w;
  }
  float light=open*.102;
  float beams=.37+.63*light;
  float angle=direction+.019*sin(direction*13.+emergence.w*1.2);
  float needles=pow(max(0.,.5+.5*cos(angle*19.+1.63*cos(angle*7.))),6.);
  needles+=.43*pow(max(.0,sin(angle*57.+cos(angle*13.))),11.);
  float flare=exp(-2.27*radius)*(.48+.52*hot);
  float bloom=exp(-7.91*radius)*(.33+.67*hot);
  float local=textureLod(cloudMask,uv,0.).a;
  float rim=local*(1.-local)*(.43+.57*light)+thin*.059;
  float exposure=energy*.36+core*.22;
  float edge=length((uv-.5)*vec2(aspect,1.));
  float streak=exp(-abs(ray.y)*141.)*exp(-abs(ray.x)*2.2);
  float scene=smoothstep(.232,.398,depth);
  float lens=.061+.94*scene;
  float arc=exp(-68.*abs(radius-.286-emergence.w*1.13));
  float shafts=flare*(.037+.437*needles)*beams+bloom*.71+rim*.68;
  light*=lens;
  vec3 warm=vec3(1.09,.714,.337);
  vec3 luma=vec3(.26,.65,.09);
  // The same sunlight can expose blue sky or light the upper cloud
  // cumuliform edges. Compress highlights before adding a narrow core,
  // so the figure and the shadows on the cloud side remain readable.
  vec3 lit=color*(1.+exposure*(.183+.43*light+.443*flare)*warm);
  vec3 beam=(gold*(shafts+.261*hot*streak)+shine*(.048+.151*rim))*energy;
  lit+=beam*lens+gold*core*(.063+.017*edge+.064*light+.052*arc)*lens;
  float level=dot(lit,luma);
  vec3 compressed=lit/(1.+max(0.,level-.427)*.687);
  color=mix(color,compressed,min(1.,energy*1.63));
  color+=core*shine*(bloom*.39+.071*flare+.056*rim)*lens;
  return color;
}
`,ha=new B;function xp(){return{emergence:{value:new Je},lightFan:{value:new B}}}function yp(i,e,t,n){let s=e?.cloud,r=i.emergence.value;if(!s||e.film!=null){r.set(0,0,0,0);return}let o=t.sunward.value,l=Rn.smoothstep(o.y,-.007,.096),h=Math.min(1,l*1.45);if(r.set(s.inside*(.63+.37*l),s.light*h,s.edge*h,s.age),r.y<.001)return;ha.copy(o).transformDirection(n.matrixWorldInverse);let c=.5*n.projectionMatrix.elements[5]/Math.max(.3,-ha.z),f=ha.x*c/n.aspect,u=ha.y*c,a=Math.max(1,Math.abs(f)/.78,Math.abs(u)/.749);f/=a,u/=a;let d=Rn.smoothstep(-ha.z,-.12,.97);i.lightFan.value.set(.5+f,.5+u*d+.764*(1-d),d)}var Ky="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Qy=`
uniform sampler2D inputTex;
uniform vec2 stepSize;
uniform float first;
varying vec2 v;
void main(){
 vec3 b=vec3(0.);
 for (int i=-4;i<=4;i++){
  vec3 c=texture2D(inputTex,v+stepSize*float(i)).rgb;
  if(first>.5)c*=smoothstep(.996,2.07,max(max(c.r,c.g),c.b));
  b+=min(c,vec3(6.))*exp(-.11*float(i*i));
 }
 gl_FragColor=vec4(b*.193,1.);
}`,e2=`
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
}`,_p=`
${fp}
${vp}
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
 float strength=impact*smoothstep(.213,1.094,r);
 vec3 c=texture2D(original,v).rgb;
 // Contrast-adaptive sharpening in linear light. Bound excursions so
 // that dark twigs keep their colour and bright sky edges have no halo.
 vec3 n=texture2D(original,v+vec2(0.,delta.y)).rgb;
 vec3 s=texture2D(original,v-vec2(0.,delta.y)).rgb;
 vec3 w=texture2D(original,v-vec2(delta.x,0.)).rgb;
 vec3 e=texture2D(original,v+vec2(delta.x,0.)).rgb;
 vec3 lo=min(min(n,s),min(w,e)),hi=max(max(n,s),max(w,e));
 vec3 radius=clamp(.34*min(c+lo,.25+hi-c),vec3(.001),vec3(.079));
 vec3 detail=c-.25*(n+s+w+e);
 float contrast=dot(hi-lo,vec3(.23,.68,.09));
 float crisp=.71-.37*smoothstep(.012,.283,contrast);
 c+=clamp(detail*crisp,-radius,radius);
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
   c+=vec3(.38,.79,1.)*stripe*strength*smoothstep(.163,.36,impact)*abs(slip.z)*(1.-smoothstep(.0,.062,abs(k-.5)))*(.78+pulse*2.);
 }
 c+=texture2D(blurred,v).rgb*.215+texture2D(wide,v).rgb*.315;
 c+=vec3(.32,.8,1.)*pulse*.084;
 c=sunGlare(c,v,aspect);
 c=breakLight(c,v,aspect,texture2D(original,v).a);
 c*=1.047-z*.58;
 c=mix(vec3(dot(c,vec3(.23,.64,.13))),c,1.06);
 c=clamp(c,0.,16.);
 vec3 highlights=max(c-.74,vec3(0.));
 c=min(c,vec3(.74))+.26*(1.-exp(-highlights/.26));
 c=pow(c,vec3(1.071,1.066,1.043));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(noise(gl_FragCoord.xy)-.5)/492.;
}`;function bp(i){let e=new Ac({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new Xr,n=new Xr,s=new gn(56,1,.12,24e3);t.fog=new No(11589358,46e-5);let r=new $o(16773075,2.4);r.position.set(-.52,.63,-.52);let o=new Yo(16775666,10070698,2);t.add(o,r);let l={type:e.extensions.has("EXT_color_buffer_float")?On:Cn},h=gp(l),c=new Et(2,2,{...l,depthTexture:new vn(2,2)}),f=new Et(2,2,{...l,depthBuffer:!1}),u=new Et(1,1,{...l,depthBuffer:!1}),[a,d,m,_]=Array.from({length:4},()=>new Et(2,2,{...l,depthBuffer:!1})),p=Object.fromEntries(Object.entries({original:c.texture,inputTex:null,blurred:d.texture,wide:_.texture,backplate:u.texture,boost:0,pulse:0,at:0,aspect:1,lens:new $e,slip:new B(0,0,1),stepSize:new $e,first:0,focus:new $e,delta:new $e}).map(([A,E])=>[A,{value:E}]));Object.assign(p,dp(),xp());let g=new Ct(2,2),x=A=>{let E=new Qe(g,new et({uniforms:p,vertexShader:A===_p?up:Ky,fragmentShader:A,depthTest:!1,depthWrite:!1}));return E.frustumCulled=!1,E},S=x(Qy),y=x(e2),w=x(_p),b=1;function v(A){b=A;let E=innerWidth/innerHeight,I=Math.min(Math.max(innerWidth*innerHeight<55e4?1.14:.8,devicePixelRatio*[.82,1.21,1.5][A]),Math.sqrt([144e4,8294400,10485760][A]/(innerWidth*innerHeight))),D=Math.round(innerWidth*I),F=Math.round(innerHeight*I);e.setSize(D,F,!1),c.setSize(D,F);for(let z of[a,d,m,_])z.setSize(Math.ceil(D/(z===a||z===d?3:9)),Math.ceil(F/(z===a||z===d?3:9)));p.aspect.value=E,p.delta.value.set(1/D,1/F),s.aspect=E,s.updateProjectionMatrix()}function M(A,E,I,D,F=0){p.inputTex.value=A.texture,p.stepSize.value.set(I/E.width,D/E.height),p.first.value=F,e.setRenderTarget(E),e.render(S,s)}let T=new B,C=new qe;function R(A,E,I,D,F,z){A.setHour(z?.hour,c.height);let U=A.light.uniforms;r.position.copy(U.uSun.value),r.color.set(16773075).multiply(C.setFromVector3(U.keyLight.value)),o.color.set(16775666).multiply(C.setFromVector3(U.skyFill.value)),o.groundColor.set(10070698).multiply(C.setFromVector3(U.skyFill.value)),D*=(z?.impact??1)*(.197+.803*(1-Rn.smoothstep(z?.burst??5,.137,.52))),F*=z?.impact??1;for(let ie of t.children)ie.userData.prepareShadow?.(e,s,b,E,U);t.userData.clipmap?.(s,b),t.userData.cloudShadows?.(e,s,b,E),t.userData.strata?.(s,b),t.userData.sunDepth?.draw(e,s,b,E),t.userData.grassShadow?.(e,s,b,E),t.userData.lake?.(e,s,c,A,b),h.begin(s,c,A),e.autoClear=!0,e.setRenderTarget(c),e.render(t,s),A.composite(e,s,c);let O=n.userData.condensation;O?.group.visible&&(f.setSize(c.width,c.height),e.initRenderTarget(f),e.copyTextureToTexture(c.texture,f.texture),O.texture.value=f.texture),e.autoClear=!1,e.setRenderTarget(c),e.render(n,s);let V=h.filter(e,s,c,E,I,D);p.original.value=V.texture,pp(p,U,s,c.depthTexture,A.coverage),yp(p,z,U,s),M(V,a,1,0,1),M(a,d,0,1),M(d,m,1.7,0),M(m,_,0,1.7),T.copy(I),T.y+=.87,T.project(s),(!Number.isFinite(T.x)||Math.abs(T.x)+Math.abs(T.y)>1.3)&&T.set(0,0,0),p.focus.value.set(.5+T.x*.5,.5+T.y*.5),p.lens.value.set(z?.focusDistance||1,z?.aperture||0),p.lens.value.y>0&&(u.setSize(Math.ceil(c.width/4),Math.ceil(c.height/4)),e.setRenderTarget(u),e.render(y,s));let $=p.slip.value.set(0,0,1);z?.speed>6&&D>.04&&($.copy(z.v).transformDirection(s.matrixWorldInverse),$.z=-$.z),p.at.value=E,p.boost.value=D,p.pulse.value=F,e.setRenderTarget(null),e.render(w,s)}async function P(){let A=e.getRenderTarget(),E;try{e.setRenderTarget(c),E=Promise.all([e.compileAsync(t,s),e.compileAsync(n,s)]),f.setSize(c.width,c.height),e.initRenderTarget(f)}finally{e.setRenderTarget(A)}await E;let I=[];function D(F){F.visible||(I.push(F),F.visible=!0)}try{e.setRenderTarget(c),n.traverse(D),n.userData.condensation.texture.value=f.texture,e.render(n,s);for(let F of t.userData.wind.effects)D(F),e.render(F,s)}finally{for(let F of I)F.visible=!1;e.setRenderTarget(A)}}return{scene:t,fx:n,camera:s,resize:v,render:R,renderer:e,prepare:P}}var Ce=(i,e=0,t=1)=>i<e?e:i>t?t:i;function Y(i,e,t){return t=Ce((t-i)/(e-i)),t*t*(3-2*t)}function Mp(i){let e=document.createElement("canvas");e.width=e.height=2304;let t=e.getContext("2d");return t.drawImage(i,0,0),t.getImageData(0,0,2304,2304).data}function t2(i){let e=new Float32Array(5308416);for(let t=0;t<e.length;){let n=0;for(let s=0;s<2304;s++,t++){let r=i[t]+256*i[t+e.length];n=n+(r>>1^-(r&1))&65535,e[t]=n*.05-80}}return e}function wp(i){let e=t2(i["relief.bin"]),t=Mp(i["biomes.webp"]),n=Mp(i["sun.webp"]),s=h=>2304-Math.abs(Math.abs(h*.25+2304/2)%(2304*2)-2304);function r(h,c){let f=s(h),u=s(c),a=Math.min(f|0,2302),d=Math.min(u|0,2302),m=f-a,_=u-d,p=a+d*2304;return(e[p]*(1-m)+e[p+1]*m)*(1-_)+(e[p+2304]*(1-m)+e[p+2304+1]*m)*_}let o=(h,c)=>4*(Math.min(2303,Math.round(s(h)))+2304*Math.min(2303,Math.round(s(c))));function l(h,c){let f=r(h-3,c)-r(h+3,c),u=r(h,c-3)-r(h,c+3);return Math.sqrt(f*f+u*u)/6}return{assets:i,heights:e,height:r,slope:l,forest:(h,c)=>t[o(h,c)]/255,flower:(h,c)=>t[o(h,c)+1]/255,flowerHue:(h,c)=>t[o(h,c)+2]/255,shade:(h,c)=>{let f=o(h,c);return n[f]*(.43+.57*n[f+1]/255)/255},ground:(h,c)=>Math.max(0,r(h,c))}}async function Sp(i){let e=window.JIANYOU.assets,t={},n=Object.keys(e).filter(r=>/\.(webp|bin|avif|png)$/.test(r)),s=0;return await Promise.all(n.map(async r=>{let o=e[r];if(r.endsWith(".bin")){let l=await fetch(o);t[r]=new Uint8Array(await new Response(l.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}else{let l=new Image;l.src=o,await l.decode(),t[r]=l}i(++s/n.length)})),wp(t)}var no=14+10/60,Tp=1/75,to=[[5.57,"\u7834\u6653"],[6.42,"\u671D\u971E"],[7.45,"\u6E05\u6668"],[12,"\u6B63\u5348"],[no,"\u6674\u663C"],[17.63,"\u843D\u65E5"],[18.37,"\u66AE\u8272"],[22.5,"\u661F\u591C"]],Gi=i=>(i%24+24)%24;function ua(i){let e=Math.round(Gi(i)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}var Rc=i=>["\u5B50","\u4E11","\u5BC5","\u536F","\u8FB0","\u5DF3","\u5348","\u672A","\u7533","\u9149","\u620C","\u4EA5"][Math.floor(Gi(i+1)/2)]+"\u65F6";function Ap(i){return(to.find(([e])=>e>Gi(i)+.049)||to[0])[0]}function Ai(i,e=new B){let t=(Gi(i)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Ep(){let i=new B,e=new B,t=new B,n=new B,s=new B,r=new B,o=new Je,l=new B,h=Object.fromEntries(Object.entries({sunward:i,moonward:e,keyLight:n,skyFill:s,surfaceLight:r,uSun:t,climate:o,meridian:l}).map(([d,m])=>[d,{value:m}])),c=new B,f=new B,u=NaN;function a(d){if(d===u)return;u=d,Ai(d,i);let m=i.y;e.copy(i).negate();let _=1-Y(-.129,-.053,m),p=_*Math.PI,g=i.x,x=i.z,S=Math.cos(p),y=Math.sin(p);t.set(S*g-y*x,0,y*g+S*x),t.y=Math.sqrt(m*m+.0159),t.normalize();let w=Y(-.23,.346,m),b=Y(.021,.457,m),v=Y(-.267,-.012,m)*(1-Y(.001,.39,m)),M=1-Y(-.31,-.054,m);o.set(m,w,v,M);let T=d*Math.PI/12;l.set(Math.sin(T),Math.cos(T),Y(-.044,.003,m));let C=Y(-.54,.54,-i.x);n.set(1.18,.473,.235).lerp(c.set(1.077,.833,.581),Y(-.043,.177,m)).lerp(f.set(1,1,1),b),n.addScaledVector(c.set(.159,.043,-.037),v*C),n.multiplyScalar(Y(-.109,.097,m)*(.91+.09*b)),n.addScaledVector(c.set(.095,.186,.341),M),n.multiplyScalar(.062+.938*Math.abs(2*_-1)),s.set(.095,.158,.282).lerp(c.set(.415,.41,.527),Y(-.255,-.045,m)),s.lerp(f.set(.863,.744,.736),Y(-.091,.13,m)).lerp(c.set(1,1,1),b),s.addScaledVector(c.set(.058,.033,-.023),v*C),s.addScaledVector(c.set(-.036,.032,.079),v*(1-C)),r.copy(s).multiplyScalar(.57).addScaledVector(n,.43)}return a(no),{uniforms:h,update:a,get hour(){return u}}}var Ei=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate;
#endif
`;var Cp=`
vec3 starHash(vec2 cell){
  vec3 p=fract(cell.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yzz)*p.zyx);
}
vec3 stars(vec2 uv,float frequency,float radius,float px){
  vec2 p=uv*frequency;
  vec2 cell=floor(p);
  vec3 rnd=starHash(cell);
  vec2 d=fract(p)-(.13+.74*rnd.xy);
  float s=length(d);
  float width=max(radius,px*frequency*.61);
  float brightness=pow(rnd.z,20.);
  float shine=exp(-s*s/(width*width))*.86;
  shine+=.143*exp(-s*21.)*step(.932,brightness);
  float tint=fract((rnd.x+rnd.z)*23.);
  vec3 light=mix(vec3(.44,.687,1.),vec3(1.,.81,.585),tint);
  return light*brightness*shine*clamp(1.58*radius/width,.39,1.);
}
vec3 starlight(vec3 rd,float h){
  vec3 d=rd;
  d.xz=mat2(meridian.y,meridian.x,-meridian.x,meridian.y)*d.xz;
  vec2 uv=d.xz/(.81+max(.0,h));
  float px=1.31/max(540.,uHeight);
  float coord=dot(d,vec3(.472,-.371,-.797));
  vec3 pos=d*vec3(.8,.437,.61);
  vec4 high=textureLod(uNoise,pos,0.);
  vec4 grain=textureLod(uNoise,pos*3.52+high.a*.14,0.);
  float dust=textureLod(uNoise,pos*11.5,0.).r;
  float path=coord+.22*(high.r-.49)+.133*(grain.r-.5);
  float arc=exp(-path*path*17.);
  float knots=pow(clamp(1.27*high.r+.56*grain.r+.33*dust-.56,.0,1.),2.);
  float core=exp(-path*path*175.)*smoothstep(.31,.84,grain.a);
  float altitude=smoothstep(644.,2050.,cameraPosition.y);
  vec3 milky=mix(vec3(.026,.147,.32),vec3(.216,.063,.293),smoothstep(.29,.708,high.a));
  vec3 lights=milky*arc*(.087+.909*knots)*(1.-.83*core);
  float stream=exp(-abs(path)*11.2);
  float dustLanes=smoothstep(.235,.725,grain.r*.46+high.g*.29+dust*.25);
  lights+=vec3(.331,.268,.341)*pow(max(.0,knots),2.7)*exp(-abs(path)*8.4);
  lights+=vec3(.048,.129,.117)*dustLanes*stream*smoothstep(-.09,.24,path);
  lights+=vec3(.135,.091,.164)*smoothstep(.17,.72,grain.b)*knots*exp(-abs(path+.064)*17.);
  lights*=.83+.72*altitude;
  lights+=stars(uv,32.,.035,px)*1.91;
  lights+=stars(uv+vec2(.432,2.975),80.,.067,px)*(.402+1.49*arc);
  lights+=stars(uv+vec2(1.13,.43),193.,.073,px)*(.081+.62*arc*knots);
  // Short high-altitude trails, anchored to the sky and visible in
  // the reflected eye. There is no screen-wide layer of dust at night.
  float phase=uTime/10.3;
  vec3 seed=starHash(vec2(floor(phase),.734));
  float t=fract(phase)*10.3;
  if(t<1.34){
    float a=(seed.x-.5)*3.63;
    vec3 centre=normalize(vec3(sin(a),.42+.51*seed.y,-cos(a)));
    vec3 side=vec3(cos(a),0.,sin(a));
    vec3 slope=normalize((-1.+2.*step(.5,seed.z))*.72*side+.694*cross(centre,side));
    vec3 trail=normalize(centre+slope*(t-.35)*.75);
    float behind=dot(rd-trail,slope);
    float line=abs(dot(rd,cross(trail,slope)));
    float life=smoothstep(.0,.163,t)*(1.-smoothstep(.51,1.32,t));
    float taper=exp(-abs(behind)*10.)*(1.-smoothstep(-.005,.001,behind))*smoothstep(-.39,-.128,behind);
    float lengthwise=dot(rd,trail);
    float beam=exp(-line*1071.)+.182*exp(-line*244.);
    lights+=vec3(.561,.836,1.28)*life*smoothstep(.85,.98,lengthwise)*
      (beam*taper+1.53*exp(-length(rd-trail)*372.));
  }
  return lights*smoothstep(.032,.244,h);
}
vec3 moon(vec3 rd){
  float angle=length(rd-moonward);
  vec3 c=vec3(.416,.61,1.)*(.085*exp(-angle*4.3)+.221*exp(-angle*18.)+.36*exp(-angle*38.));
  if(angle<.041){
    vec3 axis=normalize(cross(vec3(0.,1.,0.),moonward));
    vec2 p=vec2(dot(axis,rd),dot(cross(moonward,axis),rd))/.038;
    vec3 normal=vec3(p,sqrt(max(0.,1.-dot(p,p))));
    float lit=smoothstep(-.15,.437,dot(normal,vec3(-.48,.29,.74)));
    vec4 land=textureLod(uNoise,normal*.245,0.);
    vec4 fleck=textureLod(uNoise,normal*.994+land.r*.21,0.);
    float level=.91+.175*normal.z-.44*smoothstep(.52,.84,land.b*.73+fleck.r*.27)+.17*(fleck.a-.5);
    float fade=1.-smoothstep(.037,.0385,angle);
    c=mix(c,vec3(.856,.942,1.14)*level*(.238+.951*lit),fade);
  }
  return c*smoothstep(-.016,.051,moonward.y);
}
vec3 upperAir(vec3 rd){
  float h=max(.0,rd.y);
  float height=clamp((cameraPosition.y-31.)/3190.,.0,1.);
  float mu=max(.0,dot(rd,sunward));
  float sunset=climate.z;
  float dark=climate.w;
  float day=climate.y;
  float nearSun=pow(mu,3.27);
  float evening=smoothstep(-.54,.54,-sunward.x);
  // Rose light above a long amber horizon fades to indigo on the dark
  // side. A separate violet belt is visible opposite a low sun.
  vec3 bottom=mix(vec3(.121,.152,.407),vec3(.562,.792,1.035),day);
  bottom=mix(bottom,mix(vec3(.538,.326,.477),vec3(.719,.281,.199),evening),sunset);
  bottom=mix(bottom,vec3(.038,.089,.19),dark);
  vec3 crown=mix(vec3(.008,.018,.126),vec3(.014,.176,.556),day);
  crown=mix(crown,mix(vec3(.116,.223,.54),vec3(.209,.146,.379),evening),sunset*.89);
  crown=mix(crown,vec3(.001,.006,.032),dark);
  crown*=1.-height*vec3(.75,.622,.463);
  vec3 sky=mix(crown,bottom,exp(-h*(vec3(11.,6.1,3.45)+height*2.55)));
  float belt=exp(-abs(h-.128)*8.1);
  sky+=vec3(.143,.021,.076)*belt*sunset*(1.-nearSun);
  vec3 twilight=mix(vec3(.44,.193,.306),vec3(1.,.598,.307),smoothstep(-.12,.116,climate.x));
  twilight=mix(twilight*vec3(.83,1.02,1.16),twilight*vec3(1.32,.978,.634),evening);
  sky+=sunset*twilight*((.34+.86*nearSun)*exp(-h*3.95)+.25*nearSun);
  sky+=vec3(.048,.079,.099)*mu*mu*day*smoothstep(0.,.29,h);
  if(dark>.0001){
    sky+=starlight(rd,h)*dark*dark;
    sky+=moon(rd)*dark;
  }
  if (h>.002){
    // Rounded high cloudlets on a shallow curved shell. The weather map
    // breaks up groups of cells, and a separate low-frequency flow rotates
    // the folds locally. No axis of the noise is stretched into stripes.
    float depth=5870.-cameraPosition.y;
    float radius=30600.;
    float range=2.*depth/(sqrt(h*h+2.*depth/radius)+h);
    vec3 p=cameraPosition+rd*range;
    vec3 flow=(p+vec3(-5.3,.24,1.81)*uTime)*.000027;
    vec4 weather=textureLod(uNoise,flow+vec3(.13,.5,.21),0.);
    vec3 q=flow*2.67+.116*(weather.gba-.5);
    vec4 cell=textureLod(uNoise,q,0.);
    vec4 detail=textureLod(uNoise,q*2.91+.112*(cell.agr-.5),0.);
    float erosion=textureLod(uNoise,q*7.07+.07*detail.rgb,0.).a;
    float bank=.53*weather.r+.23*weather.b+.24*cell.r;
    float fold=.39*cell.g+.277*cell.r+.191*detail.g+.142*erosion;
    float cover=smoothstep(.397,.728,bank+.311*(fold-.473));
    float veil=smoothstep(.365,.733,fold)*cover*smoothstep(.024,.19,h);
    float edge=.43+.37*detail.r+.2*erosion;
    vec3 high=mix(vec3(.829,.922,1.093),vec3(1.29,.641,.421),sunset);
    high*=.78+.31*edge;
    high+=vec3(.137,.107,.081)*nearSun;
    high=mix(high,vec3(.045,.091,.169),dark);
    sky=mix(sky,high,veil*(.337+.176*height)*(1.-.82*dark));
  }
  vec3 gold=mix(vec3(1.,.899,.699),mix(vec3(1.,.651,.39),vec3(1.,.463,.165),evening),sunset);
  float size=.011+.006*sunset;
  float halo=1./(1.046-mu);
  float disc=1.-smoothstep(size*.931,size*1.09,length(rd-sunward));
  float intensity=.011*max(.0,halo-.984)+.281*pow(mu,28.)+.78*pow(mu,176.)+1.33*pow(mu,1535.);
  float shines=smoothstep(-.048,.021,climate.x);
  sky+=gold*intensity*shines+vec3(1.,.9,.78)*13.2*disc*shines;
  return sky;
}
`;var Rp=`
float towerField(vec3 p,bool detail){
  float y=(p.y-1530.)/1450.;
  if(y<0.||y>1.)return 0.;
  vec3 advected=p-vec3(2.13,0.,-.659)*uTime;
  vec2 pos=p.xz;
  float openSea=smoothstep(1630.,2870.,length(pos-vec2(1500.,-2550.)));
  float plains=smoothstep(-2850.,-860.,pos.y);
  float mass=1.-.144*plains;
  vec4 column=textureLod(uNoise,advected*vec3(.000093,.000146,.000101)+vec3(.017,.17,.51),0.);
  float c=column.r+.22*column.a+.085*column.b-.824;
  c+=.128*(openSea-1.)+mass-.978;
  float profile=.36*(1.-smoothstep(0.,.231,y))+.257*y*y;
  c-=profile;
  if(c<-.231)return 0.;
  vec4 cell=textureLod(uNoise,advected*.00049+column.r*.079,0.);
  c+=.346*(cell.g-.417)+.163*(cell.r-.5);
  if(detail){
    vec4 rim=textureLod(uNoise,advected*.00152+.17*cell.r+uTime*.0004,0.);
    c+=.114*(rim.g-.52)+.071*(rim.a-.5);
    if(uQuality>.5&&abs(c)<.177)c+=.048*(textureLod(uNoise,advected*.004731+rim.a*.117,0.).g-.57);
  }
  return smoothstep(.024,.159,c)*smoothstep(0.,.19,y)*(1.-smoothstep(.666,1.,y));
}
vec4 highCumulus(vec3 ro,vec3 rd,float farPoint,float xi){
  vec2 span=slab(ro.y,rd.y,1530.,2980.,min(17500.,farPoint));
  vec2 nearWake=wakeRange(ro,rd);
  if(nearWake.x<15.&&nearWake.y>1.&&ro.y>1531.&&ro.y<2979.)span.x=1.16;
  if(span.y<=span.x)return vec4(0.);
  float mu=cloudAngle(rd);
  float t=span.x,quality=uQuality<.5?2.17:uQuality<1.5?1.21:.854;
  vec4 sum=vec4(0.);
  // A distance-only step used to skip entire billows near the horizon.
  // Limit it to the scale of the smaller folds, with enough steps to
  // traverse the complete 17.5 km slab even in the highest quality mode.
  for(int i=0;i<344;i++){
    if(t>=span.y||sum.a>.99)break;
    bool local=t+24.>nearWake.x&&t<nearWake.y;
    float stepDist=min(66.,25.+t*.013)*quality;
    if(local)stepDist=min(stepDist,(.311+t*.077)*(.57+.51*quality));
    float stepSize=min(span.y-t,stepDist);
    float d=t+stepSize*mix(.5,xi,local?mix(.48,1.,smoothstep(0.,154.,t)):1.);
    vec3 p=ro+rd*d;
    vec4 wake=vec4(1.,0.,0.,0.);
    if(local)p=turnCloud(p,wake);
    float den=wake.x>.001?towerField(p,true)*wake.x:0.;
    den=max(den,wake.w);
    if(den>.001){
      float s=.35*den+.84*towerField(p+uSun*127.,false)+1.28*towerField(p+uSun*336.,false);
      vec3 lit=cloudColour(clamp((p.y-1540.)/1390.,.0,1.),mu,s,1.-exp(-d*.000077));
      lit=cloudRim(lit,wake,den);
      float amount=(1.-exp(-den*stepSize*(.0186+.103*wake.z)))*mix(smoothstep(.0,99.,d),smoothstep(1.14,4.61,d),smoothstep(.0,.51,wake.z))*(1.-smoothstep(10300.,17500.,d));
      sum+=vec4(lit,1.)*amount*(1.-sum.a);
    }
    t+=stepSize;
  }
  return sum;
}
`;function Pp(i){let{data:e,width:t}=i.image,n=new Float64Array(4);function s(l,h,c){l=l*t-.5,h=h*t-.5,c=c*t-.5;let f=Math.floor(l),u=Math.floor(h),a=Math.floor(c);l-=f,h-=u,c-=a,f=(f%t+t)%t,u=(u%t+t)%t,a=(a%t+t)%t;let d=f===t-1?4-4*t:4,m=u===t-1?(1-t)*4*t:4*t,_=a===t-1?(1-t)*4*t*t:4*t*t,p=4*(f+t*(u+t*a));for(let g=0;g<4;g++){let x=p+g,S=(e[x]*(1-l)+e[x+d]*l)*(1-h)+(e[x+m]*(1-l)+e[x+d+m]*l)*h,y=(e[x+_]*(1-l)+e[x+d+_]*l)*(1-h)+(e[x+m+_]*(1-l)+e[x+d+m+_]*l)*h;n[g]=(S*(1-c)+y*c)/255}return n}function r(l,h,c,f,u){let a=(h-674)/889;if(a<-.11||a>1)return 0;let d=l-1500,m=c+2550,_=l-1.65*f,p=c+.482*f,[g,x,S,y]=s((_-1060)*138e-6,h*206e-6,(p-500)*138e-6),w=c+1147*(S-.493)-436*Y(-70,1441,l),b=(1-Y(1480**2,3890**2,d*d+m*m))*(1-Y(-2940,-1009,w)),v=(1-Y(-4420,-2910,c))*(1-Y(.2,.71,a)),M=a+(y-.47)*.27+(.5-g)*.115;if(M<=0)return 0;let T=1-Y(840,2200,Math.hypot(l-380,c+420)),C=Y(-.03,.308,M+.191*S+.151*y-.182),R=b*(1-Y(.213,.68,a))*(.25+.75*C),P=T*.157+.361*(1-Y(0,.222,M))+.359*a*a+.152*Y(-3390,-1480,c)*(1-C)+.064*Y(-3130,-1420,c)*(1-Y(-710,406,c)),A=g+.131*(S-.5)+.331*b+.411*v+.316*R-P-.657-.043*Y(-1570,821,c),E=((l-112)/571)**2+((c-2617)/467)**2,I=(a-.49+.171*(y-.5))/.195;A=Math.max(A,.459+.411*(S-.5)+.255*(x-.54)-.536*E-.51*I*I);let D=-.707107*(l-2450+c+3250),F=.707107*(l-2450-c-3250),z=Y(32,234,D)*(1-Y(1310,2080,D))*(1-Y(109,564,Math.abs(F)+148*(S-.48))),U=.17+.21*(x-.48)+.11*(y-.47)+.0049*(1208-h);A+=(Math.max(U-.045,Math.min(U+.147,A))-A)*z*Y(824,1039,h);let O=((D+84)/242)**2+(F/320)**2;if(A=Math.min(A,.0062*(1066-h)+.584*O+.513*(x-.47)),A<-.27)return 0;let[V,$]=s(_*69e-5+y*.057,h*69e-5+y*.057,p*69e-5+y*.057);if(A+=.338*($-.486)+.182*(V-.5),A<.22){let[ie,Z]=s(_*.00236+.1+V*.11,h*.00236+f*72e-5+V*.11,p*.00236+.4+V*.11);if(A+=.124*(Z-.527)+.072*(ie-.5),u){let[,se,,re]=s(_*.00671+ie*.09,h*.00671+ie*.09+f*.001,p*.00671+ie*.09+.1);A+=.044*(se-.528)+.031*(re-.5)}}return Y(.008,.149,A)*Y(0,.13,M)*(1-Y(.83,1,a))}function o(l,h,c,f,u){let a=(h-1530)/1450;if(a<=0||a>=1)return 0;let d=l-2.13*f,m=c+.659*f,_=Y(1630,2870,Math.hypot(l-1500,c+2550)),[p,,g,x]=s(93e-6*d+.017,146e-6*h+.17,101e-6*m+.51),S=p+.22*x+.085*g-.824+.128*(_-1)+.022-.144*Y(-2850,-860,c);if(S-=.36*(1-Y(0,.231,a))+.257*a*a,S<-.231)return 0;let[y,w]=s(d*49e-5+p*.079,h*49e-5+p*.079,m*49e-5+p*.079);S+=.346*(w-.417)+.163*(y-.5);let b=.17*y+f*4e-4,[v,M,,T]=s(d*.00152+b,h*.00152+b,m*.00152+b);return S+=.114*(M-.52)+.071*(T-.5),u&&Math.abs(S)<.177&&(S+=.048*(s(d*.004731+v*.117,h*.004731+v*.117,m*.004731+v*.117)[1]-.57)),Y(.024,.159,S)*Y(0,.19,a)*(1-Y(.666,1,a))}return(l,h,c,f=0,u=1)=>Math.max(r(l,h,c,f,u),o(l,h,c,f,u))}var da=6.35,pa=22,wu=.052,Pc=()=>({p:new B,t:0,power:0,vapor:0});function fa(i,e,t,n,s){return i.p.copy(e),i.t=t,i.power=n,i.vapor=s,i}function n2(){let i=Array.from({length:Math.ceil(da/wu)+3},Pc),e=Pc(),t=Pc(),n=Pc(),s=new B,r=new B,o=Array.from({length:pa*4},()=>new Je),l=new B,h=new B,c={vortexData:{value:o},vortexTotal:{value:0},vortexMin:{value:l},vortexMax:{value:h}},f=0,u=0,a=0,d=b=>i[(f+b)%i.length],m=(b,v,M,T)=>{f=(f+i.length-1)%i.length,u=Math.min(u+1,i.length),fa(d(0),b,v,M,T)},_=b=>b<0?t:b===0?e:d(b-1);function p(b,v,M){if(Math.max(b.power,v.power)<.007||M-v.t>da+.23)return;let T=c.vortexTotal.value*4;s.subVectors(v.p,b.p);let C=s.lengthSq();C<5e-4||(o[T].set(b.p.x,b.p.y,b.p.z,M-b.t),o[T+1].set(s.x,s.y,s.z,b.t-v.t),o[T+2].set(1/C,b.power,v.power,Math.sqrt(C)),o[T+3].set(b.vapor,v.vapor,0,0),l.min(b.p).min(v.p),h.max(b.p).max(v.p),c.vortexTotal.value++)}let g=new Uint16Array(i.length+1),x=new Uint16Array(g.length),S=new Float64Array(g.length);function y(b,v,M){if(g[b]=v,S[b]=0,v<=b+1)return;let T=_(b),C=_(v);s.subVectors(C.p,T.p);let R=Math.max(1e-5,T.t-C.t),P=R/1.9,A=b+v>>1;for(let E=b+1;E<v;E++){let I=_(E),D=(T.t-I.t)/R;r.subVectors(I.p,T.p).addScaledVector(s,-D);let F=.27+(M-I.t)*.53,z=I.power-T.power-(C.power-T.power)*D,U=I.vapor-T.vapor-(C.vapor-T.vapor)*D,O=Math.max(I.power,T.power,C.power),V=Math.max(r.lengthSq()*Math.min(1,O*10)/(F*F),z*z*219,U*U*43*O);V>P&&(P=V,A=E)}x[b]=A,S[b]=P}function w(b,v,M,T,C,R,P=1){let A=b-n.t,E=M.length(),D=Y(445,600,v.y)*(1-Y(2970,3120,v.y))*Y(13,81,E)*(.62+.38*T)*(C?1.093:1)*Y(0,.16,P);if((R||A<0||A>.2)&&(u=0,f=0,a=b,fa(n,v,b,D,P),m(v,b,D,P)),A>0&&!R)for(;a+wu<=b;){a+=wu;let F=Ce((a-n.t)/A);r.lerpVectors(n.p,v,F),m(r,a,n.power+(D-n.power)*F,n.vapor+(P-n.vapor)*F)}for(fa(e,v,b,D,P),fa(n,v,b,D,P);u>0&&b-d(u-1).t>da+.17;)u--;if(c.vortexTotal.value=0,l.setScalar(1e8),h.setScalar(-1e8),!D&&!d(0).power){let F=!1;for(let z=1;z<u;z++)if(d(z).power>.007){F=!0;break}if(!F)return}if(D>.01){let F=19+D*(57+E*.202);fa(t,v,b+F/Math.max(52,E),.001,P),t.p.addScaledVector(M,F/E),p(t,e,b)}if(u){y(0,u,b);for(let F=1+c.vortexTotal.value;F<pa;F++){let z=1,U=-1;for(let $=0;$<u;$=g[$])S[$]>z&&(z=S[$],U=$);if(U<0)break;let O=x[U],V=g[U];y(U,O,b),y(O,V,b)}for(let F=0;F<u;F=g[F])p(_(F),_(g[F]),b)}l.addScalar(-92),h.addScalar(92)}return{advance:w,uniforms:c}}function Ip(i){let e=n2(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},n=new B,s=new B,r=-1,o=-1,l=0,h=!1,c=0,f=0,u=0;function a(d){let{p:m,v:_,clock:p}=d,g=p-r,x=d.transit!==o||g<0||g>.218||s.distanceToSquared(m)>(4+g*383)**2;if(!x&&g<=0)return;s.copy(m),o=d.transit,r=p,x?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,l=0,h=!1,f=0,c=m.y):t.age+=g;let{x:S,y,z:w}=m,b=y>540&&y<3050,v=(P,A,E)=>i(S+P,y+A,w+E,p),M=0,T=0;if(b){M=v(0,0,0)*.38+(v(6,3,-3)+v(-6,-3,3))*.21+(v(-2,7,-4)+v(2,-7,4))*.1;let P=.5*(v(-7,-32,4)+v(7,-32,-4)),A=.49*v(0,-58,0)+.27*(v(9,-52,-7)+v(-9,-51,7));T=Y(.01,.68,Math.max(M,v(0,16,0)*.73,P,v(0,-17,0),.61*A))}t.near+=(T-t.near)*(x?1:1-Math.exp(-g*(T>t.near?21:9.4))),e.advance(p,m,_,d.boost,d.paired||d.film!==null,x,t.near),t.density=M,t.inside+=(Y(.016,.69,M)-t.inside)*(x?1:1-Math.exp(-g*(M>t.inside?7.7:13.4)));let C=_.y>7&&m.y>=u-.001;if(u=y,t.wind=Math.max(t.inside,.61*t.near)*Y(10,150,d.speed),x)return;if(C&&M>.18?(l<.01&&(c=y),l+=g*(.17+.83*M)*Math.min(292,_.y),f=Math.max(f,_.y),l>23&&y-c>31&&(h=!0)):!C||!b?(l=f=0,h=!1):h||(l=Math.max(0,l-g*31)),h&&M<.28&&.25*v(0,13,0)+.26*v(2,29,1)+.24*v(-2,55,0)+.16*v(3,90,0)+.09*v(0,135,0)<.091&&M<.173){let A=Y(-.007,.118,Ai(d.hour,n).y);A>.005&&t.age>2.6&&d.film===null&&!d.photo&&(t.age=0,t.strength=A*(.39+.61*Y(8,131,f))*(.72+.28*Y(23,121,l)),t.crossings++),l=f=0,h=!1}let R=t.age;t.light=t.strength*Y(0,.079,R)*(1-Y(.096,1.52,R))*Math.exp(-1.17*Math.max(0,R-.112)),t.edge=t.strength*Y(0,.065,R)*(1-Y(.074,.453,R))}return{state:t,advance:a,uniforms:e.uniforms,sample:i}}var Lp=`
uniform vec4 vortexData[${4*pa}];
uniform int vortexTotal;
uniform vec3 vortexMin,vortexMax;
vec2 wakeRange(vec3 p,vec3 dir){
  if(vortexTotal==0)return vec2(1e7,-1e7);
  vec3 inv=1./(mix(vec3(-1.),vec3(1.),step(vec3(0.),dir))*max(vec3(.000001),abs(dir)));
  vec3 a=(vortexMin-p)*inv,b=(vortexMax-p)*inv;
  vec3 near=min(a,b),far=max(a,b);
  return vec2(max(near.x,max(near.y,near.z)),min(far.x,min(far.y,far.z)));
}
// A smaller pair of vortices forms in the freshly cleared air near the
// rider. Backtrace the curl to the time each parcel met the shoulder of
// the pressure wave. Both the outer tube and the fine wisps are volumes.
vec2 whitewater(vec2 crossSection,float age,float time,float speed,float side){
  float travel=clamp(age*speed,-5.,64.);
  float a=clamp((travel+2.5)/21.,0.,1.);
  float root=smoothstep(-2.68,2.4,travel)*(1.-smoothstep(16.,59.,travel));
  float az=side*2.17;
  float roll=3.61*a-2.91*time+az+.291*sin(time*6.1-az);
  float k=max(0.,travel+.64);
  float base=sqrt(k);
  vec4 fluff=textureLod(uNoise,vec3(travel*.026-time*.227,.026*time,.17*side),0.);
  float rhythm=.5+.47*sin(.57*travel+az-9.37*time+5.24*fluff.g);
  float rise=-.31+.39*base+.991*sin(1.24*base+roll)+2.99*(fluff.r-.465)+.16*rhythm;
  float radius=(.216+.318*base+1.17*a)*(.89+.974*rhythm);
  vec2 centre=vec2(.871+.335*k+.29*sin(roll+base)+.37*rhythm,rise);
  vec2 off=(crossSection-centre)/radius;
  float d=length(off);
  if(d>1.62)return vec2(0.);
  float spin=(1.59+1.07*base+1.21*sin(time*3.31+az)+.49*sin(time*5.1))*exp(-1.39*d*d);
  float c=cos(spin),s=sin(spin);
  vec2 p=mat2(c,s,-s,c)*off;
  vec3 q=vec3(p,travel*.142+az-time*3.7);
  vec4 u=textureLod(uNoise,q*.113,0.);
  vec4 j=textureLod(uNoise,q*.276+.079*u.rgb,0.);
  vec4 vapor=textureLod(uNoise,vec3(off,travel*.115)*.411+time*vec3(.187,-.23,-.623)+.053*j.bra,0.);
  float pulse=.5+.43*sin(7.28*p.y+4.73*p.x+1.68*u.g+.31*travel+az);
  float erosion=1.31*(u.g-.491)+.62*(j.g-.51)+.52*(u.a-.45)+.43*pulse;
  float weight=smoothstep(-.09,.63,.436-.93*d+erosion+1.98*(vapor.g-.47)+1.12*(vapor.r-.51));
  float t=weight*root*smoothstep(.39,1.37,crossSection.x);
  float key=clamp(.395+.43*off.y-.241*side*off.x+.75*(j.r-.49)+.48*(vapor.r-.5)+.32*(u.g-.4)-.187*weight+.294*pulse,.1,1.18);
  return vec2(t,key);
}
// xy = density multiplier, local light. z = turbulent rim. The return
// value is the original parcel of air sampled at its displaced position.
vec3 turnCloud(vec3 p,out vec4 wake){
  wake=vec4(1.,0.,0.,0.);
  float distance2=92.*92.,age=0.,power=0.,vapor=0.,speedIn=0.;
  vec3 radial=vec3(0.),axis=vec3(0.,0.,1.);
  for(int i=0;i<${pa};i++){
    if(i>=vortexTotal)break;
    vec4 a=vortexData[i*4],b=vortexData[i*4+1],c=vortexData[i*4+2];
    vec3 off=p-a.xyz;
    float u=clamp(dot(off,b.xyz)*c.x,0.,1.);
    vec3 delta=off-b.xyz*u;
    float d2=dot(delta,delta);
    if(d2<distance2){
      distance2=d2;
      radial=delta;
      axis=b.xyz/c.w;
      age=a.w+b.w*u;
      power=mix(c.y,c.z,u);
      vec2 m=vortexData[i*4+3].xy;
      vapor=mix(m.x,m.y,u);
      speedIn=clamp(c.w/max(.002,b.w),26.,362.);
    }
  }
  if(power<.012)return p;
  float t=max(0.,age);
  float heal=1.-smoothstep(1.22,${da},t);
  float jet=power*heal;
  float radius=(10.61+21.61*(1.-exp(-3.36*t))+7.1*(1.-exp(-1.02*t)))*jet;
  if(radius<.19)return p;
  float level=1.-smoothstep(.45,.981,abs(axis.y));
  radius*=mix(.653,1.,level);
  vec3 up=normalize(vec3(.00001,1.,0.)-axis*axis.y);
  float h=dot(radial,up)*level;
  vec3 crossway=radial-h*up;
  float d=length(crossway);
  if(d>2.39*radius+4.||h>4.75*radius+4.||h< -2.1*radius)return p;
  vec3 outward=crossway/max(.014,d);
  // In a steep climb the plane normal to the route becomes horizontal.
  // Turn the entrained air around the shaft instead of lifting a ball.
  up=mix(cross(axis,outward),up,level);
  float fraction=smoothstep(.0,.243,jet);
  float scaled=1./max(1.34,radius);
  vec2 st=vec2(d,h)*scaled;
  float front=clamp(-age*speedIn*.017,0.,1.);
  st*=vec2(1.-.22*front,1.-.34*front);
  vec3 wind=vec3(.44,.91,-.32);
  float detail=1.-smoothstep(10.,30.,radius);
  float speed=min(1.,jet+.089);
  vec3 bend=p-radial;
  vec3 scroll=p+vec3(-1.65,0.,.482)*uTime;
  // Expand small scallops into tumbling masses. The air is sampled
  // along a curve about each roll, away from the axis of the wake.
  vec4 terrain=textureLod(uNoise,scroll*.0137+wind*.019*t,0.);
  vec4 broad=textureLod(uNoise,scroll*.00437+.082*terrain.abr+wind*(uTime*.0026-t*.019),0.);
  vec4 mass=textureLod(uNoise,bend*.00531+outward*.149+vec3(.0,t*.041,.0),0.);
  // Every stretch of the bank separates at a slightly different
  // rate. The lee side also sheds small fingers into the trough.
  float spinUp=smoothstep(.012,.39,t);
  vec4 drift=textureLod(uNoise,bend*.00171+vec3(0.,.175,.538)+outward*.147+wind*(.0071*t),0.);
  float spread=clamp(1.+.683*(drift.r-.5)+.45*(mass.g-.434),.733,1.31);
  st.x*=mix(1.,spread,spinUp);
  st.y-=spinUp*(.84*(drift.g-.45)+.47*(mass.b-.5));
  float scallop=.57*(broad.g-.42)+.62*(broad.r-.49)+.26*(terrain.g-.43);
  float corrugation=scallop+.44*(mass.g-.447);
  vec2 eddy=st-vec2(1.37+corrugation,.557+.68*(mass.r-.45)+corrugation*.69);
  float r2=dot(eddy,eddy);
  float phase=(1.13+3.24*(1.-exp(-t*1.94))+1.71*t)*exp(-1.49*r2);
  float c=cos(phase),s=sin(phase);
  vec2 rolled=mat2(c,s,-s,c)*eddy;
  vec2 twist=rolled-eddy;
  vec3 coord=scroll+(twist.x*outward+twist.y*up)*radius;
  vec4 cells=textureLod(uNoise,coord*.01871+vec3(.43,.27,.52)-wind*.039*t+.027*terrain.ara,0.);
  vec4 fine=textureLod(uNoise,coord*.0419+.049*cells.ara-vec3(.0,t*.056,.0),0.);
  vec3 pos=coord*.0984+.056*fine.bgg-wind*.073*t;
  vec4 edgeNoise=textureLod(uNoise,pos,0.);
  float fractal=.77*(cells.g-.42)+.44*(cells.r-.51)+.36*(fine.g-.42)+.19*(edgeNoise.g-.42);
  float rim=.63*corrugation+fractal*(.77+.21*detail);
  float shape=length(vec2(st.x,st.y*mix(.646,.052,smoothstep(-.31,.53,st.y))));
  float ceiling=1.-smoothstep(2.86,4.16,st.y);
  float hollow=1.-smoothstep(1.12,1.616,shape+rim);
  float wall=exp(-1.816*r2);
  float eddyCore=exp(-3.11*r2);
  float halo=1.-smoothstep(1.47,2.29,length(st*vec2(.96,.77))+rim*.34);
  float channel=clamp(fraction*ceiling*hollow,0.,1.);
  float edge=smoothstep(.67,1.15,shape+rim);
  float fray=smoothstep(.07,.59,st.y+.27*fractal);
  float churn=sin(5.61*rolled.x+8.13*rolled.y+3.12*fractal+3.43*scallop+2.1*t);
  float volume=.37+.824*fractal-.699*r2+.143*churn+.38*scallop+.29*(edgeNoise.r-.45);
  float body=smoothstep(-.084,.284,volume);
  float lip=body*fraction*vapor*halo*speed*smoothstep(.479,1.11,shape+.69*fractal);
  wake.w=lip*(.111+1.28*smoothstep(.025,.693,volume));
  float turbulence=clamp(.63+fractal*1.3,.075,1.16);
  wake.x=(1.-channel)*mix(1.,mix(.23+.77*edge,turbulence,fray),halo*fraction);
  // Density differences along the key light carve out the small
  // billows and keep the far lip brighter than the wall facing away.
  vec4 facing=textureLod(uNoise,pos+uSun*.057,0.);
  vec4 soft=textureLod(uNoise,coord*.0419+.049*cells.ara-vec3(.0,t*.056,.0)+uSun*.061,0.);
  float ndl=.556*(edgeNoise.g-facing.g)+.716*(fine.g-soft.g);
  vec3 normal=normalize(outward*(rolled.x-.283)+up*(rolled.y+.53)+1.37*(cells.gba-.5));
  float key=.57+.51*dot(normal,uSun);
  float helix=smoothstep(-.08,.61,volume-.086*churn);
  float light=.101*churn+.393*key+.255*clamp(st.y,-1.,1.)+.275+.46*fractal+ndl*.71-.13*spinUp*(.45+.55*churn);
  float depth=1.-smoothstep(-1.41,.56,st.y);
  wake.y=fraction*clamp((light-.188*helix)*(1.-.41*depth),.0,1.28);
  wake.z=fraction*halo*mix(.34+.34*helix,1.-.091*spinUp,level);
  wake.w*=mix(.407,1.,level);
  if(age>-.136&&age<1.39&&jet>.077&&dot(radial,radial)<461.){
    float side=mix(.77*outward.x+.68*outward.z,dot(cross(axis,vec3(.0,1.,.0)),outward),level);
    vec2 plume=whitewater(vec2(d,h),age,uTime,speedIn,side);
    float weight=plume.x*pow(max(.0,jet*vapor),.69)*(1.-smoothstep(.57,1.24,age));
    wake.w=max(wake.w,weight*3.74);
    wake.y=mix(wake.y,plume.y,smoothstep(.021,.32,weight));
    wake.z=max(wake.z,smoothstep(.001,.23,weight));
  }
  float gather=halo*fraction;
  vec3 shift=outward*(.34*twist.x-.66*wall-.16*edge)+
      up*(.43*twist.y-((.61+.51*power+.42*fractal)*wall+.38*eddyCore)*level);
  return p+radius*gather*shift;
}
vec3 cloudRim(vec3 light,vec4 wake,float depth){
  if(wake.z<.001)return light;
  float lit=clamp(wake.y,.0,1.05);
  vec3 fill=vec3(.048,.117,.271)*skyFill;
  vec3 highlight=vec3(1.058,1.021,.948)*keyLight;
  vec3 colour=fill*(.64+.61*lit)+highlight*(.044+1.24*lit*lit);
  colour+=vec3(.063,.143,.235)*climate.w*lit;
  return mix(light,colour,wake.z*(.81+.137*min(1.,depth)));
}
`;function i2(){let t=231,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=new Uint8Array(884736*4);function r(a){let d=new Float32Array(884736),m=Float32Array.from({length:a*a*a},n),_=new Int32Array(96),p=new Int32Array(96),g=new Float32Array(96);for(let S=0;S<96;S++){let y=S*a/96;_[S]=Math.floor(y),p[S]=(_[S]+1)%a;let w=y-_[S];g[S]=w*w*(3-2*w)}let x=0;for(let S=0;S<96;S++)for(let y=0;y<96;y++){let w=(_[S]*a+_[y])*a,b=(_[S]*a+p[y])*a,v=(p[S]*a+_[y])*a,M=(p[S]*a+p[y])*a,T=g[S],C=g[y];for(let R=0;R<96;R++){let P=_[R],A=p[R],E=g[R];d[x++]=((m[w+P]*(1-E)+m[w+A]*E)*(1-C)+(m[b+P]*(1-E)+m[b+A]*E)*C)*(1-T)+((m[v+P]*(1-E)+m[v+A]*E)*(1-C)+(m[M+P]*(1-E)+m[M+A]*E)*C)*T}}return d}let o=r(6),l=r(12),h=r(24),c=r(48),f=new Float32Array(884736);for(let a=0;a<950;a++){let d=n()*96,m=n()*96,_=n()*96,p=6+n()*6,g=1/(p*p);for(let x=Math.ceil(_-p);x<=_+p;x++){let S=(x-_)**2;for(let y=Math.ceil(m-p);y<=m+p;y++){let w=S+(y-m)**2;if(w>p*p)continue;let b=((x+96)%96*96+(y+96)%96)*96;for(let v=Math.ceil(d-p);v<=d+p;v++){let M=1-(w+(v-d)**2)*g,T=b+(v+96)%96;M>f[T]&&(f[T]=M)}}}}for(let a=0;a<884736;a++)s[a*4]=255*(.58*o[a]+.25*l[a]+.12*h[a]+.05*c[a]),s[a*4+1]=255*(.64*f[a]+.22*h[a]+.14*c[a]),s[a*4+2]=255*o[a],s[a*4+3]=255*(.55*l[a]+.3*h[a]+.15*c[a]);let u=new Wr(s,96,96,96);return u.minFilter=u.magFilter=dt,u.wrapS=u.wrapT=u.wrapR=Ht,u.needsUpdate=!0,u}function s2(i){let t=new Float32Array(589824),n=new Uint8Array(768*768);if(i?.heights)for(let r=0;r<768;r++)for(let o=0;o<768;o++){let l=r*768+o,h=i.heights[r*3*(768*3)+o*3],c=o&&r?t[l-768-1]-12*.63/.52:0;t[l]=Math.max(h,c),n[l]=Math.max(0,Math.min(255,Math.round(t[l]/8)))}let s=new Ut(n,768,768,yn);return s.minFilter=s.magFilter=dt,s.needsUpdate=!0,s}function r2(){let t=new Uint8Array(1024),n=new Float32Array(1024),s=[];for(let l=-5;l<=5;l++)for(let h=-5;h<=5;h++)s.push([l,h,Math.exp(-(l*l+h*h)/3.5)]);let r=427;for(let l=0;l<1024;l++)n[l]=.007*((r=Math.imul(196314165,r)+907633515>>>0)/4294967296);for(let l=0;l<1024;l++){let h=0;for(let u=1;u<1024;u++)n[u]<n[h]&&(h=u);let c=h%32,f=h>>5;t[h]=l>>2,n[h]=1e3;for(let[u,a,d]of s)n[(f+a&31)*32+(c+u&31)]+=d}let o=new Ut(t,32,32,yn);return o.wrapS=o.wrapT=Ht,o.needsUpdate=!0,o}var Dp=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${Ei}
uniform float uHeight;
varying vec2 vUv;
varying vec3 vRay;
`,o2=`
${Dp}
${Cp}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,Np=`
${Dp}
uniform sampler2D uDepth;
uniform sampler2D uCeiling;
uniform vec2 uClip;
uniform float uQuality;

uniform sampler2D uJitter;
uniform float uShift;
float body(vec3 p, bool detail){
  float h=(p.y-674.)*(1./889.);
  if(h<-.11||h>1.)return 0.;
  vec3 q=(p-vec3(1060.,0.,500.))*vec3(.000138,.000206,.000138);
  vec4 n=textureLod(uNoise,q,0.);
  // Anchor weather to the landmarks while advecting the turbulence.
  vec2 region=p.xz+vec2(1.65,-.482)*uTime;
  vec2 loc=region-vec2(1500.,-2550.);
  float overcast=1.-smoothstep(1480.*1480.,3890.*3890.,dot(loc,loc));
  // Keep the southern edge of the great cloud bank scalloped. The main
  // valley looks into the blue gaps, with the deeper shelf to the north.
  float boundary=region.y+1147.*(n.b-.493)-436.*smoothstep(-70.,1441.,region.x);
  overcast*=1.-smoothstep(-2940.,-1009.,boundary);
  // A lower blanket of cloud extends to the high northern ridges.
  float stratus=(1.-smoothstep(-4420.,-2910.,region.y))*(1.-smoothstep(.2,.71,h));
  float h0 = h+(n.a-.47)*.27+(.5-n.r)*.115;
  float valley=1.-smoothstep(840.,2200.,length(region-vec2(380.,-420.)));
  float edgeSea=smoothstep(-3390.,-1480.,region.y);
  float profile = valley*.157+.361*(1.-smoothstep(0.,.222,h0)) + .359*h*h;
  float shelf=overcast*(1.-smoothstep(.213,.68,h));
  float dune=smoothstep(-.03,.308,h0+(.191*n.b+.151*n.a-.182));
  shelf*=mix(.25,1.,dune);
  profile+=.152*edgeSea*(1.-dune);
  profile+=.064*smoothstep(-3130.,-1420.,region.y)*(1.-smoothstep(-710.,406.,region.y));
  float f=n.r+.131*(n.b-.5)+.331*overcast+.411*stratus+.316*shelf-profile-.657-.043*smoothstep(-1570.,821.,region.y);
  // The updraft over the starting bend feeds a detached cottony bank.
  // It is high and compact enough to leave the river vista unobstructed.
  vec2 thermal=(region-vec2(112.,2617.))/vec2(571.,467.);
  float thermalY=(h-.49+.171*(n.a-.5))/.195;
  float cap=.459+.411*(n.b-.5)+.255*(n.g-.54)-.536*dot(thermal,thermal)-.51*thermalY*thermalY;
  f=max(f,cap);
  // The north-west ridge holds an orographic bank. A saddle on its
  // windward side leaves a vista before the first wall of cloud.
  vec2 passXZ=region-vec2(2450.,-3250.);
  float along=-.707107*(passXZ.x+passXZ.y),side=.707107*(passXZ.x-passXZ.y);
  float skirt=smoothstep(32.,234.,along)*(1.-smoothstep(1310.,2080.,along))
        *(1.-smoothstep(109.,564.,abs(side)+148.*(n.b-.48)));
  float bank=.17+.21*(n.g-.48)+.11*(n.a-.47)+.0049*(1208.-p.y);
  f=mix(f,clamp(f,bank-.045,bank+.147),skirt*smoothstep(824.,1039.,p.y));
  vec2 saddle=vec2((along+84.)/242.,side/320.);
  f=min(f,.0062*(1066.-p.y)+.584*dot(saddle,saddle)+.513*(n.g-.47));
  if(f<-.27) return 0.;
  vec4 cell = textureLod(uNoise,p*.00069+n.a*.057,0.);
  f += .338*(cell.g-.486)+.182*(cell.r-.5);
  if(detail && f<.22){
    vec4 edge = textureLod(uNoise,p*.00236+vec3(.1,uTime*.00072,.4)+cell.r*.11,0.);
    f+=.124*(edge.g-.527)+.072*(edge.r-.5);
    if (uQuality>.5) {
      vec4 turbulence=textureLod(uNoise,p*.00671+edge.r*.09+vec3(0.,uTime*.001,.1),0.);
      f+=.044*(turbulence.g-.528)+.031*(turbulence.a-.5);
    }
  }
  return smoothstep(.008,.149,f)*smoothstep(0.,.13,h0)*(1.-smoothstep(.83,1.,h));
}
`,a2=`
${Np}
uniform vec3 cloudOrigin;
uniform sampler2D groundHeight;
void main(){
  vec2 foot=cloudOrigin.xy+(vUv-.5)/cloudOrigin.z;
  vec3 p=vec3(foot.x,0.,foot.y);
  vec3 wind=vec3(-1.65,0.,.482)*uTime;
  float sum=0.;
  for(int i=0;i<14;i++){
    vec3 place=p+uSun*((666.+float(i)*63.)/uSun.y)+wind;
    sum+=body(place,false);
  }
  float shade=1.-exp(-.47*sum);
  // Project mountain horizons in the actual direction of daylight.
  // A spare channel carries the lowest unobstructed elevation. Receivers
  // above a ridge (trees, spray) therefore do not inherit its whole shadow.
  float ceiling=0.;
  float range=16.;
  for(int j=0;j<34;j++){
    float ground=textureLod(groundHeight,(foot+range*uSun.xz+4610.)/9216.,0.).r;
    ceiling=max(ceiling,ground-range*uSun.y);
    range=range*1.13+12.;
  }
  gl_FragColor=vec4(shade,ceiling/2670.,0.,1.);
}
`,l2=`
${Np}
${Lp}
float cloudAngle(vec3 dir){
  return max(.0,dot(dir,sunward)*(1.-2.*climate.w));
}
vec3 cloudColour(float top,float mu,float shadow,float farFog){
  float sun=exp(-shadow*1.894);
  float scatter=exp(-shadow*.637);
  float forward=pow(mu,7.)*.204+pow(mu,35.)*.822;
  float warm=climate.z;
  float evening=smoothstep(-.54,.54,-sunward.x);
  float elevation=smoothstep(-.139,.027,climate.x);
  vec3 diffuse=mix(vec3(.186,.278,.407),vec3(.327,.429,.575),top);
  diffuse*=.728+.27*scatter;
  vec3 direct=vec3(1.,.934,.809)*keyLight;
  vec3 ambient=diffuse*skyFill;
  vec3 grazing=mix(vec3(.948,.452,.411),vec3(1.33,.682,.402),elevation);
  // Single scattering lights the rim. Two softer lobes preserve light
  // inside a deep bank without flattening the folds of its upper surface.
  vec3 bounced=mix(vec3(.218,.256,.316),vec3(.235,.123,.223),warm);
  ambient+=bounced*skyFill*(.144+.291*scatter+.195*top);
  ambient+=warm*(.282+.663*mu)*vec3(.244,.101,.111)*(.73+.29*top);
  vec3 lit=ambient+direct*((.592+forward)*sun+.128*scatter);
  lit+=grazing*warm*(.142+.286*mu)*(sun+.113*scatter);
  lit*=mix(vec3(1.),mix(vec3(.943,1.013,1.119),vec3(1.141,.948,.778),evening),warm);
  lit+=vec3(.024,.063,.089)*climate.w*(.2+.73*mu)*sun;
  vec3 horizon=mix(vec3(.553,.71,.919),mix(vec3(.666,.385,.517),vec3(.978,.374,.231),evening),warm);
  horizon*=mix(vec3(.247,.217,.385),vec3(1.),smoothstep(-.182,.001,climate.x));
  horizon=mix(horizon,vec3(.053,.112,.217),climate.w);
  return mix(lit,horizon+keyLight*.097*mu,farFog*.861);
}
vec3 illuminate(vec3 p, float density,float mu,float farFog) {
  float top=clamp((p.y-682.)/842.,0.,1.);
  float shadow=.185*density + .76*body(p+uSun*38.,true)
                         + .83*body(p+uSun*91.,false)
                         + 1.18*body(p+uSun*226.,false);
  if(uQuality>1.5) shadow+=1.4*body(p+uSun*448.,false);
  vec3 col=cloudColour(top,mu,shadow,farFog);
  float bottom=(1.-smoothstep(.155,.54,top))*smoothstep(.66,2.,shadow);
  if(bottom>.0){
    vec4 dep=textureLod(uNoise,p*vec3(.00054,.00024,.00054),0.);
    col+=bottom*skyFill*(vec3(.069,.084,.091)+vec3(.138,.153,.163)*
        smoothstep(.184,.85,.57*dep.g+.43*dep.a));
  }
  return col;
}
vec2 slab(float y,float direction, float floorY, float ceiling, float limit){
  float inv = 1./(abs(direction)<.00001?.00001:direction);
  vec2 q=(vec2(floorY,ceiling)-y)*inv;
  return vec2(max(15.,min(q.x,q.y)),min(limit,max(q.x,q.y)));
}
${Rp}
vec4 cumulus(vec3 ro,vec3 rd, float farPoint,float xi) {
  vec2 span=slab(ro.y,rd.y,578.,1563.,min(13800.,farPoint));
  vec2 nearWake=wakeRange(ro,rd);
  bool within=nearWake.x<15.&&nearWake.y>1.&&ro.y>580.&&ro.y<1560.;
  if(within)span.x=1.16;
  if(span.y<=span.x) return vec4(0.);
  vec4 sum=vec4(0.);
  float mu=cloudAngle(rd);
  float grain=uQuality<.5?.83:(uQuality<1.5?.435:.293);
  float distanceAlong=span.x;
  float stepSize=0.;
  vec3 wind=vec3(-1.65,0.,.482)*uTime;
  for(int i=0;i<276;i++){
    if(distanceAlong>=span.y || sum.a>.992)break;
    bool local=distanceAlong+10.>nearWake.x&&distanceAlong<nearWake.y;
    float stepDist=min(134.,15.8+distanceAlong*.036)*grain;
    if(local)stepDist=min(stepDist,(.269+distanceAlong*.063)*(.64+grain));
    stepSize=min(span.y-distanceAlong,stepDist);
    float d=distanceAlong+stepSize*mix(.5,xi,local?mix(.77,1.,smoothstep(0.,70.,distanceAlong)):1.);
    vec3 p=ro+rd*d;
    vec4 wake=vec4(1.,0.,0.,0.);
    if(local)p=turnCloud(p,wake);
    p+=wind;
    float den=wake.x>.001?body(p,true)*wake.x:0.;
    den=max(den,wake.w);
    if(den>.002){
      float farFog=1.-exp(-d*.000088);
      vec3 color=cloudRim(illuminate(p,den,mu,farFog),wake,den);
      float coverage=1.-exp(-den*stepSize*(.042+.181*wake.z));
      coverage *= mix(smoothstep(0.,85.,d),smoothstep(1.14,4.61,d),smoothstep(.0,.51,wake.z))*(1.-smoothstep(8200.,13800.,d));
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
    vec3 color=mix(vec3(.208,.328,.445),vec3(.678,.785,.88),lit)*surfaceLight+vec3(.337,.28,.204)*forward*lit*keyLight;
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
  // Upper towers are sorted by height. Skip the extra march when
  // lower cumulus, terrain or a mountain already blocks the whole ray.
  if(cameraPosition.y>1510.||cloud.a<.985){
    vec4 tower=highCumulus(cameraPosition,rd,farPoint,xi);
    cloud=rd.y<.0?tower+cloud*(1.-tower.a):cloud+tower*(1.-cloud.a);
  }
  vec4 mist=mountainMist(cameraPosition,rd,farPoint,xi);
  gl_FragColor=rd.y>0.?mist+cloud*(1.-mist.a):cloud+mist*(1.-cloud.a);
}
`,c2=`
uniform sampler2D uLayer;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 d=uTexel*.503;
  vec4 c=texture2D(uLayer,vUv)*.176;
  c+=.086*(texture2D(uLayer,vUv+vec2(0.,d.y))+texture2D(uLayer,vUv-vec2(0.,d.y))+texture2D(uLayer,vUv+vec2(d.x,0.))+texture2D(uLayer,vUv-vec2(d.x,0.)));
  c+=.12*(texture2D(uLayer,vUv+d)+texture2D(uLayer,vUv-d)
           +texture2D(uLayer,vUv+vec2(d.x,-d.y))+texture2D(uLayer,vUv+vec2(-d.x,d.y)));
  gl_FragColor=c;
}
`;function Ic(i,e,t=1,n=!1){let s=new bt;s.setAttribute("position",new nt([-1,-1,0,3,-1,0,-1,3,0],3));let r=new et({uniforms:i,depthWrite:!1,depthTest:!0,transparent:n,premultipliedAlpha:n,vertexShader:`
      varying vec2 vUv;
      varying vec3 vRay;
      void main(){
        vUv=position.xy*.5+.5;
        vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],(position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.) *mat3(viewMatrix);
        gl_Position=vec4(position.xy,${t===1?"1.":"-projectionMatrix[2][2]+projectionMatrix[3][2]/15."},1.);
      }
    `,fragmentShader:e}),o=new Qe(s,r);return o.frustumCulled=!1,o.renderOrder=9998,o}function Fp(i,e){let t=Array.from({length:2},()=>new Et(2,2,{depthBuffer:!1,type:On}));for(let p of t)p.texture.name="Cloud radiance and coverage";let n=Ep(),s={...n.uniforms,uHeight:{value:1080},uJitter:{value:r2()},uShift:{value:0},uCeiling:{value:s2(e)},uNoise:{value:i2()},uTime:{value:0},uQuality:{value:1},uClip:{value:new $e},uDepth:{value:null},uTexel:{value:new $e},uLayer:{value:t[0].texture}},r=new Et(512,512,{depthBuffer:!1}),o=Ip(Pp(s.uNoise.value));e&&(e.cloudMotion=o),Object.assign(s,o.uniforms);let l=new B,h=i.userData.weather={...n.uniforms,billows:s.uNoise,cloudShade:{value:r.texture},cloudOrigin:{value:l}},c=Ic({...s,...h,groundHeight:{value:null}},a2);c.material.depthTest=!1;let f=new B(1e6,1e6,0),u=new B,a=-1e6;i.userData.cloudShadows=(p,g,x,S)=>{if(!x){l.z=0,a=-1e6;return}let{x:y,z:w}=g.position;(Math.hypot(y-f.x,w-f.y)>1760||Math.abs(S-a)>4.6||u.distanceToSquared(s.uSun.value)>72e-6)&&(u.copy(s.uSun.value),c.material.uniforms.groundHeight.value=i.userData.relief,f.set(24*Math.round(y/24),24*Math.round(w/24),1/12288),l.copy(f),p.autoClear=!0,p.setRenderTarget(r),p.render(c,g),a=S),l.set(f.x+1.65*(S-a),f.y-.482*(S-a),f.z)};let d=Ic(s,o2);i.add(d);let m=Ic(s,l2),_=Ic(s,c2,15,!0);return m.material.depthTest=!1,{light:n,flow:o,coverage:t[0].texture,setHour(p=no,g=1080){n.update(p),s.uHeight.value=g},jitter(p){s.uShift.value=p*.61803398875%1},update(p,g,x,S=1){s.uTime.value=p,s.uQuality.value=S},composite(p,g,x,S=!1){let y=t[+S];if(s.uLayer.value=y.texture,!x.depthTexture)return;let w=Math.min(2,Math.max(0,Math.round(s.uQuality.value))),b=Math.min([.39,.652,.793][w],Math.sqrt([218e3,107e4,189e4][w]/(x.width*x.height))),v=Math.max(1,Math.ceil(x.width*b)),M=Math.max(1,Math.ceil(x.height*b));y.texture.type!==x.texture.type&&(y.dispose(),y.texture.type=x.texture.type),y.setSize(v,M),s.uDepth.value=x.depthTexture,s.uClip.value.set(g.near,g.far),s.uTexel.value.set(1/v,1/M);let T=p.getRenderTarget(),C=p.autoClear;p.autoClear=!1,p.setRenderTarget(y),p.render(m,g),p.setRenderTarget(x),p.render(_,g),p.setRenderTarget(T),p.autoClear=C}}}var{cos:Bs,sin:Ci,PI:h2,sqrt:Up,min:Su,max:zp}=Math,Hi=(i,e,t)=>i+(e-i)*t,Ri=()=>new B,Vs=()=>new cn,io=.445,ma=.441,u2=.077,kp=io+ma-.002;function Op(i,e,t,n,s,r,o){let l=new rt,h=new di,c=Vs(),f=Vs(),u=Vs(),a=Vs(),d=Vs(),m=Vs(),_=Vs(),p=Ri(),g=Ri(),x=Ri(),S=Ri(),y=Ri(),w=Ri(),b=Ri(),v=Ri(),M=[0,1].map(()=>({hip:Ri(),ankle:Ri(),boot:Vs(),offset:Ri()})),T=.948;function C(P,A,E,I){let D=A.x-E.x,F=A.z-E.z,z=D*Bs(I)+F*Ci(I),U=-D*Ci(I)+F*Bs(I);d.setFromEuler(h.set(A.pitch,I-A.yaw,A.roll,"YXZ")),m.setFromAxisAngle(g.set(1,0,0),A.rollOff),P.boot.copy(d).multiply(m);let O=A.rollOff>0?.064:-.171;P.ankle.set(z,A.y-E.y,U).add(v.set(0,0,O).applyQuaternion(d)).add(v.set(0,u2,-O).applyQuaternion(P.boot))}function R(P,A,E,I){y.subVectors(P.ankle,P.hip);let D=Ce(y.length(),.174,io+ma-1e-4);y.normalize(),w.set(.097*A.sign,0,-1),w.addScaledVector(y,-w.dot(y)).normalize();let F=(io**2-ma**2+D*D)/(2*D),z=Up(zp(1e-5,io**2-F*F));b.copy(y).multiplyScalar(F).addScaledVector(w,z),o.value[I].copy(b).add(P.hip).sub(p).applyQuaternion(_).y+=1,o.value[I+2].copy(P.ankle).sub(p).applyQuaternion(_).y+=1,x.copy(b).normalize().negate(),g.crossVectors(y,b).normalize(),S.crossVectors(g,x),l.makeBasis(g,x,S),u.setFromRotationMatrix(l);let U=-Math.acos(Ce((D*D-io**2-ma**2)/(2*io*ma),-1,1));A.thigh.position.lerp(P.offset,E),A.thigh.quaternion.slerp(f.copy(c).invert().multiply(u),E),A.knee.rotation.x=Hi(A.knee.rotation.x,U,E),a.setFromAxisAngle(g.set(1,0,0),U),A.foot.quaternion.slerp(f.copy(u).multiply(a).invert().multiply(P.boot),E)}return(P,A,E)=>{let I=P?.weight||0;if(r.value.x=I,!I){T=.948;return}let D=P.walk,F=P.run*D,z=h2*P.beat,U=Bs(z),O=Ci(z),V=-i.rotation.y,$=-.028*D*Ci(z-.18)+.008*(1-D)*Ci(A*1.26),ie=-.014-.018*D-.109*F-.79*P.bow,Z=(.108*D+.033*F)*Bs(z-.23)-.082*P.turn,se=(.038*D-.013*F)*Ci(z-.28)-.067*P.turn;c.setFromEuler(h.set(ie,Z,se,"YXZ"));let re=.917-.029*Bs(z*2-.24),fe=.879+.044*Bs(z*2+.32),he=Hi(.947+.0038*Ci(A*1.81),Hi(re,fe,P.run),D)-P.bow,ge=1.1;for(let J=0;J<2;J++){let j=M[J],ye=s[J].sign;C(j,P.feet[J],P,V),j.offset.set(.081*ye,.977+.012*ye*D*O,ye*.055*D*U),j.hip.copy(j.offset),j.hip.y-=1,j.hip.applyQuaternion(c),j.hip.x+=$,j.hip.y+=.023;let pe=j.ankle.x-j.hip.x,ve=j.ankle.z-j.hip.z;ge=Su(ge,j.ankle.y-j.hip.y+Up(zp(.29,kp*kp-pe*pe-ve*ve)))}he=Su(he,ge),E>0&&(T+=Ce(he-T,-2.5*E,1.45*E)*(1-Math.exp(-E*59))),T=Ce(Su(T,ge+.002),.661,.975),e.position.x=$*I,e.position.y=Hi(e.position.y,T+.023,I),e.position.z*=1-I,e.quaternion.slerp(c,I),t.rotation.x=Hi(t.rotation.x,-.046-ie*.86+.009*D*Bs(z*2+.32)+.015*Ci(A*1.43),I),t.rotation.y=Hi(t.rotation.y,-Z*.81-.159*P.turn+.058*Ci(A*.71)*(1-D),I),t.rotation.z=Hi(t.rotation.z,-se*.81,I),r.value.set(I,D,F,z),_.copy(c).invert(),p.set($,T+.023,0);for(let J=0;J<2;J++){let j=n[J],ye=s[J].sign,pe=ye*Bs(z-.18);j.rotation.x=Hi(j.rotation.x,-.207-.193*F+(.341*D+.253*F)*pe+.032*Ci(2.01*A+ye)*(1-D),I),j.rotation.y=Hi(j.rotation.y,ye*(.061+.087*D+.173*F),I),j.rotation.z=Hi(j.rotation.z,ye*(.185+.021*pe*D+.077*F+.021*Ci(1.61*A+ye)),I),M[J].hip.y+=T,R(M[J],s[J],I,J)}}}var Lc=`
uniform vec4 solePoints[4];
float bootShade(vec3 pos){
  if(solePoints[0].w<=.001)return 1.;
  float occlusion=0.;
  for(int i=0;i<4;i++){
    vec3 diff=pos-solePoints[i].xyz;
    float near=dot(diff.xz,diff.xz)+diff.y*diff.y*2.;
    occlusion+=solePoints[i].w*(1.-smoothstep(.0,.119,near))*(.22+.4*exp(-near*78.));
  }
  return 1.-min(.73,occlusion);
}
`,In=`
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
`,Gs=i=>(i.layers.enable(3),i);function so(i){if(i.userData.sunDepth)return i.userData.sunDepth;let e=new B(-.52,.66,-.52).normalize(),t=new fs(-1,1,1,-1,.1,1200);t.position.copy(e).multiplyScalar(520),t.lookAt(0,0,0),t.layers.set(3);let n=new vn(2,2,kn);n.compareFunction=ar,n.minFilter=n.magFilter=dt;let s=new Et(2,2,{depthTexture:n,depthBuffer:!0}),r=new B,o=new rt,l=new Je(0,0,0,0),h={uSolar:{value:o},uShadowRegion:{value:l},uShade:{value:null},uCaster:{value:0}},c=-9;function f(u,a,d,m){if(d===0){l.w=0,c=-9;return}let _=d===1?148:224,p=d===1?2560:3584,g=2*_/p,x=a.position,S=i.userData.weather.uSun.value,y=S.distanceToSquared(e)>3e-6;e.copy(S),!(!y&&m-c<1/40&&m>=c&&r.distanceToSquared(x)<.54&&s.width===p)&&(c=m,s.setSize(p,p),r.copy(x).divideScalar(g).round().multiplyScalar(g),t.position.copy(r).addScaledVector(e,520),t.lookAt(r),t.left=t.bottom=-_,t.top=t.right=_,t.updateProjectionMatrix(),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),l.set(r.x,r.y,r.z,1/_),h.uCaster.value=1,h.uShade.value=null,u.autoClear=!0,u.setRenderTarget(s),u.render(i,t),h.uCaster.value=0,h.uShade.value=n)}return i.userData.sunDepth={uniforms:h,draw:f}}function Bp(i){let e=new B(-.52,.63,-.52).normalize(),t=new fs(-1.42,1.42,1.42,-1.42,.1,6.1),n=new vn(2,2,kn);n.compareFunction=ar,n.minFilter=n.magFilter=dt;let s=new Et(2,2,{depthTexture:n,depthBuffer:!0}),r=new B,o=new rt,l={figLight:{value:e},figNight:{value:0},figMap:{value:null},figVP:{value:o},figShadow:{value:0}},h=-10,c=0;return i.userData.prepareShadow=(f,u,a,d,m)=>{let _=e.distanceToSquared(m.uSun.value)>1e-6;e.copy(m.uSun.value),l.figNight.value=1-m.climate.value.y;let p=u.position.distanceTo(i.position);if(l.figShadow.value=a&&i.visible?1-Rn.smoothstep(p,6.3,13):0,!l.figShadow.value)return;let g=p<3.9&&a>0?1536:a===2?1024:640;if(!_&&d===h&&c===g&&r.distanceToSquared(i.position)<1e-5)return;s.setSize(g,g),c=g,h=d,r.copy(i.position),t.position.copy(r).addScaledVector(e,3.1),t.position.y+=1,t.lookAt(r.x,r.y+1,r.z),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let x=l.figShadow.value;l.figMap.value=null,l.figShadow.value=0,f.autoClear=!0,f.setRenderTarget(s),f.render(i,t),l.figMap.value=n,l.figShadow.value=x},l}function Vp(i){let e=new fs(-1,1,1,-1,.1,95),t=new B(-.52,.66,-.52).normalize(),n=new B;e.position.copy(t),e.lookAt(0,0,0),e.layers.set(5);let s=new vn(2,2,kn);s.compareFunction=ar,s.minFilter=s.magFilter=dt;let r=new Et(2,2,{depthTexture:s}),o=new rt,l=new Je,h={herbMap:{value:null},herbVP:{value:o},herbArea:{value:l}},c=-10;return i.userData.grassShadow=(f,u,a,d)=>{if(!a||!i.userData.inGrass){l.w=0,c=-10;return}let m=a===1?12:16,_=a===1?1280:2048,p=i.userData.weather.uSun.value,g=p.distanceToSquared(t)>3e-6;if(t.copy(p),!g&&d>=c&&d-c<1/48&&r.width===_&&n.distanceToSquared(u.position)<.13)return;c=d;let x=2*m/_;r.setSize(_,_),n.copy(u.position).divideScalar(x).round().multiplyScalar(x),l.set(n.x,n.y,n.z,1/m),e.position.copy(n).addScaledVector(t,48),e.lookAt(n),e.left=e.bottom=-m,e.right=e.top=m,e.updateProjectionMatrix(),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f.autoClear=!0,f.setRenderTarget(r),f.render(i,e),h.herbMap.value=s},h}var Gp=`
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
`;var{sin:at,cos:pi,pow:Wi,PI:Bt,abs:cr,max:qi,min:Fc,sqrt:f2,exp:Au}=Math,Nc=Bt*2,oi=(i,e,t)=>i+t*(e-i),Uc=i=>qi(0,Fc(i,1)),tn=(i,e,t)=>{let n=Uc((t-i)/(e-i));return n*n*(3-2*n)},ro=i=>Au(-i*i),wt=(i,e)=>Au(-i*i-e*e),Dc=(...i)=>new B(...i),mi=i=>new qe(i),va=(i,e,t)=>[i*.001,e*.001,t*.001],ga=[-1,1],Hp=[[-1,.12,-69,-68.9,0],[0,7,-75,-58,0],[4,18.3,-82,-42,0],[9,26.5,-86.1,-29,1],[17,34.3,-88.1,-16,3],[24,40.3,-86.2,2,5],[34,47.3,-87.24,21,9],[45,53.4,-89.6,45,12],[55,58.5,-88.3,63,13],[69,63.6,-87,80,9],[80,68,-87.6,94,5],[92,71.6,-87.5,102,2],[105,72,-87.3,106,0],[117,71.1,-88.8,108,0],[130,71.5,-89,108,0],[151,72.2,-86.7,104,0],[170,69,-82.5,97,0],[190,60,-70,85,0],[205,51,-56,66,0],[219,32,-32,43,0],[226,.12,8.9,9,0]];function Wp(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=i[qi(0,t-2)],o=i[Fc(i.length-1,t+1)],l=s[0]-n[0],h=Uc((e-n[0])/l),c=1-h,f=[];for(let u=1;u<n.length;u++)f.push(c*c*h*l*(s[u]-r[u])/(s[0]-r[0])+h*h*c*l*(n[u]-o[u])/(o[0]-n[0])+c*c*(1+2*h)*n[u]+h*h*(1+2*c)*s[u]);return f}function qp(i,e,t,n,s){let r=(s-n)*.5,o=cr(i),l=Fc(.9999999,o/t),h=1-f2(1-l*l),c=.38*tn(10,39,e)*(1-.41*tn(113,178,e)),f=n+r*h*(1-c*(1-h)),u=(o-31)/20,a=e-105-.14*(o-31);f+=5.88*wt(u,a/12.18)+1.41*wt((o-19)/7.7,(e-111)/12),f-=3.34*wt((o-29)/24,(e-122-.155*(o-24))/8.96),f-=4.36*wt((o-40)/24,(e-86-.143*(o-41))/16.1),f+=1.76*wt((o-43)/12,(e-57)/15),f-=1.29*wt((o-29)/14,(e-95-.11*(o-32))/4.7);let d=tn(59,73.84,e)*(1-tn(91,139,e)),m=15.6-7.16*tn(67,109,e);return f-=m*d*ro(i/(10.65+2.82*tn(79,116,e))),f-=5.38*wt(i/8.48,(e-71.8)/6.32)+2.89*wt(i/12.8,(e-78)/17),f-=5.37*wt(i/4.86,(e-65.2)/4.95),f-=7.27*wt((o-11.33)/5.08,(e-68.9)/5.69),f+=2.8*wt((o-8.67)/3.97,(e-65.1-.29*(o-9))/1.94),f+=1.76*wt((o-16.7)/2.47,(e-69)/5.3),f+=.97*wt((o-11.64+.67*(e-72))/2.41,(e-73)/4.65),f+=1.35*wt(i/3.19,(e-56.8)/6.92),f-=3.49*wt(i/20,(e-48.7)/11.8),f+=1.5*wt((o-23.2)/4.14,(e-42.7)/4.11)+1.16*wt(i/14,(e-31)/3.95),f-=1.49*wt(i/18,(e-18)/9.8),f}function oo(i,e,t=0){return va(i,e,qp(i,e,...Wp(Hp,e))-t)}var d2=mi(16044477),p2=mi(15046547),m2=mi(7875886),Tu=mi(12353646);function Xp(i,e){let t=cr(i),n=e-105-.135*(t-31),s=wt((t-31)/20.4,n/11.9),r=wt((t-16)/10,(e-110)/14),o=wt((t-10)/4.7,(e-86)/17),l=1-tn(0,32,e),h=d2.clone();h.lerp(Tu,.31*tn(39,76,t)+.16*wt((t-45)/12,(e-55)/13)+.09*l),h.lerp(p2,.214*wt((t-40)/23,(e-83)/15)+.43*wt(i/18,(e-70)/9)+.29*wt(i/20,(e-43)/10)),h.lerp(m2,Uc(.31*r+.25*o+.72*s+.29*wt((t-32)/19,(n-7.5)/6.2)+.37*wt((t-22)/4.2,(e-44)/3.7)+.284*wt(i/16,(e-63.3)/3.55)+.32*wt(i/13,(e-33)/4.3)+.125*wt((t-16.67+.13*(e-69))/2.4,(e-69)/6.9)+.133*wt(i/4.13,(e-57)/6.6))),h.lerp(mi(5516075),.65*wt((t-8.4)/4.1,(e-64.74-.26*(t-9))/1.64));let c=119+43*tn(3,27,-i)-.105*qi(0,i-29)-.22*qi(0,-i-31)+4*at(i*.14);return h.multiplyScalar(1-.507*tn(c-21,c+22,e)-.25*tn(41,74,t)-.17*l),h}function g2({surface:i}){i(204,159,(e,t)=>{let n=Nc*e,s=pi(n),r=oi(-1,226,t),[o,l,h,c]=Wp(Hp,r),f=o*at(n),u=s>=0?qp(f,r,o,l,h):oi(l,h,.5-.5*s),a=r+c*(1-s)*.81+3.83*(1-tn(1,35,r)),d=s>-.1?Xp(f,r).lerp(Tu,1-tn(-.1,.23,s)):Tu;return[...va(f,a,u),d,0,f,r]},!0,0,.125,5)}function v2({surface:i,eyelids:e,line:t},n){let s=l=>{let h=Uc(l),c=14.8+36.1*l,f=Wi(qi(0,at(h*Bt)),.75),u=102.97+4.42*l+.17*at(l*Bt),a=u+4.72*f*(1.021-.098*h)+.562*at(2*Bt*h),d=u-4.46*f*(.906+.197*h)-.14*at(2*Bt*h);return[c,a,d,f]},r=(l,h,c=0,f=0)=>{let[u,a,d,m]=s(l),_=oi(d,a,h)+f;return[...oo(u*n,_,c+.86+m*(3.53+1.48*at(Bt*h)))]};e(!0),i(38,12,(l,h)=>{let c=r(l,h);return[...c,16777215,0,(cr(c[0])*1e3-31.58)/7.63,(c[1]*1e3-105.32)/7.59]},!1,0,.006,6);for(let l of[0,1])i(40,6,(h,c)=>{let[,f,u,a]=s(h),d=l?1:-1,m=r(h,l,.19,d*(l?-.32:.03)),_=oo(n*(14.8+36.1*h),(l?f:u)+d*(l?5.3:3.65)*a,.07),p=m.map((x,S)=>oi(x,_[S],c));p[2]-=.00127*a*at(c*Bt);let g=l?mi(4134685).lerp(mi(9854289),c):mi(8732224).lerp(mi(15643802),c);return[...p,g]},!1,0,.06,7),i(46,4,(h,c)=>{let f=h*(l?1.068:1),u=Wi(qi(0,at(h*Bt)),.54),a=l?oi(-.92,1.46,c):oi(-.58,.13,c);return[...r(f,l,.51,a*u*(.78+.62*h)),l?1313808:4858662]},!1,0,.01,7);e(!1),t(Array.from({length:11},(l,h)=>{let c=5.4+h*.68,f=63.68+.21*h+.16*at(h*.57);return oo(c*n,f,.27)}),l=>61e-5*at(l*Bt),7027249,11,5,.01),t(Array.from({length:17},(l,h)=>r(.066+.784*h/16,0,.562,-.31)),l=>245e-6*Wi(at(l*Bt),.52),15183259,23,5,.81);for(let l=0;l<7;l++){let h=.712+.038*l,c=r(h,1,.637,.27),f=.001+.00135*l/7;t([c,[c[0]+n*.0012,c[1]+58e-5,c[2]-.00167],[c[0]+n*f*1.87,c[1]+.00136+l%3*34e-5,c[2]-.0021]],u=>27e-5*(1-u*u),2758166,5,3,.04)}let o=Array.from({length:18},(l,h)=>{let c=.07+.9*h/17,[f,u,,a]=s(c);return oo(n*f,u+4.25*a,.54+a*1.55)});t(o,l=>52e-5*at(Bt*l),7881784,20,5,.04),i(42,9,(l,h)=>{let c=10.75+49.6*l,f=at(Bt*l),u=115.18+11.37*l+1.49*f-2.82*tn(.695,1,l),a=(3.13+4.66*Wi(qi(1e-5,f),.53))*(1-.58*l)*(1-tn(.615,1,l)),d=u+(h-.5)*a;return[...oo(n*c,d,.95+.64*f),2627864,0,l,h]},!1,0,.014,8)}function x2({surface:i,line:e}){let t=(n,s)=>{let r=49.7*(n-.5),o=cr(r),l=43.24+2.12*Wi(o/25.8,2.03)+.37*ro((o-8.52)/4.69)-.224*ro(o/3.91)+.31*ro((r-20)/5),h=Wi(qi(0,at(n*Bt)),.86),c=s>0?5.68+1.16*ro((o-6.4)/3.62):7.52,f=(s>0?.93:1.38)*at(cr(s)*Bt)+1.53*(1-s*s);return oo(r,l+c*s*h,.23+h*f)};i(58,20,(n,s)=>{let r=2*s-1,o=cr(r),l=cr(n-.5),h=mi(r>=0?10377045:13401456);return h.lerp(mi(5905190),.49*ro(r/.28)+.21*tn(.24,.5,l)),h.lerp(Xp(l*49.1,42+r*6),.98*tn(.33,1,o)),[...t(n,r),h,0,n,s]},!1,0,.146,10),e(Array.from({length:25},(n,s)=>t(s/24,0)),n=>55e-5*Wi(at(Bt*n),.51),4529440,34,6,.03)}function y2({surface:i,oval:e,line:t},n){let s=[[62,108,-8],[72,116,-10],[80,112,-6],[81,99,-5],[77,83,-10],[74,74,-10],[69,72,-11]],r=o=>o.map(([l,h,c])=>va(l*n,h,c));e(n*.071,.095,-.001,.0108,.0238,.0123,15183759,24,14,.09),e(n*.072,.094,-.011,.0062,.0152,.003,11693145,16,10,.07),t(r(s),o=>.0037*(1-.58*o),15841433,24,9,.1),t(r([[70,104,-14],[75,107,-14],[76,99,-15],[71,93,-14],[70,84,-11]]),o=>.0023*at(o*Bt),15642250,18,7,.11),e(n*.069,.078,-.008,.0064,.008,.006,15644060,16,11,.11),n>0&&(t(r([[68,77,-14],[70,71,-16],[71,69,-13],[72,72,-6],[71,77,-5]]),.00134,13737569,17,8,.75),e(.071,.069,-.012,.0021,.0033,.0023,10018018,10,7,.55))}function Yp(i,e){g2(i);for(let t of ga)v2(i,t),y2(i,t);x2(i)}function Zp(i,e){let{surface:t}=i,n=mi(e?1579299:1972253),s=47,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=c=>n.clone().multiplyScalar(c);function l(c,f,u,a,d=1,m=0,_=27){let p=new us(c.map(M=>Dc(...M))),g=f<2.6,x=g?18:_,S=p.getSpacedPoints(x),y=Dc(...a).normalize(),w=S.map((M,T)=>{let C=S[Fc(x,T+1)].clone().sub(S[qi(0,T-1)]).normalize(),R=Dc().crossVectors(C,y).normalize();return y=Dc().crossVectors(R,C).normalize(),[R,y]}),b=r()*23,v=.94+.28*r();t(g?5:12,x,(M,T,C,R)=>{let P=Math.round(x*T),[A,E]=w[P],I=M*Nc,D=at(I),F=pi(I),U=((.36+.67*at(Bt*Wi(T,.76))+.16*(1-T))*(1-Wi(T,4.87))*tn(0,.172,T)+.002)*(1+.065*at(T*13+b)),O=(.6+.4*at(Bt*T))*(1-T*T*T)*tn(0,.152,T)+.003,V=S[P].clone().addScaledVector(A,D*f*U).addScaledVector(E,F*u*O*(1+.1*pi(D*11+T*6+b))),$=d*v*(.74+.29*qi(-.79,F))*(.71+.28*at(T*Bt));return[...va(V.x,V.y,V.z),o($),T,b+D*f*.29,T]},!0,m,.11,9,!1)}t(97,34,(c,f)=>{let u=c*Nc,a=pi(u),d=1.826-.612*a-.037*pi(3*u+.3)-.073*at(u)**2-.087*Au(-((6.1*at(u)+1.8)**2))+.009*at(u*31)+.007*pi(u*13),m=(1-f)*d,_=.91*at(27*u+m*4)+.87*at(43*u+6*m),p=(82+_)*at(u)*at(m),g=10-(109+_)*a*at(m),x=134+105*pi(m);return[...va(p,x,g),o(.79+.14*at(23*u-3*m)),f,c*148,f]},!0,0,.11,9);for(let c of ga){for(let f=0;f<11;f++){let u=f/10,a=at(u*Bt)*16,d=r(),m=-58+u*82;l([[c*(51-10*u),179-94*u,m-14],[c*(78-17*u),151+17*d-65*u,m+2],[c*(83-14*u),138-35*u+15*d,4+62*u],[c*(66-27*u),148-42*u+14*d,73+28*u],[c*(39-21*u),191-27*u+10*d,109+9*u],[c*12,236,95]],13.1+a*.17,5.73,[c,0,.69-u],.71+.36*d)}for(let f=0;f<8;f++){let u=f/7,a=r(),d=f%3*3.3,m=[[c*13,222-13*u,-57-14*u],[c*(45+u*13),232-23*u,-68-14*u],[c*(74+8*u),205-35*u,-45-10*u],[c*(83+7*u),186-45*u+d,-7+5*u],[c*(73+5*u),182-47*u,45+8*u+d],[c*(47+8*u),193-48*u,93+7*a],[c*(13+6*u),219+a*9,98+11*u]];l(m,12.6-1.74*u,4.4+2*a,[.6*c,.6,-.43],.91+.39*a),e||l(m.map(([_,p,g],x)=>[_+c*4.8,p+6*at(1.52*x+u*2.6),g-2]),1.28+1.38*a,1.07+.7*a,[c,.45,-.31],1.2)}for(let f=0;f<5;f++){let u=f/4;l([[c*(22+37*u),97+u*11,34-21*u],[c*(38+26*u),77+24*u,52-14*u],[c*(43+19*u),85+18*u,78-14*u],[c*34,123+4*u,109],[c*19,199,119]],17-5*u,9.6,[c,.3,.68],.7+.15*u)}for(let f=0;f<8;f++){let u=f/7;l([[c*53,204,-61],[c*77,165,-56+24*u],[c*77,136,-42+27*u],[c*73,106,-37+u*21],[c*(65+13*r()),78-22*r(),-32+21*u]],f<3?7.4:1.1,f<3?4.2:.97,[c,.13,-.3],.86)}}let h=e?5:-17;for(let c of ga){let f=c>0;for(let u=0;u<11;u++){let a=u/10,d=r(),m=u%2,_=f?oi(9,85,a):oi(24,84,a),p=h+c*oi(4,32,a),g=[[h+c*(1+4*d),235+9*d,-19+19*a],[p,248+8*d-13*a,-53+19*a],[oi(p,c*_,.55),217+8*d-20*a,-89+29*a-7*m],[c*(_*.64+(f?1:14)),177+6*d-21*a,-111+49*a*a-3*m],[c*(_*.87+(f?-2:9)),142-26*a+11*d+(f?0:18),-109+68*a*a],[c*(_-4+9*d),f?109+20*d-36*a:137+17*d-54*a,-105+96*a*a+7*d]];f?(g[1][0]-=11*a,g[2][0]+=25*a,g[2][1]+=7*m,g[3][0]+=11+7*at(Bt*a),g[4][0]+=14,g[3][1]+=8+14*m,g[4][1]+=4+12*m+13*at(a*Bt),g[5][0]+=7*a-4+22*m*a,g[5][1]+=3+at(5*a)*9+10*m+5*d,g[5][2]+=35*a*m+8*a,g[4][2]+=18*a*m):(g[3]=[oi(h-9,-81,a),197-39*a,-108+45*a*a],g[4]=[oi(-57,-92,a),157-50*a+16*d,-83+63*a*a],g[5]=[oi(-85,-71,a),134-55*a-13*d,-8+69*a*a]),l(g,(f?15.6:14.1)-2.4*d,6.71+2.7*d,[0,.73,-.72],1.01+.32*d);for(let x=0;x<(e?1:3);x++){let S=r()-.5;l(g.map(([y,w,b],v)=>[y+(v<2?4:18)*S,w+11*r()-5+m*4,b-4-6*r()+8*a]),.73+1.46*r(),.48+.94*r(),[0,1,-.73],.87+.58*r())}}}for(let c of ga)for(let f=0;f<(e?4:10);f++){let u=r(),a=r(),d=f/10;l([[c*27,224,-51],[c*66,204,-76+u*9],[c*(81+13*d),161,-62+13*u],[c*(76+7*a),109,-39-11*d],[c*(72-4*a),86,-41-16*d],[c*(70+8*a),68-17*u,-39-16*d]],f<2?1.66:.49+.76*a,f<2?1.14:.32+.53*a,[c,.4,-.58],.85+r()*.42)}for(let c=0;c<(e?12:21);c++){let f=2.4*c,u=r(),a=(c<9?33:52)*at(f),d=(c<9?41:71)*pi(f),m=820-129*u+98*at(2.35*f),_=[[.24*d,232+.13*a,98],[.39*d,253+a*.55,154],[.76*d,205+a*.89,236],[d+36,117+a,364],[d+11,76+a*.88,489],[d-14,65+a*.75,m*.786],[d+13,92+a,m]];l(_,24-9*u,19-6*u,[pi(f),at(f),.1],.76+.33*u,2,28),e||l(_.map(([p,g,x],S)=>[p+24*r()-9,g+22*r()-11,x+(S===6?24:0)]),1.42,.96,[pi(f),at(f),.1],1+u*.28,2,21)}for(let c=0;c<6;c++){let f=c/5;l([[h-8,225,-24],[h-3,225+14*f,-81],[h-8,189,-102-9*f],[-36-12*f,165-12*f,-97],[-61-6*f,135-11*f,-67],[-73,109-19*f,-36]],c<3?5.9:1.48,c<3?3:1.41,[0,.63,-.73],.9+.14*f)}for(let c=0;c<13;c++){let f=c/12,u=r();l([[h,227,-43],[h+5,210,-88],[h+14+11*f,176,-111-u*8],[h+15+16*f,145+10*u,-115],[h+4+f*13,114+u*18,-101+3*u]],c%3===0?4.7:1.55,.94+2*u,[0,1,-.46],1+.35*u)}for(let c=0;c<(e?13:31);c++){let f=r(),u=r(),a=r(),d=r(),m=r(),_=r(),p=13+f*54,g=p-16+8*u+4*f,x=108+a*17+7*at(6*f)-7*Wi(f,5);l([[h+3,231,-65],[p*.42-4,223+m*18,-96+13*f],[p*.69+3,188+11*u,-115+17*f*f],[p+2,151+m*19,-117+24*f*f],[p-1+4*d,136+9*u,-112+28*f*f],[g,x,-97+18*f*f-8*m]],c%6===0?3.8:.24+.81*_,c%6===0?2.46:.24+.48*u,[.13,.56,-.92],.78+.46*m,0,23)}for(let c=0;c<14;c++){let f=c/14,u=r();l([[h+4,226,-85],[h+4+12*f,191+9*u,-101-4*u],[h-2+18*f,165+9*u,-105-3*u],[h+2+17*f,152+6*u,-102-5*u],[h-5+19*f,132+9*f+14*u,-93-7*u]],c%4===0?5:.54+1.4*u,1.4+1.2*u,[0,.52,-.85],.76+.39*f)}for(let c=0;c<(e?9:19);c++){let f=r(),u=r(),a=r(),d=r();l([[h+7,233,-62],[h-6,214+11*u,-97+7*f],[-29-17*f,185+21*a,-106+11*f],[-43-13*f,164+22*a,-96+3*f],[-68+11*d,148+23*u,-73+13*a],[-76-8*a,117+34*u,-37-12*u]],.42+.77*d,.62+.41*a,[0,.43,-.89],.93+.27*u)}for(let c=0;c<20;c++){let f=c/20*Nc,u=e?35:0,a=r(),d=(_,p,g)=>[pi(_)*g,p+u,85-13*e+g*at(_)],m=[d(f,222,39),d(f+.19,246,45),d(f+.52,259,38+3*a),d(f+1.07,271+4*a,21),d(f+1.94,273+2*a,9),d(f+2.49,258,6)];l(m,7.4+2*a,4.94,[pi(f),0,at(f)],.92+.17*a,0,15)}for(let c of ga)for(let f=0;f<(e?7:15);f++){let u=f/15,a=r(),d=r(),m=[[c*(26-5*a),211,-48],[c*(53+7*a),224-35*u,-69+17*u],[c*(80+8*d),189-31*u,-41-11*a],[c*(87+6*d),171-46*u,3+7*d],[c*(77+6*d),165-38*u,59+15*u],[c*(46+8*u),193-56*u,106+14*u],[c*20,214+8*a,103+7*u]];l(m,f%4===0?3.38:.94+.698*a,f%4===0?1.88:.66,[c,.36,-.38],.911+.33*a)}}var{sin:Ye,cos:pt,max:hr,min:xa,abs:Jp,sqrt:_2,exp:b2,pow:$p,PI:zt}=Math,un=2*zt,Kp=(...i)=>new B(...i),Ot=(i,e,t)=>i+(e-i)*t,vs=i=>xa(1,hr(0,i)),$n=i=>b2(-i*i),Gn=i=>(i=vs(i),i*i*(3-2*i)),M2=(i,e)=>new qe(i).multiplyScalar(e),Bn=(i,e,t)=>new qe(i).lerp(new qe(e),vs(t)),xs=(i,e=0,t=0,n=0)=>{let s=new fi;return i.add(s),s.position.set(e,t,n),s};function Cu(i,e){for(let t=1;t<i.length;t++){let n=i[t],s=i[t-1];if(e<=n[0]||t===i.length-1){let r=vs((e-s[0])/(n[0]-s[0]));return[Ot(s[1],n[1],r),Ot(s[2],n[2],r),Ot(s[3]||0,n[3]||0,r),Ot(s[4]||0,n[4]||0,r)]}}}function ur(i,e,t=0){let n=[],s=[],r=[],o=[],l=[],h=e.userData.companion,c=!1;function f(_,p,g,x=!1,S=0,y=.25,w=0,b=!0){h&&b&&(_>=12&&(_=Math.round(.69*_)),p>=8&&(p=Math.round(.7*p)));let v=n.length/3,M=x?_:_+1;for(let T=0;T<=p;T++)for(let C=0;C<M;C++){let R=C/_,P=T/p,[A,E,I,D,F=0,z=R,U=P]=g(R,P,C,T),O=D?.isColor?D:new qe(D);if(n.push(A,E,I),s.push(O.r,O.g,O.b),o.push(c?6:S+t,F,y,w),l.push(z,U),T<p&&C<_){let V=v+T*M+C,$=v+T*M+(C+1)%M;r.push(V,V+M,$,$,V+M,$+M)}}}function u(_,p,g=24,x=.25,S=0){f(h?Math.max(8,Math.round(g*.6)):g,_.length-1,(y,w,b,v)=>{let[M,T,C,R=0,P=0,A=p]=_[v];return[P+T*Ye(un*y),M,R-C*pt(un*y),A]},!0,S,x,0,!1)}function a(_,p,g,x,S,y,w,b=16,v=9,M=.25){f(b,v,(T,C)=>{let R=zt*(C-.5);return[_+x*pt(R)*Ye(T*un),p+S*Ye(R),g-y*pt(R)*pt(T*un),w]},!0,0,M,w===gs?14:0)}function d(_,p,g,x=16,S=6,y=.52,w=0){h?(x=Math.max(3,Math.round(x*.65)),S=Math.max(3,Math.round(S*.7))):typeof p=="number"&&p<.008&&(x=Math.max(5,Math.round(x*.86)),S=4);let b=new us(_.map(T=>Kp(...T))),v=b.computeFrenetFrames(x,!1),M=b.getSpacedPoints(x);f(S,x,(T,C,R,P)=>{let A=M[P],E=v.normals[P],I=v.binormals[P],D=typeof p=="function"?p(C):p,F=typeof g=="function"?g(C,T):g,z=pt(un*T)*D,U=Ye(un*T)*D;return[A.x+E.x*z+I.x*U,A.y+E.y*z+I.y*U,A.z+E.z*z+I.z*U,F,C]},!0,w,y,0,!1)}function m(){let _=new bt;for(let[g,x,S]of[["position",n,3],["color",s,3],["heroData",o,4],["uv",l,2]])_.setAttribute(g,new nt(x,S));_.setIndex(r),_.computeVertexNormals(),_.computeBoundingSphere(),_.boundingSphere.radius+=.55;let p=Gs(new Qe(_,e));return i.add(p),p}return{surface:f,shape:u,oval:a,line:d,finish:m,eyelids:_=>{c=_}}}function w2(i,e,t,n,s,r,o){let l=new Ho({vertexColors:!0,side:mt,specular:6449016,shininess:32});return l.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.uniforms.heroMotion=i,h.uniforms.heroBlink=e,h.uniforms.heroHover=t,h.uniforms.formChange=s,h.uniforms.groundPose=r,h.uniforms.walkDrape=o,h.vertexShader=`
      attribute vec4 heroData;
      uniform mat4 figVP;
      varying vec3 lightSpace;
      uniform vec4 heroMotion,groundPose;
      uniform vec3 walkDrape[4];
      uniform float heroBlink,heroHover;
      varying vec4 hInfo;
      varying vec3 hLocal;
      // Position of the leg under this horizontal band of the pleated
      // coat. Let the silk bridge the space below the bent knee.
      float legShape(vec3 joint,vec3 ankle,float hipZ,float y){
        float upper=clamp((1.031-y)/max(.092,1.008-joint.y-.026),0.,1.);
        float lower=clamp((joint.y-.015-y)/max(.13,joint.y-ankle.y),0.,1.);
        float below=mix(joint.z,ankle.z,lower);
        return mix(hipZ,min(below,mix(joint.z,ankle.z,lower*.81)),upper);
      }
    `+h.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      float bend=0.;
      if(heroData.x>9.) {
        float gesture=heroData.x<19.?2.145-.26*heroMotion.z+.031*sin(heroMotion.x*.48):.41;
        gesture=mix(gesture,heroData.x<19.?2.101+.026*sin(heroMotion.x*.34):.564,heroHover);
        float stride=cos(groundPose.w-.428)*(heroData.x<19.?1.:-1.);
        float elbowBend=.247+.086*groundPose.y+.635*groundPose.z+.166*groundPose.y*stride;
        gesture=mix(gesture,elbowBend,groundPose.x);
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
        // The long robe follows each moving knee and ankle separately.
        // Its raised front hem clears the leading boot and the side
        // panels lag the hip as the load passes to the other foot.
        if(groundPose.x>.0){
          float walk=groundPose.y,run=groundPose.z;
          float side=smoothstep(-.154,.154,position.x);
          float wave=cos(groundPose.w-k*.83)*(2.*side-1.);
          float drape=groundPose.x*k*k;
          float front=1.-smoothstep(-.14,.015,position.z);
          float raised=max(.0,max(walkDrape[0].y,walkDrape[1].y)-.54);
          float lift=front*(.046+.51*raised);
          transformed.y+=drape*(.038+.101*walk+.094*run+lift+.033*wave*walk);
          transformed.x+=drape*(.031*walk*sin(groundPose.w-2.*k)+(.008+.018*run)*sign(position.x));
          float y=transformed.y;
          float shift=.055*walk*cos(groundPose.w);
          float left=legShape(walkDrape[0],walkDrape[2],-shift,y);
          float right=legShape(walkDrape[1],walkDrape[3],shift,y);
          float z=mix(left,right,side);
          float span=mix(min(left,right),z,.32+.59*abs(2.*side-1.));
          float crown=1.-smoothstep(.972,1.078,y);
          float reach=max(0.,-span-.148*k*k);
          // Preserve the folds around the belt and let the inner lining
          // fall behind the knee instead of moving as a rigid hoop.
          reach*=1.-.48*smoothstep(.39,.88,k)*(1.-smoothstep(.2,.53,y));
          float trail=max(0.,max(walkDrape[2].z,walkDrape[3].z)-.313);
          transformed.z+=groundPose.x*crown*(-reach*front+trail*k*k*sail*.79);
          transformed.z+=drape*sail*(.053*run+.021*wave*walk-.051);
        }
      }else if(type>1.5 && type<2.5){
        // Long hair, direction preserved while looking over the shoulder.
        float a=wt*1.75-k*8.+position.x*5.0;
        transformed.x+=k*(.048*sin(a)+.033*cos(a*.6)+.135*roll+.083*(1.-f));
        transformed.y+=k*(.036*sin(a*1.3)-(.59+.045*heroHover)*(1.-v)*(1.-f)*k-.105*f);
        transformed.z+=k*(.14*v+.06*f-.61*k*(1.-v)*(1.-f));
        float cycle=groundPose.w-k*.92;
        float swing=groundPose.x*groundPose.y*k*k;
        transformed.x+=swing*(.048+.019*groundPose.z)*sin(cycle);
        transformed.y+=swing*.022*cos(2.*cycle);
        transformed.z+=swing*(.031*cos(2.*cycle-.34)+.043*groundPose.z);
      }else if(type>2.5 && type<3.5){
        float a=wt*1.68-k*10.+position.x*4.;
        transformed.x+=k*(.064*cos(a)-.12*roll);
        transformed.y+=k*(.18*v*(1.-f)+.057*sin(a)-.20*f);
        transformed.z+=k*(.48*v*(1.-f)+.064*cos(a*1.3)-.57*f-.49*k*(1.-v)*(1.-f));
        transformed.y+=groundPose.x*k*k*(.102+.088*groundPose.y+.168*groundPose.z);
        transformed.z-=groundPose.x*k*k*.18*(1.-groundPose.z);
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
    `),h.fragmentShader=`
      varying vec3 lightSpace;
      uniform highp sampler2DShadow figMap;
      uniform float figShadow,figNight;
      uniform vec2 formChange;
      uniform vec3 figLight;
      uniform vec4 heroMotion;
      varying vec4 hInfo;
      varying vec3 hLocal;
    `+h.fragmentShader.replace("#include <color_fragment>",`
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
        diffuseColor.rgb+=mix(vec3(.13,.76,1.),vec3(.13,1.04,.56),formChange.y)*(.62+.28*sin(hInfo.y*50.+cos(hInfo.x*45.)));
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
        vec3 key=normalize(mat3(viewMatrix)*figLight);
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
      }else if(hInfo.w>14.5){
        outgoingLight+=diffuseColor.rgb*.057;
      }else if(hInfo.w>13.5){
        vec3 key=normalize(mat3(viewMatrix)*figLight);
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
        vec3 key=normalize(mat3(viewMatrix)*figLight);
        float nDotL=dot(key,normal);
        float gloss=pow(max(.0,dot(normal,normalize(key+normalize(vViewPosition)))),6.);
        outgoingLight=outgoingLight*volume*.78+vec3(.049,.04,.039)*silky*volume*
          (.139+.41*v+.88*gloss+.316*nDotL)+vec3(.018,.027,.04)*rim;
        outgoingLight+=vec3(.013,.01,.011)*gloss*volume;
      }else if(hInfo.w<4.5){
        outgoingLight+=vec3(.36,.75,1.)*rim*(.06+.19*hInfo.z);
      }
      if(hInfo.w<.5 && hInfo.z>=.44 && diffuseColor.r>diffuseColor.b*1.51){
        vec3 halfV=normalize(normalize(mat3(viewMatrix)*figLight)+normalize(vViewPosition));
        float glint=max(.0,dot(normal,halfV));
        float facing=dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
        float reflected=.44+.54*smoothstep(-.22,.81,facing)+.33*exp(-.5*pow(abs((facing+.347)*5.6),2.));
        outgoingLight*=vec3(.99,.913,.791)*reflected;
        outgoingLight+=vec3(1.2,.974,.636)*(pow(glint,76.)+.24*pow(glint,9.)+.083*rim);
      }
      if(figShadow>.005){
        vec3 q=lightSpace;
        vec3 dir=normalize(mat3(viewMatrix)*figLight);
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
      outgoingLight*=mix(vec3(1.),vec3(.589,.691,.931),figNight);
      if(hInfo.w>14.5||abs(hInfo.w-3.)<.5){
        vec3 jadeLight=mix(vec3(.075,.873,1.84),vec3(.126,1.51,.754),formChange.y);
        float normZ=abs(hLocal.z)*.51;
        float edge=1.097-1.19*smoothstep(.075,.798,formChange.x);
        float contour=normZ+.036*sin(hLocal.z*19.+hLocal.x*42.+heroMotion.x*2.);
        if(contour>edge)discard;
        float dash=exp(-15.*abs(contour-edge))*smoothstep(.0,.26,formChange.x);
        float beam=exp(-159.*abs(hLocal.x));
        outgoingLight+=jadeLight*(dash*3.25+beam*(.58+.18*sin(9.*hLocal.z-3.*heroMotion.x)));
      }
      #include <opaque_fragment>
    `)},l}var Xi=1120299,jp=1578534,Rt=15849109,Vn=10910275,gs=4577243,zc=15137279,Eu=15381138,Yi=[-1,1];function S2(i,e,t){let{surface:n,shape:s,line:r,oval:o,finish:l}=ur(i,e),{light:h,blue:c,deep:f,edge:u,base:a}=t,d=[[.97,.14,.102],[1.075,.15,.11],[1.15,.139,.103],[1.2,.149,.106],[1.28,.17,.117],[1.39,.205,.128,-.004],[1.46,.222,.116],[1.5,.229,.103],[1.54,.207,.087],[1.571,.12,.071],[1.585,.063,.057]],m=(y,w,b=0)=>{let[v,M,T]=Cu(d,w),C=(.0045*pt(12*y+5*w)+.0035*Ye(20*y-4*w)+.0035*Ye(w*68+y*6)*$n((w-1.18)/.09))*(1-.86*Gn((w-1.488)/.079));return[(v+b+C)*Ye(y),w,T-(M+b+C)*pt(y)]};n(56,32,(y,w)=>{let b=un*y,v=.974+w*.61,M=Bn(c,h,Gn(w*.86));return[...m(b,v),M.multiplyScalar(.89+.1*Ye(17*b+5*w))]},!0,0,.142,4);let _=y=>.046+Gn((y-1.125)/.43)*.68;n(32,42,(y,w)=>{let b=1.129+.45*w;return[...m((2*y-1)*_(b),b,.008),Xi,0,y,w]},!1,0,.11,12);for(let y of Yi){let w=(b,v)=>{let M=1.116+.455*v;return m(y*(_(M)+b*.256-.033),M,(.013+.007*Ye(zt*b))*(1-.95*Gn((M-1.519)/.049)))};n(8,32,(b,v)=>[...w(b,v),Bn(f,c,v),0,b,v],!1,0,.16,11);for(let b of[0,.12,.94])r(Array.from({length:13},(v,M)=>w(b,M/12)),b===0?.0038:.0017,b===0?Rt:u,32,5);for(let b=0;b<6;b++){let v=1.295+b*.032,M=_(v);r([m(y*.08,v,.012),m(y*M*.48,v+.01,.012),m(y*M*.75,v+.035,.012),m(y*M*.57,v+.04,.012)],.0019,b===5?Rt:Vn,10,5)}for(let b=0;b<3;b++){let v=zt+y*(.28+b*.085);r([m(v,1.55,.009),m(v+y*.32,1.49,.009),m(v+y*.32,1.425,.009),m(zt+y*.16,1.308+b*.037,.009),m(zt,1.28+b*.038,.009)],.0026,b===0?u:h,24,5)}for(let b=0;b<6;b++){let v=(T,C)=>m(zt+y*T,C,.012),M=1.319+.021*b;r([v(.019,M),v(.15,M+.03),v(.21+.04*b,M+.058),v(.28+.078*b,M+.063),v(.33+.087*b,M+.074)],T=>.0041*Ye(zt*T),b%3?u:Rt,14,4,.53)}r([m(zt,1.187,.012),m(zt+y*.1,1.25,.012),m(zt+y*.121,1.335,.012),m(zt,1.394,.012)],.0024,Rt,18,4,.63)}o(0,1.384,.128,.021,.033,.009,Rt),o(0,1.384,.134,.015,.027,.012,f),o(0,1.384,.141,.009,.022,.009,gs);let p=(y,w)=>{let b=un*y,v=hr(0,pt(b)),M=1.57-.022*$p(v,3),T=Ot(M,1.59,w),C=.0139+.004*$n((v-.79)/.18),[R,,P]=m(b,M,C),A=w*(1.27-.27*w);return[Ot(R,.083*Ye(b),A),T,Ot(P,-.078*pt(b),A)]};n(112,10,(y,w)=>[...p(y,w),Xi],!0,0,.134),n(112,2,(y,w)=>{let[b,v,M]=p(y,0),T=1-w*.31;return[b*T,v-.005*w,M*T,725024]},!0,0,.082),n(112,2,(y,w)=>{let[b,v,M]=p(y,.042+w*.058);return[b*1.01,v,M*1.01,Vn]},!0,0,.62),s([[1.59,.083,.078],[1.617,.079,.075],[1.622,.071,.068]],Xi,60);for(let y of[1.586,1.598,1.614])s([[y,.084,.078],[y+.003,.084,.078]],y===1.614?Rt:Vn,44,.55);for(let y of Yi){for(let b=0;b<7;b++){let v=y*(b+1)*.175,M=(T,C,R)=>[Ye(T)*(.085+R),C,-pt(T)*(.079+R)];r([M(v-.08,1.59,0),M(v,1.597,4e-4),M(v+.08,1.599,0),M(v,1.606,0),M(v-.08,1.607,0)],83e-5,Vn,12,4,.47)}let w=(b,v)=>m(y*(_(v)+b*.256-.033),v,.016+.007*Ye(zt*b));for(let b=0;b<6;b++){let v=1.353+.029*b;r([w(.25,v),w(.39,v+.011),w(.77,v+.014),w(.82,v+.024),w(.58,v+.029),w(.49,v+.022),w(.66,v+.022)],M=>.00145*Ye(M*zt),zc,19,5,.46)}}r([[0,1.59,-.085],[.018,1.578,-.091],[.024,1.559,-.098],[0,1.526,-.109],[-.024,1.559,-.098],[-.018,1.578,-.091],[0,1.59,-.085]],.0029,Rt,37,8,.75),o(0,1.559,-.098,.014,.021,.01,Vn,31,17,.76),o(0,1.559,-.106,.01,.016,.007,gs,31,17,.86),n(64,21,(y,w)=>{let b=y*un,v=1.568+.166*w,M=$n((pt(b)-.59+.5*w)/.214)*Ye(zt*w),T=$n((pt(b)-1)/.055)*$n((w-.465)/.143),C=.053+.011*$n((w-.07)/.21)+.0054*M+.009*Gn((w-.65)/.31),R=.052+.007*$n(w/.122)+.004*M+.005*T,P=.21+.58*Gn((.69*pt(b)+.89)*.89*w)+.11*$n((w-.256)/.062),A=Bn(15385259,8075566,P).multiplyScalar(.91+.067*M+.043*T);return[C*Ye(b),v,.006*w-R*pt(b),A]},!0,7,.072,13);let x=(y,w)=>{let b=y*un,v=.066+.012*(1-w)**2;return[v*Ye(b),1.601+w*(.036-.012*pt(b)),-.001-(v-.004)*pt(b)]};n(80,6,(y,w)=>[...x(y,w),Bn(1776948,593434,w)],!0,7,.094),n(80,1,(y,w)=>{let[b,v,M]=x(y,.889+.067*w);return[b*1.012,v,M*1.014,11701345]},!0,7,.49),n(80,6,(y,w)=>{let[b,v,M]=x(y,1);return[b*(1-.43*w),v-.022*w*w,M*(1-.43*w),593432]},!0,7,.054);function S(y,w,b){let v=y*un,T=(.007+(b?.044:.018)*w)*(.79*pt(11*v+.52*Ye(7*w))+.31*Ye(18*v-3*w)),C=b?.267+.21*$p(Jp(Ye(v*1.5)),2)+.099*pt(v):.19+.026*pt(v*6),R=.146+.128*w+.013*Ye(w*zt)+T+(b?.018:0),P=.104+.213*w+T+(b?.02:0),A=Ot(1.095,C,w);return[Ye(v+.085*Ye(w*3))*R,A,-pt(v+.085*Ye(w*3))*P]}n(78,29,(y,w)=>{let b=Bn(a,Xi,w).multiplyScalar(.91+.13*Ye(y*un*11+w*1.5));return w>.947&&(b=Bn(f,Xi,.37)),[...S(y,w,!1),b,w,y*13,w]},!0,1,.22,1);for(let y of Yi){let w=function(b,v){return S(.5+y*Ot(.012*v*v,.482-.13*v*v,b),v,!0)};n(55,35,(b,v)=>{let M=w(b,v),T=Bn(c,h,v*.79+.12*Ye(23*b+3*v));return(b>.947||b<.035||v>.945)&&(T=Bn(f,c,.26)),[...M,T,v,b*6,v]},!1,1,.24,1);for(let b of[0,.035,.942,.993])n(1,46,(v,M)=>{let[T,C,R]=w(b+v*.007,M);return[T*1.028,C,R*1.028,b===.035||b===.942?Rt:u,M]},!1,1,.51);for(let b of[.929,.952,.987])n(60,1,(v,M)=>{let[T,C,R]=w(v,b+M*.013);return[T*1.024,C-.004,R*1.024,b===.952?Rt:u,b+M*.013]},!1,1,.51);for(let b=0;b<2;b++)n(10,42,(v,M)=>{let T=M*6+y*1.2+b*.76,C=(b?.015:.038)*(.94+.14*Ye(9*M)),R=M*(b?.75:.99),P=xa(v,1-v),A=y*(.113+.24*M+.089*M*pt(T))+C*(v*2-1)*pt(T*.68),E=1.129-R+.04*M*M*(1-v)+.07*M*Ye(T),I=.099+.86*M+.06*M*Ye(T)+C*(v*2-1)*Ye(T*.68),D=b?Bn(zc,gs,.61):Bn(f,c,M);return[A,E,I,P<.1?b?zc:Rt:D,M]},!1,3,.49)}s([[1.041,.192,.163],[1.074,.186,.152],[1.13,.169,.138],[1.165,.161,.13]],Xi,50);for(let y=0;y<9;y++){let w=1.038+.015*y,b=.196-y*.004,v=.167-y*.004;s([[w,b,v],[w+(y%4===0?.007:.003),b,v]],y%4===0?Rt:f,48,.52)}for(let y of Yi){for(let w of Yi)r([[0,1.06,w*.16],[.076*y,1.093,w*.14],[.135*y,1.132,w*.09]],.0045,Vn,12,6),o(y*.083,1.104,w*.133,.014,.025,.011,Rt),o(y*.083,1.104,w*.138,.009,.018,.01,gs);o(0,1.102,y*.152,.054,.059,.02,Vn),o(0,1.102,y*.161,.047,.055,.02,Rt),o(0,1.102,y*.175,.035,.043,.014,f),o(0,1.102,y*.18,.015,.035,.018,gs)}l()}function T2(i,e,t){let n=ur(i,e),{surface:s,shape:r,line:o,oval:l,finish:h}=n;Yp(n,t),Zp(n,t),l(0,.218,.087,.055,.055,.055,jp,38,21,.09),t&&l(0,.254,.073,.047,.055,.05,jp,40,24,.09),r([[.205,.051,.051,.088],[.216,.055,.053,.088],[.241,.048,.048,.088],[.248,.051,.05,.088]],Vn,28,.72);for(let c of[.208,.221,.238,.248])r([[c,.056,.055,.088],[c+.003,.057,.055,.088]],Rt,44,.68);o([[-.127,.233,.083],[0,.233,.085],[.096,.233,.087]],c=>.0046*(1.25-c),Rt,12,8,.9);for(let c of Yi){o([[0,.221,.126],[c*.051,.246,.109],[c*.056,.265,.081],[c*.064,.281,.093]],f=>.007*(1-f),Rt,15,7);for(let f=-2;f<=2;f++){let u=f*.43,a=(d,m,_)=>[c*(.056+_)*pt(d),m,.088+(.055+_)*Ye(d)];o([a(u-.187,.215,0),a(u-.093,.226,.002),a(u+.046,.228,.001),a(u+.152,.237,0),a(u+.125,.243,0),a(u,.244,0),a(u-.031,.239,0)],d=>.00158*(.78+.22*Ye(zt*d)),Rt,19,6,.617)}l(.056*c,.232,.086,.009,.013,.011,gs,22,14,.61)}l(-.108,.233,.083,.012,.009,.009,gs,22,14,.63),l(-.12,.233,.083,.003,.006,.006,Rt,18,12,.76),l(-.096,.233,.083,.0025,.0076,.0076,Rt,17,12,.76),h()}function A2(i,e,t,n){let s=xs(i,e*.189,1.471,.007),{shape:r,line:o,oval:l,surface:h,finish:c}=ur(s,t,e>0?10:20),{blue:f,light:u,deep:a,edge:d}=n,m=(y,w)=>{let b=un*y,v=Ye(7*b+3*w)*Ye(zt*w)*.009+.021*w*w*pt(b*6+Ye(5*w)),M=Gn(w*5)**.26,T=(.076+.012*Ye(w*zt)+.027*w*w+v)*M,C=(.092+.012*Ye(w*zt)+.065*w*w+v)*M,R=.079-w*(.601-.071*pt(b)+.022*Ye(4*b)*w),P=.092*w*w+.034*Ye(zt*w)-C*pt(b);return[T*Ye(b)+e*.029*Ye(w*zt),R,P]};h(64,48,(y,w)=>{let b=Bn(u,f,.12+w*.7).multiplyScalar((.89+.115*pt(7*un*y+3*w))*(1-.56*hr(0,-Ye(y*un)*e)*$n((w-.3)/.3)));return[...m(y,w),w>.927?a:b,w,y,w]},!0,4,.169,2),h(42,8,(y,w)=>{let[b,v,M]=m(y,1);return[b*(1-w*.83),v+.074*w,Ot(M,.035,.8*w),Xi,1]},!0,4,.13);for(let y of[.886,.926,.952,.978])h(42,1,(w,b)=>{let v=y+b*.014,[M,T,C]=m(w,v);return[M*1.025,T,(C-.095)*1.03+.095,y===.952?Rt:d,v]},!0,4,.45);for(let[y,w,b]of[[1,.00214,Rt],[.938,.00142,d],[.901,73e-5,Vn]])h(96,7,(v,M)=>{let T=un*v,C=un*M,R=y+w/.078*pt(C),P=.25*e+.184*R*Ye(T),A=.19+.135*R*pt(T),[E,I,D]=m(P,A),F=.00112+w*Ye(C);return[E+F*e,I,D,b,A]},!0,4,.62);let _=[[-.593,.034,.04,.024],[-.546,.047,.055,.032],[-.449,.052,.057,.048],[-.365,.048,.046,.049],[-.271,.032,.034,.044]];r(_,a);for(let y of[-.589,-.569,-.556,-.465]){let[w,b,v]=Cu(_,y);r([[y,w+.003,b+.003,v],[y+.007,w+.005,b+.005,v]],y===-.569?d:Rt,20,.52)}let p=15381399,g=14194042,x=13075056,S=[[-.681,.007,.025,.006,-.003*e,13142128],[-.67,.012,.034,.006,0,14195842],[-.655,.017,.038,.009],[-.638,.02,.04,.013],[-.615,.022,.038,.017],[-.592,.021,.033,.021],[-.569,.024,.033,.026,0,11235424]];h(41,24,(y,w)=>{let b=Ot(-.681,-.569,w),[v,M,T,C]=Cu(S,b),R=un*y,P=T-M*pt(R),A=pt((P+.016-.009*w)*389)*$n((w-.31)/.36)*hr(0,e*Ye(R)),E=$n((w-.23)/.076)*(.85+.19*pt((P+.013)*396)),I=Bn(g,Eu,Gn((w+.05)*2.91)-E*.45).multiplyScalar(.96+.043*A+.031*Ye(R));return[C+v*Ye(R)+(78e-5*A+.0019*E)*e,b,P,I]},!0,0,.072);for(let y=0;y<4;y++){let w=[.073,.079,.072,.054][y],b=.016*y-.016,v=e>0&&y>1,M=v?[-.031,-.645,b-.009]:[-.012*e,-.673-w,b-.011+.001*y],T=v?[[-.002,-.671,b],[-.015,-.689,b-.002],[-.034,-.684,b-.005],[-.04,-.666,b-.008]]:[[.001*e,-.67,b-.002],[-.001*e,-.674-w*.43,b-.005],[-.007*e,-.674-w*.79,b-.009]],C=A=>.64*$n((A-.18)/.063)+.54*$n((A-.547)/.067)+.48*$n((A-.797)/.073),R=v?[-.028,-.639,b-.0095]:[M[0]-4e-4*e,M[1]-.0066,M[2]-17e-5],P=A=>_2(hr(6e-5,1-vs((A-.926)/.074)**2));o([[0,-.647,b],...T,M,R],A=>(y===3?.00827:.00907)*(1-.303*A+.11*C(A))*P(A),(A,E)=>M2(Bn(Eu,g,C(A)*.65+.24*A),.94+.084*A+.036*pt(E*6.28)),39,12,.094),v||h(10,9,(A,E)=>{let I=(A-.5)*2,D=(E-.5)*2,F=Bn(15052702,E<.22?16571081:x,vs(.86*(1-Gn(E*5))+.59*Gn((E-.84)*6)+.28*I*I));return[M[0]+e*(.00719+.0014*D-.00165*I*I),M[1]+.0038+D*.0058*(1-.27*I*I),M[2]+.00487*I,F]},!1,0,.31)}return o([[-.012*e,-.614,0],[-.021*e,-.64,-.023],[-.026*e,-.662,-.033],[-.03*e,-.681,-.035]],y=>.015-.007*y+7e-4*pt(14*y),y=>Bn(Eu,g,y*.55),15,10,.093),l(-.03*e,-.681,-.035,.008,.008,.008,p),c(),s}function E2(i,e,t){let n=xs(i,.074*e,.989,0),s=ur(n,t);s.shape([[-.509,.057,.056],[-.458,.072,.081],[-.362,.071,.085],[-.14,.085,.104],[0,.084,.098]],Xi),s.finish();let r=xs(n,0,-.445,0),o=xs(r,0,.445,0),l=ur(o,t);l.shape([[-.883,.04,.054],[-.757,.045,.056],[-.625,.058,.067],[-.553,.062,.079],[-.465,.07,.076],[-.41,.064,.061]],Xi),l.shape([[-.902,.053,.067],[-.839,.047,.056],[-.696,.064,.079],[-.567,.067,.083]],1778231,21,.19);for(let u of[-.578,-.603,-.814]){let a=u<-.72?.053:.068;l.shape([[u,a,a+.017],[u+.009,a+.003,a+.019]],Vn)}l.finish();let h=xs(o,0,-.886,0),c=e<0?"L":"R";n.name="thigh."+c,r.name="knee."+c,h.name="ankle."+c;let f=ur(h,t);return f.shape([[-.071,.043,.121,-.051],[-.06,.053,.127,-.058],[-.039,.054,.128,-.058],[-.022,.052,.119,-.056],[-.01,.048,.094,-.029],[.016,.048,.067,-.005],[.07,.049,.058]],1579561),f.shape([[-.077,.05,.121,-.054],[-.071,.054,.124,-.054],[-.06,.054,.131,-.056]],1053993),f.shape([[-.06,.055,.131,-.055],[-.055,.055,.132,-.056]],Vn),f.line([[-.048,.036,.003],[0,.011,-.071],[.048,.036,.003]],.0042,Rt),f.finish(),{thigh:n,knee:r,foot:h,sign:e}}function C2(i,e){let t=xs(i),n=!!e.userData.companion,s=n?5503403:gs,r=n?14548974:zc,{surface:o,line:l,oval:h,finish:c}=ur(t,e),f=a=>.117*(1-.19*a)*xa(1,4.5*a+.005);for(let a of Yi){for(let d of Yi){let m=(_,p)=>{let g=f(p);return[a*g*_,d*g*(.247-.238*_),-1.827+2.63*p]};for(let[_,p,g,x]of[[0,.102,n?13303775:13303807,s],[.102,.213,n?741941:734290,n?3571809:3498880],[.213,.27,Rt,Vn],[.27,.811,n?7925175:8903148,n?14221292:16317183],[.811,.92,n?3452790:4495538,n?8645307:8637673],[.92,1,n?11927515:13236991,r]])o(1,21,(S,y)=>[...m(Ot(_,p,S),y),S?x:g],!1,0,.82,_===0?3:0);for(let _=0;_<4;_++){let p=.93-_*.063;l([m(.19,p-.102),m(.59,p),m(.27,p-.019),m(.22,p+.009)],.003,Rt,10,5)}for(let _=0;_<3;_++){let p=.248-_*.048,g=.554-_*.072,x=[[0,.02*d,.838],[a*.104,.029*d,.774],[a*p,.034*d,.724],[a*(p+.044),d*.048,g]];l(x,S=>.029*(1-S*S),_===1?4234410:Rt,15,7,.75)}}h(a*.127,.017,.768,.035,.03,.072,Vn),h(a*.127,.044,.768,.021,.015,.045,s)}l([[0,0,.68],[0,0,1.249]],.038,Xi,4,12,.46);for(let a=0;a<11;a++){let d=.763+a*.046;l([[0,0,d],[0,0,d+.012]],a%5===0?.048:.041,a%5===0?Rt:Vn,2,12,.8)}h(0,0,.743,.089,.066,.135,Vn),h(0,.046,.747,.054,.036,.099,Rt),h(0,.067,.737,.041,.028,.07,s),h(0,0,1.254,.071,.049,.077,Rt),h(0,.041,1.252,.036,.022,.045,s);for(let a=0;a<8;a++){let d=.023*Ye(2.4*a),m=1.79+.14*pt(4*a);l([[0,0,1.3],[d,-.04,1.424],[d*2,-.076,1.53],[d*4,-.114,m]],_=>.007*(1-.86*_),a%3?s:r,12,5,.32,5)}let u=c().geometry.getAttribute("heroData");for(let a=0;a<u.count;a++)u.getW(a)!==3&&u.setW(a,15);return t}function Ru(i=!1){let e=new fi;e.name=i?"\u540C\u6E38":"\u5FA1\u5251";let t=xs(e,0,1,0),n=xs(t,0,-1,0),s=xs(n,0,1.642,0),r={value:new Je},o={value:0},l={value:0},h={value:new $e(0,+i)},c={value:new Je},f={value:Array.from({length:4},()=>new B)},u=w2(r,o,l,Bp(e),h,c,f);u.userData.companion=i;let a=i?{light:16777215,blue:12371669,deep:3755632,edge:16055039,base:4739951}:{light:8904186,blue:2327985,deep:1198706,edge:14087935,base:1390935};S2(n,u,a),T2(s,u,i);let d=Yi.map(y=>A2(n,y,u,a)),m=Yi.map(y=>E2(n,y,u)),_=C2(e,u),p=Op(e,t,s,d,m,c,f);function g(y,w,b=0,v=0,M=0,T=b,C){let R=vs(b),P=vs(T),A=l.value=vs(R-P),E=vs(v),I=hr(-1,xa(1,M)),D=y+(i?7:0),F=C?.weight||0;h.value.x=R+(1-R)*Gn(F*1.24),l.value*=1-F,t.position.x=t.rotation.y=0;let z=Ye(zt*R),U=Ye(zt*A),O=Gn((A-.054)/.946),V=Gn((A-.168)/.832);r.value.set(D*(4+1.2*i),P,Ot(E,.071*(C?.walk||0)+.206*(C?.run||0),F),I),o.value=w===0?0:Gn((Ye(D*1.47+.32*pt(D*.83))-.992)*125);let $=Ye(1.87*D),ie=Ot(-.105*E,-1.49,P)+A*(.036+.011*$);t.rotation.x=ie,t.position.z=-(1-R)*.105*E,t.position.y=Ot(1,1.03,P)+A*.011*$+.171*z+.073*U,t.rotation.z=.048*z-.059*U,s.rotation.x=-ie*.903-.041+.021*Ye(1.81*D)-.16*P*hr(-.42,xa(.53,e.rotation.x)),s.rotation.y=.16*I+.085*Ye(.7*D)*(1-E),s.rotation.x+=A*.045,s.rotation.y-=A*(.434+.068*Ye(D*.71)),s.rotation.z=-A*.039,s.position.y=1.642+.012*P,s.position.z=-.074*P;for(let se=0;se<2;se++){let re=d[se],{thigh:fe,knee:he,foot:ge,sign:J}=m[se],j=J>0;fe.rotation.y=ge.rotation.z=0,re.rotation.z=J*(Ot(.273,.148,P)+.045*Ye(2*D+J)+.08*Jp(I))+.048*I,re.rotation.x=Ot(-.15-.14*E+J*.22,-.102,P)+.039*pt(1.3*D+J),re.rotation.y=J>0?.28*(1-P):0,re.rotation.x=Ot(re.rotation.x,(j?.273:-.779)+.033*$,O)-z*(j?.156:.042),re.rotation.y=Ot(re.rotation.y,j?.443:-.43,O),re.rotation.z=Ot(re.rotation.z,(j?.281:-.309)+.042*pt(D*1.58),O)+J*(.236*U+.138*z),fe.rotation.x=Ot(J*.193,J*.038,P)+V*(j?.418:.127)+A*.025*$+z*(j?.237:.072),fe.rotation.z=A*J*.048,he.rotation.x=V*(j?-.899:-.155)-z*(j?.463:.172)-.11*U,fe.position.y=.977-.019*J*E*(1-P),fe.position.x=J*Ot(.043,.068,P),fe.position.z=0,ge.rotation.x=-fe.rotation.x-ie*(1-P)-1.109*P,ge.rotation.x=Ot(ge.rotation.x,(j?-.576:-.442)-.042*$,A),ge.rotation.y=-J*(.132+.12*A)}p(C,D,w);let Z=Gn((h.value.x-.11)/.67);_.scale.set(1-.76*Z,1-.57*Z,1-.35*Z),_.rotation.z=-.17*z,_.position.y=-.077*z,_.visible=h.value.x<.8}g(0,0);function x(y){return s.localToWorld(y.set(0,.044,-.029))}function S(){let y=s.getWorldQuaternion(new cn),w=Kp(0,0,-1).applyQuaternion(y);return Math.atan2(w.x,-w.z)}return{root:e,update:g,portraitCenter:x,faceAngle:S}}var{sin:Vt,cos:jn,abs:nS,PI:Zi,max:Qp,min:iS}=Math,kc=Zi*2,R2=(...i)=>new B(...i),Hn=2106161,Pu=4805223,fr=16776689,Oc=12963802;function P2(){let i=[],e=[],t=[],n=[];function s(h,c,f,u=!1){let a=i.length/3,d=u?h:h+1;for(let m=0;m<=c;m++)for(let _=0;_<d;_++){let[p,g,x,S,y=0]=f(_/h,m/c,_,m),w=new qe(S);if(i.push(p,g,x),e.push(w.r,w.g,w.b),n.push(y),m<c&&_<h){let b=a+m*d+_,v=a+m*d+(_+1)%d;t.push(b,v,b+d,v,v+d,b+d)}}}function r(h,c=0,f=9){s(f,h.length-1,(u,a,d,m)=>{let[_,p,g,x,S,y=0]=h[m];return[c+y+g*Vt(kc*u),p+x*jn(kc*u),_,S]},!0)}function o(h,c,f,u,a,d,m,_=8){s(_,5,(p,g)=>{let x=Zi*(g-.5);return[h+u*Vt(p*kc)*jn(x),c+a*jn(p*kc)*jn(x),f+d*Vt(x),m]},!0)}r([[-.344,.01,.015,.021,Hn],[-.246,.008,.075,.086,Oc],[-.12,0,.108,.124,fr],[.01,0,.127,.124,fr],[.191,.009,.088,.075,fr],[.322,.016,.042,.034,Oc],[.43,.014,.014,.013,Hn]],0,12),r([[-.913,.096,.004,.004,Hn],[-.835,.102,.043,.049,Hn],[-.742,.088,.028,.031,Hn],[-.621,.089,.029,.03,Hn],[-.491,.059,.031,.034,Hn],[-.344,.014,.036,.044,Hn],[-.243,.012,.047,.049,fr]]),r([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),o(0,.115,-.836,.044,.043,.073,fr),o(0,.148,-.845,.032,.015,.044,12657686);for(let h of[-1,1]){o(h*.041,.117,-.859,.009,.012,.013,Hn,6),r([[.156,-.02,.024,.025,Pu],[.323,-.038,.014,.013,Hn],[.551,-.047,.009,.009,Hn],[.597,-.044,.014,.014,Pu],[.648,-.051,.009,.009,Hn],[.941,-.063,.007,.008,Hn],[1.031,-.068,.001,.001,Pu,.022*h]],h*.034,5),s(7,12,(c,f)=>{let u=Vt(f*Zi),a=.065+.979*f,d=-.18-.072*Vt(f*Zi)+.149*f*f+c*(.312+.178*u-.148*f),m=.058+.041*u+.062*Vt(Zi*c)-.036*c-.089*f*f;return[h*a,m,d,c>.91?Oc:fr,.93]});for(let c=0;c<19;c++){let f=c/18,u=Qp(0,(f-.56)/.44),a=.111+.88*f,d=.006+.33*u,m=.046+.022*f+.015*u,_=.272+.14*Vt(Zi*f)-.151*u*u,p=-.025+.038*jn(Zi*f);s(3,6,(g,x)=>{let S=a+d*x+(g-.5)*m*1.58*(1-x**4),y=p+x*_-(g-.5)*d*.23,w=.059+.075*Vt(Zi*f)-.084*f*f-.049*x+.028*Vt(Zi*x)-.015*g+.009*Vt(4*c)*x;return[S*h,w,y,x<.25?Oc:c%3?Hn:3158852,1+.34*x]})}for(let c=0;c<4;c++)s(2,4,(f,u)=>[(.016+c*.024+.051*u+(f-.5)*.054*(1-u**4))*h,.075-.042*u+.024*Vt(Zi*u),.15+u*(.335-.033*c),u<.34?fr:Hn])}let l=new bt;return l.setAttribute("position",new nt(i,3)),l.setAttribute("color",new nt(e,3)),l.setAttribute("plume",new nt(n,1)),l.setIndex(t),l.computeVertexNormals(),l}function I2(i){let e=new Wo({vertexColors:!0,side:mt});return e.onBeforeCompile=t=>{t.uniforms.stamp=i,t.vertexShader=`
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
    `)},e}var Iu=[[112,172,2487,86,59,1.46,13,8],[42,135,2285,129,131,2.01,-12,5],[241,83,2023,70,162,2.66,11,6],[-202,68,1308,150,115,1.18,14,7],[-540,129,1050,153,138,2.66,-13,5],[-18,20,310,246,178,1.17,15,9],[39,82,135,280,310,2.36,-13,7],[-2090,56,-1530,235,180,3.48,14,7],[2370,41,1840,248,354,4.72,-12,6],[-75,74,-745,89,120,1.76,12,5],[1487,1587,-2642,121,64,1.38,14,8],[1408,1581,-2510,162,88,2.21,-13,5]];function em(i,e){let t=Iu.reduce((f,u)=>f+u[7],0),n=P2(),s={value:0},r=new Ti(new Float32Array(t*3),3);r.setUsage(ks),n.setAttribute("stroke",r);let o=new Fi(n,I2(s),t);o.name="\u4E91\u4E2D\u9E64",o.instanceMatrix.setUsage(ks),o.frustumCulled=!1,o.count=0,i.add(o);let l=new Jt,h=R2();function c(f,u,a){let d=0;s.value=f;for(let m=0;m<Iu.length;m++){let[_,p,g,x,S,y,w,b]=Iu[m],v=y+f*w/((x+S)*.5),M=_+x*jn(v),T=g+S*Vt(v);if(h.set(M,p,T).distanceToSquared(a.position)>530**2)continue;let C=Math.atan2(w*x*Vt(v),-w*S*jn(v));for(let R=0;R<b;R++){let P=R+m*8,A=Math.ceil(R/2),E=(R%2?1:-1)*A*(4.65+.67*jn(P*13))+.76*Vt(f*.93+P),I=A*(4.74+.95*Vt(1.25*P))+.38*Vt(f*.64+P),D=M+jn(C)*E+Vt(C)*I,F=T-Vt(C)*E+jn(C)*I,z=f*(8.88+.62*jn(P*3.1))+P*2.16,U=.06+.94*Rn.smoothstep(Vt(f*.84+P*.94),-.65,.09),O=Qp(p,e.ground(D,F)+29)+2.4*Vt(f*.5+P*.93)+.058*U*jn(z);l.position.set(D,O,F),l.rotation.set(.034*jn(f*.5+P*.93),C+.035*Vt(f*.94+P*.91),-.008*w+.054*Vt(f*.71+P),"YXZ"),l.scale.setScalar(1.028+.089*jn(P*5.7)),l.updateMatrix(),o.setMatrixAt(d,l.matrix),r.setXYZ(d,z,U,P),d++}}o.count=d,d&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}return{update:c}}var gi=`
${Ei}
vec4 airPath(vec3 direction,float range,float altitude){
  float height=max(abs(cameraPosition.y)+altitude-240.,0.);
  float density=exp(-height*.00054);
  float travel=max(.0,range-123.);
  float amount=1.-exp(-pow(travel*.000214,1.61)*(.195+.805*density));
  vec3 color=mix(vec3(.147,.297,.488),vec3(.492,.698,.891),smoothstep(460.,7090.,range));
  float alignment=max(.0,dot(direction,sunward));
  float haze=pow(alignment,4.);
  color*=skyFill;
  color=mix(color,mix(vec3(.256,.171,.296),vec3(.821,.474,.273),haze),.78*climate.z);
  color+=pow(max(.0,dot(direction,uSun)),5.)*vec3(.243,.206,.15)*keyLight;
  amount=1.-pow(1.-amount,1.+climate.z*.406+climate.w*.141);
  return vec4(color,max(amount,smoothstep(6900.,13200.,range)));
}
vec3 atmosphere(vec3 base,vec3 point){
  vec3 ray=point-cameraPosition;
  vec4 fog=airPath(normalize(ray),length(ray),point.y);
  return mix(base,fog.rgb,fog.a);
}
`,Jn=`
${Ei}
uniform sampler2D cloudShade;
uniform vec3 cloudOrigin;
float sunVisibility(vec3 p){
 if(cloudOrigin.z<=0.)return 1.;
 vec2 drift=uSun.xz/uSun.y;
 vec2 uv=(p.xz-p.y*drift-cloudOrigin.xy)*cloudOrigin.z+.5;
 float edge=smoothstep(.0,.124,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
 float shadow=textureLod(cloudShade,uv,0.).r;
 vec2 coord=(p.xz-cloudOrigin.xy)*cloudOrigin.z+.5;
 float relief=textureLod(cloudShade,coord,0.).g*2670.;
 float visible=smoothstep(-46.,8.,p.y-relief+9.);
 float projected=1.-.371*edge*shadow*(1.-smoothstep(756.,1320.,p.y));
 return projected*mix(.139,1.,visible);
}
`;var ao=20;function tm(i){let e=Array.from({length:ao},()=>new Je),t=Array.from({length:4},()=>new Je),n=new Float64Array(ao).fill(-100),s=[0,0];i.solePoints={value:t},i.footprints={value:e},i.tracks={value:0};let r=0,o=-1;function l(h,c,f){let u=h?.weight>.94&&t[c*2].w<=.94;for(let a=0;a<2;a++){let d=t[c*2+a];if(!h?.weight){d.w=0;continue}let m=h.feet[a],_=Math.sin(m.yaw),p=Math.cos(m.yaw);d.set(m.x+.045*_,m.y,m.z-.045*p,h.weight),!(m.stone||m.free||m.y>4&&m.y<698||h.phase!=="walk")&&(!u&&(h.steps===s[c]||h.stepSide!==m.sign)||(e[r].set(m.x,m.z,p,_),n[r]=f,r=(r+1)%ao))}s[c]=h?.steps||0}return(h,c)=>{if(o!==c?.transit){o=c?.transit,n.fill(-100),r=0;for(let u of t)u.w=0}l(c?.gait,0,h),l(c?.escort?.active?c.escort.gait:null,1,h);let f=0;for(let u=0;u<ao;u++){let a=1-Y(8,14,h-n[u]);if(!a){e[u].z=e[u].w=0;continue}f=u+1;let d=e[u],m=a/Math.max(1e-5,Math.hypot(d.z,d.w));d.z*=m,d.w*=m}i.tracks.value=f}}var nm=`
uniform vec4 footprints[${ao}];
uniform int tracks;
float impression(vec2 p){
  float strength=0.;
  for(int i=0;i<${ao};i++){
    if(i>=tracks)break;
    vec4 stamp=footprints[i];
    vec2 q=p-stamp.xy;
    if(dot(q,q)>.055)continue;
    float w=length(stamp.zw);
    if(w<.001)continue;
    vec2 dir=stamp.zw/w;
    vec2 uv=vec2(dot(q,dir),dot(q,vec2(dir.y,-dir.x)));
    vec2 heel=(uv+vec2(.0,.027))/vec2(.047,.052);
    vec2 toe=(uv-vec2(.0,.093))/vec2(.057,.092);
    float d=min(dot(toe,toe),dot(heel,heel));
    float sole=1.-smoothstep(.59,1.37,d);
    float border=smoothstep(.68,1.14,d)*(1.-smoothstep(1.19,2.26,d));
    float printDepth=(.76-.14*cos(uv.y*186.))*sole-.21*border;
    if(abs(printDepth*w)>abs(strength))strength=printDepth*w;
  }
  return strength;
}
`;var $i=358.5,ji=1766,qn=.996,dr=Math.cos(qn),pr=Math.sin(qn),nn=(i,e)=>(i-$i)*dr+(e-ji)*pr,Ln=(i,e)=>(e-ji)*dr-(i-$i)*pr,ys=(i,e)=>[$i+dr*i-pr*e,ji+pr*i+dr*e],_a=15.8,Vc=10.7,Gc=-.72,ya=i=>Gc+Vc*Math.sqrt(Math.max(0,1-(i/_a)**2)),_n=i=>8.35+3.96*Math.cos(Math.PI*Ce(Math.abs(i)/32)),fn=25.4,Wn=_n(21),bn=(i,e)=>Math.abs(i-$i)+Math.abs(e-ji)<83;function ba(i,e,t=0){if(!bn(i,e))return!1;let n=nn(i,e),s=Math.abs(Ln(i,e));return Math.abs(n)<35+t&&s<(n>18?5.6:3.64)+t}var Bc=i=>ya(i+.6)-2.78,im=(i,e)=>i<13.53&&e<=Bc(i)+1.59;function sm(i,e,t,n){if(!bn(i,e))return n;let s=nn(i,e),r=Math.abs(Ln(i,e)),o=Math.abs(s);if(r>20||o>42||im(o,t))return n;let l=Math.max(r-4.35,o-33.35),h=_n(s)+(o<22?2.52:1.62),c=Math.hypot(s-fn,r),f=Wn+12.3-2.43*Y(.5,4.1,c),u=Math.max(Math.abs(s-fn),r);return Math.max(n,h*(1-Y(0,9.4,l)),f*(1-Y(6.5,16.8,u)))}function Hc(i){if(!bn(i.x,i.z))return i.y;let e=Math.abs(nn(i.x,i.z)),t=Math.abs(Ln(i.x,i.z));return t>=14.5||!im(e,i.y)?i.y:Math.min(i.y,Bc(e)+1.61*Y(4.37,14.5,t))}function rm(i,e,t){if(!bn(i.x,i.z))return;let n=Math.abs(Ln(i.x,i.z));if(n>14.5)return;let s=nn(i.x,i.z),r=nn(t.x,t.z);if(!(Math.abs(Ln(t.x,t.z))<=4.37&&t.y<=Bc(Math.abs(r))+.05)){let u=Hc(i);i.y>u&&(i.y=u,e.y=Math.min(0,e.y));return}if(n>4.37)return;let l=(Math.max(1.05,Math.min(t.y,i.y))+2.78-Gc)/Vc,h=Math.max(Math.abs(r),_a*Math.sqrt(Math.max(0,1-l*l))-.6),c=Ce(s,-h,h)-s;if(c){i.x+=c*dr,i.z+=c*pr;let u=e.x*dr+e.z*pr;u*c<0&&(e.x-=u*dr,e.z-=u*pr)}let f=Bc(Math.abs(s+c));i.y>f&&(i.y=f,e.y=Math.min(0,e.y))}function om(i,e,t,n=0){if(!bn(i,t))return!1;let s=nn(i,t),r=Math.abs(Ln(i,t));return Math.abs(s-fn)<5.66&&r<5.66&&e>Wn+3.64&&e<Wn+9.7?!0:n>.01?s>21&&s<30&&r<4.63?e<Wn-.143:Math.abs(s)<32&&r<3.4&&e>ya(s)-.37&&e<_n(s)-.119:Math.abs(s)<32&&r<3.4&&e>ya(s)-.37&&e<_n(s)+1.34}var Wc=-23.02,am=4.264,Nu=[...[-1,1].flatMap(i=>[-1,1].map(e=>[fn+i*am,Wn+5.226,e*am,1.28])),...[-1,1].map(i=>[Wc,_n(Wc)+4.57,i*4.089,1.226])],Du=Nu.map(([i,e,t,n])=>{let[s,r]=ys(i,t);return[s,e-.915*n,r]}),L2=Du.map(i=>"vec3("+i.map(e=>e.toFixed(4)).join(",")+")").join(","),Lu=`vec2(${$i.toFixed(2)},${ji.toFixed(2)})`,lo=`
const vec3 coals[6]=vec3[6](${L2});
float lampPower(float t){
  return (1.-smoothstep(-.193,.162,climate.x))*(.946+.031*cos(t*3.1)+.022*sin(t*7.17));
}
vec3 warmStone(vec3 pos,vec3 n,float t){
  float lit=lampPower(t);
  if(lit<.001||distance(pos.xz,${Lu})>51.)return vec3(0.);
  float sum=0.;
  for(int i=0;i<6;i++){
    vec3 ray=coals[i]-pos;
    float d=dot(ray,ray);
    float cosine=max(dot(normalize(ray),n),0.);
    sum+=(.26+.74*cosine)*(1.-smoothstep(51.,367.,d))/(3.26+d);
  }
  return vec3(1.,.375,.089)*sum*lit*22.;
}
vec3 lampReflection(vec3 pos,vec3 view,vec3 n,float t){
  float lit=lampPower(t);
  if(lit<.001||distance(pos.xz,${Lu})>55.)return vec3(0.);
  vec3 dir=reflect(-view,n);
  float value=.0;
  for(int i=0;i<6;i++){
    vec3 gap=coals[i]-pos;
    float d=dot(gap,gap);
    float k=max(.0,dot(normalize(gap),dir));
    value+=(.014+1.23*pow(k,232.)+4.15*pow(k,1576.))*178./(87.+d);
  }
  value*=1.-smoothstep(36.,54.,distance(pos.xz,${Lu}));
  return vec3(1.,.331,.046)*lit*value;
}
`;function lm(i,e){let t=new Kt,n=new Ct(2,2);t.setAttribute("position",n.attributes.position),t.setIndex(n.index),t.setAttribute("wick",new Ti(new Float32Array(Du.flat()),3)),t.instanceCount=Du.length;let s=new et({uniforms:{tm:e.tm,climate:e.climate},transparent:!0,depthWrite:!1,blending:ki,vertexShader:`
    attribute vec3 wick;
    varying vec2 coord;
    varying float glow;
    uniform vec4 climate;
    uniform float tm;
    void main(){
      coord=position.xy;
      vec4 p=viewMatrix*vec4(wick,1.);
      float d=length(p.xyz);
      float night=1.-smoothstep(-.186,.139,climate.x);
      glow=night*(.973+.028*sin(1.72*wick.x+tm*5.336))*(1.-smoothstep(170.,520.,d))*smoothstep(.65,2.61,d);
      p.xyz-=normalize(p.xyz)*.518;
      p.xy+=coord*3.23;
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    varying vec2 coord;
    varying float glow;
    void main(){
      float r=length(coord);
      float halo=exp(-6.62*r)+.069*exp(-2.8*r);
      float core=exp(-88.*r*r);
      gl_FragColor=vec4((halo*vec3(.941,.247,.03)+core*vec3(3.62,1.43,.219))*(1.-smoothstep(.62,1.,r)),glow);
    }`}),r=new Qe(t,s);return r.frustumCulled=!1,r.renderOrder=9,r.name="\u6843\u6EAA\u706F\u706B",i.add(r),r}var D2=`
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
}`,N2=`
${gi}
${Jn}
${In}
${Lc}
${lo}
uniform vec3 rider;
uniform float tm;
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
  // A low, sideways orbit often runs exactly through a baluster.
  // Open the foreground rail on that side only. Preserve the sill,
  // opposite row and the full geometry in the shadow and reflection passes.
  if(solePoints[0].w>.28&&abs(p.z)>2.05&&cameraPosition.y>.0){
    vec3 arm=cameraPosition-rider-vec3(0.,1.,0.);
    vec3 rel=wp-rider-vec3(0.,1.,0.);
    float zEye=dot(cameraPosition.xz-vec2(${$i},${ji}.),vec2(${-Math.sin(qn)},${Math.cos(qn)}));
    float deckY=p.x<21.?8.35+3.96*cos(.09817477*min(32.,abs(p.x))):${Wn};
    if(p.y>deckY+.184&&zEye*sign(p.z)>2.12&&dot(rel,arm)>0.&&
        length(rel-arm*clamp(dot(rel,arm)/max(.001,dot(arm,arm)),.0,1.))<2.91)discard;
  }
  vec3 n=normalize(nor)*(gl_FrontFacing?1.:-1.);
  vec3 sun=uSun;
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
  vec3 finalColor=c*(ambient*skyFill+diffuse*keyLight)+keyLight*shine*mix(vec3(.17),vec3(.046),stone);
  finalColor+=c*warmStone(wp,n,tm);
  finalColor*=bootShade(wp);
  if(kind>2.5&&kind<3.5)finalColor+=c*(1.18+2.173*lampPower(tm));
  gl_FragColor=vec4(atmosphere(finalColor,wp),1.);
}`,um=Math.PI*2,Ma=(i,e,t)=>new B(i,e,t),Qn=(i,e=0,t=1)=>[...new qe(i).multiplyScalar(t).toArray(),e],wa=(i,e)=>i.map((t,n)=>n<3?t*e:t),qc=Qn(10065805,1),Kn=Qn(7766406),_s=Qn(14143150),ai=Qn(12500142),Ji=Qn(11487024,2),Fu=Qn(13126445,2),mr=Qn(5516840,2),Ki=Qn(2178117,2),F2=Qn(4482413,2),cm=Qn(7117211,2),Dt=Qn(15250518,2),U2=Qn(15952934,3),Sa=Qn(2397323,2),z2=Qn(1195328,2);function hm(){let i=[],e=[];function t(c,f,u,a){i.push(...c,...f,...u),e.push(...a,...a,...a)}function n(c,f,u,a,d){t(c,f,u,d),t(u,a,c,d)}function s(c,f,u,a,d,m,_){let p=c-a/2,g=c+a/2,x=u-m/2,S=u+m/2,y=f-d/2,w=f+d/2,b=[p,y,x],v=[g,y,x],M=[g,y,S],T=[p,y,S],C=[p,w,x],R=[g,w,x],P=[g,w,S],A=[p,w,S];n(b,v,M,T,_),n(C,R,P,A,_),n(b,C,R,v,_),n(v,R,P,M,_),n(M,P,A,T,_),n(T,A,C,b,_)}function r(c,f,u,a,d=u,m=8){let _=Ma(...f).sub(Ma(...c)).normalize(),p=_.clone().cross(Math.abs(_.z)<.913?Ma(0,0,1):Ma(1,0,0)).normalize(),g=p.clone().cross(_);function x(w,b,v){let M=(w+.5)/m*um;return Ma(...b).addScaledVector(p,v*Math.cos(M)).addScaledVector(g,v*Math.sin(M)).toArray()}let S=x(0,c,u),y=x(0,f,d);for(let w=1;w<=m;w++){let b=x(w,c,u),v=x(w,f,d);n(S,y,v,b,a),w>1&&w<m&&(t(x(0,c,u),S,b,a),t(x(0,f,d),y,v,a)),S=b,y=v}}let o=(c,f,u,a,d,m,_=d,p)=>r([c,f,u],[c,f+a,u],d,m,_,p);function l(){let c=new bt;return c.setAttribute("position",new nt(i,3)),c.setAttribute("paint",new nt(e,4)),c.computeVertexNormals(),c.computeBoundingSphere(),c}function h(c,f,u,a){for(let d of[c,f,u,u,a,c])i.push(...d.p),e.push(...d.col)}return{tri:t,square:n,block:s,rod:r,post:o,finish:l,banner:h}}function k2(i,e){let{square:t,block:n,post:s,rod:r}=i,o=_t(20170318),l=(f,u,a)=>[Math.sin(f)*(_a+u),Gc+Math.cos(f)*(Vc+u),a],h=43,c=Math.PI/h;for(let f=0;f<h;f++){let u=-Math.PI/2+c*f,a=u+c,d=u+.00118,m=a-.00118,_=f===Math.floor(h/2),p=wa(ai,.77+.35*o()),g=_?1.54:.921;for(let x of[1,-1]){let S=x*2.72,y=x*(_?3.12:2.905+.047*o()),w=b=>{let[v]=l(b,0,S);return[v,_n(v)-.15,S]};t(l(u,0,S),l(a,0,S),w(a),w(u),qc),t(l(d,-.035,y),l(m,-.035,y),l(m,g,y),l(d,g,y),_?_s:p),t(l(d,g,S),l(m,g,S),l(m,g,y),l(d,g,y),ai),t(l(d,0,S),l(m,0,S),l(m,-.035,y),l(d,-.035,y),p);for(let b of[d,m])t(l(b,0,S),l(b,g,S),l(b,g,y),l(b,-.035,y),Kn);e.rod(l(u,1.037,x*2.783),l(a,1.037,x*2.783),.109,_s,.109,6)}t(l(u,.018,-2.725),l(a,.018,-2.725),l(a,.018,2.725),l(u,.018,2.725),Kn);for(let x=-2;x<=2;x++){let S=x*1.09-.534,y=S+1.068;e.square(l(d,0,S),l(m,0,S),l(m,0,y),l(d,0,y),wa(p,.64+.15*o()))}}for(let f of[-1,1]){for(let u=_a;u<32-.001;){let a=Math.min(32,u+1.25);for(let d of[-2.72,2.72])t([u*f,-2.6,d],[a*f,-2.6,d],[a*f,_n(a)-.14,d],[u*f,_n(u)-.14,d],qc);u=a}n(f*23.9,-1.21,0,16.2,1.56,5.42,Kn);for(let u of[-1,1]){let a=f*18.42,d=u*2.78;n(a,1.04,d,2.56,4.98,1.67,qc),n(a,3.68,d,2.8,.34,1.962,ai),n(a,3.97,d,2.42,.25,1.63,Kn),n(a,4.176,d,2.11,.19,1.36,_s);for(let m=0;m<5;m++)e.block(a,.05+.51*m,d,2.596,.464,1.704,wa(Kn,.84+o()*.41))}}for(let f of[-1,1]){for(let[u,a,d,m]of[[.69,3.09,.19,Kn],[.602,3.24,.08,_s],[.501,3.31,.06,z2],[.301,3.36,.11,Dt],[.21,3.465,.15,Sa]])r([0,10.81,a*f],[0,10.81,(a+d)*f],u,m,u*.94,12);for(let u of[-1,1])for(let a=0;a<3;a++){let d=10.362+a*.281;r([u*.43,d,3.041*f],[u*(1.82+.45*a),d+.615,3.041*f],.151,_s,.049,6)}}for(let f=-64;f<42;f++){let u=f*.5,a=u+.5,d=_n(u+.25);n(u+.25,d-.245,0,.503,.441,5.86,wa(ai,.84+o()*.18));for(let m of[-1,1]){let _=2.93*m,p=(g,x,S)=>[g,_n(g)+x,_+S*m];t(p(u,-.45,.115),p(a,-.45,.115),p(a,-.15,.115),p(u,-.15,.115),Kn),t(p(u,-.15,.115),p(a,-.15,.115),p(a,-.15,-.31),p(u,-.15,-.31),ai),t(p(u,-.45,.115),p(a,-.45,.115),p(a,-.45,-.31),p(u,-.45,-.31),Kn),t(p(u,-.19,-.09),p(a,-.19,-.09),p(a,.18,-.09),p(u,.18,-.09),ai),t(p(u,.18,-.09),p(a,.18,-.09),p(a,.18,-.71),p(u,.18,-.71),_s),t(p(u,.18,-.71),p(a,.18,-.71),p(a,-.21,-.71),p(u,-.21,-.71),Kn)}}for(let f of[-1,1]){let u=f*2.567;for(let a=0;a<=22;a++){let d=-31.5+52.5*a/22,m=_n(d);if(n(d,m+.654,u,.362,1.371,.367,ai),n(d,m+1.364,u,.478,.132,.478,Kn),s(d,m+1.431,u,.177,.205,_s,.147),s(d,m+1.6,u,.21,.139,ai,.016),a===22)break;let _=d+52.5/22,p=_n(_),g=(x,S,y)=>r([d,m+x,u],[_,p+x,u],S,y,S,4);g(1.146,.154,_s),g(.421,.115,ai);for(let x=1;x<=4;x++){let S=x*.2,y=d+(_-d)*S,w=m+(p-m)*S;e.block(y,w+.77,u,.108,.689,.173,ai),e.block(y,w+.767,u,.213,.211,.202,Kn)}}}}function O2(i,e,t,n,s,r=1){let o=(l,h,c,f,u,a=8)=>i.post(t,n-h*r,s,(h-l)*r,c*r,u,f*r,a);o(0,.43,.019,.02,Dt),o(.39,.57,.311,.061,Ki),o(.54,.6,.264,.264,Dt),o(.6,.749,.311,.213,Fu),o(.741,1.09,.314,.314,U2),o(1.08,1.238,.199,.314,Fu),o(1.239,1.31,.223,.223,Dt),o(1.3,1.4,.026,.186,Ki);for(let l=0;l<8;l++){let h=(l+.5)*um/8,c=Math.sin(h)*r,f=Math.cos(h)*r,u=(a,d)=>[t+d*c,n-a*r,s+d*f];e.rod(u(.603,.221),u(.76,.316),.014,Dt,.015,4),e.rod(u(.76,.316),u(1.08,.316),.016,Dt,.016,4),e.rod(u(1.08,.316),u(1.216,.22),.016,Dt,.014,4)}for(let l of[-1,0,1]){let h=(m,_)=>[t+r*m,n-r*_,s+l*.036*r],c=(m,_,p)=>({p:h(m,_),col:[...Fu.slice(0,3),4+p*r]}),f=c(-.047,1.38,0),u=c(.047,1.38,0),a=c(.069+l*.071,1.988-l*.061,.77),d=c(-.051+l*.071,1.991-l*.061,.77);e.banner(f,u,a,d)}}function B2(i,e){let{square:t,block:n,post:s,rod:r}=i,o=fn,l=Wn,h=_t(6312);n(o,l*.5-1,0,8.75,l+1.6,8.39,qc),n(o,l-.56,0,9,.41,8.61,Kn),n(o,l-.192,0,9.12,.361,8.821,ai);for(let f=0;f<7;f++)n(o+4.54+.46*f,l-.528-.183*f,0,.496,.754,5.436,ai);for(let f of[-1,1]){for(let m of[-1,1]){let _=o+f*3.039,p=m*3.039;n(_,l+.132,p,.932,.29,.93,ai),s(_,l+.21,p,.311,.486,Kn,.342),s(_,l+.489,p,.158,.335,_s,.41),s(_,l+.63,p,4.18,.269,Ji,.219,12);for(let[g,x]of[[.697,.14],[.919,.054],[3.46,.09],[3.937,.049],[4.071,.128]])s(_,l+g,p,x,.279,Dt,.278,12);for(let g=0;g<3;g++){let x=3.962+g*.241;n(_+f*g*.25,l+x,p+m*g*.25,.946+g*.4,.25,.4,mr),n(_+f*g*.25,l+x+.052,p+m*g*.25,.47,.245,.9+g*.4,g===1?Sa:Ji),e.block(_+f*g*.25,l+x+.122,p+m*g*.25,.959+g*.4,.063,.43,Dt)}for(let[g,x]of[[-f,0],[0,-m],[f,0],[0,m]]){let S=g*f+x*m<0?1.265:1.496,y=[_+g*S,l+4.358,p+x*S];r([_,l+3.396,p],y,.135,Ji,.181,6),e.rod([_,l+3.287,p],[y[0],l+4.24,y[2]],.041,Dt,.052,6)}for(let g=0;g<4;g++){let x=o+f*(2.91+.287*g),S=m*(2.919+.287*g);r([x,l+4.397+g*.061,S],[x+f*.831,l+4.895+g*.149,S+m*.831],.101,mr,.076)}}for(let m=0;m<2;m++){let _=(p,g,x,S,y,w=3.04)=>{m?n(o+w*f,l+p,0,S,x,g,y):n(o,l+p,w*f,g,x,S,y)};_(4.339,8.6,.474,.34,mr),_(4.178,7.81,.276,.378,Sa),_(4.005,7.998,.061,.381,Dt),_(4.411,7.655,.062,.388,Dt),_(4.618,9.772,.228,.419,Ji,4.134);for(let p=-5;p<=5;p++){let g=o+(m?f*3.047:p*.437),x=m?p*.437:f*3.047;e.block(g,l+4.199,x,m?.399:.165,.163,m?.165:.399,Dt)}_(6.459,4.116,1.567,.209,Ki,1.956),_(6.832,4.62,.209,.314,Ji,1.956),_(6.155,4.213,.074,.243,Dt,1.956);for(let p=-6;p<=6;p++){let g=o+(m?f*2.06:p*.317),x=m?p*.317:f*2.06;e.block(g,l+6.449,x,m?.111:.054,.65,m?.051:.119,Dt)}}let u=3.172*f;n(o,l+.526,u,6.14,.176,.806,mr),n(o,l+1.109,u+.168*f,6.11,.156,.223,Ji);for(let m=-6;m<=6;m++){let _=o+m*.436;n(_,l+.808,u+.168*f,.086,.532,.125,Ji),m%4===0&&n(_,l+.236,u,.397,.507,.48,Ji)}let a=Wc,d=_n(a);s(a,d,2.633*f,.811,.364,Kn,.243),s(a,d+.731,2.633*f,4.239,.163,mr,.108),s(a,d+4.872,2.633*f,.506,.192,Dt,.024),r([a,d+4.59,1.81*f],[a,d+4.59,4.531*f],.127,Ji,.119,4),r([a,d+3.669,2.633*f],[a,d+4.59,3.671*f],.083,mr,.086,4)}function c(f,u,a,d,m,_){let p=(x,S,y,w=0)=>{let b=f*y,v=b*S,M=[b,v,-b,-v][x],T=[v,-b,-v,b][x],C=y**3*(S*S*.24+.76*S**4);return[o+M,l+u+a*(1-y)**2+d*C+w,T]},g=m?9:7;for(let x=0;x<4;x++){for(let b=0;b<g;b++){let v=m?.016:.299,M=v+(1-v)*b/g,T=v+(1-v)*(b+1)/g;for(let C=0;C<_;C++){let R=-1+C*2/_,P=R+2/_;t(p(x,R,M),p(x,P,M),p(x,P,T),p(x,R,T),wa(F2,.866+.213*h())),e.square(p(x,R,M,-.247),p(x,P,M,-.247),p(x,P,T,-.247),p(x,R,T,-.247),mr);for(let A of[-1,1]){let E=.247/_*A;e.square(p(x,R+E,M),p(x,R,M,.103*M),p(x,R,T,.103*T),p(x,R+E,T),cm)}b===g-1&&(t(p(x,R,1,-.247),p(x,P,1,-.247),p(x,P,1),p(x,R,1),Ki),e.rod(p(x,R,1,-.111),p(x,R,1.013,-.111),.102,cm,.088),e.rod(p(x,R,1.013,-.111),p(x,R,1.016,-.111),.044,Dt,.044),r(p(x,R,1,-.238),p(x,P,1,-.238),.047,Dt,.047,4))}r(p(x,1,M,.071),p(x,1,T,.071),.174,Ki,.175),e.rod(p(x,1,M,.235),p(x,1,T,.235),.06,Dt,.06,6)}for(let b=0;b<=6;b++){let v=b/3-1;for(let M=0;M<3;M++){let T=.54+.153*M;r(p(x,v,T,-.291),p(x,v,T+.153,-.291),.098,Ji,.085,4)}}let S=p(x,1,1,.071),y=p(x,1,1.059,.212),w=p(x,1,1.097,.678);if(r(S,y,.177,Ki,.17),r(y,w,.164,Ki,.019),e.rod(p(x,1,1,.257),p(x,1,1.061,.36),.068,Dt,.051),e.rod(p(x,1,1.061,.36),w,.049,Dt,.033),!m){let[b,v,M]=p(x,1,.987,-.24);e.post(b,v-.37,M,.38,.019,Dt),e.post(b,v-.72,M,.39,.193,Dt,.067),e.post(b,v-.719,M,.093,.235,Ki,.176),e.post(b,v-.891,M,.22,.032,Dt),e.post(b,v-1.252,M,.36,.015,Sa,.075,6)}}}c(5.365,4.986,3.08,1.173,!1,31),c(3.648,7.353,2.237,.862,!0,23);for(let[f,u,a,d,m]of[[9.196,.264,.611,.421,Ki],[9.46,.191,.421,.371,Dt],[9.651,.273,.41,.48,Sa],[9.924,.361,.48,.121,Dt],[10.261,.322,.124,.205,Ki],[10.577,.86,.159,.018,Dt]])s(o,l+f,0,u,a,m,d,12)}function V2(){let i=hm(),e=hm();k2(i,e),B2(i,e);for(let t of Nu)O2(i,e,...t);return[i.finish(),e.finish()]}function fm(i,e){let t=new et({uniforms:e,vertexShader:D2,fragmentShader:N2,side:mt}),[n,s]=V2().map(o=>{let l=Gs(new Qe(o,t));return l.rotation.y=-qn,l.name="\u6843\u6EAA\u6E21",l.position.set($i,0,ji),i.add(l),l}),r=lm(i,e);return o=>{let l=o.position,h=(l.x-$i)**2+(l.z-ji)**2+l.y**2;r.visible=h<534**2&&e.climate.value.x<.16,s.visible=h<320**2,n.visible=h<3180**2}}var Uu=new WeakMap;function G2(i){if(Uu.has(i))return Uu.get(i);let e=new Set,t=new Ui,n=new rt,s=i.onBeforeRender;return i.onBeforeRender=function(r,o,l,h){s.call(this,r,o,l,h),t.setFromProjectionMatrix(n.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse));for(let c of e)c(l,t)},Uu.set(i,e),e}function Hs(i,e,t){let n=G2(i),s=[],r=!0;function o(l,h){if(!l.layers.test(e.layers))return;for(let f of s){let u=h.intersectsBox(f.box);u!==f.shown&&(f.shown=u,r=!0)}if(!r)return;r=!1;let c=0;for(let f of s)f.shown&&(t.array.set(f.points,c),c+=f.points.length);e.geometry.instanceCount=c/t.stride,e.visible=c>0,c&&(t.clearUpdateRanges(),t.addUpdateRange(0,c),t.needsUpdate=!0)}return n.add(o),{reset(){return r=!0,s.length=0,s},dispose(){n.delete(o),s.length=0}}}var Ta=[{x:252,z:-1656,inward:1,width:9.2,origin:1.4,steps:[[0,12,43],[20,32,84],[40,52,127]],rise:6.4},{x:-2616,z:-1616,inward:-1,width:13.9,origin:-1.3,steps:[[0,16,96],[24,40,159],[52,68,218]],rise:12.6}];var{sin:Qi,cos:Aa}=Math,Ws=(i,e)=>i.z+i.width*(.27*Qi(e*.088+i.origin)+.14*Qi(e*.168+i.origin)),Xc=(i,e)=>i.width*(.902+.119*Aa(e*.203-i.origin)+.077*Qi(e*.42));function co(i,e,t=1){for(let n of Ta){if(Math.abs(e-n.z)>40+t)continue;let s=(i-n.x)*n.inward;if(!(s<-9-t||s>n.steps.at(-1)[1]+36+t)&&Math.abs(e-Ws(n,s))<Xc(n,s)+t)return!0}return!1}function W2(){let e=new Uint8Array(65536),t=_t(32881),n=[4,8,16,32,64,128].map(r=>{let o=Float32Array.from({length:r*r},()=>t()-.5),l=(h,c)=>o[h%r+r*(c%r)];return(h,c)=>{let f=h*r/256,u=c*r/256,a=Math.floor(f),d=Math.floor(u),m=Y(0,1,f-a),_=Y(0,1,u-d);return(l(a,d)*(1-m)+l(a+1,d)*m)*(1-_)+(l(a,d+1)*(1-m)+l(a+1,d+1)*m)*_}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){let l=.5;for(let h=0;h<6;h++)l+=n[h](o,r)*.723*.793**h;e[o+r*256]=Math.min(255,Math.max(0,l*255))}let s=new Ut(e,256,256,yn);return s.wrapS=s.wrapT=Ht,s.generateMipmaps=!0,s.minFilter=Wt,s.magFilter=dt,s.needsUpdate=!0,s}var dm=(i,e)=>.68*Qi(i*8+e)+.43*Aa(i*18.6-e)+1.05*Qi(e*.4+3.4*i);function q2(i){let e=[],t=[],n=[],s=[],r=(l,h,c)=>{let f=e.length/3;for(let u=0;u<=h;u++)for(let a=0;a<=l;a++){let d=a/l*2-1,m=u/h,[_,p,g,x,S,y,w,b]=c(d,m);if(e.push(i.x+_*i.inward,p,g),t.push(d,m,x,S),n.push(y,w,b,i.inward),a<l&&u<h){let v=f+a+(l+1)*u,M=v+l+1;s.push(v,M,v+1,v+1,M,M+1)}}};for(let l=0;l<i.steps.length;l++){let[h,c,f]=i.steps[l],u=l?i.steps[l-1][2]+.94:0,a=l===i.steps.length-1,d=a?c+38:i.steps[l+1][0],m=f-u,_=l*.43+i.origin*.86;r(60,30,(p,g)=>{let x=d+(c-d-.47)*g+dm(p,_)*g,S=Ws(i,x)+p*Xc(i,x)*1.16,y=f+(a?i.rise:1)*(1-g)+.272*Qi(7*p+g*11)+.197*Aa(p*13.4-g*8);return[x,y,S,1,(d-c)*.23,a?0:1,_,0]});for(let p=0;p<3;p++)r(95,53,(g,x)=>{let S=g*11+_+.35*p,y=.44*Qi(S*2.15)+.55*Aa(S*1.454)+.33*Qi(S*4.419),w=(1+.021*p)*(1+.03*x+.124*x*x),b=c+dm(g,_)*(1-.43*x)-x*(c-h+1.53+p*1.67+y*1.083),v=Ws(i,c)+(Ws(i,h)-Ws(i,c))*x+Xc(i,c)*g*w+.53*Qi(x*6.8+S)*x,M=f-(m+1.2)*x*x+.278*Qi(7*g+(1-x)*11)+.192*Aa(g*13.4-8);return[b,M,v,p===0?0:2,Math.sqrt(2*m/9.81),1-p*.224,_+p*.193,y]});l===0&&r(69,33,(p,g)=>[h+4-g*36,.021,Ws(i,h)+p*i.width*1.86,3,1,1,_,0])}let o=new bt;return o.setAttribute("position",new nt(e,3)),o.setAttribute("channel",new nt(t,4)),o.setAttribute("flow",new nt(n,4)),o.setIndex(s),o.computeBoundingSphere(),o}var X2=`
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
`,Y2=`
${gi}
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
  gl_FragColor=vec4(atmosphere(c*surfaceLight,local),visible);
}
`;function pm(i,e){let t=new et({uniforms:{...i.userData.weather,tm:e.tm,weather:e.weather,foamMap:{value:W2()}},vertexShader:X2,fragmentShader:Y2,side:mt,transparent:!0,depthWrite:!1,forceSinglePass:!0});for(let n of Ta){let s=new Qe(q2(n),t);s.name="\u98DE\u7011",s.renderOrder=5,i.add(s),Z2(i,n,t.uniforms)}}function mm(i,e,t,n,s){for(let r of Ta){if(Math.abs(t-r.z)>n+40||Math.abs(e-r.x)>n+101)continue;let o=_t(442905);for(let l=0;l<r.steps.length;l++){let[h,c,f]=r.steps[l],u=l?r.steps[l-1][2]+.9:0;for(let a=0;a<175;a++){let d=o(),m=o()<.5?1:-1,_,p,g,x=.67+o()**1.45*2.93;d<.345?(g=(.735+.729*o())*m,_=c-2.8+o()*6.1,p=f-x*(.24+.66*o())):d<.81?(g=(.881+.614*o())*m,_=h+(c-h)*o(),p=u+(f-u)*((_-h)/(c-h))**1.15):(g=(.23+1.25*o())*m,_=h-2-7*o(),p=u-x*(.51+.45*o()));let S=r.x+_*r.inward,y=Ws(r,_)+g*Xc(r,_),w=.92+.876*o(),b=.64+.775*o(),v=.5+.42*o(),M=o(),T=o()*.81;if(S<e||y<t||S>=e+n||y>=t+n)continue;let C=i.height(S,y);if(p-C>x*.48)continue;let R=d<.81?x*1.01:0,P=Math.min(p-.382*x,C-.13*x);s.push(S+R*r.inward,P,y,M,w*x*1.19,b*x,v*x*1.41,T*.63),d<.81&&x>1.6&&s.push(S+(R+x*.24)*r.inward,P-b*x,y,T,w*x*1.075,b*x*1.56,v*x*1.62,M*.26)}}}}function Z2(i,e,t){let n=new Kt,s=new Ct(1,1);n.setAttribute("position",s.attributes.position),n.setIndex(s.index);let r=[],o=_t(7331);for(let c=0;c<e.steps.length;c++){let f=e.steps[c][0],u=c?e.steps[c-1][2]+1.15:.35;for(let a=0;a<62;a++)r.push(e.x+e.inward*(f-2-o()*2),u,Ws(e,f)+(o()-.5)*e.width*1.98,o())}n.setAttribute("base",new Ti(new Float32Array(r),4)),n.instanceCount=r.length/4;let l=new et({uniforms:t,side:mt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
     uniform vec3 surfaceLight;
     uniform float tm;
     varying vec4 f;
     void main(){
       float n=texture2D(foamMap,f.xy*.43+f.z*6.-vec2(.0,tm*.13)).r;
       float alpha=1.-smoothstep(.073,.489,length(f.xy)+.23*(n-.51));
       gl_FragColor=vec4(vec3(.683,.861,.974)*surfaceLight,f.w*alpha*.149*(.46+n));
     }`}),h=new Qe(n,l);n.boundingSphere=new si(new B(e.x,98,e.z),195),h.renderOrder=6,i.add(h)}function gm(i){let e=0;for(let t of Ta){let n=Math.hypot(i.x-t.x-t.inward*22,i.z-t.z,.76*(i.y-55));e=Math.max(e,1-Y(8,198,n))}return e}var $2=`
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
`,j2=`
${gi}
${Jn}
${In}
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
  float light=max(0.,dot(n,uSun))*occ.r*occ.g*sunVisibility(p);
  float penumbra=contactShadow(worldPoint,.000196);
  float ao=mix(.67,1.,smoothstep(-.3,.75,strata.y))*(.7+.51*det.g);
  float shade=texture2D(treeCover,map).r;
  vec3 sky=vec3(.26,.363,.551)*(.77+.23*n.y);
  vec3 color=base*base*ao*(sky*skyFill+keyLight*vec3(1.343,1.201,.934)*light*(.1+.9*penumbra));
  color*=1.-shade*.41;
  color*=mix(vec3(.541,.613,.715),vec3(1.),smoothstep(1.,83.,p.y));
  if(p.y<0.)color=mix(color,surfaceLight*vec3(.011,.224,.22),1.-exp(p.y*.813));
  gl_FragColor=vec4(atmosphere(color,p),1.);
}
`,zu=[[224,12,1224,2,18200],[80,12,389,1,17300],[32,14,152,1,14300],[12,16,52,1,18600]];function J2(i,e,t,n){let[s,r]=zu[e],o=_t(Math.imul(t,1748741)^Math.imul(n,531149)^Math.imul(71372,e+1)),l=[],{height:h}=i;for(let c=0;c<r*r;c++){let f=(t+(c%r+o())/r)*s,u=(n+(Math.floor(c/r)+o())/r)*s,a=h(f,u);if(a<-1.08||a>794)continue;let d=i.slope(f,u),m=1-Y(.6,4.8,a),_=.5+.26*Math.sin(f*.117+u*.158)+.24*Math.sin(u*.051-f*.037),p=Y(.373,1.09,d),g=Y(.119,.674,d),x=e===0,S=Y(.65,1.68,d),y=x?p*(.39+.731*_):e===1?(.327*g+.34*m)*(.38+.71*_)*(1-.97*p):e===2?(.21*g+.5*m+.012)*(1-.91*p)*(.38+1.04*_):(.1+.65*m+.15*g)*(.2+1.17*_)*(1-.9*p);if(o()>y)continue;let w=x?(5.7+9.89*o())*(.58+.51*p+.215*S):e===1?(.63+2.449*o())*(.52+.53*g+.291*S):e===2?.12+.54*o()**1.6:.021+.133*o()**1.5,b=Math.atan2(h(f,u+3)-h(f,u-3),h(f+3,u)-h(f-3,u)),v=1+Math.floor(3.1*o());for(let M=0;M<v;M++){let T=w*1.46*M,C=b+1.574+(o()-.5)*1.47,R=f+T*Math.cos(C),P=u+T*Math.sin(C),A=h(R,P),E=w*(M===0?1:.311+.62*o())*(x?.39+.61*Y(3,45,A):1),I=E*(x?.367+.349*o():.4+.392*o()+p*.14),D=E*(x?.61+.34*o():.537+.486*o()),F=E*(x?.871+1.11*o():.823+.673*o());!x&&e>0&&i.slope(R,P)>.95+o()*.16||co(R,P,E*.29)||ba(R,P,E*.58)||l.push(R,A-I*(x?.41+.29*o():.26+.43*o()),P,o(),D,I,F,b+(o()-.5)*(x?.63:1.3))}}return e===1&&mm(i,t*s,n*s,s,l),new Float32Array(l)}function K2(i,e){let t=[];for(let n=0;n<i.length;n+=256){let s=i.subarray(n,n+256),r=new hn,{min:o,max:l}=r;for(let h=0;h<s.length;h+=8){let c=s[h],f=s[h+1],u=s[h+2],a=1.94*Math.max(s[h+4],s[h+6])+.14,d=3.21*s[h+5]+(e===0?3.8*a:.05);o.x=Math.min(o.x,c-a),l.x=Math.max(l.x,c+a),o.y=Math.min(o.y,f-d),l.y=Math.max(l.y,f+d),o.z=Math.min(o.z,u-a),l.z=Math.max(l.z,u+a)}t.push({box:r,points:s,shown:!1})}return t}function Q2(i,e,t,n,s){let[r,,o,l,h]=zu[n],c=new Go(1,l),f=c.attributes.position;for(let w=0;w<f.count;w++){let b=f.getX(w),v=f.getY(w),M=f.getZ(w),T=n===0?5.9:4,R=1+(1/Math.pow(Math.abs(b)**T+Math.abs(v)**T+Math.abs(M)**T,1/T)-1)*(n===3?.44:n===0?.882:.698);f.setXYZ(w,b*R,v*R,M*R)}c.computeVertexNormals();let u=new Kt;u.setAttribute("position",f),u.setAttribute("normal",c.attributes.normal);let a=new Un(new Float32Array(h*8),8);a.setUsage(ms),u.setAttribute("site",new Zt(a,4,0)),u.setAttribute("axis",new Zt(a,4,4));let d={value:1},m=new et({defines:n===0?{OUTCROP:1}:{},uniforms:{...t,reach:d},vertexShader:$2,fragmentShader:n===0?s:j2}),_=Gs(new Qe(u,m));_.name="\u5CA9\u5C42"+n,_.frustumCulled=!1,_.visible=!1,i.add(_);let p=new Map;if(n<3){let w=e.stones;e.stones=(b,v,M)=>{w?.(b,v,M);let T=[110,32,13][n];for(let C=Math.floor((b-T)/r);C<=Math.floor((b+T)/r);C++)for(let R=Math.floor((v-T)/r);R<=Math.floor((v+T)/r);R++){let P=p.get(C+":"+R)?.array;if(P)for(let A=0;A<P.length;A+=8){let E=P[A+1],I=P[A+5];if(I<.227)continue;let D=Math.max(P[A+4],P[A+6])*1.41+6,F=P[A],z=P[A+2];if(Math.abs(b-F)>D||Math.abs(v-z)>D||n===0&&e.height(F,z)<.78)continue;let U=n===0?.935:1.03;M(F,z,U*P[A+4],U*P[A+6],P[A+7],E-I,E+I*(n===0?1.08:1.1))}}}}let g=-1,x=Hs(i,_,a),S=new B(2e6,2e6,2e6);function y(w,b){let v=w.position,M=Math.min(r*.46,o*.061);if(g===b&&v.distanceToSquared(S)<M**2)return;let{x:T,y:C,z:R}=S.copy(v);g=b;let P=d.value=o*[.53,.87,1.147][b],A=Math.ceil(P/r)+1,E=Math.floor(T/r),I=Math.floor(R/r),D=[];for(let U=I-A;U<=I+A;U++)for(let O=E-A;O<=E+A;O++){let V=(O+.5)*r,$=(U+.5)*r;if((V-T)**2+($-R)**2>(P+r*.87)**2)continue;let ie=e.height(V,$),Z=(V-T)**2+($-R)**2+(ie-C)**2;if(Z>(P+r*2.31)**2)continue;let se=O+":"+U,re=p.get(se);if(!re){let fe=J2(e,n,O,U);re={i:O,j:U,array:fe,rows:K2(fe,n)},p.set(se,re),n<3&&Z<r*r*6&&(e.solidRevision=(e.solidRevision||0)+1)}D.push({batch:re,d2:Z})}D.sort((U,O)=>U.d2-O.d2);let F=x.reset(),z=0;for(let{batch:U}of D){if(z+U.array.length>a.array.length)break;F.push(...U.rows),z+=U.array.length}for(let[U,O]of p)(Math.abs(O.i-E)>A+1||Math.abs(O.j-I)>A+1)&&p.delete(U)}return y}function vm(i,e,t,n){let s=zu.map((r,o)=>Q2(i,e,t,o,n));i.userData.strata=(r,o)=>s.forEach(l=>l(r,o))}var Yc=`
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
`;var qs=`
uniform vec4 surgeOrigin,escortOrigin;
vec3 pulseAt(vec3 point,vec4 source){
  float t=source.w;
  if(t<.0||t>1.27)return vec3(0.);
  vec3 offset=point-source.xyz;
  float range=length(offset.xz);
  float edge=range-(.78+30.*t-8.*t*t);
  float ripple=(exp(-edge*edge/(.886+4.*t))+.33*exp(-pow(abs(edge+2.)/(.67+t),2.)));
  float power=ripple*(1.-smoothstep(.016,1.21,t))*(1.-smoothstep(2.3,11.2,abs(offset.y)));
  return vec3(offset.xz/max(.117,range)*power,power);
}
vec3 surge(vec3 point){
  vec3 a=pulseAt(point,surgeOrigin);
  vec3 b=pulseAt(point,escortOrigin);
  return vec3((a.xy+b.xy)/max(1.,a.z+b.z),max(a.z,b.z));
}
`,ho=`
uniform vec4 uWake[7],escortWake[7],solePoints[4];
uniform float escortGust;
vec3 gustPath(vec3 p,vec4 path[7],int steps){
  vec3 pull=vec3(0.);
  for(int i=0;i<6;i++){
    if(i>=steps)break;
    vec4 a=path[i],b=path[i+1];
    vec3 d=b.xyz-a.xyz;
    float u=clamp(dot(d,p-a.xyz)/max(.0001,dot(d,d)),.0,1.);
    vec4 anchor=mix(a,b,u);
    vec3 gap=p-anchor.xyz;
    float width=length(gap.xz);
    float g=(1.-smoothstep(.33,3.66+3.58*anchor.w,width))*anchor.w;
    g*=(1.-smoothstep(1.91,11.3,abs(gap.y)))*(1.-smoothstep(1.,float(steps),float(i)+u));
    if(g>pull.z)pull=vec3(gap.xz*g/max(.31,width),g);
  }
  return pull;
}
vec3 partGrass(vec3 p,int steps){
  vec3 a=gustPath(p,uWake,steps);
  if(escortGust>.0){
    vec3 b=gustPath(p,escortWake,steps);
    a=vec3((a.xy+b.xy)/max(1.,a.z+b.z),max(a.z,b.z));
  }
  if(solePoints[0].w>.001){
    for(int i=0;i<4;i++){
      vec4 sole=solePoints[i];
      vec3 delta=p-sole.xyz;
      float r2=dot(delta.xz,delta.xz);
      float w=sole.w*(1.-smoothstep(.003,.216,r2))*(1.-smoothstep(.054,.369,abs(delta.y)));
      if(w>a.z)a=vec3(.69*w*delta.xz*inversesqrt(max(.012,r2)),.96*w);
    }
  }
  return a;
}
`;function ku(i,e,t,n,s,r){let o=i.height(e,n),l=Math.max(0,-o),h=i.flower(e,n),c=t-Math.max(0,o),u=Y(6,68,s)*(.65+r*.35)*(1-Y(2.31+1.48*r,7.16+6.12*r,c)),a=Y(.028,.81,l),d=Y(.32,1.39,o)*Y(.024,.43,h);return{bed:o,above:c,force:u,wet:a,petal:d}}function Ou(i,e,t=920156){let n=Array.from({length:7},()=>new Je(0,-100,0,0)),s=new Je(0,-100,0,-1),r=new B,o=new B,l=new B,h=_t(t),c=-1,f=-1,u=-10,a=-1,d=-1,m=[0,0],_=1/16;function p(x,S,y,w,b,v=!1){let{bed:M,force:T,wet:C,petal:R,above:P}=ku(i,x.x,x.y,x.z,S,y);if(T<.003||P<-.1)return;let A=C>.025;if(!A&&M<.36)return;let E=+A,I=A?C*(22.73+25.61*y):R*(12.65+12.62*y)+.867;m[E]+=b*T*I;let D=Math.floor(m[E]);m[E]-=D;let F=i.flowerHue(x.x,x.z),z=i.shade(x.x,x.z);for(let U=0;U<D;U++){let O=h()<.5?1:-1,V=O*(.115+h()**1.36*(v?5.48:A?1.67:2.44)),$=l.x,ie=l.z;if(v){let j=h()*Math.PI*2;$=Math.cos(j),ie=Math.sin(j)}let Z=v?.63+h()*3.12:h()-.5,se=x.x+$*Z-ie*V,re=x.z+ie*Z+$*V,fe=i.height(se,re);if(A?fe>-.04:fe<.19)continue;let he=A?.047+h()*.14:fe+.18+h()*.394,ge=R<.058||h()>.73+.263*R,J=Ce(x.y-he,0,5.4);e(A,se,he,re,w,$,ie,v?29:S,T,O,h(),v?-1:J,ge?-1:F,z)}}function g(x,S,y,w,b){let v=x-c,M=r.distanceTo(S),T=b?.transit??0,C=T!==d||v<0||v>.195||!isFinite(M)||M>4.3+v*367,R=Math.hypot(y.x,y.z),P=Y(1.3,41,R)*(.67+.33*w);if(C){r.copy(S),d=T;for(let A of n)A.set(S.x,S.y,S.z,0);s.set(0,-100,0,-1),u=-10,a=b?.launches??0,f=x,m.fill(0)}else if(v>0){if(l.set(S.x-r.x,0,S.z-r.z).normalize(),l.lengthSq()<.01&&l.set(1,0,0),b&&b.launches!==a&&b.burst<.18){u=x-b.burst,a=b.launches;let E=b.launchPoint;s.set(E.x,E.y,E.z,x-u),p(E,107,1,u,14.6,!0)}let A=Math.ceil(M/.81);if(R>6)for(let E=0;E<A;E++){let I=(E+.5)/A;o.lerpVectors(r,S,I),p(o,R,w,c+I*v,M/A)}for(;x-f>=_;){f+=_;for(let I=n.length-1;I>=2;I--)n[I].copy(n[I-1]);let E=Ce((f-c)/v);o.lerpVectors(r,S,E),n[1].set(o.x,o.y,o.z,n[0].w+(P-n[0].w)*E)}}return s.w=x-u,n[0].set(S.x,S.y,S.z,P),c=x,r.copy(S),C}return{advance:g,path:n,surge:s}}var e3=`
attribute vec4 root,travel,info,dye;
uniform float windTime;
varying vec4 vPaint;
varying vec3 vNormal,vWorld;
varying vec2 vDrop;
varying float age;
varying vec2 vFocus;
vec3 varied(float instance){
  vec3 p=fract(instance*vec3(.1031,.11369,.13787));
  p+=dot(p,p.zyx+31.32);
  return fract((p.xxy+p.yzz)*p.zyx);
}
mat2 turn(float a){
  vec2 d=vec2(cos(a),sin(a));
  return mat2(d.x,d.y,-d.y,d.x);
}
void main(){
  float t=windTime-root.w;
  float r=info.y,k=info.z;
  float branch=mod(float(gl_InstanceID),float(FAN));
  vec3 salt=varied(float(gl_InstanceID)+11.3);
  bool plume=branch>.5;
  float span=dye.w;
  if(t<.0||t>=span){gl_Position=vec4(2.,2.,2.,1.);return;}
  age=t/span;
  float force=travel.w,velocity=travel.z;
  vec2 dir=travel.xy,right=vec2(-dir.y,dir.x)*info.x;
  bool ring=info.w<.0;
  float lift=max(0.,info.w);
  float pace=smoothstep(15.,205.,velocity);
  float drive=smoothstep(14.,128.,velocity);
  if(plume&&!ring&&(drive<.012||t>.9)){gl_Position=vec4(2.,2.,2.,1.);return;}
  float spin=.36+4.6*r+14.5*k;
  float e=1.-smoothstep(.087,.39,t);
  float caught=ring?0.:smoothstep(.27,.61,r);
  float turnRate=9.71+velocity*(.048+.055*k);
  float angle=min(8.42,t*turnRate)+1.44*k-.82+.38*cos(14.9*r);
  float radius=(.33+.38*r+.26*k+.287*lift)*force;
  float rate=1.-exp(-27.*t);
  float fall=1.-exp(-5.3*t);
  float funnel=radius*rate*(sin(angle)*(.672+.386*r)+.33);
  float column=(.715-.32*cos(angle))*lift+.58+.56*k;
  float up=rate*force*column+.49*radius*rate*(.71-cos(angle));
  #ifdef SPRAY
    float drag=4.57;
    float fraction=mix(.29+.393*k,.807+.17*k,caught);
    float drift=(.51+4.4*k)*fall*force;
    float ballistic=force*(1.36+2.76*r)*fall-10.1*t*t;
    float size=(.0061+.0153*r*r+.0047*k)*(.711+force*.36);
  #else
    float drag=3.62;
    float fraction=mix(.318+.419*k,.864+.121*k,caught);
    float drift=(.52+3.93*k)*fall*force;
    float ballistic=force*(1.79+3.63*r)*fall-2.65*t*t;
    float size=(.058+.061*k+.038*r)*(.742+.314*force);
  #endif
  float along=velocity*fraction*(1.-exp(-t*drag))/drag;
  float lateral=ring?drift:mix(drift,funnel-.531*rate+t*(2.1*r-.5),caught*e);
  float climb=mix(ballistic,up+1.94*t,caught*e);
  if(ring){climb+=.96*fall;lateral*=.31;}
  // Each metre of ground contributes a tight spiral, an outward rolling
  // crest and a high, softer crown. Their motion stays in world space:
  // banking, a reverse view or a camera orbit reveals the same plumes.
  if(plume){
    float wind=ring?1.:drive;
    float rush=clamp(velocity/183.,.36,1.76);
    float tau=t*mix(1.,rush,.79);
    float spread=1.-exp(-tau*(12.+8.*salt.x));
    float dragTime=1.-exp(-t*(3.92+salt.z*.96));
    float curl=(1.-exp(-tau*8.26))*(2.1+salt.x*2.5);
    float spin0=k*5.19+info.x*root.w*2.9;
    float ripple=sin(spin0+angle*.36+root.z*.14);
    float peak=.76+.24*ripple;
    float kick=force*(.37+.63*wind);
    float rim=branch<1.5?1.:0.;
    float scatter=(1.3+salt.x*6.64)*(.73+.27*peak);
    float sky=(2.6+6.28*salt.y+.61*lift);
    float swirl=sin(curl+.74*ripple);
    float vane=mix(.54,1.09,salt.z);
    float fraction=mix(.453,.934,salt.z)+.101*rim+.062*ripple;
    along=velocity*fraction*dragTime/(3.92+.96*salt.z);
    lateral=(scatter+rim*(1.04+1.61*swirl)+ripple*.87)*kick*spread;
    lateral-=smoothstep(.067,.194,tau)*kick*(1.72+2.11*rim);
    climb=(sky*(.77+.29*peak)+.38*sin(spin0))*kick*spread;
    climb+=kick*(.81+.99*vane)*spread*(-cos(curl+.41*ripple)+.14);
    climb+=lift*.29*spread*force;
    if(ring){
      along=drift*(1.28+1.56*salt.y);
      lateral*=.43;
    }
    #ifdef SPRAY
      climb-=15.8*t*t;
      size=(.007+.022*salt.z*salt.z+.009*r)*(.6+.56*kick);
      if(branch>2.5){
        size*=.49;
        lateral*=1.28;
      }
    #else
      climb-=7.93*t*t;
      size=(.064+.11*salt.z*salt.z+.033*k)*(.74+.41*kick);
      angle+=salt.x*5.1;
      spin+=salt.y*6.28;
    #endif
    size*=smoothstep(.0,.51,wind)*(1.-smoothstep(.29,.86,t));
  }
  vec3 p=root.xyz;
  p.xz+=dir*along+right*lateral;
  p.y+=climb;
  vec3 normalLocal=normal;
  vec3 offset=position;
  vec3 eye=cameraPosition-p;
  float distanceEye=length(eye);
  float near=smoothstep(.28,1.34,distanceEye);
  vFocus=vec2(smoothstep(.36,2.25,distanceEye),branch);
  size*=sqrt(near)*(1.-smoothstep(.62,.995,age))*smoothstep(.0,.017,t);
  #ifdef SPRAY
    if(p.y<-.026){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 forward=normalize(vec3(dir.x,0.,dir.y)+vec3(.0,.061,.0));
    vec3 lateralAxis=vec3(right.x,.0,right.y);
    vec3 unit=vec3(0.,1.,0.);
    float stretch=1.+pace*e*(plume?2.32+5.81*salt.x:2.22+2.49*k);
    vec3 streak=normalize(forward+unit*(.17-.441*cos(angle)*e)+lateralAxis*.592*sin(angle));
    if(plume)streak=normalize(forward+unit*(.18+salt.y*.46-.45*t)+lateralAxis*(.19+.38*salt.x));
    vec3 aim=normalize(eye);
    vec3 x=normalize(cross(aim,streak)+vec3(.00001));
    vec3 y=cross(aim,x);
    float edge=1.-abs(dot(aim,streak));
    vDrop=position.xy;
    offset=x*position.x+y*position.y*mix(1.,stretch,.39+.61*edge);
    normalLocal=normalize(aim*.71+x*position.x+y*position.y);
  #else
    vDrop=vec2(position.x+.5,position.z);
    mat2 a=turn(spin+t*(7.+16.*k));
    mat2 b=turn(k*3.41+info.x*angle+t*9.);
    mat2 c=turn(1.2*sin(17.*t+spin));
    offset.xy=a*offset.xy;offset.yz=b*offset.yz;offset.xz=c*offset.xz;
    normalLocal.xy=a*normalLocal.xy;normalLocal.yz=b*normalLocal.yz;normalLocal.xz=c*normalLocal.xz;
    p.xz+=right*.32*sin(spin+t*7.)*fall;
  #endif
  p+=offset*size;
  vNormal=normalLocal;
  vWorld=p;
  vPaint=vec4(dye.rgb,near);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,t3=`
${Ei}
varying vec4 vPaint;
varying vec3 vNormal,vWorld;
varying vec2 vDrop;
varying float age;
varying vec2 vFocus;
void main(){
  vec3 view=normalize(cameraPosition-vWorld);
  vec3 n=normalize(vNormal);
  float v=abs(dot(view,n));
  float turn=abs(dot(n,uSun));
  float flash=pow(max(.0,dot(normalize(view+uSun),n)),17.);
  #ifdef SPRAY
    float len=dot(vDrop,vDrop);
    if(len>1.)discard;
    float rim=smoothstep(.128,.737,len);
    float edge=exp(-7.*(vDrop.x+.36)*(vDrop.x+.36)-2.7*abs(vDrop.y-.267));
    vec3 drop=mix(vec3(.08,.328,.562),vec3(.794,1.007,1.19),rim*.137+.70*turn);
    drop=drop*(.62*skyFill+.54*keyLight)+vec3(.039,.163,.296)*(1.-age);
    float fleck=pow(max(.0,.5+.48*vDrop.y-.14*vDrop.x),9.);
    drop+=(flash+fleck)*(.093*skyFill+2.41*keyLight);
    drop+=keyLight*(.192+1.82*edge)+skyFill*.119*edge;
    float fine=vFocus.y>2.5?.72:1.;
    gl_FragColor=vec4(drop,(.33+.41*edge+.207*turn)*(1.-smoothstep(.073,1.,len))*vPaint.w*fine);
  #else
    vec3 light=skyFill*.581+vec3(.201,.186,.167)+keyLight*(.42+.515*turn);
    float glow=pow(max(0.,dot(view,-uSun)),3.);
    float anatomy=clamp(vDrop.x,0.,1.);
    float vein=exp(-abs(vDrop.y)*34.)*(1.-.79*anatomy);
    float ribs=cos((abs(vDrop.y)+.1)*71./(.67+anatomy))*(1.-smoothstep(.002,.04,fwidth(vDrop.y)));
    vec3 tint=mix(vPaint.rgb*vec3(.43,.204,.258),vPaint.rgb,smoothstep(.03,.87,anatomy));
    vec3 c=tint*(light+keyLight*(.26*glow+.14*(1.-v)))*(.89+.23*abs(vDrop.y)+.04*ribs);
    c+=keyLight*(.32*vein+flash*.172+.046*anatomy*anatomy);
    gl_FragColor=vec4(c,1.);
  #endif
}
`;function n3(){let i=[],e=[];for(let n=0;n<=6;n++){let s=n/6;for(let r=-2;r<=2;r++){let o=r*.5,l=o*(.019+.301*Math.sin(Math.PI*s*.838)**.73),h=-.5+s-.124*s**8*o**4-.067*s**12*(1-Math.abs(o))**4;i.push(h,.179*o*o*(.38+.62*s)+.059*Math.sin(s*5.92+o)-.092*Math.sin(s*3.14),l);let c=i.length/3-1;n&&r>-2&&e.push(c-6,c-1,c,c-6,c,c-5)}}let t=new bt;return t.setAttribute("position",new nt(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function xm(i,e,t,n){let s=t?new Ct(2,2):n3(),r=new Kt;r.setIndex(s.index);for(let d of["position","normal"])r.setAttribute(d,s.attributes[d]);let o=t?4:3,l=new Un(new Float32Array(n*16),16,o);l.setUsage(ms);for(let[d,m]of["root","travel","info","dye"].entries())r.setAttribute(m,new Zt(l,4,d*4));let h=new et({uniforms:e,defines:t?{SPRAY:1,FAN:o}:{FAN:o},vertexShader:e3,fragmentShader:t3,side:t?zi:mt,transparent:t,depthWrite:!t,forceSinglePass:!0}),c=new Qe(r,h);c.name=t?"\u5377\u6D6A \xB7 \u98DE\u6CAB":"\u5377\u82B1 \xB7 \u82B1\u74E3",c.frustumCulled=!1,c.visible=!1,t&&(c.renderOrder=9),i.add(c);let f=0,u=-1,a=!1;return{mesh:c,put(d,m){u=Math.max(u,d+m),a=!0;let _=f++%n;return l.array.subarray(16*_,16*_+16)},upload(d){if(d>u){f=0,c.visible=!1,r.instanceCount=0;return}c.visible=f>0,r.instanceCount=Math.min(f,n)*o,a&&(l.needsUpdate=!0),a=!1},reset(){u=-1,f=0,c.visible=!1,r.instanceCount=0},dispose(){i.remove(c),h.dispose(),r.dispose()}}}function ym(i,e){let t=xm(i,e,!1,11264),n=xm(i,e,!0,16384),s=_t(412350),r=[16773343,16735628,16267369,16757276,11105535,16776189,16750521,8827213,11979347].map(l=>new qe(l));function o(l,h,c,f,u,a,d,m,_,p,g,x,S,y){let w=l?.413+.347*s():.924+.622*s(),b=(l?n:t).put(u,w),v=S<0?7+(s()>.5):s()<.416?Math.floor(7*s()):S<.28?4:S<.59?1:S<.75?5:3,M=r[v],T=(.71+.721*s())*(.46+.54*y);b.set([h,c,f,u,a,d,m,_,p,g,s(),x,M.r*T,M.g*T,M.b*T,w])}return{petals:t,drops:n,emit:o,reset(){n.reset(),t.reset()},update(l){t.upload(l),n.upload(l)},dispose(){t.dispose(),n.dispose()}}}var i3=`
uniform float windTime;
uniform vec4 sprayPath[33];
varying vec4 packet;
varying vec3 here;
void main(){
 float s=uv.x,h=uv.y;
 float u=s*31.;
 int i=int(floor(u));
 vec4 a=sprayPath[i],b=sprayPath[i+1];
 vec4 mark=mix(a,b,fract(u));
 vec2 dir=normalize(b.xy-a.xy+vec2(.00001,.00002));
 vec2 side=vec2(-dir.y,dir.x)*position.z;
 float force=mark.z;
 float wake=s*27.,flank=position.z;
 float beat=sin(windTime*12.63-wake*1.62+2.45*flank);
 float edge=(1.-smoothstep(.246,.986,s))*smoothstep(.0,.152+.032*beat,s);
 float roll=h*(1.39+1.51*edge+.19*beat);
 float pulse=sin(dot(mark.xy,vec2(.617,1.32))+windTime*6.51+position.z*.76);
 float froth=sin(dot(mark.xy,vec2(1.591,3.65))+windTime*3.7);
 float salt=sin(dot(mark.xy,vec2(6.13,4.41))+windTime*9.37-flank*3.73+h*7.53);
 float chop=sin(wake*3.44+windTime*19.31-.88*flank+2.4*pulse-h*2.43);
 float ridge=.177*pulse+.109*froth+.128*beat+.117*chop+.076*salt;
 float lift=force*(.014+edge*(.963+ridge*(.617+.763*h)));
 float reach=.257+force*(.117+1.16*sqrt(s)+s*2.849)+edge*(.224*pulse+.079*salt);
 vec2 off=mark.xy+side*(reach+lift*(sin(roll)*1.184-.213*h*h+.162*salt*h*h));
 off+=dir*lift*(1.71*h*h+.216*froth*h+.19*chop*h);
 float y=-.094+lift*((1.-cos(roll))*.91+.953*h);
 here=vec3(off.x,y,off.y);
 vec4 mv=viewMatrix*vec4(here,1.);
 packet=vec4(s,h,force*edge,smoothstep(.285,1.641,-mv.z));
 gl_Position=projectionMatrix*mv;
}
`,s3=`
${Ei}
uniform sampler2D farmland;
uniform highp sampler3D billows;
uniform float windTime;
varying vec4 packet;
varying vec3 here;
void main(){
 vec3 n=normalize(cross(dFdx(here),dFdy(here)));
 vec3 view=normalize(cameraPosition-here);
 float f=packet.y,k=packet.z;
 vec2 st=(here.xz+here.y*.44)*vec2(.23,.19);
 vec2 rise=vec2(windTime*.118,windTime*.327-f*.372);
 vec3 q=vec3(here.xz*.48+here.y*.21,here.y*.613-windTime*1.4);
 vec4 shell=texture(billows,q*.39);
 vec4 detail=texture(billows,q*.99+.316*shell.r);
 float specks=texture(billows,q*3.1+.17*detail.r).b;
 float bands=texture2D(farmland,st-rise).r;
 float ridge=dot(shell,vec4(.18,.29,.089,.159))+.12*detail.r+.172*detail.g;
 float flow=clamp(.5+(ridge-.49)*2.31+.38*(specks-.5)+.416*(bands-.41),0.,1.);
 float ruffle=.42*detail.g+.35*detail.a+.23*specks;
 float holes=smoothstep(.286,.716,flow-.619*f+.175+1.27*(ruffle-.471));
 float foam=smoothstep(.23,1.04,flow*.93+f*.47+.2*abs(n.x));
 float alpha=(.086+.473*foam)*clamp(k*1.19,.0,.984)*holes;
 alpha*=packet.w*(1.-smoothstep(.58,.993,f))*(.33+.67*smoothstep(.0,.119,here.y));
 if(alpha<.011)discard;
 float spec=pow(abs(dot(n,normalize(uSun+view))),24.);
 float rim=pow(1.-abs(dot(n,view)),2.);
 vec3 col=mix(vec3(.045,.231,.327),vec3(.717,.916,.992),foam);
 col=col*(.62*skyFill+keyLight*.43)+vec3(.031,.163,.313)*(.53+rim);
 col+=.57*spec*keyLight;
 gl_FragColor=vec4(col,alpha);
}
`;function r3(){let i=[],e=[],t=[];for(let o of[-1,1])for(let l=0;l<=188;l++)for(let h=0;h<=19;h++){let c=i.length/3;i.push(0,0,o),e.push(l/188,h/19),l*h&&t.push(c-1,c-19-2,c-19-1,c,c-1,c-19-1)}let r=new bt;return r.setAttribute("position",new nt(i,3)),r.setAttribute("uv",new nt(e,2)),r.setIndex(t),r}function Bu(i,e,t){let n=Array.from({length:33},()=>new Je),s=new et({uniforms:{...t,sprayPath:{value:n}},vertexShader:i3,fragmentShader:s3,side:mt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),r=new Qe(r3(),s);r.name="\u5377\u6D6A \xB7 \u6D6A\u950B",r.visible=!1,r.frustumCulled=!1,r.renderOrder=8,i.add(r);let o=Array.from({length:56},()=>new Je),l=-1,h=0,c=u=>o[(h+u)%o.length];function f(u,a,d,m,_){let p=Math.hypot(d.x,d.z),g=Rn.smoothstep,x=(1-g(a.y,1.36,8.2+m*3.3))*g(p,16,143)*(.59+.47*m),S=1-g(e.height(a.x,a.z),-.79,.061);if(_)for(let b of o)b.set(a.x,a.z,0,u);if(l!==u&&(h=(h+o.length-1)%o.length,l=u),c(0).set(a.x,a.z,S*x,u),p<12||x<.014||!S){r.visible=!1;return}let y=1,w=Math.min(.312,27/p);for(let b=0;b<n.length;b++){let v=w*b/(n.length-1),M=u-v;for(;y<o.length-1&&c(y).w>M;)y++;let T=c(y-1),C=c(y),R=Rn.clamp((T.w-M)/Math.max(1e-5,T.w-C.w),0,1),P=n[b].lerpVectors(T,C,R);P.w=v,(M<C.w-.001||e.height(P.x,P.y)>.08)&&(P.z=0)}r.visible=!0}return{mesh:r,update:f,dispose(){i.remove(r),r.geometry.dispose(),s.dispose()}}}function _m(i,e,t){let n={...i.userData.weather,farmland:t.farmland,windTime:{value:0}},s=ym(i,n),r=Bu(i,e,n),o=Bu(i,e,n),l=Ou(e,s.emit),h=Ou(e,s.emit,613572);t.surgeOrigin={value:l.surge},t.escortOrigin={value:h.surge};let c=tm(t),u={solePoints:t.solePoints,uWake:{value:l.path},escortWake:{value:h.path},escortGust:{value:0},surgeOrigin:t.surgeOrigin,escortOrigin:t.escortOrigin},a=!1,d=0;return{update:(_,p,g,x,S)=>{n.windTime.value=_;let y=l.advance(_,p,g,x,S);y&&s.reset(),r.update(_,p,g,x,y);let w=S?.escort;if(c(_,S),w?.active){let b=h.advance(_,w.p,w.v,x,w);o.update(_,w.p,w.v,x,b),u.escortGust.value=1}else if(a||y||u.escortGust.value>0||h.surge.w<1.3){let b=Math.max(0,_-d);o.mesh.visible=!1,h.surge.w=y?9:h.surge.w+b;let v=0;for(let M of h.path)M.w=y?0:M.w*Math.exp(-10.3*b),v=Math.max(v,M.w);u.escortGust.value=v<.001?0:v}a=!!w?.active,d=_,s.update(_)},clouds:s,plants:u,effects:[s.petals.mesh,s.drops.mesh,r.mesh,o.mesh],path:l.path,surge:t.surgeOrigin,dispose(){s.dispose(),r.dispose(),o.dispose()}}}function bm(){let t=new Uint8Array(4194304),n=_t(812553),{cos:s,sin:r,PI:o}=Math;for(let h=0;h<t.length;h+=4)t[h+1]=37+n()*52,t[h+2]=n()*116,t[h+3]=146;for(let h=0;h<1860;h++){let c=n()*1024,f=n()*1024,u=.71*r(2*o*(c+f*2)/1024)+.56*s(2*o*(f*5-c*3)/1024),a=n()**2,d=.44+.48*n();for(let m=0;m<21;m++){let _=2.39996*m+n(),p=(n()-.5)*1.53,g=11+n()*24,x=s(_),S=r(_),y=n()*13,w=c+x*y,b=f+S*y,v=.84+1.52*n(),M=.48+.52*n(),T=188*a+66*n(),C=.86+.24*n(),R=s(u),P=r(u);for(let A=0;A<=1;A+=.74/g){let E=A*A*.82,I=120*M*(1.91*A-.73*A*A)+26,D=w+g*(x*A*.76+(d*R-p*S)*E),F=b+g*(S*A*.76+(d*P+p*x)*E),z=v*(.67+.51*r(A*3.8))*(1-A**8),U=Math.ceil(z);for(let O=(F|0)-U;O<=(F|0)+U;O++)for(let V=(D|0)-U;V<=(D|0)+U;V++){let $=V-D,ie=O-F;if($*$+ie*ie>z*z)continue;let Z=4*((V&1023)+(O&1023)*1024);if(t[Z]>I)continue;let se=$*S-ie*x>0?.9:1.07;t[Z]=I,t[Z+1]=Math.min(255,(69+115*A+24*M)*C*se),t[Z+2]=T,t[Z+3]=158+70*A}}}}for(let h=0;h<1024;h++)for(let c=0;c<1024;c++){let f=4*(c+h*1024),u=t[f],a=t[((c-3&1023)+(h-3&1023)*1024)*4];t[f+3]=Math.max(40,t[f+3]-Math.max(0,a-u)*1.23)}let l=new Ut(t,1024,1024,xn);return l.generateMipmaps=!0,l.wrapS=l.wrapT=Ht,l.minFilter=Wt,l.magFilter=dt,l.anisotropy=8,l.needsUpdate=!0,l}var Mm=`
uniform sampler2D turfLayer;
vec3 turfTint(vec3 albedo,vec3 p,vec3 n,float d){
 float mixIn=(1.-smoothstep(55.,188.,d))*smoothstep(.69,.945,n.y)
     *(1.-smoothstep(504.,720.,p.y))*smoothstep(.16,.83,p.y);
 vec2 q=p.xz/8.43;
 vec2 r=mat2(.8,.6,-.6,.8)*(q*1.268+vec2(.351,.787));
 vec2 dx=dFdx(q),dy=dFdy(q);
 if(mixIn<.001)return albedo;
 vec4 a=textureGrad(turfLayer,q,dx,dy);
 vec4 b=textureGrad(turfLayer,r,mat2(.8,.6,-.6,.8)*dx*1.268,mat2(.8,.6,-.6,.8)*dy*1.268);
 float selection=.43+.217*sin(p.x*.849+p.z*.52)+.15*sin(p.x*.312-p.z*.96);
 vec4 blade=mix(a,b,smoothstep(-.087,.16,selection-.5+(b.r-a.r)*.49));
 float level=clamp(.939+.618*(blade.g-.63)+.31*(blade.a-.77),.59,1.28);
 vec3 tint=vec3(.941,.996,.846)+vec3(.209,.047,.158)*(blade.b-.186);
 return albedo*mix(vec3(1.),tint*level,mixIn);
}
`;function wm(){let t=new Uint8Array(1048576),n=_t(82365),s=Math.PI*2,{sqrt:r,cos:o,sin:l}=Math;for(let f=0;f<512*512;f++)t[4*f+3]=74+109*n();function h(f,u,a,d,m,_,p){let g=l(d),x=o(d),S=m>0,y=S?.72+n()*.26:.18+n()*.234,w=S?.827:.7,b=Math.ceil(a+.5);for(let v=(u|0)-b;v<=(u|0)+b;v++)for(let M=(f|0)-b;M<=(f|0)+b;M++){let T=(M-f)/a,C=(v-u)/a,R=T*x+C*g,P=(C*x-T*g)/y,A=R*R+P*P;if(A>1)continue;let E=4*((M&511)+(v&511)*512);if(S){if(A>.462&&A>w+.17*o(m*Math.atan2(R,P)))continue;t[E]=255,t[E+1]=Math.min(255,_*(.887+.113*A+.049*R)),t[E+2]=A<.042?147:p}else t[E+3]=_*(1-.31*A+.092*R)}}for(let f=0;f<18823;f++)h(n()*512,n()*512,2.7+5*n(),s*n(),0,105+144*n(),0);for(let f=0;f<617;f++){let u=n()*512,a=n()*512,d=2.5+15*n(),m=4+Math.floor(21*n()),_=n()<.088;for(let p=0;p<m;p++){let g=d*r(n()),x=s*n();h(u+g*o(x),a+g*l(x),1.39+1.83*n(),x,6+(n()*5|0),186+68*n(),_||n()<.043?255:0)}}let c=new Ut(t,512,512,xn);return c.generateMipmaps=!0,c.wrapS=c.wrapT=Ht,c.magFilter=dt,c.minFilter=Wt,c.anisotropy=4,c.needsUpdate=!0,c}function o3(i=256){let e=new Float32Array(i*i*4),t=new Uint8Array(e.length),n=2*Math.PI,s=61,r=11735468,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s;h++){let c=1.25+.69*(o()+o()-1),f=3+Math.floor(27*o()**1.62),u=Math.round(Math.cos(c)*f),a=Math.round(Math.sin(c)*f),d=o()*n,m=(.6+o()*.62)/Math.hypot(u,a),_=Math.cos(n*u/i),p=Math.sin(n*u/i),g=u*m,x=a*m;for(let S=0;S<i;S++){let y=Math.cos(n*S*a/i+d),w=Math.sin(n*S*a/i+d);for(let b=4*S*i,v=b+i*4;b<v;b+=4){e[b]+=g*y,e[b+1]+=x*y,e[b+2]+=g*w,e[b+3]+=x*w;let M=y*_-w*p;w=y*p+w*_,y=M}}}for(let h=0;h<t.length;h++)t[h]=Math.max(0,Math.min(255,Math.round(e[h]*7.02+127.5)));let l=new Ut(t,i,i,xn);return l.wrapS=l.wrapT=Ht,l.generateMipmaps=!0,l.magFilter=dt,l.minFilter=Wt,l.anisotropy=4,l.needsUpdate=!0,l}var uo=16;function Sm(){let i=Array.from({length:uo},()=>new Je(0,0,0,-4)),e=1/12,t={value:0};return{line:{value:i},live:t,update(n,s,r,o=0,l=!1){let h=i[0],c=r?Math.hypot(r.x,r.z):0,f=(1-Y(1.61,7.15+o*4.17,s.y))*Y(.34,27,c)*(1+.73*o),u=n-h.w,a=s.x-h.x,d=s.z-h.y;if(l||u<0||u>.195||a*a+d*d>(3.52+u*372)**2)for(let p of i)p.set(s.x,s.z,0,n);else{let p=i[1].w;for(;n>=p+e;){p+=e;let g=Math.min(1,Math.max(0,(p-h.w)/Math.max(1e-6,u)));for(let x=uo-1;x>1;x--)i[x].copy(i[x-1]);i[1].set(h.x+a*g,h.y+d*g,h.z+(f-h.z)*g,p)}}h.set(s.x,s.z,f,n);let _=0;for(let p of i)_=Math.max(_,p.z);t.value=_}}}function a3(){let i=[0];for(let o=1;o<=112;o++)i.push(o/8);for(let o=1;o<=58;o++)i.push(14+o/8+.0034*o*o);i.push(37,42,51,65,82,121,210,490,1050,2400,5600,11400,18e3);let e=[...i.slice(1).reverse().map(o=>-o),...i],t=e.length,n=new Float32Array(t*t*3),s=new Uint32Array((t-1)*(t-1)*6);for(let o=0,l=0;o<t;o++)for(let h=0;h<t;h++){let c=h+o*t;n[3*c]=e[h],n[3*c+2]=e[o],!(h===t-1||o===t-1)&&(s[l++]=c,s[l++]=c+t,s[l++]=c+1,s[l++]=c+1,s[l++]=c+t,s[l++]=c+t+1)}let r=new bt;return r.setIndex(new jt(s,1)),r.setAttribute("position",new jt(n,3)),r}function Tm(i,e,t){let n=e.geometry,s,r=Sm(),o=Sm();t.wakeLine=r.line,t.waterEnergy=r.live,t.escortLine=o.line,t.escortEnergy=o.live,t.movingSurface={value:0};let l=new gn,h=new B,c=new rt,f=new Et(1,1,{depthTexture:new vn(1,1)});f.texture.name="Lake \xB7 planar reflection",Object.assign(t,{ripples:{value:o3()},surfaceImage:{value:f.texture},surfaceMatrix:{value:c},reflectionAmount:{value:0}}),i.userData.lake=(_,p,g,x,S)=>{let y=(r.live.value>.014||o.live.value>.014)&&S>0&&p.position.y<103,w=S>0&&!s;w&&(s=a3()),e.geometry=y||w?s:n,t.movingSurface.value=+y,p.getWorldDirection(h);let b=p.matrixWorld.elements,M=h.y-(Math.abs(b[1])*p.aspect+Math.abs(b[5]))*Math.tan(p.fov*Math.PI/360)/p.zoom>.003?0:1-Y(S===0?280:534,S===0?810:1306,p.position.y);if(t.reflectionAmount.value=M,!M)return;f.texture.type!==g.texture.type&&(f.dispose(),f.texture.type=g.texture.type);let T=Math.min([.39,.576,.735][S],Math.sqrt([218e3,99e4,227e4][S]/(g.width*g.height)));f.setSize(Math.ceil(g.width*T),Math.ceil(g.height*T)),l.position.copy(p.position),l.position.y*=-1,h.y*=-1,l.up.set(0,1,0).applyQuaternion(p.quaternion),l.up.y*=-1,l.lookAt(h.add(l.position)),l.aspect=p.aspect,l.fov=p.fov,l.near=p.near,l.far=p.far,l.zoom=.893,l.updateProjectionMatrix(),l.updateMatrixWorld(),c.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),e.visible=!1,_.autoClear=!0,_.setRenderTarget(f),_.render(i,l),x.composite(_,l,f,!0),e.visible=!0};let u=!1,a=-1,d=-1,m=new B;return(_,p,g,x,S)=>{let y=S?.escort,w=a!==S?.transit;r.update(_,p,g,x,w),y?.active?(o.update(_,y.p,y.v,x,!u||d!==y.transit||w),m.copy(y.p),d=y.transit):o.live.value>0&&o.update(_,m,null,0,w),a=S?.transit,u=!!y?.active}}var Am=`
${qs}
uniform vec4 wakeLine[${uo}],escortLine[${uo}];
uniform float waterEnergy,escortEnergy;
vec4 imprint(vec2 p,vec4 path[${uo}]){
  float nearest=1.e6;
  vec4 result=vec4(0.);
  for(int i=1;i<${uo};i++){
    vec4 a=path[i-1],b=path[i];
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
 return trail.w*smoothstep(.0,.076-.052*smoothstep(1.,1.63,trail.w),trail.z)*(1.-smoothstep(.177,1.141,trail.z));
}
float front(float gap,float age,float strength,float edge){
 return (gap-.178-age*(4.23+1.14*strength)-smoothstep(1.,1.61,strength)*(.41+1.17*smoothstep(.002,.116,age))+edge*.446)/(.84+1.61*age);
}
`,Em=Am+`
uniform float movingSurface;
float displacement(vec4 trail,float edge){
  float gap=length(trail.xy),strength=energy(trail);
  if(strength<=.003||gap>=12.)return 0.;
  float k=front(gap,trail.z,trail.w,edge);
  float lifted=exp(-k*k*6.91);
  float second=.37*exp(-pow(abs(k+.728)*3.27,2.));
  float trough=.42*exp(-pow(abs(k+.36)*2.67,2.));
  float furrow=.26*exp(-gap*gap*.374-trail.z*5.);
  return strength*(.213+.159*trail.w)*(lifted+second-trough-furrow)*(.86+.28*edge);
}
void main(){
  vec2 local=position.xz;
  // Snap to a fixed lattice in world space. The field follows the flown
  // track even when the camera circles around or the player stops.
  wp=vec3(local.x,0.,local.y);
  if(movingSurface>.5){
    wp.xz+=floor(rider.xz*8.+.5)*.125;
    vec4 trail=imprint(wp.xz,wakeLine);
    float gap=length(trail.xy);
    vec3 shock=surge(wp);
    wp.y+=shock.z*(.76+.113*cos(11.8*gap))*smoothstep(.0,.61,-high(wp.xz));
    if(gap<12.||escortEnergy>.001){
      float d=max(abs(local.x),abs(local.y));
      float amount=(1.-smoothstep(14.,31.,d))*smoothstep(.013,.47,-high(wp.xz));
      float edge=textureLod(farmland,wp.xz*.214+tm*vec2(.034,-.021),.41).g-.395;
      float wave=displacement(trail,edge);
      if(escortEnergy>.001)wave+=displacement(imprint(wp.xz,escortLine),edge);
      wp.y+=amount*min(1.16,wave);
    }
  }else{
    wp.xz+=cameraPosition.xz;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,Cm=Am+lo+`
${In}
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
  vec3 sky=skyFill*mix(vec3(.296,.505,.688),vec3(.035,.202,.443),smoothstep(.0,.84,r.y));
  if(reflectionAmount>.0){
    float scale=mix(.43,.98,smoothstep(0.,.16,v.y))*(1.-.36*smoothstep(41.,940.,d));
    vec4 clip=surfaceMatrix*vec4(wp+(r-unperturbed)*(d*scale),1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
    vec3 im=textureLod(surfaceImage,uv,0.).rgb;
    sky=mix(sky,min(im,vec3(1.27)),reflectionAmount*smoothstep(.002,.029,edge));
  }
  float h=max(0.,dot(r,normalize(sun)));
  sky+=keyLight*vec3(1.,.948,.844)*lit*(.28*pow(h,145.)+2.1*pow(h,3661.));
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
  if(waterEnergy>.001&&dot(off,off)<76000.)track=imprint(p,wakeLine);
  float age=track.z,gap=length(track.xy);
  float strength=energy(track);
  vec2 ortho=track.xy/max(.086,gap);
  float curtain=texture2D(farmland,p*.214+tm*vec2(.034,-.021)).g-.395;
  float crest=front(gap,age,track.w,curtain);
  float waves=exp(-sq(crest*3.93))+.47*exp(-sq((crest+.731)*4.78));
  float push=strength*waves;
  vec2 secondNormal=vec2(0.);
  float secondLight=0.;
  if(escortEnergy>.001&&dot(off,off)<76000.){
    vec4 pair=imprint(p,escortLine);
    float separation=length(pair.xy);
    float peak=front(separation,pair.z,pair.w,curtain);
    float wave2=exp(-sq(peak*3.93))+.47*exp(-sq((peak+.731)*4.78));
    float energy2=energy(pair);
    secondNormal=pair.xy/max(.086,separation)*energy2*(wave2*.206*sin(peak*12.4)+.051*exp(-abs(peak)*.617)*cos(peak*11.71));
    push=min(2.04,push+wave2*energy2);
    secondLight=pair.w*exp(-2.8*separation*separation-11.1*pair.z);
  }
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
  vec3 shock=surge(wp);
  s+=transverse*push*.182+shock.xy*.376+secondNormal;
  s+=off/(length(off)+.1)*exp(-length(off)*.62)*sin(length(off)*6.5-tm*3.6)*.081*(1.-smoothstep(.91,4.8,rider.y));
  vec3 n=normalize(vec3(s.x,1.,s.y));
  float cosine=clamp(dot(n,v),.0,1.);
  float fresnel=.024+.875*pow(1.-cosine,4.81)+airborne*.024;
  vec3 water=bed(p,s,depth,v,lit)*surfaceLight;
  water*=.994+dot(s,vec2(.76,1.04));
  vec3 sky=reflected(v,n,d,depth,lit);
  vec3 color=mix(water,sky,fresnel);
  float gust=clamp(.527+stretch.y*1.9+.41*crosswind.y,.0,1.);
  color*=1.+airborne*(gust-.5)*.091;
  float glitter=pow(max(0.,dot(reflect(-v,n),normalize(sun))),6400.);
  color+=keyLight*vec3(1.94,1.751,1.59)*glitter*lit;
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
  color+=surfaceLight*vec3(.069,.103,.11)*exp(-rim*42.)*(.65+.33*windLine)*(1.-smoothstep(27.,214.,d));
  color+=surfaceLight*vec3(.151,.163,.172)*exp(-rim*74.)*smoothstep(.307,.62,foam)*(1.-smoothstep(12.,47.,d));
  float froth=smoothstep(.041,.187,abs(s.x+s.y)+.15*curtain+.076*(foam-.33));
  color+=surfaceLight*vec3(.432,.699,.827)*push*(.156+.8*froth)*(.84+curtain+.63*foam);
  color+=shock.z*(.346+.53*froth+foam*.33)*vec3(.34,.714,1.04);
  color+=vec3(.027,.155,.33)*track.w*exp(-2.8*gap*gap-11.1*age);
  color+=vec3(.029,.31,.182)*secondLight;
  float nearShade=contactShadow(wp,.000157);
  color*=mix(vec3(.486,.614,.728),vec3(1.),nearShade+.46*(1.-nearShade)*fresnel)*shadow();
  color+=lampReflection(wp,v,n,tm);
  // The reflected image already contains aerial perspective.
  gl_FragColor=vec4(mix(air(color,-v,d),color,.81*fresnel*reflectionAmount),1.);
}
`;var l3=["oak","fir","peach","pine","poplar"],li=3,Xn=l3.length*li,Xs=6,po=3,Gu=1.4,{sin:Dn,cos:Mn,PI:fo,sqrt:a4,pow:Rm,max:c3,min:Vu}=Math,sn=(...i)=>new B(...i),h3=sn(0,1,0),ei=(i,e,t,n)=>i.clone().add(sn(Mn(e)*t,n,Dn(e)*t));function u3(i){let e=Math.floor(i/li),t=i%li,n=_t(8353+i*149),s=e===1,r=e===2,o=e===3,l=e===4,h=[],c=[],f=(n()-.5)*(s?.052:o?.37:l?.131:.21),u=n()*2*fo,a=(y,w,b,v,M)=>h.push({a:y,b:w,s:b,e:v,order:M}),d=(y,w,b,v,M,T)=>c.push({o:y,w,h:b,az:v,tilt:M,density:T,f:n()}),m=s?.012:o?.021:l?.014:.021;for(let y=0;y<7;y++){let w=y*.898+n()*.4,b=ei(sn(),w,m*(1.74+n()),.011);a(sn(0,.072,0),b,m*.64,m*.31,1),a(b,ei(b,w+.13,m*(2.32+n()),-.025),m*.31,.001,2)}if(s){let y=sn(0,-.16,0),w=10+t,b=.152+.047*t;for(let v=0;v<=w;v++){let M=v/w,T=b+M*(.961-b)+.009*Dn(v*3.72),C=u+v*2.14,R=ei(sn(),u,T*T*f,T),P=m*(1-.94*M);a(y,R,P*(v?1.1:1.6),P,0),y=R;let A=5+v%3;for(let E=0;E<A;E++){let I=C+(E+.32*n())*fo*2/A,D=(.015+(.197+.034*t)*Rm(1-M,.747))*(.61+.514*n())*(.93+.199*Mn(2.27*v+t)),F=(.172+.353*n())*D,z=ei(R,I,D*.54,-F*.78),U=ei(z,I+.13*n(),D*.594,-F*.09+.022);if(a(R,z,P*.41,.0018,1),a(z,U,.002,4e-4,2),d(z,.067+D*.838,.044+D*.173,I,-.33,.84),d(U,.042+D*.566,.028+D*.147,I,.267,1.11),v<w*.81)for(let O of[-1,1]){let V=I+O*(.63+.32*n()),$=ei(z,V,D*.326,-F*.44);d($,D*.67,.029+D*.29,V,-.57,1.01)}}}return d(sn(y.x,.977,y.z),.125,.067,0,1.42,1.16),{wood:h,crown:c}}let _=l?16:o?10:12,p=l?.154:o?.247+t*.064:r?.148:.147+t*.064,g=sn(0,-.16,0),x=ei(sn(),u,-f*.128,p*.57);a(g,x,1.64*m,m,0),g=x;let S=2*fo*n();for(let y=0;y<=_;y++){let w=y/_,b=p+((o||l?.938:.873)-p)*w,v=S+.89*w,M=Dn(2.5*w+1.3)*(o?.089:.024)+w*f,T=ei(sn(),v,M,b);T.x+=(n()-.5)*(o?.085:l?.012:.029),T.z+=(n()-.5)*(o?.071:.028);let C=m*(1-.91*w);a(g,T,C*(y===0?1.08:1.16),C,0),g=T;let R=l?3:o?1+(n()>.48):y%3===0?2:1;for(let P=0;P<R;P++){let A=2.39996*y+P*2.93+n()*.61,E=.99-b,I=o?.329:r?.362:l?.104:.332,D=Rm(Dn((.19+.805*w)*fo),.59);I*=f3(t)*(.646+.517*n())*(.198+.802*D),!l&&!o&&(I*=1.096+.192*Mn(6.2*w+.6*t)),o&&(I*=.964+.18*Dn(3*A));let F=(.143+.311*n())*E+.028;l&&(F=Vu(.247,E*.8)),o&&(F=-.033+n()*.113),r&&(F*=.75);let z=ei(T,A,I*.334,F*.49),U=ei(z,A+(n()-.5)*.73,I*.347,F*.23+(n()-.51)*.066),O=ei(U,A+(n()-.5)*.49,I*.31,F*.27),V=Vu(C*.79,m*.59);a(T,z,V,V*.74,1),a(z,U,V*.74,V*.418,1),a(U,O,V*.418,V*.153,2);let $=l?3:o?6:5+y%3;for(let ie=0;ie<$;ie++){let Z=ie%2?1:-1,se=A+Z*(.53+.926*n()),re=ie===0?O:ie<3?U:z,fe=I*(.127+.28*n()),he=ei(re,se,fe,o?-.006+.056*n():c3(.014,(.981-re.y)*(.071+.245*n())));l&&(he.y=Vu(he.y,1.01)),a(re,he,V*.38,V*.097,2);let ge=(.081+n()*.094)*(o?1.07:l?.811:r?1.16:1.23)*(.77+D*.23),J=o?.757:l?1.28:r?.93:1.01;d(he,ge,ge*J,se,l?.98:o?.102:r?-.068:.37,.98);for(let j=0;j<2;j++){let ye=j?1:-1,pe=se+ye*(.81+.56*n()),ve=ei(he,pe,ge*(.203+.31*n()),ge*(o?.123:r?-.268:-.054+.338*n()));a(he,ve,V*.131,19e-5,3),d(ve,ge*.705,ge*J*.678,pe,o?.08:r?-.51:.22,1.07)}}(r||!l&&!o)&&d(ei(z,A+.67,.078,.071),.197,.181,A,.428,.75)}}return{wood:h,crown:c}}function f3(i){return[.96,1.097,.871][i]}function d3(i){let t=new Float32Array(4913),n=(r,o,l)=>r+17*(o+l*17),s=(r,o,l)=>n(Math.round(8+r*10),Math.round(1+o*11),Math.round(8+l*10));for(let{o:r,w:o,h:l}of i)t[s(r.x,r.y,r.z)]+=o*l*2.7;for(let r=15;r>=0;r--)for(let o=1;o<16;o++)for(let l=1;l<16;l++){let h=n(l,r+1,o);t[h-17]+=.32*t[h]+.141*(t[h-289]+t[h+289]+t[h+1]+t[h-1])}return r=>.54+.46*Math.exp(-1.37*(t[s(r.x,r.y,r.z)+17]||0))}function Pm(i,e=!1){let{wood:t,crown:n}=u3(i),s=_t(88191+i*501),r=d3(n),o=Math.floor(i/li),l=o===3,h=o===1,c=[],f=[],u=[],a=[],d=[];function m(g,x,S,y,w,b,v,M){c.push(g.x,g.y,g.z),f.push(x.x,x.y,x.z),u.push(w,b,v,M),a.push(S,y)}for(let{a:g,b:x,s:S,e:y,order:w}of t){if(e&&(w>1||S<.0019))continue;let b=x.clone().sub(g).normalize(),v=b.clone().cross(sn(.43,.1,.83)).normalize(),M=v.clone().cross(b).normalize(),T=e?w?3:5:w===0?10:w===1?6:4,C=r(g);for(let R=0;R<=T;R++){let P=c.length/3,A=R/T,E=A*2*fo,I=v.clone().multiplyScalar(Mn(E)).addScaledVector(M,Dn(E)),D=.98+.07*Dn(E*3)+.036*Mn(E*5+g.y*2);m(g.clone().addScaledVector(I,D*S),I,A,g.y,-1,C,0,0),m(x.clone().addScaledVector(I,D*y),I,A,x.y,-1,C,0,0),R<T&&d.push(P,P+1,P+2,P+2,P+1,P+3)}}let _=0;for(let{o:g,w:x,h:S,az:y,tilt:w,density:b,f:v}of n){let M=_++%3;if(e&&M===2)continue;let T=r(g),R=(h?2:l?4:o===2?6:0)+(v<.5?0:1),P=sn(g.x*1.49,(g.y-(l?.62:.71))*1.13+.095,g.z*1.49).normalize(),A=e?2:M===0?4:3,E=.84+.31*v,I=s()*6.283;for(let D=0;D<A;D++){let F=y+(D===0?0:D===1?1.5:D===2?3.32:4.78)+(s()-.5)*.46,z=D===1?(h?.862:l?.54:1.35)+.23*s():D===2?-.44:w+(s()-.5)*.25,U=(e?1.23:1.03)*(.934+.201*s()),O=sn(Mn(F)*Mn(z),Dn(z),Dn(F)*Mn(z)),V=sn(-Dn(F),0,Mn(F)).applyAxisAngle(O,.78*(s()-.5)),$=O.clone().cross(V).normalize();$.y<0&&$.negate();let ie=c.length/3;for(let[Z,se]of[[0,0],[1,0],[1,1],[0,1]]){let re=(se-.49)*U,fe=(Z-.5)*U,he=g.clone().addScaledVector(O,re*(h?x:S)).addScaledVector(V,fe*(h?S*1.32:x)),ge=P.clone().multiplyScalar(.59).addScaledVector($,.54).addScaledVector(V,.79*fe).addScaledVector(O,.89*re).addScaledVector(h3,.12).normalize();m(he,ge,Z,se,R,T*E*b,v,I)}d.push(ie,ie+1,ie+2,ie+2,ie+3,ie)}}if(!e){let g=_t(867193+i*589),x=o===2;for(let S=0;S<n.length;S++){let{o:y,w,h:b,az:v,tilt:M,f:T}=n[S];if(S%3===2||y.y<.12)continue;let C=r(y),R=v+g()*.92-.46,P=sn(Mn(R)*Mn(M),Dn(M),Dn(R)*Mn(M)),A=sn(-Dn(R),0,Mn(R)),E=c.length/3;for(let z=0;z<4;z++){let U=y.clone().addScaledVector(P,(z>>1)*w*.53).addScaledVector(A,(z%2-.5)*.00119);m(U,sn(0,1,0),z%2,z>>1,-1,C,0,0)}d.push(E,E+1,E+2,E+1,E+2,E+3);let I=h||l,D=I?7:5,F=g()*2*fo;for(let z=0;z<D;z++){let U=R+(z/(D-1)-.5)*(I?1.27:3.2)+.39*g(),O=M*.45+(g()-.49)*(I?.61:1.32),V=(I?.026:.0156)*(.54+.78*g()),$=V*(I?.062:x?.335:.233)*(.76+.52*g()),ie=sn(Mn(U)*Mn(O),Dn(O),Dn(U)*Mn(O)),Z=sn(-Dn(U),0,Mn(U)).applyAxisAngle(ie,(g()-.5)*1.7),se=ie.clone().cross(Z).normalize();se.y<0&&se.negate();let re=C*(.726+g()*.55),fe=c.length/3,he=y.clone().addScaledVector(P,(.23+.3*g())*w),ge=(J,j,ye,pe)=>{let ve=he.clone().addScaledVector(ie,J*V).addScaledVector(Z,$*j).addScaledVector(se,ye*V),te=se.clone().addScaledVector(Z,j*.62).addScaledVector(ie,(J-.53)*.82).normalize();m(ve,te,j*.49+.5,J,-2,re*pe,T,F)};ge(0,0,0,.58),ge(.43,-1,.047,.95),ge(.54,0,.089,1.13),ge(.49,1,.046,.87),ge(1,0,-.041,1.07),d.push(fe,fe+1,fe+2,fe,fe+2,fe+3,fe+1,fe+4,fe+2,fe+2,fe+4,fe+3)}}}let p=new bt;for(let[g,x,S]of[["position",c,3],["normal",f,3],["uv",a,2],["detail",u,4]])p.setAttribute(g,new nt(x,S));return p.setIndex(d),p}var Hu=new WeakMap;function Ea(i){if(Hu.has(i))return Hu.get(i);let e=i.heights,t=new Uint8Array(2304*2304),n=new Ut(t,2304,2304,yn);n.wrapS=n.wrapT=cs,n.minFilter=n.magFilter=dt,n.needsUpdate=!0;let s=new Set,r=!1;function o(c,f,u){let a=c+":"+f;if(!s.has(a)){s.add(a);for(let d=0;d<u.length;d+=8){let m=u[d+6]>=Xn,_=u[d+6]/li|0,p=u[d+3]*.25,g=u[d]*.25+2304*.5,x=u[d+2]*.25+2304*.5,S=u[d+1],y=1/p,w=_===1,b=_===4,v=m?.5:w?.263:b?.235:_===3?.339:.434,M=m?.164:w?.495:b?.649:_===3?.72:.76,T=m?.485:w?.592:b?.544:_===3?.491:.612,C=.092*y+.031,R=1/(v+C),P=1/(T+C),A=(m?116:161+91*u[d+5])*Math.min(1,p*.72),E=Math.ceil(p*.49),I=Math.ceil(p*(m?.74:1.28)),D=Math.max(0,Math.floor(g)-E),F=Math.min(2303,Math.ceil(g)+I),z=Math.max(0,Math.floor(x)-E),U=Math.min(2303,Math.ceil(x)+I);for(let O=z;O<=U;O++){let V=(O-x)*y,$=2304*O;for(let ie=D;ie<=F;ie++){let Z=(ie-g)*y,se=.707107*(Z-V)*R;if(Math.abs(se)>1.17)continue;let re=(e[$+ie]-S)*.25*y,fe=(.707107*(Z+V)+1.11423*re-M)*P,he=1-(w?.31:b?.11:.044)*Math.min(.94,Math.max(-1,fe)),ge=1-fe*fe-se*se/(he*he),J=1-(Z*Z+V*V)*6.4,j=Math.max(ge,J*.537);if(j<=0)continue;let ye=A*j*(2-j);t[$+ie]<ye&&(t[$+ie]=ye)}}}u.length&&(r=!0)}}function l(){r&&(n.needsUpdate=!0,r=!1)}let h={texture:n,paint:o,upload:l,rider:new B(0,-100,0)};return Hu.set(i,h),h}var Zc=`
uniform sampler2D petalMap,relief,treeCover,biome,basin,weather,cliff,stone,farmland,meadow,grass,pebble;
uniform vec3 rider;
uniform float tm,power,uTreeRange;
varying vec3 wp;
#define sun uSun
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
${gi}
${Jn}
vec3 air(vec3 c,vec3 rd,float d){
  vec4 fog=airPath(rd,d,wp.y);
  return mix(c,fog.rgb,fog.a);
}
float shadow(){
  vec3 q=wp-rider;
  vec2 u=(q.xz-q.y*uSun.xz/uSun.y)*vec2(1.5,1.);
  return 1.-.55*exp(-dot(u,u)/(1.+abs(q.y)*.24)-abs(q.y)*.23);
}
`,p3=Zc+`
${Yc}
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
`,Im=Zc+In+Lc+nm+Gp+Mm+lo+`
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
  float k=2.44+smoothstep(1240.,5900.,dist)*3.36;
  vec2 s=vec2(k,0.);
  vec3 n=normalize(vec3(high(p-s)-high(p+s),k*2.,high(p-s.yx)-high(p+s.yx)));
  #ifdef OUTCROP
    vec3 facetN=normalize(cross(dFdx(wp),dFdy(wp)));
    n=normalize(mix(n,facetN,.496-.269*smoothstep(-.6,-.17,-dot(n,facetN))));
  #endif
  vec2 puv=p*.021+vec2(.38,-.053)*h*.018;
  vec3 rough=texture2D(farmland,puv,-.31).rgb;
  float turf=texture2D(farmland,p*.0058+vec2(.62,.47)).g;
  float fine=texture2D(meadow,p*.181).g;
  float fadeDetail=1.-smoothstep(1460.,4640.,dist);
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
  c=turfTint(c,wp,n,dist);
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
  vec3 rc=texture2D(cliff,p*.031,-.43).rgb*axis.y
      +texture2D(cliff,wp.zy*vec2(.027,.018),-.43).rgb*axis.x
      +texture2D(cliff,wp.xy*vec2(.027,.018),-.43).rgb*axis.z;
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
  #ifndef OUTCROP
    if(tracks>0&&dist<18.&&max(beach,snow)>.17){
      float depth=impression(wp.xz)*(1.-smoothstep(10.,18.,dist));
      c*=1.-depth*(snow*vec3(.331,.268,.19)+beach*vec3(.31,.32,.33));
    }
  #endif
  vec2 dn=mix(texture2D(grass,p*.187).rg-.5,texture2D(stone,st*3.73).rg-.5,face);
  dn+=.55*(texture2D(pebble,puv).rg-.5);
  n=normalize(n+vec3(dn.x,0.,dn.y)*(.46+face*.66)*fadeDetail);
  float diff=max(dot(n,sun),0.);
  float rim=pow(max(dot(n,vec3(.7,.32,.63)),0.),2.);
  float sh=(.55+.45*occ.r)*(.61+.39*occ.g)*sqrt(sunVisibility(wp));
  vec3 light=vec3(.24,.36,.58)*skyFill*(.57+.43*n.y)+keyLight*vec3(1.42,1.24,.92)*diff*sh*sh;
  light*=(.598+.402*occ.g)*(.702+.501*convex);
  light+=skyFill*vec3(.085,.113,.172)*rim*face;
  vec3 snowLight=vec3(.259,.388,.624)*skyFill*(.66+.39*n.y)+vec3(.981,.912,.831)*keyLight*diff*sh;
  light=mix(light,snowLight,snow*.84);
  float forestDist=length(ray*vec3(1.,.44,1.));
  float cover=rootMoss*(1.-smoothstep(.65,1.,forestDist/uTreeRange));
  float local=contactShadow(wp,.00015);
  float farTrees=cover*(.29+.71*smoothstep(88.,175.,dist))*(.63+.37*sh);
  vec3 col=c*c*light*mix(shadow(),1.,solePoints[0].w*.63)*bootShade(wp)*mix(vec3(1.),vec3(.22,.31,.47),farTrees);
  col*=mix(mix(vec3(.234,.29,.45),vec3(.464,.526,.68),face*.87),vec3(1.),local);
  col*=mix(vec3(.427,.515,.663),vec3(1.),grassLight(wp));
  col+=surfaceLight*vec3(.014,.016,.006)*diff*(1.-face)*sh;
  float spec=pow(max(.0,dot(normalize(sun-normalize(ray)),n)),43.);
  col+=keyLight*vec3(.143,.166,.179)*washed*spec*sh*local*beach;
  col+=c*c*warmStone(wp,n,tm);
  gl_FragColor=vec4(air(col,normalize(ray),dist),1.);
}
`,m3=Zc+Cm;function g3(){let i=[],e=[],n=[];for(let r of[.25,128,64,32,16,8,4,2,1,.5]){let o=i.length/3;for(let l=-128;l<=128;l++)for(let h=-128;h<=128;h++){let c=i.length/3;if(i.push(h*r,r,l*r),l===128||h===128||r!==.25&&h>=-128/2&&h<128/2&&l>=-128/2&&l<128/2)continue;let f=c+256+1;e.push(c,f,c+1,c+1,f,f+1)}r<=8&&r>.25&&n.unshift(e.length)}let s=new bt;return s.userData.indices=n,s.setAttribute("position",new nt(i,3)),s.setIndex(e),s}function Lm(i,e){let t=(u,a=!1)=>{let d=new Yt(e.assets[u+".webp"]);return d.flipY=!1,d.wrapS=d.wrapT=a?cs:Ht,d.anisotropy=8,d.needsUpdate=!0,d},n=new Ut(e.heights,2304,2304,yn,Zn);n.magFilter=n.minFilter=dt,n.wrapS=n.wrapT=cs,n.needsUpdate=!0,i.userData.relief=n;let s={baseScale:1,uTreeRange:1,petalMap:wm(),turfLayer:bm(),relief:n,treeCover:Ea(e).texture,weather:t("sun",!0),biome:t("biomes",!0),basin:t("basin",!0),cliff:t("rock_face_04diff"),stone:t("rock_face_04nor_gl"),farmland:t("aerial_grass_rockdiff"),pebble:t("aerial_grass_rocknor_gl"),meadow:t("leafy_grassdiff"),grass:t("leafy_grassnor_gl"),rider:Ea(e).rider,tm:0,power:0},r=Object.fromEntries(Object.entries(s).map(([u,a])=>[u,{value:a}]));Object.assign(r,so(i).uniforms,Vp(i),i.userData.weather);let o=i.userData.wind=_m(i,e,r),l=new Qe(g3(),new et({uniforms:r,vertexShader:p3,fragmentShader:Im}));l.frustumCulled=!1;let h=fm(i,r);i.userData.clipmap=(u,a)=>{h(u);let d=u.position,m=Math.min(Math.abs(d.y),Math.abs(d.y-e.ground(d.x,d.z))),_=Math.max(a===0?2:0,m>143?4:m>72?3:m>36?2:m>16?1:0);r.uTreeRange.value=[2440,3920,4820][a],r.baseScale.value=1<<_,l.geometry.setDrawRange(0,l.geometry.userData.indices[_])};let c=new Qe(new Ct(35e3,35e3,20,20).rotateX(-Math.PI/2),new et({uniforms:r,vertexShader:Zc+Em,fragmentShader:m3}));c.frustumCulled=!1,i.add(l,c);let f=Tm(i,c,r);return pm(i,r),vm(i,e,r,Im),(u,a,d,m,_)=>{o.update(u,a,m,d,_),f(u,a,m,d,_),r.tm.value=u,r.rider.value.copy(a),r.power.value=d}}var v3=`
${gi}
${Jn}
attribute vec4 root,variant;
uniform float uTime,uFar,uNear,uSolid,uCaster;
uniform vec4 uShadowRegion;
varying vec2 st;
varying vec4 tree,part,atmos;
varying vec3 pos,N;
varying vec4 habitat;
#ifdef CARD
  uniform sampler2D relief;
  ${Yc}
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
  float bush=step(${Xn}.,variant.z);
  float id=mod(variant.z,${Xn}.);
  float d=length(delta),species=floor(id/${li}.);
  float breeze=sin(root.x*.096+root.z*.145-uTime*1.72)*.63+.31*cos(root.z*.29+uTime*2.31);
  float phase=variant.x*6.283185;
  float h=root.w;
  float reach=mix(uNear*clamp(.42+h*.084,.87,2.04),uSolid*.95,bush);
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
    pos=center+(side*position.x*mix(1.,1.32,bush)+upper*position.y*mix(1.,.638+.63*abs(dir.y),bush))*h*${Gu.toFixed(3)};
    float heading=mod((atan(dir.x,dir.z)+phase)*(${Xs}./6.2831853),${Xs}.);
    float pitch=asin(clamp(dir.y,0.,1.))*(${po-1}./1.57079633);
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
  vec3 local=(pos-root.xyz)/h;
  float form=species==4.?4.56:species==1.?3.95:2.23;
  habitat=vec4(local.x*form,(local.y-.61)*2.31,local.z*form,local.y);
  if(tree.w<.003){gl_Position=vec4(2.,2.,2.,1.);return;}
  tree.y*=sqrt(sunVisibility(root.xyz));
  atmos=airPath(-delta/max(.001,d),d,pos.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`,x3=`
${In}
${Ei}
uniform float uCaster;
varying vec2 st;
varying vec4 tree,part,atmos;
varying vec3 pos,N;
varying vec4 habitat;
uniform sampler2D uAtlas;
uniform highp sampler3D billows;
uniform vec3 rider;
#ifdef CARD
  varying vec4 atlas;
  varying vec3 side,upper;
  vec4 samplePose(float heading,float pitch){
    vec2 q=st-.5;
    float theta=pitch*(1.57079633/${po-1}.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/${Xs}.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/${Gu.toFixed(3)})*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,${Xs}.)+pitch*${Xs}.;
    vec2 at=vec2(atlas.z,${Xs*po-1}.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(${Xn}.,${Xs*po}.),-.77);
    raw.rg=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*(raw.rg-.5*raw.a)+.5*raw.a;
    return raw;
  }
  // Blend the silhouettes in premultiplied space, favouring the
  // better-covered view on the edge of a branch.
  vec4 joinViews(vec4 a,vec4 b,float t){
    return mix(a,b,t+(b.a-a.a)*t*(1.-t)*.57);
  }
  vec4 pose(float pitch){
    float a=floor(atlas.x),blend=smoothstep(.323,.677,fract(atlas.x));
    vec4 p=samplePose(a,pitch);
    if(blend>.003)p=joinViews(p,samplePose(a+1.,pitch),blend);
    return p;
  }
#endif
void main(){
  vec3 n=normalize(N);
  float value=0.,alpha=1.,bark=0.;
  #ifdef CARD
    float slope=min(${po-1}.,atlas.y);
    float lo=floor(slope),blend=smoothstep(.157,.843,fract(slope));
    vec4 b=pose(lo);
    if(blend>.003)b=joinViews(b,pose(lo+1.),blend);
    alpha=b.a;
    if(alpha<.31+(1.-tree.w)*.692)discard;
    b.rgb/=max(.001,b.a);
    vec2 normal=clamp(2.*b.rg-1.,-1.,1.);
    n=normalize(side*normal.x+upper*normal.y+n*sqrt(max(.0,1.-dot(normal,normal))));
    value=clamp((b.b-.339)/.657,.19,1.);
    bark=1.-smoothstep(.164,.296,b.b);
  #else
    vec3 rel=pos-cameraPosition;
    vec3 aim=rider+vec3(0.,1.,0.)-cameraPosition;
    float proj=clamp(dot(rel,aim)/max(.001,dot(aim,aim)),0.,1.);
    float gap=length(rel-proj*aim);
    if(length(rel)<.44 || gap<.96)discard;
    if(part.x< -1.5){
      if(tree.w<.14+.81*part.z)discard;
      value=part.y;
    }else if(part.x<-.5){
      if(tree.w<.35)discard;
      float grain=sin(st.x*105.+cos(st.y*91.)*.4+sin(st.y*19.)*1.7);
      float barkRidge=.205*sin(st.x*43.+sin(st.y*43.)*.8)+.134*grain+.07*cos(192.*st.x+st.y*147.);
      value=part.y*(.75+barkRidge);
      bark=1.;
    }else{
      vec2 cell=vec2(mod(part.x,4.),1.-floor(part.x*.25));
      vec4 b=texture2D(uAtlas,(cell+st*.971+.0145)*vec2(.25,.5),-.63);
      alpha=b.a;
      if(alpha<.344+(1.-tree.w)*.651)discard;
      value=clamp(part.y*(1.19*b.r/alpha-.114),.213,1.15);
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
  if(type>3.5)pigment=mix(vec3(.259,.417,.211),vec3(.577,.693,.252),variation);
  vec3 sun=uSun;
  float exposure=clamp(dot(n,sun)*.68+.32,.0,1.);
  float thin=clamp(dot(-sun,normalize(cameraPosition-pos)),.0,1.);
  float luminosity=clamp(value*1.57-.097,.33,1.33);
  #ifdef CARD
    float angular=1.-smoothstep(1030.,2430.,distance(pos,cameraPosition));
    luminosity=clamp(.37+value*.966,.29,1.348);
    luminosity*=mix(1.,.921+.136*smoothstep(.615,1.,value),angular);
  #endif
  pigment*=mix(vec3(.81,.935,1.07),vec3(1.057,1.018,.928),smoothstep(.415,.88,value));
  pigment*=mix(vec3(.871,.92,.974),vec3(1.,1.,1.),smoothstep(.43,.83,variation));
  // Preserve the direction of a whole crown across LODs. Individual
  // leaves receive cooler skylight inside and sunlit tips on the outside.
  float height=smoothstep(.205,.97,habitat.w);
  float lightSide=dot(habitat.xyz,sun);
  float inside=1.-smoothstep(.12,.893,length(habitat.xyz));
  float canopy=.818+.136*height+.142*smoothstep(-.28,.64,lightSide)-.065*inside;
  float distanceToLeaf=length(cameraPosition-pos);
  float twig=1.-smoothstep(112.,329.,distanceToLeaf);
  if(twig>.001&&bark<.99){
    vec4 clusters=textureLod(billows,pos*.0497,0.);
    vec4 frond=textureLod(billows,pos*.1377,0.);
    float opacity=.61*clusters.g+.41*frond.r;
    float centre=smoothstep(.132,.78,opacity);
    float scatter=mix(1.,.829+.284*centre,twig);
    canopy*=scatter;
    exposure*=mix(1.,.739+.362*centre,twig);
  }
  luminosity=clamp(luminosity*canopy,.282,1.31);
  vec3 leaf=pigment*pigment*luminosity*luminosity;
  vec3 sky=vec3(.306,.431,.596)*(.817+.29*n.y);
  vec3 light=vec3(1.25,1.177,.841)*exposure*lit*lit;
  light+=vec3(.273,.287,.119)*thin*thin*lit*value*exposure;
  vec3 view=normalize(cameraPosition-pos);
  float fresnel=pow(max(.0,1.-abs(dot(n,view))),3.);
  float glossy=pow(max(.0,dot(n,normalize(sun+view))),32.);
  vec3 sheen=(.021*glossy+.037*fresnel)*lit*contact*exposure*vec3(.83,1.,.637);
  light*=(.116+.884*contact)*keyLight;
  sheen*=keyLight;
  sky*=(.7+.3*contact)*skyFill;
  vec3 color=leaf*(sky+light)+sheen+skyFill*vec3(.006,.009,.011)*(1.-.67*exposure);
  vec3 stem=vec3(.168,.113,.079)*(.82+.44*value)*(sky*.76+light);
  color=mix(color,stem,bark);
  gl_FragColor=vec4(mix(color,atmos.rgb,atmos.a),1.);
}
`,Gt=384,Wu=i=>((i+12)%48+48)%48,Dm=i=>11.5-Math.abs(Wu(i)-23.5);function y3(i,e,t,n){let s=Dm(e),r=Dm(t),o=_t(Math.imul(s,2654435769)^Math.imul(r,1884655161)),l=_t(Math.imul(s,50467)^Math.imul(r,870561)),h=[],c=1e9,f=-1e9;for(let d=0;d<3136;d++){let m=(s+(d%56+o())/56)*Gt,_=(r+((d/56|0)+o())/56)*Gt,p=i.height(m,_);if(p<.37||p>955)continue;let g=i.forest(m,_),x=i.flower(m,_),S=x>.38&&Math.sin(m*.022+_*.008)*.53+Math.sin(_*.031)*.47>.39,y=.5+.29*Math.cos(.028*m+1.4*Math.sin(.039*_))+.21*Math.sin(.061*_+.017*m),w=1-Y(3,17,p),b=Y(.04,.97,y),v=.5+.29*Math.sin(.23*m+.09*_)+.21*Math.cos(.186*_-.157*m),M=g*(.65+.36*b+.13*v),T=w*(.15+.33*y)*Y(.29,.77,v)*Y(.54,2.18,p);if(o()>Math.max(M,S?.073:0,T))continue;let C=i.slope(m,_);if(C>1.26+.29*o()||o()<Y(.48,1.42,C)*.68)continue;let R=Y(.16,.68,C),P=Y(69,344,p),A=Y(272,665,p),E=.5+.28*Math.sin(.018*m+.004*_)+.22*Math.sin(.019*_+.013*m),I=0;S||x>.28&&o()<.49?I=2:o()<w*(.31+.56*E)?I=4:o()<.045+P*(.19+.52*E)+.31*A?I=1:o()<.054+R*(.49+.43*b)+.32*P?I=3:o()<.115*E&&(I=4);let D=I*li+Math.floor(o()*li),F=o()<.178?.42+.27*o():.755+.586*o(),z=[13.9,17.8,9.6,12.3,14.6][I]*F*(.823+.334*v)*(.85+.253*g)*(1-.395*R)*(1-.32*w)*(1-.263*A),U=i.height(m+3,_)-i.height(m-3,_),O=i.height(m,_+3)-i.height(m,_-3),V=Ce((.86+.087*(U+O))/Math.sqrt(1+C*C),.235,1),$=i.shade(m,_)*(.48+.52*V),ie=Ce(.343*o()+.272*b+.194*E+.186*v+.017+(I===2?.32*(o()-.37):0));if(co(m,_,1.18))continue;let Z=o();ba(m,_,.25*z)||h.push(m,p-.116-C*.48,_,z,Z,$,D,ie),c=Math.min(c,p-z*.21),f=Math.max(f,p+z*1.23);let se=Math.floor((.96+1.33*R+.76*b+.34*w)*l()*1.42);for(let re=0;re<se;re++){let fe=l()*Math.PI*2,he=z*(.17+l()*.29),ge=m+Math.sin(fe)*he,J=_+Math.cos(fe)*he,j=i.height(ge,J);if(j<.15||i.slope(ge,J)>1.29)continue;let ye=Math.min(6.6,z*(.144+.287*l()));ba(ge,J,.9)||h.push(ge,j-.21*ye-.12,J,ye,l(),$*(.56+.37*l()),Xn+Math.floor(l()*3),.18+.42*l())}}let u=_t(Math.imul(s,265298999)^Math.imul(r,112587234)^12733);for(let d=0;d<729;d++){let m=(s+(d%27+u())/27)*Gt,_=(r+((d/27|0)+u())/27)*Gt,p=i.height(m,_);if(p<49||p>849)continue;let g=i.forest(m,_),x=i.slope(m,_),S=Y(.29,.86,x)*(1-Y(1.17,1.83,x)),y=.53+.28*Math.sin(m*.032+_*.067)+.19*Math.sin(m*.153-_*.049),w=Y(49,131,p)*(1-Y(544,849,p))*(1-.84*g);if(u()>y*w*S*.817||co(m,_,2))continue;let b=i.height(m-4,_)-i.height(m+4,_),v=i.height(m,_-4)-i.height(m,_+4),M=Math.atan2(v,b),T=u()<.7?1:2;for(let C=0;C<T;C++){let R=3.1+6.4*u(),P=m-Math.sin(M)*R*C,A=_+Math.cos(M)*R*C,E=i.height(P,A),I=(6.4+5.7*u())*(1-.23*C)*(.81+y*.23),D=u()<.13+Y(301,650,E)*.27?1:3;if(C>0&&(i.slope(P,A)>1.46||co(P,A,1)))continue;let F=D*li+Math.floor(u()*li),z=i.shade(P,A)*(.83+.156*u());h.push(P,E-.214-.38*x,A,I,u(),z,F,.14+.43*u()),c=Math.min(c,E-I*.22),f=Math.max(f,E+I*1.23)}}let a=new Float32Array(h);if(n.paint(s,r,a),s!==e||r!==t){let d=Wu(e)<24?1:-1,m=Wu(t)<24?1:-1;for(let _=0;_<a.length;_+=8)a[_]=(e+.5)*Gt+d*(a[_]-(s+.5)*Gt),a[_+2]=(t+.5)*Gt+m*(a[_+2]-(r+.5)*Gt)}return{data:a,lo:c,hi:f}}function Nm(i,e,t,n,s){let r=new Kt;for(let[f,u]of Object.entries(t.attributes))r.setAttribute(f,u);r.setIndex(t.index);let o=new Un(s||new Float32Array(n*8),8);s||o.setUsage(ks),r.setAttribute("root",new Zt(o,4,0)),r.setAttribute("variant",new Zt(o,4,4)),r.instanceCount=s?n:0;let l=Gs(new Qe(r,e)),h=[],c=s?null:Hs(i,l,o);return l.frustumCulled=!1,l.name=s?"\u6797\u51A0":"\u4E54\u6728",i.add(l),{mesh:l,n:0,push(f,u){if(this.n>=n)return;let a=this.n++,d=h[a]??={points:new Float32Array(8),box:new hn,shown:!1},m=f[u],_=f[u+1],p=f[u+2],g=f[u+3],x=g*.862+.47;d.box.min.set(m-x,_-g*.17,p-x),d.box.max.set(m+x,_+g*1.27,p+x);for(let S=0;S<8;S++)d.points[S]=f[u+S];d.shown=!1},publish(){let f=c.reset();for(let u=0;u<this.n;u++)f.push(h[u])},dispose(){c?.dispose(),i.remove(l),r.dispose()}}}function Fm(i,e,t){let n=M=>{let T=new Yt(e.assets[M+".webp"]);return T.premultiplyAlpha=!0,T.needsUpdate=!0,T.anisotropy=M==="sprigs"?8:4,T},s=n("canopy"),r=n("sprigs"),o={relief:{value:i.userData.relief},...so(i).uniforms,...i.userData.weather,uTime:{value:0},uFar:{value:0},uNear:{value:0},uSolid:{value:0},rider:{value:t.rider}};function l(M,T){return new et({defines:{[M]:1},uniforms:{...o,uAtlas:{value:T}},side:mt,vertexShader:v3,fragmentShader:x3})}let h=[l("DETAIL",r),l("COARSE",r),l("CARD",s)],c=[new Map,new Map],f=[new Map,new Map];function u(M,T){let C=f[T];return M%=Xn,C.has(M)||C.set(M,Pm(M,T===1)),C.get(M)}let a=new Map,d=[];e.trunks=(M,T,C)=>{for(let R=Math.floor((M-8)/Gt);R<=Math.floor((M+8)/Gt);R++)for(let P=Math.floor((T-8)/Gt);P<=Math.floor((T+8)/Gt);P++){let A=a.get(R+":"+P)?.data;if(A)for(let E=0;E<A.length;E+=8){if(A[E+6]>=Xn||Math.abs(A[E]-M)>8||Math.abs(A[E+2]-T)>8)continue;let I=Math.floor(A[E+6]/li),D=A[E+3]*(I===1?.016:I===4?.018:.024)+.046;C(A[E],A[E+2],D,D,0,A[E+1],A[E+1]+A[E+3]*.66)}}};let m=new B(1e8,1e8,1e8),_=new $e(1e8,1e8),p=-1,g=0,x=new B,S=new $e,y=new Ct(1,1);function w(M,T){let C=o.uFar.value;d.length=0,_.set(M,T),S.set(x.x,x.z);let R=Math.ceil(C/Gt)+1,P=Math.floor(M/Gt),A=Math.floor(T/Gt);for(let E=P-R;E<=P+R;E++)for(let I=A-R;I<=A+R;I++){let D=(E+.5)*Gt,F=(I+.5)*Gt,z=Math.hypot(D-M,F-T),U=E+":"+I;if(z<C+Gt*.98&&!a.has(U)){let O=((D-M)*x.x+(F-T)*x.z)/Math.max(1,z),V=z+Math.max(0,z-658)*(1-Y(-.42,.78,O))*1.86;d.push({i:E,j:I,d:z,priority:V,key:U,cx:D,cz:F})}}d.sort((E,I)=>I.priority-E.priority);for(let[E,I]of a)Math.hypot(I.cx-M,I.cz-T)>C+Gt*1.42&&(I.draw?.dispose(),a.delete(E))}function b(){let M=performance.now(),T=!1;for(;d.length;){let{i:C,j:R,d:P,key:A,cx:E,cz:I}=d.at(-1);if(P>652&&performance.now()-M>(p===0?1.5:2.34))break;P<=652&&(T=!0),d.pop();let{data:D,lo:F,hi:z}=y3(e,C,R,t),U={data:D,cx:E,cz:I};if(D.length){U.draw=Nm(i,h[2],y,D.length/8,D);let O=U.draw.mesh;O.geometry.boundingSphere=new si(new B(E,(F+z)/2,I),Math.hypot(Gt*.708+27,(z-F)*.5)),O.frustumCulled=!0}a.set(A,U),P<662&&(e.solidRevision=(e.solidRevision||0)+1)}(T||!d.length||++g>=5)&&(t.upload(),g=0)}function v(M){let{x:T,y:C,z:R}=M.position;for(let A of c)for(let E of A.values())E.n=0;let P=o.uNear.value*2.04+8;for(let{data:A,cx:E,cz:I}of a.values())if(!(Math.abs(E-T)>Gt*.5+P||Math.abs(I-R)>Gt*.5+P))for(let D=0;D<A.length;D+=8){let F=(A[D]-T)**2+(A[D+1]-C)**2+(A[D+2]-R)**2;if(F>P*P)continue;let z=A[D+3],U=A[D+6],O=U>=Xn,V=O?0:o.uSolid.value*Ce(.68+z*.024,.86,1.22),$=O?o.uSolid.value*.95:o.uNear.value*Ce(.42+z*.084,.87,2.04);for(let ie=0;ie<2;ie++){if(ie===0?O||F>(V+8)**2:F>($+8)**2||!O&&F<(V*.73-8)**2)continue;let Z=c[ie].get(U);Z||(Z=Nm(i,h[ie],u(U,ie),ie===0?412:1900),c[ie].set(U,Z)),Z.push(A,D)}}for(let A of c)for(let E of A.values())E.publish();m.copy(M.position)}return{async prepare(M,T,C,R){this.update(M,T,C);let P=d.length,A=P+Xn*2,E=0;do{let I=performance.now();do if(E<Xn*2)u(E%Xn,Math.floor(E/Xn)),E++;else if(d.length)b();else break;while(performance.now()-I<13);R((P-d.length+E)/A),await new Promise(D=>requestAnimationFrame(D))}while(E<Xn*2||d.length);v(T)},update(M,T,C){let{x:R,z:P}=T.position;o.uTime.value=M,o.uFar.value=[2440,3920,4820][C],o.uNear.value=[77,149,191][C],o.uSolid.value=[23,47,63][C];let A=p!==C;p=C,T.getWorldDirection(x),(d.length&&Math.abs(S.x-x.x)+Math.abs(S.y-x.z)>.71||Math.hypot(R-_.x,P-_.y)>104||A)&&w(R,P),b(),(A||m.distanceToSquared(T.position)>36)&&v(T)},dispose(){for(let M of a.values())M.draw?.dispose();for(let M of c)for(let T of M.values())T.dispose();y.dispose(),s.dispose(),r.dispose();for(let M of h)M.dispose();for(let M of f){for(let T of M.values())T.dispose();M.clear()}a.clear(),d.length=0}}}var qu=[34,59,73];function _3(){let i=[],e=[],t=[],n=_t(25798053);for(let r=0;r<7;r++){let o=r*2.39996,l=.68*Math.sqrt((r+.11)/7),h=l*Math.cos(o),c=l*Math.sin(o),f=.17+.17*n();for(let u=0;u<6;u++){let v=function(M,T,C,R){i.push(y+d*M*_+m*p*T,C,w+m*M*_-d*p*T),e.push(R*x,.19+.62*r/7)},a=u*2.39996+n()+o,d=Math.cos(a),m=Math.sin(a),_=.146+.234*n(),p=.014+.023*n(),g=f*(.58+.77*n()),x=.71+.49*n(),S=.012+.087*n(),y=h+d*S,w=c+m*S,b=i.length/3;v(0,-.65,-.056,.261),v(0,.65,-.056,.245),v(.37,-1,g*.77,.747),v(.37,1,g*.765,.914),v(1,0,g*(.78+.39*n()),1.16),t.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4)}}let s=new Kt;return s.setAttribute("position",new nt(i,3)),s.setAttribute("tint",new nt(e,2)),s.setIndex(t),s}var b3=`
${Jn}
${In}
${qs}
attribute vec4 root,field;
attribute vec2 tint;
${ho}
uniform float uTime,uBlades,pastureEnd;
uniform sampler2D treeCover,relief;
uniform vec3 observer;
varying vec3 pigment;
void main(){
  float dist=length(observer-root.xyz);
  float farLimit=pastureEnd*(.92+.08*field.w);
  float growth=smoothstep(uBlades*.47,uBlades*.935,dist)*(1.-smoothstep(.64*farLimit,farLimit,dist));
  if(growth<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
  float rotation=6.283185*field.x;
  mat2 rot=mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation));
  vec2 xy=root.xz+rot*position.xz;
  float y=position.y*root.w;
  float wave=sin(dot(xy,vec2(.39,.28))-1.97*uTime);
  float sway=.103*wave+.053*sin(xy.y*.76+3.4*uTime+.53*rotation);
  float level=textureLod(relief,(xy+4610.)/9216.,0.).r;
  vec3 p=vec3(xy.x,level+y*(.39+.61*growth)-.13*(1.-growth),xy.y);
  p.xz+=vec2(.92,.45)*y*(sway+.07+field.w*.14);
  if(dist<43.&&(solePoints[0].w>.0||uWake[0].w>.01||escortGust>.0||surgeOrigin.w<1.28)){
    vec3 gust=partGrass(p,4);
    vec3 burst=surge(p);
    p.xz+=y*(gust.xy*1.16+burst.xy);
    p.y-=y*max(burst.z,gust.z)*.78;
  }
  float cover=textureLod(treeCover,(xy+4610.)/9216.,0.).r;
  float light=field.y*sunVisibility(root.xyz)*(1.-cover*.46)*(.27+.73*contactShadow(p,.00014));
  float gold=clamp(.48*field.z+.26*field.w+.29*tint.y,.0,1.);
  vec3 leaf=mix(vec3(.024,.104,.015),vec3(.383,.499,.066),gold);
  vec3 illum=skyFill*vec3(.32,.372,.444)+keyLight*light*vec3(.838,.761,.649);
  float edge=dot(vec2(cos(rotation),sin(rotation)),uSun.xz);
  float folded=smoothstep(.14,1.24,tint.x)*(.88+.18*edge+.18*tint.y);
  pigment=leaf*illum*(.237+.995*folded)*(.918+.17*field.w);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,M3="varying vec3 pigment; void main(){gl_FragColor=vec4(pigment,1.);}",Pi=10;function w3(i,e,t){let n=_t(Math.imul(e,1746932769)^Math.imul(t,3257412099)),s=[],r=1/0,o=-1/0;for(let h=0;h<121;h++){let c=Pi*(e+(h%11+n())/11),f=Pi*(t+(Math.floor(h/11)+n())/11),u=i.height(c,f);if(u<.32||u>717)continue;let a=i.forest(c,f),d=i.slope(c,f);if(d>.75||n()<a*.67)continue;let m=Ce(.53+.203*Math.sin(c*.764+f*.15)+.137*Math.cos(f*1.181-c*.71)+.091*Math.cos(c*.227+f*.31)),_=(.62+.34*m+.372*n())*(1-Y(.43,.88,d))*(.54+.46*Y(.25,1.38,u));s.push(c,u,f,_,n(),i.shade(c,f)*(1-.37*a),m,n()),r=Math.min(r,u),o=Math.max(o,u)}let l=new hn(new B(e*Pi-2,r-1,t*Pi-2),new B((e+1)*Pi+2,o+1.62,(t+1)*Pi+2));return{i:e,j:t,box:l,points:new Float32Array(s),shown:!1}}function Um(i,e,t){let n={value:qu[1]},s=new et({uniforms:{...t,pastureEnd:n},side:mt,vertexShader:b3,fragmentShader:M3}),r=_3(),o=21,l=new Un(new Float32Array(o**2*121*8),8);l.setUsage(ms),r.setAttribute("root",new Zt(l,4,0)),r.setAttribute("field",new Zt(l,4,4)),r.instanceCount=0;let h=new Qe(r,s);h.frustumCulled=!1,h.visible=!1,h.name="\u8349\u5761",i.add(h);let c=Hs(i,h,l),f=new B(1e8,1e8,1e8),u=new Map;function a(d,m){if(n.value===qu[m]&&f.distanceToSquared(d.position)<22)return;let _=n.value=qu[m],{x:p,y:g,z:x}=f.copy(d.position),S=Math.floor(p/Pi),y=Math.floor(x/Pi),w=_+16.8,b=Math.ceil(w/Pi),v=c.reset();if(g<838)for(let M=S-b;M<=S+b;M++)for(let T=y-b;T<=y+b;T++){let C=(M+.5)*Pi,R=(T+.5)*Pi;if((p-C)**2+(x-R)**2+(e.height(C,R)-g)**2>w*w)continue;let A=M+","+T,E=u.get(A);E||(E=w3(e,M,T),u.set(A,E)),E.shown=!1,E.points.length&&v.push(E)}for(let[M,T]of u)(g>=838||Math.abs(S-T.i)>b+1||Math.abs(y-T.j)>b+1)&&u.delete(M)}return{update:a,dispose(){u.clear(),c.dispose(),i.remove(h),r.dispose(),s.dispose()}}}var Xu=[10,18,22],mo=Math.PI*2,{sin:$t,cos:dn}=Math;function S3(i){let e=[],t=[],n=[],s=_t(5337+i*776),r=(f,u,a,d,m)=>(e.push(f,u,a),t.push(d,m),e.length/3-1);function o(f,u){for(let a=0;a<=f;a++){let d=u(a/f);a>0&&n.push(d-3,d-2,d-1,d-1,d-2,d)}}function l(f,u,a,d,m,_,p,g,x,S=3){return o(S,y=>{let w=$t(m),b=dn(m),v=p*(y*.42+.58*y*y),M=_*(.52+.49*$t(y*3.71))*(1-.98*y**4),T=u+y*d+g*$t(y*Math.PI),C=x*(.38+.74*y);return r(f+b*v+w*M,T,a+w*v-b*M,0,C*1.16),r(f+b*v-w*M,T,a+w*v+b*M,0,C)})}function h(f,u,a,d,m=1){for(let _=0;_<2;_++)o(3,p=>{let g=_?d:0,x=_?0:d,S=m*(.59+p*.34),y=-.049+(u+.049)*p;return r(f*p*p-g,y,a*p*p-x,0,S),r(f*p*p+g,y,a*p*p+x,0,S)})}if(i===0||i===4){let f=i===4;for(let u=0;u<(f?21:19);u++){let a=s()*mo,d=.08+s()*.14,m=s(),_=f?.47+.78*m:.158+.253*m;l(d*dn(a),-.031,d*$t(a),_,a+.71*s(),f?.015:.011+.009*s(),.113+_*(.27+s()*.57),.04+.076*s(),.91+s()*.31,f?5:3)}if(f)for(let u=0;u<4;u++){let a=2.39*u,d=.32*dn(a),m=.32*$t(a),_=.72+s()*.64;h(d,_,m,.006);let p=.17+.15*s();for(let g=0;g<6;g++){let x=mo*g/6,S=mo*(g+1)/6;o(4,y=>{let w=.021*(.14+$t(y*Math.PI)**.49),b=d+y*.041,v=_+p*y,M=m+y*.023;return r(b+dn(x)*w,v,M+$t(x)*w,3,.81+.24*dn(x)),r(b+dn(S)*w,v,M+$t(S)*w,3,.81+.24*dn(S))})}}}else{let f=i===3,u=f?.815:.537,a=.075+(s()-.5)*.2,d=.101-s()*.237;h(a,u,d,.0038,.89);for(let m=0;m<6;m++){let _=.15+m*.097,p=m*2.39;l(_*_*a,u*_,_*_*d,.044+.091*s(),p,.012+.015*s(),.069+s()*.104,.044,.87+.19*s())}if(f)for(let m=0;m<46;m++){let _=m/45,p=m*2.4+.39*s(),g=.58+.41*(1-_),x=(.019+.013*s())*g,S=u-.294+_*.298,y=a*(S/u)**2,w=d*(S/u)**2,b=r(y,S,w,1,.48);for(let v=0;v<6;v++){let M=mo*v/5,T=x*(1.12+.48*dn(M)),C=r(y+dn(p)*T+$t(p)*x*dn(M)*.88,S+.7*x+x*$t(M)*.88,w+$t(p)*T-dn(p)*x*dn(M)*.88,1,.76+.4*_+.12*$t(M));v&&n.push(b,C-1,C)}}else{let m=i===1,_=m?.059:.046,p=m?8:12,g=(S,y,w,b,v)=>r(a+S,u+y+.31*S+.29*w,d+w,b,v),x=g(0,.014,0,2,1.16);for(let S=0;S<p;S++){let y=mo*S/p,w=_*(.83+.28*s()),b=(m?.22:.11)+.4*s(),v=.88+.22*s(),M=(U,O,V)=>{let $=w*U,ie=w*O*(m?.53:.346);return g(dn(y)*$-$t(y)*ie,w*b*U**1.76+.008*O*O,$t(y)*$+dn(y)*ie,1,v*V)},T=M(0,0,.43),C=M(.52,-.71,.9),R=M(.62,0,.97),P=M(.54,.66,.92),A=M(.924,-.48,1.09),E=M(1.01,0,1.12),I=M(.91,.47,1.09);n.push(T,C,R,R,P,T,R,C,A,R,A,E,R,E,I,R,I,P);let D=g(.014*dn(y),.006,.014*$t(y),2,.81),F=y+mo/p,z=g(.014*dn(F),.006,.014*$t(F),2,.83);n.push(x,D,z)}}}let c=new Kt;return c.setAttribute("position",new nt(e,3)),c.setAttribute("petal",new nt(t,2)),c.setIndex(n),c.computeVertexNormals(),c}var T3=`
${In}
${Jn}
${qs}
attribute vec4 root,variant;
attribute vec2 petal;
uniform float uTime;
${ho}
uniform sampler2D treeCover;
varying vec3 pigment;
uniform vec3 observer;
void main(){
  float dist=length(root.xyz-observer);
  float range=variant.w;
  float proximity=1.-smoothstep(range*.651,range,dist);
  if(proximity<.005){gl_Position=vec4(2.,2.,2.,1.);return;}
  float a=variant.x*6.283185;
  mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
  vec3 d=position*root.w;
  d.xz=rot*d.xz;
  vec3 norm=normal;norm.xz=rot*norm.xz;
  float y=max(0.,d.y);
  float bend=.112*sin(dot(root.xz,vec2(.39,.28))-1.97*uTime)+.049*sin(root.z*.76+3.4*uTime+a*.53);
  d.xz+=vec2(.94,.48)*bend*y*y*1.44;
  vec3 gust=partGrass(root.xyz,4);
  vec3 wave=surge(root.xyz);
  d.xz+=(gust.xy*1.14+wave.xy)*y;
  d.y-=max(wave.z,gust.z)*y*.818;
  // Fade into the short turf with overlapping taper. The plan area of
  // curved grass tips remains visible even directly above the patch.
  d.y*=.66+.34*proximity;
  d.y-=.134*(1.-proximity);
  if(petal.x<.5)d.xz*=.73+.27*proximity;
  // Part meadow stems near the observer so a low lens is not engulfed.
  float clearance=smoothstep(.39,1.03,length(root.xz-observer.xz)+max(.0,observer.y-root.y-1.25));
  d.y=d.y*clearance-.23*(1.-clearance);
  vec3 p=root.xyz+d;
  float hue=variant.z;
  vec3 blossom=hue<.28?vec3(.517,.251,.896):hue<.59?vec3(.955,.106,.247):
    hue<.75?vec3(.98,.901,.779):vec3(1.,.501,.028);
  vec3 leaf=mix(vec3(.058,.143,.021),vec3(.32,.478,.064),variant.x);
  leaf*=mix(vec3(.31,.35,.47),vec3(1.13,1.03,.89),smoothstep(-.031,.33,y));
  vec3 albedo=petal.x<.5?leaf:petal.x<1.5?blossom:petal.x<2.5?vec3(1.,.484,.037):vec3(.294,.121,.047);
  vec3 N=normalize(norm+vec3(.0001,.07,.0));
  float scatter=abs(dot(N,uSun));
  float cover=texture2D(treeCover,(root.xz+4610.)/9216.).r;
  float light=variant.y*sunVisibility(root.xyz)*(1.-cover*.36)*(.22+.78*contactShadow(p,.00014));
  float glow=.43+.64*scatter;
  vec3 illum=skyFill*vec3(.256,.314,.464)+keyLight*light*glow*vec3(1.27,1.146,.816);
  pigment=albedo*petal.y*mix(petal.y,1.,.46*(1.-step(.5,petal.x)))*illum*(.91+.19*variant.x)*(1.-gust*.16);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,A3=`varying vec3 pigment;
void main(){gl_FragColor=vec4(pigment,1.);}`,xi=6;function E3(i,e,t){let n=_t(Math.imul(e,2269958457)^Math.imul(t,2851823201)),s=Array.from({length:5},()=>[]);for(let r=0;r<416;r++){let o=xi*(e+n()),l=xi*(t+n()),h=i.height(o,l);if(h<-.38||h>714)continue;let c=.46+.21*$t(o*.67+l*.41)+.12*$t(l*.94+o*.13),f=.51+.253*$t(o*1.21+l*.51)+.224*dn(l*1.67-o*.36),u=i.slope(o,l);if(u>.85||n()<i.forest(o,l)*.58)continue;let a=i.forest(o,l),d=i.shade(o,l)*(1-.38*a);if(h<c+.26){let x=.58+.23*dn(o*.813+l*.338)+.12*$t(l*.53);h>.142&&n()<Y(.12,.71,h)*.37&&s[0].push(o,h,l,.46+.43*n(),n(),d,0),x>.62&&n()<.028+.14*f&&s[4].push(o,h-.06,l,.55+.46*n()+.236*f,n(),d,0);continue}let m=i.flower(o,l),_=(.57+.54*n()+.31*f)*(1-.47*Y(.2,.89,u));if(n()<.85&&s[0].push(o,h,l,_,n(),d,0),n()>.79*m+.027)continue;let p=n()<.13?n():i.flowerHue(o,l),g=p<.28&&n()<.67?3:n()<.53?1:2;s[g].push(o,h,l,_,n(),d,p)}return s.map(r=>new Float32Array(r))}function zm(i,e,t){let n=t.observer={value:new B},s=new et({uniforms:t,side:mt,vertexShader:T3,fragmentShader:A3}),r=[0,1,2,3,4].map(f=>{let u=S3(f),a=[24600,7200,7200,7200,4200][f],d=new Un(new Float32Array(8*a),8);d.setUsage(ms),u.setAttribute("root",new Zt(d,4,0)),u.setAttribute("variant",new Zt(d,4,4)),u.instanceCount=0;let m=new Qe(u,s);return m.layers.enable(5),m.name=["\u8349\u53F6","\u79CB\u82F1","\u96CF\u83CA","\u7FE0\u96C0","\u9999\u84B2"][f],m.frustumCulled=!1,m.visible=!1,i.add(m),{m,geo:u,staging:new Float32Array(8*a),capacity:a,id:f,visibility:Hs(i,m,d)}}),o=new Map,l=new B(1e8,1e8,1e8),h=-1;function c(f,u){if(n.value.copy(f.position),l.distanceToSquared(f.position)<7.5&&h===u)return;l.copy(f.position),h=u;let a=Xu[u],{x:d,y:m,z:_}=l,p=Math.floor(d/xi),g=Math.floor(_/xi),x=[];if(m<775){let S=a+xi+3,y=Math.ceil(S/xi);for(let w=p-y;w<=p+y;w++)for(let b=g-y;b<=g+y;b++){let v=(w+.5)*xi,M=(b+.5)*xi,T=(v-d)**2+(e.height(v,M)-m)**2+(M-_)**2;if(T>S**2)continue;let C=w*1e5+b,R=o.get(C);R||(R={i:w,j:b,patch:E3(e,w,b)},o.set(C,R)),x.push([T,R])}}x.sort((S,y)=>S[0]-y[0]),i.userData.inGrass=!1;for(let{staging:S,visibility:y,id:w,capacity:b}of r){let v=y.reset(),M=a*(w===4?1.07:w===3?.58:w===0?1:.709),T=0;for(let[C,R]of x){if(C>(M+7.3)**2)break;let P=R.patch[w],A=T,E=1/0,I=-1/0;for(let D=0;D<P.length&&T<b;D+=7){if((d-P[D])**2+(m-P[D+1])**2+(_-P[D+2])**2>(M+3.2)**2)continue;let F=8*T++;for(let z=0;z<7;z++)S[F+z]=P[D+z];S[F+7]=M,E=Math.min(E,P[D+1]),I=Math.max(I,P[D+1])}if(T>A){let D=R.i*xi,F=R.j*xi,z=w===4?2.73:1.83,U=new hn(new B(D-z,E-.54,F-z),new B(D+xi+z,I+z,F+xi+z));v.push({box:U,points:S.subarray(A*8,T*8),shown:!1})}}T&&(i.userData.inGrass=!0)}for(let[S,{i:y,j:w}]of o)(Math.abs(p-y)>5||Math.abs(g-w)>5||!x.length)&&o.delete(S)}return{update:c,dispose(){o.clear();for(let{m:f,geo:u,visibility:a}of r)a.dispose(),i.remove(f),u.dispose();s.dispose()}}}var C3=`
${gi}
${Jn}
${qs}
${In}
uniform float uTime, uField, uBlades;
uniform sampler2D treeCover,relief;
${ho}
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
    // Near/middle grass is geometric. Reserve silhouette cutouts for
    // grazing angles where they add density between real blades.
    float forwardH=textureLod(relief,(origin.xz+3.5*away+4610.)/9216.,0.).r;
    float tangent=(forwardH-origin.y)/3.5;
    float face=clamp((toward.y-length(toward.xz)*tangent)*inversesqrt(1.+tangent*tangent)/max(.01,dist),0.,1.);
    float aerialView=smoothstep(.068,.373,max(.82*slope,face));
    float cutoff=mix(1.,1.-smoothstep(16.+6.*sc.x,49.+7.*sc.y,dist),aerialView);
    float drift=3.7*sc.x+2.2*sc.y;
    float incline=smoothstep(.043,.231,max(.77*slope,face)+density*.08);
    float tufts=1.-smoothstep(31.+drift,81.+drift*2.,dist)*incline;
    float edgeTufts=tufts*(1.-smoothstep(.23,.611,max(slope,face)))*mix(.54,1.,distant);
    visibility*=mix(edgeTufts,cutoff,bloom);
    if(visibility<.092){gl_Position=vec4(2.,2.,2.,1.);return;}
    float thick = mix(1.,1.27,distant);
    float above=smoothstep(.34,.85,slope);
    float a = mix(slope*slope*1.21,1.57079,above);
    if(bloom<.5)visibility*=1.-.125*above;
    vec3 lift = vec3(-away.x*sin(a),cos(a),-away.y*sin(a));
    float w=size*mix(1.,.84,bloom)*mix(1.,1.85,distant)*(1.+.12*above);
    float h=size*(.91+.22*sc.y);
    if (spec==0. || spec==3.) {
      w=size*mix(1.43,1.115,above)*thick;
      h=size*mix(.72,1.06,above)*thick;
    }
    float ground = h*mix(.29+.22*slope,.144,above*(1.-bloom));
    if(bloom<.5){
      float settle=smoothstep(8.,41.,dist)*(.62+.38*incline);
      ground-=h*settle*(.136+.065*sc.x)*(1.-.87*above);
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
    if (dist<65.) {
      vec3 gust=partGrass(origin,6);
      vec3 wave=surge(origin);
      float moved=max(gust.z,wave.z);
      p.xz+=(gust.xy*1.15+wave.xy*.91)*h*uv.y;
      p.y-=moved*h*.623*uv.y;
      vColor*=1.-moved*.27;
      vec3 riderDelta=origin-uWake[0].xyz;
      vec2 occluded=riderDelta.xz-riderDelta.y*uSun.xz/uSun.y;
      vColor*=1.-.38*exp(-dot(occluded,occluded)/1.73-abs(riderDelta.y)*.38);
    }
    float canopyShade=texture2D(treeCover,(origin.xz+4610.)/9216.).r;
    vColor*=mix(vec3(1.),vec3(.49,.62,.79),max(canopyShade*.7,1.-contactShadow(p,.00013)));
    vColor*=.875+.086*sc.y+.14*uv.y+.036*wind;
    if(visibility<.001) {gl_Position=vec4(2.,2.,2.,1.);return;}
  #endif
  vec4 mv=viewMatrix*vec4(p,1.);
  vDist=max(0.,-mv.z);
  vec4 fog=airPath(-normalize(toward),dist,p.y);
  vAtmosphere=fog.rgb*fog.a;
  vColor*=pow(surfaceLight,vec3(.45455))*sqrt(1.-fog.a);
  gl_Position=projectionMatrix*mv;
}
`,R3=`
varying vec3 vAtmosphere;
uniform sampler2D uAtlas;
varying vec2 vUv;
varying vec3 vColor;
varying vec4 vFx;
varying float vDist;
vec4 pigment(float cell){
  vec2 ij = vec2(mod(cell,4.),1.-floor(cell*.25));
  return texture2D(uAtlas,(ij+vUv*.97+.015)*vec2(.25,.5),-.32);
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
          tex.a*=mix(1.,taper*(.29+.71*tip),smoothstep(5.,23.,vDist)*(1.-vFx.w));
          rgb=rgb*mix(vec3(1.),vec3(.906,.881,1.12),vFx.w)+vFx.w*vec3(.184,.182,.093);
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
`;function P3(i,e,t){let n=new Ct,s=new Kt;s.setIndex(n.getIndex());for(let l in n.attributes)s.setAttribute(l,n.attributes[l]);let r=new Un(new Float32Array(t*8),8);r.setUsage(ks),s.setAttribute("root",new Zt(r,4,0)),s.setAttribute("variant",new Zt(r,4,4)),s.instanceCount=0;let o=new Qe(s,e);return o.name="\u8349\u7538",o.frustumCulled=!1,i.add(o),{mesh:o,buffer:r,publish(l){s.instanceCount=l,o.visible=l>0,l&&(r.clearUpdateRanges(),r.addUpdateRange(0,l*8),r.needsUpdate=!0)},dispose(){i.remove(o),s.dispose()}}}var $c=[[12,30,33,0],[12,25,42,1],[24,14,103,3],[24,18,202,4],[48,19,350,5]];function I3(i,e,t,n){let[s,r,,o]=$c[e],l=_t(Math.imul(t,3272800465)^Math.imul(n,2602814467)^Math.imul(o,998201)),h=[],c=o===0||o===3,f=[.76,.75,0,1.14,1.31,3.68][o],u=o===1?.029:o===4?.009:0;for(let a=0;a<r*r;a++){let d=(t+(a%r+l())/r)*s,m=(n+((a/r|0)+l())/r)*s,_=i.height(d,m);if(_<.27+l()*.53||_>725)continue;let p=i.flower(d,m,_);if(!c&&l()>p*.97+u)continue;let g=i.forest(d,m,_);if(l()<g*.69||i.slope(d,m)>(o>=3?.52:.72))continue;let x=.85+.1*Math.sin(d*.41+m*.648)+.06*Math.cos(m*.143-d*.6),S=f*(.66+l()*.86)*x*(_<2.1?.31+.69*Math.min(1,_/1.72):1),y=i.shade(d,m)*(1-.48*g),w=c?p:l()<(o>=4?.091:.146)?l():i.flowerHue(d,m)+.146*(o>=4?1:.62)*(l()-.5)+.057*Math.cos(.18*d+.394*m+Math.sin(m*.119)*1.76);h.push(d,_,m,S,l(),y,o,w)}return new Float32Array(h)}function km(i,e){let t=Ea(e),n=i.userData.wind,s=new Yt(e.assets["flora.webp"]);s.anisotropy=4,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r={...so(i).uniforms,...i.userData.weather,uTime:{value:0},uAtlas:{value:s},uField:{value:1},uBlades:{value:0},treeCover:{value:t.texture},relief:{value:i.userData.relief},...n.plants},o=Fm(i,e,t),l=zm(i,e,r),h=Um(i,e,r),c=new et({uniforms:r,defines:{HERBS:1},vertexShader:C3,fragmentShader:R3,side:mt}),f=P3(i,c,25e4),u=$c.map(()=>new Map),a=1e8,d=1e8,m=1e8,_=-1;function p(S,y,w){let b=0,v=f.buffer.array;for(let M=0;M<$c.length;M++){let[T,,C]=$c[M],R=C*r.uField.value,P=Math.ceil(R/T)+1,A=u[M],E=Math.floor(S/T),I=Math.floor(w/T),D=R+T*.8+10;for(let F=E-P;F<=E+P;F++)for(let z=I-P;z<=I+P;z++){let U=(F+.5)*T,O=(z+.5)*T;if((U-S)**2+(O-w)**2+(e.height(U,O)-y)**2>D**2)continue;let V=F*1e5+z,$=A.get(V);if($||($={i:F,j:z,data:I3(e,M,F,z)},A.set(V,$)),b+$.data.length>v.length)break;v.set($.data,b),b+=$.data.length}for(let[F,z]of A)(Math.abs(E-z.i)>P+1||Math.abs(I-z.j)>P+1)&&A.delete(F)}f.publish(b/8)}function g(S,y,w,b=2){r.uTime.value=S,o.update(S,w,b),l.update(w,b),r.uBlades.value=Xu[b],r.uField.value=[.69,.94,1.11][b],h.update(w,b);let{x:v,y:M,z:T}=w.position;((v-a)**2+(T-d)**2+(M-m)**2>64||b!==_)&&(p(v,M,T),a=v,m=M,d=T,_=b)}function x(){o.dispose(),l.dispose(),h.dispose(),f.dispose(),n.dispose(),c.dispose(),s.dispose(),u.forEach(S=>S.clear())}return{update:g,dispose:x,prepare:o.prepare.bind(o)}}var vr=[0,187,324,513,598,719,831,862,1082,1163,1412,1572,1625,1800].map(i=>i/30),Om=[24.62,30.68];var gr=()=>new B;function Bm(i){let e=0;for(;e<vr.length-2&&vr[e+1]<=i+1e-6;)e++;return e}function Vm(i,e,t,n){let s=i.film,r=Bm(s),o=Y(vr[r],vr[r+1],s),l=2.7+.36*Math.cos(s),h=.16+.34*Math.sin(s*1.13),c=-1.8-1.1*Math.cos(s*.74);switch(r){case 0:l=1.55+o*3.8,h=.12-.8*o,c=-.9-2.1*o;break;case 1:l=4.23+.55*o,h=-.513-.36*o,c=-1.87-1.74*o;break;case 2:l=2.78+2*o,h=-.8,c=-3-1.4*o;break;case 3:l=2.32,h=-.135,c=-3.49;break;case 4:l=1.8,h=-1.49,c=-5.44;break;case 5:l=2+1.7*o,h=.13-.63*o,c=-1-.2*o;break;case 6:l=3.48,h=-.26,c=-1.28;break;case 7:l=2.3+7*o,h=-1-3.8*o,c=-2-7.3*o;break;case 8:l=3.11,h=-2.8,c=-10;break;case 9:l=1.03,h=-.35-.53*o,c=-1.99-.66*o;break;case 10:l=3.4+o*1.2,h=-.56-o,c=-3.6-o*6.3;break;case 11:l=2.17-.08*o,h=-.19-o*.09,c=-1.22;break;case 12:l=1.75+o*.17,h=-.61-.42*o,c=-2.49-1.84*o;break}e.copy(i.p).addScaledVector(t,l).addScaledVector(n,c*Math.cos(i.glide)),e.y+=h+c*Math.sin(i.glide)}function Gm(i,e,t,n,s,r,o){let l=gr(),h=gr(),c=gr(),f=gr(),u=gr(),a=gr(),d=gr().set(0,0,-1),m=new cn;function _(p,g){return p.portraitCenter?p.portraitCenter(g):p.root.localToWorld(g.set(0,1.1,-.72))}return function(g){let x=g.film,S=g.p,y=Bm(x),w=x-vr[y],b=Ce(w/(vr[y+1]-vr[y])),v=b*b*(3-2*b);h.copy(o).multiplyScalar(Math.cos(g.glide)),h.y=Math.sin(g.glide),l.crossVectors(r,h),_(i,c),_(e,f);let M=0,T=0,C=0,R=42,P=0,A=0,E=(U,O,V,$,ie=0,Z=0)=>{n.copy(U).addScaledVector(r,O).addScaledVector(l,V).addScaledVector(h,$),s.copy(U),M=ie,T=Z},I=(U,O,V,$=0,ie=0)=>{u.copy(S),u.y+=1,E(u,U,O,V,$,ie)};switch(y){case 0:{let U=Y(.04,1.956,w),O=Y(1.3,6.62,w);I(1.41+2.8*O,1.16+5.3*(1-U)+7.1*O,-2.57-33*O,-.24+.39*O,-2.8*(1-U)+.26*U-.32*O),R=51+5*U-12*O,C=.029-.111*O;break}case 1:E(f,1.01+.08*v,-.049-.04*v,.027-.396*Y(2.545,4.63,w),-.28-.076*v,-.09+.034*v),C=-.034+.062*v,R=25.8,P=.51;break;case 2:I(.74-5.9*v,2.319+7.92*v,-5.964-54*v,-.24+.13*v,.43-.42*v),R=47-6*v,C=-.381+.221*v;break;case 3:{let U=Y(.22,1.2,w),O=Y(1.47,2.77,w);u.lerpVectors(c,f,U),E(u,-.195+.125*U,.09-.11*U-.24*O,1.12+1.98*U-2.36*O,.46-.59*U-.26*O,-.04+.18*U+1.24*O),R=28+6*U,C=.134-.26*v,P=.78-.3*U;break}case 4:{n.set(232-b*1,1.27+.14*v,542-228*b),s.copy(S),M=-.565+1.736*b,T=.416+.076*v,R=23.1;break}case 5:{let U=Y(.05,1.55,w);I(.52+v*2.26,1.41+.44*U+1.7*v,-2.21-2.11*U-5.88*v,-.32+.113*v,-.88*(1-U)+.21*U+.59*Math.sin(U*3.14)),R=54+3.4*Math.sin(v*Math.PI),C=-.12+.22*v,A=.72;break}case 6:E(f,-.975,-.058,.27+.07*v,.213,-.21+.1*v),R=26,C=-.038,P=.72;break;case 7:{let U=Y(1.25,7.79,w),O=Y(.6,3.9,w);I(3.4-15*U,6.45-5.33*O+19*U,-9-101*U,-.23+.21*O,-.024+.23*O-.2*U),R=52-12*U,C=.29-.38*v,A=.86;break}case 8:I(113+31*v,49+18*v,-39+24*v,-.89+1.78*b,-.74+1.21*b),R=31,C=.096;break;case 9:{let U=Y(0,2.17,w),O=Y(.17,2.71,w),V=Y(.3,4.67,w),$=-.42+2.22*O+.17*Math.sin(v*6.28),ie=.91+2.55*U+2.52*V;E(c,Math.sin($)*ie,.017+.21*U-.31*v,Math.cos($)*ie,-.06+.49*U-.21*v,.064+.25*U+.076*v),R=27.5+11.6*U,C=.17-.27*U+.095*v,P=.77-.57*U-.2*V;break}case 10:I(6.51-3.29*v,-1.43+.62*v,-2.04+2.28*v,.35-.2*v,.24-.18*v),R=36-4.4*v,C=.166-.11*v;break;case 11:E(c,-.336+.033*v,-.026-.017*v,.692-.041*v,.307+.07*v,.053-.121*v),R=27.3,C=-.134+.079*v,P=.8;break;case 12:I(-.61+15.4*v,-2.08+7.31*Y(.47,5.59,w),4.7+8.7*v-9.51*Y(1.64,6.1,w),.2-.194*v,.106+.11*v),R=45+4*v,C=.015-.152*v;break}let D=t.aspect,F=Math.tan(R*Math.PI/360),z=Math.min(1.14,F*Math.max(1,2.238/D));return a.set(M*Math.min(2.238*F,z*D),T*F,-1).normalize(),m.setFromUnitVectors(a,d),g.focusDistance=n.distanceTo(s),g.aperture=P,g.impact=A,g.shot=y,[Math.atan(z)*360/Math.PI,C,m]}}var Yu=Object.freeze({capacity:100,drain:6,recovery:11,quiet:.43,resume:22,launch:2.4});function Hm(i,e,t){let n=Yu;if(t<=0)return!!i.takeoff;e||(i.resting=!1),i.resting&&i.spirit>=n.resume&&(i.resting=!1);let s=e&&i.spirit>1e-6&&!i.resting;if(s)!i.pressing&&i.takeoff===0&&(i.burst=0,i.impulse=Ce(i.spirit/n.launch),i.spirit=Math.max(0,i.spirit-n.launch),i.launches++,i.launchPoint.copy(i.p)),i.rest=0,i.spirit=Math.max(0,i.spirit-t*n.drain),i.spirit<1e-6&&(i.spirit=0,i.resting=!0);else{let r=Math.min(t,Math.max(0,i.rest+t-n.quiet));i.rest+=t,i.spirit=Math.min(n.capacity,i.spirit+r*n.recovery),e&&i.spirit<1e-6&&(i.resting=!0)}return i.pressing=e,i.takeoff=+s,s}function Zu(i){return 1-Y(.064,.434,i)}function Wm(i,e,t,n){let s=36+24*i,r=152+45*i,o=.3*Y(.137,.434,t);return s+e*(r*(1-o)-s)+(114+33*i)*Zu(t)*n}function qm(i,e){if(i<21){let t=e?Math.floor(2*i)*.5+.25:i;return _n(t)-.0245}if(i<32.99){let t=(i-fn-4.54)/.46;return e?t<-.45?Wn-.0115:Wn-.151-.183*Ce(Math.round(t),0,6):Wn-.0115-.183*Ce(t+.76,0,6.76)}return 0}function Ca(i,e){if(!bn(i,e))return!1;let t=nn(i,e),n=Math.abs(Ln(i,e));return t>=-32&&t<=32.99&&n<=(t<21?2.92:2.72)}function Xm(i){let e=i.height||i.ground,t=new Map;function n(u,a){let d=Math.floor(u/6),m=Math.floor(a/6),_=d+":"+m,p=t.get(_),g=i.solidRevision||0;if(p&&p.version===g)return p.items;t.size>70&&t.clear();let x=[],S=6*d+3,y=6*m+3;function w(b,v,M,T,C,R,P){let A=Math.max(M,T)+5.9;Math.abs(b-S)>A||Math.abs(v-y)>A||x.push({x:b,z:v,rx:M,rz:T,c:Math.cos(C),s:Math.sin(C),base:R,top:P})}return i.trunks?.(S,y,w),i.stones?.(S,y,w),t.set(_,{version:g,items:x}),x}function s(u,a,d=!1){let m=e(u,a);return Ca(u,a)?Math.max(m,qm(nn(u,a),d)):m}function r(u,a,d=.27,m=.72){let _=s(u,a);if(_<.215)return!1;if(bn(u,a)){let p=nn(u,a),g=Math.abs(Ln(u,a));if(p>-32-d&&p<32.99+d){let x=p<21?2.15:2.4;if(g>x-d*.65&&g<3.36+d||Math.abs(p-fn)<4.61+d&&g>2.13-d*.65&&g<4.56+d||p>28&&g>2.2&&g<3.1)return!1}}if(!Ca(u,a)){let p=e(u+.37,a)-e(u-.37,a),g=e(u,a+.37)-e(u,a-.37);if(p*p+g*g>(m*.74)**2)return!1}for(let p of n(u,a)){if(_>p.top-.127||_+1.89<p.base)continue;let g=u-p.x,x=a-p.z,S=(g*p.c+x*p.s)/(p.rx+d),y=(x*p.c-g*p.s)/(p.rz+d);if(S*S+y*y<1)return!1}return!0}function o(u,a,d=.43){if(!r(u,a,d,.615)||bn(u,a)&&Math.abs(nn(u,a)-fn)<6.4&&Math.abs(Ln(u,a))<6.8)return!1;let m=s(u,a);for(let _=0;_<4;_++){let p=u+(_===0?d:_===2?-d:0),g=a+(_===1?d:_===3?-d:0);if(Math.abs(s(p,g)-m)>.33||s(p,g)<.24)return!1}return!0}function l(u,a,d,m=468,_=.45){if(o(u,a,_))return{x:u,z:a,y:s(u,a)};let p=null,g=1/0;for(let x=.86;x<=m&&x<g;x+=Math.max(.89,x*.116)){let S=Math.min(68,Math.ceil(7+x*2));for(let y=0;y<S;y++){let w=(y+x%1*.42)*Math.PI*2/S,b=u+x*Math.sin(d+w),v=a-x*Math.cos(d+w);if(!o(b,v,_))continue;let M=i.forest?.(b,v)||0,T=x*(1+.22*(1-Math.cos(w)))+M*Math.min(20,2+x*.33);T>=g||(g=T,p={x:b,y:s(b,v),z:v})}}return p}function h(u,a,d){let m=Math.hypot(a,d);if(m<1e-8)return!0;let _=(p,g)=>{let x=s(p,g);return Math.abs(x-u.y)>.034+m*.92||!r(p,g)?!1:(u.set(p,x,g),!0)};if(_(u.x+a,u.z+d))return!0;for(let p of[.51,-.51,.99,-.99,1.34,-1.34]){let g=Math.cos(p),x=Math.sin(p);if(_(u.x+g*(a*g-d*x),u.z+g*(a*x+d*g)))return!0}return!1}function c(u,a,d){if(Ca(u,a)){let y=nn(u,a);if((y<21.217||y>29.46)&&qm(y,!0)>e(u,a)+.015){let w=y<21.217?.5:.46,b=y<21.217?0:fn+4.31,v=y+.055*Math.sin(d-qn),M=(Math.floor((v-b)/w)+.5)*w+b,T=Ce(v,M-.077,M+.077)-v;u+=Math.cos(qn)*T,a+=Math.sin(qn)*T}}let m=s(u,a,!0),_=Math.sin(d),p=Math.cos(d),g=Ca(u,a)&&m>e(u,a)+.02,x=g?0:Math.atan2(s(u+.101*_,a-.101*p)-s(u-.101*_,a+.101*p),.202),S=g?0:Math.atan2((s(u+.09*p,a+.09*_)-s(u-.09*p,a-.09*_))*Math.cos(x),.18);return{x:u,y:m,z:a,yaw:d,pitch:Ce(x,-.58,.58),roll:Ce(S,-.56,.56),stone:g}}function f(u,a){if(!Ca(u,a)||s(u,a)<e(u,a)+.025)return!1;let d=nn(u,a);return d<22.482||d>28.095}return{ground:s,find:l,room:o,contact:c,stride:h,valid:r,stairs:f}}var{sin:Ms,cos:go,PI:$u,hypot:ju,abs:bs,max:Ra,min:Ju}=Math,es=(i,e,t)=>i+(e-i)*t,jc=(i,e)=>Math.atan2(Ms(e-i),go(e-i)),Ku=i=>({sign:i,source:null,goal:null,free:!1,age:0,span:1,x:0,y:0,z:0,yaw:0,pitch:0,roll:0,rollOff:0,lift:0,stone:!1});function Qu(i,e=!1){let t=[Ku(-1),Ku(1)],n={feet:t,beat:0,walk:0,run:0,pace:0,weight:0,impact:0,bow:0,steps:0,stepSide:1,stone:!1,turn:0,hurry:!1,phase:"air"},s=0,r=0,o=!1,l=!1,h=0,c=(p,g,x,S=x.sign*(e?-.047:.052),y=.1)=>{let w=y*x.sign,b=Ms(g),v=go(g),M=i.contact(p.x+w*v+S*b,p.z+w*b-S*v,g+x.sign*.071);return bs(M.y-p.y)>.34&&bs(S)<.11?i.contact(p.x,p.z,g):M};function f(p,g){for(let x of t)Object.assign(x,Ku(x.sign),c(p,g,x));n.x=s=p.x,n.y=p.y,n.z=r=p.z,o=!0,l=!0,h=0,n.beat=n.walk=n.pace=n.run=n.turn=0,n.hurry=!1}function u(p){let{x:g,y:x,z:S,yaw:y,pitch:w,roll:b,stone:v}=p;p.source={x:g,y:x,z:S,yaw:y,pitch:w,roll:b,stone:v,turn:0,push:p.rollOff},p.free=!0}function a(p,g,x,S){let y=p.source,w=Y(0,1,g);p.goal=x;let b=!!(y.stone||x.stone||p.stone),v=b&&x.y<y.y-.037?Y(0,.788,g):w;p.x=es(y.x,x.x,v),p.z=es(y.z,x.z,v);let M=es(y.y,x.y,w),T=Ms($u*g),C=i.ground(p.x,p.z,!0),R=Ms($u*(1-(1-g)**(1.48+n.run*.43))),P=R*R*S+T*T*(b?.122:.21*bs(x.y-y.y));if(p.lift=P,p.y=Ra(M+P,C+(b?.013:0)*T),b){let A=Ms(p.yaw),E=go(p.yaw);p.y=Ra(p.y,i.ground(p.x+.177*A,p.z-.177*E,!0),i.ground(p.x-.065*A,p.z+.065*E,!0))}y.turn+=jc(y.yaw+y.turn,x.yaw),p.roll=es(y.roll,x.roll,w),p.yaw=y.yaw+y.turn*w,p.pitch=es(y.pitch,x.pitch,w)}function d(p,g){let x=p.yaw+jc(p.yaw,p.goal.yaw);Object.assign(p,p.goal),p.yaw=x,p.free=!1,p.lift=0,g&&(n.steps++,n.stepSide=p.sign,n.stone=p.stone)}function m(p,g,x){if(!t.some(S=>S.free)){let S=null,y=.048;for(let w of t){let b=c(p,g,w),v=ju(w.x-b.x,w.z-b.z);(v>y||bs(jc(w.yaw,b.yaw))>.18)&&(S=w,y=v)}S&&(u(S),S.age=0,S.span=Ce(.145+y*.16,.158,.254))}for(let S of t){if(S.rollOff*=Math.exp(-x*22),!S.free)continue;S.age+=x;let y=Ce(S.age/S.span);a(S,y,c(p,g,S),S.source.y>p.y+.05?.012:.048),y>=1&&d(S,h<.44)}}function _(p,g,x,S=0){if(o||f(p,g),x<=0)return;let y=p.x-s,w=p.z-r,b=ju(y,w)/x;n.x=s=p.x,n.y=p.y,n.z=r=p.z;let v=(O,V,$)=>es(O,V,1-Math.exp(-x*$));n.turn=v(n.turn,Ce(S,-1,1),9),n.pace=v(n.pace,b,b>n.pace?16:22);let M=Y(1.78,3.65,n.pace);n.run=M;let T=b>.22||n.pace>.26||bs(S)>.315;if(n.walk=v(n.walk,Y(.075,1.35,n.pace),T?14:10),!T){if(h+=x,!l){for(let O of t)O.free&&(u(O),O.age=0,O.span=.17);l=!0}(h<1.12||b>.005||t.some(O=>O.free))&&m(p,g,x);return}if(l||h>0){let O=Ms(g),V=go(g),$=(t[0].x-t[1].x)*O-(t[0].z-t[1].z)*V,ie=t[0].free?0:t[1].free||$>0?1:0;n.beat=ie===0?1.475:.475;let Z=t[ie],se=t[1-ie];Z.free&&(u(Z),Z.leaving=1.475,Z.goal=null),se.free&&(se.goal=i.contact(se.x,se.z,se.yaw),d(se,!1))}h=0,l=!1;let C=Ms(g)*.47,R=go(g)*.47,P=Ce(bs(i.ground(p.x+C,p.z-R)-i.ground(p.x-C,p.z+R))/.53),A=i.stairs(p.x,p.z),E=Ra(b,n.pace),I=Y(1.73,3.5,E),D=bs(n.turn),F=1.463+.431*Ju(1.71,E)+.965*I+.51*P+.93*D,z=A?Ce(E*2,1.97,4.24):F*(e?1.027:1),U=1.1-.394*I;n.beat=(n.beat+x*z)%2;for(let O=0;O<2;O++){let V=t[O],$=(n.beat+O)%2,Z=(p.x-V.x)*Ms(g)-(p.z-V.z)*go(g)>.43-.112*P&&$>.28;if(!(Z||$>=U||V.free&&$>.26)){V.free&&d(V,!0);let pe=jc(V.yaw,g+.071*V.sign),ve=Ra(0,bs(pe)-.39);if(ve>0&&(V.yaw+=Math.sign(pe)*Ju(x*8.85,ve*(1-Math.exp(-x*21))),!V.stone)){let te=i.contact(V.x,V.z,V.yaw);V.pitch=te.pitch,V.roll=te.roll}V.rollOff=n.walk*(.146*(1-Y(0,.204,$))-(.301+.215*M)*Y(U-.246,U,$));continue}V.free||(u(V),V.leaving=Z?$-x*z:Ra(U,$-x*z),V.goal=null);let re=Ce(($-V.leaving)/(2-V.leaving)),fe=Ce((2-$+.478*U)/z,0,.62)*(1-.43*D),he={x:p.x+y/x*fe,z:p.z+w/x*fe},ge=g+n.turn*Ju(.24,fe*1.12),J=c(he,ge,V,0,.088-.025*M),j=pe=>bs(pe.y-p.y)>.403+.59*(1-re)||pe.y<.07;if(j(J)&&(J=c(p,g,V,.11,.086),j(J)&&(J=i.contact(p.x,p.z,g))),V.goal){let pe=V.goal,ve=ju(J.x-pe.x,J.z-pe.z);if(re>.82&&(pe.stone||re>.898)&&!j(pe))J=pe;else if(ve>x*4.77&&re>.39){let te=x*(4.77-2.87*Y(.49,.87,re))/ve;J=i.contact(es(pe.x,J.x,te),es(pe.z,J.z,te),J.yaw),j(J)&&(J=j(pe)?i.contact(p.x,p.z,g):pe)}}a(V,re,J,.065+.112*M);let ye=n.walk*es(-(.301+.215*M),.146,Y(.25,.837,re))-(.138+.228*M)*Ms($u*Y(.012,.562,re));V.rollOff=es(V.source.push,ye,Y(0,.193,re))}}return Object.assign(n,{reset:f,tick:_})}var{sin:Ss,cos:Pa,hypot:Ys,abs:Zs,min:ws,max:yi,PI:yr}=Math,Jc=(i,e)=>1-Math.exp(-i*e),Ym=(i,e)=>Math.atan2(Ss(e-i),Pa(e-i)),xr=()=>new B,Ia={walk:1.62,run:3.86},Kc=[[-50,2420,-.535],[-350,1020,2.581],[348,450,.095],[106,-1449,.334],[-3466,-2408,2.2],null,[...ys(-12,0),yr*.5+qn],[2420,1840,-.535]];function Zm(i,e,t){let n=Xm(i),s=Qu(n),r=Qu(n,!0),{p:o,v:l}=e,h=xr(),c=xr(),f=xr(),u=xr(),a=xr(),d=xr(),m=xr(),_=!1,p=0,g=0,x=0,S=!1,y=0,w=0,b=0,v=0,M=0,T=0,C=0,R=0,P=0,A=0,E=!1,I=0,D="air";e.gait=s,e.escort.gait=r;let F=te=>e.message?.(te);function z(te){s.phase=r.phase=D=te,w=0,v=0}function U(){z("air"),E=!1,R=T=0,M=0,s.weight=r.weight=s.impact=r.impact=s.bow=r.bow=0,s.walk=r.walk=s.run=r.run=0}function O(){e.auto=!1,e.skim=0,e.pressing=!1,e.burst=10,e.takeoff=e.pulse=0,e.roll=e.spin=0}function V(){s.reset(o,e.heading),s.weight=1,l.setScalar(0),e.speed=e.glide=e.boost=0,z("walk")}function $(te,me,Le,G=580){let q=n.find(te,me,Le,G);return q?(O(),e.heading=e.look=Le,e.pitch=-.159,e.orbitX=e.orbitY=0,e.recenter=!1,o.set(q.x,q.y,q.z),E=!1,V(),s.impact=0,s.bow=0,!0):!1}function ie(){z("touch"),h.copy(o),l.setScalar(0),e.speed=e.glide=0,s.reset(c,e.heading)}function Z(te){O(),h.copy(o),f.copy(l),c.set(te.x,te.y,te.z);let me=Ys(c.x-o.x,c.z-o.z),Le=c.y+1.68-o.y;if(me<.011&&Le>-.702&&e.speed<3){ie();return}z("land"),y=.41+ws(1.1,Math.sqrt(Zs(Le)*.008))+yi(Zs(Le)/115,me/44,ws(.61,me*.061)),b=0;let G=Ce(Math.ceil(me/3),3,120);for(let q=1;q<G;q++){let oe=q/G,Ue=o.x+(c.x-o.x)*oe,Oe=o.z+(c.z-o.z)*oe,Ze=n.ground(Ue,Oe);b=yi(b,(Ze+1.12-o.y-Le*oe)/Ss(yr*oe))}b=Ce(b,0,46+.42*me)}function se(te=!1){if(e.film!==null||e.photo||D!=="air")return!1;if(bn(o.x,o.z)&&Zs(Ln(o.x,o.z))<5.5&&o.y<ya(nn(o.x,o.z)))return te||F("\u6865\u4E0B\u6C34\u6DF1\u3000\u98DE\u51FA\u6865\u6D1E\u540E\u53EF\u843D\u5730"),!1;let me=te?0:.126,Le=n.find(o.x+l.x*me,o.z+l.z*me,e.look,te?1.35:640);return Le?((Ys(Le.x-o.x,Le.z-o.z)>7||o.y-Le.y>23)&&F("\u6B63\u5728\u5BFB\u627E\u843D\u811A\u5904\u3000\u518D\u6B21\u6309 Z \u53EF\u53D6\u6D88"),C=0,Z(Le),!0):(te||F("\u9644\u8FD1\u6CA1\u6709\u843D\u811A\u5904\u3000\u53EF\u5728\u5C71\u6CB3\u56FE\u9009\u62E9\u6B65\u884C\u8D77\u70B9"),!1)}function re(){if(D==="rise"||D==="air")return;if(D==="land"){z("air"),l.multiplyScalar(.17),e.speed=l.length(),e.skim=0,M=.53;return}if(h.copy(o),I=s.weight,_=bn(o.x,o.z)&&Zs(nn(o.x,o.z)-fn)<6.51&&Zs(Ln(o.x,o.z))<5.2,c.copy(o),_){let me=nn(o.x,o.z)-fn,Le=Ss(e.heading-qn),G=Zs(Le)>.45?Le:me,[q,oe]=ys(fn+(G>0?8.2:-8.2),Ce(Ln(o.x,o.z),-1.34,1.34));c.set(q,o.y,oe)}else D==="walk"&&n.valid(o.x+.157*l.x,o.z+.157*l.z,.31)&&(c.x+=.157*l.x,c.z+=.157*l.z);let te=yi(2.17,t(c.x,c.z,o.y+2)-o.y+.91);y=_?1.59:.71+.042*ws(18,te),c.y=o.y+te,O(),z("rise")}function fe(){return D==="air"?se():(re(),!0)}function he(te,me){if(M=yi(0,M-te),!me||M>0||e.speed>3||o.y>t(o.x,o.z)+.31){v=0;return}n.ground(o.x,o.z)<.28||(v+=te,v>=.18&&(v=0,se(!0)||(M=1.5)))}function ge(te,me,Le,G){let q=ws(1,Ys(me,Le)),oe=q>.018?Ym(e.heading,e.look+Math.atan2(me,Le)):0,Ue=Ce(oe*Jc(14,te),-te*8.65,te*8.65);e.heading+=Ue;let Oe=Ss(e.heading),Ze=Pa(e.heading),H=(n.ground(o.x+Oe*.4,o.z-Ze*.4)-n.ground(o.x-Oe*.4,o.z+Ze*.4))/.8,lt=n.stairs(o.x,o.z),it=Zs(H),Te=(G?Ia.run:Ia.walk)*(1-.36*Y(.105,.683,it)),xe=lt?G?2.02:1.334:Te;s.hurry=G&&q>.12;let yt=ws(Te,xe)*q*(.16+.84*Y(-.35,.93,Pa(oe))),ze=Jc(q?yt>e.speed?10.8:14.8:16.5,te);l.x+=(yt*Oe-l.x)*ze,l.z+=(-yt*Ze-l.z)*ze,!q&&Ys(l.x,l.z)<.046&&(l.x=0,l.z=0),u.copy(o),n.stride(o,l.x*te,l.z*te);let Xe=Ys(o.x-u.x,o.z-u.z);e.speed=te>0?Xe/te:0,l.subVectors(o,u).multiplyScalar(1/Math.max(1e-5,te)),T=q>.2&&e.speed<.075?T+te:0,T>.48&&R<=0&&(e.auto=!1,R=5,F("\u524D\u65B9\u96BE\u4EE5\u901A\u884C\u3000\u6309\u7A7A\u683C\u8D77\u98DE")),s.tick(o,e.heading,te,Ue/(te*6.1))}function J(te,me,Le,G,q){if(!(te<=0)&&(q&&D!=="rise"&&re(),D!=="air")){if(w+=te,R=yi(0,R-te),e.boost*=Math.exp(-te*7.8),e.roll*=Math.exp(-te*12),e.glide*=Math.exp(-te*7.1),s.impact=yi(0,s.impact-te),D==="walk"){if(!n.valid(o.x,o.z,.21,.9)&&w<.31){let oe=n.find(o.x,o.z,e.heading,9);oe&&e.speed<.06&&(o.set(oe.x,oe.y,oe.z),s.reset(o,e.heading))}ge(te,me,Le,G),s.bow=.093*Math.sin(yr*Y(.39,.63,s.impact))+.014*Y(0,.48,s.impact);return}if(u.copy(o),D==="land"){let oe=Ce(w/y),Ue=Y(0,1,oe);o.lerpVectors(h,c,Ue),o.y+=Ue*1.68+b*Ss(yr*Ue);let Oe=w*Math.exp(-w*9.4)*(1-Ue);if(o.addScaledVector(f,Oe),o.y=yi(o.y,n.ground(o.x,o.z)+1.03),oe===1){if(!n.room(o.x,o.z,.315)&&C++<3){let Ze=n.find(o.x,o.z,e.look,41,.38);if(Ze){Z(Ze);return}}if(!n.valid(o.x,o.z,.23,.79)){z("air"),F("\u8FD9\u91CC\u96BE\u4EE5\u843D\u811A\u3000\u8BF7\u6362\u4E2A\u4F4D\u7F6E");return}ie();return}}else if(D==="touch"){let oe=Ce(w/.778);if(s.weight=Y(.025,.86,oe),o.lerpVectors(h,c,Y(0,1,oe*oe*.53+oe*.47)),s.bow=.033*Ss(yr*Y(.42,1,oe))+.023*Y(.78,1,oe),oe===1){V(),s.impact=.63,s.bow=.023,s.steps++,s.stone=s.feet.some(Ue=>Ue.stone);return}}else if(D==="rise"){let oe=Ce(w/y),Ue=Y(.081,_?.39:.787,oe);if(s.weight=I*(1-Ue),s.bow=.106*Ss(yr*Y(0,_?.276:.438,oe)),o.lerpVectors(h,c,_?Y(.149,.815,oe):1-(1-oe)**4),_){let Oe=n.ground(o.x,o.z)+1.21*Y(.085,.433,oe);o.y=Oe+(c.y-Oe)*Y(.704,1,oe)}else o.y=h.y+(c.y-h.y)*Y(.135,1,oe),I>.998&&oe<.257&&s.tick(o,e.heading,te);if(oe===1){z("air"),s.weight=s.bow=0,M=.54,l.setScalar(0),e.speed=0,e.skim=0;return}}l.subVectors(o,u).multiplyScalar(1/te),e.speed=l.length()}}function j(te,me,Le,G){function q(Ue,Oe){let Ze=te.x+G*Ue+Le*Oe,H=te.z+Le*Ue-G*Oe;if(!n.valid(Ze,H,.281))return!1;let lt=n.ground(Ze,H);return Zs(lt-te.y)>.96?!1:(a.set(Ze,lt,H),!0)}if(q(1.31,.76)||q(.91,.96)||q(.21,1.24)||q(.12,-1.21)||q(-.91,.58))return;let oe=n.find(te.x,te.z,me,3,.28);oe?a.set(oe.x,oe.y,oe.z):a.copy(d)}function ye(te){let me=Ce((p+=te)/g),Le=Y(.012,.285,me)*(1-Y(.689,1,me));r.weight=1-Le,d.lerpVectors(m,a,Y(.096,.986,me));let G=n.ground(d.x,d.z);d.y=yi(d.y,G)+Ss(yr*me)**2*ws(2.7,1.06+g),me>.52&&!S&&(r.reset(a,P),S=!0),me===1&&(g=x=A=0,d.copy(a),r.reset(d,P))}function pe(te,me){let Le=a.x-d.x,G=a.z-d.z,q=Ys(Le,G),oe=Ym(P,q>.2?Math.atan2(Le,-G):me);if(P+=Ce(oe*Jc(9,te),-te*6.74,te*6.74),!g&&(q>5.36||x>.64&&q>1.45)&&(m.copy(d),g=Ce(.65+q*.106,.77,1.56),p=0,S=!1),g){ye(te);return}let Ue=ws(q*3.48,4.79)*Y(.07,.39,q)*(.19+.81*Y(-.62,.92,Pa(oe)));A+=(Ue-A)*Jc(12,te);let Oe=ws(.95,A*te/yi(1e-4,q)),Ze=d.x-o.x,H=d.z-o.z,lt=Ys(Ze,H),it=Ce((.828-lt)*11,0,4.12)*te/yi(.01,lt),Te=d.x,xe=d.z;n.stride(d,Le*Oe+Ze*it,G*Oe+H*it);let yt=Ys(d.x-Te,d.z-xe);x=q>1.41&&yt<te*.36?x+te:yi(0,x-te*3),r.tick(d,P,te,oe*.58)}function ve(te,me,Le){r.weight=Le?s.weight:0;let G=D==="rise"&&_&&E;if(!Le||!s.weight&&!G)return E=!1,e.heading;let q=e.heading;return(D!=="rise"||!E)&&j(D==="touch"?c:o,q,Ss(q),Pa(q)),E||(d.copy(a),P=q,A=x=g=0,r.reset(d,P),E=!0),me>0&&D==="walk"?pe(me,q):g&&(r.weight=1-Y(.012,.285,p/g)*(1-Y(.689,1,p/g))),D==="rise"&&(r.weight=ws(r.weight,s.weight)),G?(u.copy(o).add(d).sub(h),u.y=yi(u.y,n.ground(u.x,u.z)+.73*(1-s.weight)),te.lerp(u,1-Y(.713,1,w/y))):te.lerp(d,s.weight),r.impact=s.impact,r.bow=s.bow,P}return{reset:U,toggle:fe,place:$,step:J,partner:ve,followDown:he,surface:n}}var ci=[["\u5F52\u4E91\u5DDD",125,2600,170,-.343,-.092,"\u4E24\u6C34\u5206\u6D41\uFF0C\u6CB3\u8C37\u5411\u5317\u5EF6\u4F38"],["\u7167\u82B1\u539F",-350,1020,-1.85,2.581,-.126,"\u63A0\u8FC7\u7E41\u82B1\uFF0C\u6CBF\u5761\u98DE\u5411\u6EAA\u6E7E"],["\u660E\u955C\u6E56",138,390,2.4,-.38,-.038,"\u8D34\u6C34\u800C\u884C\uFF0C\u671B\u89C1\u96EA\u5C71\u5012\u5F71"],["\u70DF\u841D\u6DA7",113,-1457,138,.258,-.236,"\u4E09\u6298\u98DE\u7011\uFF0C\u677E\u5F71\u5165\u9752\u6F6D"],["\u4E07\u4EDE\u96EA",-3050,-3e3,1530,-.09,-.15,"\u6CBF\u7740\u96EA\u810A\u98DE\u5411\u5317\u65B9"],["\u5929\u5916\u5929",1500,-2550,1825,-.575,-.107,"\u4E91\u6D77\u4E4B\u4E0A\uFF0C\u7FA4\u5CF0\u5982\u5C9B"],["\u6843\u6EAA\u6E21",...ys(0,73),2.3,qn,-.151,"\u6CBF\u6EAA\u5411\u524D\uFF0C\u7A7F\u8FC7\u77F3\u62F1\u4E0E\u6843\u82B1"],["\u9752\u5C9A\u6CFD",2260,1900,74,.25,-.12,"\u7FA4\u5C71\u73AF\u6E56\uFF0C\u4E00\u6C34\u78A7\u4E8E\u5929"]],wn=(...i)=>new B(...i),_r=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Qc=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function ef(i,e,t,n){let s=t*n,r=Math.exp(-s),o=i[0]-e,l=i[1]-e,h=i[2]-e;return i[0]=e+o*r,i[1]=e+(l+s*o)*r,i[2]=e+(h+s*l+.5*s*s*o)*r,Y(.018,.98,i[2])}var L3=[[95,133,2650],[-124,168,2260],[-188,221,1920],[-18,212,1540],[61,116,1030],[182,21,610],[161,21.5,235],[-102,116,-60],[-214,148,-376],[-166,185,-642],[-67,249,-926],[-72,315,-1210],[91,352,-1552],[327,467,-1830],[470,617,-2080],[700,849,-2360]],$m=new us(L3.map(i=>wn(...i)),!1,"catmullrom",.46),tf=i=>$m.getPoint(Ce(i/60));function jm(i,e,t,n){let s=wn(),r=wn(),o=wn(),l=wn(),h=wn(),c=wn(),f=wn(),u=Gm(e,t,n,f,o,l,h),a={p:s,v:r,heading:0,pitch:0,look:0,roll:0,boost:0,flight:0,dive:0,hover:0,light:!1,auto:!1,paired:!1,distanceZoom:1.32,rear:0,speed:0,clock:0,hour:no,timeFlow:!0,timeRate:1,film:null,burst:10,pulse:0,zoom:1.32,takeoff:0,fp:!1,photo:null,shake:!0,gold:!1,spirit:Yu.capacity,resting:!1,rest:0,pressing:!1,launches:0,impulse:0,launchPoint:wn(),skim:0,mark:-1,found:new Set,spin:0,glide:0,orbitX:0,orbitY:0,watch:!1,recenter:!1},d=wn(),m=[0,0,0],_=[0,0,0],p=[0,0,0],g=wn(),x=wn(),S=1,y=0,w=a.escort={p:t.root.position,v:wn(),launchPoint:wn(),active:!1,transit:0,launches:0,burst:10};a.cloud=i.cloudMotion?.state;let b=wn(),v=!1,M=0,T=0,C=0,R=10,P=(J,j,ye=s.y)=>{let pe=i.height?i.height(J,j):i.ground(J,j),ve=Math.max(0,pe),te=(i.slope&&pe>-.47?Y(.14,.91,i.slope(J,j)):0)*(.66+11.04*Y(-.47,27,pe));return sm(J,j,ye,ve+1.05+Math.max(te,i.forest(J,j)*13.2))},A=Zm(i,a,P),E=()=>A.toggle();function I(J,j){let ye=j?[j[1],j[2],a.look]:Kc[J];if(!ye)return!1;let[pe,ve,te]=ye,me=A.surface.find(pe,ve,te,j?88:645);return me?(z(-2,["",me.x,me.z,me.y,te,-.159]),A.place(me.x,me.z,te)):!1}function D(){m.fill(0),p.fill(0),a.rear=0,a.dive=0,a.hover=a.flight,v=!1,M=0,T=C=0}let F=()=>2.7+15.3*Y(510,910,s.y)*Y(50,275,s.y-i.ground(s.x,s.z));function z(J,j=null){A.reset();let[,ye,pe,ve,te,me]=j||ci[J];a.heading=a.look=te,a.pitch=me,a.auto=!1,a.film=a.photo=null,a.speed=a.boost=a.roll=a.spin=a.glide=a.takeoff=a.dive=a.pulse=0,a.flight=a.hover=+a.light,_.fill(a.flight),D(),w.active=!1,R=a.burst=10,a.fp=!1,a.skim=0,a.transit=(a.transit||0)+1,a.impulse=0,a.resting=!1,a.pressing=!1,a.orbitX=a.orbitY=0,a.watch=a.recenter=!1,S=1,y=0,g.setScalar(0),s.set(ye,ve<0?i.ground(ye,pe)-ve:ve,pe),s.y=Math.max(s.y,P(ye,pe)),s.y=Hc(s),a.distanceZoom=a.zoom=Math.min(a.zoom,F()),r.set(0,0,0)}function U(){z(0),a.light=!0,a.flight=a.dive=1,a.hover=0,a.film=0,a.burst=10,_.fill(1),m.fill(1)}function O(J){if(J==="rise"){let j=Ai(a.hour);j.y<0&&j.negate();let ye=Math.atan2(j.x,-j.z)-.086;z(-2,["\u4E91\u4E0B\u8D77\u70B9",2e3,-2425,618,ye,Math.asin(j.y)-.179])}else z(-2,["\u63A0\u4E91\u8D77\u70B9",2450,-3250,1208,-.7854,-.158])}function V(){a.film=null,a.auto=!1,a.takeoff=0,a.look=a.heading,a.pitch=-.155,r.copy(h).multiplyScalar(26)}function $(J,j){T=0,a.orbitX=Qc(0,a.orbitX+J),a.orbitY=Ce(a.orbitY+j,-1.41-a.pitch,1.26-a.pitch)}function ie(J,j){a.photo?(a.photo.yaw+=J,a.photo.pitch=Ce(a.photo.pitch+j,-1.48,1.48)):((J||j)&&!a.watch&&!a.recenter&&(a.speed<1.2||a.gait.phase==="walk")&&(a.orbitX||a.orbitY)&&(x.copy(g),S=0,y=0,a.look+=a.orbitX,a.pitch=Ce(a.pitch+a.orbitY,-1.43,1.26),a.orbitX=a.orbitY=0),(J||j)&&(a.recenter=!0),a.look+=J,a.pitch=Ce(a.pitch+j,-1.43,1.26))}function Z(J){let j=a.film=Math.min(60,a.film+J),ye=$m.getTangent(j/60);s.copy(tf(j)),s.y=Math.max(s.y,P(s.x,s.z)),r.copy(ye).multiplyScalar(tf(j+.05).distanceTo(tf(j-.05))*10),a.heading=a.look=Math.atan2(ye.x,-ye.z),a.glide=Math.asin(ye.y),a.roll=.53*Math.sin(j*.74)*Math.cos(j*.24),a.speed=r.length(),a.boost=.045+.91*Y(24.18,24.91,j)*(1-Y(26.7,27.7,j))+.95*Y(30.1,31,j)*(1-Y(34,36.06,j));for(let pe of Om)j>=pe&&j-J<pe+1e-7&&(a.burst=j-pe);a.pulse=Math.max(0,1-a.burst/.425)**1.85}function se(J,j,ye,pe){let ve=le=>+j.has(le),te=ve("ArrowRight")-ve("ArrowLeft");ie(te*J*1.68,(ve("ArrowUp")-ve("ArrowDown"))*J*1.14);let me=ve("Space")-Math.max(ve("KeyC"),ve("ControlLeft")),Le=!!(ve("ShiftLeft")||ve("ShiftRight")||ve("Boost")),G=a.gait.phase==="air",q=Hm(a,Le&&G,J),oe=Ce(ve("KeyD")-ve("KeyA")+ye.x,-1,1),Ue=Ce(ve("KeyW")-ve("KeyS")+ye.y,-1,1);if(!Ue&&(a.auto||G&&Le&&!me&&!oe)&&(Ue=1),v=Ue>.01||Math.abs(oe)>.035,!a.watch&&(a.speed>1.2||Ue||oe||me||a.recenter||a.fp)){a.recenter=!0,T+=J;let be=Math.min(1-Math.exp(-J*8.7),J*pe/Math.max(1e-4,Math.hypot(a.orbitX,a.orbitY)))*Y(0,.037,T);a.orbitX*=1-be,a.orbitY*=1-be,Math.abs(a.orbitX)+Math.abs(a.orbitY)<7e-4&&(a.orbitX=a.orbitY=0,a.recenter=!1)}else T=0;if(!G){v=!1,A.step(J,oe,Ue,Le,me>0);return}let Oe=q?Zu(a.burst)*a.impulse:0;a.boost=_r(Math.max(a.boost,Oe*.93),+q,q?13:6.3,J),a.pulse=Math.max(0,1-a.burst/.411)**1.82;let Ze=Qc(a.heading,a.look),H=Ze*(1-Math.exp(-J*10));if(S===0&&!a.fp&&!Ue&&!oe&&!me&&a.speed<1.2){y+=J;let le=5.78*J;a.heading+=le*Math.tanh(H/Math.max(le,1e-8))*Y(0,.146,y)}else a.heading+=H;let lt=Ce(-Ze*2.36-oe*.56,-1,1)*Y(1.2,13,a.speed);a.roll=_r(a.roll,lt,7.9,J);let it=a.heading,Te=s.y-i.ground(s.x,s.z),xe=Math.abs(a.pitch+.158);me||Ue<=.01||xe>.187||Te>26?a.skim=0:!a.skim&&xe<.149&&Te<3.85&&(a.skim=Ce(Te,1.59,3.81));let yt=(a.skim?1:1-Y(3.68,6.25,Te))*(1-Y(.126,.187,xe)),ze=Ce(a.pitch+.158,-1.31,1.26)*(1-yt),Xe=me||Math.sin(ze)*Ue,k=Ue*Math.cos(ze);o.set(Math.sin(it)*k+Math.cos(it)*oe,Xe,-Math.cos(it)*k+Math.sin(it)*oe),o.lengthSq()>1&&o.normalize(),q&&(R=a.burst);let L=Wm(a.flight,a.boost,R,q?a.impulse:0);o.multiplyScalar(L*(.53+.47*Math.max(a.boost,Y(1,18,Te),Math.abs(me)))),r.lerp(o,1-Math.exp(-J*(q?13.8+51*Oe:6.3))),d.copy(s),s.addScaledVector(r,J);let K=P(s.x,s.z),_e=L>209?19:11;for(let le=1;le<=_e;le++){let be=le*.336/_e;K=Math.max(K,P(s.x+r.x*be,s.z+r.z*be)-be*(6+be*L*.59))}if(s.y<K&&(s.y=K,r.y=Math.max(r.y,0)),a.skim&&r.y<.31&&J>0){let le=i.ground(s.x,s.z)+a.skim,be=(7+.38*Math.hypot(r.x,r.z))*J;s.y=Math.max(K,s.y+yt*Ce(_r(s.y,le,15.2,J)-s.y,-be,be))}rm(s,r,d),s.y=Math.min(3690,s.y),s.y===3690&&(r.y=Math.min(0,r.y)),a.speed=r.length(),a.glide=_r(a.glide,Ce(Math.atan2(r.y,Math.hypot(r.x,r.z)+7),-.8,.8),6,J),A.followDown(J,me<0&&!Le&&!Ue&&!oe)}function re(){let J=a.photo;if(J){if(J.close){a.photo=J.wide;return}a.photo={wide:J,close:!0,yaw:e.faceAngle()+Math.PI+.33,pitch:-.055,dist:1.56,fov:25.5,hide:!1}}}function fe(J,j,ye,pe=0,ve=0){o.copy(s),o.y+=1+(a.photo?.footOffset||0);let te=wn(Math.sin(J)*Math.cos(j),Math.sin(j),-Math.cos(J)*Math.cos(j));a.photo||(g.copy(l).multiplyScalar(pe),g.y=ve,S<1&&g.lerp(x,1-Y(0,1,S)),o.add(g)),f.copy(o).addScaledVector(te,-ye)}function he(J,j){let ye=a.heading;h.set(Math.sin(ye),0,-Math.cos(ye)),l.set(Math.cos(ye),0,Math.sin(ye));let pe=a.gait.weight,ve=1-pe,te=Ce(a.speed/96)**.65*ve;M=a.film!==null?te:_r(M,te,te>M?13:4.3,j),e.root.position.copy(s);let me=a.hover;e.root.position.y+=ve*(.048*Math.sin(J*2.7)*(1-me)+me*(.105+.087*Math.sin(J*1.93)));let Le=Y(.14,1,me);e.root.rotation.set(a.glide*(.45+.55*a.dive)*(1-.77*me)*ve,-ye+((1-M)*.245*(1-a.flight)+Le*(.5+.037*Math.sin(J*1.1)))*ve,(a.roll*.52-.047*Le)*ve,"YXZ"),e.root.visible=!a.fp&&!a.photo?.hide,e.update(J,j,a.flight,M,a.roll,a.dive,a.gait);let G=a.paired||a.film!==null;if(t.root.visible=G&&!a.photo?.hide,G||A.partner(null,j,!1),G){let Te=t.root.position;if(b.copy(Te),a.film!==null)Vm(a,Te,l,h);else{let yt=4+.82*Math.sin(J*.78)+.74*M,ze=(4.1+.54*Math.sin(J*.46)+1.48*M)*(.74+.26*Y(.49,1.2,n.aspect));if(Te.copy(s).addScaledVector(l,ze).addScaledVector(h,yt),Te.y+=.45+.64*Math.sin(J*1.17)+yt*Math.sin(a.glide),w.active&&j<=0)Te.y=b.y;else if(w.active&&a.speed>2){for(let Xe=1;Xe<=9;Xe++){let k=Xe*.029;Te.y=Math.max(Te.y,P(Te.x+r.x*k,Te.z+r.z*k,Te.y)-k*(5+k*a.speed*.76))}Te.y=Math.max(Te.y,b.y-(4+.18*a.speed)*j)}}Te.y=Math.max(P(Te.x,Te.z,Te.y),Te.y),Te.y=Hc(Te);let xe=A.partner(Te,j,!0);w.active?j>0&&(w.v.subVectors(Te,b).multiplyScalar(1/j).clampLength(0,360),w.launches!==a.launches&&(w.launches=a.launches,w.launchPoint.copy(b))):(w.transit++,w.launches=a.launches,w.launchPoint.copy(Te),w.v.copy(r)),w.burst=a.burst,t.root.rotation.copy(e.root.rotation),t.root.rotation.y-=pe*Qc(ye,xe),t.update(J+.4,j,a.flight,M,a.roll*.86,a.dive,w.gait)}w.active=G;let q=a.cloud?a.cloud.near*Y(67,161,Math.hypot(r.x,r.z))*(1-Y(.33,.81,Math.abs(a.glide))):0;C=_r(C,q,q>.22?3.61:2.31,j);let oe=a.shake?Math.sin(Math.PI*Y(.08,.47,a.burst)):0,Ue=53+4*te+11*a.boost+8*a.pulse+7*oe,Oe=a.roll*.084,Ze=null;if(a.impact=1,a.aperture=0,a.shot=-1,a.photo)fe(a.photo.yaw,a.photo.pitch,a.photo.dist),a.photo.close&&(f.sub(o),e.portraitCenter(o),f.add(o),a.focusDistance=a.photo.dist,a.aperture=.91),Ue=a.photo.fov,Oe=0;else if(a.film!==null)[Ue,Oe,Ze]=u(a);else if(a.fp){f.copy(s),f.y+=1.14+.505*pe;let Te=a.pitch+.125,xe=ye+Qc(ye,a.look)*pe;o.copy(f).add(wn(Math.sin(xe)*Math.cos(Te),Math.sin(Te),-Math.cos(xe)*Math.cos(Te))),Ue+=12}else{S<1&&(S>0||a.speed>1.2||a.watch||a.rear>0)&&(S=Math.min(1,S+j/.48)),a.zoom>2.7&&(a.zoom=Math.min(a.zoom,F())),a.distanceZoom=Math.exp(_r(Math.log(a.distanceZoom),Math.log(a.zoom),14,j));let Te=6.34-.88*a.dive-.39*me+.47*te+1.02*a.boost+.64*oe+3.66*C,xe=a.distanceZoom*(Te*ve+(3.57+.33*a.gait.run)*pe);Ue+=pe*(1.5+2.6*a.gait.run);let yt=(1-Y(.027,1,Math.abs(a.orbitX)+Math.abs(a.orbitY)*.78))*(1-a.rear),ze=a.rear?Y(2.7,18,F())*(1-Y(.32,.754,Math.abs(a.glide))):0,Xe=a.look+a.orbitX+a.rear*(2.38+.283*ze),k=Ce(a.pitch+a.orbitY-.088*a.dive*yt,-1.49,1.39),L=k+(-.297-.481*ze-k)*a.rear,K=xe+a.rear*Math.max(0,(14.7+134*ze-xe)*ve+pe*1.05),_e=(.5+.05*te+.018*me+.17*a.dive)*(.29+.71*yt);fe(Xe,L,K,(.075+.66*a.dive)*yt*ve,_e*ve+.202*pe),a.rear>0&&(o.addScaledVector(h,-a.rear*(1.68+21*ze)*ve),Oe*=1-.87*a.rear),a.viewYaw=Xe,a.viewAngle=L,a.viewDistance=K}let H=f.y,it=pe>0&&bn(s.x,s.z)&&!a.fp&&!a.photo?.close?A.surface.ground:i.ground;if(f.y=Math.max(f.y,Math.max(0,it(f.x,f.z))+.67),!a.photo&&!a.fp&&a.film===null)for(let Te=.1;Te<1;Te+=.1)c.lerpVectors(o,f,Te),f.y+=Math.max(0,(Math.max(0,it(c.x,c.z))+.47-c.y)/Te);if(pe>0&&!a.fp&&!a.photo?.close){let Te=Y(.124,.49,a.photo?.pitch??a.viewAngle);o.y+=(f.y-H)*Te*pe}if(bn(s.x,s.z)&&a.film===null&&!a.fp){for(let Te=.045;Te<=1;Te+=.035)if(c.lerpVectors(o,f,Te),om(c.x,c.y,c.z,pe)){f.lerpVectors(o,f,Math.max(.03,Te-.046));break}}if(a.shake&&!a.photo&&a.impact>0){let Te=.026*a.pulse+.006*a.boost+.048*oe*oe;f.y+=Te*Math.sin(J*87),f.x+=Te*Math.sin(J*77),a.cloud&&a.film===null&&(Ue+=5.3*a.cloud.edge+2.7*a.cloud.light)}n.position.copy(f),n.lookAt(o),n.rotateZ(Oe),Ze&&n.quaternion.multiply(Ze),n.fov=Ue+(!Ze&&n.aspect<1?12:0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function ge(J,j,ye){if(!a.photo){if(a.clock+=J,a.timeFlow&&a.film===null&&J>0&&(a.hour=Gi(a.hour+J*Tp*a.timeRate)),a.flight=ef(_,+a.light,8.36,J),a.rear=ef(p,+(!a.fp&&a.film===null&&j.has("KeyX")),6.71,J),a.film!==null)a.burst+=J,Z(J);else{let Le=j.has("ShiftLeft")||j.has("ShiftRight")||j.has("Boost")||a.speed>125,G=Math.max(1,Math.ceil(J*(Le?120:60)-1e-7));for(let q=0;q<G;q++)a.burst+=J/G,se(J/G,j,ye,Math.min(7.59,.181/Math.max(.001,J)))}let pe=Math.hypot(r.x,r.z),ve=Math.sin(a.heading)*r.x-Math.cos(a.heading)*r.z,te=a.film!==null?1:Y(2,16,pe)*Y(-.83,.07,ve/Math.max(.01,pe)),me=a.gait.phase!=="air"?0:v||a.film!==null?te:te*Y(7,126,pe);a.dive=a.flight*ef(m,me,me>m[0]?14.45:4.53,J),a.hover=Ce(a.flight-a.dive)}i.cloudMotion?.advance(a),he(a.clock,a.photo?0:J)}return z(0),Object.assign(a,{step:ge,jump:z,begin:U,stop:V,aim:ie,swivel:$,safe:P,portrait:re,airway:O,restPose:D,zoomLimit:F,land:E,stroll:I})}var Jm=new B(0,0,1),D3=`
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
}`,N3=`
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
 vec3 shade=mix(vec3(.008,.124,.527),vec3(.054,.673,1.481),.59+axis.y*.26+.416*n);
 // Refract the unlit slipstream separately from the luminous pressure ridges.
 vec3 color=mix(back,shade,clamp(.117+veil*.51+grazing*.179,.0,.74));
 color+=(vec3(.081,.676,1.96)+tint*.55)*crest*.968;
 color+=tint*.269*(jet+.4*sweep)*smoothstep(.09,.56,u);
 gl_FragColor=vec4(color,opacity);
}`;function F3(i,e,t){if(t>1)return[0,0,0,0];let n=i-t*.113,s=Ce(n/.36),r=-1.26+t*.48+1.51*s+Math.max(0,n-.197)**2*145,o=.71+Y(.02,.238,n)*(3.34-t*.81),l=.22+Y(.012,.218,n)*1.92+Y(.19,.405,n)*3.65,h=Y(0,.029,n)*(1-Y(.19,.415,n))*(t?.613:.946);return[r,o,l*(1-.13*t),h]}function U3(){let i=new Uint8Array(65536),e=9327181;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new Ut(i,256,256,yn);return t.wrapS=t.wrapT=Ht,t.magFilter=dt,t.generateMipmaps=!0,t.minFilter=Wt,t.needsUpdate=!0,t}function z3(i){let e=new Fi(new Ct(1,1,39,2),new et({uniforms:i,side:mt,transparent:!0,forceSinglePass:!0,blending:ki,depthWrite:!1,vertexShader:`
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
      gl_FragColor=vec4(mix(tint,vec3(.48,1.39,2.76),w.z*.78),plume.w*w.y*e*.73);
    }`}),24);return e.frustumCulled=!1,e.renderOrder=-1,e}function k3(){let i=new et({uniforms:{phase:{value:0}},transparent:!0,depthWrite:!1,side:mt,blending:ki,forceSinglePass:!0,vertexShader:`
     uniform float phase;
     varying vec2 v;
     void main(){
       v=position.xy;
       float r=length(v);
       vec3 p=vec3(v,(r-.68)*.38);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     }`,fragmentShader:`
     varying vec2 v;
     uniform float phase;
     void main(){
       float r=length(v),a=atan(v.y,v.x);
       float k=.78+.013*sin(a*23.+phase*3.8)+.015*sin(a*16.-phase*2.76);
       float pulse=exp(-abs(r-k)*99.)*1.78+exp(-abs(r-k)*19.)*.501;
       pulse+=.81*exp(-abs(r-.58)*84.);
       float intensity=(1.-smoothstep(.37,.983,phase))*smoothstep(.0,.051,phase);
       gl_FragColor=vec4(.33,1.3,2.8,pulse*intensity*(.91-.43*phase));
     }`}),e=new Qe(new Ct(2,2,29,29),i);return e.frustumCulled=!1,e.renderOrder=1,e}function nf(i){let e=new fi,t=new B,n=new Ct(1,1,176,42),s={value:null},r={value:U3()},o={value:new B},l=k3();e.add(l);let h=Array.from({length:2},(c,f)=>{let u=new et({uniforms:{plume:{value:new Je},flow:{value:0},layer:{value:f},sceneColor:s,turbulence:r,tint:o},vertexShader:D3,fragmentShader:N3,transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0}),a=new Qe(n,u);return a.frustumCulled=!1,a.renderOrder=-5+f,f!==1&&a.add(z3(u.uniforms)),e.add(a),a});return i.add(e),i.userData.condensation={group:e,texture:s},function(f,u,a,d){let m=d?.speed||0,_=(d?.boost||0)*Y(76,151,m);if(e.visible=a>=0&&a<.529&&!d?.fp&&!d?.photo?.hide,!!e.visible){o.value.set(.055,.591,1.83),l.visible=a<.412,l.visible&&(l.material.uniforms.phase.value=a/.412,l.position.z=-.63+a*6.45+Math.max(0,a-.135)**2*128,l.scale.setScalar(.831+a*22.4)),m>1?t.copy(d.v).normalize().negate():t.copy(Jm).applyQuaternion(u),e.quaternion.setFromUnitVectors(Jm,t),e.position.copy(f),e.position.y+=.9;for(let p=0;p<h.length;p++){let g=h[p],x=g.material.uniforms,S=F3(a,_,p);g.visible=S[3]>.001,x.plume.value.set(...S),x.flow.value=d.clock+p*.716}}}}var ts=()=>new B,La={transparent:!0,depthTest:!0,depthWrite:!1,blending:ki,side:mt,forceSinglePass:!0};function O3(i,e){let t=new Ct(1,1,90,8),n=new et({...La,uniforms:e,vertexShader:`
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
      gl_FragColor=vec4(tint+core*(vec3(.21)+.28*tint),(.44*edge+.98*core)*shine*still*u.y);
    }`}),s=new Fi(t,n,5);return s.frustumCulled=!1,i.add(s),s}function B3(i,e){let t=new Ct(1,1,72,4),n=new et({...La,uniforms:e,vertexShader:`
   uniform float form,clock;
   varying vec3 strip;
   void main(){
     float j=float(gl_InstanceID),s=uv.x,w=uv.y*2.-1.;
     float radius=sin(form*3.141593);
     if(j>6.5){
       // Two strands lift from each vanishing tip. Their starting point
       // follows the blade's clip threshold and its changing model scale.
       float along=mod(j,2.)*2.-1.,hand=mod(floor(j*.5),2.)*2.-1.;
       float cut=max(0.,1.097-1.19*smoothstep(.075,.798,form));
       float reach=min(cut/.51,along>0.?1.84:1.827)*(1.-.35*smoothstep(.11,.78,form));
       float u=s,light=1.,phase=j*2.39996;
       float size=mix(.041,.011,.5+.5*hand);
       if(j>10.5){
         // Small separated highlights travel with the same sweep, never
         // persisting as ambient dust after the change of form.
         float seed=fract(.618034*j);
         float point=fract(form*(1.12+.49*seed)+seed);
         u=point+(s-.5)*(.013+.061*seed);
         light=1.83*smoothstep(0.,.13,point)*(1.-smoothstep(.71,1.,point));
         size=.006+.027*seed;
       }
       float a=phase+.41*clock+3.7*u+.17*sin(phase+u*6.);
       float arch=sin(3.141593*u);
       vec3 p=vec3(hand*(.287+.113*sin(a))*arch,
         -.077*radius+u*(1.29+.32*radius)-.161*arch,
         reach*along*(1.-u)*(1.-u)-.31*u+.17*sin(a)*arch);
       if(j>10.5)p+=.174*arch*vec3(cos(a),sin(phase),sin(a));
       float d=w*size*sin(s*3.141593);
       p+=vec3(d,.74*d,hand*d);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       float pulse=.76+.51*cos(20.*u-22.*form+phase);
       float path=j>10.5?sin(3.14159*s):.37+.63*sin(3.14159*u);
       strip=vec3(w,s,pulse*light*path*radius*(1.-smoothstep(.59,.866,form)));
       return;
     }
     float t=clamp(1.55*form-.53+.69*s-.027*j,0.,1.);
     float lift=smoothstep(.06,.87,t);
     float phase=t*8.69+2.39996*j+clock*.7+sin(4.17*t+j)*.46;
     float r=(.18+.074*j+.24*sin(3.14159*t))*(1.-.43*lift);
     float edge=w*mix(.091,.017,mod(j,2.))*sin(s*3.14159);
     float z=(2.*mod(j,2.)-1.)*(1.8-1.47*t);
     vec3 p=vec3((r+edge)*cos(phase),-.071+2.35*lift+edge,(r+edge)*sin(phase));
     p.z-=.47*lift;
     p=mix(vec3(.39*edge,-.026+edge,z),p,smoothstep(.0,.48,t));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     strip=vec3(w,s,sin(s*3.14159)*radius*radius*(.48+.52*sin(3.14159*t)));
   }`,fragmentShader:`
   uniform vec3 tint;
   varying vec3 strip;
   void main(){
     float k=strip.x*strip.x,core=exp(-37.*k);
     gl_FragColor=vec4(tint*(.92+.51*core)+vec3(.42,.53,.52)*core,
       (.52*exp(-2.6*k)+.85*core)*strip.z);
   }`}),s=new Fi(t,n,33);return s.visible=!1,s.frustumCulled=!1,i.add(s),s}function sf(i,e=!1){let n=e?12:14,s=121*n*2,r=new bt,o=new jt(new Float32Array(3*s),3),l=[],h=[];for(let I=0;I<n;I++)for(let D=0;D<121;D++){let F=(I*121+D)*2;l.push(-1,D/120,I,1,D/120,I),D>0&&h.push(F-2,F-1,F,F,F-1,F+1)}r.setAttribute("position",o),r.setAttribute("strip",new nt(l,3)),r.setIndex(h);let c={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new B(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},f=O3(i,c),u=B3(i,c),a=new Qe(r,new et({...La,uniforms:c,...e?{defines:{CELADON:1},blending:Us,premultipliedAlpha:!0}:{},vertexShader:`
   attribute vec3 strip;varying vec3 u;varying float zEye;
   void main(){
     u=strip;
     vec4 eye=viewMatrix*vec4(position,1.);
     zEye=-eye.z;
     gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
   varying vec3 u;varying float zEye;uniform vec3 tint;uniform float strength,clock,amp,speed;
   void main(){
     float x=abs(u.x),y=u.y,id=u.z;
     float fade=(1.-smoothstep(.044,.99,y))*smoothstep(-.03,.021,y);
     fade*=1.-smoothstep(.2,.94,y)*.32;
     // The wake can cross the follow camera on rapid terrain changes.
     // Fade those nearby segments before they cover the entire image.
     fade*=mix(1.,smoothstep(1.16,5.94,zEye),smoothstep(.16,.78,speed));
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
     float power=alpha*fade*strength*amp;
     #ifdef CELADON
       // Keep the turquoise body and a pale jade core distinct, including
       // against bright surfaces where additive-only ribbons bleach white.
       float heart=1.-smoothstep(.03,.87,x);
       vec3 celadon=mix(vec3(.014,.691,.434),vec3(.092,1.58,.813),heart);
       if(id<.5)celadon*=.56+.14*shear;
       else if(id<1.5)celadon=mix(vec3(.066,1.19,.691),vec3(.842,2.17,1.65),heart);
       else if(id<3.5)celadon*=.391+.13*jet*shear;
       else celadon=mix(celadon,vec3(.461,1.71,1.04),.31+.28*wave);
       float absorption=clamp(power*(id<.5?.51:.32),.0,.86);
       gl_FragColor=vec4(celadon*noise*power,absorption);
     #else
       gl_FragColor=vec4(col*noise,power);
     #endif
   }`}));a.frustumCulled=!1,i.add(a);let d=new Qe(new Ct(1,1),new et({...La,uniforms:c,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));d.frustumCulled=!1,i.add(d);let m=new bt,_=e?23:64,p=new jt(new Float32Array(_*3),3),g=new jt(new Float32Array(_),1);m.setAttribute("position",p),m.setAttribute("size",g);let x=new ko(m,new et({...La,uniforms:c,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));x.frustumCulled=!1,i.add(x);let S=[],y=ts(),w=ts(),b=ts(),v=ts(),M=ts(),T=ts(),C=ts(),R=ts(),P=ts(),A=Array.from({length:_},(I,D)=>[D*.61803%1,Math.sin(D*124.25),Math.sin(D*85.2+.7),Math.sin(D*87.48)]),E=Array.from({length:121},ts);return function(I,D,F,z,U,O,V,$=!0,ie=!1,Z=null){let se=Z?.gait?.weight||0;se>=.999&&($=!1);let re=1-se,fe=(Z?.hover||0)*re,he=(Z?.dive??U)*re;if(c.form.value=U+(1-U)*Y(0,.83,se),u.visible=$&&c.form.value>.007&&c.form.value<.993,u.visible&&(u.position.copy(F.position),u.quaternion.copy(F.quaternion)),f.visible=$&&fe>.015,a.visible=$&&(O>.008||he>.06||U<.96),x.visible=$&&O>.32,d.visible=!1,f.visible&&(f.position.copy(F.position),c.still.value=fe),c.clock.value=I,c.speed.value=.55*V+.45*O,!$){S.length=0;return}if(e||c.tint.value.set(...ie?[1.35,.58,.08]:[.018,.41,1.65]),!a.visible){S.length=0;return}let ge=F.quaternion;y.set(1,0,0).applyQuaternion(ge),w.set(0,1,0).applyQuaternion(ge),b.set(0,0,1).applyQuaternion(ge),v.copy(F.position).addScaledVector(b,.677-.371*he).addScaledVector(w,-.037+1.054*he);let J=.22*(1-U)+.72*O+.19*V+.23*he,j=z.position.distanceTo(F.position),ye=Z?.film,pe=Y(17,63,j);for(ye!=null&&(J*=.52+.29*V,(Z.shot===7||Z.shot===8)&&(pe=Math.max(pe,Y(30.8,31.49,ye))),[1,3,4,6,9,10,11,12].includes(Z.shot)&&(J*=Z.shot===4?.26:.43)),c.strength.value=J*re,c.amp.value=e?.861:1,he>.58&&pe>.02&&J>.005&&(d.visible=!0,d.position.copy(F.position).addScaledVector(w,1).addScaledVector(b,-.4),d.scale.setScalar((1.4+Math.min(8,j*.097))*pe),d.quaternion.copy(z.quaternion)),S.length&&S[0].p.distanceToSquared(v)>850&&(S.length=0),!S.length||S[0].t<I-1e-5?S.unshift({t:I,p:v.clone()}):S[0].p.copy(v);S.length>2&&S[S.length-2].t<I-.725;)S.pop();let ve=0;for(let te=0;te<121;te++){let me=te/120,Le=me*(.372+.628*me),G=I-Le*(.207+.125*he+.182*V);for(;ve+2<S.length&&S[ve+1].t>G;)ve++;let q=S[ve],oe=S[ve+1]||q;E[te].lerpVectors(q.p,oe.p,Ce((q.t-G)/Math.max(q.t-oe.t,.001))).addScaledVector(b,me*(1.96+1.35*he)),E[te].addScaledVector(y,.088*me*Math.sin(I*4.41-9*me)),E[te].y+=.124*me*Math.sin(I*4.7-11*me)}for(let te=0;te<121;te++){let me=te/120;P.subVectors(E[Math.min(120,te+1)],E[Math.max(0,te-1)]).normalize(),T.subVectors(z.position,E[te]),R.crossVectors(P,T).normalize(),te===0&&R.lengthSq()<.3&&R.copy(y),te!==0&&R.dot(C)<0&&R.negate(),C.copy(R);let Le=c.speed.value*Y(0,.051,me),G=(.078+.174*he+.072*O+.065*V)*(1+me*.96+pe*1.43)*(1+.109*Le*Math.sin(52*me-10*I));for(let q=0;q<n;q++){let oe=(q*121+te)*2,Ue=q*2.39996-I*(1.9+q*.088)+me*(6.88+q*.913)+Math.sin(me*12-I*4+q)*.34,Oe=.73*Math.sin(21*me-I*6+q*1.321)+.26*Math.sin(15*me-I*3.1+q*7),Ze=q<2?0:G*(.64+.118*q)*(.24+.53*Math.sin(me*6.1+q)*Math.sin(me*6.1+q))*(.56+.74*Y(.025,.4,me)+Le*Y(.02,.094,me)*(.71+.49*Oe)),H=q===0?G*2.29:q===1?G*(.508-.187*Le):q<4?G*(.612-.19*Le):(q>9?G*(.067+.114*Le):.008+.0135*O+.014*Le)*(1-me*.61),lt=Ue+Le*(1.54*Oe+.053*q+3.76*me);M.copy(E[te]).addScaledVector(y,Ze*Math.sin(lt)).addScaledVector(w,Ze*Math.cos(lt)),o.setXYZ(oe,M.x-H*R.x,M.y-H*R.y,M.z-H*R.z),o.setXYZ(oe+1,M.x+H*R.x,M.y+H*R.y,M.z+H*R.z)}}if(x.visible)for(let te=0;te<_;te++){let[me,Le,G,q]=A[te],oe=(me+I*(.7+O*.39+q*.21))%1,Ue=oe*120,Oe=Ue|0;M.lerpVectors(E[Oe],E[Oe+1],Ue-Oe);let Ze=(.44+.58*O+.46*V)*(.15+oe*1.85);M.addScaledVector(y,Le*Ze).addScaledVector(w,G*Ze+.33*oe),p.setXYZ(te,M.x,M.y,M.z),g.setX(te,(.108+.078*q+.136*O)*Math.sin(oe*Math.PI)*(.76+.48*Math.sin(te+I*11)))}o.needsUpdate=p.needsUpdate=g.needsUpdate=!0}}var br=(i,e)=>Math.hypot(i.x-ci[e][1],i.z-ci[e][2]),eh=[["\u5F52\u4E91\u5DDD","\u957F\u6CB3\u51FA\u5CAB\u3000\u767D\u9E64\u76F8\u968F"],["\u7167\u82B1\u539F","\u8349\u8272\u8FDE\u5929\u3000\u82B1\u5F00\u5982\u7EC7"],["\u660E\u955C\u6E56","\u4E00\u6E56\u6674\u96EA\u3000\u5012\u6620\u5343\u5CF0"],["\u70DF\u841D\u6DA7","\u98DE\u7011\u4E09\u6298\u3000\u843D\u5165\u677E\u95F4"],["\u4E07\u4EDE\u96EA","\u4E91\u5F00\u96EA\u810A\u3000\u5C71\u63A5\u5929\u5149"],["\u5929\u5916\u5929","\u4E91\u6D77\u65E0\u57A0\u3000\u7FA4\u5CF0\u6D6E\u7389"],["\u6843\u6EAA\u6E21","\u77F3\u6865\u6A2A\u6C34\u3000\u82B1\u843D\u6E05\u6EAA"],["\u9752\u5C9A\u6CFD","\u5C71\u5C9A\u5165\u6C34\u3000\u78A7\u6CE2\u5343\u9877"],["\u6D41\u4E91\u95F4","\u7A7F\u4E91\u800C\u8FC7\u3000\u98CE\u8D77\u8863\u895F"],["\u65E0\u6DAF\u5883","\u5929\u5730\u8FBD\u8FDC\u3000\u968F\u5FC3\u800C\u5F80"]];function Km(){let i=-1,e=-1,t=0,n=-1,s={id:0,site:0,arrival:!1};function r(o,l,h){let c=h!==n,f=0,u=1/0,a=0,d=1/0;for(let y=0;y<ci.length;y++){let w=br(o,y);w<u&&(u=w,f=y),y!==5&&w<d&&(d=w,a=y)}let m=c?0:22;!c&&i>=0&&i<ci.length&&i!==5&&br(o,i)<d+m&&(a=i);let _=br(o,4)<850+(i===4?m:0)&&o.y>1100-(i===4?m:0),p=o.y>1340+(i===5?-m:m),g=o.y>835+(i===8||i===5?-m:m),x=d>1950+(i===9?-m:m),S=_?4:p?5:g?8:x?9:a;return S!==e&&(e=S,t=0),t+=l,s.arrival=!1,(c||S!==i&&t>=.158)&&(s.arrival=i!==-1,i=S),n=h,s.id=i,s.site=i<ci.length?i:f,s}return r}function Qm(i,e,t,n,s=()=>{}){let r=!1,o=!1,l=!1,h=!1,c=()=>document.pointerLockElement===i,f=()=>matchMedia("(pointer:fine)").matches;function u(){o=!0,r=!1,l=!1,n()}function a(g=!1){if(g&&(o=!1),!(!g&&(!e.autoLock||o))&&!(!t()||!f()||!i.requestPointerLock||c()||r)){r=!0;try{i.requestPointerLock()?.then(()=>{r=!1},u)}catch{u()}}}function d(){c()&&(h=!1,s(!1),document.exitPointerLock())}function m(){l=l||c()||r,d()}function _(){t()&&(l&&a(!0),l=!1)}function p(){c()?(o=!0,l=!1,d()):a(!0)}return document.addEventListener("pointerlockchange",()=>{let g=c();if(g===h){n();return}h=g,s(g),g?(r=!1,o=!1,t()||m()):(o=!0,l=!1),n()}),document.addEventListener("pointerlockerror",u),{locked:c,toggle:p,suspend:m,restore:_,key:()=>a(),click(){e.autoLock&&a(!0)},preference(){o=!1,l=e.autoLock},get hint(){return c()?"\u9F20\u6807\u8F6C\u5411\u3000Esc \u91CA\u653E":e.autoLock&&i.requestPointerLock?"\u70B9\u51FB\u9501\u5B9A\u9F20\u6807":"\u5DE6\u952E\u62D6\u52A8\u8F6C\u5411"}}}function e0(i){let e=0,t=0,n="",s=0,r=0,o=0,l=()=>{e=t=s=r=o=0,n=""};function h(u,a,d=!1){if(!Number.isFinite(u+a)||!u&&!a)return;let m=i.photo?"photo":d?"orbit":"aim";n!==m&&(e=t=0,n=m),e+=u,t+=a;let _=Math.hypot(e,t);_>1.04&&(e*=1.04/_,t*=1.04/_)}function c(u,a,d,m,_){if(!Number.isFinite(u+a)||!u&&!a)return;let p=Math.hypot(u,a),g=d-s,x=g<40?Math.hypot(r,o):0;p>Math.max(183,x*5+67)&&(!s||g>93||p>317||Math.abs(u)>m*.29||Math.abs(a)>_*.31)||p>Math.max(812,m*.9)||(r=u,o=a,s=d,h(u*(i.watch?.0048:.0026),-a*(i.watch?.0039:.0021),i.watch))}function f(u){if(u<=0||!n)return;if(n==="photo"!=!!i.photo||i.film!==null){l();return}let a=Math.hypot(e,t);if(a<7e-6){e=t=0;return}let d=Math.min(.233,u*(n==="orbit"?8.25:7.16)),m=Math.min(1-Math.exp(-u*37),d/a),_=e*m,p=t*m;e-=_,t-=p,n==="orbit"?i.swivel(_,p):i.aim(_,p)}return{move:h,locked:c,tick:f,clear:l}}var V3={sun:'<circle cx="12" cy="12" r="4.8"/><path d="M12 1.6v2.7M12 19.7v2.7M1.6 12h2.7m15.4 0h2.7M4.65 4.65l1.9 1.9m10.9 10.9 1.9 1.9M4.65 19.35l1.9-1.9m10.9-10.9 1.9-1.9"/>',moon:'<path d="M11 2.6A9.47 9.47 0 1 0 21.4 14.1 8.2 8.2 0 0 1 11 2.6zM17.3 3.1v5m-2.5-2.5h5M21 9.8v.2"/>',dawn:'<path d="M2 16h20M5 19h8m2 0h4M6 16a6 6 0 0 1 12 0M12 3v3M4 7l1.9 1.9M20 7l-1.9 1.9"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.75 2.8 2.5 1.45 2.8-.75 2 3.5-2 2v2l2 2-2 3.5-2.8-.75-2.5 1.45L14 22h-4l-.75-2.8-2.5-1.45-2.8.75-2-3.5 2-2v-2l-2-2 2-3.5 2.8.75 2.5-1.45z"/>',alt:'<path d="M2 19L12 4l10 15H2zm6-9 4 3 4-3"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',play:'<path d="M5 3v18l15-9z" fill="currentColor" stroke-width=".7"/>',blade:'<g stroke-width=".65"><path fill="currentColor" d="M21.7 2.3 19 8 9.1 16.9l-2-2L16 5z"/><path stroke="#23768a" d="m8.4 15.6 11.5-11.5"/><path d="M3 21 8 16M5 12q2 5 7 7M3 11q-.2 3 3 5l2 2q2 3 5 3M4 19l1 1m2-2-1-1" stroke-width=".94"/><path d="M2 15Q5 3 15 3M9 23q10 .4 13-13"/></g>',light:'<path fill="currentColor" stroke-width=".5" d="M2 18Q9 4 19 5L11 13l9-5Q10 18 2 18M3 22l16-10Q12 20 3 22M2 14Q6 4 16 2Q9 5 2 14"/><path d="m18 4h5m-2.5-2.5v5" stroke-width=".8"/>'},$s=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+V3[i]+"</svg>";var Yn=i=>document.getElementById(i),th=[1,3,10,30],t0=i=>Math.round(Gi(i)*60)%1440;function n0(i,e,t){i.timeFlow=e.timeFlow!==!1,i.timeRate=th.includes(e.timeRate)?e.timeRate:1,!i.timeFlow&&Number.isFinite(e.hour)&&(i.hour=Gi(e.hour));let n=-1,s="",r=Yn("scrub");Yn("moments").innerHTML=to.map(([a,d],m)=>'<button data-act="moment" data-moment="'+m+'" aria-label="'+d+" "+ua(a)+'">'+d+"</button>").join("");let o=[...Yn("moments").children];function l(a=!1){let d=t0(i.hour);if(d===n&&!a)return;n=d;let m=Rc(d/60),_=ua(i.hour);Yn("shichen").textContent=m,Yn("hour").textContent=_;let p=Ai(i.hour).y,g=p<-.052?"moon":p<.19?"dawn":"sun";g!==s&&(s=g,Yn("skyIcon").innerHTML=Yn("disk").innerHTML=$s(g)),a&&(Yn("dial").textContent=_,Yn("timeOfDay").textContent=m,Yn("setHours").textContent=m+"  "+_+"  \u203A",Yn("look").textContent=p<0?"\u671B\u6708":"\u671B\u65E5",Yn("passTime").textContent=i.timeFlow?"\u663C\u591C\u6D41\u8F6C":"\u5B9A\u683C\u5929\u65F6",Yn("flow").setAttribute("aria-pressed",String(i.timeFlow)),Yn("rate").textContent="\u4E00\u663C\u591C "+30/i.timeRate+" \u5206\u949F",Yn("rate").disabled=!i.timeFlow,r.value=d,r.setAttribute("aria-valuetext",m+" "+_),o.forEach((x,S)=>x.setAttribute("aria-pressed",String(d===t0(to[S][0])))))}function h(a){i.hour=e.hour=Gi(a),l(!0)}function c(){let a=Ai(i.hour);a.y<0&&a.negate(),i.look=Math.atan2(a.x,-a.z)-.087,(!i.gait||i.gait.phase==="air")&&(i.heading=i.look),i.orbitX=i.orbitY=0,i.watch=!1,i.pitch=Math.asin(a.y)-.153-(i.fp?.125:0),i.auto=!1,i.speed=i.takeoff=i.boost=i.pulse=i.spin=i.roll=i.glide=0,i.v.set(0,0,0),i.burst=10,i.skim=0,i.restPose()}function f(){e.timeFlow=i.timeFlow=!i.timeFlow,e.hour=i.hour}function u(){e.timeRate=i.timeRate=th[(th.indexOf(i.timeRate)+1)%th.length]}return r.oninput=()=>h(+r.value/60),r.onchange=t,{update:l,toggle:f,rate:u,look:c,advance:()=>h(Ap(i.hour)),moment:a=>h(to[a][0])}}var[i0,s0]=ys(fn,0);function r0(i,e){let t,n,s,r,o,l,h,c,f,u,a,d,m,_=Ai(12),p;function g(A,E,I=n){let D=t.createBufferSource(),F=t.createBiquadFilter(),z=t.createGain();return D.buffer=s,D.loop=!0,F.type=A,F.frequency.value=E,z.gain.value=0,D.connect(F).connect(z).connect(I),D.start(0,Math.random()*2),[D,F,z]}function x(){t&&(n.gain.setTargetAtTime(i.muted?0:i.volume*.01,t.currentTime,.04),c.gain.setTargetAtTime(i.music?.78:0,t.currentTime,.2))}function S(){if(t){t.state==="suspended"&&t.resume();return}t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination),s=t.createBuffer(2,t.sampleRate*4,t.sampleRate);for(let A=0;A<2;A++){let E=s.getChannelData(A);for(let I=0;I<E.length;I++)E[I]=Math.random()*2-1}[r,l,o]=g("lowpass",500),f=g("bandpass",918)[2],u=g("bandpass",2270)[2],d=g("bandpass",247)[2],a=g("bandpass",1450)[2],m=t.createStereoPanner(),m.connect(n),c=t.createGain(),c.connect(n),x(),fetch(window.JIANYOU.assets["flight.mp3"]).then(A=>A.arrayBuffer()).then(A=>t.decodeAudioData(A)).then(A=>{h=t.createBufferSource(),h.buffer=A,h.loop=!0,h.connect(c),h.start()}).catch(()=>{})}function y(A,E,I,D,F=0,z=n){let U=t.currentTime+F,O=t.createOscillator(),V=t.createGain();O.frequency.setValueAtTime(A,U),O.frequency.exponentialRampToValueAtTime(E,U+I),O.connect(V).connect(z),V.gain.setValueAtTime(0,U),V.gain.linearRampToValueAtTime(D,U+.017),V.gain.exponentialRampToValueAtTime(1e-4,U+I),O.start(U),O.stop(U+I)}function w(A,E){let I=t.currentTime+A,[D,F,z]=g("lowpass",6400);F.frequency.setValueAtTime(6400,I),F.frequency.exponentialRampToValueAtTime(390,I+.165),F.frequency.exponentialRampToValueAtTime(85,I+.88),z.gain.setValueAtTime(0,I),z.gain.linearRampToValueAtTime(.45*E,I+.004),z.gain.exponentialRampToValueAtTime(.095*E,I+.094),z.gain.exponentialRampToValueAtTime(.001,I+.9),D.stop(I+.91),y(117,36,.46,.31*E,A),y(65,32,.95,.14*E,A+.05)}function b(A,E=!1){if(!(!t||i.muted))if(A==="change"){let I=t.currentTime;p?.gain.setTargetAtTime(0,I,.046),p=t.createGain(),p.connect(n);let[D,F,z]=g("bandpass",740,p);F.frequency.setValueAtTime(E?390:4130,I),F.frequency.exponentialRampToValueAtTime(E?4190:477,I+.49),z.gain.linearRampToValueAtTime(.226,I+.227),z.gain.exponentialRampToValueAtTime(1e-4,I+.827),D.stop(I+.85),(E?[523.25,783.99,1174.66,1567.98]:[1567.98,1174.66,783.99,523.25]).forEach((O,V)=>y(O,O*.998,1.17+V*.19,.033+V*.002,.087+V*.081,p)),E||y(3135.96,3131,1.23,.018,.423,p)}else if(A==="dash"){let I=t.currentTime,[D,F,z]=g("lowpass",1800);F.frequency.setValueAtTime(4700,I),F.frequency.exponentialRampToValueAtTime(90,I+.73),z.gain.setValueAtTime(0,I),z.gain.linearRampToValueAtTime(.49,I+.051),z.gain.exponentialRampToValueAtTime(.001,I+.81),D.stop(I+.86),y(157,63,.31,.18),w(.186,1),w(.347,.58)}else A==="visit"?[523,784,1174,1568].forEach((I,D)=>y(I,I*.998,2.1,.062-D*.011,.14*D)):y(659,660,.59,.032)}let v=[0,0];function M(A,E,I,D){if(!A||A.steps===v[E]||(v[E]=A.steps,D||A.weight<.85||A.phase!=="walk"))return;let F=t.currentTime,z=t.createStereoPanner(),U=I.look+I.orbitX,O=(A.x-I.p.x)*Math.cos(U)+(A.z-I.p.z)*Math.sin(U);z.pan.value=Math.tanh(.42*O+.062*A.stepSide),z.connect(n);let V=A.impact>.56,$=A.stone,ie=A.y>884,Z=(E?.39:1)*(V?1.47:.86+.33*A.run)*(.92+.16*Math.random()),se=.91+.147*Math.random()+.034*A.stepSide;function re(fe,he,ge,J,j,ye="bandpass"){let[pe,ve,te]=g(ye,he*se,z),me=F+fe,Le=me+J;ve.Q.value=.71,ve.frequency.exponentialRampToValueAtTime(he*se*.57,Le),te.gain.setValueAtTime(0,me),te.gain.linearRampToValueAtTime(Z*ge,me+j),te.gain.exponentialRampToValueAtTime(1e-4,Le),pe.stop(Le+.008)}re(0,$?751:417,$?.29:.25,.132,.008,"lowpass"),re(.021,$?2680:ie?1550:3110,$?.071:ie?.114:.057,ie?.242:.143,.013),re(.062-.022*A.run,$?1205:ie?1910:2340,$?.043:.061,$?.083:.189,$?.006:.026),$?y(154*se,63,.113,.044*Z,.002,z):V&&y(101,42,.196,.049*Z,.003,z)}let T=4,C=0,R=0;function P(A,E,I){if(!t)return;let D=A.clock,{x:F,y:z,z:U}=A.p,O=I||i.muted;M(A.gait,0,A,O),M(A.escort?.gait,1,A,O||!A.escort.active);let V=I?0:Math.hypot(A.v.x,A.v.z),$=V>6?ku(e,F,z,U,V,A.boost):null,ie=$?$.wet*$.force:0,Z=$?$.force*(1-$.wet)*(.27+.73*$.petal):0,se=.83+.12*Math.sin(D*37)+.05*Math.sin(D*76);a.gain.setTargetAtTime(Z*se*.078,t.currentTime,.074),u.gain.setTargetAtTime(ie*(.11+.087*A.boost),t.currentTime,.102);let re=0;if(!I&&bn(F,U)){let ge=Math.hypot(i0-F,s0-U,Wn+5-z),J=A.look+A.orbitX,j=((i0-F)*Math.cos(J)+(s0-U)*Math.sin(J))/Math.max(1,ge);m.pan.setTargetAtTime(.87*j,t.currentTime,.093);let ye=.032*(1-Y(8,53,ge));if(ye>.004&&D>C&&!i.muted){C=D+5.3+5.2*Math.random();let pe=Math.random()<.45?1174.65:1567.98;y(pe,pe*.997,2.4,ye,0,m),y(pe*2.617,pe*2.61,.8,ye*.135,.015,m),y(pe*1.333,pe*1.329,1.68,ye*.48,.29,m)}re=(1-Y(3,12,Math.abs(Ln(F,U))))*(1-Y(9,16,Math.abs(nn(F,U))))*(1-Y(7,12,z))}d.gain.setTargetAtTime(re*Y(.5,33,A.speed)*(.23+.24*A.boost),t.currentTime,.062),f.gain.setTargetAtTime(I?0:.204*gm(A.p),t.currentTime,.23);let fe=A.cloud,he=fe?.wind||0;if(fe&&R!==fe.crossings&&(R=fe.crossings,!I&&!i.muted&&fe.age<.24)){let ge=fe.strength,[J,j,ye]=g("bandpass",670),pe=t.currentTime;j.frequency.setValueAtTime(590,pe),j.frequency.exponentialRampToValueAtTime(5230,pe+.39),ye.gain.setValueAtTime(0,pe),ye.gain.linearRampToValueAtTime(.266*ge,pe+.079),ye.gain.exponentialRampToValueAtTime(1e-4,pe+1.59),J.stop(pe+1.6),y(128,42,.49,.15*ge);for(let[ve,te]of[659.26,987.77,1318.51,1975.53].entries())y(te,te*1.001,2.3,.029*ge,.058+ve*.077)}if(o.gain.setTargetAtTime(I?.003:.037+.012*Math.sin(D*.85)+Math.min(.13,A.speed*.002)+.239*A.boost+.236*he,t.currentTime,.12),l.frequency.setTargetAtTime((390+Math.min(977,A.speed*6)+Math.sin(D*3)*88)*(1-.63*he)+781*(fe?.light||0),t.currentTime,.108),!I&&!i.muted&&D>T&&A.p.y<500&&A.speed<42)if(Ai(A.hour,_).y<-.063){if(T=D+5+7*Math.random(),z-e.ground(F,U)<22&&A.speed<11){let J=2140+Math.random()*540;for(let j=0;j<4;j++)y(J,J*.965,.069,.0037,j*.088)}}else T=D+6+13*Math.random(),y(2100,3700,.179,.011),y(3200,1700,.228,.008,.13),y(2330,3e3,.18,.006,.46)}return{start:S,sync:x,cue:b,update:P,suspend:()=>t?.suspend(),resume:()=>t?.resume()}}var He=i=>document.getElementById(i),o0="jianyou-sky-1",pn=(i,e)=>He(i).hidden=e,Pt=(i,e)=>{He(i).textContent!==String(e)&&(He(i).textContent=e)},G3=[["\u79FB\u52A8","\u5DE6\u4FA7\u6447\u6746"],["\u8F6C\u5411\u4FEF\u4EF0","\u5355\u6307\u62D6\u52A8\u7A7A\u767D\u5904"],["\u4FDD\u6301\u822A\u5411\u73AF\u89C6","\u53CC\u6307\u540C\u5411\u62D6\u52A8"],["\u955C\u5934\u8FDC\u8FD1","\u53CC\u6307\u634F\u5408\u6216\u5F20\u5F00"],["\u843D\u5730 / \u8D77\u98DE","\u8F7B\u70B9\u843D / \u98DE"],["\u4E0A\u5347 / \u4E0B\u964D","\u6309\u4F4F\u5347 / \u964D"],["\u51B2\u523A / \u5C0F\u8DD1","\u6309\u4F4F\u51B2 / \u8DD1"],["\u5FA1\u5251 / \u9041\u5149","\u8F7B\u70B9\u5F62\u6001\u56FE\u6807"],["\u76F4\u8EAB\u60AC\u6D6E","\u9041\u5149\u65F6\u677E\u5F00\u6447\u6746"],["\u5929\u65F6","\u8F7B\u70B9\u65F6\u8FB0"],["\u5C71\u6CB3\u56FE","\u8F7B\u70B9\u5730\u540D"],["\u7559\u5F71 / \u4EBA\u50CF","\u8F7B\u70B9\u76F8\u673A\u540E\u9009\u4EBA\u50CF"]],H3=[["\u524D\u540E\u5DE6\u53F3","W A S D"],["\u8F6C\u5411\u4FEF\u4EF0","\u79FB\u52A8\u9F20\u6807 / \u65B9\u5411\u952E"],["\u73AF\u89C6 / \u56DE\u671B","\u53F3\u952E\u62D6\u52A8 / \u6309\u4F4F X"],["\u4E0A\u5347 / \u4E0B\u964D","\u7A7A\u683C / C"],["\u843D\u5730 / \u8D77\u98DE","Z / \u7A7A\u683C"],["\u51B2\u523A / \u5C0F\u8DD1","\u6309\u4F4F Shift"],["\u5FA1\u5251 / \u9041\u5149","Q"],["\u81EA\u52A8\u524D\u884C / \u540C\u884C","R / E"],["\u5C71\u6CB3\u56FE / \u4F34\u98DE","M / T"],["\u955C\u5934\u8FDC\u8FD1 / \u89C6\u89D2","\u6EDA\u8F6E / V"],["\u7559\u5F71 / \u9690\u85CF\u754C\u9762","P / H"],["\u7559\u5F71\u65F6\u5207\u6362\u4EBA\u50CF","Q"],["\u58F0\u97F3 / \u5168\u5C4F","K / F"],["\u5929\u65F6 / \u5FEB\u5207","Y / G"],["\u9501\u5B9A / \u91CA\u653E\u9F20\u6807","\u5355\u51FB / Esc\u3000\u5207\u6362 L"]];function a0(i,e,t,n){let s={autoLock:!0,music:!0,shake:!0,volume:63,muted:!1,quality:matchMedia("(pointer:coarse)").matches?0:1,visits:[0],paired:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(o0)))}catch{}e.found=new Set(s.visits),e.gold=!!s.gold,e.paired=s.paired,e.shake=s.shake;let r=new Set,o={x:0,y:0},l=r0(s,i),h=new Map,c=0;function f(G){e.photo?e.photo.fov=Ce(e.photo.fov*G,e.photo.close?13:18,94):e.zoom=Ce(e.zoom*G,.59,e.zoomLimit())}function u(){let[G,q]=h.values();return G&&q?Math.hypot(G.x-q.x,G.y-q.y):0}let a=null,d="",m=!1,_=!1,p=!1,g=0,x=performance.now(),S,y=null,w=null,b=()=>{s.visits=[...e.found];try{localStorage.setItem(o0,JSON.stringify(s))}catch{}},v=Km(),M=()=>matchMedia("(pointer:coarse)").matches||innerWidth<=690,T=document.querySelector('[data-hold="Boost"]'),C=document.querySelector('[data-hold="KeyC"]'),R=document.querySelector('[data-hold="Space"]'),P="",A=null;e.message=G=>V(M()?G.replace("\u6309\u7A7A\u683C","\u8F7B\u70B9\u300C\u98DE\u300D").replace("\u518D\u6B21\u6309 Z","\u8F7B\u70B9\u300C\u505C\u300D"):G);function E(){let G=e.gait.phase;if(G===P&&A===e.light)return;let q=G==="walk",oe=G==="touch"||G==="land",Ue=G==="rise",Oe=e.light?"\u9041\u5149":"\u5FA1\u5251";!q&&(P==="walk"||P==="land"||P==="touch")&&He("message").classList.remove("on"),q&&P!=="walk"&&V(M()?"\u6447\u6746\u884C\u8D70\u3000\u6309\u4F4F\u300C\u8DD1\u300D\u3000\u8F7B\u70B9\u300C\u98DE\u300D":"W A S D \u884C\u8D70\u3000Shift \u5C0F\u8DD1\u3000\u7A7A\u683C\u8D77\u98DE",1870),P=G,A=e.light,Pt("styleName",q?"\u6B65\u884C":oe?"\u843D\u5730":Ue?"\u8D77\u98DE":Oe),He("form").innerHTML=$s(e.light?"light":"blade"),He("mode").title=q?"\u8D77\u98DE\u65B9\u5F0F \xB7 "+Oe+"\u3000Q \u5207\u6362":"\u5207\u6362\u98DE\u884C\u65B9\u5F0F  Q",He("mode").setAttribute("aria-label",He("mode").title),He("landTouch").setAttribute("aria-label",oe?"\u53D6\u6D88\u843D\u5730":"\u843D\u5730\u884C\u8D70"),Pt("landTouch",oe?"\u505C":"\u843D"),T.textContent=q?"\u8DD1":"\u51B2",T.setAttribute("aria-label",q?"\u5C0F\u8DD1":"\u51B2\u523A"),R.textContent=q?"\u98DE":"\u5347",R.setAttribute("aria-label",q?"\u8D77\u98DE":"\u4E0A\u5347"),pn("landTouch",q||Ue),C.hidden=q,He("hud").classList.toggle("walking",q),He("message").classList.toggle("groundNote",q),Pt("resume",q?"\u7EE7\u7EED\u884C\u8D70":"\u7EE7\u7EED\u98DE\u884C"),Pt("auto",q?"\u81EA\u52A8\u884C\u8D70\u3000R":"\u4E58\u98CE\u524D\u884C\u3000R"),pn("auto",!e.auto),He("stepsHint").innerHTML=q?"<kbd>W A S D</kbd> \u884C\u8D70\u3000<kbd>Shift</kbd> \u5C0F\u8DD1\u3000<kbd>\u7A7A\u683C</kbd> "+Oe+"\u8D77\u98DE":'<kbd>W A S D</kbd> \u98DE\u884C\u3000<kbd>\u7A7A\u683C</kbd> \u5347\u3000<kbd>C</kbd> \u964D\u3000<kbd>Shift</kbd> \u51B2\u523A\u3000<button data-act="land"><kbd>Z</kbd> '+(oe?"\u53D6\u6D88":"\u843D\u5730")+"</button>",U()}let I=n0(e,s,b),D=()=>!d&&!e.photo&&e.film===null,F=e0(e),z=Qm(t,s,D,U,G=>{F.clear(),G||(y=null,e.watch=!1)});function U(){He("tips").lastElementChild.innerHTML="<i>"+$s("mouse")+"</i> "+z.hint+"\u3000\u53F3\u952E\u73AF\u89C6\u3000<kbd>Q</kbd> "+(e.light?"\u5FA1\u5251":"\u9041\u5149")+"\u3000<kbd>M</kbd> \u5C71\u6CB3\u56FE",t.style.cursor=s.autoLock&&!e.photo?"crosshair":"grab"}function O(G){if(m||!D())return;let q=He("arrival");Pt("zoneName",eh[G][0]),Pt("verse",eh[G][1]),q.hidden=!0,q.offsetWidth,q.hidden=!1}He("arrival").onanimationend=G=>{G.target===He("arrival")&&pn("arrival",!0)};function V(G,q=1860){m||(Pt("message",G),He("message").classList.add("on"),clearTimeout(S),S=setTimeout(()=>He("message").classList.remove("on"),q))}function $(){F.clear(),r.clear(),y=null,w=null,e.watch=!1,h.clear(),c=0,o.x=o.y=0,He("joy").firstElementChild.style.transform=""}function ie(){He("portrait").textContent=e.photo?.close?"\u5168\u666F":"\u4EBA\u50CF",pn("hud",!!d||m||e.film!==null||!!e.photo),pn("panel",!d),pn("menu",d!=="menu"),pn("map",d!=="map"),pn("hours",d!=="hours"),He("panel").classList.toggle("preview",d==="hours"),D()||(pn("arrival",!0),z.suspend()),m&&pn("arrival",!0),I.update(!0),pn("cinema",e.film===null||!!d||m),pn("photo",!e.photo||m||!!d),pn("auto",!e.auto),He("sound").innerHTML=$s(s.muted?"mute":"sound"),E(),Pt("quality",["\u6D41\u7545","\u7CBE\u7EC6","\u6781\u81F4"][s.quality]+"  \u203A"),Pt("shake",s.shake?"\u5F00":"\u5173"),Pt("music",s.music?"\u5F00":"\u5173"),Pt("friend",e.paired?"\u7ED3\u4F34":"\u72EC\u884C"),Pt("fp",e.fp?"\u7B2C\u4E00\u4EBA\u79F0":"\u8DDF\u968F"),Pt("gold",e.found.size<8?"\u516B\u666F\u89E3\u9501\u91D1\u8272":e.gold?"\u91D1\u8272":"\u51B0\u84DD"),Pt("pause",_?"\u7EE7\u7EED":"\u6682\u505C"),Pt("lock",s.autoLock?"\u5F00":"\u5173"),U(),He("volume").value=s.volume,(m||d||e.film!==null||e.photo)&&He("message").classList.remove("on"),He("filmbar").classList.remove("hide"),l.sync()}function Z(){if(!p){let G=He("scroll").getContext("2d"),q=G.createImageData(768,768),oe=[86,131,116],Ue=[235,227,199];for(let Oe=0;Oe<768**2;Oe++){let Ze=(Oe%768-384)*12,H=(Math.floor(Oe/768)-384)*12,lt=i.height(Ze,H),it=Ce((Math.max(0,lt)/1480)**.6),Te=Ce((i.height(Ze+12,H+12)-i.height(Ze-12,H-12))/61,-.59,.49);for(let xe=0;xe<3;xe++)q.data[4*Oe+xe]=lt<0?[22,66,81][xe]+lt*.22:(oe[xe]*(1-it)+Ue[xe]*it)*(1+Te-i.forest(Ze,H)*.33)+i.flower(Ze,H)*[78,14,12][xe]+(lt/113%1<.04?17:0);q.data[4*Oe+3]=255}G.putImageData(q,0,0),p=!0}He("player").style.cssText="left:"+Ce(50+e.p.x/92.16,1,99)+"%;top:"+Ce(50+e.p.z/92.16,1,99)+"%;transform:rotate("+e.heading+"rad)",He("pins").innerHTML=ci.map((G,q)=>'<button style="left:'+(50+G[1]/92.16)+"%;top:"+(50+G[2]/92.16)+'%" data-index="'+q+'" title="'+G[0]+'">'+(q+1)+"</button>").join(""),He("list").innerHTML=ci.map((G,q)=>'<button data-index="'+q+'"><span>'+(e.found.has(q)?"\u2713":"0"+(q+1))+"</span>"+G[0]+"</button>").join(""),Pt("count","\u5DF2\u6E38\u5386 "+e.found.size+" / 8\u3000"+(e.found.size<8?"\u96C6\u9F50\u516B\u666F\u89E3\u9501\u91D1\u8272\u5C3E\u8FF9":"\u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501")),se(g)}function se(G){if(g=G,pn("airways",G!==5),pn("maptip",G===5),pn("stroll",G===5),Pt("maptip","\u8F7B\u70B9\u5730\u56FE\u7A7A\u767D\u5904\u53EF\u81EA\u9009\u843D\u70B9"),G!==-2&&(a=null,He("customPin")?.remove()),document.querySelectorAll("[data-index]").forEach(q=>q.classList.toggle("active",+q.dataset.index===G)),G===-2){Pt("desc","\u81EA\u9009\u843D\u70B9\u3000"+Math.round(Math.hypot(a[1]-e.p.x,a[2]-e.p.z))+" m"),Pt("mark","\u6E05\u9664\u9009\u70B9");return}Pt("desc",ci[G][6]+"\u3000"+Math.round(br(e.p,G))+" m"),Pt("mark",e.mark===G?"\u53D6\u6D88\u6307\u5F15":"\u6307\u5F15")}He("pins").addEventListener("click",G=>{if(G.target!==He("pins"))return;let q=He("chart").getBoundingClientRect(),oe=Ce((G.clientX-q.left)/q.width),Ue=Ce((G.clientY-q.top)/q.height);a=["\u968F\u5FC3\u6E38",9216*(oe-.5),9216*(Ue-.5),-58,e.look,-.2],He("customPin")?.remove();let Oe=document.createElement("span");Oe.id="customPin",Oe.style.cssText="left:"+oe*100+"%;top:"+Ue*100+"%",He("pins").appendChild(Oe),se(-2)});function re(){e.film!==null&&e.stop(),_=!1,d="",m=!1,ie(),z.restore()}function fe(G,q){switch(x=performance.now(),l.start(),G!=="mode"&&l.cue("select"),G){case"hours":e.film!==null&&re(),e.photo=null,m=!1,$(),d=d==="hours"?"":"hours";break;case"flow":I.toggle();break;case"rate":I.rate();break;case"moment":I.moment(+q.dataset.moment);break;case"look":I.look();break;case"next":if(e.film!==null)return;I.advance(),d||V(Rc(e.hour)+"\u3000"+ua(e.hour),1260);break;case"lock":s.autoLock=!s.autoLock,z.preference();break;case"menu":case"map":G==="map"&&e.film!==null&&re(),G==="map"&&(e.photo=null),d=d===G?"":G,m=!1,$(),d==="map"&&(g=e.mark>=0?e.mark:ve,a=null,Z());break;case"back":d?d="":e.photo?e.photo=null:m?m=!1:e.film!==null?re():d="menu",$();break;case"mark":if(g===-2){se(ve);break}e.mark=e.mark===g?-1:g,d="";break;case"land":e.film!==null&&re(),e.land();break;case"stroll":if(!e.stroll(g,a)){Pt("maptip","\u6B64\u5904\u96BE\u4EE5\u843D\u811A\uFF0C\u8BF7\u9009\u66F4\u5E73\u7F13\u7684\u5CB8\u8FB9");return}d="",$(),e.mark=-1;break;case"go":e.jump(g,a),d="",$(),e.mark=-1;break;case"skim":case"rise":{e.airway(G),d="",$(),e.mark=-1;let oe=matchMedia("(pointer:coarse)").matches;V(G==="skim"?oe?"\u6309\u4F4F\u300C\u51B2\u300D\u63A0\u8FC7\u4E91\u6D77":"\u6309\u4F4F Shift \u63A0\u4E91\u3000\u6309\u4F4F X \u56DE\u671B":oe?"\u6309\u4F4F\u300C\u5347\u300D\u548C\u300C\u51B2\u300D\u7A7F\u4E91":"\u6309\u4F4F\u7A7A\u683C\u548C Shift \u7A7F\u4E91",2560);break}case"tour":if(e.film!==null&&!d){re();return}d="",m=!1,_=!1,$(),e.begin();break;case"pause":e.film!==null&&(_=!_);break;case"take":re();break;case"mode":e.film!==null&&re(),e.light=!e.light,l.cue("change",e.light),e.gait.phase==="walk"&&V("\u8D77\u98DE\u65B9\u5F0F\u3000"+(e.light?"\u9041\u5149":"\u5FA1\u5251"),1240);break;case"photo":if(e.film!==null&&re(),e.photo)e.photo=null;else{let oe=e.rear>.001&&!e.fp,Ue=e.gait.phase==="walk";e.fp=!1,m=!1,e.photo={yaw:oe?e.viewYaw:e.look+e.orbitX,pitch:oe?e.viewAngle:e.pitch+e.orbitY,dist:oe?e.viewDistance:Ue?(3.57+.33*e.gait.run)*e.distanceZoom:6*e.zoom,footOffset:.202*e.gait.weight,fov:Ue?54.5+2.6*e.gait.run:49,hide:!1}}$();break;case"portrait":e.portrait();break;case"model":e.photo&&(e.photo.hide=!e.photo.hide);break;case"save":{let oe=document.createElement("a");oe.download="\u5251\u6E38-"+He("loc").textContent+"-"+Date.now()+".png",oe.href=t.toDataURL("image/png"),oe.click(),V("\u5DF2\u4FDD\u5B58\u7559\u5F71");break}case"audio":s.muted=!s.muted;break;case"auto":e.auto=!e.auto;break;case"quality":s.quality=(s.quality+1)%3,n(s.quality);break;case"shake":e.shake=s.shake=!s.shake;break;case"friend":e.paired=s.paired=!e.paired;break;case"fp":e.fp=!e.fp;break;case"music":s.music=!s.music;break;case"gold":e.found.size===8&&(e.gold=s.gold=!e.gold);break;case"hide":m=!m;break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>V("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break}ie(),b(),z.restore(),["go","land","stroll","mode","auto","fp","take","rise","skim"].includes(G)&&!y&&!e.watch&&z.key()}document.querySelectorAll("[data-icon]").forEach(G=>G.innerHTML=$s(G.dataset.icon)),He("controls").innerHTML=(matchMedia("(pointer:coarse)").matches?G3:H3).map(([G,q])=>"<div><span>"+G+"</span><b>"+q+"</b></div>").join(""),He("volume").oninput=G=>{s.volume=+G.target.value,s.muted=!1,He("sound").innerHTML=$s("sound"),l.sync(),b()};let he=new WeakMap,ge=new Map;document.addEventListener("pointerdown",G=>{if(G.pointerType!=="touch")return;let q=G.target.closest("button[data-act],button[data-index]");q&&ge.set(G.pointerId,{el:q,x:G.clientX,y:G.clientY,time:G.timeStamp,id:G.pointerId})}),document.addEventListener("pointercancel",G=>ge.delete(G.pointerId)),document.addEventListener("pointermove",G=>{let q=ge.get(G.pointerId);q&&Math.hypot(q.x-G.clientX,q.y-G.clientY)>12&&ge.delete(q.id)}),document.addEventListener("pointerup",G=>{let q=ge.get(G.pointerId);if(ge.delete(G.pointerId),!q||G.timeStamp-q.time>610||Math.hypot(q.x-G.clientX,q.y-G.clientY)>12)return;let oe=q.el;he.set(oe,q),setTimeout(()=>{q.delivered||he.get(oe)!==q||!oe.contains(document.elementFromPoint(q.x,q.y))||(q.replayed=!0,oe.click())},96)}),document.addEventListener("click",G=>{let q=G.target.closest("button"),oe=q&&he.get(q);if(oe&&G.isTrusted&&G.detail&&G.timeStamp-oe.time<1100&&G.pointerType!=="mouse"&&(!G.pointerId||G.pointerId===oe.id)){if(oe.replayed)return;oe.delivered=!0}q&&(q.blur(),q.dataset.act&&fe(q.dataset.act,q),q.dataset.index!==void 0&&se(+q.dataset.index)),G.target===He("panel")&&fe("back")});let J={KeyZ:"land",KeyY:"hours",KeyG:"next",KeyT:"tour",KeyM:"map",Escape:"back",KeyP:"photo",KeyF:"full",KeyK:"audio",KeyR:"auto",KeyE:"friend",KeyQ:"mode",KeyV:"fp",KeyH:"hide",KeyB:"pause"},j="KeyW KeyS KeyA KeyD Space ShiftLeft ShiftRight ControlLeft KeyC KeyX ArrowUp ArrowDown ArrowLeft ArrowRight".split(" ");window.addEventListener("keydown",G=>{let q=G.code;if(!(G.altKey||G.metaKey||G.ctrlKey&&q!=="ControlLeft")&&!(G.target.type==="range"&&(q.startsWith("Arrow")||q==="Home"||q==="End"))){if(q==="KeyL"&&D()){G.preventDefault(),G.repeat||z.toggle();return}if(!(!j.includes(q)&&!J[q]&&q!=="Enter")&&(G.preventDefault(),!G.repeat&&(l.start(),!(d&&!["Escape","KeyM","KeyK","KeyY"].includes(q)&&!(d==="hours"&&q==="KeyG"))))){if(e.photo){q==="Enter"&&fe("save"),["KeyP","KeyH","KeyK","Escape","KeyF","KeyM"].includes(q)&&fe(J[q]),q==="KeyV"&&fe("model"),q==="KeyQ"&&fe("portrait");return}j.includes(q)?(e.film!==null&&re(),!y&&!e.watch&&z.key(),q==="KeyS"&&(e.auto=!1,pn("auto",!0)),q==="Space"&&e.gait.phase==="walk"&&e.land(),r.add(q)):J[q]&&fe(J[q])}}}),window.addEventListener("keyup",G=>r.delete(G.code)),window.addEventListener("blur",()=>{$(),z.suspend()}),document.addEventListener("visibilitychange",()=>{$(),document.hidden?l.suspend():l.resume()}),t.addEventListener("pointerdown",G=>{if(l.start(),x=performance.now(),e.film!==null){He("filmbar").classList.remove("hide");return}G.pointerType==="mouse"&&G.button===0&&!e.photo&&z.click(),G.pointerType!=="mouse"&&t.setPointerCapture(G.pointerId);let q=!e.photo&&!e.fp&&G.button===2;e.watch=q,q&&(F.clear(),e.recenter=!1),y={id:G.pointerId,x:G.clientX,y:G.clientY,side:q},G.pointerType==="touch"&&(h.set(G.pointerId,y),c=u(),h.size>1&&!e.photo&&!e.fp&&(e.watch=!0,e.recenter=!1))}),window.addEventListener("pointermove",G=>{if(e.film!==null&&(x=performance.now(),He("filmbar").classList.remove("hide")),z.locked()){if(!D())return;F.locked(G.movementX,G.movementY,G.timeStamp,innerWidth,innerHeight);return}if(h.size>=2&&h.has(G.pointerId)){let q=h.get(G.pointerId);e.watch&&F.move((G.clientX-q.x)*.00421,(q.y-G.clientY)*.00348,!0),q.x=G.clientX,q.y=G.clientY;let oe=u();oe>6&&c>6&&f(c/oe),c=oe;return}if(y&&y.id===G.pointerId){let q=G.pointerType==="touch"?.0056:.0038;y.side?F.move((G.clientX-y.x)*.00625,(y.y-G.clientY)*.00481,!0):F.move((G.clientX-y.x)*q,(y.y-G.clientY)*q*.82),y.x=G.clientX,y.y=G.clientY}if(w&&w.id===G.pointerId){let q=G.clientX-w.x,oe=G.clientY-w.y,Ue=Math.max(37,Math.hypot(q,oe));o.x=q/Ue,o.y=-oe/Ue,He("joy").firstElementChild.style.transform="translate("+o.x*37+"px,"+-o.y*37+"px)"}});for(let G of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(G,q=>{h.delete(q.pointerId)&&h.size<2&&(e.watch=!1,c=0),y?.id===q.pointerId&&(y=h.values().next().value||null,e.watch=!1),w?.id===q.pointerId&&(w=null,o.x=o.y=0,He("joy").firstElementChild.style.transform=""),q.target.dataset?.hold&&r.delete(q.target.dataset.hold)});He("joy").onpointerdown=G=>{He("joy").setPointerCapture(G.pointerId),w={id:G.pointerId,x:G.clientX,y:G.clientY},l.start()},document.querySelectorAll("[data-hold]").forEach(G=>G.onpointerdown=q=>{l.start(),G.setPointerCapture(q.pointerId),G.onlostpointercapture=()=>r.delete(G.dataset.hold),G.dataset.hold==="Space"&&e.gait.phase==="walk"&&e.land(),r.add(G.dataset.hold)}),t.onwheel=G=>{f(Math.exp(Ce(G.deltaY,-333,333)*92e-5))},t.oncontextmenu=G=>G.preventDefault(),t.ondblclick=G=>{G.button===0&&!s.autoLock&&D()&&!z.locked()&&z.toggle()};let ye=0,pe="",ve=0,te=0,me=10;for(let G=-72;G<144;G++){let q=G*20;pe+='<i style="left:'+q+"px;height:"+(G%3===0?9:4)+'px"></i>',G%9===0&&(pe+='<b style="left:'+q+'px">'+["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][(G/9+8)%8]+"</b>")}He("ticks").innerHTML=pe,He("ticks").style.width="4320px";function Le(G){let q=performance.now();if(l.update(e,G,!!d||_||!!e.photo),d||e.photo)return;if(e.burst<me&&e.burst<.08&&!_&&l.cue("dash"),me=e.burst,e.film!==null){let H=Math.floor(e.film);Pt("time","00:"+String(Math.min(59,H)).padStart(2,"0")+" / 01:00"),He("filmbar").firstElementChild.style.width=e.film/60*100+"%",He("filmbar").classList.toggle("hide",!_&&q-x>3100),e.film>=60&&(re(),V("\u81EA\u5728\u98DE\u884C"));return}E(),I.update();let oe=v(e.p,G,e.transit);ve=oe.site,Pt("loc",eh[oe.id][0]),oe.arrival&&O(oe.id);let Ue=Math.ceil(e.spirit);He("mana").textContent!==String(Ue)&&(Pt("mana",Ue),He("spirit").setAttribute("aria-valuenow",Ue));let Oe=He("spirit");Oe.style.setProperty("--power",e.spirit.toFixed(2)+"%"),Oe.classList.toggle("recover",!e.takeoff&&e.spirit<99.99&&e.rest>.43),Oe.classList.toggle("low",e.spirit<15||e.resting);let Ze=e.gait.phase==="walk";if(ci.forEach((H,lt)=>{let it=Ze&&Kc[lt],Te=it&&Math.hypot(e.p.x-it[0],e.p.z-it[1])<54,xe=br(e.p,lt)<(lt===5?470:215)&&Math.abs(e.p.y-(H[3]>0?H[3]:i.ground(H[1],H[2])-H[3]))<(lt===5?410:270);(Te||xe)&&(e.found.has(lt)||(e.found.add(lt),b(),l.cue("visit"),e.found.size===8?V("\u516B\u666F\u5DF2\u9F50 \xB7 \u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501",3600):oe.arrival||V("\u5C71\u6CB3\u7559\u5370 \xB7 "+H[0])),e.mark===lt&&(e.mark=-1))}),Pt("score",e.found.size+" / 8"),Ze&&Pt("styleName",e.gait.hurry&&e.speed>Ia.walk||e.gait.run>.44?"\u5C0F\u8DD1":"\u6B65\u884C"),Pt("velocity",Ze&&e.speed>.05?e.speed.toFixed(1):Math.round(e.speed)),Pt("elevation",Math.round(e.p.y)),He("meter").setAttribute("stroke-dasharray",15+85*Ce(e.speed/(Ze?Ia.run:137.9))+" 100"),ye=((Ze?e.look:e.heading)*180/Math.PI%360+360)%360,He("ticks").style.transform="translateX("+-4*ye+"px)",(e.speed>6||Ze&&e.speed>.22)&&(te=q),He("hud").classList.toggle("flying",e.speed>6||te>0&&q-te<1450),pn("guide",e.mark<0),e.mark>=0){let H=ci[e.mark],lt=Math.atan2(H[1]-e.p.x,e.p.z-H[2])-e.look,it=Math.atan2(Math.sin(lt),Math.cos(lt));He("guide").style.left=Ce(50+it*44,10,90)+"%",He("guide").lastElementChild.textContent=H[0]+" \xB7 "+Math.round(br(e.p,e.mark))+" m"+(H[3]>e.p.y+270?" \u2191":e.p.y>Math.max(0,H[3])+380?" \u2193":"")}}return addEventListener("resize",()=>n(s.quality)),ie(),n(s.quality),{keys:r,joy:o,ui:Le,pref:s,pan:F,get halt(){return _||!!d},get preview(){return d==="hours"},get photo(){return!!e.photo}}}var Mr=document.querySelector("#sky"),wr=document.querySelector("#load");async function W3(){let{scene:i,fx:e,camera:t,resize:n,render:s,prepare:r}=bp(Mr),o=await Sp(v=>wr.textContent="\u6B63\u5728\u94FA\u5C55\u5C71\u6CB3\u3000"+Math.round(60*v)+"%");wr.textContent="\u7ED8\u5236\u82B1\u8349\u4E0E\u4E91\u5C42\u300062%",await new Promise(requestAnimationFrame);let l=Fp(i,o),h=Ru(),c=Ru(!0);i.add(h.root,c.root);let f=Lm(i,o),u=km(i,o),a=em(i,o),d=jm(o,h,c,t),m=sf(e),_=sf(e,!0),p=nf(e),g=a0(o,d,Mr,n);d.step(0,new Set,{x:0,y:0}),await u.prepare(0,t,g.pref.quality,v=>{wr.textContent="\u94FA\u5C55\u8FDC\u5C71\u4E0E\u6797\u6D77\u3000"+Math.round(65+30*v)+"%"}),wr.textContent="\u6C47\u805A\u5929\u5149\u300096%",await r(),await new Promise(requestAnimationFrame);let x=performance.now(),S=!0,y=0,w=0;function b(v){let M=Math.min(.064,Math.max(0,(v-x)*.001));x=v;let T=g.pref.quality;if(!g.halt||g.preview||Mr.width!==y||Mr.height!==w){(g.halt||S)&&(M=0),g.pan.tick(M),d.step(M,g.keys,g.joy);let C=d.clock,R=Math.min(1,d.speed/96);if(f(C,d.p,d.boost,d.v,d),u.update(C,M,t,T),a.update(C,M,t),l.update(C,M,t,T),m(C,M,h.root,t,d.flight,R,d.boost,h.root.visible,d.gold,d),_(C,M,c.root,t,d.flight,R,d.boost,c.root.visible,!1,d),p(d.p,h.root.quaternion,h.root.visible?d.burst:2,d,t),s(l,C,d.p,d.photo?0:d.boost,d.photo?0:d.pulse,d),S)for(let P=0;P<(T?5:2);P++)s(l,C,d.p,0,0,d);y=Mr.width,w=Mr.height}g.ui(M),S&&(S=!1,wr.textContent="\u98CE\u8D77",document.getElementById("splash").style.opacity="0",setTimeout(()=>document.getElementById("splash").hidden=!0,770)),requestAnimationFrame(b)}requestAnimationFrame(b)}Mr.addEventListener("webglcontextlost",i=>{i.preventDefault(),wr.textContent="\u56FE\u5F62\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";let e=document.getElementById("splash");e.hidden=!1,e.style.opacity=1});W3().catch(i=>{console.error(i),wr.textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5"});})();
