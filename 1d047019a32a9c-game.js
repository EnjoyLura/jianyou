(()=>{var Qf=0,Hh=1,ed=2;var sa=1,td=2,to=3,Bi=0,On=1,gt=2,hr=0,Vs=1,Vi=2,Wh=3,qh=4,nd=5;var ur=100,id=101,sd=102,rd=103,od=104,ad=200,ld=201,cd=202,hd=203,Xh=204,Yh=205,ud=206,fd=207,dd=208,pd=209,md=210,gd=211,vd=212,xd=213,yd=214,fl=0,dl=1,pl=2,qr=3,ml=4,gl=5,vl=6,xl=7,ra=0,_d=1,bd=2,Gi=0,Zh=1,$h=2,jh=3,Jh=4,Kh=5,Qh=6,eu=7;var tu=300,fr=301,no=302,Hl=303,Wl=304,Ot=1e3,Fi=1001,fs=1002,cn=1003,Md=1004;var oa=1005;var ft=1006,ql=1007;var Wt=1008;var Rn=1009,nu=1010,iu=1011,io=1012,Xl=1013,Bn=1014,$n=1015,yn=1016,Yl=1017,Zl=1018,dr=1020,su=35902,ru=35899,ou=1021,au=1022,en=1023,ds=1026,gs=1027,_n=1028,$l=1029,Gs=1030,jl=1031;var Jl=1033,aa=33776,la=33777,ca=33778,ha=33779,Kl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,oc=37489,ua=37490,ac=37491,lc=37808,cc=37809,hc=37810,uc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,vc=37817,xc=37818,yc=37819,_c=37820,bc=37821,Mc=36492,wc=36494,Sc=36495,Tc=36283,Ac=36284,fa=36285,Ec=36286;var No=2300,yl=2301,hl=2302,Fh=2303,zh=2400,Uh=2401,kh=2402;var wd=3200;var da=0,Sd=1,vs="",si="srgb",Fo="srgb-linear",zo="linear",Tt="srgb";var ul=7680;var Td=519,Ad=512,Ed=513,Cd=514,pr=515,Rd=516,Pd=517,lu=518,cu=519,hu=35044,Hs=35048,xs=35040;var uu="300 es",fi=2e3,Xr=2001;function w0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function S0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=Uo("canvas");return i.style.display="block",i}var Mf={},Yr=null;function ko(...i){let e="THREE."+i.shift();Yr?Yr("log",e,...i):console.log(e,...i)}function Ld(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Ld(i);let e="THREE."+i.shift();if(Yr)Yr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Ld(i);let e="THREE."+i.shift();if(Yr)Yr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Io(...i){let e=i.join(" ");e in Mf||(Mf[e]=!0,et(...i))}function Dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nd={[fl]:fl,[pl]:vl,[ml]:ml,[qr]:gl,[dl]:dl,[vl]:pl,[xl]:xl,[gl]:qr},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,Lo=Math.PI/180,Zr=180/Math.PI;function Ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function fu(i,e){return(i%e+e)%e}function T0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function A0(i,e,t){return i!==e?(t-i)/(e-i):0}function Do(i,e,t){return(1-t)*i+t*e}function E0(i,e,t,n){return Do(i,e,1-Math.exp(-t*n))}function C0(i,e=1){return e-Math.abs(fu(i,e*2)-e)}function R0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function P0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function I0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function L0(i,e){return i+Math.random()*(e-i)}function D0(i){return i*(.5-Math.random())}function N0(i){i!==void 0&&(wf=i);let e=wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F0(i){return i*Lo}function z0(i){return i*Zr}function U0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function k0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function O0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),c=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),l=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*f,h*u,h*l,a*c);break;case"YZY":i.set(h*l,a*f,h*u,a*c);break;case"ZXZ":i.set(h*u,h*l,a*f,a*c);break;case"XZX":i.set(a*f,h*g,h*p,a*c);break;case"YXY":i.set(h*p,a*f,h*g,a*c);break;case"ZYZ":i.set(h*g,h*p,a*f,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pu(i,e){if(e.constructor===Float32Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function mu(i,e){if(e.constructor===Float32Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pn={DEG2RAD:Lo,RAD2DEG:Zr,generateUUID:Ws,clamp:pt,euclideanModulo:fu,mapLinear:T0,inverseLerp:A0,lerp:Do,damp:E0,pingpong:C0,smoothstep:R0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:D0,seededRandom:N0,degToRad:F0,radToDeg:z0,isPowerOfTwo:U0,ceilPowerOfTwo:k0,floorPowerOfTwo:du,setQuaternionFromProperEuler:O0,normalize:mu,denormalize:pu},Je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],l=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||h!==l||c!==p||f!==g){let d=h*l+c*p+f*g+u*_;d<0&&(l=-l,p=-p,g=-g,_=-_,d=-d);let m=1-a;if(d<.9995){let x=Math.acos(d),S=Math.sin(x);m=Math.sin(m*x)/S,a=Math.sin(a*x)/S,h=h*m+l*a,c=c*m+p*a,f=f*m+g*a,u=u*m+_*a}else{h=h*m+l*a,c=c*m+p*a,f=f*m+g*a,u=u*m+_*a;let x=1/Math.sqrt(h*h+c*c+f*f+u*u);h*=x,c*=x,f*=x,u*=x}}e[t]=h,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],f=n[s+3],u=r[o],l=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+f*u+h*p-c*l,e[t+1]=h*g+f*l+c*u-a*p,e[t+2]=c*g+f*p+a*l-h*u,e[t+3]=f*g-a*u-h*l-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),f=a(s/2),u=a(r/2),l=h(n/2),p=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=l*f*u+c*p*g,this._y=c*p*u-l*f*g,this._z=c*f*g+l*p*u,this._w=c*f*u-l*p*g;break;case"YXZ":this._x=l*f*u+c*p*g,this._y=c*p*u-l*f*g,this._z=c*f*g-l*p*u,this._w=c*f*u+l*p*g;break;case"ZXY":this._x=l*f*u-c*p*g,this._y=c*p*u+l*f*g,this._z=c*f*g+l*p*u,this._w=c*f*u-l*p*g;break;case"ZYX":this._x=l*f*u-c*p*g,this._y=c*p*u+l*f*g,this._z=c*f*g-l*p*u,this._w=c*f*u+l*p*g;break;case"YZX":this._x=l*f*u+c*p*g,this._y=c*p*u+l*f*g,this._z=c*f*g-l*p*u,this._w=c*f*u-l*p*g;break;case"XZY":this._x=l*f*u-c*p*g,this._y=c*p*u-l*f*g,this._z=c*f*g+l*p*u,this._w=c*f*u+l*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],c=t[2],f=t[6],u=t[10],l=n+a+u;if(l>0){let p=.5/Math.sqrt(l+1);this._w=.25/p,this._x=(f-h)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(f-h)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(h+f)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(h+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*h,this._y=s*f+o*h+r*a-n*c,this._z=r*f+o*c+n*h-s*a,this._w=o*f-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let h=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);h=Math.sin(h*c)/f,t=Math.sin(t*c)/f,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+h*c+o*u-a*f,this.y=n+h*f+a*c-r*u,this.z=s+h*u+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new B,Sf=new hn,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c)}set(e,t,n,s,r,o,a,h,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=h,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],f=n[4],u=n[7],l=n[2],p=n[5],g=n[8],_=s[0],d=s[3],m=s[6],x=s[1],S=s[4],y=s[7],M=s[2],b=s[5],v=s[8];return r[0]=o*_+a*x+h*M,r[3]=o*d+a*S+h*b,r[6]=o*m+a*y+h*v,r[1]=c*_+f*x+u*M,r[4]=c*d+f*S+u*b,r[7]=c*m+f*y+u*v,r[2]=l*_+p*x+g*M,r[5]=l*d+p*S+g*b,r[8]=l*m+p*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],f=e[8],u=f*o-a*c,l=a*h-f*r,p=c*r-o*h,g=t*u+n*l+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-f*n)*_,e[2]=(a*n-s*o)*_,e[3]=l*_,e[4]=(f*t-s*h)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*h-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-s*c,s*h,-s*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return Io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(e,t)),this}rotate(e){return Io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return Io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new rt,Tf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B0(){let i={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fo]:{primaries:e,whitePoint:n,transfer:zo,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),i}var yt=B0();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,_l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=Uo("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,$r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var G0=0,mh=new B,Yt=class i extends zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=ft,o=Wt,a=en,h=Rn,c=i.DEFAULT_ANISOTROPY,f=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Ws(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ot:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ot:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=tu;Yt.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],f=h[4],u=h[8],l=h[1],p=h[5],g=h[9],_=h[2],d=h[6],m=h[10];if(Math.abs(f-l)<.01&&Math.abs(u-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(f+l)<.1&&Math.abs(u+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(p+1)/2,M=(m+1)/2,b=(f+l)/4,v=(u+_)/4,w=(g+d)/4;return S>y&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=v/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=v/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-g)*(d-g)+(u-_)*(u-_)+(l-f)*(l-f));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(u-_)/x,this.z=(l-f)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oo=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,h,c,f,u,l,p,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c,f,u,l,p,g,_,d)}set(e,t,n,s,r,o,a,h,c,f,u,l,p,g,_,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=h,m[2]=c,m[6]=f,m[10]=u,m[14]=l,m[3]=p,m[7]=g,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let l=o*f,p=o*u,g=a*f,_=a*u;t[0]=h*f,t[4]=-h*u,t[8]=c,t[1]=p+g*c,t[5]=l-_*c,t[9]=-a*h,t[2]=_-l*c,t[6]=g+p*c,t[10]=o*h}else if(e.order==="YXZ"){let l=h*f,p=h*u,g=c*f,_=c*u;t[0]=l+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=_+l*a,t[10]=o*h}else if(e.order==="ZXY"){let l=h*f,p=h*u,g=c*f,_=c*u;t[0]=l-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=_-l*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let l=o*f,p=o*u,g=a*f,_=a*u;t[0]=h*f,t[4]=g*c-p,t[8]=l*c+_,t[1]=h*u,t[5]=_*c+l,t[9]=p*c-g,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let l=o*h,p=o*c,g=a*h,_=a*c;t[0]=h*f,t[4]=_-l*u,t[8]=g*u+p,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=p*u+g,t[10]=l-_*u}else if(e.order==="XZY"){let l=o*h,p=o*c,g=a*h,_=a*c;t[0]=h*f,t[4]=-u,t[8]=c*f,t[1]=l*u+_,t[5]=o*f,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*f,t[10]=_*u+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H0,e,W0)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ls.crossVectors(n,ni),Ls.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ls.crossVectors(n,ni)),Ls.normalize(),Va.crossVectors(ni,Ls),s[0]=Ls.x,s[4]=Va.x,s[8]=ni.x,s[1]=Ls.y,s[5]=Va.y,s[9]=ni.y,s[2]=Ls.z,s[6]=Va.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],f=n[1],u=n[5],l=n[9],p=n[13],g=n[2],_=n[6],d=n[10],m=n[14],x=n[3],S=n[7],y=n[11],M=n[15],b=s[0],v=s[4],w=s[8],T=s[12],C=s[1],P=s[5],R=s[9],A=s[13],E=s[2],I=s[6],L=s[10],F=s[14],U=s[3],z=s[7],O=s[11],q=s[15];return r[0]=o*b+a*C+h*E+c*U,r[4]=o*v+a*P+h*I+c*z,r[8]=o*w+a*R+h*L+c*O,r[12]=o*T+a*A+h*F+c*q,r[1]=f*b+u*C+l*E+p*U,r[5]=f*v+u*P+l*I+p*z,r[9]=f*w+u*R+l*L+p*O,r[13]=f*T+u*A+l*F+p*q,r[2]=g*b+_*C+d*E+m*U,r[6]=g*v+_*P+d*I+m*z,r[10]=g*w+_*R+d*L+m*O,r[14]=g*T+_*A+d*F+m*q,r[3]=x*b+S*C+y*E+M*U,r[7]=x*v+S*P+y*I+M*z,r[11]=x*w+S*R+y*L+M*O,r[15]=x*T+S*A+y*F+M*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],c=e[13],f=e[2],u=e[6],l=e[10],p=e[14],g=e[3],_=e[7],d=e[11],m=e[15],x=h*p-c*l,S=a*p-c*u,y=a*l-h*u,M=o*p-c*f,b=o*l-h*f,v=o*u-a*f;return t*(_*x-d*S+m*y)-n*(g*x-d*M+m*b)+s*(g*S-_*M+m*v)-r*(g*y-_*b+d*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],h=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*h)+s*(r*c-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],f=e[8],u=e[9],l=e[10],p=e[11],g=e[12],_=e[13],d=e[14],m=e[15],x=t*a-n*o,S=t*h-s*o,y=t*c-r*o,M=n*h-s*a,b=n*c-r*a,v=s*c-r*h,w=f*_-u*g,T=f*d-l*g,C=f*m-p*g,P=u*d-l*_,R=u*m-p*_,A=l*m-p*d,E=x*A-S*R+y*P+M*C-b*T+v*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=(a*A-h*R+c*P)*I,e[1]=(s*R-n*A-r*P)*I,e[2]=(_*v-d*b+m*M)*I,e[3]=(l*b-u*v-p*M)*I,e[4]=(h*C-o*A-c*T)*I,e[5]=(t*A-s*C+r*T)*I,e[6]=(d*y-g*v-m*S)*I,e[7]=(f*v-l*y+p*S)*I,e[8]=(o*R-a*C+c*w)*I,e[9]=(n*C-t*R-r*w)*I,e[10]=(g*b-_*y+m*x)*I,e[11]=(u*y-f*b-p*x)*I,e[12]=(a*T-o*P-h*w)*I,e[13]=(t*P-n*T+s*w)*I,e[14]=(_*S-g*M-d*x)*I,e[15]=(f*M-u*S+l*x)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,f*a+n,f*h-s*o,0,c*h-s*a,f*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,c=r+r,f=o+o,u=a+a,l=r*c,p=r*f,g=r*u,_=o*f,d=o*u,m=a*u,x=h*c,S=h*f,y=h*u,M=n.x,b=n.y,v=n.z;return s[0]=(1-(_+m))*M,s[1]=(p+y)*M,s[2]=(g-S)*M,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(l+m))*b,s[6]=(d+x)*b,s[7]=0,s[8]=(g+S)*v,s[9]=(d-x)*v,s[10]=(1-(l+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),h=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,f=1/a,u=1/h;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=f,Mi.elements[5]*=f,Mi.elements[6]*=f,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,t.setFromRotationMatrix(Mi),n.x=o,n.y=a,n.z=h,this}makePerspective(e,t,n,s,r,o,a=fi,h=!1){let c=this.elements,f=2*r/(t-e),u=2*r/(n-s),l=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(h)g=r/(o-r),_=o*r/(o-r);else if(a===fi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,h=!1){let c=this.elements,f=2/(t-e),u=2/(n-s),l=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(h)g=1/(o-r),_=o/(o-r);else if(a===fi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Xr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=l,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new B,Mi=new ot,H0=new B(0,0,0),W0=new B(1,1,1),Ls=new B,Va=new B,ni=new B,Ef=new ot,Cf=new hn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],f=s[9],u=s[2],l=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q0=0,Rf=new B,Lr=new hn,rs=new ot,Ga=new B,To=new B,X0=new B,Y0=new hn,Pf=new B(1,0,0),If=new B(0,1,0),Lf=new B(0,0,1),Df={type:"added"},Z0={type:"removed"},Dr={type:"childadded",child:null},gh={type:"childremoved",child:null},Kt=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new pi,n=new hn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new rt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Lf,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(To,Ga,this.up):rs.lookAt(Ga,To,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(rs),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Z0),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,f=h.length;c<f;c++){let u=h[c];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),l=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let h=[];for(let c in a){let f=a[c];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new B(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let d=t.getJointPose(_,n),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],l=f.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&l>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&l<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=fu(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vh(o,r,e+1/3),this.g=vh(o,r,e),this.b=vh(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=si){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let n=Fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return yt.workingToColorSpace(Cn.copy(this),e),Math.round(pt(Cn.r*255,0,255))*65536+Math.round(pt(Cn.g*255,0,255))*256+Math.round(pt(Cn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,f=(a+o)/2;if(a===o)h=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=f,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=si){yt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(Ha);let n=Do(Ds.h,Ha.h,t),s=Do(Ds.s,Ha.s,t),r=Do(Ds.l,Ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ze;Ze.NAMES=Fd;var Vo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kr=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new B,os=new B,xh=new B,as=new B,Nr=new B,Fr=new B,Nf=new B,yh=new B,_h=new B,bh=new B,Mh=new Ke,wh=new Ke,Sh=new Ke,Us=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),os.subVectors(n,t),xh.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(os),h=wi.dot(xh),c=os.dot(os),f=os.dot(xh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let l=1/u,p=(c*h-a*f)*l,g=(o*f-a*h)*l;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,as)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,as.x),h.addScaledVector(o,as.y),h.addScaledVector(a,as.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mh.setScalar(0),wh.setScalar(0),Sh.setScalar(0),Mh.fromBufferAttribute(e,t),wh.fromBufferAttribute(e,n),Sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mh,r.x),o.addScaledVector(wh,r.y),o.addScaledVector(Sh,r.z),o}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),os.subVectors(e,t),wi.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),wi.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,n),Fr.subVectors(r,n),yh.subVectors(e,n);let h=Nr.dot(yh),c=Fr.dot(yh);if(h<=0&&c<=0)return t.copy(n);_h.subVectors(e,s);let f=Nr.dot(_h),u=Fr.dot(_h);if(f>=0&&u<=f)return t.copy(s);let l=h*u-f*c;if(l<=0&&h>=0&&f<=0&&h-f>0)return o=h/(h-f),t.copy(n).addScaledVector(Nr,o);bh.subVectors(e,r);let p=Nr.dot(bh),g=Fr.dot(bh);if(g>=0&&p<=g)return t.copy(r);let _=p*c-h*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Fr,a);let d=f*g-p*u;if(d<=0&&u-f>=0&&p-g>=0)return Nf.subVectors(r,s),a=(u-f)/(u-f+(p-g)),t.copy(s).addScaledVector(Nf,a);let m=1/(d+_+l);return o=_*m,a=l*m,t.copy(n).addScaledVector(Nr,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},un=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ao),qa.subVectors(this.max,Ao),zr.subVectors(e.a,Ao),Ur.subVectors(e.b,Ao),kr.subVectors(e.c,Ao),Ns.subVectors(Ur,zr),Fs.subVectors(kr,Ur),or.subVectors(zr,kr);let t=[0,-Ns.z,Ns.y,0,-Fs.z,Fs.y,0,-or.z,or.y,Ns.z,0,-Ns.x,Fs.z,0,-Fs.x,or.z,0,-or.x,-Ns.y,Ns.x,0,-Fs.y,Fs.x,0,-or.y,or.x,0];return!Th(t,zr,Ur,kr,qa)||(t=[1,0,0,0,1,0,0,0,1],!Th(t,zr,Ur,kr,qa))?!1:(Xa.crossVectors(Ns,Fs),t=[Xa.x,Xa.y,Xa.z],Th(t,zr,Ur,kr,qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new B,new B,new B,new B,new B,new B,new B,new B],Si=new B,Wa=new un,zr=new B,Ur=new B,kr=new B,Ns=new B,Fs=new B,or=new B,Ao=new B,qa=new B,Xa=new B,ar=new B;function Th(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ar.fromArray(i,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),h=e.dot(ar),c=t.dot(ar),f=n.dot(ar);if(Math.max(-Math.max(h,c,f),Math.min(h,c,f))>a)return!1}return!0}var hs=j0();function j0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let h=0;h<256;++h){let c=h-127;c<-27?(n[h]=0,n[h|256]=32768,s[h]=24,s[h|256]=24):c<-14?(n[h]=1024>>-c-14,n[h|256]=1024>>-c-14|32768,s[h]=-c-1,s[h|256]=-c-1):c<=15?(n[h]=c+15<<10,n[h|256]=c+15<<10|32768,s[h]=13,s[h|256]=13):c<128?(n[h]=31744,n[h|256]=64512,s[h]=24,s[h|256]=24):(n[h]=31744,n[h|256]=64512,s[h]=13,s[h|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let h=1;h<1024;++h){let c=h<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,r[h]=c|f}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(a[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function J0(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),hs.floatView[0]=i;let e=hs.uint32View[0],t=e>>23&511;return hs.baseTable[t]+((e&8388607)>>hs.shiftTable[t])}function K0(i){let e=i>>10;return hs.uint32View[0]=hs.mantissaTable[hs.offsetTable[e]+(i&1023)]+hs.exponentTable[e],hs.floatView[0]}var Go=class{static toHalfFloat(e){return J0(e)}static fromHalfFloat(e){return K0(e)}},Xt=new B,Ya=new Je,Q0=0,Jt=class extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mu(e,this.array)}};var Ho=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},e1=new un,Eo=new B,Ah=new B,ri=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(Ah)),this.expandByPoint(Eo.copy(e.center).sub(Ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},t1=0,ui=new ot,Eh=new Kt,Or=new B,ii=new un,Co=new un,ln=new B,bt=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?Wo:Ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(ii.min,Co.min),ii.expandByPoint(ln),ln.addVectors(ii.max,Co.max),ii.expandByPoint(ln)):(ii.expandByPoint(Co.min),ii.expandByPoint(Co.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)ln.fromBufferAttribute(a,c),h&&(Or.fromBufferAttribute(e,c),ln.add(Or)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new B,h[T]=new B;let f=new B,u=new B,l=new B,p=new Je,g=new Je,_=new Je,d=new B,m=new B;function x(T,C,P){c[T]=c[C]=c[P]=1,f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),l.fromBufferAttribute(n,P),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,P),u.sub(f),l.sub(f),g.sub(p),_.sub(p);let R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(d.copy(u).multiplyScalar(_.y).addScaledVector(l,-g.y).multiplyScalar(R),m.copy(l).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(R),a[T].add(d),a[C].add(d),a[P].add(d),h[T].add(m),h[C].add(m),h[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,C=S.length;T<C;++T){let P=S[T],R=P.start,A=P.count;for(let E=R,I=R+A;E<I;E+=3)x(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let y=new B,M=new B,b=new B,v=new B;function w(T){b.fromBufferAttribute(s,T),v.copy(b);let C=a[T];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),M.crossVectors(v,C);let R=M.dot(h[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,C=n.count;T<C;++T)c[T]&&w(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,p=n.count;l<p;l++)n.setXYZ(l,0,0,0);let s=new B,r=new B,o=new B,a=new B,h=new B,c=new B,f=new B,u=new B;if(e)for(let l=0,p=e.count;l<p;l+=3){let g=e.getX(l+0),_=e.getX(l+1),d=e.getX(l+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,d),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),a.add(f),h.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let l=0,p=t.count;l<p;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),o.fromBufferAttribute(t,l+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(l+0,f.x,f.y,f.z),n.setXYZ(l+1,f.x,f.y,f.z),n.setXYZ(l+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,h){let c=a.array,f=a.itemSize,u=a.normalized,l=new c.constructor(h.length*f),p=0,g=0;for(let _=0,d=h.length;_<d;_++){a.isInterleavedBufferAttribute?p=h[_]*a.data.stride+a.offset:p=h[_]*f;for(let m=0;m<f;m++)l[g++]=c[p++]}return new Jt(l,f,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=e(h,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let f=0,u=c.length;f<u;f++){let l=c[f],p=e(l,n);h.push(p)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],f=[];for(let u=0,l=c.length;u<l;u++){let p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(s[h]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],u=r[c];for(let l=0,p=u.length;l<p;l++)f.push(u[l].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=Ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ff(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new B,Zt=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mu(e,this.data.array)}},Ch=new B,n1=new B,i1=new rt,Ti=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ch.subVectors(n,t).cross(n1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||i1.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},s1=0,Ui=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Vs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=Yh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new B,Rh=new B,Za=new B,$a=new B,qo=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rh.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),$a.copy(this.origin).sub(Rh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Za),a=$a.dot(this.direction),h=-$a.dot(Za),c=$a.lengthSq(),f=Math.abs(1-o*o),u,l,p,g;if(f>0)if(u=o*h-a,l=o*a-h,g=r*f,u>=0)if(l>=-g)if(l<=g){let _=1/f;u*=_,l*=_,p=u*(u+o*l+2*a)+l*(o*u+l+2*h)+c}else l=r,u=Math.max(0,-(o*l+a)),p=-u*u+l*(l+2*h)+c;else l=-r,u=Math.max(0,-(o*l+a)),p=-u*u+l*(l+2*h)+c;else l<=-g?(u=Math.max(0,-(-o*r+a)),l=u>0?-r:Math.min(Math.max(-r,-h),r),p=-u*u+l*(l+2*h)+c):l<=g?(u=0,l=Math.min(Math.max(-r,-h),r),p=l*(l+2*h)+c):(u=Math.max(0,-(o*r+a)),l=u>0?r:Math.min(Math.max(-r,-h),r),p=-u*u+l*(l+2*h)+c);else l=o>0?-r:r,u=Math.max(0,-(o*l+a)),p=-u*u+l*(l+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rh).addScaledVector(Za,l),p}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,l=this.origin;return c>=0?(n=(e.min.x-l.x)*c,s=(e.max.x-l.x)*c):(n=(e.max.x-l.x)*c,s=(e.min.x-l.x)*c),f>=0?(r=(e.min.y-l.y)*f,o=(e.max.y-l.y)*f):(r=(e.max.y-l.y)*f,o=(e.min.y-l.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-l.z)*u,h=(e.max.z-l.z)*u):(a=(e.max.z-l.z)*u,h=(e.min.z-l.z)*u),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,h=a.x,c=a.y,f=a.z,u=e.x-o.x,l=e.y-o.y,p=e.z-o.z,g=t.x-o.x,_=t.y-o.y,d=t.z-o.z,m=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(h),M=Math.abs(c),b=Math.abs(f),v,w,T,C,P,R,A,E,I,L,F,U;if(y>=M&&y>=b?(T=h,R=u,I=g,U=m,h>=0?(v=c,w=f,C=l,P=p,A=_,E=d,L=x,F=S):(v=f,w=c,C=p,P=l,A=d,E=_,L=S,F=x)):M>=b?(T=c,R=l,I=_,U=x,c>=0?(v=f,w=h,C=p,P=u,A=d,E=g,L=S,F=m):(v=h,w=f,C=u,P=p,A=g,E=d,L=m,F=S)):(T=f,R=p,I=d,U=S,f>=0?(v=h,w=c,C=u,P=l,A=g,E=_,L=m,F=x):(v=c,w=h,C=l,P=u,A=_,E=g,L=x,F=m)),T===0)return null;let z=v/T,O=w/T,q=1/T,$=C-z*R,ne=P-O*R,H=A-z*I,ie=E-O*I,he=L-z*U,le=F-O*U,oe=he*ie-le*H,_e=$*le-ne*he,Q=H*ne-ie*$;if(s){if(oe<0||_e<0||Q<0)return null}else if((oe<0||_e<0||Q<0)&&(oe>0||_e>0||Q>0))return null;let j=oe+_e+Q;if(j===0)return null;let me=q*(oe*R+_e*I+Q*U);return(j>0?me<0:me>0)?null:this.at(me/j,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wl=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zf=new ot,lr=new qo,ja=new ri,Uf=new B,Ja=new B,Ka=new B,Qa=new B,Ph=new B,el=new B,kf=new B,tl=new B,tt=class extends Kt{constructor(e=new bt,t=new wl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){el.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let f=a[h],u=r[h];f!==0&&(Ph.fromBufferAttribute(u,e),o?el.addScaledVector(Ph,f):el.addScaledVector(Ph.sub(t),f))}t.add(el)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(ja.containsPoint(lr.origin)===!1&&(lr.intersectSphere(ja,Uf)===null||lr.origin.distanceToSquared(Uf)>(e.far-e.near)**2))&&(zf.copy(r).invert(),lr.copy(e.ray).applyMatrix4(zf),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,l=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=l.length;g<_;g++){let d=l[g],m=o[d.materialIndex],x=Math.max(d.start,p.start),S=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let y=x,M=S;y<M;y+=3){let b=a.getX(y),v=a.getX(y+1),w=a.getX(y+2);s=nl(this,m,e,n,c,f,u,b,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){let x=a.getX(d),S=a.getX(d+1),y=a.getX(d+2);s=nl(this,o,e,n,c,f,u,x,S,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,_=l.length;g<_;g++){let d=l[g],m=o[d.materialIndex],x=Math.max(d.start,p.start),S=Math.min(h.count,Math.min(d.start+d.count,p.start+p.count));for(let y=x,M=S;y<M;y+=3){let b=y,v=y+1,w=y+2;s=nl(this,m,e,n,c,f,u,b,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(h.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){let x=d,S=d+1,y=d+2;s=nl(this,o,e,n,c,f,u,x,S,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function r1(i,e,t,n,s,r,o,a){let h;if(e.side===On?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Bi,a),h===null)return null;tl.copy(a),tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:i}}function nl(i,e,t,n,s,r,o,a,h,c){i.getVertexPosition(a,Ja),i.getVertexPosition(h,Ka),i.getVertexPosition(c,Qa);let f=r1(i,e,t,n,Ja,Ka,Qa,kf);if(f){let u=new B;Us.getBarycoord(kf,Ja,Ka,Qa,u),s&&(f.uv=Us.getInterpolatedAttribute(s,a,h,c,u,new Je)),r&&(f.uv1=Us.getInterpolatedAttribute(r,a,h,c,u,new Je)),o&&(f.normal=Us.getInterpolatedAttribute(o,a,h,c,u,new B),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let l={a,b:h,c,normal:new B,materialIndex:0};Us.getNormal(Ja,Ka,Qa,l.normal),f.face=l,f.barycoord=u}return f}var Ft=class extends Yt{constructor(e=null,t=1,n=1,s,r,o,a,h,c=cn,f=cn,u,l){super(null,o,a,h,c,f,s,r,u,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new ot,Of=new ot,il=[],Bf=new un,o1=new ot,Ro=new tt,Po=new ri,ki=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Bf.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(Bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Po.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Of.multiplyMatrices(n,Br),Ro.matrixWorld=Of,Ro.raycast(e,il);for(let o=0,a=il.length;o<a;o++){let h=il[o];h.instanceId=r,h.object=this,t.push(h)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ft(new Float32Array(s*this.count),s,this.count,_n,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=a,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new ri,a1=new Je(.5,.5),sl=new B,Oi=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],c=r[3],f=r[4],u=r[5],l=r[6],p=r[7],g=r[8],_=r[9],d=r[10],m=r[11],x=r[12],S=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,p-f,m-g,M-x).normalize(),s[1].setComponents(c+o,p+f,m+g,M+x).normalize(),s[2].setComponents(c+a,p+u,m+_,M+S).normalize(),s[3].setComponents(c-a,p-u,m-_,M-S).normalize(),n)s[4].setComponents(h,l,d,y).normalize(),s[5].setComponents(c-h,p-l,m-d,M-y).normalize();else if(s[4].setComponents(c-h,p-l,m-d,M-y).normalize(),t===fi)s[5].setComponents(c+h,p+l,m+d,M+y).normalize();else if(t===Xr)s[5].setComponents(h,l,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=a1.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sl.x=s.normal.x>0?e.max.x:e.min.x,sl.y=s.normal.y>0?e.max.y:e.min.y,sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vf=new ot,Sl=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Vf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Tl=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gf=new ot,Oh=new qo,rl=new ri,ol=new B,Xo=class extends Kt{constructor(e=new bt,t=new Tl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;Gf.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(Gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,u=n.attributes.position;if(c!==null){let l=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=l,_=p;g<_;g++){let d=c.getX(g);ol.fromBufferAttribute(u,d),Hf(ol,d,h,s,e,t,this)}}else{let l=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=l,_=p;g<_;g++)ol.fromBufferAttribute(u,g),Hf(ol,g,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hf(i,e,t,n,s,r,o){let a=Oh.distanceSqToPoint(i);if(a<t){let h=new B;Oh.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends Yt{constructor(e=[],t=fr,n,s,r,o,a,h,c,f){super(e,t,n,s,r,o,a,h,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var xn=class extends Yt{constructor(e,t,n=Bn,s,r,o,a=cn,h=cn,c,f=ds,u=1){if(f!==ds&&f!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:u};super(l,s,r,o,a,h,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zo=class extends xn{constructor(e,t=Bn,n=fr,s,r,o=cn,a=cn,h,c=ds){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,h,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$o=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qr=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],f=[],u=[],l=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(u,2));function g(_,d,m,x,S,y,M,b,v,w,T){let C=y/v,P=M/w,R=y/2,A=M/2,E=b/2,I=v+1,L=w+1,F=0,U=0,z=new B;for(let O=0;O<L;O++){let q=O*P-A;for(let $=0;$<I;$++){let ne=$*C-R;z[_]=ne*x,z[d]=q*S,z[m]=E,c.push(z.x,z.y,z.z),z[_]=0,z[d]=0,z[m]=b>0?1:-1,f.push(z.x,z.y,z.z),u.push($/v),u.push(1-O/w),F+=1}}for(let O=0;O<w;O++)for(let q=0;q<v;q++){let $=l+q+I*O,ne=l+q+I*(O+1),H=l+(q+1)+I*(O+1),ie=l+(q+1)+I*O;h.push($,ne,ie),h.push(ne,H,ie),U+=6}a.addGroup(p,U,T),p+=U,l+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Al=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new B,y=new B,M=new B;for(let b=0;b<t.length;b+=3)p(t[b+0],S),p(t[b+1],y),p(t[b+2],M),h(S,y,M,x)}function h(x,S,y,M){let b=M+1,v=[];for(let w=0;w<=b;w++){v[w]=[];let T=x.clone().lerp(y,w/b),C=S.clone().lerp(y,w/b),P=b-w;for(let R=0;R<=P;R++)R===0&&w===b?v[w][R]=T:v[w][R]=T.clone().lerp(C,R/P)}for(let w=0;w<b;w++)for(let T=0;T<2*(b-w)-1;T++){let C=Math.floor(T/2);T%2===0?(l(v[w][C+1]),l(v[w+1][C]),l(v[w][C])):(l(v[w][C+1]),l(v[w+1][C+1]),l(v[w+1][C]))}}function c(x){let S=new B;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function f(){let x=new B;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=d(x)/2/Math.PI+.5,M=m(x)/Math.PI+.5;o.push(y,1-M)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let S=o[x+0],y=o[x+2],M=o[x+4],b=Math.max(S,y,M),v=Math.min(S,y,M);b>.9&&v<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function l(x){r.push(x.x,x.y,x.z)}function p(x,S){let y=x*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let x=new B,S=new B,y=new B,M=new B,b=new Je,v=new Je,w=new Je;for(let T=0,C=0;T<r.length;T+=9,C+=6){x.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),M.copy(x).add(S).add(y).divideScalar(3);let P=d(M);_(b,C+0,x,P),_(v,C+2,S,P),_(w,C+4,y,P)}}function _(x,S,y,M){M<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=M/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var El=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let f=n[s],l=n[s+1]-f,p=(o-f)/l;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Je:new B);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,h=new ot;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),l=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),l<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(pt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function gu(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,f,u){let l=(o-r)/c-(a-r)/(c+f)+(a-o)/f,p=(a-o)/f-(h-o)/(f+u)+(h-a)/u;l*=f,p*=f,s(o,a,l,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Wf=new B,qf=new B,Ih=new gu,Lh=new gu,Dh=new gu,ps=class extends El{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(qf.subVectors(s[0],s[1]).add(s[0]),c=qf);let u=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Wf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(l),p),d=Math.pow(l.distanceToSquared(f),p);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),Ih.initNonuniformCatmullRom(c.x,u.x,l.x,f.x,g,_,d),Lh.initNonuniformCatmullRom(c.y,u.y,l.y,f.y,g,_,d),Dh.initNonuniformCatmullRom(c.z,u.z,l.z,f.z,g,_,d)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,u.x,l.x,f.x,this.tension),Lh.initCatmullRom(c.y,u.y,l.y,f.y,this.tension),Dh.initCatmullRom(c.z,u.z,l.z,f.z,this.tension));return n.set(Ih.calc(h),Lh.calc(h),Dh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var jo=class i extends Al{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ct=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),c=a+1,f=h+1,u=e/a,l=t/h,p=[],g=[],_=[],d=[];for(let m=0;m<f;m++){let x=m*l-o;for(let S=0;S<c;S++){let y=S*u-r;g.push(y,-x,0),_.push(0,0,1),d.push(S/a),d.push(1-m/h)}}for(let m=0;m<h;m++)for(let x=0;x<a;x++){let S=x+c*m,y=x+c*(m+1),M=x+1+c*(m+1),b=x+1+c*m;p.push(S,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Xf(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function Xf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function l1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var zd={clone:mr,merge:In},c1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c1,this.fragmentShader=h1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=l1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cl=class extends nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jo=class extends Ui{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ko=class extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rl=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,a=2*t-n;break;case kh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Uh:o=e,h=2*n-t;break;case kh:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,f=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,d=_*g,m=-l*d+2*l*_-l*g,x=(1+l)*d+(-1.5-2*l)*_+(-.5+l)*g+1,S=(-1-p)*d+(1.5+p)*_+.5*g,y=p*d-p*_;for(let M=0;M!==a;++M)r[M]=m*o[f+M]+x*o[c+M]+S*o[h+M]+y*o[u+M];return r}},Ll=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,f=(n-t)/(s-t),u=1-f;for(let l=0;l!==a;++l)r[l]=o[c+l]*u+o[h+l]*f;return r}},Dl=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends ks{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(n-t)/(s-t),_=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*_+o[h+d]*g;return r}let l=a*2,p=e-1;for(let g=0;g!==a;++g){let _=o[c+g],d=o[h+g],m=p*l+g*2,x=u[m],S=u[m+1],y=e*l+g*2,M=f[y],b=f[y+1],v=f1(n,t,x,M,s);r[g]=Ud(v,_,S,b,d)}return r}};function Ud(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function u1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function f1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ud(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let h=u1(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vr(t,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vr(e.times,Array),values:Vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),al(e.settings)&&(n.settings={inTangents:Vr(e.settings.inTangents,Array),outTangents:Vr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case yl:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case Fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;al(this.settings)&&(Yf(this.settings.inTangents,e),Yf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;al(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){st("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){st("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&S0(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)h=!0;else{let u=a*n,l=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[l+g]||_!==t[p+g]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let u=a*n,l=o*n;for(let p=0;p!==n;++p)t[l+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=yl;var Os=class extends oi{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=No;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Fl.prototype.ValueTypeName="color";var zl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};zl.prototype.ValueTypeName="number";var Ul=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,h);return r}},Qo=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends oi{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=No;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="vector";var Ol=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,l=c.length;u<l;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new Ol,Bl=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ta=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nh=new ot,$f=new B,jf=new B,Vl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xr||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ll=new B,cl=new hn,Ni=new B,na=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ll,cl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ll,cl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new B,Jf=new Je,Kf=new Je,vn=class extends na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,Jf,Kf),t.subVectors(Kf,Jf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ms=class extends na{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,h=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bh=class extends Vl{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qt=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Gr=-90,Hr=1,eo=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Gr,Hr,e,t);s.layers=this.layers,this.add(s);let r=new vn(Gr,Hr,e,t);r.layers=this.layers,this.add(r);let o=new vn(Gr,Hr,e,t);o.layers=this.layers,this.add(o);let a=new vn(Gr,Hr,e,t);a.layers=this.layers,this.add(a);let h=new vn(Gr,Hr,e,t);h.layers=this.layers,this.add(h);let c=new vn(Gr,Hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,f]=this.children,u=e.getRenderTarget(),l=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,l,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Gl=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",d1=new RegExp("["+xu+"]","g"),yu="[^"+xu+"]",p1="[^"+xu.replace("\\.","")+"]",m1=/((?:WC+[\/:])*)/.source.replace("WC",yu),g1=/(WCOD+)?/.source.replace("WCOD",p1),v1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),x1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),y1=new RegExp("^"+m1+g1+v1+x1+"$"),_1=["material","materials","bones","map"],Vh=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d1,"")}static parseTrackName(e){let t=y1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Vh;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var kn=class extends Ml{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Gh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function _u(i,e,t,n){let s=b1(n);switch(t){case ou:return i*e;case _n:return i*e/s.components*s.byteLength;case $l:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case jl:return i*e*2/s.components*s.byteLength;case au:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case Jl:return i*e*4/s.components*s.byteLength;case aa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case ua:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case wc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fa:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b1(i){switch(i){case Rn:case nu:return{byteLength:1,components:1};case io:case iu:case yn:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case Bn:case Xl:case $n:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function op(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w1(i){let e=new WeakMap;function t(a,h){let c=a.array,f=a.usage,u=c.byteLength,l=i.createBuffer();i.bindBuffer(h,l),i.bufferData(h,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:l,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,c){let f=h.array,u=h.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,f);else{u.sort((p,g)=>p.start-g.start);let l=0;for(let p=1;p<u.length;p++){let g=u[l],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++l,u[l]=_)}u.length=l+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T1=`#ifdef USE_ALPHAHASH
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
#endif`,A1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P1=`#ifdef USE_AOMAP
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
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U1=`#ifdef USE_IRIDESCENCE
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
#endif`,k1=`#ifdef USE_BUMPMAP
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y1=`#define PI 3.141592653589793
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
} // validated`,Z1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,bg=`uniform sampler2D dfgLUT;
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
}`,Mg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lv=`float getShadowMask() {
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
}`,cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform float backgroundBlurriness;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,kv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,Vv=`#define MATCAP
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
}`,Gv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,qv=`#define PHONG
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
}`,Xv=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,$v=`#define TOON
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
}`,jv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:S1,alphahash_pars_fragment:T1,alphamap_fragment:A1,alphamap_pars_fragment:E1,alphatest_fragment:C1,alphatest_pars_fragment:R1,aomap_fragment:P1,aomap_pars_fragment:I1,batching_pars_vertex:L1,batching_vertex:D1,begin_vertex:N1,beginnormal_vertex:F1,bsdfs:z1,iridescence_fragment:U1,bumpmap_pars_fragment:k1,clipping_planes_fragment:O1,clipping_planes_pars_fragment:B1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:G1,color_fragment:H1,color_pars_fragment:W1,color_pars_vertex:q1,color_vertex:X1,common:Y1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:$1,displacementmap_vertex:j1,emissivemap_fragment:J1,emissivemap_pars_fragment:K1,colorspace_fragment:Q1,colorspace_pars_fragment:eg,envmap_fragment:tg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:vg,lights_phong_fragment:xg,lights_phong_pars_fragment:yg,lights_physical_fragment:_g,lights_physical_pars_fragment:bg,lights_fragment_begin:Mg,lights_fragment_maps:wg,lights_fragment_end:Sg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Pg,map_pars_fragment:Ig,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Fg,morphinstance_vertex:zg,morphcolor_vertex:Ug,morphnormal_vertex:kg,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:Vg,normal_fragment_maps:Gg,normal_pars_fragment:Hg,normal_pars_vertex:Wg,normal_vertex:qg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:jg,opaque_fragment:Jg,packing:Kg,premultiplied_alpha_fragment:Qg,project_vertex:ev,dithering_fragment:tv,dithering_pars_fragment:nv,roughnessmap_fragment:iv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:ov,shadowmap_vertex:av,shadowmask_pars_fragment:lv,skinbase_vertex:cv,skinning_pars_vertex:hv,skinning_vertex:uv,skinnormal_vertex:fv,specularmap_fragment:dv,specularmap_pars_fragment:pv,tonemapping_fragment:mv,tonemapping_pars_fragment:gv,transmission_fragment:vv,transmission_pars_fragment:xv,uv_pars_fragment:yv,uv_pars_vertex:_v,uv_vertex:bv,worldpos_vertex:Mv,background_vert:wv,background_frag:Sv,backgroundCube_vert:Tv,backgroundCube_frag:Av,cube_vert:Ev,cube_frag:Cv,depth_vert:Rv,depth_frag:Pv,distance_vert:Iv,distance_frag:Lv,equirect_vert:Dv,equirect_frag:Nv,linedashed_vert:Fv,linedashed_frag:zv,meshbasic_vert:Uv,meshbasic_frag:kv,meshlambert_vert:Ov,meshlambert_frag:Bv,meshmatcap_vert:Vv,meshmatcap_frag:Gv,meshnormal_vert:Hv,meshnormal_frag:Wv,meshphong_vert:qv,meshphong_frag:Xv,meshphysical_vert:Yv,meshphysical_frag:Zv,meshtoon_vert:$v,meshtoon_frag:jv,points_vert:Jv,points_frag:Kv,shadow_vert:Qv,shadow_frag:ex,sprite_vert:tx,sprite_frag:nx},ze={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Wi={basic:{uniforms:In([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:In([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:In([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:In([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:In([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ze(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:In([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:In([ze.points,ze.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:In([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:In([ze.common,ze.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:In([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:In([ze.sprite,ze.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:In([ze.common,ze.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:In([ze.lights,ze.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Wi.physical={uniforms:In([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Rc={r:0,b:0,g:0},ix=new ot,ap=new rt;ap.set(-1,0,0,0,1,0,0,0,1);function sx(i,e,t,n,s,r){let o=new Ze(0),a=s===!0?0:1,h,c,f=null,u=0,l=null;function p(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=e.get(S,y)}return S}function g(x){let S=!1,y=p(x);y===null?d(o,a):y&&y.isColor&&(d(y,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,S){let y=p(S);y&&y.isCubeTexture?(c===void 0&&(c=new tt(new Qr(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:mr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ap),c.material.toneMapped=yt.getTransfer(y.colorSpace)!==Tt,(f!==y||u!==y.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,l=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new tt(new Ct(2,2),new nt({name:"BackgroundMaterial",uniforms:mr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=yt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,l=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function d(x,S){x.getRGB(Rc,vu(i)),t.buffers.color.setClear(Rc.r,Rc.g,Rc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,d(o,a)},render:g,addToRenderList:_,dispose:m}}function rx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(P,R,A,E,I){let L=!1,F=u(P,E,A,R);r!==F&&(r=F,c(r.object)),L=p(P,E,A,I),L&&g(P,E,A,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(P,R,A,E),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function h(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function u(P,R,A,E){let I=E.wireframe===!0,L=n[R.id];L===void 0&&(L={},n[R.id]=L);let F=P.isInstancedMesh===!0?P.id:0,U=L[F];U===void 0&&(U={},L[F]=U);let z=U[A.id];z===void 0&&(z={},U[A.id]=z);let O=z[I];return O===void 0&&(O=l(h()),z[I]=O),O}function l(P){let R=[],A=[],E=[];for(let I=0;I<t;I++)R[I]=0,A[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:A,attributeDivisors:E,object:P,attributes:{},index:null}}function p(P,R,A,E){let I=r.attributes,L=R.attributes,F=0,U=A.getAttributes();for(let z in U)if(U[z].location>=0){let q=I[z],$=L[z];if($===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),q===void 0||q.attribute!==$||$&&q.data!==$.data)return!0;F++}return r.attributesNum!==F||r.index!==E}function g(P,R,A,E){let I={},L=R.attributes,F=0,U=A.getAttributes();for(let z in U)if(U[z].location>=0){let q=L[z];q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let $={};$.attribute=q,q&&q.data&&($.data=q.data),I[z]=$,F++}r.attributes=I,r.attributesNum=F,r.index=E}function _(){let P=r.newAttributes;for(let R=0,A=P.length;R<A;R++)P[R]=0}function d(P){m(P,0)}function m(P,R){let A=r.newAttributes,E=r.enabledAttributes,I=r.attributeDivisors;A[P]=1,E[P]===0&&(i.enableVertexAttribArray(P),E[P]=1),I[P]!==R&&(i.vertexAttribDivisor(P,R),I[P]=R)}function x(){let P=r.newAttributes,R=r.enabledAttributes;for(let A=0,E=R.length;A<E;A++)R[A]!==P[A]&&(i.disableVertexAttribArray(A),R[A]=0)}function S(P,R,A,E,I,L,F){F===!0?i.vertexAttribIPointer(P,R,A,I,L):i.vertexAttribPointer(P,R,A,E,I,L)}function y(P,R,A,E){_();let I=E.attributes,L=A.getAttributes(),F=R.defaultAttributeValues;for(let U in L){let z=L[U];if(z.location>=0){let O=I[U];if(O===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),O!==void 0){let q=O.normalized,$=O.itemSize,ne=e.get(O);if(ne===void 0)continue;let H=ne.buffer,ie=ne.type,he=ne.bytesPerElement,le=ie===i.INT||ie===i.UNSIGNED_INT||O.gpuType===Xl;if(O.isInterleavedBufferAttribute){let oe=O.data,_e=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Q=O.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)m(z.location+j,oe.meshPerAttribute);P.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let j=0;j<z.locationSize;j++)d(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,H);for(let j=0;j<z.locationSize;j++)S(z.location+j,$/z.locationSize,ie,q,_e*he,(Q+$/z.locationSize*j)*he,le)}else{if(O.isInstancedBufferAttribute){for(let oe=0;oe<z.locationSize;oe++)m(z.location+oe,O.meshPerAttribute);P.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let oe=0;oe<z.locationSize;oe++)d(z.location+oe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let oe=0;oe<z.locationSize;oe++)S(z.location+oe,$/z.locationSize,ie,q,$*he,$/z.locationSize*oe*he,le)}}else if(F!==void 0){let q=F[U];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(z.location,q);break;case 3:i.vertexAttrib3fv(z.location,q);break;case 4:i.vertexAttrib4fv(z.location,q);break;default:i.vertexAttrib1fv(z.location,q)}}}}x()}function M(){T();for(let P in n){let R=n[P];for(let A in R){let E=R[A];for(let I in E){let L=E[I];for(let F in L)f(L[F].object),delete L[F];delete E[I]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let A in R){let E=R[A];for(let I in E){let L=E[I];for(let F in L)f(L[F].object),delete L[F];delete E[I]}}delete n[P.id]}function v(P){for(let R in n){let A=n[R];for(let E in A){let I=A[E];if(I[P.id]===void 0)continue;let L=I[P.id];for(let F in L)f(L[F].object),delete L[F];delete I[P.id]}}}function w(P){for(let R in n){let A=n[R],E=P.isInstancedMesh===!0?P.id:0,I=A[E];if(I!==void 0){for(let L in I){let F=I[L];for(let U in F)f(F[U].object),delete F[U];delete I[L]}delete A[E],Object.keys(A).length===0&&delete n[R]}}}function T(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function ox(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),t.update(c,n,f))}function a(h,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let l=0;for(let p=0;p<f;p++)l+=c[p];t.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ax(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==en&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==$n&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=h(c);f!==c&&(et("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:M,samples:b}}function lx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ti,a=new rt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let p=u.length!==0||l||n!==0||s;return s=l,n=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){t=f(u,l,0)},this.setState=function(u,l,p){let g=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?f(null):c();else{let x=r?0:n,S=x*4,y=m.clippingState||null;h.value=y,y=f(g,l,S,p);for(let M=0;M!==S;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,l,p,g){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=h.value,g!==!0||d===null){let m=p+_*4,x=l.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<m)&&(d=new Float32Array(m));for(let S=0,y=p;S!==_;++S,y+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(d,y),d[y+3]=o.constant}h.value=d,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}var ga=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qr(5,5,5),r=new nt({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:hr});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===Wt&&(t.minFilter=ft),new eo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Od=256,cx=3,hx=20,lp=256,cp=16,ux=3,fx=new B,dx=new Ze,Ic=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new tt(new Qr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=fx}=r,h=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,l=h.autoClearColor,p=h.autoClearDepth,g=h.autoClearStencil,_=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,_===null&&(e.background=h.getClearColor(dx));let d=new eo(n,s,f);return d.position.copy(a),d.update(h,e),h.autoClear=u,h.autoClearColor=l,h.autoClearDepth=p,h.autoClearStencil=g,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Od,du(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===no?this._setSize(e.image.length===0?Od:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bd(e,!1,!1),n=Math.log2(e)-cx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fr||e.mapping===no?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=px(),this._integrationMaterial=mx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ux)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let h=a>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Bd(i,e,t){return new ga(i,{minFilter:Wt,generateMipmaps:e,type:yn,colorSpace:Fo,depthBuffer:t})}function va(i,e,t){return new nt({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:On,blending:hr,depthTest:!1,depthWrite:!1})}function px(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function mx(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function gx(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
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
	`)}function Vd(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gd(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,p=!1){return l==null?null:p?o(l):r(l)}function r(l){if(l&&l.isTexture){let p=l.mapping;if(p===Hl||p===Wl)if(e.has(l)){let g=e.get(l).texture;return a(g,l.mapping)}else{let g=l.image;if(g&&g.height>0){let _=new ga(g.height);return _.fromEquirectangularTexture(i,l),e.set(l,_),l.addEventListener("dispose",c),a(_.texture,l.mapping)}else return null}}return l}function o(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let p=l.mapping,g=p===Hl||p===Wl,_=p===fr||p===no;if(g||_){let d=t.get(l),m=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m)return n===null&&(n=new Ic(i)),d=g?n.fromEquirectangular(l,d):n.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,t.set(l,d),d.texture;if(d!==void 0)return d.texture;{let x=l.image;return g&&x&&x.height>0||_&&x&&h(x)?(n===null&&(n=new Ic(i)),d=g?n.fromEquirectangular(l):n.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,t.set(l,d),l.addEventListener("dispose",f),d.texture):null}}}return l}function a(l,p){return p===Hl?l.mapping=fr:p===Wl&&(l.mapping=no),l}function h(l){let p=0,g=6;for(let _=0;_<g;_++)l[_]!==void 0&&p++;return p===g}function c(l){let p=l.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(l){let p=l.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function xx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Io("WebGLRenderer: "+n+" extension not supported."),s}}}function yx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){h(g.target)}function h(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function f(g){let _=g.attributes;for(let d in _)e.update(_[d],i.ARRAY_BUFFER)}function u(g){let _=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let x=_!==null?_.array.length:d.array.length/3-1,S=d.count>=65535?Wo:Ho,y=new S(Math.ceil(x/3)*6,1),M=y.array;if(_!==null){let v=_.array;m=_.version;for(let w=0,T=0;w<x;w+=3){let C=v[w+0],P=v[w+1],R=v[w+2];M[T++]=C,M[T++]=P,M[T++]=P,M[T++]=R,M[T++]=R,M[T++]=C}}else{m=d.version;for(let v=0,w=0;v<x;v+=3){let T=v+0,C=v+1,P=v+2;M[w++]=T,M[w++]=C,M[w++]=C,M[w++]=P,M[w++]=P,M[w++]=T}}y.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,y)}function l(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&h(_)}}return{get:c,update:f,getWireframeAttribute:l,dispose:p}}function _x(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function h(u,l){i.drawElements(n,l,r,u*o),t.update(l,n,1)}function c(u,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,u*o,p),t.update(l,n,p))}function f(u,l,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,u,0,p);let _=0;for(let d=0;d<p;d++)_+=l[d];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=f}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mx(i,e,t){let n=new WeakMap,s=new Ke;function r(o,a,h){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,l=n.get(a);if(l===void 0||l.count!==u){let T=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",T)};l!==void 0&&l.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*u),v=new Oo(b,y,M,u);v.type=$n,v.needsUpdate=!0;let w=S*4;for(let C=0;C<u;C++){let P=d[C],R=m[C],A=x[C],E=y*M*4*C;for(let I=0;I<P.count;I++){let L=I*w;p===!0&&(s.fromBufferAttribute(P,I),b[E+L+0]=s.x,b[E+L+1]=s.y,b[E+L+2]=s.z,b[E+L+3]=0),g===!0&&(s.fromBufferAttribute(R,I),b[E+L+4]=s.x,b[E+L+5]=s.y,b[E+L+6]=s.z,b[E+L+7]=0),_===!0&&(s.fromBufferAttribute(A,I),b[E+L+8]=s.x,b[E+L+9]=s.y,b[E+L+10]=s.z,b[E+L+11]=A.itemSize===4?s.w:1)}}l={count:u,texture:v,size:new Je(y,M)},n.set(a,l),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function wx(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,u=c.geometry,l=e.get(c,u);if(r.get(l)!==f&&(e.update(l),r.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return l}function a(){r=new WeakMap}function h(c){let f=c.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var Sx={[Zh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Jh]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Kh]:"CUSTOM_TONE_MAPPING"};function Tx(i,e,t,n,s,r){let o=new Et(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,c=null,f=new bt;f.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new it([0,2,0,0,2,0],2));let u=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new tt(f,u),p=new ms(-1,1,1,-1,0,1),g=null,_=null,d=!1,m,x=null,S=[],y=!1;this.setSize=function(M,b){o.setSize(M,b),a!==null&&a.setSize(M,b),h!==null&&h.setSize(M,b);for(let v=0;v<S.length;v++){let w=S[v];w.setSize&&w.setSize(M,b)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let b=o.width,v=o.height;S.length>0&&a===null&&(a=new Et(b,v,{type:yn,depthBuffer:!1,stencilBuffer:!1}),h=new Et(b,v,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(T=>T.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new xn(b,v),r===!0&&(c.format=gs,c.type=dr)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let T=0;T<S.length;T++){let C=S[T];C.setSize&&C.setSize(b,v),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,b){if(d||M.toneMapping===Gi&&S.length===0)return!1;if(x=b,b!==null){let v=b.width,w=b.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Gi,!0},this.hasRenderPass=function(){return y},this.end=function(M,b){M.toneMapping=m,d=!0;let v=o,w=a;for(let T=0;T<S.length;T++){let C=S[T];C.enabled!==!1&&(C.render(M,w,v,b),C.needsSwap!==!1&&(v=w,w=w===a?h:a))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,u.defines={},yt.getTransfer(g)===Tt&&(u.defines.SRGB_TRANSFER="");let T=Sx[_];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(x),M.render(l,p),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}var hp=new Yt,up=new xn(1,1),fp=new Zo(1),dp=new Oo,pp=new jr,mp=new Yo,Hd=[],Wd=[],qd=new Float32Array(16),Xd=new Float32Array(9),Yd=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dc(i,e){let t=Wd[e];t===void 0&&(t=new Int32Array(e),Wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),nn(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Xd.set(n),i.uniformMatrix3fv(this.addr,!1,Xd),nn(t,n)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;qd.set(n),i.uniformMatrix4fv(this.addr,!1,qd),nn(t,n)}}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Nc(i){return i.version===0&&(i.compareFunction=cu,i.needsUpdate=!0),i}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nc(up):r=hp,t.setTexture2D(e||r,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pp,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nc(fp):r=mp,t.setTextureCube(e||r,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dp,s)}function qx(i){switch(i){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Fx;case 35669:case 35673:return zx;case 5125:return Ux;case 36294:return kx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}function Xx(i,e){i.uniform1fv(this.addr,e)}function Yx(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function Zx(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function $x(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function jx(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jx(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kx(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qx(i,e){i.uniform1iv(this.addr,e)}function ey(i,e){i.uniform2iv(this.addr,e)}function ty(i,e){i.uniform3iv(this.addr,e)}function ny(i,e){i.uniform4iv(this.addr,e)}function iy(i,e){i.uniform1uiv(this.addr,e)}function sy(i,e){i.uniform2uiv(this.addr,e)}function ry(i,e){i.uniform3uiv(this.addr,e)}function oy(i,e){i.uniform4uiv(this.addr,e)}function ay(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nc(up):o=hp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ly(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pp,r[o])}function cy(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nc(fp):o=mp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function hy(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dp,r[o])}function uy(i){switch(i){case 5126:return Xx;case 35664:return Yx;case 35665:return Zx;case 35666:return $x;case 35674:return jx;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return Qx;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qx(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uy(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function fy(i,e,t){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),o=bu.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){Zd(t,c===void 0?new wu(a,i,e):new Su(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Tu(a),Zd(t,u)),t=u}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),h=e.getUniformLocation(t,a.name);fy(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dy=37297,py=0;function my(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jd=new rt;function gy(i){yt._getMatrix(jd,yt.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case zo:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+my(i.getShaderSource(e),a)}else return r}function vy(i,e){let t=gy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xy={[Zh]:"Linear",[$h]:"Reinhard",[jh]:"Cineon",[Jh]:"ACESFilmic",[Qh]:"AgX",[eu]:"Neutral",[Kh]:"Custom"};function yy(i,e){let t=xy[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pc=new B;function _y(){yt.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),e=Pc.y.toFixed(4),t=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function My(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ma(i){return i!==""}function Kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(Sy,Ty)}function Ty(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Au(t)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(Ay,Ey)}function Ey(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Cy={[sa]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function Ry(i){return Cy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Py={[no]:"ENVMAP_MODE_REFRACTION"};function Iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Py[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ly={[ra]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function Dy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ly[i.combine]||"ENVMAP_BLENDING_NONE"}function Ny(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=Ry(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Iy(t),u=Dy(t),l=by(t),p=My(r),g=s.createProgram(),_,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ma).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ma).join(`
`),d.length>0&&(d+=`
`)):(_=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),d=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),_y(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=Au(o),o=Kd(o,t),o=Qd(o,t),a=Au(a),a=Kd(a,t),a=Qd(a,t),o=ep(o),a=ep(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=m+_+o,S=m+d+a,y=$d(s,s.VERTEX_SHADER,x),M=$d(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(y)||"",A=s.getShaderInfoLog(M)||"",E=P.trim(),I=R.trim(),L=A.trim(),F=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,M);else{let z=Jd(s,y,"vertex"),O=Jd(s,M,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+z+`
`+O)}else E!==""?et("WebGLProgram: Program Info Log:",E):(I===""||L==="")&&(U=!1);U&&(C.diagnostics={runnable:F,programLog:E,vertexShader:{log:I,prefix:_},fragmentShader:{log:L,prefix:d}})}s.deleteShader(y),s.deleteShader(M),v=new so(s,g),w=wy(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,dy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=py++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}var Fy=0,Eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=Fy++,this.code=e,this.usedTimes=0}};function zy(i){return i===Gs||i===ua||i===fa}function Uy(i,e,t,n,s,r){let o=new Bo,a=new Eu,h=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return h.add(v),v===0?"uv":`uv${v}`}function g(v,w,T,C,P,R){let A=C.fog,E=P.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||I,L),U=l[v.type],z=n.precision;v.precision!==null&&(z=n.getMaxPrecision(v.precision),z!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let O=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,q=O!==void 0?O.length:0,$=0;E.morphAttributes.position!==void 0&&($=1),E.morphAttributes.normal!==void 0&&($=2),E.morphAttributes.color!==void 0&&($=3);let ne,H,ie,he;if(U){let Fe=Wi[U];ne=Fe.vertexShader,H=Fe.fragmentShader}else{ne=v.vertexShader,H=v.fragmentShader;let Fe=a.getVertexShaderStage(v),At=a.getFragmentShaderStage(v);a.update(v,Fe,At),ie=Fe.id,he=At.id}let le=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),_e=P.isInstancedMesh===!0,Q=P.isBatchedMesh===!0,j=!!v.map,me=!!v.matcap,pe=!!F,ge=pe&&F.isPMREMTexture===!0,ve=!!v.aoMap,te=!!v.lightMap,Ne=!!v.bumpMap&&v.wireframe===!1,Ae=!!v.normalMap,V=!!v.displacementMap,Y=!!v.emissiveMap,re=!!v.metalnessMap,we=!!v.roughnessMap,ke=v.anisotropy>0,G=v.clearcoat>0,je=v.diffuseRoughness>0,qe=v.dispersion>0,Se=v.retroreflectivity>0,xe=v.iridescence>0,at=v.sheen>0,Oe=v.transmission>0,He=ke&&!!v.anisotropyMap,k=G&&!!v.clearcoatMap,D=G&&!!v.clearcoatNormalMap,J=G&&!!v.clearcoatRoughnessMap,ye=je&&!!v.diffuseRoughnessMap,ce=xe&&!!v.iridescenceMap,be=xe&&!!v.iridescenceThicknessMap,Le=at&&!!v.sheenColorMap,ue=at&&!!v.sheenRoughnessMap,fe=!!v.specularMap,Ce=!!v.specularColorMap,W=!!v.specularIntensityMap,de=Oe&&!!v.transmissionMap,ae=Oe&&!!v.thicknessMap,Re=!!v.gradientMap,Te=!!v.alphaMap,Ee=v.alphaTest>0,Ye=!!v.alphaHash,ut=!!v.extensions,Me=Gi;v.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Qe=ge?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ht={shaderID:U,shaderType:v.type,shaderName:v.name,vertexShader:ne,fragmentShader:H,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:he,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Q,batchingColor:Q&&P._colorsTexture!==null,instancing:_e,instancingColor:_e&&P.instanceColor!==null,instancingMorph:_e&&P.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:j,matcap:me,envMap:pe,envMapMode:pe&&F.mapping,envMapPMREM:ge,envMapMaxLod:ge?Qe.length-1:null,envMapSize:ge?Qe[0].width:null,aoMap:ve,lightMap:te,bumpMap:Ne,normalMap:Ae,displacementMap:V,emissiveMap:Y,normalMapObjectSpace:Ae&&v.normalMapType===Sd,normalMapTangentSpace:Ae&&v.normalMapType===da,packedNormalMap:Ae&&v.normalMapType===da&&zy(v.normalMap.format),metalnessMap:re,roughnessMap:we,anisotropy:ke,anisotropyMap:He,clearcoat:G,clearcoatMap:k,clearcoatNormalMap:D,clearcoatRoughnessMap:J,diffuseRoughness:je,diffuseRoughnessMap:ye,dispersion:qe,retroreflection:Se,iridescence:xe,iridescenceMap:ce,iridescenceThicknessMap:be,sheen:at,sheenColorMap:Le,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:Ce,specularIntensityMap:W,transmission:Oe,transmissionMap:de,thicknessMap:ae,gradientMap:Re,opaque:v.transparent===!1&&v.blending===Vs&&v.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:Ye,combine:v.combine,mapUv:j&&p(v.map.channel),aoMapUv:ve&&p(v.aoMap.channel),lightMapUv:te&&p(v.lightMap.channel),bumpMapUv:Ne&&p(v.bumpMap.channel),normalMapUv:Ae&&p(v.normalMap.channel),displacementMapUv:V&&p(v.displacementMap.channel),emissiveMapUv:Y&&p(v.emissiveMap.channel),metalnessMapUv:re&&p(v.metalnessMap.channel),roughnessMapUv:we&&p(v.roughnessMap.channel),anisotropyMapUv:He&&p(v.anisotropyMap.channel),clearcoatMapUv:k&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:D&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(v.sheenRoughnessMap.channel),specularMapUv:fe&&p(v.specularMap.channel),specularColorMapUv:Ce&&p(v.specularColorMap.channel),specularIntensityMapUv:W&&p(v.specularIntensityMap.channel),transmissionMapUv:de&&p(v.transmissionMap.channel),thicknessMapUv:ae&&p(v.thicknessMap.channel),alphaMapUv:Te&&p(v.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Ae||ke),vertexNormals:!!E.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!E.attributes.uv&&(j||Te),fog:!!A,useFog:v.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||E.attributes.normal===void 0&&Ae===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:$,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:R.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:j&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:Y&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gt,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ut&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&v.extensions.multiDraw===!0||Q)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ht.vertexUv1s=h.has(1),ht.vertexUv2s=h.has(2),ht.vertexUv3s=h.has(3),h.clear(),ht}function _(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)w.push(T),w.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(d(w,v),m(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function d(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let w=l[v.type],T;if(w){let C=Wi[w];T=zd.clone(C.uniforms)}else T=v.uniforms;return T}function S(v,w){let T=f.get(w);return T!==void 0?++T.usedTimes:(T=new Ny(i,w,v,s),c.push(T),f.set(w,T)),T}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:b}}function ky(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Oy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l){let p=0;return l.isInstancedMesh&&(p+=2),l.isSkinnedMesh&&(p+=1),p}function a(l,p,g,_,d,m){let x=i[e];return x===void 0?(x={id:l.id,object:l,geometry:p,material:g,materialVariant:o(l),groupOrder:_,renderOrder:l.renderOrder,z:d,group:m},i[e]=x):(x.id=l.id,x.object=l,x.geometry=p,x.material=g,x.materialVariant=o(l),x.groupOrder=_,x.renderOrder=l.renderOrder,x.z=d,x.group=m),e++,x}function h(l,p,g,_,d,m,x){x.reversedDepth===!0&&(d=-d);let S=a(l,p,g,_,d,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(l,p,g,_,d,m){let x=a(l,p,g,_,d,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function f(l,p){t.length>1&&t.sort(l||Oy),n.length>1&&n.sort(p||np),s.length>1&&s.sort(p||np)}function u(){for(let l=e,p=i.length;l<p;l++){let g=i[l];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:u,sort:f}}function By(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ze};break;case"SpotLight":t={position:new B,direction:new B,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Gy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hy=0;function Wy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qy(i){let e=new Vy,t=Gy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ot,o=new ot;function a(c){let f=0,u=0,l=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let p=0,g=0,_=0,d=0,m=0,x=0,S=0,y=0,M=0,b=0,v=0,w=0,T=0,C=0;c.sort(Wy);for(let R=0,A=c.length;R<A;R++){let E=c[R],I=E.color,L=E.intensity,F=E.distance,U=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Gs?U=E.shadow.map.texture:U=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)f+=I.r*L,u+=I.g*L,l+=I.b*L;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],L);C++}else if(E.isSunLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,q=t.get(E);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=U;let $=O.getViewportCount();for(let ne=0;ne<$;ne++)n.sunShadowMatrix[_+ne]=O.getMatrix(ne),n.sunShadowCascade[_+ne]=O._cascadeData[ne];_+=$,g++}n.sun[p]=z,p++}else if(E.isDirectionalLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,q=t.get(E);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=E.shadow.matrix,M++}n.directional[d]=z,d++}else if(E.isSpotLight){let z=e.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(I).multiplyScalar(L),z.distance=F,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[x]=z;let O=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,O.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,E.castShadow){let q=t.get(E);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=U,v++}x++}else if(E.isRectAreaLight){let z=e.get(E);z.color.copy(I).multiplyScalar(L),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=z,S++}else if(E.isPointLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let O=E.shadow,q=t.get(E);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=E.shadow.matrix,b++}n.point[m]=z,m++}else if(E.isHemisphereLight){let z=e.get(E);z.skyColor.copy(E.color).multiplyScalar(L),z.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[y]=z,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=l;let P=n.hash;(P.sunLength!==p||P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==g||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==w||P.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=d,n.spot.length=x,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.sunLength=p,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=g,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=w,P.numLightProbes=C,n.version=Hy++)}function h(c,f){let u=0,l=0,p=0,g=0,_=0,d=0,m=f.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let M=n.directional[l];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),l++}else if(y.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let M=n.hemi[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),d++}}}return{setup:a,setupView:h,state:n}}function sp(i){let e=new qy(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function h(){e.setup(t),s.sort((u,l)=>u.priority-l.priority||u.id-l.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:a}}function Xy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sp(i),e.set(s,[a])):r>=o.length?(a=new sp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`,$y=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],jy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],rp=new ot,pa=new B,Mu=new B;function Jy(i,e,t){let n=new Oi,s=new Je,r=new Je,o=new Ke,a=new Rl,h=new Pl,c={},f=t.maxTextureSize,u={[Bi]:On,[On]:Bi,[gt]:gt},l=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Yy,fragmentShader:Zy}),p=l.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(g,l),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let m=this.type;this.render=function(b,v,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===td&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let T=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(hr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=m!==this.type;A&&v.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(I=>I.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,I=b.length;E<I;E++){let L=b[E],F=L.shadow;if(F===void 0){et("WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let U=F.getFrameExtents();s.multiply(U),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,F.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===to){if(L.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Et(s.x,s.y,{format:Gs,type:yn,minFilter:ft,magFilter:ft,generateMipmaps:!1}),F.map.texture.name=L.name+".shadowMap",F.map.depthTexture=new xn(s.x,s.y,$n),F.map.depthTexture.name=L.name+".shadowMapDepth",F.map.depthTexture.format=ds,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn}else L.isPointLight?(F.map=new ga(s.x),F.map.depthTexture=new Zo(s.x,Bn)):(F.map=new Et(s.x,s.y),F.map.depthTexture=new xn(s.x,s.y,Bn)),F.map.depthTexture.name=L.name+".shadowMap",F.map.depthTexture.format=ds,this.type===sa?(F.map.depthTexture.compareFunction=z?lu:pr,F.map.depthTexture.minFilter=ft,F.map.depthTexture.magFilter=ft):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let O=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();L.isPointLight!==!0&&F.updateMatrices(L,w);let q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let $=0;$<O;$++){let ne=F.getCamera($);if(L.isPointLight){let H=F.camera,ie=F.matrix,he=L.distance||H.far;he!==H.far&&(H.far=he,H.updateProjectionMatrix()),pa.setFromMatrixPosition(L.matrixWorld),H.position.copy(pa),Mu.copy(H.position),Mu.add($y[$]),H.up.copy(jy[$]),H.lookAt(Mu),H.updateMatrixWorld(),ie.makeTranslation(-pa.x,-pa.y,-pa.z),rp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),F._frustum.setFromProjectionMatrix(rp,H.coordinateSystem,H.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,$),i.clear();else{$===0&&(i.setRenderTarget(F.map),i.clear());let H=F.getViewport($);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),R.viewport(o)}n=F.getFrustum($),y(v,w,ne,L,q,this.type)}F.isPointLightShadow!==!0&&this.type===to&&x(F,w),F.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(T,C,P)};function x(b,v){let w=e.update(_);l.defines.VSM_SAMPLES!==b.blurSamples&&(l.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,l.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Et(s.x,s.y,{format:Gs,type:yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),l.uniforms.shadow_pass.value=b.map.depthTexture,l.uniforms.resolution.value.set(b.map.width,b.map.height),l.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,w,l,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,w,p,_,null)}function S(b,v,w,T){let C=null,P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=w.isPointLight===!0?h:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=C.uuid,A=v.uuid,E=c[R];E===void 0&&(E={},c[R]=E);let I=E[A];I===void 0&&(I=C.clone(),E[A]=I,v.addEventListener("dispose",M)),C=I}if(C.visible=v.visible,C.wireframe=v.wireframe,T===to?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let R=i.properties.get(C);R.light=w}return C}function y(b,v,w,T,C,P){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===to)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let E=e.update(b),I=b.material;if(Array.isArray(I)){let L=E.groups;for(let F=0,U=L.length;F<U;F++){let z=L[F],O=I[z.materialIndex];if(O&&O.visible){let q=S(b,O,T,P);b.onBeforeShadow(i,b,v,w,E,q,z),i.renderBufferDirect(w,null,E,q,b,z),b.onAfterShadow(i,b,v,w,E,q,z)}}}else if(I.visible){let L=S(b,I,T,P);b.onBeforeShadow(i,b,v,w,E,L,null),i.renderBufferDirect(w,null,E,L,b,null),b.onAfterShadow(i,b,v,w,E,L,null)}}let A=b.children;for(let E=0,I=A.length;E<I;E++)y(A[E],v,w,T,C,P)}function M(b){b.target.removeEventListener("dispose",M);for(let w in c){let T=c[w],C=b.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function Ky(i,e){function t(){let W=!1,de=new Ke,ae=null,Re=new Ke(0,0,0,0);return{setMask:function(Te){ae!==Te&&!W&&(i.colorMask(Te,Te,Te,Te),ae=Te)},setLocked:function(Te){W=Te},setClear:function(Te,Ee,Ye,ut,Me){Me===!0&&(Te*=ut,Ee*=ut,Ye*=ut),de.set(Te,Ee,Ye,ut),Re.equals(de)===!1&&(i.clearColor(Te,Ee,Ye,ut),Re.copy(de))},reset:function(){W=!1,ae=null,Re.set(-1,0,0,0)}}}function n(){let W=!1,de=!1,ae=null,Re=null,Te=null;return{setReversed:function(Ee){if(de!==Ee){let Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),de=Ee;let ut=Te;Te=null,this.setClear(ut)}},getReversed:function(){return de},setTest:function(Ee){Ee?oe(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!W&&(i.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(de&&(Ee=Nd[Ee]),Re!==Ee){switch(Ee){case fl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ee}},setLocked:function(Ee){W=Ee},setClear:function(Ee){Te!==Ee&&(Te=Ee,de&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){W=!1,ae=null,Re=null,Te=null,de=!1}}}function s(){let W=!1,de=null,ae=null,Re=null,Te=null,Ee=null,Ye=null,ut=null,Me=null;return{setTest:function(Qe){W||(Qe?oe(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Qe){de!==Qe&&!W&&(i.stencilMask(Qe),de=Qe)},setFunc:function(Qe,ht,Fe){(ae!==Qe||Re!==ht||Te!==Fe)&&(i.stencilFunc(Qe,ht,Fe),ae=Qe,Re=ht,Te=Fe)},setOp:function(Qe,ht,Fe){(Ee!==Qe||Ye!==ht||ut!==Fe)&&(i.stencilOp(Qe,ht,Fe),Ee=Qe,Ye=ht,ut=Fe)},setLocked:function(Qe){W=Qe},setClear:function(Qe){Me!==Qe&&(i.clearStencil(Qe),Me=Qe)},reset:function(){W=!1,de=null,ae=null,Re=null,Te=null,Ee=null,Ye=null,ut=null,Me=null}}}let r=new t,o=new n,a=new s,h={},c=new WeakMap,f={},u={},l={},p=new WeakMap,g=[],_=null,d=!1,m=null,x=null,S=null,y=null,M=null,b=null,v=null,w=new Ze(0,0,0),T=0,C=!1,P=null,R=null,A=null,E=null,I=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,U=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=U>=1):z.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=U>=2);let O=null,q={},$=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),H=new Ke().fromArray($),ie=new Ke().fromArray(ne);function he(W,de,ae,Re){let Te=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(W,Ee),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ae;Ye++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(de+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ee}let le={};le[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(qr),Ne(!1),Ae(Hh),oe(i.CULL_FACE),ve(hr);function oe(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function _e(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function Q(W,de){return l[W]!==de?(i.bindFramebuffer(W,de),l[W]=de,W===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=de),W===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=de),!0):!1}function j(W,de){let ae=g,Re=!1;if(W){ae=p.get(de),ae===void 0&&(ae=[],p.set(de,ae));let Te=W.textures;if(ae.length!==Te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++)ae[Ee]=i.COLOR_ATTACHMENT0+Ee;ae.length=Te.length,Re=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Re=!0);Re&&i.drawBuffers(ae)}function me(W){return _!==W?(i.useProgram(W),_=W,!0):!1}let pe={[ur]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};pe[rd]=i.MIN,pe[od]=i.MAX;let ge={[ad]:i.ZERO,[ld]:i.ONE,[cd]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[md]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[Yh]:i.ONE_MINUS_SRC_ALPHA,[pd]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[gd]:i.CONSTANT_COLOR,[vd]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(W,de,ae,Re,Te,Ee,Ye,ut,Me,Qe){if(W===hr){d===!0&&(_e(i.BLEND),d=!1);return}if(d===!1&&(oe(i.BLEND),d=!0),W!==nd){if(W!==m||Qe!==C){if((x!==ur||M!==ur)&&(i.blendEquation(i.FUNC_ADD),x=ur,M=ur),Qe)switch(W){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",W);break}else switch(W){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",W);break}S=null,y=null,b=null,v=null,w.set(0,0,0),T=0,m=W,C=Qe}return}Te=Te||de,Ee=Ee||ae,Ye=Ye||Re,(de!==x||Te!==M)&&(i.blendEquationSeparate(pe[de],pe[Te]),x=de,M=Te),(ae!==S||Re!==y||Ee!==b||Ye!==v)&&(i.blendFuncSeparate(ge[ae],ge[Re],ge[Ee],ge[Ye]),S=ae,y=Re,b=Ee,v=Ye),(ut.equals(w)===!1||Me!==T)&&(i.blendColor(ut.r,ut.g,ut.b,Me),w.copy(ut),T=Me),m=W,C=!1}function te(W,de){W.side===gt?_e(i.CULL_FACE):oe(i.CULL_FACE);let ae=W.side===On;de&&(ae=!ae),Ne(ae),W.blending===Vs&&W.transparent===!1?ve(hr):ve(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Re=W.stencilWrite;a.setTest(Re),Re&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Y(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(W){P!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),P=W)}function Ae(W){W!==Qf?(oe(i.CULL_FACE),W!==R&&(W===Hh?i.cullFace(i.BACK):W===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),R=W}function V(W){W!==A&&(F&&i.lineWidth(W),A=W)}function Y(W,de,ae){W?(oe(i.POLYGON_OFFSET_FILL),(E!==de||I!==ae)&&(E=de,I=ae,o.getReversed()&&(de=-de,ae=-ae),i.polygonOffset(de,ae))):_e(i.POLYGON_OFFSET_FILL)}function re(W){W?oe(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function we(W){W===void 0&&(W=i.TEXTURE0+L-1),O!==W&&(i.activeTexture(W),O=W)}function ke(W,de,ae){ae===void 0&&(O===null?ae=i.TEXTURE0+L-1:ae=O);let Re=q[ae];Re===void 0&&(Re={type:void 0,texture:void 0},q[ae]=Re),(Re.type!==W||Re.texture!==de)&&(O!==ae&&(i.activeTexture(ae),O=ae),i.bindTexture(W,de||le[W]),Re.type=W,Re.texture=de)}function G(){let W=q[O];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(W){st("WebGLState:",W)}}function qe(){try{i.compressedTexImage3D(...arguments)}catch(W){st("WebGLState:",W)}}function Se(){try{i.texSubImage2D(...arguments)}catch(W){st("WebGLState:",W)}}function xe(){try{i.texSubImage3D(...arguments)}catch(W){st("WebGLState:",W)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(W){st("WebGLState:",W)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(W){st("WebGLState:",W)}}function He(){try{i.texStorage2D(...arguments)}catch(W){st("WebGLState:",W)}}function k(){try{i.texStorage3D(...arguments)}catch(W){st("WebGLState:",W)}}function D(){try{i.texImage2D(...arguments)}catch(W){st("WebGLState:",W)}}function J(){try{i.texImage3D(...arguments)}catch(W){st("WebGLState:",W)}}function ye(W){return u[W]!==void 0?u[W]:i.getParameter(W)}function ce(W,de){u[W]!==de&&(i.pixelStorei(W,de),u[W]=de)}function be(W){H.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),H.copy(W))}function Le(W){ie.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ie.copy(W))}function ue(W,de){let ae=c.get(de);ae===void 0&&(ae=new WeakMap,c.set(de,ae));let Re=ae.get(W);Re===void 0&&(Re=i.getUniformBlockIndex(de,W.name),i.uniformBlockBinding(de,Re,Re),ae.set(W,Re))}function fe(W,de,ae){let Te=c.get(de).get(W);h[Te]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,ae),h[Te]=ae)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},O=null,q={},l={},h={},p=new WeakMap,g=[],_=null,d=!1,m=null,x=null,S=null,y=null,M=null,b=null,v=null,w=new Ze(0,0,0),T=0,C=!1,P=null,R=null,A=null,E=null,I=null,H.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:_e,bindFramebuffer:Q,drawBuffers:j,useProgram:me,setBlending:ve,setMaterial:te,setFlipSided:Ne,setCullFace:Ae,setLineWidth:V,setPolygonOffset:Y,setScissorTest:re,activeTexture:we,bindTexture:ke,unbindTexture:G,compressedTexImage2D:je,compressedTexImage3D:qe,texImage2D:D,texImage3D:J,pixelStorei:ce,getParameter:ye,updateUBOMapping:ue,uniformBlockBinding:fe,texStorage2D:He,texStorage3D:k,texSubImage2D:Se,texSubImage3D:xe,compressedTexSubImage2D:at,compressedTexSubImage3D:Oe,scissor:be,viewport:Le,reset:Ce}}function Qy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,f=new WeakMap,u=new Set,l,p=new WeakMap,g=new Set,_=new FinalizationRegistry(k=>g.delete(k)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,D){return d?new OffscreenCanvas(k,D):Uo("canvas")}function x(k,D,J){let ye=1,ce=He(k);if((ce.width>J||ce.height>J)&&(ye=J/Math.max(ce.width,ce.height)),ye<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let be=Math.floor(ye*ce.width),Le=Math.floor(ye*ce.height);l===void 0&&(l=m(be,Le));let ue=D?m(be,Le):l;return ue.width=be,ue.height=Le,ue.getContext("2d").drawImage(k,0,0,be,Le),et("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+be+"x"+Le+")."),ue}else return"data"in k&&et("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),k;return k}function S(k){return k.generateMipmaps}function y(k){i.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(k,D,J,ye,ce,be=!1){if(k!==null){if(i[k]!==void 0)return i[k];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Le;ye&&(Le=e.get("EXT_texture_norm16"),Le||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=D;if(D===i.RED&&(J===i.FLOAT&&(ue=i.R32F),J===i.HALF_FLOAT&&(ue=i.R16F),J===i.UNSIGNED_BYTE&&(ue=i.R8),J===i.UNSIGNED_SHORT&&Le&&(ue=Le.R16_EXT),J===i.SHORT&&Le&&(ue=Le.R16_SNORM_EXT)),D===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.R8UI),J===i.UNSIGNED_SHORT&&(ue=i.R16UI),J===i.UNSIGNED_INT&&(ue=i.R32UI),J===i.BYTE&&(ue=i.R8I),J===i.SHORT&&(ue=i.R16I),J===i.INT&&(ue=i.R32I)),D===i.RG&&(J===i.FLOAT&&(ue=i.RG32F),J===i.HALF_FLOAT&&(ue=i.RG16F),J===i.UNSIGNED_BYTE&&(ue=i.RG8),J===i.UNSIGNED_SHORT&&Le&&(ue=Le.RG16_EXT),J===i.SHORT&&Le&&(ue=Le.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RG8UI),J===i.UNSIGNED_SHORT&&(ue=i.RG16UI),J===i.UNSIGNED_INT&&(ue=i.RG32UI),J===i.BYTE&&(ue=i.RG8I),J===i.SHORT&&(ue=i.RG16I),J===i.INT&&(ue=i.RG32I)),D===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),J===i.UNSIGNED_INT&&(ue=i.RGB32UI),J===i.BYTE&&(ue=i.RGB8I),J===i.SHORT&&(ue=i.RGB16I),J===i.INT&&(ue=i.RGB32I)),D===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),J===i.UNSIGNED_INT&&(ue=i.RGBA32UI),J===i.BYTE&&(ue=i.RGBA8I),J===i.SHORT&&(ue=i.RGBA16I),J===i.INT&&(ue=i.RGBA32I)),D===i.RGB&&(J===i.UNSIGNED_SHORT&&Le&&(ue=Le.RGB16_EXT),J===i.SHORT&&Le&&(ue=Le.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),D===i.RGBA){let fe=be?zo:yt.getTransfer(ce);J===i.FLOAT&&(ue=i.RGBA32F),J===i.HALF_FLOAT&&(ue=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ue=fe===Tt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Le&&(ue=Le.RGBA16_EXT),J===i.SHORT&&Le&&(ue=Le.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(k,D){let J;return k?D===null||D===Bn||D===dr?J=i.DEPTH24_STENCIL8:D===$n?J=i.DEPTH32F_STENCIL8:D===io&&(J=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Bn||D===dr?J=i.DEPTH_COMPONENT24:D===$n?J=i.DEPTH_COMPONENT32F:D===io&&(J=i.DEPTH_COMPONENT16),J}function w(k,D){return S(k)===!0||k.isFramebufferTexture&&k.minFilter!==cn&&k.minFilter!==ft?Math.log2(Math.max(D.width,D.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?D.mipmaps.length:1}function T(k){let D=new WeakRef(k);n.get(k).__ref=D,g.add(D),_.register(k,D,D)}function C(k){let D=n.get(k).__ref;D!==void 0&&(g.delete(D),_.unregister(D))}function P(k){A(k.target)}function R(k){E(k.target)}function A(k){k.removeEventListener("dispose",P),C(k),L(k),k.isVideoTexture&&f.delete(k),k.isHTMLTexture&&u.delete(k)}function E(k){k.removeEventListener("dispose",R),C(k),U(k)}function I(){for(let k of g){let D=k.deref();D!==void 0&&(D.isRenderTarget===!0?E(D):A(D))}g.clear(),u.clear()}function L(k){let D=n.get(k);if(D.__webglInit===void 0)return;let J=k.source,ye=p.get(J);if(ye){let ce=ye[D.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&F(k),Object.keys(ye).length===0&&p.delete(J)}n.remove(k)}function F(k){let D=n.get(k);i.deleteTexture(D.__webglTexture);let J=k.source,ye=p.get(J);delete ye[D.__cacheKey],o.memory.textures--}function U(k){let D=n.get(k);D.__depthDisposeCallback&&D.__depthDisposeCallback();let J=k.depthTexture;if(J&&J.renderTarget===k&&A(J),k.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(D.__webglFramebuffer[ce]))for(let be=0;be<D.__webglFramebuffer[ce].length;be++)i.deleteFramebuffer(D.__webglFramebuffer[ce][be]);else i.deleteFramebuffer(D.__webglFramebuffer[ce]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[ce])}else{if(Array.isArray(D.__webglFramebuffer))for(let ce=0;ce<D.__webglFramebuffer.length;ce++)i.deleteFramebuffer(D.__webglFramebuffer[ce]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ce=0;ce<D.__webglColorRenderbuffer.length;ce++)D.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[ce]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let ye=k.textures;for(let ce=0,be=ye.length;ce<be;ce++){let Le=n.get(ye[ce]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(ye[ce])}n.remove(k)}let z=0;function O(){z=0}function q(){return z}function $(k){z=k}function ne(){let k=z;return k>=s.maxTextures&&et("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,k}function H(k){let D=[];return D.push(k.wrapS),D.push(k.wrapT),D.push(k.wrapR||0),D.push(k.magFilter),D.push(k.minFilter),D.push(k.anisotropy),D.push(k.internalFormat),D.push(k.format),D.push(k.type),D.push(k.generateMipmaps),D.push(k.mipmapsAutoUpdate),D.push(k.premultiplyAlpha),D.push(k.flipY),D.push(k.unpackAlignment),D.push(k.colorSpace),D.join()}function ie(k,D){let J=n.get(k);if(k.isVideoTexture&&at(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&J.__version!==k.version){let ye=k.image;if(ye===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{te(J,k,D);return}}else k.isExternalTexture&&(J.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+D)}function he(k,D){let J=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){te(J,k,D);return}else k.isExternalTexture&&(J.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+D)}function le(k,D){let J=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){te(J,k,D);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+D)}function oe(k,D){let J=n.get(k);if(k.version>0&&J.__version!==k.version){Ne(J,k,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+D)}let _e={[Ot]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[fs]:i.MIRRORED_REPEAT},Q={[cn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[ft]:i.LINEAR,[ql]:i.LINEAR_MIPMAP_NEAREST,[Wt]:i.LINEAR_MIPMAP_LINEAR},j={[Ad]:i.NEVER,[cu]:i.ALWAYS,[Ed]:i.LESS,[pr]:i.LEQUAL,[Cd]:i.EQUAL,[lu]:i.GEQUAL,[Rd]:i.GREATER,[Pd]:i.NOTEQUAL};function me(k,D){if(D.type===$n&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===ft||D.magFilter===ql||D.magFilter===oa||D.magFilter===Wt||D.minFilter===ft||D.minFilter===ql||D.minFilter===oa||D.minFilter===Wt)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,_e[D.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,_e[D.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,_e[D.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Q[D.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Q[D.minFilter]),D.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,j[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===cn||D.minFilter!==oa&&D.minFilter!==Wt||D.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function pe(k,D){let J=!1;k.__webglInit===void 0&&(k.__webglInit=!0,D.addEventListener("dispose",P),T(D));let ye=D.source,ce=p.get(ye);ce===void 0&&(ce={},p.set(ye,ce));let be=H(D);if(be!==k.__cacheKey){ce[be]===void 0&&(ce[be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ce[be].usedTimes++;let Le=ce[k.__cacheKey];Le!==void 0&&(ce[k.__cacheKey].usedTimes--,Le.usedTimes===0&&F(D)),k.__cacheKey=be,k.__webglTexture=ce[be].texture}return J}function ge(k,D,J){return Math.floor(Math.floor(k/J)/D)}function ve(k,D,J,ye){let be=k.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,J,ye,D.data);else{be.sort((W,de)=>W.start-de.start);let Le=0;for(let W=1;W<be.length;W++){let de=be[Le],ae=be[W],Re=de.start+de.count,Te=ge(ae.start,D.width,4),Ee=ge(de.start,D.width,4);ae.start<=Re+1&&Te===Ee&&ge(ae.start+ae.count-1,D.width,4)===Te?de.count=Math.max(de.count,ae.start+ae.count-de.start):(++Le,be[Le]=ae)}be.length=Le+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let W=0,de=be.length;W<de;W++){let ae=be[W],Re=Math.floor(ae.start/4),Te=Math.ceil(ae.count/4),Ee=Re%D.width,Ye=Math.floor(Re/D.width),ut=Te,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ye,ut,Me,J,ye,D.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function te(k,D,J){let ye=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ye=i.TEXTURE_3D);let ce=pe(k,D),be=D.source;t.bindTexture(ye,k.__webglTexture,i.TEXTURE0+J);let Le=n.get(be);if(be.version!==Le.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let Me=yt.getPrimaries(yt.workingColorSpace),Qe=D.colorSpace===vs?null:yt.getPrimaries(D.colorSpace),ht=D.colorSpace===vs||Me===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let fe=x(D.image,!1,s.maxTextureSize);fe=Oe(D,fe);let Ce=r.convert(D.format,D.colorSpace),W=r.convert(D.type),de=b(D.internalFormat,Ce,W,D.normalized,D.colorSpace,D.isVideoTexture);me(ye,D);let ae,Re=D.mipmaps,Te=D.isVideoTexture!==!0,Ee=Le.__version===void 0||ce===!0,Ye=be.dataReady,ut=w(D,fe);if(D.isDepthTexture)de=v(D.format===gs,D.type),Ee&&(Te?t.texStorage2D(i.TEXTURE_2D,1,de,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,de,fe.width,fe.height,0,Ce,W,null));else if(D.isDataTexture)if(Re.length>0){Te&&Ee&&t.texStorage2D(i.TEXTURE_2D,ut,de,Re[0].width,Re[0].height);for(let Me=0,Qe=Re.length;Me<Qe;Me++)ae=Re[Me],Te?Ye&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ce,W,ae.data):t.texImage2D(i.TEXTURE_2D,Me,de,ae.width,ae.height,0,Ce,W,ae.data);D.generateMipmaps=!1}else Te?(Ee&&t.texStorage2D(i.TEXTURE_2D,ut,de,fe.width,fe.height),Ye&&ve(D,fe,Ce,W)):t.texImage2D(i.TEXTURE_2D,0,de,fe.width,fe.height,0,Ce,W,fe.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Te&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,de,Re[0].width,Re[0].height,fe.depth);for(let Me=0,Qe=Re.length;Me<Qe;Me++)if(ae=Re[Me],D.format!==en)if(Ce!==null)if(Te){if(Ye)if(D.layerUpdates.size>0){let ht=_u(ae.width,ae.height,D.format,D.type);for(let Fe of D.layerUpdates){let At=ae.data.subarray(Fe*ht/ae.data.BYTES_PER_ELEMENT,(Fe+1)*ht/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Fe,ae.width,ae.height,1,Ce,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,fe.depth,Ce,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,de,ae.width,ae.height,fe.depth,0,ae.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,fe.depth,Ce,W,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,de,ae.width,ae.height,fe.depth,0,Ce,W,ae.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Te&&Ee&&t.texStorage2D(i.TEXTURE_2D,ut,de,Re[0].width,Re[0].height);for(let Me=0,Qe=Re.length;Me<Qe;Me++)ae=Re[Me],D.format!==en?Ce!==null?Te?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ce,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,de,ae.width,ae.height,0,ae.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ye&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ce,W,ae.data):t.texImage2D(i.TEXTURE_2D,Me,de,ae.width,ae.height,0,Ce,W,ae.data)}else if(D.isDataArrayTexture)if(Te){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,de,fe.width,fe.height,fe.depth),Ye)if(D.layerUpdates.size>0){let Me=_u(fe.width,fe.height,D.format,D.type);for(let Qe of D.layerUpdates){let ht=fe.data.subarray(Qe*Me/fe.data.BYTES_PER_ELEMENT,(Qe+1)*Me/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,fe.width,fe.height,1,Ce,W,ht)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,W,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,fe.width,fe.height,fe.depth,0,Ce,W,fe.data);else if(D.isData3DTexture)Te?(Ee&&t.texStorage3D(i.TEXTURE_3D,ut,de,fe.width,fe.height,fe.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,W,fe.data)):t.texImage3D(i.TEXTURE_3D,0,de,fe.width,fe.height,fe.depth,0,Ce,W,fe.data);else if(D.isFramebufferTexture){if(Ee)if(Te)t.texStorage2D(i.TEXTURE_2D,ut,de,fe.width,fe.height);else{let Me=fe.width,Qe=fe.height;for(let ht=0;ht<ut;ht++)t.texImage2D(i.TEXTURE_2D,ht,de,Me,Qe,0,Ce,W,null),Me>>=1,Qe>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),fe.parentNode!==Me){Me.appendChild(fe),u.add(D),Me.onpaint=Qe=>{let ht=Qe.changedElements;for(let Fe of u)ht.includes(Fe.image)&&(Fe.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let ht=i.RGBA,Fe=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ht,Fe,At,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Te&&Ee){let Me=He(Re[0]);t.texStorage2D(i.TEXTURE_2D,ut,de,Me.width,Me.height)}for(let Me=0,Qe=Re.length;Me<Qe;Me++)ae=Re[Me],Te?Ye&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ce,W,ae):t.texImage2D(i.TEXTURE_2D,Me,de,Ce,W,ae);D.generateMipmaps=!1}else if(Te){if(Ee){let Me=He(fe);t.texStorage2D(i.TEXTURE_2D,ut,de,Me.width,Me.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,W,fe)}else t.texImage2D(i.TEXTURE_2D,0,de,Ce,W,fe);S(D)&&D.mipmapsAutoUpdate===!0&&y(ye),Le.__version=be.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version}function Ne(k,D,J){if(D.image.length!==6)return;let ye=pe(k,D),ce=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+J);let be=n.get(ce);if(ce.version!==be.__version||ye===!0){t.activeTexture(i.TEXTURE0+J);let Le=yt.getPrimaries(yt.workingColorSpace),ue=D.colorSpace===vs?null:yt.getPrimaries(D.colorSpace),fe=D.colorSpace===vs||Le===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=D.isCompressedTexture||D.image[0].isCompressedTexture,W=D.image[0]&&D.image[0].isDataTexture,de=[];for(let Fe=0;Fe<6;Fe++)!Ce&&!W?de[Fe]=x(D.image[Fe],!0,s.maxCubemapSize):de[Fe]=W?D.image[Fe].image:D.image[Fe],de[Fe]=Oe(D,de[Fe]);let ae=de[0],Re=r.convert(D.format,D.colorSpace),Te=r.convert(D.type),Ee=b(D.internalFormat,Re,Te,D.normalized,D.colorSpace),Ye=D.isVideoTexture!==!0,ut=be.__version===void 0||ye===!0,Me=ce.dataReady,Qe=w(D,ae);me(i.TEXTURE_CUBE_MAP,D);let ht;if(D.isDepthTexture){if(Ee=v(D.format===gs,D.type),ut)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,ae.width,ae.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ee,ae.width,ae.height,0,Re,Te,null)}else if(Ce){Ye&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Ee,ae.width,ae.height);for(let Fe=0;Fe<6;Fe++){ht=de[Fe].mipmaps;for(let At=0;At<ht.length;At++){let on=ht[At];D.format!==en?Re!==null?Ye?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,0,0,on.width,on.height,Re,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,Ee,on.width,on.height,0,on.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,0,0,on.width,on.height,Re,Te,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,Ee,on.width,on.height,0,Re,Te,on.data)}}}else{if(ht=D.mipmaps,Ye&&ut){ht.length>0&&Qe++;let Fe=He(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Ee,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(W){Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,de[Fe].width,de[Fe].height,Re,Te,de[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ee,de[Fe].width,de[Fe].height,0,Re,Te,de[Fe].data);for(let At=0;At<ht.length;At++){let Ps=ht[At].image[Fe].image;Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,0,0,Ps.width,Ps.height,Re,Te,Ps.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,Ee,Ps.width,Ps.height,0,Re,Te,Ps.data)}}else{Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Re,Te,de[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ee,Re,Te,de[Fe]);for(let At=0;At<ht.length;At++){let on=ht[At];Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,0,0,Re,Te,on.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,Ee,Re,Te,on.image[Fe])}}}S(D)&&D.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),be.__version=ce.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version}function Ae(k,D,J,ye,ce,be){let Le=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),fe=b(J.internalFormat,Le,ue,J.normalized,J.colorSpace),Ce=n.get(D),W=n.get(J);if(W.__renderTarget=D,!Ce.__hasExternalTextures){let de=Math.max(1,D.width>>be),ae=Math.max(1,D.height>>be);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,be,fe,de,ae,D.depth,0,Le,ue,null):t.texImage2D(ce,be,fe,de,ae,0,Le,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),xe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ce,W.__webglTexture,0,Se(D)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,ce,W.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function V(k,D,J){if(i.bindRenderbuffer(i.RENDERBUFFER,k),D.depthBuffer){let ye=D.depthTexture,ce=ye&&ye.isDepthTexture?ye.type:null,be=v(D.stencilBuffer,ce),Le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(D),be,D.width,D.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(D),be,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,be,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,k)}else{let ye=D.textures;for(let ce=0;ce<ye.length;ce++){let be=ye[ce],Le=r.convert(be.format,be.colorSpace),ue=r.convert(be.type),fe=b(be.internalFormat,Le,ue,be.normalized,be.colorSpace);xe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(D),fe,D.width,D.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(D),fe,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,fe,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(k,D,J){let ye=D.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(D.depthTexture);ce.__renderTarget=D;let be=ye?D.depthTexture.image[0]:D.depthTexture.image;(!ce.__webglTexture||be.width!==D.width||be.height!==D.height)&&(be.width=D.width,be.height=D.height,D.depthTexture.needsUpdate=!0),ye?oe(D.depthTexture,0):ie(D.depthTexture,0);let Le=ce.__webglTexture,ue=Se(D),fe=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ce=D.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===ds)xe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,fe,Le,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,fe,Le,0);else if(D.depthTexture.format===gs)xe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,fe,Le,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,fe,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(k){let D=n.get(k),J=k.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==k.depthTexture){let ye=k.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ye){let ce=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ye.removeEventListener("dispose",ce)};ye.addEventListener("dispose",ce),D.__depthDisposeCallback=ce}D.__boundDepthTexture=ye}if(k.depthTexture&&!D.__autoAllocateDepthBuffer)if(J)for(let ye=0;ye<6;ye++)Y(D.__webglFramebuffer[ye],k,ye);else k.texture.mipmaps.length>0?Y(D.__webglFramebuffer[0],k,0):Y(D.__webglFramebuffer,k,0);else if(J){D.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[ye]),D.__webglDepthbuffer[ye]===void 0)D.__webglDepthbuffer[ye]=i.createRenderbuffer(),V(D.__webglDepthbuffer[ye],k,!1);else{let ce=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=D.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,be)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),V(D.__webglDepthbuffer,k,!1);else{let ce=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(k,D,J){let ye=n.get(k);D!==void 0&&Ae(ye.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&re(k)}function ke(k){let D=k.texture,J=n.get(k),ye=n.get(D);k.addEventListener("dispose",R),T(k);let ce=k.textures,be=k.isWebGLCubeRenderTarget===!0,Le=ce.length>1;if(Le||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=D.version,o.memory.textures++),be){J.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(D.mipmaps.length>0){J.__webglFramebuffer[ue]=[];for(let fe=0;fe<D.mipmaps.length;fe++)J.__webglFramebuffer[ue][fe]=i.createFramebuffer()}else J.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(D.mipmaps.length>0){J.__webglFramebuffer=[];for(let ue=0;ue<D.mipmaps.length;ue++)J.__webglFramebuffer[ue]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ue=0,fe=ce.length;ue<fe;ue++){let Ce=n.get(ce[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&xe(k)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ue=0;ue<ce.length;ue++){let fe=ce[ue];J.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ue]);let Ce=r.convert(fe.format,fe.colorSpace),W=r.convert(fe.type),de=b(fe.internalFormat,Ce,W,fe.normalized,fe.colorSpace,k.isXRRenderTarget===!0),ae=Se(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,de,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,J.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),V(J.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),me(i.TEXTURE_CUBE_MAP,D);for(let ue=0;ue<6;ue++)if(D.mipmaps.length>0)for(let fe=0;fe<D.mipmaps.length;fe++)Ae(J.__webglFramebuffer[ue][fe],k,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else Ae(J.__webglFramebuffer[ue],k,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);S(D)?y(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ue=0,fe=ce.length;ue<fe;ue++){let Ce=ce[ue],W=n.get(Ce),de=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(de=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,W.__webglTexture),me(de,Ce),Ae(J.__webglFramebuffer,k,Ce,i.COLOR_ATTACHMENT0+ue,de,0),S(Ce)&&y(de)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ue=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ye.__webglTexture),me(ue,D),D.mipmaps.length>0)for(let fe=0;fe<D.mipmaps.length;fe++)Ae(J.__webglFramebuffer[fe],k,D,i.COLOR_ATTACHMENT0,ue,fe);else Ae(J.__webglFramebuffer,k,D,i.COLOR_ATTACHMENT0,ue,0);S(D)?y(ue):D.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&re(k)}function G(k){let D=k.textures;for(let J=0,ye=D.length;J<ye;J++){let ce=D[J];if(S(ce)&&ce.mipmapsAutoUpdate===!0){let be=M(k),Le=n.get(ce).__webglTexture;t.bindTexture(be,Le),y(be),t.unbindTexture()}}}let je=[];function qe(k){if(k.samples>0){if(xe(k)===!1){let D=k.textures,J=k.width,ye=k.height,ce=i.COLOR_BUFFER_BIT,be=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(k),ue=D.length>1;if(ue)for(let Ce=0;Ce<D.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ce=0;Ce<D.length;Ce++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);let W=n.get(D[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,J,ye,0,0,J,ye,ce,i.NEAREST),h===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+Ce),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&je.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<D.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);let W=n.get(D[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,W,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&h){let D=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Se(k){return Math.min(s.maxSamples,k.samples)}function xe(k){let D=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function at(k){let D=o.render.frame;f.get(k)!==D&&(f.set(k,D),k.update())}function Oe(k,D){let J=k.colorSpace,ye=k.format,ce=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||J!==Fo&&J!==vs&&(yt.getTransfer(J)===Tt?(ye!==en||ce!==Rn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",J)),D}function He(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=O,this.getTextureUnits=q,this.setTextureUnits=$,this.setTexture2D=ie,this.setTexture2DArray=he,this.setTexture3D=le,this.setTextureCube=oe,this.rebindTextures=we,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=xe,this.dispose=I}function e2(i,e){function t(n,s=vs){let r,o=yt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===au)return i.RGB;if(n===en)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===_n)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Ql||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ua||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===wc||n===Sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===fa||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n2=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:t2,fragmentShader:n2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,f=null,u=null,l=null,p=null,g=null,_=typeof XRWebGLBinding<"u",d=new Ru,m={},x=t.getContextAttributes(),S=null,y=null,M=[],b=[],v=new Je,w=null,T=null,C=new vn;C.viewport=new Ke;let P=new vn;P.viewport=new Ke;let R=[C,P],A=new Gl,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ie=M[H];return ie===void 0&&(ie=new Jr,M[H]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(H){let ie=M[H];return ie===void 0&&(ie=new Jr,M[H]=ie),ie.getGripSpace()},this.getHand=function(H){let ie=M[H];return ie===void 0&&(ie=new Jr,M[H]=ie),ie.getHandSpace()};function L(H){let ie=b.indexOf(H.inputSource);if(ie===-1)return;let he=M[ie];he!==void 0&&(he.update(H.inputSource,H.frame,c||o),he.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",U);for(let H=0;H<M.length;H++){let ie=b[H];ie!==null&&(b[H]=null,M[H].disconnect(ie))}E=null,I=null,d.reset();for(let H in m)delete m[H];if(e.setRenderTarget(S),p=null,l=null,u=null,s=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),T!==null){let H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return l!==null?l:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,le=null,oe=null;x.depth&&(oe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?gs:ds,le=x.stencil?dr:Bn);let _e={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),l=u.createProjectionLayer(_e),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),y=new Et(l.textureWidth,l.textureHeight,{format:en,type:Rn,depthTexture:new xn(l.textureWidth,l.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Et(p.framebufferWidth,p.framebufferHeight,{format:en,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function U(H){for(let ie=0;ie<H.removed.length;ie++){let he=H.removed[ie],le=b.indexOf(he);le>=0&&(b[le]=null,M[le].disconnect(he))}for(let ie=0;ie<H.added.length;ie++){let he=H.added[ie],le=b.indexOf(he);if(le===-1){for(let _e=0;_e<M.length;_e++)if(_e>=b.length){b.push(he),le=_e;break}else if(b[_e]===null){b[_e]=he,le=_e;break}if(le===-1)break}let oe=M[le];oe&&oe.connect(he)}}function z(H,ie){ie===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ie.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ie=H.near,he=H.far;d.texture!==null&&(d.depthNear>0&&(ie=d.depthNear),d.depthFar>0&&(he=d.depthFar)),A.near=P.near=C.near=ie,A.far=P.far=C.far=he,(E!==A.near||I!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),E=A.near,I=A.far),A.layers.mask=H.layers.mask|6,C.layers.mask=A.layers.mask&-5,P.layers.mask=A.layers.mask&-3;let le=H.parent,oe=A.cameras;z(A,le);for(let _e=0;_e<oe.length;_e++)z(oe[_e],le);A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),O(H,A,le)};function O(H,ie,he){he===null?H.matrix.copy(ie.matrixWorld):(H.matrix.copy(he.matrixWorld),H.matrix.invert(),H.matrix.multiply(ie.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ie.projectionMatrix),H.projectionMatrixInverse.copy(ie.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Zr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(l===null&&p===null))return h},this.setFoveation=function(H){h=H,l!==null&&(l.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(A)},this.getCameraTexture=function(H){return m[H]};let q=null;function $(H,ie){if(f=ie.getViewerPose(c||o),g=ie,f!==null){let he=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let le=!1;he.length!==A.cameras.length&&(A.cameras.length=0,le=!0);for(let j=0;j<he.length;j++){let me=he[j],pe=null;if(p!==null)pe=p.getViewport(me);else{let ve=u.getViewSubImage(l,me);pe=ve.viewport,j===0&&(e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y))}let ge=R[j];ge===void 0&&(ge=new vn,ge.layers.enable(j),ge.viewport=new Ke,R[j]=ge),ge.matrix.fromArray(me.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(me.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(pe.x,pe.y,pe.width,pe.height),j===0&&(A.matrix.copy(ge.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),le===!0&&A.cameras.push(ge)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let j=u.getDepthInformation(he[0]);j&&j.isValid&&j.texture&&d.init(j,s.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let j=0;j<he.length;j++){let me=he[j].camera;if(me){let pe=m[me];pe||(pe=new $o,m[me]=pe);let ge=u.getCameraImage(me);pe.sourceTexture=ge}}}}for(let he=0;he<M.length;he++){let le=b[he],oe=M[he];le!==null&&oe!==void 0&&oe.update(le,ie,c||o)}q&&q(H,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let ne=new op;ne.setAnimationLoop($),this.setAnimationLoop=function(H){q=H},this.dispose=function(){}}},i2=new ot,gp=new rt;gp.set(-1,0,0,0,1,0,0,0,1);function s2(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,vu(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,x,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),f(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),l(d,m),m.isMeshPhysicalMaterial&&p(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?h(d,m,x,S):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===On&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===On&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let x=e.get(m),S=x.envMap,y=x.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(i2.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(gp),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function h(d,m,x,S){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=S*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function f(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function l(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,x){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let x=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r2(i,e,t,n){let s={},r={};function o(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,S){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",d));let M=S.program;n.updateUBOMapping(x,M);let b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function h(x){let S=i.createBuffer(),y=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,v=y.length;b<v;b++){let w=y[b];if(Array.isArray(w))for(let T=0,C=w.length;T<C;T++)f(w[T],b,T,M);else f(w,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,S,y,M){if(l(x,S,y,M)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let w=0;for(let T=0;T<v.length;T++){let C=v[T],P=_(C,!0);u(C,x.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function u(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function l(x,S,y,M){let b=x.value,v=S+"_"+y;if(Array.isArray(b)){M[v]===void 0&&(M[v]=[]);let w=M[v],T=!1;for(let C=0;C<b.length;C++)p(b[C],w,C)===!0&&(T=!0);return T}return p(b,M,v)}function p(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let M=S[y];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function g(x){let S=x.uniforms,y=0,M=16;for(let v=0,w=S.length;v<w;v++){let T=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,P=T.length;C<P;C++){let R=T[C],A=Array.isArray(R.value)?R.value:[R.value],E=Array.isArray(S[v])||Array.isArray(R.value),I=y;for(let F=0,U=A.length;F<U;F++){let z=A[F],O=_(z,E),q=y%M,$=q%O.boundary,ne=q+$;y+=$,ne!==0&&M-ne<O.storage&&(y+=M-ne),F===0&&(I=y),y+=O.storage}let L=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new L((y-I)/Float32Array.BYTES_PER_ELEMENT),R.__offset=I}}let b=y%M;return b>0&&(y+=M-b),x.__size=y,x.__cache={},this}function _(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):et("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(x){let S=x.target;S.removeEventListener("dispose",d),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var o2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function a2(){return Hi===null&&(Hi=new Ft(o2,16,16,Gs,yn),Hi.name="DFG_LUT",Hi.minFilter=ft,Hi.magFilter=ft,Hi.wrapS=Fi,Hi.wrapT=Fi,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Lc=class{constructor(e={}){let{canvas:t=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:l=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=p,d=new Set([Jl,jl,$l]),m=new Set([Rn,Bn,io,dr,Yl,Zl]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,b=null,v=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,R=null,A=null,E=null,I=null;this._outputColorSpace=si;let L=0,F=0,U=null,z=-1,O=null,q=new Ke,$=new Ke,ne=null,H=new Ze(0),ie=0,he=t.width,le=t.height,oe=1,_e=null,Q=null,j=new Ke(0,0,he,le),me=new Ke(0,0,he,le),pe=!1,ge=new Oi,ve=new Sl,te=!1,Ne=!1,Ae=new ot,V=new B,Y=new Ke,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function ke(){return U===null?oe:1}let G=n;function je(N,Z){return t.getContext(N,Z)}let qe,Se,xe,at,Oe,He,k,D,J,ye,ce,be,Le,ue,fe,Ce,W,de,ae,Re,Te,Ee,Ye;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),G===null){let Z="webgl2";if(G=je(Z,N),G===null)throw je(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(N){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),st("WebGLRenderer: "+N.message),N}function ut(){qe=new xx(G),qe.init(),Te=new e2(G,qe),Se=new ax(G,qe,e,Te),xe=new Ky(G,qe),Se.reversedDepthBuffer&&l&&xe.buffers.depth.setReversed(!0),A=G.createFramebuffer(),E=G.createFramebuffer(),I=G.createFramebuffer(),at=new bx(G),Oe=new ky,He=new Qy(G,qe,xe,Oe,Se,Te,at),k=new vx(C),D=new w1(G),Ee=new rx(G,D),J=new yx(G,D,at,Ee),ye=new wx(G,J,D,Ee,at),de=new Mx(G,Se,He),fe=new lx(Oe),ce=new Uy(C,k,qe,Se,Ee,fe),be=new s2(C,Oe),Le=new By,ue=new Xy(qe),W=new sx(C,k,xe,ye,g,h),Ce=new Jy(C,ye,Se),Ye=new r2(G,at,Se,xe),ae=new ox(G,qe,at),Re=new _x(G,qe,at),at.programs=ce.programs,C.capabilities=Se,C.extensions=qe,C.properties=Oe,C.renderLists=Le,C.shadowMap=Ce,C.state=xe,C.info=at}_!==Rn&&(T=new Tx(_,t.width,t.height,a,s,r));let Me=new Pu(C,G);this.xr=Me,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let N=qe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=qe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(N){N!==void 0&&(oe=N,this.setSize(he,le,!1))},this.getSize=function(N){return N.set(he,le)},this.setSize=function(N,Z,se=!0){if(Me.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}he=N,le=Z,t.width=Math.floor(N*oe),t.height=Math.floor(Z*oe),se===!0&&(t.style.width=N+"px",t.style.height=Z+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,N,Z)},this.getDrawingBufferSize=function(N){return N.set(he*oe,le*oe).floor()},this.setDrawingBufferSize=function(N,Z,se){he=N,le=Z,oe=se,t.width=Math.floor(N*se),t.height=Math.floor(Z*se),this.setViewport(0,0,N,Z)},this.setEffects=function(N){if(_===Rn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Z=0;Z<N.length;Z++)if(N[Z].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(q)},this.getViewport=function(N){return N.copy(j)},this.setViewport=function(N,Z,se,K){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,Z,se,K),xe.viewport(q.copy(j).multiplyScalar(ke()).round())},this.getScissor=function(N){return N.copy(me)},this.setScissor=function(N,Z,se,K){N.isVector4?me.set(N.x,N.y,N.z,N.w):me.set(N,Z,se,K),xe.scissor($.copy(me).multiplyScalar(ke()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(N){xe.setScissorTest(pe=N)},this.setOpaqueSort=function(N){_e=N},this.setTransparentSort=function(N){Q=N},this.getClearColor=function(N){return N.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(N=!0,Z=!0,se=!0){let K=0;if(N){let ee=!1;if(U!==null){let De=U.texture.format;ee=d.has(De)}if(ee){let De=U.texture.type,Be=m.has(De),Ie=W.getClearColor(),Ue=W.getClearAlpha(),We=Ie.r,lt=Ie.g,vt=Ie.b;Be?(x[0]=We,x[1]=lt,x[2]=vt,x[3]=Ue,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=We,S[1]=lt,S[2]=vt,S[3]=Ue,G.clearBufferiv(G.COLOR,0,S))}else K|=G.COLOR_BUFFER_BIT}Z&&(K|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),R=N},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),W.dispose(),Le.dispose(),ue.dispose(),He.dispose(),Oe.dispose(),k.dispose(),ye.dispose(),J.dispose(),Ee.dispose(),Ye.dispose(),ce.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",ff),Me.removeEventListener("sessionend",df),ir.stop()};function Qe(N){N.preventDefault(),ko("WebGLRenderer: Context Lost."),P=!0}function ht(){ko("WebGLRenderer: Context Restored."),P=!1;let N=at.autoReset,Z=Ce.enabled,se=Ce.autoUpdate,K=Ce.needsUpdate,ee=Ce.type;ut(),at.autoReset=N,Ce.enabled=Z,Ce.autoUpdate=se,Ce.needsUpdate=K,Ce.type=ee}function Fe(N){st("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function At(N){let Z=N.target;Z.removeEventListener("dispose",At),on(Z)}function on(N){Ps(N),Oe.remove(N)}function Ps(N){let Z=Oe.get(N).programs;Z!==void 0&&(Z.forEach(function(se){ce.releaseProgram(se)}),N.isShaderMaterial&&ce.releaseShaderCache(N))}this.renderBufferDirect=function(N,Z,se,K,ee,De){Z===null&&(Z=re);let Be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ie=_0(N,Z,se,K,ee);xe.setMaterial(K,Be);let Ue=se.index,We=1;if(K.wireframe===!0){if(Ue=J.getWireframeAttribute(se),Ue===void 0)return;We=2}let lt=se.drawRange,vt=se.attributes.position,Ve=lt.start*We,xt=(lt.start+lt.count)*We;De!==null&&(Ve=Math.max(Ve,De.start*We),xt=Math.min(xt,(De.start+De.count)*We)),Ue!==null?(Ve=Math.max(Ve,0),xt=Math.min(xt,Ue.count)):vt!=null&&(Ve=Math.max(Ve,0),xt=Math.min(xt,vt.count));let qt=xt-Ve;if(qt<0||qt===1/0)return;Ee.setup(ee,K,Ie,se,Ue);let Nt,It=ae;if(Ue!==null&&(Nt=D.get(Ue),It=Re,It.setIndex(Nt)),ee.isMesh)K.wireframe===!0?(xe.setLineWidth(K.wireframeLinewidth*ke()),It.setMode(G.LINES)):It.setMode(G.TRIANGLES);else if(ee.isLine){let Tn=K.linewidth;Tn===void 0&&(Tn=1),xe.setLineWidth(Tn*ke()),ee.isLineSegments?It.setMode(G.LINES):ee.isLineLoop?It.setMode(G.LINE_LOOP):It.setMode(G.LINE_STRIP)}else ee.isPoints?It.setMode(G.POINTS):ee.isSprite&&It.setMode(G.TRIANGLES);if(ee.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))It.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Tn=ee._multiDrawStarts,Ge=ee._multiDrawCounts,zn=ee._multiDrawCount,St=Ue?D.get(Ue).bytesPerElement:1,sr=Oe.get(K).currentProgram.getUniforms();for(let An=0;An<zn;An++)sr.setValue(G,"_gl_DrawID",An),It.render(Tn[An]/St,Ge[An])}else if(ee.isInstancedMesh)It.renderInstances(Ve,qt,ee.count);else if(se.isInstancedBufferGeometry){let Tn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ge=Math.min(se.instanceCount,Tn);It.renderInstances(Ve,qt,Ge)}else It.render(Ve,qt)};function uf(N,Z,se,K){R!==null&&N.isNodeMaterial&&R.setObject(K,N),te===!0&&fe.setState(N,se,!1),N.transparent===!0&&N.side===gt&&N.forceSinglePass===!1?(N.side=On,N.needsUpdate=!0,So(N,Z,K),N.side=Bi,N.needsUpdate=!0,So(N,Z,K),N.side=gt):So(N,Z,K)}this.compile=function(N,Z,se=null){se===null&&(se=N),R!==null&&R.renderStart(N,Z,se),b=ue.get(se),b.init(Z),w.push(b),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),N!==se&&N.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),Ne=this.localClippingEnabled,te=fe.init(this.clippingPlanes,Ne),te===!0&&fe.setGlobalState(this.clippingPlanes,Z),R!==null&&Ce.render(b.state.shadowsArray,se,Z);let K=new Set;return N.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let De=ee.material;if(De)if(Array.isArray(De))for(let Be=0;Be<De.length;Be++){let Ie=De[Be];uf(Ie,se,Z,ee),K.add(Ie)}else uf(De,se,Z,ee),K.add(De)}),b=w.pop(),R!==null&&R.renderEnd(),K},this.compileAsync=function(N,Z,se=null){let K=this.compile(N,Z,se);return new Promise(ee=>{function De(){if(K.forEach(function(Be){let Ue=Oe.get(Be).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(Be)}),K.size===0){ee(N);return}setTimeout(De,10)}qe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let hh=null;function x0(N){hh&&hh(N)}function ff(){ir.stop()}function df(){ir.start()}let ir=new op;ir.setAnimationLoop(x0),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(N){hh=N,Me.setAnimationLoop(N),N===null?ir.stop():ir.start()},Me.addEventListener("sessionstart",ff),Me.addEventListener("sessionend",df),this.render=function(N,Z){if(Z!==void 0&&Z.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(N,Z);let se=Me.enabled===!0&&Me.isPresenting===!0,K=T!==null&&(U===null||se)&&T.begin(C,U);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Z),Z=Me.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,Z,U),b=ue.get(N,w.length),b.init(Z),b.state.textureUnits=He.getTextureUnits(),w.push(b),Ae.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?ve.setFromArrayCamera(Z):ge.setFromProjectionMatrix(Ae,fi,Z.reversedDepth),Ne=this.localClippingEnabled,te=fe.init(this.clippingPlanes,Ne),M=Le.get(N,v.length),M.init(),v.push(M),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Be=C.xr.getDepthSensingMesh();Be!==null&&uh(Be,Z,-1/0,C.sortObjects)}uh(N,Z,0,C.sortObjects),M.finish(),R!==null&&R.updateLights(b.state.lightsArray),C.sortObjects===!0&&M.sort(_e,Q),we=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,we&&W.addToRenderList(M,N),this.info.autoReset===!0&&this.info.reset(),te===!0&&fe.beginShadows();let ee=b.state.shadowsArray;if(Ce.render(ee,N,Z),te===!0&&fe.endShadows(),(K&&T.hasRenderPass())===!1){let Be=M.opaque,Ie=M.transmissive;if(b.setupLights(),Z.isArrayCamera){let Ue=Z.cameras;if(Ie.length>0)for(let We=0,lt=Ue.length;We<lt;We++){let vt=Ue[We];mf(Be,Ie,N,vt)}we&&W.render(N);for(let We=0,lt=Ue.length;We<lt;We++){let vt=Ue[We];pf(M,N,vt,vt.viewport)}}else Ie.length>0&&mf(Be,Ie,N,Z),we&&W.render(N),pf(M,N,Z)}U!==null&&F===0&&(He.updateMultisampleRenderTarget(U),He.updateRenderTargetMipmap(U)),K&&T.end(C),N.isScene===!0&&N.onAfterRender(C,N,Z),Ee.resetDefaultState(),z=-1,O=null,w.pop(),w.length>0?(b=w[w.length-1],He.setTextureUnits(b.state.textureUnits),te===!0&&fe.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,R!==null&&R.renderEnd()};function uh(N,Z,se,K){if(N.visible===!1)return;if(N.layers.test(Z.layers)){if(N.isGroup)se=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Z);else if(N.isLight)b.pushLight(N),N.castShadow&&b.pushShadow(N);else if(N.isSprite){let Be=Z.isArrayCamera?ve:ge;if(!N.frustumCulled||N.intersectsFrustum(Be)){K&&Y.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ae);let Ie=ye.update(N),Ue=N.material;Ue.visible&&M.push(N,Ie,Ue,se,Y.z,null,Z)}}else if(N.isMesh||N.isLine||N.isPoints){let Be=Z.isArrayCamera?ve:ge;if(!N.frustumCulled||N.intersectsFrustum(Be)){let Ie=ye.update(N),Ue=N.material;if(K&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Y.copy(N.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Y.copy(Ie.boundingSphere.center)),Y.applyMatrix4(N.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ue)){let We=Ie.groups;for(let lt=0,vt=We.length;lt<vt;lt++){let Ve=We[lt],xt=Ue[Ve.materialIndex];xt&&xt.visible&&M.push(N,Ie,xt,se,Y.z,Ve,Z)}}else Ue.visible&&M.push(N,Ie,Ue,se,Y.z,null,Z)}}}let De=N.children;for(let Be=0,Ie=De.length;Be<Ie;Be++)uh(De[Be],Z,se,K)}function pf(N,Z,se,K){let{opaque:ee,transmissive:De,transparent:Be}=N;b.setupLightsView(se),te===!0&&fe.setGlobalState(C.clippingPlanes,se),K&&xe.viewport(q.copy(K)),ee.length>0&&Oa(ee,Z,se),De.length>0&&Oa(De,Z,se),Be.length>0&&Oa(Be,Z,se),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function mf(N,Z,se,K){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let Ve=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new Et(1,1,{generateMipmaps:!0,type:Ve?yn:Rn,minFilter:Wt,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let De=b.state.transmissionRenderTarget[K.id],Be=K.viewport||q;De.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);let Ie=C.getRenderTarget(),Ue=C.getActiveCubeFace(),We=C.getActiveMipmapLevel();C.setRenderTarget(De),C.getClearColor(H),ie=C.getClearAlpha(),ie<1&&C.setClearColor(16777215,.5),C.clear(),we&&W.render(se);let lt=C.toneMapping;C.toneMapping=Gi;let vt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),te===!0&&fe.setGlobalState(C.clippingPlanes,K),Oa(N,se,K),He.updateMultisampleRenderTarget(De),He.updateRenderTargetMipmap(De),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let xt=0,qt=Z.length;xt<qt;xt++){let Nt=Z[xt],{object:It,geometry:Tn,material:Ge,group:zn}=Nt;if(Ge.side===gt&&It.layers.test(K.layers)){let St=Ge.side;Ge.side=On,Ge.needsUpdate=!0,gf(It,se,K,Tn,Ge,zn),Ge.side=St,Ge.needsUpdate=!0,Ve=!0}}Ve===!0&&(He.updateMultisampleRenderTarget(De),He.updateRenderTargetMipmap(De))}C.setRenderTarget(Ie,Ue,We),C.setClearColor(H,ie),vt!==void 0&&(K.viewport=vt),C.toneMapping=lt}function Oa(N,Z,se){let K=Z.isScene===!0?Z.overrideMaterial:null;for(let ee=0,De=N.length;ee<De;ee++){let Be=N[ee],{object:Ie,geometry:Ue,group:We}=Be,lt=Be.material;lt.allowOverride===!0&&K!==null&&(lt=K),Ie.layers.test(se.layers)&&gf(Ie,Z,se,Ue,lt,We)}}function gf(N,Z,se,K,ee,De){R!==null&&ee.isNodeMaterial&&R.setObject(N,ee),N.onBeforeRender(C,Z,se,K,ee,De),N.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ee.onBeforeRender(C,Z,se,K,N,De),ee.transparent===!0&&ee.side===gt&&ee.forceSinglePass===!1?(ee.side=On,ee.needsUpdate=!0,C.renderBufferDirect(se,Z,K,ee,N,De),ee.side=Bi,ee.needsUpdate=!0,C.renderBufferDirect(se,Z,K,ee,N,De),ee.side=gt):C.renderBufferDirect(se,Z,K,ee,N,De),N.onAfterRender(C,Z,se,K,ee,De)}function vf(N){let Z=0;for(let se of N)se.texture!==null&&Z++;return Z}function So(N,Z,se){Z.isScene!==!0&&(Z=re);let K=Oe.get(N),ee=b.state.lights,De=b.state.shadowsArray,Be=ee.state.version,Ie=ce.getParameters(N,ee.state,De,Z,se,b.state.lightProbeGridArray),Ue=ce.getProgramCacheKey(Ie),We=K.programs;K.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Z.environment:null,K.fog=Z.fog;let lt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;K.envMap=k.get(N.envMap||K.environment,lt),K.envMapRotation=K.environment!==null&&N.envMap===null?Z.environmentRotation:N.envMapRotation,We===void 0&&(N.addEventListener("dispose",At),We=new Map,K.programs=We,K.programVariants=new Map);let vt=We.get(Ue);if(vt!==void 0){if(K.currentProgram===vt&&K.lightsStateVersion===Be)return yf(N,Ie),vt}else Ie.uniforms=ce.getUniforms(N),R!==null&&N.isNodeMaterial&&R.build(N,se,Ie),N.onBeforeCompile(Ie,C),vt=ce.acquireProgram(Ie,Ue),We.set(Ue,vt),K.uniforms=Ie.uniforms;let Ve=K.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ve.clippingPlanes=fe.uniform),yf(N,Ie),K.needsLights=M0(N),K.lightsStateVersion=Be,K.needsLights&&(Ve.ambientLightColor.value=ee.state.ambient,Ve.lightProbe.value=ee.state.probe,Ve.sunLights.value=ee.state.sun,Ve.sunLightShadows.value=ee.state.sunShadow,Ve.directionalLights.value=ee.state.directional,Ve.directionalLightShadows.value=ee.state.directionalShadow,Ve.spotLights.value=ee.state.spot,Ve.spotLightShadows.value=ee.state.spotShadow,Ve.rectAreaLights.value=ee.state.rectArea,Ve.ltc_1.value=ee.state.rectAreaLTC1,Ve.ltc_2.value=ee.state.rectAreaLTC2,Ve.pointLights.value=ee.state.point,Ve.pointLightShadows.value=ee.state.pointShadow,Ve.hemisphereLights.value=ee.state.hemi,Ve.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ve.sunShadowCascade.value=ee.state.sunShadowCascade,Ve.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ee.state.spotLightMatrix,Ve.spotLightMap.value=ee.state.spotLightMap,Ve.pointShadowMatrix.value=ee.state.pointShadowMatrix),K.numLightProbeGrids=vf(b.state.lightProbeGridArray),K.currentProgram=vt,K.uniformsList=null,vt}function y0(N,Z,se,K,ee){let De=Oe.get(N),Be=De.currentProgram.id+","+K+","+ee,Ie=De.programVariants.get(Be);return Ie===void 0?(Ie=So(N,Z,se),De.programVariants.set(Be,Ie)):(De.currentProgram=Ie,De.uniformsList=null,De.outputColorSpace=K,De.toneMapping=ee),Ie}function xf(N){if(N.uniformsList===null){let Z=N.currentProgram.getUniforms();N.uniformsList=so.seqWithValue(Z.seq,N.uniforms)}return N.uniformsList}function yf(N,Z){let se=Oe.get(N);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function _0(N,Z,se,K,ee){Z.isScene!==!0&&(Z=re),He.resetTextureUnits();let De=Z.fog,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?Z.environment:null,Ie=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:yt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,We=k.get(K.envMap||Be,Ue),lt=K.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,vt=!!se.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ve=!!se.morphAttributes.position,xt=!!se.morphAttributes.normal,qt=!!se.morphAttributes.color,Nt=Gi;K.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Nt=C.toneMapping);let It=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Tn=It!==void 0?It.length:0,Ge=Oe.get(K),zn=b.state.lights;if(te===!0&&(Ne===!0||N!==O)){let kt=N===O&&K.id===z;fe.setState(K,N,kt)}let St=!1,sr=!1;K.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==zn.state.version||ee.isBatchedMesh&&Ge.batching===!1||!ee.isBatchedMesh&&Ge.batching===!0||ee.isBatchedMesh&&Ge.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ge.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ge.instancing===!1||!ee.isInstancedMesh&&Ge.instancing===!0||ee.isSkinnedMesh&&Ge.skinning===!1||!ee.isSkinnedMesh&&Ge.skinning===!0||ee.isInstancedMesh&&Ge.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ge.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ge.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ge.instancingMorph===!1&&ee.morphTexture!==null||Ge.envMap!==We||K.fog===!0&&Ge.fog!==De||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==fe.numPlanes||Ge.numIntersection!==fe.numIntersection)||Ge.vertexAlphas!==lt||Ge.vertexTangents!==vt||Ge.morphTargets!==Ve||Ge.morphNormals!==xt||Ge.morphColors!==qt||Ge.morphTargetsCount!==Tn||Ge.numLightProbeGrids!==vf(b.state.lightProbeGridArray)?St=!0:(Ge.outputColorSpace!==Ie||Ge.toneMapping!==Nt)&&(sr=!0):(St=!0,Ge.__version=K.version);let An=Ge.currentProgram;(St===!0||sr===!0)&&(An=sr===!0?y0(K,Z,ee,Ie,Nt):So(K,Z,ee),R&&K.isNodeMaterial&&R.onUpdateProgram(K,An,Ge));let Ba=!1,Is=!1,rr=!1,Mt=An.getUniforms(),gn=Ge.uniforms;if(xe.useProgram(An.program)&&(Ba=!0,Is=!0,rr=!0),K.id!==z&&(z=K.id,Is=!0),Ba||O!==N){xe.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Mt.setValue(G,"projectionMatrix",N.projectionMatrix),Mt.setValue(G,"viewMatrix",N.matrixWorldInverse);let an=Mt.map.cameraPosition;an!==void 0&&an.setValue(G,V.setFromMatrixPosition(N.matrixWorld)),Se.logarithmicDepthBuffer&&Mt.setValue(G,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Mt.setValue(G,"isOrthographic",N.isOrthographicCamera===!0),O!==N&&(O=N,Is=!0,rr=!0)}if(Ge.needsLights&&(zn.state.sunShadowMap.length>0&&Mt.setValue(G,"sunShadowMap",zn.state.sunShadowMap,He),zn.state.directionalShadowMap.length>0&&Mt.setValue(G,"directionalShadowMap",zn.state.directionalShadowMap,He),zn.state.spotShadowMap.length>0&&Mt.setValue(G,"spotShadowMap",zn.state.spotShadowMap,He),zn.state.pointShadowMap.length>0&&Mt.setValue(G,"pointShadowMap",zn.state.pointShadowMap,He)),ee.isSkinnedMesh){Mt.setOptional(G,ee,"bindMatrix"),Mt.setOptional(G,ee,"bindMatrixInverse");let kt=ee.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Mt.setValue(G,"boneTexture",kt.boneTexture,He))}ee.isBatchedMesh&&(Mt.setOptional(G,ee,"batchingTexture"),Mt.setValue(G,"batchingTexture",ee._matricesTexture,He),Mt.setOptional(G,ee,"batchingIdTexture"),Mt.setValue(G,"batchingIdTexture",ee._indirectTexture,He),Mt.setOptional(G,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Mt.setValue(G,"batchingColorTexture",ee._colorsTexture,He));let bi=se.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&de.update(ee,se,An),(Is||Ge.receiveShadow!==ee.receiveShadow)&&(Ge.receiveShadow=ee.receiveShadow,Mt.setValue(G,"receiveShadow",ee.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&Z.environment!==null&&(gn.envMapIntensity.value=Z.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=a2()),Is){if(Mt.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights&&b0(gn,rr),De&&K.fog===!0&&be.refreshFogUniforms(gn,De),be.refreshMaterialUniforms(gn,K,oe,le,b.state.transmissionRenderTarget[N.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let kt=y,an=0;for(let ss of b.state.lightProbeGridArray)ss.texture!==null&&(kt.textures[an]=ss.texture,kt.min[an]=ss.boundingBox.min,kt.max[an]=ss.boundingBox.max,kt.resolution[an]=ss.resolution,an++);for(let ss in kt)kt[ss].length=an;gn.probesSH.value=kt.textures,gn.probesMin.value=kt.min,gn.probesMax.value=kt.max,gn.probesResolution.value=kt.resolution}so.upload(G,xf(Ge),gn,He)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(so.upload(G,xf(Ge),gn,He),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Mt.setValue(G,"center",ee.center),Mt.setValue(G,"modelViewMatrix",ee.modelViewMatrix),Mt.setValue(G,"normalMatrix",ee.normalMatrix),Mt.setValue(G,"modelMatrix",ee.matrixWorld),K.uniformsGroups!==void 0){let kt=K.uniformsGroups;for(let an=0,ss=kt.length;an<ss;an++){let bf=kt[an];Ye.update(bf,An),Ye.bind(bf,An)}}return An}function b0(N,Z){N.ambientLightColor.needsUpdate=Z,N.lightProbe.needsUpdate=Z,N.sunLights.needsUpdate=Z,N.sunLightShadows.needsUpdate=Z,N.directionalLights.needsUpdate=Z,N.directionalLightShadows.needsUpdate=Z,N.pointLights.needsUpdate=Z,N.pointLightShadows.needsUpdate=Z,N.spotLights.needsUpdate=Z,N.spotLightShadows.needsUpdate=Z,N.rectAreaLights.needsUpdate=Z,N.hemisphereLights.needsUpdate=Z}function M0(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(N,Z,se){let K=Oe.get(N);K.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Oe.get(N.texture).__webglTexture=Z,Oe.get(N.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:se,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Z){let se=Oe.get(N);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(N,Z=0,se=0){U=N,L=Z,F=se;let K=null,ee=!1,De=!1;if(N){let Ie=Oe.get(N);if(Ie.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(G.FRAMEBUFFER,Ie.__webglFramebuffer),q.copy(N.viewport),$.copy(N.scissor),ne=N.scissorTest,xe.viewport(q),xe.scissor($),xe.setScissorTest(ne),z=-1;return}else if(Ie.__webglFramebuffer===void 0)He.setupRenderTarget(N);else if(Ie.__hasExternalTextures)He.rebindTextures(N,Oe.get(N.texture).__webglTexture,Oe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let lt=N.depthTexture;if(Ie.__boundDepthTexture!==lt){if(lt!==null&&Oe.has(lt)&&(N.width!==lt.image.width||N.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(N)}}let Ue=N.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(De=!0);let We=Oe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(We[Z])?K=We[Z][se]:K=We[Z],ee=!0):N.samples>0&&He.useMultisampledRTT(N)===!1?K=Oe.get(N).__webglMultisampledFramebuffer:Array.isArray(We)?K=We[se]:K=We,q.copy(N.viewport),$.copy(N.scissor),ne=N.scissorTest}else q.copy(j).multiplyScalar(oe).floor(),$.copy(me).multiplyScalar(oe).floor(),ne=pe;if(se!==0&&(K=A),xe.bindFramebuffer(G.FRAMEBUFFER,K)&&xe.drawBuffers(N,K),xe.viewport(q),xe.scissor($),xe.setScissorTest(ne),ee){let Ie=Oe.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ie.__webglTexture,se)}else if(De){let Ie=Z;for(let Ue=0;Ue<N.textures.length;Ue++){let We=Oe.get(N.textures[Ue]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ue,We.__webglTexture,se,Ie)}}else if(N!==null&&se!==0){let Ie=Oe.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ie.__webglTexture,se)}z=-1};function _f(N){let Z=Oe.get(N);return(Z.__readFormat!==N.format||Z.__readType!==N.type)&&(Z.__readFormat=N.format,Z.__readType=N.type,Z.__formatReadable=Se.textureFormatReadable(N.format),Z.__typeReadable=Se.textureTypeReadable(N.type)),Z}this.readRenderTargetPixels=function(N,Z,se,K,ee,De,Be,Ie=0){if(!(N&&N.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Oe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){xe.bindFramebuffer(G.FRAMEBUFFER,Ue);try{let We=N.textures[Ie],lt=We.format,vt=We.type;N.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let Ve=_f(We);if(Ve.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=N.width-K&&se>=0&&se<=N.height-ee&&G.readPixels(Z,se,K,ee,Te.convert(lt),Te.convert(vt),De)}finally{let We=U!==null?Oe.get(U).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(N,Z,se,K,ee,De,Be,Ie=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Oe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(Z>=0&&Z<=N.width-K&&se>=0&&se<=N.height-ee){xe.bindFramebuffer(G.FRAMEBUFFER,Ue);let We=N.textures[Ie],lt=We.format,vt=We.type;N.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let Ve=_f(We);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,xt),G.bufferData(G.PIXEL_PACK_BUFFER,De.byteLength,G.STREAM_READ),G.readPixels(Z,se,K,ee,Te.convert(lt),Te.convert(vt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let qt=U!==null?Oe.get(U).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,qt);let Nt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Dd(G,Nt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,xt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,De),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(xt),G.deleteSync(Nt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Z=null,se=0){let K=Math.pow(2,-se),ee=Math.floor(N.image.width*K),De=Math.floor(N.image.height*K),Be=Z!==null?Z.x:0,Ie=Z!==null?Z.y:0;He.setTexture2D(N,0),G.copyTexSubImage2D(G.TEXTURE_2D,se,0,0,Be,Ie,ee,De),xe.unbindTexture()},this.copyTextureToTexture=function(N,Z,se=null,K=null,ee=0,De=0){let Be,Ie,Ue,We,lt,vt,Ve,xt,qt,Nt=N.isCompressedTexture?N.mipmaps[De]:N.image;if(se!==null)Be=se.max.x-se.min.x,Ie=se.max.y-se.min.y,Ue=se.isBox3?se.max.z-se.min.z:1,We=se.min.x,lt=se.min.y,vt=se.isBox3?se.min.z:0;else{let Mt=Math.pow(2,-ee);Be=Math.floor(Nt.width*Mt),Ie=Math.floor(Nt.height*Mt),N.isDataArrayTexture?Ue=Nt.depth:N.isData3DTexture?Ue=Math.floor(Nt.depth*Mt):Ue=1,We=0,lt=0,vt=0}K!==null?(Ve=K.x,xt=K.y,qt=K.z):(Ve=0,xt=0,qt=0);let It=Te.convert(Z.format),Tn=Te.convert(Z.type),Ge;Z.isData3DTexture?(He.setTexture3D(Z,0),Ge=G.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(He.setTexture2DArray(Z,0),Ge=G.TEXTURE_2D_ARRAY):(He.setTexture2D(Z,0),Ge=G.TEXTURE_2D),xe.activeTexture(G.TEXTURE0),xe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),xe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),xe.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);let zn=xe.getParameter(G.UNPACK_ROW_LENGTH),St=xe.getParameter(G.UNPACK_IMAGE_HEIGHT),sr=xe.getParameter(G.UNPACK_SKIP_PIXELS),An=xe.getParameter(G.UNPACK_SKIP_ROWS),Ba=xe.getParameter(G.UNPACK_SKIP_IMAGES);xe.pixelStorei(G.UNPACK_ROW_LENGTH,Nt.width),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Nt.height),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,We),xe.pixelStorei(G.UNPACK_SKIP_ROWS,lt),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,vt);let Is=N.isDataArrayTexture||N.isData3DTexture,rr=Z.isDataArrayTexture||Z.isData3DTexture;if(N.isDepthTexture){let Mt=Oe.get(N),gn=Oe.get(Z),bi=Oe.get(Mt.__renderTarget),kt=Oe.get(gn.__renderTarget);xe.bindFramebuffer(G.READ_FRAMEBUFFER,bi.__webglFramebuffer),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let an=0;an<Ue;an++)Is&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(N).__webglTexture,ee,vt+an),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(Z).__webglTexture,De,qt+an)),G.blitFramebuffer(We,lt,We+Be,lt+Ie,Ve,xt,Ve+Be,xt+Ie,G.DEPTH_BUFFER_BIT,G.NEAREST);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ee!==0||N.isRenderTargetTexture||Oe.has(N)){let Mt=Oe.get(N),gn=Oe.get(Z);xe.bindFramebuffer(G.READ_FRAMEBUFFER,E),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,I);for(let bi=0;bi<Ue;bi++)Is?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mt.__webglTexture,ee,vt+bi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mt.__webglTexture,ee),rr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gn.__webglTexture,De,qt+bi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gn.__webglTexture,De),ee!==0?G.blitFramebuffer(We,lt,We+Be,lt+Ie,Ve,xt,Ve+Be,xt+Ie,G.COLOR_BUFFER_BIT,G.NEAREST):rr?G.copyTexSubImage3D(Ge,De,Ve,xt,qt+bi,We,lt,Be,Ie):G.copyTexSubImage2D(Ge,De,Ve,xt,We,lt,Be,Ie);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else rr?N.isDataTexture||N.isData3DTexture?G.texSubImage3D(Ge,De,Ve,xt,qt,Be,Ie,Ue,It,Tn,Nt.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(Ge,De,Ve,xt,qt,Be,Ie,Ue,It,Nt.data):G.texSubImage3D(Ge,De,Ve,xt,qt,Be,Ie,Ue,It,Tn,Nt):N.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,De,Ve,xt,Be,Ie,It,Tn,Nt.data):N.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,De,Ve,xt,Nt.width,Nt.height,It,Nt.data):G.texSubImage2D(G.TEXTURE_2D,De,Ve,xt,Be,Ie,It,Tn,Nt);xe.pixelStorei(G.UNPACK_ROW_LENGTH,zn),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,St),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,sr),xe.pixelStorei(G.UNPACK_SKIP_ROWS,An),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,Ba),De===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&G.generateMipmap(Ge),xe.unbindTexture()},this.initRenderTarget=function(N){Oe.get(N).__webglFramebuffer===void 0&&He.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?He.setTextureCube(N,0):N.isData3DTexture?He.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?He.setTexture2DArray(N,0):He.setTexture2D(N,0),xe.unbindTexture()},this.resetState=function(){L=0,F=0,U=null,xe.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};function _t(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,i|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function l2(i=1024){let e=new Uint8Array(i*i),t=_t(929225),n=(o,a,h)=>{let c=(o+i)%i+(a+i)%i*i;e[c]=Math.min(255,e[c]+h)};function s(o,a,h,c,f,u){let l=Math.ceil(1.5*h),p=Math.cos(u),g=Math.sin(u),_=h>2.9;for(let d=-l;d<=l;d++)for(let m=-l;m<=l;m++){let x=o+m-Math.floor(o),S=a+d-Math.floor(a),y=(x*p+S*g)/h,M=(x*g-S*p)/(f*h),b=y*y+M*M;if(b>1.64)continue;let v=Math.exp(-2.14*b);_&&(v=.37*v+.446*Math.exp(-18*(b-.62)**2)),n(Math.floor(o)-m,Math.floor(a)-d,v*c)}}for(let o=0;o<16500;o++){let a=t()*i,h=t()*i,c=t()**6;s(a,h,.68+2.02*c,38+t()**3*187,.61+.39*t(),6.283*t())}for(let o=0;o<653;o++){let a=t()*i,h=t()*i,c=1.83+6.1*t()**3;s(a,h,c,43+92*t(),.71+.29*t(),6.283*t());for(let f=0;f<6;f++)s(a+(t()-.5)*c*5,h+(t()-.5)*c*5,1.07,51+t()*111,.781,1)}let r=new Ft(e,i,i,_n);return r.generateMipmaps=!0,r.minFilter=Wt,r.magFilter=ft,r.wrapS=r.wrapT=Ot,r.needsUpdate=!0,r}var vp=`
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
`,xp=`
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
`;function yp(){return{solarDisc:{value:new Ke},warmth:{value:0},lensDepth:{value:null},cloudMask:{value:null},lensTexture:{value:l2()}}}var oo=new B;function _p(i,e,t,n,s){let r=i.solarDisc.value,o=e.sunward.value;oo.copy(o).transformDirection(t.matrixWorldInverse);let a=Math.max(0,Math.min(1,(o.y+.012)/.069));if(r.set(.5,.5,0,0),i.lensDepth.value=n,i.cloudMask.value=s,i.warmth.value=e.climate.value.z,oo.z>=-.05||a<=0)return;let h=-.5*t.projectionMatrix.elements[5]/oo.z,c=oo.x*h/t.aspect,f=oo.y*h,u=1-Pn.smoothstep(Math.max(Math.abs(c),Math.abs(f)),.38,.519),l=Pn.smoothstep(-oo.z,.68,.969);r.set(c+.5,f+.5,a*u*l,(.014+.005*e.climate.value.z)*h)}var c2=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,h2=`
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
}`;function bp(i,e){let t=1,n=0;for(;i>0;i=Math.floor(i/e))t/=e,n+=t*(i%e);return n}function Mp(i){let e=new ot,t=new ot,n=new ot,s=new B,r=new B,o=new hn,a=new B,h=new B,c=Array.from({length:2},()=>new Et(1,1,{...i,depthBuffer:!1})),f=Object.fromEntries(Object.entries({currentImage:null,previousImage:null,sceneDepth:null,reprojection:new ot,subject:new ot,cameraRange:new Je,focus:new Ke,enable:0,moving:0,boost:0}).map(([m,x])=>[m,{value:x}])),u=new tt(new Ct(2,2),new nt({vertexShader:c2,fragmentShader:h2,uniforms:f,depthTest:!1,depthWrite:!1}));u.frustumCulled=!1;let l=0,p=-1,g=0;function _(m,x,S){let y=l%12+1,M=m.projectionMatrix,b=x.height<930?1.86:1.59;M.elements[8]=(bp(y,2)-.5)*b/x.width,M.elements[9]=(bp(y,3)-.5)*b/x.height,m.projectionMatrixInverse.copy(M).invert(),S.jitter?.(l)}function d(m,x,S,y,M,b){let v=c[l&1],w=c[1-(l&1)],T=w.width!==S.width||w.height!==S.height;v.setSize(S.width,S.height);let C=x.position,P=o.angleTo(x.quaternion),R=r.distanceTo(C);e.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),f.enable.value=+(l>0&&!T&&Math.abs(p-y)<.124&&Math.abs(g-x.fov)<5&&R<22&&P<.27),f.moving.value=Math.min(1,R*3.3+P*86);let A=x.matrixWorld,E=x.projectionMatrixInverse;f.reprojection.value.copy(t).multiply(A).multiply(E),h.subVectors(s,M),n.makeTranslation(h),f.subject.value.copy(t).multiply(n).multiply(A).multiply(E),f.currentImage.value=S.texture,f.previousImage.value=w.texture,f.sceneDepth.value=S.depthTexture,f.cameraRange.value.set(x.near,x.far),f.boost.value=b,a.copy(M),a.y+=1,a.applyMatrix4(x.matrixWorldInverse);let I=-a.z;return a.applyMatrix4(x.projectionMatrix),f.focus.value.set(a.x*.5+.5,a.y*.5+.5,I,I>.1?1.05*x.projectionMatrix.elements[5]/I:0),m.setRenderTarget(v),m.render(u,x),r.copy(C),o.copy(x.quaternion),g=x.fov,p=y,t.copy(e),s.copy(M),l++,x.updateProjectionMatrix(),v}return{begin:_,filter:d}}var wp=`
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
`,xa=new B;function Sp(){return{emergence:{value:new Ke},lightFan:{value:new B}}}function Tp(i,e,t,n){let s=e?.cloud,r=i.emergence.value;if(!s||e.film!=null){r.set(0,0,0,0);return}let o=t.sunward.value,a=Pn.smoothstep(o.y,-.007,.096),h=Math.min(1,a*1.45);if(r.set(s.inside*(.63+.37*a),s.light*h,s.edge*h,s.age),r.y<.001)return;xa.copy(o).transformDirection(n.matrixWorldInverse);let c=.5*n.projectionMatrix.elements[5]/Math.max(.3,-xa.z),f=xa.x*c/n.aspect,u=xa.y*c,l=Math.max(1,Math.abs(f)/.78,Math.abs(u)/.749);f/=l,u/=l;let p=Pn.smoothstep(-xa.z,-.12,.97);i.lightFan.value.set(.5+f,.5+u*p+.764*(1-p),p)}var u2="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",f2=`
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
}`,d2=`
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
}`,Ap=`
${xp}
${wp}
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
}`;function Ep(i){let e=new Lc({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new Kr,n=new Kr,s=new vn(56,1,.12,24e3);t.fog=new Vo(11589358,46e-5);let r=new ia(16773075,2.4);r.position.set(-.52,.63,-.52);let o=new ta(16775666,10070698,2);t.add(o,r);let a={type:e.extensions.has("EXT_color_buffer_float")?yn:Rn},h=Mp(a),c=new Et(2,2,{...a,depthTexture:new xn(2,2)}),f=new Et(2,2,{...a,depthBuffer:!1}),u=new Et(1,1,{...a,depthBuffer:!1}),[l,p,g,_]=Array.from({length:4},()=>new Et(2,2,{...a,depthBuffer:!1})),d=Object.fromEntries(Object.entries({original:c.texture,inputTex:null,blurred:p.texture,wide:_.texture,backplate:u.texture,boost:0,pulse:0,at:0,aspect:1,lens:new Je,slip:new B(0,0,1),stepSize:new Je,first:0,focus:new Je,delta:new Je}).map(([A,E])=>[A,{value:E}]));Object.assign(d,yp(),Sp());let m=new Ct(2,2),x=A=>{let E=new tt(m,new nt({uniforms:d,vertexShader:A===Ap?vp:u2,fragmentShader:A,depthTest:!1,depthWrite:!1}));return E.frustumCulled=!1,E},S=x(f2),y=x(d2),M=x(Ap),b=1;function v(A){b=A;let E=innerWidth/innerHeight,I=Math.min(Math.max(innerWidth*innerHeight<55e4?1.14:.8,devicePixelRatio*[.82,1.21,1.5][A]),Math.sqrt([144e4,8294400,10485760][A]/(innerWidth*innerHeight))),L=Math.round(innerWidth*I),F=Math.round(innerHeight*I);e.setSize(L,F,!1),c.setSize(L,F);for(let U of[l,p,g,_])U.setSize(Math.ceil(L/(U===l||U===p?3:9)),Math.ceil(F/(U===l||U===p?3:9)));d.aspect.value=E,d.delta.value.set(1/L,1/F),s.aspect=E,s.updateProjectionMatrix()}function w(A,E,I,L,F=0){d.inputTex.value=A.texture,d.stepSize.value.set(I/E.width,L/E.height),d.first.value=F,e.setRenderTarget(E),e.render(S,s)}let T=new B,C=new Ze;function P(A,E,I,L,F,U){A.setHour(U?.hour,c.height);let z=A.light.uniforms;r.position.copy(z.uSun.value),r.color.set(16773075).multiply(C.setFromVector3(z.keyLight.value)),o.color.set(16775666).multiply(C.setFromVector3(z.skyFill.value)),o.groundColor.set(10070698).multiply(C.setFromVector3(z.skyFill.value)),L*=(U?.impact??1)*(.197+.803*(1-Pn.smoothstep(U?.burst??5,.137,.52))),F*=U?.impact??1;for(let ne of t.children)ne.userData.prepareShadow?.(e,s,b,E,z);t.userData.clipmap?.(s,b),t.userData.cloudShadows?.(e,s,b,E),t.userData.strata?.(s,b),t.userData.sunDepth?.draw(e,s,b,E),t.userData.grassShadow?.(e,s,b,E),t.userData.lake?.(e,s,c,A,b),h.begin(s,c,A),e.autoClear=!0,e.setRenderTarget(c),e.render(t,s),A.composite(e,s,c);let O=n.userData.condensation;O?.group.visible&&(f.setSize(c.width,c.height),e.initRenderTarget(f),e.copyTextureToTexture(c.texture,f.texture),O.texture.value=f.texture),e.autoClear=!1,e.setRenderTarget(c),e.render(n,s);let q=h.filter(e,s,c,E,I,L);d.original.value=q.texture,_p(d,z,s,c.depthTexture,A.coverage),Tp(d,U,z,s),w(q,l,1,0,1),w(l,p,0,1),w(p,g,1.7,0),w(g,_,0,1.7),T.copy(I),T.y+=.87,T.project(s),(!Number.isFinite(T.x)||Math.abs(T.x)+Math.abs(T.y)>1.3)&&T.set(0,0,0),d.focus.value.set(.5+T.x*.5,.5+T.y*.5),d.lens.value.set(U?.focusDistance||1,U?.aperture||0),d.lens.value.y>0&&(u.setSize(Math.ceil(c.width/4),Math.ceil(c.height/4)),e.setRenderTarget(u),e.render(y,s));let $=d.slip.value.set(0,0,1);U?.speed>6&&L>.04&&($.copy(U.v).transformDirection(s.matrixWorldInverse),$.z=-$.z),d.at.value=E,d.boost.value=L,d.pulse.value=F,e.setRenderTarget(null),e.render(M,s)}async function R(){let A=e.getRenderTarget(),E;try{e.setRenderTarget(c),E=Promise.all([e.compileAsync(t,s),e.compileAsync(n,s)]),f.setSize(c.width,c.height),e.initRenderTarget(f)}finally{e.setRenderTarget(A)}await E;let I=[];function L(F){F.visible||(I.push(F),F.visible=!0)}try{e.setRenderTarget(c),n.traverse(L),n.userData.condensation.texture.value=f.texture,e.render(n,s);for(let F of t.userData.wind.effects)L(F),e.render(F,s)}finally{for(let F of I)F.visible=!1;e.setRenderTarget(A)}}return{scene:t,fx:n,camera:s,resize:v,render:P,renderer:e,prepare:R}}var Pe=(i,e=0,t=1)=>i<e?e:i>t?t:i;function X(i,e,t){return t=Pe((t-i)/(e-i)),t*t*(3-2*t)}function Cp(i){let e=document.createElement("canvas");e.width=e.height=2304;let t=e.getContext("2d");return t.drawImage(i,0,0),t.getImageData(0,0,2304,2304).data}function p2(i){let e=new Float32Array(5308416);for(let t=0;t<e.length;){let n=0;for(let s=0;s<2304;s++,t++){let r=i[t]+256*i[t+e.length];n=n+(r>>1^-(r&1))&65535,e[t]=n*.05-80}}return e}function Rp(i){let e=p2(i["relief.bin"]),t=Cp(i["biomes.webp"]),n=Cp(i["sun.webp"]),s=h=>2304-Math.abs(Math.abs(h*.25+2304/2)%(2304*2)-2304);function r(h,c){let f=s(h),u=s(c),l=Math.min(f|0,2302),p=Math.min(u|0,2302),g=f-l,_=u-p,d=l+p*2304;return(e[d]*(1-g)+e[d+1]*g)*(1-_)+(e[d+2304]*(1-g)+e[d+2304+1]*g)*_}let o=(h,c)=>4*(Math.min(2303,Math.round(s(h)))+2304*Math.min(2303,Math.round(s(c))));function a(h,c){let f=r(h-3,c)-r(h+3,c),u=r(h,c-3)-r(h,c+3);return Math.sqrt(f*f+u*u)/6}return{assets:i,heights:e,height:r,slope:a,forest:(h,c)=>t[o(h,c)]/255,flower:(h,c)=>t[o(h,c)+1]/255,flowerHue:(h,c)=>t[o(h,c)+2]/255,shade:(h,c)=>{let f=o(h,c);return n[f]*(.43+.57*n[f+1]/255)/255},ground:(h,c)=>Math.max(0,r(h,c))}}async function Pp(i){let e=window.JIANYOU.assets,t={},n=Object.keys(e).filter(r=>/\.(webp|bin|avif|png)$/.test(r)),s=0;return await Promise.all(n.map(async r=>{let o=e[r];if(r.endsWith(".bin")){let a=await fetch(o);t[r]=new Uint8Array(await new Response(a.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}else{let a=new Image;a.src=o,await a.decode(),t[r]=a}i(++s/n.length)})),Rp(t)}var lo=14+10/60,Ip=1/75,ao=[[5.57,"\u7834\u6653"],[6.42,"\u671D\u971E"],[7.45,"\u6E05\u6668"],[12,"\u6B63\u5348"],[lo,"\u6674\u663C"],[17.63,"\u843D\u65E5"],[18.37,"\u66AE\u8272"],[22.5,"\u661F\u591C"]],qi=i=>(i%24+24)%24;function ya(i){let e=Math.round(qi(i)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}var Fc=i=>["\u5B50","\u4E11","\u5BC5","\u536F","\u8FB0","\u5DF3","\u5348","\u672A","\u7533","\u9149","\u620C","\u4EA5"][Math.floor(qi(i+1)/2)]+"\u65F6";function Lp(i){return(ao.find(([e])=>e>qi(i)+.049)||ao[0])[0]}function Ei(i,e=new B){let t=(qi(i)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Dp(){let i=new B,e=new B,t=new B,n=new B,s=new B,r=new B,o=new Ke,a=new B,h=Object.fromEntries(Object.entries({sunward:i,moonward:e,keyLight:n,skyFill:s,surfaceLight:r,uSun:t,climate:o,meridian:a}).map(([p,g])=>[p,{value:g}])),c=new B,f=new B,u=NaN;function l(p){if(p===u)return;u=p,Ei(p,i);let g=i.y;e.copy(i).negate();let _=1-X(-.129,-.053,g),d=_*Math.PI,m=i.x,x=i.z,S=Math.cos(d),y=Math.sin(d);t.set(S*m-y*x,0,y*m+S*x),t.y=Math.sqrt(g*g+.0159),t.normalize();let M=X(-.23,.346,g),b=X(.021,.457,g),v=X(-.267,-.012,g)*(1-X(.001,.39,g)),w=1-X(-.31,-.054,g);o.set(g,M,v,w);let T=p*Math.PI/12;a.set(Math.sin(T),Math.cos(T),X(-.044,.003,g));let C=X(-.54,.54,-i.x);n.set(1.18,.473,.235).lerp(c.set(1.077,.833,.581),X(-.043,.177,g)).lerp(f.set(1,1,1),b),n.addScaledVector(c.set(.159,.043,-.037),v*C),n.multiplyScalar(X(-.109,.097,g)*(.91+.09*b)),n.addScaledVector(c.set(.095,.186,.341),w),n.multiplyScalar(.062+.938*Math.abs(2*_-1)),s.set(.095,.158,.282).lerp(c.set(.415,.41,.527),X(-.255,-.045,g)),s.lerp(f.set(.863,.744,.736),X(-.091,.13,g)).lerp(c.set(1,1,1),b),s.addScaledVector(c.set(.058,.033,-.023),v*C),s.addScaledVector(c.set(-.036,.032,.079),v*(1-C)),r.copy(s).multiplyScalar(.57).addScaledVector(n,.43)}return l(lo),{uniforms:h,update:l,get hour(){return u}}}var Ci=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate;
#endif
`;var Np=`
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
`;var Fp=`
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
`;function zp(i){let{data:e,width:t}=i.image,n=new Float64Array(4);function s(a,h,c){a=a*t-.5,h=h*t-.5,c=c*t-.5;let f=Math.floor(a),u=Math.floor(h),l=Math.floor(c);a-=f,h-=u,c-=l,f=(f%t+t)%t,u=(u%t+t)%t,l=(l%t+t)%t;let p=f===t-1?4-4*t:4,g=u===t-1?(1-t)*4*t:4*t,_=l===t-1?(1-t)*4*t*t:4*t*t,d=4*(f+t*(u+t*l));for(let m=0;m<4;m++){let x=d+m,S=(e[x]*(1-a)+e[x+p]*a)*(1-h)+(e[x+g]*(1-a)+e[x+p+g]*a)*h,y=(e[x+_]*(1-a)+e[x+p+_]*a)*(1-h)+(e[x+g+_]*(1-a)+e[x+p+g+_]*a)*h;n[m]=(S*(1-c)+y*c)/255}return n}function r(a,h,c,f,u){let l=(h-674)/889;if(l<-.11||l>1)return 0;let p=a-1500,g=c+2550,_=a-1.65*f,d=c+.482*f,[m,x,S,y]=s((_-1060)*138e-6,h*206e-6,(d-500)*138e-6),M=c+1147*(S-.493)-436*X(-70,1441,a),b=(1-X(1480**2,3890**2,p*p+g*g))*(1-X(-2940,-1009,M)),v=(1-X(-4420,-2910,c))*(1-X(.2,.71,l)),w=l+(y-.47)*.27+(.5-m)*.115;if(w<=0)return 0;let T=1-X(840,2200,Math.hypot(a-380,c+420)),C=X(-.03,.308,w+.191*S+.151*y-.182),P=b*(1-X(.213,.68,l))*(.25+.75*C),R=T*.157+.361*(1-X(0,.222,w))+.359*l*l+.152*X(-3390,-1480,c)*(1-C)+.064*X(-3130,-1420,c)*(1-X(-710,406,c)),A=m+.131*(S-.5)+.331*b+.411*v+.316*P-R-.657-.043*X(-1570,821,c),E=((a-112)/571)**2+((c-2617)/467)**2,I=(l-.49+.171*(y-.5))/.195;A=Math.max(A,.459+.411*(S-.5)+.255*(x-.54)-.536*E-.51*I*I);let L=-.707107*(a-2450+c+3250),F=.707107*(a-2450-c-3250),U=X(32,234,L)*(1-X(1310,2080,L))*(1-X(109,564,Math.abs(F)+148*(S-.48))),z=.17+.21*(x-.48)+.11*(y-.47)+.0049*(1208-h);A+=(Math.max(z-.045,Math.min(z+.147,A))-A)*U*X(824,1039,h);let O=((L+84)/242)**2+(F/320)**2;if(A=Math.min(A,.0062*(1066-h)+.584*O+.513*(x-.47)),A<-.27)return 0;let[q,$]=s(_*69e-5+y*.057,h*69e-5+y*.057,d*69e-5+y*.057);if(A+=.338*($-.486)+.182*(q-.5),A<.22){let[ne,H]=s(_*.00236+.1+q*.11,h*.00236+f*72e-5+q*.11,d*.00236+.4+q*.11);if(A+=.124*(H-.527)+.072*(ne-.5),u){let[,ie,,he]=s(_*.00671+ne*.09,h*.00671+ne*.09+f*.001,d*.00671+ne*.09+.1);A+=.044*(ie-.528)+.031*(he-.5)}}return X(.008,.149,A)*X(0,.13,w)*(1-X(.83,1,l))}function o(a,h,c,f,u){let l=(h-1530)/1450;if(l<=0||l>=1)return 0;let p=a-2.13*f,g=c+.659*f,_=X(1630,2870,Math.hypot(a-1500,c+2550)),[d,,m,x]=s(93e-6*p+.017,146e-6*h+.17,101e-6*g+.51),S=d+.22*x+.085*m-.824+.128*(_-1)+.022-.144*X(-2850,-860,c);if(S-=.36*(1-X(0,.231,l))+.257*l*l,S<-.231)return 0;let[y,M]=s(p*49e-5+d*.079,h*49e-5+d*.079,g*49e-5+d*.079);S+=.346*(M-.417)+.163*(y-.5);let b=.17*y+f*4e-4,[v,w,,T]=s(p*.00152+b,h*.00152+b,g*.00152+b);return S+=.114*(w-.52)+.071*(T-.5),u&&Math.abs(S)<.177&&(S+=.048*(s(p*.004731+v*.117,h*.004731+v*.117,g*.004731+v*.117)[1]-.57)),X(.024,.159,S)*X(0,.19,l)*(1-X(.666,1,l))}return(a,h,c,f=0,u=1)=>Math.max(r(a,h,c,f,u),o(a,h,c,f,u))}var ba=6.35,Ma=22,Iu=.052,zc=()=>({p:new B,t:0,power:0,vapor:0});function _a(i,e,t,n,s){return i.p.copy(e),i.t=t,i.power=n,i.vapor=s,i}function m2(){let i=Array.from({length:Math.ceil(ba/Iu)+3},zc),e=zc(),t=zc(),n=zc(),s=new B,r=new B,o=Array.from({length:Ma*4},()=>new Ke),a=new B,h=new B,c={vortexData:{value:o},vortexTotal:{value:0},vortexMin:{value:a},vortexMax:{value:h}},f=0,u=0,l=0,p=b=>i[(f+b)%i.length],g=(b,v,w,T)=>{f=(f+i.length-1)%i.length,u=Math.min(u+1,i.length),_a(p(0),b,v,w,T)},_=b=>b<0?t:b===0?e:p(b-1);function d(b,v,w){if(Math.max(b.power,v.power)<.007||w-v.t>ba+.23)return;let T=c.vortexTotal.value*4;s.subVectors(v.p,b.p);let C=s.lengthSq();C<5e-4||(o[T].set(b.p.x,b.p.y,b.p.z,w-b.t),o[T+1].set(s.x,s.y,s.z,b.t-v.t),o[T+2].set(1/C,b.power,v.power,Math.sqrt(C)),o[T+3].set(b.vapor,v.vapor,0,0),a.min(b.p).min(v.p),h.max(b.p).max(v.p),c.vortexTotal.value++)}let m=new Uint16Array(i.length+1),x=new Uint16Array(m.length),S=new Float64Array(m.length);function y(b,v,w){if(m[b]=v,S[b]=0,v<=b+1)return;let T=_(b),C=_(v);s.subVectors(C.p,T.p);let P=Math.max(1e-5,T.t-C.t),R=P/1.9,A=b+v>>1;for(let E=b+1;E<v;E++){let I=_(E),L=(T.t-I.t)/P;r.subVectors(I.p,T.p).addScaledVector(s,-L);let F=.27+(w-I.t)*.53,U=I.power-T.power-(C.power-T.power)*L,z=I.vapor-T.vapor-(C.vapor-T.vapor)*L,O=Math.max(I.power,T.power,C.power),q=Math.max(r.lengthSq()*Math.min(1,O*10)/(F*F),U*U*219,z*z*43*O);q>R&&(R=q,A=E)}x[b]=A,S[b]=R}function M(b,v,w,T,C,P,R=1){let A=b-n.t,E=w.length(),L=X(445,600,v.y)*(1-X(2970,3120,v.y))*X(13,81,E)*(.62+.38*T)*(C?1.093:1)*X(0,.16,R);if((P||A<0||A>.2)&&(u=0,f=0,l=b,_a(n,v,b,L,R),g(v,b,L,R)),A>0&&!P)for(;l+Iu<=b;){l+=Iu;let F=Pe((l-n.t)/A);r.lerpVectors(n.p,v,F),g(r,l,n.power+(L-n.power)*F,n.vapor+(R-n.vapor)*F)}for(_a(e,v,b,L,R),_a(n,v,b,L,R);u>0&&b-p(u-1).t>ba+.17;)u--;if(c.vortexTotal.value=0,a.setScalar(1e8),h.setScalar(-1e8),!L&&!p(0).power){let F=!1;for(let U=1;U<u;U++)if(p(U).power>.007){F=!0;break}if(!F)return}if(L>.01){let F=19+L*(57+E*.202);_a(t,v,b+F/Math.max(52,E),.001,R),t.p.addScaledVector(w,F/E),d(t,e,b)}if(u){y(0,u,b);for(let F=1+c.vortexTotal.value;F<Ma;F++){let U=1,z=-1;for(let $=0;$<u;$=m[$])S[$]>U&&(U=S[$],z=$);if(z<0)break;let O=x[z],q=m[z];y(z,O,b),y(O,q,b)}for(let F=0;F<u;F=m[F])d(_(F),_(m[F]),b)}a.addScalar(-92),h.addScalar(92)}return{advance:M,uniforms:c}}function Up(i){let e=m2(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},n=new B,s=new B,r=-1,o=-1,a=0,h=!1,c=0,f=0,u=0;function l(p){let{p:g,v:_,clock:d}=p,m=d-r,x=p.transit!==o||m<0||m>.218||s.distanceToSquared(g)>(4+m*383)**2;if(!x&&m<=0)return;s.copy(g),o=p.transit,r=d,x?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,a=0,h=!1,f=0,c=g.y):t.age+=m;let{x:S,y,z:M}=g,b=y>540&&y<3050,v=(R,A,E)=>i(S+R,y+A,M+E,d),w=0,T=0;if(b){w=v(0,0,0)*.38+(v(6,3,-3)+v(-6,-3,3))*.21+(v(-2,7,-4)+v(2,-7,4))*.1;let R=.5*(v(-7,-32,4)+v(7,-32,-4)),A=.49*v(0,-58,0)+.27*(v(9,-52,-7)+v(-9,-51,7));T=X(.01,.68,Math.max(w,v(0,16,0)*.73,R,v(0,-17,0),.61*A))}t.near+=(T-t.near)*(x?1:1-Math.exp(-m*(T>t.near?21:9.4))),e.advance(d,g,_,p.boost,p.paired||p.film!==null,x,t.near),t.density=w,t.inside+=(X(.016,.69,w)-t.inside)*(x?1:1-Math.exp(-m*(w>t.inside?7.7:13.4)));let C=_.y>7&&g.y>=u-.001;if(u=y,t.wind=Math.max(t.inside,.61*t.near)*X(10,150,p.speed),x)return;if(C&&w>.18?(a<.01&&(c=y),a+=m*(.17+.83*w)*Math.min(292,_.y),f=Math.max(f,_.y),a>23&&y-c>31&&(h=!0)):!C||!b?(a=f=0,h=!1):h||(a=Math.max(0,a-m*31)),h&&w<.28&&.25*v(0,13,0)+.26*v(2,29,1)+.24*v(-2,55,0)+.16*v(3,90,0)+.09*v(0,135,0)<.091&&w<.173){let A=X(-.007,.118,Ei(p.hour,n).y);A>.005&&t.age>2.6&&p.film===null&&!p.photo&&(t.age=0,t.strength=A*(.39+.61*X(8,131,f))*(.72+.28*X(23,121,a)),t.crossings++),a=f=0,h=!1}let P=t.age;t.light=t.strength*X(0,.079,P)*(1-X(.096,1.52,P))*Math.exp(-1.17*Math.max(0,P-.112)),t.edge=t.strength*X(0,.065,P)*(1-X(.074,.453,P))}return{state:t,advance:l,uniforms:e.uniforms,sample:i}}var kp=`
uniform vec4 vortexData[${4*Ma}];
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
  for(int i=0;i<${Ma};i++){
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
  float heal=1.-smoothstep(1.22,${ba},t);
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
`;function g2(){let t=231,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=new Uint8Array(884736*4);function r(l){let p=new Float32Array(884736),g=Float32Array.from({length:l*l*l},n),_=new Int32Array(96),d=new Int32Array(96),m=new Float32Array(96);for(let S=0;S<96;S++){let y=S*l/96;_[S]=Math.floor(y),d[S]=(_[S]+1)%l;let M=y-_[S];m[S]=M*M*(3-2*M)}let x=0;for(let S=0;S<96;S++)for(let y=0;y<96;y++){let M=(_[S]*l+_[y])*l,b=(_[S]*l+d[y])*l,v=(d[S]*l+_[y])*l,w=(d[S]*l+d[y])*l,T=m[S],C=m[y];for(let P=0;P<96;P++){let R=_[P],A=d[P],E=m[P];p[x++]=((g[M+R]*(1-E)+g[M+A]*E)*(1-C)+(g[b+R]*(1-E)+g[b+A]*E)*C)*(1-T)+((g[v+R]*(1-E)+g[v+A]*E)*(1-C)+(g[w+R]*(1-E)+g[w+A]*E)*C)*T}}return p}let o=r(6),a=r(12),h=r(24),c=r(48),f=new Float32Array(884736);for(let l=0;l<950;l++){let p=n()*96,g=n()*96,_=n()*96,d=6+n()*6,m=1/(d*d);for(let x=Math.ceil(_-d);x<=_+d;x++){let S=(x-_)**2;for(let y=Math.ceil(g-d);y<=g+d;y++){let M=S+(y-g)**2;if(M>d*d)continue;let b=((x+96)%96*96+(y+96)%96)*96;for(let v=Math.ceil(p-d);v<=p+d;v++){let w=1-(M+(v-p)**2)*m,T=b+(v+96)%96;w>f[T]&&(f[T]=w)}}}}for(let l=0;l<884736;l++)s[l*4]=255*(.58*o[l]+.25*a[l]+.12*h[l]+.05*c[l]),s[l*4+1]=255*(.64*f[l]+.22*h[l]+.14*c[l]),s[l*4+2]=255*o[l],s[l*4+3]=255*(.55*a[l]+.3*h[l]+.15*c[l]);let u=new jr(s,96,96,96);return u.minFilter=u.magFilter=ft,u.wrapS=u.wrapT=u.wrapR=Ot,u.needsUpdate=!0,u}function v2(i){let t=new Float32Array(589824),n=new Uint8Array(768*768);if(i?.heights)for(let r=0;r<768;r++)for(let o=0;o<768;o++){let a=r*768+o,h=i.heights[r*3*(768*3)+o*3],c=o&&r?t[a-768-1]-12*.63/.52:0;t[a]=Math.max(h,c),n[a]=Math.max(0,Math.min(255,Math.round(t[a]/8)))}let s=new Ft(n,768,768,_n);return s.minFilter=s.magFilter=ft,s.needsUpdate=!0,s}function x2(){let t=new Uint8Array(1024),n=new Float32Array(1024),s=[];for(let a=-5;a<=5;a++)for(let h=-5;h<=5;h++)s.push([a,h,Math.exp(-(a*a+h*h)/3.5)]);let r=427;for(let a=0;a<1024;a++)n[a]=.007*((r=Math.imul(196314165,r)+907633515>>>0)/4294967296);for(let a=0;a<1024;a++){let h=0;for(let u=1;u<1024;u++)n[u]<n[h]&&(h=u);let c=h%32,f=h>>5;t[h]=a>>2,n[h]=1e3;for(let[u,l,p]of s)n[(f+l&31)*32+(c+u&31)]+=p}let o=new Ft(t,32,32,_n);return o.wrapS=o.wrapT=Ot,o.needsUpdate=!0,o}var Op=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${Ci}
uniform float uHeight;
varying vec2 vUv;
varying vec3 vRay;
`,y2=`
${Op}
${Np}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,Bp=`
${Op}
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
`,_2=`
${Bp}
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
`,b2=`
${Bp}
${kp}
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
${Fp}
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
`,M2=`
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
`;function Uc(i,e,t=1,n=!1){let s=new bt;s.setAttribute("position",new it([-1,-1,0,3,-1,0,-1,3,0],3));let r=new nt({uniforms:i,depthWrite:!1,depthTest:!0,transparent:n,premultipliedAlpha:n,vertexShader:`
      varying vec2 vUv;
      varying vec3 vRay;
      void main(){
        vUv=position.xy*.5+.5;
        vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],(position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.) *mat3(viewMatrix);
        gl_Position=vec4(position.xy,${t===1?"1.":"-projectionMatrix[2][2]+projectionMatrix[3][2]/15."},1.);
      }
    `,fragmentShader:e}),o=new tt(s,r);return o.frustumCulled=!1,o.renderOrder=9998,o}function Vp(i,e){let t=Array.from({length:2},()=>new Et(2,2,{depthBuffer:!1,type:yn}));for(let d of t)d.texture.name="Cloud radiance and coverage";let n=Dp(),s={...n.uniforms,uHeight:{value:1080},uJitter:{value:x2()},uShift:{value:0},uCeiling:{value:v2(e)},uNoise:{value:g2()},uTime:{value:0},uQuality:{value:1},uClip:{value:new Je},uDepth:{value:null},uTexel:{value:new Je},uLayer:{value:t[0].texture}},r=new Et(512,512,{depthBuffer:!1}),o=Up(zp(s.uNoise.value));e&&(e.cloudMotion=o),Object.assign(s,o.uniforms);let a=new B,h=i.userData.weather={...n.uniforms,billows:s.uNoise,cloudShade:{value:r.texture},cloudOrigin:{value:a}},c=Uc({...s,...h,groundHeight:{value:null}},_2);c.material.depthTest=!1;let f=new B(1e6,1e6,0),u=new B,l=-1e6;i.userData.cloudShadows=(d,m,x,S)=>{if(!x){a.z=0,l=-1e6;return}let{x:y,z:M}=m.position;(Math.hypot(y-f.x,M-f.y)>1760||Math.abs(S-l)>4.6||u.distanceToSquared(s.uSun.value)>72e-6)&&(u.copy(s.uSun.value),c.material.uniforms.groundHeight.value=i.userData.relief,f.set(24*Math.round(y/24),24*Math.round(M/24),1/12288),a.copy(f),d.autoClear=!0,d.setRenderTarget(r),d.render(c,m),l=S),a.set(f.x+1.65*(S-l),f.y-.482*(S-l),f.z)};let p=Uc(s,y2);i.add(p);let g=Uc(s,b2),_=Uc(s,M2,15,!0);return g.material.depthTest=!1,{light:n,flow:o,coverage:t[0].texture,setHour(d=lo,m=1080){n.update(d),s.uHeight.value=m},jitter(d){s.uShift.value=d*.61803398875%1},update(d,m,x,S=1){s.uTime.value=d,s.uQuality.value=S},composite(d,m,x,S=!1){let y=t[+S];if(s.uLayer.value=y.texture,!x.depthTexture)return;let M=Math.min(2,Math.max(0,Math.round(s.uQuality.value))),b=Math.min([.39,.652,.793][M],Math.sqrt([218e3,107e4,189e4][M]/(x.width*x.height))),v=Math.max(1,Math.ceil(x.width*b)),w=Math.max(1,Math.ceil(x.height*b));y.texture.type!==x.texture.type&&(y.dispose(),y.texture.type=x.texture.type),y.setSize(v,w),s.uDepth.value=x.depthTexture,s.uClip.value.set(m.near,m.far),s.uTexel.value.set(1/v,1/w);let T=d.getRenderTarget(),C=d.autoClear;d.autoClear=!1,d.setRenderTarget(y),d.render(g,m),d.setRenderTarget(x),d.render(_,m),d.setRenderTarget(T),d.autoClear=C}}}var{cos:ys,sin:Ri,PI:w2,sqrt:Gp,min:Lu,max:Hp}=Math,Pi=(i,e,t)=>i+(e-i)*t,Ii=()=>new B,qs=()=>new hn,co=.445,wa=.441,S2=.077,Wp=co+wa-.002;function qp(i,e,t,n,s,r,o){let a=new ot,h=new pi,c=qs(),f=qs(),u=qs(),l=qs(),p=qs(),g=qs(),_=qs(),d=Ii(),m=Ii(),x=Ii(),S=Ii(),y=Ii(),M=Ii(),b=Ii(),v=Ii(),w=[0,1].map(()=>({hip:Ii(),ankle:Ii(),boot:qs(),offset:Ii()})),T=.948;function C(R,A,E,I){let L=A.x-E.x,F=A.z-E.z,U=L*ys(I)+F*Ri(I),z=-L*Ri(I)+F*ys(I);p.setFromEuler(h.set(A.pitch,I-A.yaw,A.roll,"YXZ")),g.setFromAxisAngle(m.set(1,0,0),A.rollOff),R.boot.copy(p).multiply(g);let O=A.rollOff>0?.064:-.171;R.ankle.set(U,A.y-E.y,z).add(v.set(0,0,O).applyQuaternion(p)).add(v.set(0,S2,-O).applyQuaternion(R.boot))}function P(R,A,E,I){y.subVectors(R.ankle,R.hip);let L=Pe(y.length(),.174,co+wa-1e-4);y.normalize(),M.set(.097*A.sign,0,-1),M.addScaledVector(y,-M.dot(y)).normalize();let F=(co**2-wa**2+L*L)/(2*L),U=Gp(Hp(1e-5,co**2-F*F));b.copy(y).multiplyScalar(F).addScaledVector(M,U),o.value[I].copy(b).add(R.hip).sub(d).applyQuaternion(_).y+=1,o.value[I+2].copy(R.ankle).sub(d).applyQuaternion(_).y+=1,x.copy(b).normalize().negate(),m.crossVectors(y,b).normalize(),S.crossVectors(m,x),a.makeBasis(m,x,S),u.setFromRotationMatrix(a);let z=-Math.acos(Pe((L*L-co**2-wa**2)/(2*co*wa),-1,1));A.thigh.position.lerp(R.offset,E),A.thigh.quaternion.slerp(f.copy(c).invert().multiply(u),E),A.knee.rotation.x=Pi(A.knee.rotation.x,z,E),l.setFromAxisAngle(m.set(1,0,0),z),A.foot.quaternion.slerp(f.copy(u).multiply(l).invert().multiply(R.boot),E)}return(R,A,E)=>{let I=R?.weight||0;if(r.value.x=I,!I){T=.948;return}let L=R.walk,F=R.run*L,U=w2*R.beat,z=ys(U),O=Ri(U),q=-i.rotation.y,$=-.028*L*Ri(U-.18)+.008*(1-L)*Ri(A*1.26),ne=-.014-.018*L-.109*F-.79*R.bow,H=(.108*L+.033*F)*ys(U-.23)-.082*R.turn,ie=(.038*L-.013*F)*Ri(U-.28)-.067*R.turn;c.setFromEuler(h.set(ne,H,ie,"YXZ"));let he=.917-.029*ys(U*2-.24),le=.89-.044*ys(U*2-1.38),oe=.85-.053*ys(U*2+.86),_e=Pi(Pi(he,le,R.run),oe,R.descent),Q=Pi(.947+.0038*Ri(A*1.81),_e,L)-R.bow,j=1.1;for(let me=0;me<2;me++){let pe=w[me],ge=s[me].sign;C(pe,R.feet[me],R,q),pe.offset.set(.081*ge,.977+.012*ge*L*O,ge*.055*L*z),pe.hip.copy(pe.offset),pe.hip.y-=1,pe.hip.applyQuaternion(c),pe.hip.x+=$,pe.hip.y+=.023;let ve=pe.ankle.x-pe.hip.x,te=pe.ankle.z-pe.hip.z;j=Lu(j,pe.ankle.y-pe.hip.y+Gp(Hp(.29,Wp*Wp-ve*ve-te*te)))}Q=Lu(Q,j),E>0&&(T+=Pe(Q-T,-2.5*E,1.45*E)*(1-Math.exp(-E*59))),T=Pe(Lu(T,j+.002),.661,.975),e.position.x=$*I,e.position.y=Pi(e.position.y,T+.023,I),e.position.z*=1-I,e.quaternion.slerp(c,I),t.rotation.x=Pi(t.rotation.x,-.046-ne*.86+.009*L*ys(U*2+.32)+.015*Ri(A*1.43),I),t.rotation.y=Pi(t.rotation.y,-H*.81-.159*R.turn+.058*Ri(A*.71)*(1-L),I),t.rotation.z=Pi(t.rotation.z,-ie*.81,I),r.value.set(I,L,F,U),_.copy(c).invert(),d.set($,T+.023,0);for(let me=0;me<2;me++){let pe=n[me],ge=s[me].sign,ve=ge*ys(U-.18);pe.rotation.x=Pi(pe.rotation.x,-.207-.193*F+(.341*L+.253*F)*ve+.032*Ri(2.01*A+ge)*(1-L),I),pe.rotation.y=Pi(pe.rotation.y,ge*(.061+.087*L+.173*F),I),pe.rotation.z=Pi(pe.rotation.z,ge*(.185+.021*ve*L+.077*F+.021*Ri(1.61*A+ge)),I),w[me].hip.y+=T,P(w[me],s[me],I,me)}}}var kc=`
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
`,Ln=`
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
`,Xs=i=>(i.layers.enable(3),i);function ho(i){if(i.userData.sunDepth)return i.userData.sunDepth;let e=new B(-.52,.66,-.52).normalize(),t=new ms(-1,1,1,-1,.1,1200);t.position.copy(e).multiplyScalar(520),t.lookAt(0,0,0),t.layers.set(3);let n=new xn(2,2,Bn);n.compareFunction=pr,n.minFilter=n.magFilter=ft;let s=new Et(2,2,{depthTexture:n,depthBuffer:!0}),r=new B,o=new ot,a=new Ke(0,0,0,0),h={uSolar:{value:o},uShadowRegion:{value:a},uShade:{value:null},uCaster:{value:0}},c=-9;function f(u,l,p,g){if(p===0){a.w=0,c=-9;return}let _=p===1?148:224,d=p===1?2560:3584,m=2*_/d,x=l.position,S=i.userData.weather.uSun.value,y=S.distanceToSquared(e)>3e-6;e.copy(S),!(!y&&g-c<1/40&&g>=c&&r.distanceToSquared(x)<.54&&s.width===d)&&(c=g,s.setSize(d,d),r.copy(x).divideScalar(m).round().multiplyScalar(m),t.position.copy(r).addScaledVector(e,520),t.lookAt(r),t.left=t.bottom=-_,t.top=t.right=_,t.updateProjectionMatrix(),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.set(r.x,r.y,r.z,1/_),h.uCaster.value=1,h.uShade.value=null,u.autoClear=!0,u.setRenderTarget(s),u.render(i,t),h.uCaster.value=0,h.uShade.value=n)}return i.userData.sunDepth={uniforms:h,draw:f}}function Xp(i){let e=new B(-.52,.63,-.52).normalize(),t=new ms(-1.42,1.42,1.42,-1.42,.1,6.1),n=new xn(2,2,Bn);n.compareFunction=pr,n.minFilter=n.magFilter=ft;let s=new Et(2,2,{depthTexture:n,depthBuffer:!0}),r=new B,o=new ot,a={figLight:{value:e},figNight:{value:0},figMap:{value:null},figVP:{value:o},figShadow:{value:0}},h=-10,c=0;return i.userData.prepareShadow=(f,u,l,p,g)=>{let _=e.distanceToSquared(g.uSun.value)>1e-6;e.copy(g.uSun.value),a.figNight.value=1-g.climate.value.y;let d=u.position.distanceTo(i.position);if(a.figShadow.value=l&&i.visible?1-Pn.smoothstep(d,6.3,13):0,!a.figShadow.value)return;let m=d<3.9&&l>0?1536:l===2?1024:640;if(!_&&p===h&&c===m&&r.distanceToSquared(i.position)<1e-5)return;s.setSize(m,m),c=m,h=p,r.copy(i.position),t.position.copy(r).addScaledVector(e,3.1),t.position.y+=1,t.lookAt(r.x,r.y+1,r.z),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let x=a.figShadow.value;a.figMap.value=null,a.figShadow.value=0,f.autoClear=!0,f.setRenderTarget(s),f.render(i,t),a.figMap.value=n,a.figShadow.value=x},a}function Yp(i){let e=new ms(-1,1,1,-1,.1,95),t=new B(-.52,.66,-.52).normalize(),n=new B;e.position.copy(t),e.lookAt(0,0,0),e.layers.set(5);let s=new xn(2,2,Bn);s.compareFunction=pr,s.minFilter=s.magFilter=ft;let r=new Et(2,2,{depthTexture:s}),o=new ot,a=new Ke,h={herbMap:{value:null},herbVP:{value:o},herbArea:{value:a}},c=-10;return i.userData.grassShadow=(f,u,l,p)=>{if(!l||!i.userData.inGrass){a.w=0,c=-10;return}let g=l===1?12:16,_=l===1?1280:2048,d=i.userData.weather.uSun.value,m=d.distanceToSquared(t)>3e-6;if(t.copy(d),!m&&p>=c&&p-c<1/48&&r.width===_&&n.distanceToSquared(u.position)<.13)return;c=p;let x=2*g/_;r.setSize(_,_),n.copy(u.position).divideScalar(x).round().multiplyScalar(x),a.set(n.x,n.y,n.z,1/g),e.position.copy(n).addScaledVector(t,48),e.lookAt(n),e.left=e.bottom=-g,e.right=e.top=g,e.updateProjectionMatrix(),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f.autoClear=!0,f.setRenderTarget(r),f.render(i,e),h.herbMap.value=s},h}var Zp=`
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
`;var{sin:ct,cos:mi,pow:Xi,PI:Vt,abs:gr,max:Yi,min:Vc,sqrt:T2,exp:Nu}=Math,Bc=Vt*2,ai=(i,e,t)=>i+t*(e-i),Gc=i=>Yi(0,Vc(i,1)),sn=(i,e,t)=>{let n=Gc((t-i)/(e-i));return n*n*(3-2*n)},uo=i=>Nu(-i*i),wt=(i,e)=>Nu(-i*i-e*e),Oc=(...i)=>new B(...i),gi=i=>new Ze(i),Ta=(i,e,t)=>[i*.001,e*.001,t*.001],Sa=[-1,1],$p=[[-1,.12,-69,-68.9,0],[0,7,-75,-58,0],[4,18.3,-82,-42,0],[9,26.5,-86.1,-29,1],[17,34.3,-88.1,-16,3],[24,40.3,-86.2,2,5],[34,47.3,-87.24,21,9],[45,53.4,-89.6,45,12],[55,58.5,-88.3,63,13],[69,63.6,-87,80,9],[80,68,-87.6,94,5],[92,71.6,-87.5,102,2],[105,72,-87.3,106,0],[117,71.1,-88.8,108,0],[130,71.5,-89,108,0],[151,72.2,-86.7,104,0],[170,69,-82.5,97,0],[190,60,-70,85,0],[205,51,-56,66,0],[219,32,-32,43,0],[226,.12,8.9,9,0]];function jp(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=i[Yi(0,t-2)],o=i[Vc(i.length-1,t+1)],a=s[0]-n[0],h=Gc((e-n[0])/a),c=1-h,f=[];for(let u=1;u<n.length;u++)f.push(c*c*h*a*(s[u]-r[u])/(s[0]-r[0])+h*h*c*a*(n[u]-o[u])/(o[0]-n[0])+c*c*(1+2*h)*n[u]+h*h*(1+2*c)*s[u]);return f}function Jp(i,e,t,n,s){let r=(s-n)*.5,o=gr(i),a=Vc(.9999999,o/t),h=1-T2(1-a*a),c=.38*sn(10,39,e)*(1-.41*sn(113,178,e)),f=n+r*h*(1-c*(1-h)),u=(o-31)/20,l=e-105-.14*(o-31);f+=5.88*wt(u,l/12.18)+1.41*wt((o-19)/7.7,(e-111)/12),f-=3.34*wt((o-29)/24,(e-122-.155*(o-24))/8.96),f-=4.36*wt((o-40)/24,(e-86-.143*(o-41))/16.1),f+=1.76*wt((o-43)/12,(e-57)/15),f-=1.29*wt((o-29)/14,(e-95-.11*(o-32))/4.7);let p=sn(59,73.84,e)*(1-sn(91,139,e)),g=15.6-7.16*sn(67,109,e);return f-=g*p*uo(i/(10.65+2.82*sn(79,116,e))),f-=5.38*wt(i/8.48,(e-71.8)/6.32)+2.89*wt(i/12.8,(e-78)/17),f-=5.37*wt(i/4.86,(e-65.2)/4.95),f-=7.27*wt((o-11.33)/5.08,(e-68.9)/5.69),f+=2.8*wt((o-8.67)/3.97,(e-65.1-.29*(o-9))/1.94),f+=1.76*wt((o-16.7)/2.47,(e-69)/5.3),f+=.97*wt((o-11.64+.67*(e-72))/2.41,(e-73)/4.65),f+=1.35*wt(i/3.19,(e-56.8)/6.92),f-=3.49*wt(i/20,(e-48.7)/11.8),f+=1.5*wt((o-23.2)/4.14,(e-42.7)/4.11)+1.16*wt(i/14,(e-31)/3.95),f-=1.49*wt(i/18,(e-18)/9.8),f}function fo(i,e,t=0){return Ta(i,e,Jp(i,e,...jp($p,e))-t)}var A2=gi(16044477),E2=gi(15046547),C2=gi(7875886),Du=gi(12353646);function Kp(i,e){let t=gr(i),n=e-105-.135*(t-31),s=wt((t-31)/20.4,n/11.9),r=wt((t-16)/10,(e-110)/14),o=wt((t-10)/4.7,(e-86)/17),a=1-sn(0,32,e),h=A2.clone();h.lerp(Du,.31*sn(39,76,t)+.16*wt((t-45)/12,(e-55)/13)+.09*a),h.lerp(E2,.214*wt((t-40)/23,(e-83)/15)+.43*wt(i/18,(e-70)/9)+.29*wt(i/20,(e-43)/10)),h.lerp(C2,Gc(.31*r+.25*o+.72*s+.29*wt((t-32)/19,(n-7.5)/6.2)+.37*wt((t-22)/4.2,(e-44)/3.7)+.284*wt(i/16,(e-63.3)/3.55)+.32*wt(i/13,(e-33)/4.3)+.125*wt((t-16.67+.13*(e-69))/2.4,(e-69)/6.9)+.133*wt(i/4.13,(e-57)/6.6))),h.lerp(gi(5516075),.65*wt((t-8.4)/4.1,(e-64.74-.26*(t-9))/1.64));let c=119+43*sn(3,27,-i)-.105*Yi(0,i-29)-.22*Yi(0,-i-31)+4*ct(i*.14);return h.multiplyScalar(1-.507*sn(c-21,c+22,e)-.25*sn(41,74,t)-.17*a),h}function R2({surface:i}){i(204,159,(e,t)=>{let n=Bc*e,s=mi(n),r=ai(-1,226,t),[o,a,h,c]=jp($p,r),f=o*ct(n),u=s>=0?Jp(f,r,o,a,h):ai(a,h,.5-.5*s),l=r+c*(1-s)*.81+3.83*(1-sn(1,35,r)),p=s>-.1?Kp(f,r).lerp(Du,1-sn(-.1,.23,s)):Du;return[...Ta(f,l,u),p,0,f,r]},!0,0,.125,5)}function P2({surface:i,eyelids:e,line:t},n){let s=a=>{let h=Gc(a),c=14.8+36.1*a,f=Xi(Yi(0,ct(h*Vt)),.75),u=102.97+4.42*a+.17*ct(a*Vt),l=u+4.72*f*(1.021-.098*h)+.562*ct(2*Vt*h),p=u-4.46*f*(.906+.197*h)-.14*ct(2*Vt*h);return[c,l,p,f]},r=(a,h,c=0,f=0)=>{let[u,l,p,g]=s(a),_=ai(p,l,h)+f;return[...fo(u*n,_,c+.86+g*(3.53+1.48*ct(Vt*h)))]};e(!0),i(38,12,(a,h)=>{let c=r(a,h);return[...c,16777215,0,(gr(c[0])*1e3-31.58)/7.63,(c[1]*1e3-105.32)/7.59]},!1,0,.006,6);for(let a of[0,1])i(40,6,(h,c)=>{let[,f,u,l]=s(h),p=a?1:-1,g=r(h,a,.19,p*(a?-.32:.03)),_=fo(n*(14.8+36.1*h),(a?f:u)+p*(a?5.3:3.65)*l,.07),d=g.map((x,S)=>ai(x,_[S],c));d[2]-=.00127*l*ct(c*Vt);let m=a?gi(4134685).lerp(gi(9854289),c):gi(8732224).lerp(gi(15643802),c);return[...d,m]},!1,0,.06,7),i(46,4,(h,c)=>{let f=h*(a?1.068:1),u=Xi(Yi(0,ct(h*Vt)),.54),l=a?ai(-.92,1.46,c):ai(-.58,.13,c);return[...r(f,a,.51,l*u*(.78+.62*h)),a?1313808:4858662]},!1,0,.01,7);e(!1),t(Array.from({length:11},(a,h)=>{let c=5.4+h*.68,f=63.68+.21*h+.16*ct(h*.57);return fo(c*n,f,.27)}),a=>61e-5*ct(a*Vt),7027249,11,5,.01),t(Array.from({length:17},(a,h)=>r(.066+.784*h/16,0,.562,-.31)),a=>245e-6*Xi(ct(a*Vt),.52),15183259,23,5,.81);for(let a=0;a<7;a++){let h=.712+.038*a,c=r(h,1,.637,.27),f=.001+.00135*a/7;t([c,[c[0]+n*.0012,c[1]+58e-5,c[2]-.00167],[c[0]+n*f*1.87,c[1]+.00136+a%3*34e-5,c[2]-.0021]],u=>27e-5*(1-u*u),2758166,5,3,.04)}let o=Array.from({length:18},(a,h)=>{let c=.07+.9*h/17,[f,u,,l]=s(c);return fo(n*f,u+4.25*l,.54+l*1.55)});t(o,a=>52e-5*ct(Vt*a),7881784,20,5,.04),i(42,9,(a,h)=>{let c=10.75+49.6*a,f=ct(Vt*a),u=115.18+11.37*a+1.49*f-2.82*sn(.695,1,a),l=(3.13+4.66*Xi(Yi(1e-5,f),.53))*(1-.58*a)*(1-sn(.615,1,a)),p=u+(h-.5)*l;return[...fo(n*c,p,.95+.64*f),2627864,0,a,h]},!1,0,.014,8)}function I2({surface:i,line:e}){let t=(n,s)=>{let r=49.7*(n-.5),o=gr(r),a=43.24+2.12*Xi(o/25.8,2.03)+.37*uo((o-8.52)/4.69)-.224*uo(o/3.91)+.31*uo((r-20)/5),h=Xi(Yi(0,ct(n*Vt)),.86),c=s>0?5.68+1.16*uo((o-6.4)/3.62):7.52,f=(s>0?.93:1.38)*ct(gr(s)*Vt)+1.53*(1-s*s);return fo(r,a+c*s*h,.23+h*f)};i(58,20,(n,s)=>{let r=2*s-1,o=gr(r),a=gr(n-.5),h=gi(r>=0?10377045:13401456);return h.lerp(gi(5905190),.49*uo(r/.28)+.21*sn(.24,.5,a)),h.lerp(Kp(a*49.1,42+r*6),.98*sn(.33,1,o)),[...t(n,r),h,0,n,s]},!1,0,.146,10),e(Array.from({length:25},(n,s)=>t(s/24,0)),n=>55e-5*Xi(ct(Vt*n),.51),4529440,34,6,.03)}function L2({surface:i,oval:e,line:t},n){let s=[[62,108,-8],[72,116,-10],[80,112,-6],[81,99,-5],[77,83,-10],[74,74,-10],[69,72,-11]],r=o=>o.map(([a,h,c])=>Ta(a*n,h,c));e(n*.071,.095,-.001,.0108,.0238,.0123,15183759,24,14,.09),e(n*.072,.094,-.011,.0062,.0152,.003,11693145,16,10,.07),t(r(s),o=>.0037*(1-.58*o),15841433,24,9,.1),t(r([[70,104,-14],[75,107,-14],[76,99,-15],[71,93,-14],[70,84,-11]]),o=>.0023*ct(o*Vt),15642250,18,7,.11),e(n*.069,.078,-.008,.0064,.008,.006,15644060,16,11,.11),n>0&&(t(r([[68,77,-14],[70,71,-16],[71,69,-13],[72,72,-6],[71,77,-5]]),.00134,13737569,17,8,.75),e(.071,.069,-.012,.0021,.0033,.0023,10018018,10,7,.55))}function Qp(i,e){R2(i);for(let t of Sa)P2(i,t),L2(i,t);I2(i)}function em(i,e){let{surface:t}=i,n=gi(e?1579299:1972253),s=47,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=c=>n.clone().multiplyScalar(c);function a(c,f,u,l,p=1,g=0,_=27){let d=new ps(c.map(w=>Oc(...w))),m=f<2.6,x=m?18:_,S=d.getSpacedPoints(x),y=Oc(...l).normalize(),M=S.map((w,T)=>{let C=S[Vc(x,T+1)].clone().sub(S[Yi(0,T-1)]).normalize(),P=Oc().crossVectors(C,y).normalize();return y=Oc().crossVectors(P,C).normalize(),[P,y]}),b=r()*23,v=.94+.28*r();t(m?5:12,x,(w,T,C,P)=>{let R=Math.round(x*T),[A,E]=M[R],I=w*Bc,L=ct(I),F=mi(I),z=((.36+.67*ct(Vt*Xi(T,.76))+.16*(1-T))*(1-Xi(T,4.87))*sn(0,.172,T)+.002)*(1+.065*ct(T*13+b)),O=(.6+.4*ct(Vt*T))*(1-T*T*T)*sn(0,.152,T)+.003,q=S[R].clone().addScaledVector(A,L*f*z).addScaledVector(E,F*u*O*(1+.1*mi(L*11+T*6+b))),$=p*v*(.74+.29*Yi(-.79,F))*(.71+.28*ct(T*Vt));return[...Ta(q.x,q.y,q.z),o($),T,b+L*f*.29,T]},!0,g,.11,9,!1)}t(97,34,(c,f)=>{let u=c*Bc,l=mi(u),p=1.826-.612*l-.037*mi(3*u+.3)-.073*ct(u)**2-.087*Nu(-((6.1*ct(u)+1.8)**2))+.009*ct(u*31)+.007*mi(u*13),g=(1-f)*p,_=.91*ct(27*u+g*4)+.87*ct(43*u+6*g),d=(82+_)*ct(u)*ct(g),m=10-(109+_)*l*ct(g),x=134+105*mi(g);return[...Ta(d,x,m),o(.79+.14*ct(23*u-3*g)),f,c*148,f]},!0,0,.11,9);for(let c of Sa){for(let f=0;f<11;f++){let u=f/10,l=ct(u*Vt)*16,p=r(),g=-58+u*82;a([[c*(51-10*u),179-94*u,g-14],[c*(78-17*u),151+17*p-65*u,g+2],[c*(83-14*u),138-35*u+15*p,4+62*u],[c*(66-27*u),148-42*u+14*p,73+28*u],[c*(39-21*u),191-27*u+10*p,109+9*u],[c*12,236,95]],13.1+l*.17,5.73,[c,0,.69-u],.71+.36*p)}for(let f=0;f<8;f++){let u=f/7,l=r(),p=f%3*3.3,g=[[c*13,222-13*u,-57-14*u],[c*(45+u*13),232-23*u,-68-14*u],[c*(74+8*u),205-35*u,-45-10*u],[c*(83+7*u),186-45*u+p,-7+5*u],[c*(73+5*u),182-47*u,45+8*u+p],[c*(47+8*u),193-48*u,93+7*l],[c*(13+6*u),219+l*9,98+11*u]];a(g,12.6-1.74*u,4.4+2*l,[.6*c,.6,-.43],.91+.39*l),e||a(g.map(([_,d,m],x)=>[_+c*4.8,d+6*ct(1.52*x+u*2.6),m-2]),1.28+1.38*l,1.07+.7*l,[c,.45,-.31],1.2)}for(let f=0;f<5;f++){let u=f/4;a([[c*(22+37*u),97+u*11,34-21*u],[c*(38+26*u),77+24*u,52-14*u],[c*(43+19*u),85+18*u,78-14*u],[c*34,123+4*u,109],[c*19,199,119]],17-5*u,9.6,[c,.3,.68],.7+.15*u)}for(let f=0;f<8;f++){let u=f/7;a([[c*53,204,-61],[c*77,165,-56+24*u],[c*77,136,-42+27*u],[c*73,106,-37+u*21],[c*(65+13*r()),78-22*r(),-32+21*u]],f<3?7.4:1.1,f<3?4.2:.97,[c,.13,-.3],.86)}}let h=e?5:-17;for(let c of Sa){let f=c>0;for(let u=0;u<11;u++){let l=u/10,p=r(),g=u%2,_=f?ai(9,85,l):ai(24,84,l),d=h+c*ai(4,32,l),m=[[h+c*(1+4*p),235+9*p,-19+19*l],[d,248+8*p-13*l,-53+19*l],[ai(d,c*_,.55),217+8*p-20*l,-89+29*l-7*g],[c*(_*.64+(f?1:14)),177+6*p-21*l,-111+49*l*l-3*g],[c*(_*.87+(f?-2:9)),142-26*l+11*p+(f?0:18),-109+68*l*l],[c*(_-4+9*p),f?109+20*p-36*l:137+17*p-54*l,-105+96*l*l+7*p]];f?(m[1][0]-=11*l,m[2][0]+=25*l,m[2][1]+=7*g,m[3][0]+=11+7*ct(Vt*l),m[4][0]+=14,m[3][1]+=8+14*g,m[4][1]+=4+12*g+13*ct(l*Vt),m[5][0]+=7*l-4+22*g*l,m[5][1]+=3+ct(5*l)*9+10*g+5*p,m[5][2]+=35*l*g+8*l,m[4][2]+=18*l*g):(m[3]=[ai(h-9,-81,l),197-39*l,-108+45*l*l],m[4]=[ai(-57,-92,l),157-50*l+16*p,-83+63*l*l],m[5]=[ai(-85,-71,l),134-55*l-13*p,-8+69*l*l]),a(m,(f?15.6:14.1)-2.4*p,6.71+2.7*p,[0,.73,-.72],1.01+.32*p);for(let x=0;x<(e?1:3);x++){let S=r()-.5;a(m.map(([y,M,b],v)=>[y+(v<2?4:18)*S,M+11*r()-5+g*4,b-4-6*r()+8*l]),.73+1.46*r(),.48+.94*r(),[0,1,-.73],.87+.58*r())}}}for(let c of Sa)for(let f=0;f<(e?4:10);f++){let u=r(),l=r(),p=f/10;a([[c*27,224,-51],[c*66,204,-76+u*9],[c*(81+13*p),161,-62+13*u],[c*(76+7*l),109,-39-11*p],[c*(72-4*l),86,-41-16*p],[c*(70+8*l),68-17*u,-39-16*p]],f<2?1.66:.49+.76*l,f<2?1.14:.32+.53*l,[c,.4,-.58],.85+r()*.42)}for(let c=0;c<(e?12:21);c++){let f=2.4*c,u=r(),l=(c<9?33:52)*ct(f),p=(c<9?41:71)*mi(f),g=820-129*u+98*ct(2.35*f),_=[[.24*p,232+.13*l,98],[.39*p,253+l*.55,154],[.76*p,205+l*.89,236],[p+36,117+l,364],[p+11,76+l*.88,489],[p-14,65+l*.75,g*.786],[p+13,92+l,g]];a(_,24-9*u,19-6*u,[mi(f),ct(f),.1],.76+.33*u,2,28),e||a(_.map(([d,m,x],S)=>[d+24*r()-9,m+22*r()-11,x+(S===6?24:0)]),1.42,.96,[mi(f),ct(f),.1],1+u*.28,2,21)}for(let c=0;c<6;c++){let f=c/5;a([[h-8,225,-24],[h-3,225+14*f,-81],[h-8,189,-102-9*f],[-36-12*f,165-12*f,-97],[-61-6*f,135-11*f,-67],[-73,109-19*f,-36]],c<3?5.9:1.48,c<3?3:1.41,[0,.63,-.73],.9+.14*f)}for(let c=0;c<13;c++){let f=c/12,u=r();a([[h,227,-43],[h+5,210,-88],[h+14+11*f,176,-111-u*8],[h+15+16*f,145+10*u,-115],[h+4+f*13,114+u*18,-101+3*u]],c%3===0?4.7:1.55,.94+2*u,[0,1,-.46],1+.35*u)}for(let c=0;c<(e?13:31);c++){let f=r(),u=r(),l=r(),p=r(),g=r(),_=r(),d=13+f*54,m=d-16+8*u+4*f,x=108+l*17+7*ct(6*f)-7*Xi(f,5);a([[h+3,231,-65],[d*.42-4,223+g*18,-96+13*f],[d*.69+3,188+11*u,-115+17*f*f],[d+2,151+g*19,-117+24*f*f],[d-1+4*p,136+9*u,-112+28*f*f],[m,x,-97+18*f*f-8*g]],c%6===0?3.8:.24+.81*_,c%6===0?2.46:.24+.48*u,[.13,.56,-.92],.78+.46*g,0,23)}for(let c=0;c<14;c++){let f=c/14,u=r();a([[h+4,226,-85],[h+4+12*f,191+9*u,-101-4*u],[h-2+18*f,165+9*u,-105-3*u],[h+2+17*f,152+6*u,-102-5*u],[h-5+19*f,132+9*f+14*u,-93-7*u]],c%4===0?5:.54+1.4*u,1.4+1.2*u,[0,.52,-.85],.76+.39*f)}for(let c=0;c<(e?9:19);c++){let f=r(),u=r(),l=r(),p=r();a([[h+7,233,-62],[h-6,214+11*u,-97+7*f],[-29-17*f,185+21*l,-106+11*f],[-43-13*f,164+22*l,-96+3*f],[-68+11*p,148+23*u,-73+13*l],[-76-8*l,117+34*u,-37-12*u]],.42+.77*p,.62+.41*l,[0,.43,-.89],.93+.27*u)}for(let c=0;c<20;c++){let f=c/20*Bc,u=e?35:0,l=r(),p=(_,d,m)=>[mi(_)*m,d+u,85-13*e+m*ct(_)],g=[p(f,222,39),p(f+.19,246,45),p(f+.52,259,38+3*l),p(f+1.07,271+4*l,21),p(f+1.94,273+2*l,9),p(f+2.49,258,6)];a(g,7.4+2*l,4.94,[mi(f),0,ct(f)],.92+.17*l,0,15)}for(let c of Sa)for(let f=0;f<(e?7:15);f++){let u=f/15,l=r(),p=r(),g=[[c*(26-5*l),211,-48],[c*(53+7*l),224-35*u,-69+17*u],[c*(80+8*p),189-31*u,-41-11*l],[c*(87+6*p),171-46*u,3+7*p],[c*(77+6*p),165-38*u,59+15*u],[c*(46+8*u),193-56*u,106+14*u],[c*20,214+8*l,103+7*u]];a(g,f%4===0?3.38:.94+.698*l,f%4===0?1.88:.66,[c,.36,-.38],.911+.33*l)}}var{sin:$e,cos:mt,max:vr,min:Aa,abs:im,sqrt:D2,exp:N2,pow:tm,PI:Ut}=Math,fn=2*Ut,sm=(...i)=>new B(...i),Bt=(i,e,t)=>i+(e-i)*t,bs=i=>Aa(1,vr(0,i)),jn=i=>N2(-i*i),Hn=i=>(i=bs(i),i*i*(3-2*i)),F2=(i,e)=>new Ze(i).multiplyScalar(e),Vn=(i,e,t)=>new Ze(i).lerp(new Ze(e),bs(t)),Ms=(i,e=0,t=0,n=0)=>{let s=new di;return i.add(s),s.position.set(e,t,n),s};function zu(i,e){for(let t=1;t<i.length;t++){let n=i[t],s=i[t-1];if(e<=n[0]||t===i.length-1){let r=bs((e-s[0])/(n[0]-s[0]));return[Bt(s[1],n[1],r),Bt(s[2],n[2],r),Bt(s[3]||0,n[3]||0,r),Bt(s[4]||0,n[4]||0,r)]}}}function xr(i,e,t=0){let n=[],s=[],r=[],o=[],a=[],h=e.userData.companion,c=!1;function f(_,d,m,x=!1,S=0,y=.25,M=0,b=!0){h&&b&&(_>=12&&(_=Math.round(.69*_)),d>=8&&(d=Math.round(.7*d)));let v=n.length/3,w=x?_:_+1;for(let T=0;T<=d;T++)for(let C=0;C<w;C++){let P=C/_,R=T/d,[A,E,I,L,F=0,U=P,z=R]=m(P,R,C,T),O=L?.isColor?L:new Ze(L);if(n.push(A,E,I),s.push(O.r,O.g,O.b),o.push(c?6:S+t,F,y,M),a.push(U,z),T<d&&C<_){let q=v+T*w+C,$=v+T*w+(C+1)%w;r.push(q,q+w,$,$,q+w,$+w)}}}function u(_,d,m=24,x=.25,S=0){f(h?Math.max(8,Math.round(m*.6)):m,_.length-1,(y,M,b,v)=>{let[w,T,C,P=0,R=0,A=d]=_[v];return[R+T*$e(fn*y),w,P-C*mt(fn*y),A]},!0,S,x,0,!1)}function l(_,d,m,x,S,y,M,b=16,v=9,w=.25){f(b,v,(T,C)=>{let P=Ut*(C-.5);return[_+x*mt(P)*$e(T*fn),d+S*$e(P),m-y*mt(P)*mt(T*fn),M]},!0,0,w,M===_s?14:0)}function p(_,d,m,x=16,S=6,y=.52,M=0){h?(x=Math.max(3,Math.round(x*.65)),S=Math.max(3,Math.round(S*.7))):typeof d=="number"&&d<.008&&(x=Math.max(5,Math.round(x*.86)),S=4);let b=new ps(_.map(T=>sm(...T))),v=b.computeFrenetFrames(x,!1),w=b.getSpacedPoints(x);f(S,x,(T,C,P,R)=>{let A=w[R],E=v.normals[R],I=v.binormals[R],L=typeof d=="function"?d(C):d,F=typeof m=="function"?m(C,T):m,U=mt(fn*T)*L,z=$e(fn*T)*L;return[A.x+E.x*U+I.x*z,A.y+E.y*U+I.y*z,A.z+E.z*U+I.z*z,F,C]},!0,M,y,0,!1)}function g(){let _=new bt;for(let[m,x,S]of[["position",n,3],["color",s,3],["heroData",o,4],["uv",a,2]])_.setAttribute(m,new it(x,S));_.setIndex(r),_.computeVertexNormals(),_.computeBoundingSphere(),_.boundingSphere.radius+=.55;let d=Xs(new tt(_,e));return i.add(d),d}return{surface:f,shape:u,oval:l,line:p,finish:g,eyelids:_=>{c=_}}}function z2(i,e,t,n,s,r,o){let a=new Jo({vertexColors:!0,side:gt,specular:6449016,shininess:32});return a.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.uniforms.heroMotion=i,h.uniforms.heroBlink=e,h.uniforms.heroHover=t,h.uniforms.formChange=s,h.uniforms.groundPose=r,h.uniforms.walkDrape=o,h.vertexShader=`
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
    `)},a}var Zi=1120299,nm=1578534,Rt=15849109,Gn=10910275,_s=4577243,Hc=15137279,Fu=15381138,$i=[-1,1];function U2(i,e,t){let{surface:n,shape:s,line:r,oval:o,finish:a}=xr(i,e),{light:h,blue:c,deep:f,edge:u,base:l}=t,p=[[.97,.14,.102],[1.075,.15,.11],[1.15,.139,.103],[1.2,.149,.106],[1.28,.17,.117],[1.39,.205,.128,-.004],[1.46,.222,.116],[1.5,.229,.103],[1.54,.207,.087],[1.571,.12,.071],[1.585,.063,.057]],g=(y,M,b=0)=>{let[v,w,T]=zu(p,M),C=(.0045*mt(12*y+5*M)+.0035*$e(20*y-4*M)+.0035*$e(M*68+y*6)*jn((M-1.18)/.09))*(1-.86*Hn((M-1.488)/.079));return[(v+b+C)*$e(y),M,T-(w+b+C)*mt(y)]};n(56,32,(y,M)=>{let b=fn*y,v=.974+M*.61,w=Vn(c,h,Hn(M*.86));return[...g(b,v),w.multiplyScalar(.89+.1*$e(17*b+5*M))]},!0,0,.142,4);let _=y=>.046+Hn((y-1.125)/.43)*.68;n(32,42,(y,M)=>{let b=1.129+.45*M;return[...g((2*y-1)*_(b),b,.008),Zi,0,y,M]},!1,0,.11,12);for(let y of $i){let M=(b,v)=>{let w=1.116+.455*v;return g(y*(_(w)+b*.256-.033),w,(.013+.007*$e(Ut*b))*(1-.95*Hn((w-1.519)/.049)))};n(8,32,(b,v)=>[...M(b,v),Vn(f,c,v),0,b,v],!1,0,.16,11);for(let b of[0,.12,.94])r(Array.from({length:13},(v,w)=>M(b,w/12)),b===0?.0038:.0017,b===0?Rt:u,32,5);for(let b=0;b<6;b++){let v=1.295+b*.032,w=_(v);r([g(y*.08,v,.012),g(y*w*.48,v+.01,.012),g(y*w*.75,v+.035,.012),g(y*w*.57,v+.04,.012)],.0019,b===5?Rt:Gn,10,5)}for(let b=0;b<3;b++){let v=Ut+y*(.28+b*.085);r([g(v,1.55,.009),g(v+y*.32,1.49,.009),g(v+y*.32,1.425,.009),g(Ut+y*.16,1.308+b*.037,.009),g(Ut,1.28+b*.038,.009)],.0026,b===0?u:h,24,5)}for(let b=0;b<6;b++){let v=(T,C)=>g(Ut+y*T,C,.012),w=1.319+.021*b;r([v(.019,w),v(.15,w+.03),v(.21+.04*b,w+.058),v(.28+.078*b,w+.063),v(.33+.087*b,w+.074)],T=>.0041*$e(Ut*T),b%3?u:Rt,14,4,.53)}r([g(Ut,1.187,.012),g(Ut+y*.1,1.25,.012),g(Ut+y*.121,1.335,.012),g(Ut,1.394,.012)],.0024,Rt,18,4,.63)}o(0,1.384,.128,.021,.033,.009,Rt),o(0,1.384,.134,.015,.027,.012,f),o(0,1.384,.141,.009,.022,.009,_s);let d=(y,M)=>{let b=fn*y,v=vr(0,mt(b)),w=1.57-.022*tm(v,3),T=Bt(w,1.59,M),C=.0139+.004*jn((v-.79)/.18),[P,,R]=g(b,w,C),A=M*(1.27-.27*M);return[Bt(P,.083*$e(b),A),T,Bt(R,-.078*mt(b),A)]};n(112,10,(y,M)=>[...d(y,M),Zi],!0,0,.134),n(112,2,(y,M)=>{let[b,v,w]=d(y,0),T=1-M*.31;return[b*T,v-.005*M,w*T,725024]},!0,0,.082),n(112,2,(y,M)=>{let[b,v,w]=d(y,.042+M*.058);return[b*1.01,v,w*1.01,Gn]},!0,0,.62),s([[1.59,.083,.078],[1.617,.079,.075],[1.622,.071,.068]],Zi,60);for(let y of[1.586,1.598,1.614])s([[y,.084,.078],[y+.003,.084,.078]],y===1.614?Rt:Gn,44,.55);for(let y of $i){for(let b=0;b<7;b++){let v=y*(b+1)*.175,w=(T,C,P)=>[$e(T)*(.085+P),C,-mt(T)*(.079+P)];r([w(v-.08,1.59,0),w(v,1.597,4e-4),w(v+.08,1.599,0),w(v,1.606,0),w(v-.08,1.607,0)],83e-5,Gn,12,4,.47)}let M=(b,v)=>g(y*(_(v)+b*.256-.033),v,.016+.007*$e(Ut*b));for(let b=0;b<6;b++){let v=1.353+.029*b;r([M(.25,v),M(.39,v+.011),M(.77,v+.014),M(.82,v+.024),M(.58,v+.029),M(.49,v+.022),M(.66,v+.022)],w=>.00145*$e(w*Ut),Hc,19,5,.46)}}r([[0,1.59,-.085],[.018,1.578,-.091],[.024,1.559,-.098],[0,1.526,-.109],[-.024,1.559,-.098],[-.018,1.578,-.091],[0,1.59,-.085]],.0029,Rt,37,8,.75),o(0,1.559,-.098,.014,.021,.01,Gn,31,17,.76),o(0,1.559,-.106,.01,.016,.007,_s,31,17,.86),n(64,21,(y,M)=>{let b=y*fn,v=1.568+.166*M,w=jn((mt(b)-.59+.5*M)/.214)*$e(Ut*M),T=jn((mt(b)-1)/.055)*jn((M-.465)/.143),C=.053+.011*jn((M-.07)/.21)+.0054*w+.009*Hn((M-.65)/.31),P=.052+.007*jn(M/.122)+.004*w+.005*T,R=.21+.58*Hn((.69*mt(b)+.89)*.89*M)+.11*jn((M-.256)/.062),A=Vn(15385259,8075566,R).multiplyScalar(.91+.067*w+.043*T);return[C*$e(b),v,.006*M-P*mt(b),A]},!0,7,.072,13);let x=(y,M)=>{let b=y*fn,v=.066+.012*(1-M)**2;return[v*$e(b),1.601+M*(.036-.012*mt(b)),-.001-(v-.004)*mt(b)]};n(80,6,(y,M)=>[...x(y,M),Vn(1776948,593434,M)],!0,7,.094),n(80,1,(y,M)=>{let[b,v,w]=x(y,.889+.067*M);return[b*1.012,v,w*1.014,11701345]},!0,7,.49),n(80,6,(y,M)=>{let[b,v,w]=x(y,1);return[b*(1-.43*M),v-.022*M*M,w*(1-.43*M),593432]},!0,7,.054);function S(y,M,b){let v=y*fn,T=(.007+(b?.044:.018)*M)*(.79*mt(11*v+.52*$e(7*M))+.31*$e(18*v-3*M)),C=b?.267+.21*tm(im($e(v*1.5)),2)+.099*mt(v):.19+.026*mt(v*6),P=.146+.128*M+.013*$e(M*Ut)+T+(b?.018:0),R=.104+.213*M+T+(b?.02:0),A=Bt(1.095,C,M);return[$e(v+.085*$e(M*3))*P,A,-mt(v+.085*$e(M*3))*R]}n(78,29,(y,M)=>{let b=Vn(l,Zi,M).multiplyScalar(.91+.13*$e(y*fn*11+M*1.5));return M>.947&&(b=Vn(f,Zi,.37)),[...S(y,M,!1),b,M,y*13,M]},!0,1,.22,1);for(let y of $i){let M=function(b,v){return S(.5+y*Bt(.012*v*v,.482-.13*v*v,b),v,!0)};n(55,35,(b,v)=>{let w=M(b,v),T=Vn(c,h,v*.79+.12*$e(23*b+3*v));return(b>.947||b<.035||v>.945)&&(T=Vn(f,c,.26)),[...w,T,v,b*6,v]},!1,1,.24,1);for(let b of[0,.035,.942,.993])n(1,46,(v,w)=>{let[T,C,P]=M(b+v*.007,w);return[T*1.028,C,P*1.028,b===.035||b===.942?Rt:u,w]},!1,1,.51);for(let b of[.929,.952,.987])n(60,1,(v,w)=>{let[T,C,P]=M(v,b+w*.013);return[T*1.024,C-.004,P*1.024,b===.952?Rt:u,b+w*.013]},!1,1,.51);for(let b=0;b<2;b++)n(10,42,(v,w)=>{let T=w*6+y*1.2+b*.76,C=(b?.015:.038)*(.94+.14*$e(9*w)),P=w*(b?.75:.99),R=Aa(v,1-v),A=y*(.113+.24*w+.089*w*mt(T))+C*(v*2-1)*mt(T*.68),E=1.129-P+.04*w*w*(1-v)+.07*w*$e(T),I=.099+.86*w+.06*w*$e(T)+C*(v*2-1)*$e(T*.68),L=b?Vn(Hc,_s,.61):Vn(f,c,w);return[A,E,I,R<.1?b?Hc:Rt:L,w]},!1,3,.49)}s([[1.041,.192,.163],[1.074,.186,.152],[1.13,.169,.138],[1.165,.161,.13]],Zi,50);for(let y=0;y<9;y++){let M=1.038+.015*y,b=.196-y*.004,v=.167-y*.004;s([[M,b,v],[M+(y%4===0?.007:.003),b,v]],y%4===0?Rt:f,48,.52)}for(let y of $i){for(let M of $i)r([[0,1.06,M*.16],[.076*y,1.093,M*.14],[.135*y,1.132,M*.09]],.0045,Gn,12,6),o(y*.083,1.104,M*.133,.014,.025,.011,Rt),o(y*.083,1.104,M*.138,.009,.018,.01,_s);o(0,1.102,y*.152,.054,.059,.02,Gn),o(0,1.102,y*.161,.047,.055,.02,Rt),o(0,1.102,y*.175,.035,.043,.014,f),o(0,1.102,y*.18,.015,.035,.018,_s)}a()}function k2(i,e,t){let n=xr(i,e),{surface:s,shape:r,line:o,oval:a,finish:h}=n;Qp(n,t),em(n,t),a(0,.218,.087,.055,.055,.055,nm,38,21,.09),t&&a(0,.254,.073,.047,.055,.05,nm,40,24,.09),r([[.205,.051,.051,.088],[.216,.055,.053,.088],[.241,.048,.048,.088],[.248,.051,.05,.088]],Gn,28,.72);for(let c of[.208,.221,.238,.248])r([[c,.056,.055,.088],[c+.003,.057,.055,.088]],Rt,44,.68);o([[-.127,.233,.083],[0,.233,.085],[.096,.233,.087]],c=>.0046*(1.25-c),Rt,12,8,.9);for(let c of $i){o([[0,.221,.126],[c*.051,.246,.109],[c*.056,.265,.081],[c*.064,.281,.093]],f=>.007*(1-f),Rt,15,7);for(let f=-2;f<=2;f++){let u=f*.43,l=(p,g,_)=>[c*(.056+_)*mt(p),g,.088+(.055+_)*$e(p)];o([l(u-.187,.215,0),l(u-.093,.226,.002),l(u+.046,.228,.001),l(u+.152,.237,0),l(u+.125,.243,0),l(u,.244,0),l(u-.031,.239,0)],p=>.00158*(.78+.22*$e(Ut*p)),Rt,19,6,.617)}a(.056*c,.232,.086,.009,.013,.011,_s,22,14,.61)}a(-.108,.233,.083,.012,.009,.009,_s,22,14,.63),a(-.12,.233,.083,.003,.006,.006,Rt,18,12,.76),a(-.096,.233,.083,.0025,.0076,.0076,Rt,17,12,.76),h()}function O2(i,e,t,n){let s=Ms(i,e*.189,1.471,.007),{shape:r,line:o,oval:a,surface:h,finish:c}=xr(s,t,e>0?10:20),{blue:f,light:u,deep:l,edge:p}=n,g=(y,M)=>{let b=fn*y,v=$e(7*b+3*M)*$e(Ut*M)*.009+.021*M*M*mt(b*6+$e(5*M)),w=Hn(M*5)**.26,T=(.076+.012*$e(M*Ut)+.027*M*M+v)*w,C=(.092+.012*$e(M*Ut)+.065*M*M+v)*w,P=.079-M*(.601-.071*mt(b)+.022*$e(4*b)*M),R=.092*M*M+.034*$e(Ut*M)-C*mt(b);return[T*$e(b)+e*.029*$e(M*Ut),P,R]};h(64,48,(y,M)=>{let b=Vn(u,f,.12+M*.7).multiplyScalar((.89+.115*mt(7*fn*y+3*M))*(1-.56*vr(0,-$e(y*fn)*e)*jn((M-.3)/.3)));return[...g(y,M),M>.927?l:b,M,y,M]},!0,4,.169,2),h(42,8,(y,M)=>{let[b,v,w]=g(y,1);return[b*(1-M*.83),v+.074*M,Bt(w,.035,.8*M),Zi,1]},!0,4,.13);for(let y of[.886,.926,.952,.978])h(42,1,(M,b)=>{let v=y+b*.014,[w,T,C]=g(M,v);return[w*1.025,T,(C-.095)*1.03+.095,y===.952?Rt:p,v]},!0,4,.45);for(let[y,M,b]of[[1,.00214,Rt],[.938,.00142,p],[.901,73e-5,Gn]])h(96,7,(v,w)=>{let T=fn*v,C=fn*w,P=y+M/.078*mt(C),R=.25*e+.184*P*$e(T),A=.19+.135*P*mt(T),[E,I,L]=g(R,A),F=.00112+M*$e(C);return[E+F*e,I,L,b,A]},!0,4,.62);let _=[[-.593,.034,.04,.024],[-.546,.047,.055,.032],[-.449,.052,.057,.048],[-.365,.048,.046,.049],[-.271,.032,.034,.044]];r(_,l);for(let y of[-.589,-.569,-.556,-.465]){let[M,b,v]=zu(_,y);r([[y,M+.003,b+.003,v],[y+.007,M+.005,b+.005,v]],y===-.569?p:Rt,20,.52)}let d=15381399,m=14194042,x=13075056,S=[[-.681,.007,.025,.006,-.003*e,13142128],[-.67,.012,.034,.006,0,14195842],[-.655,.017,.038,.009],[-.638,.02,.04,.013],[-.615,.022,.038,.017],[-.592,.021,.033,.021],[-.569,.024,.033,.026,0,11235424]];h(41,24,(y,M)=>{let b=Bt(-.681,-.569,M),[v,w,T,C]=zu(S,b),P=fn*y,R=T-w*mt(P),A=mt((R+.016-.009*M)*389)*jn((M-.31)/.36)*vr(0,e*$e(P)),E=jn((M-.23)/.076)*(.85+.19*mt((R+.013)*396)),I=Vn(m,Fu,Hn((M+.05)*2.91)-E*.45).multiplyScalar(.96+.043*A+.031*$e(P));return[C+v*$e(P)+(78e-5*A+.0019*E)*e,b,R,I]},!0,0,.072);for(let y=0;y<4;y++){let M=[.073,.079,.072,.054][y],b=.016*y-.016,v=e>0&&y>1,w=v?[-.031,-.645,b-.009]:[-.012*e,-.673-M,b-.011+.001*y],T=v?[[-.002,-.671,b],[-.015,-.689,b-.002],[-.034,-.684,b-.005],[-.04,-.666,b-.008]]:[[.001*e,-.67,b-.002],[-.001*e,-.674-M*.43,b-.005],[-.007*e,-.674-M*.79,b-.009]],C=A=>.64*jn((A-.18)/.063)+.54*jn((A-.547)/.067)+.48*jn((A-.797)/.073),P=v?[-.028,-.639,b-.0095]:[w[0]-4e-4*e,w[1]-.0066,w[2]-17e-5],R=A=>D2(vr(6e-5,1-bs((A-.926)/.074)**2));o([[0,-.647,b],...T,w,P],A=>(y===3?.00827:.00907)*(1-.303*A+.11*C(A))*R(A),(A,E)=>F2(Vn(Fu,m,C(A)*.65+.24*A),.94+.084*A+.036*mt(E*6.28)),39,12,.094),v||h(10,9,(A,E)=>{let I=(A-.5)*2,L=(E-.5)*2,F=Vn(15052702,E<.22?16571081:x,bs(.86*(1-Hn(E*5))+.59*Hn((E-.84)*6)+.28*I*I));return[w[0]+e*(.00719+.0014*L-.00165*I*I),w[1]+.0038+L*.0058*(1-.27*I*I),w[2]+.00487*I,F]},!1,0,.31)}return o([[-.012*e,-.614,0],[-.021*e,-.64,-.023],[-.026*e,-.662,-.033],[-.03*e,-.681,-.035]],y=>.015-.007*y+7e-4*mt(14*y),y=>Vn(Fu,m,y*.55),15,10,.093),a(-.03*e,-.681,-.035,.008,.008,.008,d),c(),s}function B2(i,e,t){let n=Ms(i,.074*e,.989,0),s=xr(n,t);s.shape([[-.509,.057,.056],[-.458,.072,.081],[-.362,.071,.085],[-.14,.085,.104],[0,.084,.098]],Zi),s.finish();let r=Ms(n,0,-.445,0),o=Ms(r,0,.445,0),a=xr(o,t);a.shape([[-.883,.04,.054],[-.757,.045,.056],[-.625,.058,.067],[-.553,.062,.079],[-.465,.07,.076],[-.41,.064,.061]],Zi),a.shape([[-.902,.053,.067],[-.839,.047,.056],[-.696,.064,.079],[-.567,.067,.083]],1778231,21,.19);for(let u of[-.578,-.603,-.814]){let l=u<-.72?.053:.068;a.shape([[u,l,l+.017],[u+.009,l+.003,l+.019]],Gn)}a.finish();let h=Ms(o,0,-.886,0),c=e<0?"L":"R";n.name="thigh."+c,r.name="knee."+c,h.name="ankle."+c;let f=xr(h,t);return f.shape([[-.071,.043,.121,-.051],[-.06,.053,.127,-.058],[-.039,.054,.128,-.058],[-.022,.052,.119,-.056],[-.01,.048,.094,-.029],[.016,.048,.067,-.005],[.07,.049,.058]],1579561),f.shape([[-.077,.05,.121,-.054],[-.071,.054,.124,-.054],[-.06,.054,.131,-.056]],1053993),f.shape([[-.06,.055,.131,-.055],[-.055,.055,.132,-.056]],Gn),f.line([[-.048,.036,.003],[0,.011,-.071],[.048,.036,.003]],.0042,Rt),f.finish(),{thigh:n,knee:r,foot:h,sign:e}}function V2(i,e){let t=Ms(i),n=!!e.userData.companion,s=n?5503403:_s,r=n?14548974:Hc,{surface:o,line:a,oval:h,finish:c}=xr(t,e),f=l=>.117*(1-.19*l)*Aa(1,4.5*l+.005);for(let l of $i){for(let p of $i){let g=(_,d)=>{let m=f(d);return[l*m*_,p*m*(.247-.238*_),-1.827+2.63*d]};for(let[_,d,m,x]of[[0,.102,n?13303775:13303807,s],[.102,.213,n?741941:734290,n?3571809:3498880],[.213,.27,Rt,Gn],[.27,.811,n?7925175:8903148,n?14221292:16317183],[.811,.92,n?3452790:4495538,n?8645307:8637673],[.92,1,n?11927515:13236991,r]])o(1,21,(S,y)=>[...g(Bt(_,d,S),y),S?x:m],!1,0,.82,_===0?3:0);for(let _=0;_<4;_++){let d=.93-_*.063;a([g(.19,d-.102),g(.59,d),g(.27,d-.019),g(.22,d+.009)],.003,Rt,10,5)}for(let _=0;_<3;_++){let d=.248-_*.048,m=.554-_*.072,x=[[0,.02*p,.838],[l*.104,.029*p,.774],[l*d,.034*p,.724],[l*(d+.044),p*.048,m]];a(x,S=>.029*(1-S*S),_===1?4234410:Rt,15,7,.75)}}h(l*.127,.017,.768,.035,.03,.072,Gn),h(l*.127,.044,.768,.021,.015,.045,s)}a([[0,0,.68],[0,0,1.249]],.038,Zi,4,12,.46);for(let l=0;l<11;l++){let p=.763+l*.046;a([[0,0,p],[0,0,p+.012]],l%5===0?.048:.041,l%5===0?Rt:Gn,2,12,.8)}h(0,0,.743,.089,.066,.135,Gn),h(0,.046,.747,.054,.036,.099,Rt),h(0,.067,.737,.041,.028,.07,s),h(0,0,1.254,.071,.049,.077,Rt),h(0,.041,1.252,.036,.022,.045,s);for(let l=0;l<8;l++){let p=.023*$e(2.4*l),g=1.79+.14*mt(4*l);a([[0,0,1.3],[p,-.04,1.424],[p*2,-.076,1.53],[p*4,-.114,g]],_=>.007*(1-.86*_),l%3?s:r,12,5,.32,5)}let u=c().geometry.getAttribute("heroData");for(let l=0;l<u.count;l++)u.getW(l)!==3&&u.setW(l,15);return t}function Uu(i=!1){let e=new di;e.name=i?"\u540C\u6E38":"\u5FA1\u5251";let t=Ms(e,0,1,0),n=Ms(t,0,-1,0),s=Ms(n,0,1.642,0),r={value:new Ke},o={value:0},a={value:0},h={value:new Je(0,+i)},c={value:new Ke},f={value:Array.from({length:4},()=>new B)},u=z2(r,o,a,Xp(e),h,c,f);u.userData.companion=i;let l=i?{light:16777215,blue:12371669,deep:3755632,edge:16055039,base:4739951}:{light:8904186,blue:2327985,deep:1198706,edge:14087935,base:1390935};U2(n,u,l),k2(s,u,i);let p=$i.map(y=>O2(n,y,u,l)),g=$i.map(y=>B2(n,y,u)),_=V2(e,u),d=qp(e,t,s,p,g,c,f);function m(y,M,b=0,v=0,w=0,T=b,C){let P=bs(b),R=bs(T),A=a.value=bs(P-R),E=bs(v),I=vr(-1,Aa(1,w)),L=y+(i?7:0),F=C?.weight||0;h.value.x=P+(1-P)*Hn(F*1.24),a.value*=1-F,t.position.x=t.rotation.y=0;let U=$e(Ut*P),z=$e(Ut*A),O=Hn((A-.054)/.946),q=Hn((A-.168)/.832);r.value.set(L*(4+1.2*i),R,Bt(E,.071*(C?.walk||0)+.206*(C?.run||0),F),I),o.value=M===0?0:Hn(($e(L*1.47+.32*mt(L*.83))-.992)*125);let $=$e(1.87*L),ne=Bt(-.105*E,-1.49,R)+A*(.036+.011*$);t.rotation.x=ne,t.position.z=-(1-P)*.105*E,t.position.y=Bt(1,1.03,R)+A*.011*$+.171*U+.073*z,t.rotation.z=.048*U-.059*z,s.rotation.x=-ne*.903-.041+.021*$e(1.81*L)-.16*R*vr(-.42,Aa(.53,e.rotation.x)),s.rotation.y=.16*I+.085*$e(.7*L)*(1-E),s.rotation.x+=A*.045,s.rotation.y-=A*(.434+.068*$e(L*.71)),s.rotation.z=-A*.039,s.position.y=1.642+.012*R,s.position.z=-.074*R;for(let ie=0;ie<2;ie++){let he=p[ie],{thigh:le,knee:oe,foot:_e,sign:Q}=g[ie],j=Q>0;le.rotation.y=_e.rotation.z=0,he.rotation.z=Q*(Bt(.273,.148,R)+.045*$e(2*L+Q)+.08*im(I))+.048*I,he.rotation.x=Bt(-.15-.14*E+Q*.22,-.102,R)+.039*mt(1.3*L+Q),he.rotation.y=Q>0?.28*(1-R):0,he.rotation.x=Bt(he.rotation.x,(j?.273:-.779)+.033*$,O)-U*(j?.156:.042),he.rotation.y=Bt(he.rotation.y,j?.443:-.43,O),he.rotation.z=Bt(he.rotation.z,(j?.281:-.309)+.042*mt(L*1.58),O)+Q*(.236*z+.138*U),le.rotation.x=Bt(Q*.193,Q*.038,R)+q*(j?.418:.127)+A*.025*$+U*(j?.237:.072),le.rotation.z=A*Q*.048,oe.rotation.x=q*(j?-.899:-.155)-U*(j?.463:.172)-.11*z,le.position.y=.977-.019*Q*E*(1-R),le.position.x=Q*Bt(.043,.068,R),le.position.z=0,_e.rotation.x=-le.rotation.x-ne*(1-R)-1.109*R,_e.rotation.x=Bt(_e.rotation.x,(j?-.576:-.442)-.042*$,A),_e.rotation.y=-Q*(.132+.12*A)}d(C,L,M);let H=Hn((h.value.x-.11)/.67);_.scale.set(1-.76*H,1-.57*H,1-.35*H),_.rotation.z=-.17*U,_.position.y=-.077*U,_.visible=h.value.x<.8}m(0,0);function x(y){return s.localToWorld(y.set(0,.044,-.029))}function S(){let y=s.getWorldQuaternion(new hn),M=sm(0,0,-1).applyQuaternion(y);return Math.atan2(M.x,-M.z)}return{root:e,update:m,portraitCenter:x,faceAngle:S}}var{sin:Gt,cos:Jn,abs:gS,PI:ji,max:rm,min:vS}=Math,Wc=ji*2,G2=(...i)=>new B(...i),Wn=2106161,ku=4805223,yr=16776689,qc=12963802;function H2(){let i=[],e=[],t=[],n=[];function s(h,c,f,u=!1){let l=i.length/3,p=u?h:h+1;for(let g=0;g<=c;g++)for(let _=0;_<p;_++){let[d,m,x,S,y=0]=f(_/h,g/c,_,g),M=new Ze(S);if(i.push(d,m,x),e.push(M.r,M.g,M.b),n.push(y),g<c&&_<h){let b=l+g*p+_,v=l+g*p+(_+1)%p;t.push(b,v,b+p,v,v+p,b+p)}}}function r(h,c=0,f=9){s(f,h.length-1,(u,l,p,g)=>{let[_,d,m,x,S,y=0]=h[g];return[c+y+m*Gt(Wc*u),d+x*Jn(Wc*u),_,S]},!0)}function o(h,c,f,u,l,p,g,_=8){s(_,5,(d,m)=>{let x=ji*(m-.5);return[h+u*Gt(d*Wc)*Jn(x),c+l*Jn(d*Wc)*Jn(x),f+p*Gt(x),g]},!0)}r([[-.344,.01,.015,.021,Wn],[-.246,.008,.075,.086,qc],[-.12,0,.108,.124,yr],[.01,0,.127,.124,yr],[.191,.009,.088,.075,yr],[.322,.016,.042,.034,qc],[.43,.014,.014,.013,Wn]],0,12),r([[-.913,.096,.004,.004,Wn],[-.835,.102,.043,.049,Wn],[-.742,.088,.028,.031,Wn],[-.621,.089,.029,.03,Wn],[-.491,.059,.031,.034,Wn],[-.344,.014,.036,.044,Wn],[-.243,.012,.047,.049,yr]]),r([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),o(0,.115,-.836,.044,.043,.073,yr),o(0,.148,-.845,.032,.015,.044,12657686);for(let h of[-1,1]){o(h*.041,.117,-.859,.009,.012,.013,Wn,6),r([[.156,-.02,.024,.025,ku],[.323,-.038,.014,.013,Wn],[.551,-.047,.009,.009,Wn],[.597,-.044,.014,.014,ku],[.648,-.051,.009,.009,Wn],[.941,-.063,.007,.008,Wn],[1.031,-.068,.001,.001,ku,.022*h]],h*.034,5),s(7,12,(c,f)=>{let u=Gt(f*ji),l=.065+.979*f,p=-.18-.072*Gt(f*ji)+.149*f*f+c*(.312+.178*u-.148*f),g=.058+.041*u+.062*Gt(ji*c)-.036*c-.089*f*f;return[h*l,g,p,c>.91?qc:yr,.93]});for(let c=0;c<19;c++){let f=c/18,u=rm(0,(f-.56)/.44),l=.111+.88*f,p=.006+.33*u,g=.046+.022*f+.015*u,_=.272+.14*Gt(ji*f)-.151*u*u,d=-.025+.038*Jn(ji*f);s(3,6,(m,x)=>{let S=l+p*x+(m-.5)*g*1.58*(1-x**4),y=d+x*_-(m-.5)*p*.23,M=.059+.075*Gt(ji*f)-.084*f*f-.049*x+.028*Gt(ji*x)-.015*m+.009*Gt(4*c)*x;return[S*h,M,y,x<.25?qc:c%3?Wn:3158852,1+.34*x]})}for(let c=0;c<4;c++)s(2,4,(f,u)=>[(.016+c*.024+.051*u+(f-.5)*.054*(1-u**4))*h,.075-.042*u+.024*Gt(ji*u),.15+u*(.335-.033*c),u<.34?yr:Wn])}let a=new bt;return a.setAttribute("position",new it(i,3)),a.setAttribute("color",new it(e,3)),a.setAttribute("plume",new it(n,1)),a.setIndex(t),a.computeVertexNormals(),a}function W2(i){let e=new Ko({vertexColors:!0,side:gt});return e.onBeforeCompile=t=>{t.uniforms.stamp=i,t.vertexShader=`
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
    `)},e}var Ou=[[112,172,2487,86,59,1.46,13,8],[42,135,2285,129,131,2.01,-12,5],[241,83,2023,70,162,2.66,11,6],[-202,68,1308,150,115,1.18,14,7],[-540,129,1050,153,138,2.66,-13,5],[-18,20,310,246,178,1.17,15,9],[39,82,135,280,310,2.36,-13,7],[-2090,56,-1530,235,180,3.48,14,7],[2370,41,1840,248,354,4.72,-12,6],[-75,74,-745,89,120,1.76,12,5],[1487,1587,-2642,121,64,1.38,14,8],[1408,1581,-2510,162,88,2.21,-13,5]];function om(i,e){let t=Ou.reduce((f,u)=>f+u[7],0),n=H2(),s={value:0},r=new Ai(new Float32Array(t*3),3);r.setUsage(Hs),n.setAttribute("stroke",r);let o=new ki(n,W2(s),t);o.name="\u4E91\u4E2D\u9E64",o.instanceMatrix.setUsage(Hs),o.frustumCulled=!1,o.count=0,i.add(o);let a=new Kt,h=G2();function c(f,u,l){let p=0;s.value=f;for(let g=0;g<Ou.length;g++){let[_,d,m,x,S,y,M,b]=Ou[g],v=y+f*M/((x+S)*.5),w=_+x*Jn(v),T=m+S*Gt(v);if(h.set(w,d,T).distanceToSquared(l.position)>530**2)continue;let C=Math.atan2(M*x*Gt(v),-M*S*Jn(v));for(let P=0;P<b;P++){let R=P+g*8,A=Math.ceil(P/2),E=(P%2?1:-1)*A*(4.65+.67*Jn(R*13))+.76*Gt(f*.93+R),I=A*(4.74+.95*Gt(1.25*R))+.38*Gt(f*.64+R),L=w+Jn(C)*E+Gt(C)*I,F=T-Gt(C)*E+Jn(C)*I,U=f*(8.88+.62*Jn(R*3.1))+R*2.16,z=.06+.94*Pn.smoothstep(Gt(f*.84+R*.94),-.65,.09),O=rm(d,e.ground(L,F)+29)+2.4*Gt(f*.5+R*.93)+.058*z*Jn(U);a.position.set(L,O,F),a.rotation.set(.034*Jn(f*.5+R*.93),C+.035*Gt(f*.94+R*.91),-.008*M+.054*Gt(f*.71+R),"YXZ"),a.scale.setScalar(1.028+.089*Jn(R*5.7)),a.updateMatrix(),o.setMatrixAt(p,a.matrix),r.setXYZ(p,U,z,R),p++}}o.count=p,p&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}return{update:c}}var vi=`
${Ci}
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
`,Kn=`
${Ci}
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
`;var po=20;function am(i){let e=Array.from({length:po},()=>new Ke),t=Array.from({length:4},()=>new Ke),n=new Float64Array(po).fill(-100),s=[0,0];i.solePoints={value:t},i.footprints={value:e},i.tracks={value:0};let r=0,o=-1;function a(h,c,f){let u=h?.weight>.94&&t[c*2].w<=.94;for(let l=0;l<2;l++){let p=t[c*2+l];if(!h?.weight){p.w=0;continue}let g=h.feet[l],_=Math.sin(g.yaw),d=Math.cos(g.yaw);p.set(g.x+.045*_,g.y,g.z-.045*d,h.weight),!(g.stone||g.free||g.y>4&&g.y<698||h.phase!=="walk")&&(!u&&(h.steps===s[c]||h.stepSide!==g.sign)||(e[r].set(g.x,g.z,d,_),n[r]=f,r=(r+1)%po))}s[c]=h?.steps||0}return(h,c)=>{if(o!==c?.transit){o=c?.transit,n.fill(-100),r=0;for(let u of t)u.w=0}a(c?.gait,0,h),a(c?.escort?.active?c.escort.gait:null,1,h);let f=0;for(let u=0;u<po;u++){let l=1-X(8,14,h-n[u]);if(!l){e[u].z=e[u].w=0;continue}f=u+1;let p=e[u],g=l/Math.max(1e-5,Math.hypot(p.z,p.w));p.z*=g,p.w*=g}i.tracks.value=f}}var lm=`
uniform vec4 footprints[${po}];
uniform int tracks;
float impression(vec2 p){
  float strength=0.;
  for(int i=0;i<${po};i++){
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
`;var Ji=358.5,Ki=1766,Xn=.996,_r=Math.cos(Xn),br=Math.sin(Xn),$t=(i,e)=>(i-Ji)*_r+(e-Ki)*br,Dn=(i,e)=>(e-Ki)*_r-(i-Ji)*br,ws=(i,e)=>[Ji+_r*i-br*e,Ki+br*i+_r*e],Ca=15.8,Yc=10.7,Zc=-.72,Ea=i=>Zc+Yc*Math.sqrt(Math.max(0,1-(i/Ca)**2)),bn=i=>8.35+3.96*Math.cos(Math.PI*Pe(Math.abs(i)/32)),dn=25.4,qn=bn(21),Mn=(i,e)=>Math.abs(i-Ji)+Math.abs(e-Ki)<83;function Ra(i,e,t=0){if(!Mn(i,e))return!1;let n=$t(i,e),s=Math.abs(Dn(i,e));return Math.abs(n)<35+t&&s<(n>18?5.6:3.64)+t}var Xc=i=>Ea(i+.6)-2.78,cm=(i,e)=>i<13.53&&e<=Xc(i)+1.59;function hm(i,e,t,n){if(!Mn(i,e))return n;let s=$t(i,e),r=Math.abs(Dn(i,e)),o=Math.abs(s);if(r>20||o>42||cm(o,t))return n;let a=Math.max(r-4.35,o-33.35),h=bn(s)+(o<22?2.52:1.62),c=Math.hypot(s-dn,r),f=qn+12.3-2.43*X(.5,4.1,c),u=Math.max(Math.abs(s-dn),r);return Math.max(n,h*(1-X(0,9.4,a)),f*(1-X(6.5,16.8,u)))}function $c(i){if(!Mn(i.x,i.z))return i.y;let e=Math.abs($t(i.x,i.z)),t=Math.abs(Dn(i.x,i.z));return t>=14.5||!cm(e,i.y)?i.y:Math.min(i.y,Xc(e)+1.61*X(4.37,14.5,t))}function um(i,e,t){if(!Mn(i.x,i.z))return;let n=Math.abs(Dn(i.x,i.z));if(n>14.5)return;let s=$t(i.x,i.z),r=$t(t.x,t.z);if(!(Math.abs(Dn(t.x,t.z))<=4.37&&t.y<=Xc(Math.abs(r))+.05)){let u=$c(i);i.y>u&&(i.y=u,e.y=Math.min(0,e.y));return}if(n>4.37)return;let a=(Math.max(1.05,Math.min(t.y,i.y))+2.78-Zc)/Yc,h=Math.max(Math.abs(r),Ca*Math.sqrt(Math.max(0,1-a*a))-.6),c=Pe(s,-h,h)-s;if(c){i.x+=c*_r,i.z+=c*br;let u=e.x*_r+e.z*br;u*c<0&&(e.x-=u*_r,e.z-=u*br)}let f=Xc(Math.abs(s+c));i.y>f&&(i.y=f,e.y=Math.min(0,e.y))}function fm(i,e,t,n=0){if(!Mn(i,t))return!1;let s=$t(i,t),r=Math.abs(Dn(i,t));return Math.abs(s-dn)<5.66&&r<5.66&&e>qn+3.64&&e<qn+9.7?!0:n>.01?s>21&&s<30&&r<4.63?e<qn-.143:Math.abs(s)<32&&r<3.4&&e>Ea(s)-.37&&e<bn(s)-.119:Math.abs(s)<32&&r<3.4&&e>Ea(s)-.37&&e<bn(s)+1.34}var jc=-23.02,dm=4.264,Gu=[...[-1,1].flatMap(i=>[-1,1].map(e=>[dn+i*dm,qn+5.226,e*dm,1.28])),...[-1,1].map(i=>[jc,bn(jc)+4.57,i*4.089,1.226])],Vu=Gu.map(([i,e,t,n])=>{let[s,r]=ws(i,t);return[s,e-.915*n,r]}),q2=Vu.map(i=>"vec3("+i.map(e=>e.toFixed(4)).join(",")+")").join(","),Bu=`vec2(${Ji.toFixed(2)},${Ki.toFixed(2)})`,mo=`
const vec3 coals[6]=vec3[6](${q2});
float lampPower(float t){
  return (1.-smoothstep(-.193,.162,climate.x))*(.946+.031*cos(t*3.1)+.022*sin(t*7.17));
}
vec3 warmStone(vec3 pos,vec3 n,float t){
  float lit=lampPower(t);
  if(lit<.001||distance(pos.xz,${Bu})>51.)return vec3(0.);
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
  if(lit<.001||distance(pos.xz,${Bu})>55.)return vec3(0.);
  vec3 dir=reflect(-view,n);
  float value=.0;
  for(int i=0;i<6;i++){
    vec3 gap=coals[i]-pos;
    float d=dot(gap,gap);
    float k=max(.0,dot(normalize(gap),dir));
    value+=(.014+1.23*pow(k,232.)+4.15*pow(k,1576.))*178./(87.+d);
  }
  value*=1.-smoothstep(36.,54.,distance(pos.xz,${Bu}));
  return vec3(1.,.331,.046)*lit*value;
}
`;function pm(i,e){let t=new Qt,n=new Ct(2,2);t.setAttribute("position",n.attributes.position),t.setIndex(n.index),t.setAttribute("wick",new Ai(new Float32Array(Vu.flat()),3)),t.instanceCount=Vu.length;let s=new nt({uniforms:{tm:e.tm,climate:e.climate},transparent:!0,depthWrite:!1,blending:Vi,vertexShader:`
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
    }`}),r=new tt(t,s);return r.frustumCulled=!1,r.renderOrder=9,r.name="\u6843\u6EAA\u706F\u706B",i.add(r),r}var X2=`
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
}`,Y2=`
${vi}
${Kn}
${Ln}
${kc}
${mo}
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
    float zEye=dot(cameraPosition.xz-vec2(${Ji},${Ki}.),vec2(${-Math.sin(Xn)},${Math.cos(Xn)}));
    float deckY=p.x<21.?8.35+3.96*cos(.09817477*min(32.,abs(p.x))):${qn};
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
}`,vm=Math.PI*2,Pa=(i,e,t)=>new B(i,e,t),ei=(i,e=0,t=1)=>[...new Ze(i).multiplyScalar(t).toArray(),e],Ia=(i,e)=>i.map((t,n)=>n<3?t*e:t),Jc=ei(10065805,1),Qn=ei(7766406),Ss=ei(14143150),li=ei(12500142),Qi=ei(11487024,2),Hu=ei(13126445,2),Mr=ei(5516840,2),es=ei(2178117,2),Z2=ei(4482413,2),mm=ei(7117211,2),Dt=ei(15250518,2),$2=ei(15952934,3),La=ei(2397323,2),j2=ei(1195328,2);function gm(){let i=[],e=[];function t(c,f,u,l){i.push(...c,...f,...u),e.push(...l,...l,...l)}function n(c,f,u,l,p){t(c,f,u,p),t(u,l,c,p)}function s(c,f,u,l,p,g,_){let d=c-l/2,m=c+l/2,x=u-g/2,S=u+g/2,y=f-p/2,M=f+p/2,b=[d,y,x],v=[m,y,x],w=[m,y,S],T=[d,y,S],C=[d,M,x],P=[m,M,x],R=[m,M,S],A=[d,M,S];n(b,v,w,T,_),n(C,P,R,A,_),n(b,C,P,v,_),n(v,P,R,w,_),n(w,R,A,T,_),n(T,A,C,b,_)}function r(c,f,u,l,p=u,g=8){let _=Pa(...f).sub(Pa(...c)).normalize(),d=_.clone().cross(Math.abs(_.z)<.913?Pa(0,0,1):Pa(1,0,0)).normalize(),m=d.clone().cross(_);function x(M,b,v){let w=(M+.5)/g*vm;return Pa(...b).addScaledVector(d,v*Math.cos(w)).addScaledVector(m,v*Math.sin(w)).toArray()}let S=x(0,c,u),y=x(0,f,p);for(let M=1;M<=g;M++){let b=x(M,c,u),v=x(M,f,p);n(S,y,v,b,l),M>1&&M<g&&(t(x(0,c,u),S,b,l),t(x(0,f,p),y,v,l)),S=b,y=v}}let o=(c,f,u,l,p,g,_=p,d)=>r([c,f,u],[c,f+l,u],p,g,_,d);function a(){let c=new bt;return c.setAttribute("position",new it(i,3)),c.setAttribute("paint",new it(e,4)),c.computeVertexNormals(),c.computeBoundingSphere(),c}function h(c,f,u,l){for(let p of[c,f,u,u,l,c])i.push(...p.p),e.push(...p.col)}return{tri:t,square:n,block:s,rod:r,post:o,finish:a,banner:h}}function J2(i,e){let{square:t,block:n,post:s,rod:r}=i,o=_t(20170318),a=(f,u,l)=>[Math.sin(f)*(Ca+u),Zc+Math.cos(f)*(Yc+u),l],h=43,c=Math.PI/h;for(let f=0;f<h;f++){let u=-Math.PI/2+c*f,l=u+c,p=u+.00118,g=l-.00118,_=f===Math.floor(h/2),d=Ia(li,.77+.35*o()),m=_?1.54:.921;for(let x of[1,-1]){let S=x*2.72,y=x*(_?3.12:2.905+.047*o()),M=b=>{let[v]=a(b,0,S);return[v,bn(v)-.15,S]};t(a(u,0,S),a(l,0,S),M(l),M(u),Jc),t(a(p,-.035,y),a(g,-.035,y),a(g,m,y),a(p,m,y),_?Ss:d),t(a(p,m,S),a(g,m,S),a(g,m,y),a(p,m,y),li),t(a(p,0,S),a(g,0,S),a(g,-.035,y),a(p,-.035,y),d);for(let b of[p,g])t(a(b,0,S),a(b,m,S),a(b,m,y),a(b,-.035,y),Qn);e.rod(a(u,1.037,x*2.783),a(l,1.037,x*2.783),.109,Ss,.109,6)}t(a(u,.018,-2.725),a(l,.018,-2.725),a(l,.018,2.725),a(u,.018,2.725),Qn);for(let x=-2;x<=2;x++){let S=x*1.09-.534,y=S+1.068;e.square(a(p,0,S),a(g,0,S),a(g,0,y),a(p,0,y),Ia(d,.64+.15*o()))}}for(let f of[-1,1]){for(let u=Ca;u<32-.001;){let l=Math.min(32,u+1.25);for(let p of[-2.72,2.72])t([u*f,-2.6,p],[l*f,-2.6,p],[l*f,bn(l)-.14,p],[u*f,bn(u)-.14,p],Jc);u=l}n(f*23.9,-1.21,0,16.2,1.56,5.42,Qn);for(let u of[-1,1]){let l=f*18.42,p=u*2.78;n(l,1.04,p,2.56,4.98,1.67,Jc),n(l,3.68,p,2.8,.34,1.962,li),n(l,3.97,p,2.42,.25,1.63,Qn),n(l,4.176,p,2.11,.19,1.36,Ss);for(let g=0;g<5;g++)e.block(l,.05+.51*g,p,2.596,.464,1.704,Ia(Qn,.84+o()*.41))}}for(let f of[-1,1]){for(let[u,l,p,g]of[[.69,3.09,.19,Qn],[.602,3.24,.08,Ss],[.501,3.31,.06,j2],[.301,3.36,.11,Dt],[.21,3.465,.15,La]])r([0,10.81,l*f],[0,10.81,(l+p)*f],u,g,u*.94,12);for(let u of[-1,1])for(let l=0;l<3;l++){let p=10.362+l*.281;r([u*.43,p,3.041*f],[u*(1.82+.45*l),p+.615,3.041*f],.151,Ss,.049,6)}}for(let f=-64;f<42;f++){let u=f*.5,l=u+.5,p=bn(u+.25);n(u+.25,p-.245,0,.503,.441,5.86,Ia(li,.84+o()*.18));for(let g of[-1,1]){let _=2.93*g,d=(m,x,S)=>[m,bn(m)+x,_+S*g];t(d(u,-.45,.115),d(l,-.45,.115),d(l,-.15,.115),d(u,-.15,.115),Qn),t(d(u,-.15,.115),d(l,-.15,.115),d(l,-.15,-.31),d(u,-.15,-.31),li),t(d(u,-.45,.115),d(l,-.45,.115),d(l,-.45,-.31),d(u,-.45,-.31),Qn),t(d(u,-.19,-.09),d(l,-.19,-.09),d(l,.18,-.09),d(u,.18,-.09),li),t(d(u,.18,-.09),d(l,.18,-.09),d(l,.18,-.71),d(u,.18,-.71),Ss),t(d(u,.18,-.71),d(l,.18,-.71),d(l,-.21,-.71),d(u,-.21,-.71),Qn)}}for(let f of[-1,1]){let u=f*2.567;for(let l=0;l<=22;l++){let p=-31.5+52.5*l/22,g=bn(p);if(n(p,g+.654,u,.362,1.371,.367,li),n(p,g+1.364,u,.478,.132,.478,Qn),s(p,g+1.431,u,.177,.205,Ss,.147),s(p,g+1.6,u,.21,.139,li,.016),l===22)break;let _=p+52.5/22,d=bn(_),m=(x,S,y)=>r([p,g+x,u],[_,d+x,u],S,y,S,4);m(1.146,.154,Ss),m(.421,.115,li);for(let x=1;x<=4;x++){let S=x*.2,y=p+(_-p)*S,M=g+(d-g)*S;e.block(y,M+.77,u,.108,.689,.173,li),e.block(y,M+.767,u,.213,.211,.202,Qn)}}}}function K2(i,e,t,n,s,r=1){let o=(a,h,c,f,u,l=8)=>i.post(t,n-h*r,s,(h-a)*r,c*r,u,f*r,l);o(0,.43,.019,.02,Dt),o(.39,.57,.311,.061,es),o(.54,.6,.264,.264,Dt),o(.6,.749,.311,.213,Hu),o(.741,1.09,.314,.314,$2),o(1.08,1.238,.199,.314,Hu),o(1.239,1.31,.223,.223,Dt),o(1.3,1.4,.026,.186,es);for(let a=0;a<8;a++){let h=(a+.5)*vm/8,c=Math.sin(h)*r,f=Math.cos(h)*r,u=(l,p)=>[t+p*c,n-l*r,s+p*f];e.rod(u(.603,.221),u(.76,.316),.014,Dt,.015,4),e.rod(u(.76,.316),u(1.08,.316),.016,Dt,.016,4),e.rod(u(1.08,.316),u(1.216,.22),.016,Dt,.014,4)}for(let a of[-1,0,1]){let h=(g,_)=>[t+r*g,n-r*_,s+a*.036*r],c=(g,_,d)=>({p:h(g,_),col:[...Hu.slice(0,3),4+d*r]}),f=c(-.047,1.38,0),u=c(.047,1.38,0),l=c(.069+a*.071,1.988-a*.061,.77),p=c(-.051+a*.071,1.991-a*.061,.77);e.banner(f,u,l,p)}}function Q2(i,e){let{square:t,block:n,post:s,rod:r}=i,o=dn,a=qn,h=_t(6312);n(o,a*.5-1,0,8.75,a+1.6,8.39,Jc),n(o,a-.56,0,9,.41,8.61,Qn),n(o,a-.192,0,9.12,.361,8.821,li);for(let f=0;f<7;f++)n(o+4.54+.46*f,a-.528-.183*f,0,.496,.754,5.436,li);for(let f of[-1,1]){for(let g of[-1,1]){let _=o+f*3.039,d=g*3.039;n(_,a+.132,d,.932,.29,.93,li),s(_,a+.21,d,.311,.486,Qn,.342),s(_,a+.489,d,.158,.335,Ss,.41),s(_,a+.63,d,4.18,.269,Qi,.219,12);for(let[m,x]of[[.697,.14],[.919,.054],[3.46,.09],[3.937,.049],[4.071,.128]])s(_,a+m,d,x,.279,Dt,.278,12);for(let m=0;m<3;m++){let x=3.962+m*.241;n(_+f*m*.25,a+x,d+g*m*.25,.946+m*.4,.25,.4,Mr),n(_+f*m*.25,a+x+.052,d+g*m*.25,.47,.245,.9+m*.4,m===1?La:Qi),e.block(_+f*m*.25,a+x+.122,d+g*m*.25,.959+m*.4,.063,.43,Dt)}for(let[m,x]of[[-f,0],[0,-g],[f,0],[0,g]]){let S=m*f+x*g<0?1.265:1.496,y=[_+m*S,a+4.358,d+x*S];r([_,a+3.396,d],y,.135,Qi,.181,6),e.rod([_,a+3.287,d],[y[0],a+4.24,y[2]],.041,Dt,.052,6)}for(let m=0;m<4;m++){let x=o+f*(2.91+.287*m),S=g*(2.919+.287*m);r([x,a+4.397+m*.061,S],[x+f*.831,a+4.895+m*.149,S+g*.831],.101,Mr,.076)}}for(let g=0;g<2;g++){let _=(d,m,x,S,y,M=3.04)=>{g?n(o+M*f,a+d,0,S,x,m,y):n(o,a+d,M*f,m,x,S,y)};_(4.339,8.6,.474,.34,Mr),_(4.178,7.81,.276,.378,La),_(4.005,7.998,.061,.381,Dt),_(4.411,7.655,.062,.388,Dt),_(4.618,9.772,.228,.419,Qi,4.134);for(let d=-5;d<=5;d++){let m=o+(g?f*3.047:d*.437),x=g?d*.437:f*3.047;e.block(m,a+4.199,x,g?.399:.165,.163,g?.165:.399,Dt)}_(6.459,4.116,1.567,.209,es,1.956),_(6.832,4.62,.209,.314,Qi,1.956),_(6.155,4.213,.074,.243,Dt,1.956);for(let d=-6;d<=6;d++){let m=o+(g?f*2.06:d*.317),x=g?d*.317:f*2.06;e.block(m,a+6.449,x,g?.111:.054,.65,g?.051:.119,Dt)}}let u=3.172*f;n(o,a+.526,u,6.14,.176,.806,Mr),n(o,a+1.109,u+.168*f,6.11,.156,.223,Qi);for(let g=-6;g<=6;g++){let _=o+g*.436;n(_,a+.808,u+.168*f,.086,.532,.125,Qi),g%4===0&&n(_,a+.236,u,.397,.507,.48,Qi)}let l=jc,p=bn(l);s(l,p,2.633*f,.811,.364,Qn,.243),s(l,p+.731,2.633*f,4.239,.163,Mr,.108),s(l,p+4.872,2.633*f,.506,.192,Dt,.024),r([l,p+4.59,1.81*f],[l,p+4.59,4.531*f],.127,Qi,.119,4),r([l,p+3.669,2.633*f],[l,p+4.59,3.671*f],.083,Mr,.086,4)}function c(f,u,l,p,g,_){let d=(x,S,y,M=0)=>{let b=f*y,v=b*S,w=[b,v,-b,-v][x],T=[v,-b,-v,b][x],C=y**3*(S*S*.24+.76*S**4);return[o+w,a+u+l*(1-y)**2+p*C+M,T]},m=g?9:7;for(let x=0;x<4;x++){for(let b=0;b<m;b++){let v=g?.016:.299,w=v+(1-v)*b/m,T=v+(1-v)*(b+1)/m;for(let C=0;C<_;C++){let P=-1+C*2/_,R=P+2/_;t(d(x,P,w),d(x,R,w),d(x,R,T),d(x,P,T),Ia(Z2,.866+.213*h())),e.square(d(x,P,w,-.247),d(x,R,w,-.247),d(x,R,T,-.247),d(x,P,T,-.247),Mr);for(let A of[-1,1]){let E=.247/_*A;e.square(d(x,P+E,w),d(x,P,w,.103*w),d(x,P,T,.103*T),d(x,P+E,T),mm)}b===m-1&&(t(d(x,P,1,-.247),d(x,R,1,-.247),d(x,R,1),d(x,P,1),es),e.rod(d(x,P,1,-.111),d(x,P,1.013,-.111),.102,mm,.088),e.rod(d(x,P,1.013,-.111),d(x,P,1.016,-.111),.044,Dt,.044),r(d(x,P,1,-.238),d(x,R,1,-.238),.047,Dt,.047,4))}r(d(x,1,w,.071),d(x,1,T,.071),.174,es,.175),e.rod(d(x,1,w,.235),d(x,1,T,.235),.06,Dt,.06,6)}for(let b=0;b<=6;b++){let v=b/3-1;for(let w=0;w<3;w++){let T=.54+.153*w;r(d(x,v,T,-.291),d(x,v,T+.153,-.291),.098,Qi,.085,4)}}let S=d(x,1,1,.071),y=d(x,1,1.059,.212),M=d(x,1,1.097,.678);if(r(S,y,.177,es,.17),r(y,M,.164,es,.019),e.rod(d(x,1,1,.257),d(x,1,1.061,.36),.068,Dt,.051),e.rod(d(x,1,1.061,.36),M,.049,Dt,.033),!g){let[b,v,w]=d(x,1,.987,-.24);e.post(b,v-.37,w,.38,.019,Dt),e.post(b,v-.72,w,.39,.193,Dt,.067),e.post(b,v-.719,w,.093,.235,es,.176),e.post(b,v-.891,w,.22,.032,Dt),e.post(b,v-1.252,w,.36,.015,La,.075,6)}}}c(5.365,4.986,3.08,1.173,!1,31),c(3.648,7.353,2.237,.862,!0,23);for(let[f,u,l,p,g]of[[9.196,.264,.611,.421,es],[9.46,.191,.421,.371,Dt],[9.651,.273,.41,.48,La],[9.924,.361,.48,.121,Dt],[10.261,.322,.124,.205,es],[10.577,.86,.159,.018,Dt]])s(o,a+f,0,u,l,g,p,12)}function e3(){let i=gm(),e=gm();J2(i,e),Q2(i,e);for(let t of Gu)K2(i,e,...t);return[i.finish(),e.finish()]}function xm(i,e){let t=new nt({uniforms:e,vertexShader:X2,fragmentShader:Y2,side:gt}),[n,s]=e3().map(o=>{let a=Xs(new tt(o,t));return a.rotation.y=-Xn,a.name="\u6843\u6EAA\u6E21",a.position.set(Ji,0,Ki),i.add(a),a}),r=pm(i,e);return o=>{let a=o.position,h=(a.x-Ji)**2+(a.z-Ki)**2+a.y**2;r.visible=h<534**2&&e.climate.value.x<.16,s.visible=h<320**2,n.visible=h<3180**2}}var Wu=new WeakMap;function t3(i){if(Wu.has(i))return Wu.get(i);let e=new Set,t=new Oi,n=new ot,s=i.onBeforeRender;return i.onBeforeRender=function(r,o,a,h){s.call(this,r,o,a,h),t.setFromProjectionMatrix(n.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(let c of e)c(a,t)},Wu.set(i,e),e}function Ys(i,e,t){let n=t3(i),s=[],r=!0;function o(a,h){if(!a.layers.test(e.layers))return;for(let f of s){let u=h.intersectsBox(f.box);u!==f.shown&&(f.shown=u,r=!0)}if(!r)return;r=!1;let c=0;for(let f of s)f.shown&&(t.array.set(f.points,c),c+=f.points.length);e.geometry.instanceCount=c/t.stride,e.visible=c>0,c&&(t.clearUpdateRanges(),t.addUpdateRange(0,c),t.needsUpdate=!0)}return n.add(o),{reset(){return r=!0,s.length=0,s},dispose(){n.delete(o),s.length=0}}}var Da=[{x:252,z:-1656,inward:1,width:9.2,origin:1.4,steps:[[0,12,43],[20,32,84],[40,52,127]],rise:6.4},{x:-2616,z:-1616,inward:-1,width:13.9,origin:-1.3,steps:[[0,16,96],[24,40,159],[52,68,218]],rise:12.6}];var{sin:ts,cos:Na}=Math,Zs=(i,e)=>i.z+i.width*(.27*ts(e*.088+i.origin)+.14*ts(e*.168+i.origin)),Kc=(i,e)=>i.width*(.902+.119*Na(e*.203-i.origin)+.077*ts(e*.42));function go(i,e,t=1){for(let n of Da){if(Math.abs(e-n.z)>40+t)continue;let s=(i-n.x)*n.inward;if(!(s<-9-t||s>n.steps.at(-1)[1]+36+t)&&Math.abs(e-Zs(n,s))<Kc(n,s)+t)return!0}return!1}function i3(){let e=new Uint8Array(65536),t=_t(32881),n=[4,8,16,32,64,128].map(r=>{let o=Float32Array.from({length:r*r},()=>t()-.5),a=(h,c)=>o[h%r+r*(c%r)];return(h,c)=>{let f=h*r/256,u=c*r/256,l=Math.floor(f),p=Math.floor(u),g=X(0,1,f-l),_=X(0,1,u-p);return(a(l,p)*(1-g)+a(l+1,p)*g)*(1-_)+(a(l,p+1)*(1-g)+a(l+1,p+1)*g)*_}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=.5;for(let h=0;h<6;h++)a+=n[h](o,r)*.723*.793**h;e[o+r*256]=Math.min(255,Math.max(0,a*255))}let s=new Ft(e,256,256,_n);return s.wrapS=s.wrapT=Ot,s.generateMipmaps=!0,s.minFilter=Wt,s.magFilter=ft,s.needsUpdate=!0,s}var ym=(i,e)=>.68*ts(i*8+e)+.43*Na(i*18.6-e)+1.05*ts(e*.4+3.4*i);function s3(i){let e=[],t=[],n=[],s=[],r=(a,h,c)=>{let f=e.length/3;for(let u=0;u<=h;u++)for(let l=0;l<=a;l++){let p=l/a*2-1,g=u/h,[_,d,m,x,S,y,M,b]=c(p,g);if(e.push(i.x+_*i.inward,d,m),t.push(p,g,x,S),n.push(y,M,b,i.inward),l<a&&u<h){let v=f+l+(a+1)*u,w=v+a+1;s.push(v,w,v+1,v+1,w,w+1)}}};for(let a=0;a<i.steps.length;a++){let[h,c,f]=i.steps[a],u=a?i.steps[a-1][2]+.94:0,l=a===i.steps.length-1,p=l?c+38:i.steps[a+1][0],g=f-u,_=a*.43+i.origin*.86;r(60,30,(d,m)=>{let x=p+(c-p-.47)*m+ym(d,_)*m,S=Zs(i,x)+d*Kc(i,x)*1.16,y=f+(l?i.rise:1)*(1-m)+.272*ts(7*d+m*11)+.197*Na(d*13.4-m*8);return[x,y,S,1,(p-c)*.23,l?0:1,_,0]});for(let d=0;d<3;d++)r(95,53,(m,x)=>{let S=m*11+_+.35*d,y=.44*ts(S*2.15)+.55*Na(S*1.454)+.33*ts(S*4.419),M=(1+.021*d)*(1+.03*x+.124*x*x),b=c+ym(m,_)*(1-.43*x)-x*(c-h+1.53+d*1.67+y*1.083),v=Zs(i,c)+(Zs(i,h)-Zs(i,c))*x+Kc(i,c)*m*M+.53*ts(x*6.8+S)*x,w=f-(g+1.2)*x*x+.278*ts(7*m+(1-x)*11)+.192*Na(m*13.4-8);return[b,w,v,d===0?0:2,Math.sqrt(2*g/9.81),1-d*.224,_+d*.193,y]});a===0&&r(69,33,(d,m)=>[h+4-m*36,.021,Zs(i,h)+d*i.width*1.86,3,1,1,_,0])}let o=new bt;return o.setAttribute("position",new it(e,3)),o.setAttribute("channel",new it(t,4)),o.setAttribute("flow",new it(n,4)),o.setIndex(s),o.computeBoundingSphere(),o}var r3=`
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
`,o3=`
${vi}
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
`;function _m(i,e){let t=new nt({uniforms:{...i.userData.weather,tm:e.tm,weather:e.weather,foamMap:{value:i3()}},vertexShader:r3,fragmentShader:o3,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0});for(let n of Da){let s=new tt(s3(n),t);s.name="\u98DE\u7011",s.renderOrder=5,i.add(s),a3(i,n,t.uniforms)}}function bm(i,e,t,n,s){for(let r of Da){if(Math.abs(t-r.z)>n+40||Math.abs(e-r.x)>n+101)continue;let o=_t(442905);for(let a=0;a<r.steps.length;a++){let[h,c,f]=r.steps[a],u=a?r.steps[a-1][2]+.9:0;for(let l=0;l<175;l++){let p=o(),g=o()<.5?1:-1,_,d,m,x=.67+o()**1.45*2.93;p<.345?(m=(.735+.729*o())*g,_=c-2.8+o()*6.1,d=f-x*(.24+.66*o())):p<.81?(m=(.881+.614*o())*g,_=h+(c-h)*o(),d=u+(f-u)*((_-h)/(c-h))**1.15):(m=(.23+1.25*o())*g,_=h-2-7*o(),d=u-x*(.51+.45*o()));let S=r.x+_*r.inward,y=Zs(r,_)+m*Kc(r,_),M=.92+.876*o(),b=.64+.775*o(),v=.5+.42*o(),w=o(),T=o()*.81;if(S<e||y<t||S>=e+n||y>=t+n)continue;let C=i.height(S,y);if(d-C>x*.48)continue;let P=p<.81?x*1.01:0,R=Math.min(d-.382*x,C-.13*x);s.push(S+P*r.inward,R,y,w,M*x*1.19,b*x,v*x*1.41,T*.63),p<.81&&x>1.6&&s.push(S+(P+x*.24)*r.inward,R-b*x,y,T,M*x*1.075,b*x*1.56,v*x*1.62,w*.26)}}}}function a3(i,e,t){let n=new Qt,s=new Ct(1,1);n.setAttribute("position",s.attributes.position),n.setIndex(s.index);let r=[],o=_t(7331);for(let c=0;c<e.steps.length;c++){let f=e.steps[c][0],u=c?e.steps[c-1][2]+1.15:.35;for(let l=0;l<62;l++)r.push(e.x+e.inward*(f-2-o()*2),u,Zs(e,f)+(o()-.5)*e.width*1.98,o())}n.setAttribute("base",new Ai(new Float32Array(r),4)),n.instanceCount=r.length/4;let a=new nt({uniforms:t,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
     }`}),h=new tt(n,a);n.boundingSphere=new ri(new B(e.x,98,e.z),195),h.renderOrder=6,i.add(h)}function Mm(i){let e=0;for(let t of Da){let n=Math.hypot(i.x-t.x-t.inward*22,i.z-t.z,.76*(i.y-55));e=Math.max(e,1-X(8,198,n))}return e}var l3=`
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
`,c3=`
${vi}
${Kn}
${Ln}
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
`,qu=[[224,12,1224,2,18200],[80,12,389,1,17300],[32,14,152,1,14300],[12,16,52,1,18600]];function h3(i,e,t,n){let[s,r]=qu[e],o=_t(Math.imul(t,1748741)^Math.imul(n,531149)^Math.imul(71372,e+1)),a=[],{height:h}=i;for(let c=0;c<r*r;c++){let f=(t+(c%r+o())/r)*s,u=(n+(Math.floor(c/r)+o())/r)*s,l=h(f,u);if(l<-1.08||l>794)continue;let p=i.slope(f,u),g=1-X(.6,4.8,l),_=.5+.26*Math.sin(f*.117+u*.158)+.24*Math.sin(u*.051-f*.037),d=X(.373,1.09,p),m=X(.119,.674,p),x=e===0,S=X(.65,1.68,p),y=x?d*(.39+.731*_):e===1?(.327*m+.34*g)*(.38+.71*_)*(1-.97*d):e===2?(.21*m+.5*g+.012)*(1-.91*d)*(.38+1.04*_):(.1+.65*g+.15*m)*(.2+1.17*_)*(1-.9*d);if(o()>y)continue;let M=x?(5.7+9.89*o())*(.58+.51*d+.215*S):e===1?(.63+2.449*o())*(.52+.53*m+.291*S):e===2?.12+.54*o()**1.6:.021+.133*o()**1.5,b=Math.atan2(h(f,u+3)-h(f,u-3),h(f+3,u)-h(f-3,u)),v=1+Math.floor(3.1*o());for(let w=0;w<v;w++){let T=M*1.46*w,C=b+1.574+(o()-.5)*1.47,P=f+T*Math.cos(C),R=u+T*Math.sin(C),A=h(P,R),E=M*(w===0?1:.311+.62*o())*(x?.39+.61*X(3,45,A):1),I=E*(x?.367+.349*o():.4+.392*o()+d*.14),L=E*(x?.61+.34*o():.537+.486*o()),F=E*(x?.871+1.11*o():.823+.673*o());!x&&e>0&&i.slope(P,R)>.95+o()*.16||go(P,R,E*.29)||Ra(P,R,E*.58)||a.push(P,A-I*(x?.41+.29*o():.26+.43*o()),R,o(),L,I,F,b+(o()-.5)*(x?.63:1.3))}}return e===1&&bm(i,t*s,n*s,s,a),new Float32Array(a)}function u3(i,e){let t=[];for(let n=0;n<i.length;n+=256){let s=i.subarray(n,n+256),r=new un,{min:o,max:a}=r;for(let h=0;h<s.length;h+=8){let c=s[h],f=s[h+1],u=s[h+2],l=1.94*Math.max(s[h+4],s[h+6])+.14,p=3.21*s[h+5]+(e===0?3.8*l:.05);o.x=Math.min(o.x,c-l),a.x=Math.max(a.x,c+l),o.y=Math.min(o.y,f-p),a.y=Math.max(a.y,f+p),o.z=Math.min(o.z,u-l),a.z=Math.max(a.z,u+l)}t.push({box:r,points:s,shown:!1})}return t}function f3(i,e,t,n,s){let[r,,o,a,h]=qu[n],c=new jo(1,a),f=c.attributes.position;for(let M=0;M<f.count;M++){let b=f.getX(M),v=f.getY(M),w=f.getZ(M),T=n===0?5.9:4,P=1+(1/Math.pow(Math.abs(b)**T+Math.abs(v)**T+Math.abs(w)**T,1/T)-1)*(n===3?.44:n===0?.882:.698);f.setXYZ(M,b*P,v*P,w*P)}c.computeVertexNormals();let u=new Qt;u.setAttribute("position",f),u.setAttribute("normal",c.attributes.normal);let l=new kn(new Float32Array(h*8),8);l.setUsage(xs),u.setAttribute("site",new Zt(l,4,0)),u.setAttribute("axis",new Zt(l,4,4));let p={value:1},g=new nt({defines:n===0?{OUTCROP:1}:{},uniforms:{...t,reach:p},vertexShader:l3,fragmentShader:n===0?s:c3}),_=Xs(new tt(u,g));_.name="\u5CA9\u5C42"+n,_.frustumCulled=!1,_.visible=!1,i.add(_);let d=new Map;if(n<3){let M=e.stones;e.stones=(b,v,w)=>{M?.(b,v,w);let T=[110,32,13][n];for(let C=Math.floor((b-T)/r);C<=Math.floor((b+T)/r);C++)for(let P=Math.floor((v-T)/r);P<=Math.floor((v+T)/r);P++){let R=d.get(C+":"+P)?.array;if(R)for(let A=0;A<R.length;A+=8){let E=R[A+1],I=R[A+5];if(I<.227)continue;let L=Math.max(R[A+4],R[A+6])*1.41+6,F=R[A],U=R[A+2];if(Math.abs(b-F)>L||Math.abs(v-U)>L||n===0&&e.height(F,U)<.78)continue;let z=n===0?.935:1.03;w(F,U,z*R[A+4],z*R[A+6],R[A+7],E-I,E+I*(n===0?1.08:1.1))}}}}let m=-1,x=Ys(i,_,l),S=new B(2e6,2e6,2e6);function y(M,b){let v=M.position,w=Math.min(r*.46,o*.061);if(m===b&&v.distanceToSquared(S)<w**2)return;let{x:T,y:C,z:P}=S.copy(v);m=b;let R=p.value=o*[.53,.87,1.147][b],A=Math.ceil(R/r)+1,E=Math.floor(T/r),I=Math.floor(P/r),L=[];for(let z=I-A;z<=I+A;z++)for(let O=E-A;O<=E+A;O++){let q=(O+.5)*r,$=(z+.5)*r;if((q-T)**2+($-P)**2>(R+r*.87)**2)continue;let ne=e.height(q,$),H=(q-T)**2+($-P)**2+(ne-C)**2;if(H>(R+r*2.31)**2)continue;let ie=O+":"+z,he=d.get(ie);if(!he){let le=h3(e,n,O,z);he={i:O,j:z,array:le,rows:u3(le,n)},d.set(ie,he),n<3&&H<r*r*6&&(e.solidRevision=(e.solidRevision||0)+1)}L.push({batch:he,d2:H})}L.sort((z,O)=>z.d2-O.d2);let F=x.reset(),U=0;for(let{batch:z}of L){if(U+z.array.length>l.array.length)break;F.push(...z.rows),U+=z.array.length}for(let[z,O]of d)(Math.abs(O.i-E)>A+1||Math.abs(O.j-I)>A+1)&&d.delete(z)}return y}function wm(i,e,t,n){let s=qu.map((r,o)=>f3(i,e,t,o,n));i.userData.strata=(r,o)=>s.forEach(a=>a(r,o))}var Qc=`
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
`;var ns=192,Ts=8,Am=ns/Ts,Xu=Am*.5-.25,Sm=i=>i-ns*Math.floor(i/ns),eh=Go.toHalfFloat,d3=()=>({x:0,z:0,s:0,c:0,r:0,force:0,drive:0}),Tm=()=>Array.from({length:6},d3);function Em(){let i=new Uint16Array(4*ns*ns),e=new Ft(i,ns,ns,en,yn);e.wrapS=e.wrapT=Ot,e.minFilter=e.magFilter=ft,e.needsUpdate=!0;let t=new Ke(0,0,1/Am,0),n=new Array(ns*ns),s=[],r=[],o=Tm(),a=Tm(),h=-1,c=-1,f=!1;function u(_,d){let m=_?.gait,x=a[d];if(x.force=a[d+1].force=a[d+2].force=0,!m?.weight||m.feet.every(y=>y.stone))return;let S=m.weight*(1-X(.051,.535,Math.abs(_.p.y-m.y)));if(S){x.s=Math.sin(m.yaw),x.c=-Math.cos(m.yaw),x.drive=.34*m.walk+.16*m.run,x.x=m.x+.39*x.drive*x.s,x.z=m.z+.39*x.drive*x.c,x.r=.61+.18*m.walk+.16*m.run,x.force=S*(.43+.23*m.walk+.16*m.run);for(let y=0;y<2;y++){let M=a[d+y+1],b=m.feet[y];b.stone||(M.s=Math.sin(b.yaw),M.c=-Math.cos(b.yaw),M.x=b.x+.063*M.s,M.z=b.z+.063*M.c,M.r=.403+.053*m.walk,M.force=S*.71*(1-X(.014,.202,b.lift)),M.drive=x.drive*.66)}}}function l(_,d,m){if(!d.force&&!_.force)return;let x=_.force+(d.force-_.force)*m;d.force?(!_.force||Math.abs(_.x-d.x)+Math.abs(_.z-d.z)>3)&&(_=d):d=_;let S=_.x+(d.x-_.x)*m,y=_.z+(d.z-_.z)*m,M=d.r;for(let b=Math.floor((y-M)*Ts);b<=(y+M)*Ts;b++){let v=(b+.5)/Ts-y;for(let w=Math.floor((S-M)*Ts);w<=(S+M)*Ts;w++){let T=(w+.5)/Ts-S,C=T*T+v*v,P=C/(M*M);if(P>=1)continue;let R=Sm(w)+Sm(b)*ns,A=n[R];A||(A=r.pop()||{},A.k=R,A.x=(w+.5)/Ts,A.z=(b+.5)/Ts,A.u=A.v=A.h=A.tip=A.vx=A.vz=A.vh=0,A.tx=A.tz=A.load=A.drive=0,s.push(A),n[R]=A);let E=x*(1-P)**2*(1+1.17*P),I=(d.s*T+d.c*v)*d.drive*1.63,L=.84/Math.sqrt(.031+C);A.tx+=E*((T-d.s*I)*L+d.s*d.drive),A.tz+=E*((v-d.c*I)*L+d.c*d.drive),A.load+=E,A.drive=Math.max(A.drive,d.drive)}}}function p(_,d){let m=1-Math.exp(-_*11);for(let x=s.length-1;x>=0;x--){let S=s[x],y=S.k*4,M=Math.min(1,S.load),b=M>S.h?11.4+6.2*S.drive:4.48,v=Math.exp(-_*b),w=Math.max(1,S.load),T=S.tx/w,C=S.tz/w,P=S.u-T,R=S.v-C,A=S.h-M,E=S.vx+b*P,I=S.vz+b*R,L=S.vh+b*A;if(S.u=T+(P+_*E)*v,S.v=C+(R+_*I)*v,S.h=M+(A+_*L)*v,S.vx=(S.vx-b*_*E)*v,S.vz=(S.vz-b*_*I)*v,S.vh=(S.vh-b*_*L)*v,S.tip+=(S.h-S.tip)*m,S.tx=S.tz=S.load=S.drive=0,M===0&&S.tip<8e-4&&S.h<8e-4||Math.abs(S.x-t.x)>Xu||Math.abs(S.z-t.y)>Xu)n[S.k]=null,s[x]=s[s.length-1],s.pop(),r.push(S),i.fill(0,y,y+4),f=!0;else if(d){let F=eh(S.u),U=eh(S.v),z=eh(S.h),O=eh(S.tip);(i[y]!==F||i[y+1]!==U||i[y+2]!==z||i[y+3]!==O)&&(i[y]=F,i[y+1]=U,i[y+2]=z,i[y+3]=O,f=!0)}}}function g(_,d){if(c!==d?.transit||_<h||_-h>.5){for(let y of s)n[y.k]=null,r.push(y);s.length=0,i.fill(0),t.w=0;for(let y of o)y.force=0;c=d?.transit,h=_,f=!0}let m=_-h;if(m<=0||(h=_,!s.length&&!d?.gait?.weight&&!d?.escort?.gait?.weight))return;u(d,0),u(d?.escort?.active?d.escort:null,3),d?.gait?.weight&&(t.x=d.gait.x,t.y=d.gait.z);let x=Math.max(1,Math.ceil(m*90-1e-7));for(let y=1;y<=x;y++){for(let M=0;M<a.length;M++)l(o[M],a[M],(y-.5)/x);p(m/x,y===x)}let S=o;o=a,a=S,t.w=s.length?Xu:0,s.length&&f&&(e.needsUpdate=!0,f=!1)}return{update:g,uniforms:{meadowBend:{value:e},meadowArea:{value:t}},dispose:()=>e.dispose()}}var $s=`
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
`,vo=`
uniform vec4 uWake[7],escortWake[7];
uniform float escortGust;
uniform sampler2D meadowBend;
uniform vec4 meadowArea;
vec4 stemContact(vec2 root){
  if(meadowArea.w<=0.)return vec4(0.);
  vec2 gap=abs(root-meadowArea.xy);
  float edge=max(gap.x,gap.y);
  if(edge>=meadowArea.w)return vec4(0.);
  vec4 bend=textureLod(meadowBend,root*meadowArea.z,0.);
  return bend*(1.-smoothstep(meadowArea.w-1.2,meadowArea.w,edge));
}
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
  return a;
}
`;function Yu(i,e,t,n,s,r){let o=i.height(e,n),a=Math.max(0,-o),h=i.flower(e,n),c=t-Math.max(0,o),u=X(6,68,s)*(.65+r*.35)*(1-X(2.31+1.48*r,7.16+6.12*r,c)),l=X(.028,.81,a),p=X(.32,1.39,o)*X(.024,.43,h);return{bed:o,above:c,force:u,wet:l,petal:p}}function Zu(i,e,t=920156){let n=Array.from({length:7},()=>new Ke(0,-100,0,0)),s=new Ke(0,-100,0,-1),r=new B,o=new B,a=new B,h=_t(t),c=-1,f=-1,u=-10,l=-1,p=-1,g=[0,0],_=1/16;function d(x,S,y,M,b,v=!1){let{bed:w,force:T,wet:C,petal:P,above:R}=Yu(i,x.x,x.y,x.z,S,y);if(T<.003||R<-.1)return;let A=C>.025;if(!A&&w<.36)return;let E=+A,I=A?C*(22.73+25.61*y):P*(12.65+12.62*y)+.867;g[E]+=b*T*I;let L=Math.floor(g[E]);g[E]-=L;let F=i.flowerHue(x.x,x.z),U=i.shade(x.x,x.z);for(let z=0;z<L;z++){let O=h()<.5?1:-1,q=O*(.115+h()**1.36*(v?5.48:A?1.67:2.44)),$=a.x,ne=a.z;if(v){let j=h()*Math.PI*2;$=Math.cos(j),ne=Math.sin(j)}let H=v?.63+h()*3.12:h()-.5,ie=x.x+$*H-ne*q,he=x.z+ne*H+$*q,le=i.height(ie,he);if(A?le>-.04:le<.19)continue;let oe=A?.047+h()*.14:le+.18+h()*.394,_e=P<.058||h()>.73+.263*P,Q=Pe(x.y-oe,0,5.4);e(A,ie,oe,he,M,$,ne,v?29:S,T,O,h(),v?-1:Q,_e?-1:F,U)}}function m(x,S,y,M,b){let v=x-c,w=r.distanceTo(S),T=b?.transit??0,C=T!==p||v<0||v>.195||!isFinite(w)||w>4.3+v*367,P=b?.gait?.weight?0:Math.hypot(y.x,y.z),R=X(1.3,41,P)*(.67+.33*M);if(C){r.copy(S),p=T;for(let A of n)A.set(S.x,S.y,S.z,0);s.set(0,-100,0,-1),u=-10,l=b?.launches??0,f=x,g.fill(0)}else if(v>0){if(a.set(S.x-r.x,0,S.z-r.z).normalize(),a.lengthSq()<.01&&a.set(1,0,0),b&&b.launches!==l&&b.burst<.18){u=x-b.burst,l=b.launches;let E=b.launchPoint;s.set(E.x,E.y,E.z,x-u),d(E,107,1,u,14.6,!0)}let A=Math.ceil(w/.81);if(P>6)for(let E=0;E<A;E++){let I=(E+.5)/A;o.lerpVectors(r,S,I),d(o,P,M,c+I*v,w/A)}for(;x-f>=_;){f+=_;for(let I=n.length-1;I>=2;I--)n[I].copy(n[I-1]);let E=Pe((f-c)/v);o.lerpVectors(r,S,E),n[1].set(o.x,o.y,o.z,n[0].w+(R-n[0].w)*E)}}return s.w=x-u,n[0].set(S.x,S.y,S.z,R),c=x,r.copy(S),C}return{advance:m,path:n,surge:s}}var p3=`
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
`,m3=`
${Ci}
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
`;function g3(){let i=[],e=[];for(let n=0;n<=6;n++){let s=n/6;for(let r=-2;r<=2;r++){let o=r*.5,a=o*(.019+.301*Math.sin(Math.PI*s*.838)**.73),h=-.5+s-.124*s**8*o**4-.067*s**12*(1-Math.abs(o))**4;i.push(h,.179*o*o*(.38+.62*s)+.059*Math.sin(s*5.92+o)-.092*Math.sin(s*3.14),a);let c=i.length/3-1;n&&r>-2&&e.push(c-6,c-1,c,c-6,c,c-5)}}let t=new bt;return t.setAttribute("position",new it(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function Cm(i,e,t,n){let s=t?new Ct(2,2):g3(),r=new Qt;r.setIndex(s.index);for(let p of["position","normal"])r.setAttribute(p,s.attributes[p]);let o=t?4:3,a=new kn(new Float32Array(n*16),16,o);a.setUsage(xs);for(let[p,g]of["root","travel","info","dye"].entries())r.setAttribute(g,new Zt(a,4,p*4));let h=new nt({uniforms:e,defines:t?{SPRAY:1,FAN:o}:{FAN:o},vertexShader:p3,fragmentShader:m3,side:t?Bi:gt,transparent:t,depthWrite:!t,forceSinglePass:!0}),c=new tt(r,h);c.name=t?"\u5377\u6D6A \xB7 \u98DE\u6CAB":"\u5377\u82B1 \xB7 \u82B1\u74E3",c.frustumCulled=!1,c.visible=!1,t&&(c.renderOrder=9),i.add(c);let f=0,u=-1,l=!1;return{mesh:c,put(p,g){u=Math.max(u,p+g),l=!0;let _=f++%n;return a.array.subarray(16*_,16*_+16)},upload(p){if(p>u){f=0,c.visible=!1,r.instanceCount=0;return}c.visible=f>0,r.instanceCount=Math.min(f,n)*o,l&&(a.needsUpdate=!0),l=!1},reset(){u=-1,f=0,c.visible=!1,r.instanceCount=0},dispose(){i.remove(c),h.dispose(),r.dispose()}}}function Rm(i,e){let t=Cm(i,e,!1,11264),n=Cm(i,e,!0,16384),s=_t(412350),r=[16773343,16735628,16267369,16757276,11105535,16776189,16750521,8827213,11979347].map(a=>new Ze(a));function o(a,h,c,f,u,l,p,g,_,d,m,x,S,y){let M=a?.413+.347*s():.924+.622*s(),b=(a?n:t).put(u,M),v=S<0?7+(s()>.5):s()<.416?Math.floor(7*s()):S<.28?4:S<.59?1:S<.75?5:3,w=r[v],T=(.71+.721*s())*(.46+.54*y);b.set([h,c,f,u,l,p,g,_,d,m,s(),x,w.r*T,w.g*T,w.b*T,M])}return{petals:t,drops:n,emit:o,reset(){n.reset(),t.reset()},update(a){t.upload(a),n.upload(a)},dispose(){t.dispose(),n.dispose()}}}var v3=`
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
`,x3=`
${Ci}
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
`;function y3(){let i=[],e=[],t=[];for(let o of[-1,1])for(let a=0;a<=188;a++)for(let h=0;h<=19;h++){let c=i.length/3;i.push(0,0,o),e.push(a/188,h/19),a*h&&t.push(c-1,c-19-2,c-19-1,c,c-1,c-19-1)}let r=new bt;return r.setAttribute("position",new it(i,3)),r.setAttribute("uv",new it(e,2)),r.setIndex(t),r}function $u(i,e,t){let n=Array.from({length:33},()=>new Ke),s=new nt({uniforms:{...t,sprayPath:{value:n}},vertexShader:v3,fragmentShader:x3,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),r=new tt(y3(),s);r.name="\u5377\u6D6A \xB7 \u6D6A\u950B",r.visible=!1,r.frustumCulled=!1,r.renderOrder=8,i.add(r);let o=Array.from({length:56},()=>new Ke),a=-1,h=0,c=u=>o[(h+u)%o.length];function f(u,l,p,g,_){let d=Math.hypot(p.x,p.z),m=Pn.smoothstep,x=(1-m(l.y,1.36,8.2+g*3.3))*m(d,16,143)*(.59+.47*g),S=1-m(e.height(l.x,l.z),-.79,.061);if(_)for(let b of o)b.set(l.x,l.z,0,u);if(a!==u&&(h=(h+o.length-1)%o.length,a=u),c(0).set(l.x,l.z,S*x,u),d<12||x<.014||!S){r.visible=!1;return}let y=1,M=Math.min(.312,27/d);for(let b=0;b<n.length;b++){let v=M*b/(n.length-1),w=u-v;for(;y<o.length-1&&c(y).w>w;)y++;let T=c(y-1),C=c(y),P=Pn.clamp((T.w-w)/Math.max(1e-5,T.w-C.w),0,1),R=n[b].lerpVectors(T,C,P);R.w=v,(w<C.w-.001||e.height(R.x,R.y)>.08)&&(R.z=0)}r.visible=!0}return{mesh:r,update:f,dispose(){i.remove(r),r.geometry.dispose(),s.dispose()}}}function Pm(i,e,t){let n={...i.userData.weather,farmland:t.farmland,windTime:{value:0}},s=Rm(i,n),r=$u(i,e,n),o=$u(i,e,n),a=Zu(e,s.emit),h=Zu(e,s.emit,613572);t.surgeOrigin={value:a.surge},t.escortOrigin={value:h.surge};let c=am(t),f=Em(),u={...f.uniforms,uWake:{value:a.path},escortWake:{value:h.path},escortGust:{value:0},surgeOrigin:t.surgeOrigin,escortOrigin:t.escortOrigin},l=!1,p=0;return{update:(_,d,m,x,S)=>{n.windTime.value=_;let y=a.advance(_,d,m,x,S);y&&s.reset(),r.update(_,d,m,x,y);let M=S?.escort;if(c(_,S),f.update(_,S),M?.active){let b=h.advance(_,M.p,M.v,x,M);o.update(_,M.p,M.v,x,b),u.escortGust.value=1}else if(l||y||u.escortGust.value>0||h.surge.w<1.3){let b=Math.max(0,_-p);o.mesh.visible=!1,h.surge.w=y?9:h.surge.w+b;let v=0;for(let w of h.path)w.w=y?0:w.w*Math.exp(-10.3*b),v=Math.max(v,w.w);u.escortGust.value=v<.001?0:v}l=!!M?.active,p=_,s.update(_)},clouds:s,plants:u,effects:[s.petals.mesh,s.drops.mesh,r.mesh,o.mesh],path:a.path,surge:t.surgeOrigin,dispose(){f.dispose(),s.dispose(),r.dispose(),o.dispose()}}}function Im(){let t=new Uint8Array(4194304),n=_t(812553),{cos:s,sin:r,PI:o}=Math;for(let h=0;h<t.length;h+=4)t[h+1]=37+n()*52,t[h+2]=n()*116,t[h+3]=146;for(let h=0;h<1860;h++){let c=n()*1024,f=n()*1024,u=.71*r(2*o*(c+f*2)/1024)+.56*s(2*o*(f*5-c*3)/1024),l=n()**2,p=.44+.48*n();for(let g=0;g<21;g++){let _=2.39996*g+n(),d=(n()-.5)*1.53,m=11+n()*24,x=s(_),S=r(_),y=n()*13,M=c+x*y,b=f+S*y,v=.84+1.52*n(),w=.48+.52*n(),T=188*l+66*n(),C=.86+.24*n(),P=s(u),R=r(u);for(let A=0;A<=1;A+=.74/m){let E=A*A*.82,I=120*w*(1.91*A-.73*A*A)+26,L=M+m*(x*A*.76+(p*P-d*S)*E),F=b+m*(S*A*.76+(p*R+d*x)*E),U=v*(.67+.51*r(A*3.8))*(1-A**8),z=Math.ceil(U);for(let O=(F|0)-z;O<=(F|0)+z;O++)for(let q=(L|0)-z;q<=(L|0)+z;q++){let $=q-L,ne=O-F;if($*$+ne*ne>U*U)continue;let H=4*((q&1023)+(O&1023)*1024);if(t[H]>I)continue;let ie=$*S-ne*x>0?.9:1.07;t[H]=I,t[H+1]=Math.min(255,(69+115*A+24*w)*C*ie),t[H+2]=T,t[H+3]=158+70*A}}}}for(let h=0;h<1024;h++)for(let c=0;c<1024;c++){let f=4*(c+h*1024),u=t[f],l=t[((c-3&1023)+(h-3&1023)*1024)*4];t[f+3]=Math.max(40,t[f+3]-Math.max(0,l-u)*1.23)}let a=new Ft(t,1024,1024,en);return a.generateMipmaps=!0,a.wrapS=a.wrapT=Ot,a.minFilter=Wt,a.magFilter=ft,a.anisotropy=8,a.needsUpdate=!0,a}var Lm=`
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
`;function Dm(){let t=new Uint8Array(1048576),n=_t(82365),s=Math.PI*2,{sqrt:r,cos:o,sin:a}=Math;for(let f=0;f<512*512;f++)t[4*f+3]=74+109*n();function h(f,u,l,p,g,_,d){let m=a(p),x=o(p),S=g>0,y=S?.72+n()*.26:.18+n()*.234,M=S?.827:.7,b=Math.ceil(l+.5);for(let v=(u|0)-b;v<=(u|0)+b;v++)for(let w=(f|0)-b;w<=(f|0)+b;w++){let T=(w-f)/l,C=(v-u)/l,P=T*x+C*m,R=(C*x-T*m)/y,A=P*P+R*R;if(A>1)continue;let E=4*((w&511)+(v&511)*512);if(S){if(A>.462&&A>M+.17*o(g*Math.atan2(P,R)))continue;t[E]=255,t[E+1]=Math.min(255,_*(.887+.113*A+.049*P)),t[E+2]=A<.042?147:d}else t[E+3]=_*(1-.31*A+.092*P)}}for(let f=0;f<18823;f++)h(n()*512,n()*512,2.7+5*n(),s*n(),0,105+144*n(),0);for(let f=0;f<617;f++){let u=n()*512,l=n()*512,p=2.5+15*n(),g=4+Math.floor(21*n()),_=n()<.088;for(let d=0;d<g;d++){let m=p*r(n()),x=s*n();h(u+m*o(x),l+m*a(x),1.39+1.83*n(),x,6+(n()*5|0),186+68*n(),_||n()<.043?255:0)}}let c=new Ft(t,512,512,en);return c.generateMipmaps=!0,c.wrapS=c.wrapT=Ot,c.magFilter=ft,c.minFilter=Wt,c.anisotropy=4,c.needsUpdate=!0,c}function _3(i=256){let e=new Float32Array(i*i*4),t=new Uint8Array(e.length),n=2*Math.PI,s=61,r=11735468,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s;h++){let c=1.25+.69*(o()+o()-1),f=3+Math.floor(27*o()**1.62),u=Math.round(Math.cos(c)*f),l=Math.round(Math.sin(c)*f),p=o()*n,g=(.6+o()*.62)/Math.hypot(u,l),_=Math.cos(n*u/i),d=Math.sin(n*u/i),m=u*g,x=l*g;for(let S=0;S<i;S++){let y=Math.cos(n*S*l/i+p),M=Math.sin(n*S*l/i+p);for(let b=4*S*i,v=b+i*4;b<v;b+=4){e[b]+=m*y,e[b+1]+=x*y,e[b+2]+=m*M,e[b+3]+=x*M;let w=y*_-M*d;M=y*d+M*_,y=w}}}for(let h=0;h<t.length;h++)t[h]=Math.max(0,Math.min(255,Math.round(e[h]*7.02+127.5)));let a=new Ft(t,i,i,en);return a.wrapS=a.wrapT=Ot,a.generateMipmaps=!0,a.magFilter=ft,a.minFilter=Wt,a.anisotropy=4,a.needsUpdate=!0,a}var xo=16;function Nm(){let i=Array.from({length:xo},()=>new Ke(0,0,0,-4)),e=1/12,t={value:0};return{line:{value:i},live:t,update(n,s,r,o=0,a=!1){let h=i[0],c=r?Math.hypot(r.x,r.z):0,f=(1-X(1.61,7.15+o*4.17,s.y))*X(.34,27,c)*(1+.73*o),u=n-h.w,l=s.x-h.x,p=s.z-h.y;if(a||u<0||u>.195||l*l+p*p>(3.52+u*372)**2)for(let d of i)d.set(s.x,s.z,0,n);else{let d=i[1].w;for(;n>=d+e;){d+=e;let m=Math.min(1,Math.max(0,(d-h.w)/Math.max(1e-6,u)));for(let x=xo-1;x>1;x--)i[x].copy(i[x-1]);i[1].set(h.x+l*m,h.y+p*m,h.z+(f-h.z)*m,d)}}h.set(s.x,s.z,f,n);let _=0;for(let d of i)_=Math.max(_,d.z);t.value=_}}}function b3(){let i=[0];for(let o=1;o<=112;o++)i.push(o/8);for(let o=1;o<=58;o++)i.push(14+o/8+.0034*o*o);i.push(37,42,51,65,82,121,210,490,1050,2400,5600,11400,18e3);let e=[...i.slice(1).reverse().map(o=>-o),...i],t=e.length,n=new Float32Array(t*t*3),s=new Uint32Array((t-1)*(t-1)*6);for(let o=0,a=0;o<t;o++)for(let h=0;h<t;h++){let c=h+o*t;n[3*c]=e[h],n[3*c+2]=e[o],!(h===t-1||o===t-1)&&(s[a++]=c,s[a++]=c+t,s[a++]=c+1,s[a++]=c+1,s[a++]=c+t,s[a++]=c+t+1)}let r=new bt;return r.setIndex(new Jt(s,1)),r.setAttribute("position",new Jt(n,3)),r}function Fm(i,e,t){let n=e.geometry,s,r=Nm(),o=Nm();t.wakeLine=r.line,t.waterEnergy=r.live,t.escortLine=o.line,t.escortEnergy=o.live,t.movingSurface={value:0};let a=new vn,h=new B,c=new ot,f=new Et(1,1,{depthTexture:new xn(1,1)});f.texture.name="Lake \xB7 planar reflection",Object.assign(t,{ripples:{value:_3()},surfaceImage:{value:f.texture},surfaceMatrix:{value:c},reflectionAmount:{value:0}}),i.userData.lake=(_,d,m,x,S)=>{let y=(r.live.value>.014||o.live.value>.014)&&S>0&&d.position.y<103,M=S>0&&!s;M&&(s=b3()),e.geometry=y||M?s:n,t.movingSurface.value=+y,d.getWorldDirection(h);let b=d.matrixWorld.elements,w=h.y-(Math.abs(b[1])*d.aspect+Math.abs(b[5]))*Math.tan(d.fov*Math.PI/360)/d.zoom>.003?0:1-X(S===0?280:534,S===0?810:1306,d.position.y);if(t.reflectionAmount.value=w,!w)return;f.texture.type!==m.texture.type&&(f.dispose(),f.texture.type=m.texture.type);let T=Math.min([.39,.576,.735][S],Math.sqrt([218e3,99e4,227e4][S]/(m.width*m.height)));f.setSize(Math.ceil(m.width*T),Math.ceil(m.height*T)),a.position.copy(d.position),a.position.y*=-1,h.y*=-1,a.up.set(0,1,0).applyQuaternion(d.quaternion),a.up.y*=-1,a.lookAt(h.add(a.position)),a.aspect=d.aspect,a.fov=d.fov,a.near=d.near,a.far=d.far,a.zoom=.893,a.updateProjectionMatrix(),a.updateMatrixWorld(),c.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),e.visible=!1,_.autoClear=!0,_.setRenderTarget(f),_.render(i,a),x.composite(_,a,f,!0),e.visible=!0};let u=!1,l=-1,p=-1,g=new B;return(_,d,m,x,S)=>{let y=S?.escort,M=l!==S?.transit;r.update(_,d,m,x,M),y?.active?(o.update(_,y.p,y.v,x,!u||p!==y.transit||M),g.copy(y.p),p=y.transit):o.live.value>0&&o.update(_,g,null,0,M),l=S?.transit,u=!!y?.active}}var zm=`
${$s}
uniform vec4 wakeLine[${xo}],escortLine[${xo}];
uniform float waterEnergy,escortEnergy;
vec4 imprint(vec2 p,vec4 path[${xo}]){
  float nearest=1.e6;
  vec4 result=vec4(0.);
  for(int i=1;i<${xo};i++){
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
`,Um=zm+`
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
}`,km=zm+mo+`
${Ln}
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
`;var M3=["oak","fir","peach","pine","poplar"],ci=3,Yn=M3.length*ci,js=6,_o=3,Ju=1.4,{sin:Nn,cos:wn,PI:yo,sqrt:T4,pow:Om,max:w3,min:ju}=Math,rn=(...i)=>new B(...i),S3=rn(0,1,0),ti=(i,e,t,n)=>i.clone().add(rn(wn(e)*t,n,Nn(e)*t));function T3(i){let e=Math.floor(i/ci),t=i%ci,n=_t(8353+i*149),s=e===1,r=e===2,o=e===3,a=e===4,h=[],c=[],f=(n()-.5)*(s?.052:o?.37:a?.131:.21),u=n()*2*yo,l=(y,M,b,v,w)=>h.push({a:y,b:M,s:b,e:v,order:w}),p=(y,M,b,v,w,T)=>c.push({o:y,w:M,h:b,az:v,tilt:w,density:T,f:n()}),g=s?.012:o?.021:a?.014:.021;for(let y=0;y<7;y++){let M=y*.898+n()*.4,b=ti(rn(),M,g*(1.74+n()),.011);l(rn(0,.072,0),b,g*.64,g*.31,1),l(b,ti(b,M+.13,g*(2.32+n()),-.025),g*.31,.001,2)}if(s){let y=rn(0,-.16,0),M=10+t,b=.152+.047*t;for(let v=0;v<=M;v++){let w=v/M,T=b+w*(.961-b)+.009*Nn(v*3.72),C=u+v*2.14,P=ti(rn(),u,T*T*f,T),R=g*(1-.94*w);l(y,P,R*(v?1.1:1.6),R,0),y=P;let A=5+v%3;for(let E=0;E<A;E++){let I=C+(E+.32*n())*yo*2/A,L=(.015+(.197+.034*t)*Om(1-w,.747))*(.61+.514*n())*(.93+.199*wn(2.27*v+t)),F=(.172+.353*n())*L,U=ti(P,I,L*.54,-F*.78),z=ti(U,I+.13*n(),L*.594,-F*.09+.022);if(l(P,U,R*.41,.0018,1),l(U,z,.002,4e-4,2),p(U,.067+L*.838,.044+L*.173,I,-.33,.84),p(z,.042+L*.566,.028+L*.147,I,.267,1.11),v<M*.81)for(let O of[-1,1]){let q=I+O*(.63+.32*n()),$=ti(U,q,L*.326,-F*.44);p($,L*.67,.029+L*.29,q,-.57,1.01)}}}return p(rn(y.x,.977,y.z),.125,.067,0,1.42,1.16),{wood:h,crown:c}}let _=a?16:o?10:12,d=a?.154:o?.247+t*.064:r?.148:.147+t*.064,m=rn(0,-.16,0),x=ti(rn(),u,-f*.128,d*.57);l(m,x,1.64*g,g,0),m=x;let S=2*yo*n();for(let y=0;y<=_;y++){let M=y/_,b=d+((o||a?.938:.873)-d)*M,v=S+.89*M,w=Nn(2.5*M+1.3)*(o?.089:.024)+M*f,T=ti(rn(),v,w,b);T.x+=(n()-.5)*(o?.085:a?.012:.029),T.z+=(n()-.5)*(o?.071:.028);let C=g*(1-.91*M);l(m,T,C*(y===0?1.08:1.16),C,0),m=T;let P=a?3:o?1+(n()>.48):y%3===0?2:1;for(let R=0;R<P;R++){let A=2.39996*y+R*2.93+n()*.61,E=.99-b,I=o?.329:r?.362:a?.104:.332,L=Om(Nn((.19+.805*M)*yo),.59);I*=A3(t)*(.646+.517*n())*(.198+.802*L),!a&&!o&&(I*=1.096+.192*wn(6.2*M+.6*t)),o&&(I*=.964+.18*Nn(3*A));let F=(.143+.311*n())*E+.028;a&&(F=ju(.247,E*.8)),o&&(F=-.033+n()*.113),r&&(F*=.75);let U=ti(T,A,I*.334,F*.49),z=ti(U,A+(n()-.5)*.73,I*.347,F*.23+(n()-.51)*.066),O=ti(z,A+(n()-.5)*.49,I*.31,F*.27),q=ju(C*.79,g*.59);l(T,U,q,q*.74,1),l(U,z,q*.74,q*.418,1),l(z,O,q*.418,q*.153,2);let $=a?3:o?6:5+y%3;for(let ne=0;ne<$;ne++){let H=ne%2?1:-1,ie=A+H*(.53+.926*n()),he=ne===0?O:ne<3?z:U,le=I*(.127+.28*n()),oe=ti(he,ie,le,o?-.006+.056*n():w3(.014,(.981-he.y)*(.071+.245*n())));a&&(oe.y=ju(oe.y,1.01)),l(he,oe,q*.38,q*.097,2);let _e=(.081+n()*.094)*(o?1.07:a?.811:r?1.16:1.23)*(.77+L*.23),Q=o?.757:a?1.28:r?.93:1.01;p(oe,_e,_e*Q,ie,a?.98:o?.102:r?-.068:.37,.98);for(let j=0;j<2;j++){let me=j?1:-1,pe=ie+me*(.81+.56*n()),ge=ti(oe,pe,_e*(.203+.31*n()),_e*(o?.123:r?-.268:-.054+.338*n()));l(oe,ge,q*.131,19e-5,3),p(ge,_e*.705,_e*Q*.678,pe,o?.08:r?-.51:.22,1.07)}}(r||!a&&!o)&&p(ti(U,A+.67,.078,.071),.197,.181,A,.428,.75)}}return{wood:h,crown:c}}function A3(i){return[.96,1.097,.871][i]}function E3(i){let t=new Float32Array(4913),n=(r,o,a)=>r+17*(o+a*17),s=(r,o,a)=>n(Math.round(8+r*10),Math.round(1+o*11),Math.round(8+a*10));for(let{o:r,w:o,h:a}of i)t[s(r.x,r.y,r.z)]+=o*a*2.7;for(let r=15;r>=0;r--)for(let o=1;o<16;o++)for(let a=1;a<16;a++){let h=n(a,r+1,o);t[h-17]+=.32*t[h]+.141*(t[h-289]+t[h+289]+t[h+1]+t[h-1])}return r=>.54+.46*Math.exp(-1.37*(t[s(r.x,r.y,r.z)+17]||0))}function Bm(i,e=!1){let{wood:t,crown:n}=T3(i),s=_t(88191+i*501),r=E3(n),o=Math.floor(i/ci),a=o===3,h=o===1,c=[],f=[],u=[],l=[],p=[];function g(m,x,S,y,M,b,v,w){c.push(m.x,m.y,m.z),f.push(x.x,x.y,x.z),u.push(M,b,v,w),l.push(S,y)}for(let{a:m,b:x,s:S,e:y,order:M}of t){if(e&&(M>1||S<.0019))continue;let b=x.clone().sub(m).normalize(),v=b.clone().cross(rn(.43,.1,.83)).normalize(),w=v.clone().cross(b).normalize(),T=e?M?3:5:M===0?10:M===1?6:4,C=r(m);for(let P=0;P<=T;P++){let R=c.length/3,A=P/T,E=A*2*yo,I=v.clone().multiplyScalar(wn(E)).addScaledVector(w,Nn(E)),L=.98+.07*Nn(E*3)+.036*wn(E*5+m.y*2);g(m.clone().addScaledVector(I,L*S),I,A,m.y,-1,C,0,0),g(x.clone().addScaledVector(I,L*y),I,A,x.y,-1,C,0,0),P<T&&p.push(R,R+1,R+2,R+2,R+1,R+3)}}let _=0;for(let{o:m,w:x,h:S,az:y,tilt:M,density:b,f:v}of n){let w=_++%3;if(e&&w===2)continue;let T=r(m),P=(h?2:a?4:o===2?6:0)+(v<.5?0:1),R=rn(m.x*1.49,(m.y-(a?.62:.71))*1.13+.095,m.z*1.49).normalize(),A=e?2:w===0?4:3,E=.84+.31*v,I=s()*6.283;for(let L=0;L<A;L++){let F=y+(L===0?0:L===1?1.5:L===2?3.32:4.78)+(s()-.5)*.46,U=L===1?(h?.862:a?.54:1.35)+.23*s():L===2?-.44:M+(s()-.5)*.25,z=(e?1.23:1.03)*(.934+.201*s()),O=rn(wn(F)*wn(U),Nn(U),Nn(F)*wn(U)),q=rn(-Nn(F),0,wn(F)).applyAxisAngle(O,.78*(s()-.5)),$=O.clone().cross(q).normalize();$.y<0&&$.negate();let ne=c.length/3;for(let[H,ie]of[[0,0],[1,0],[1,1],[0,1]]){let he=(ie-.49)*z,le=(H-.5)*z,oe=m.clone().addScaledVector(O,he*(h?x:S)).addScaledVector(q,le*(h?S*1.32:x)),_e=R.clone().multiplyScalar(.59).addScaledVector($,.54).addScaledVector(q,.79*le).addScaledVector(O,.89*he).addScaledVector(S3,.12).normalize();g(oe,_e,H,ie,P,T*E*b,v,I)}p.push(ne,ne+1,ne+2,ne+2,ne+3,ne)}}if(!e){let m=_t(867193+i*589),x=o===2;for(let S=0;S<n.length;S++){let{o:y,w:M,h:b,az:v,tilt:w,f:T}=n[S];if(S%3===2||y.y<.12)continue;let C=r(y),P=v+m()*.92-.46,R=rn(wn(P)*wn(w),Nn(w),Nn(P)*wn(w)),A=rn(-Nn(P),0,wn(P)),E=c.length/3;for(let U=0;U<4;U++){let z=y.clone().addScaledVector(R,(U>>1)*M*.53).addScaledVector(A,(U%2-.5)*.00119);g(z,rn(0,1,0),U%2,U>>1,-1,C,0,0)}p.push(E,E+1,E+2,E+1,E+2,E+3);let I=h||a,L=I?7:5,F=m()*2*yo;for(let U=0;U<L;U++){let z=P+(U/(L-1)-.5)*(I?1.27:3.2)+.39*m(),O=w*.45+(m()-.49)*(I?.61:1.32),q=(I?.026:.0156)*(.54+.78*m()),$=q*(I?.062:x?.335:.233)*(.76+.52*m()),ne=rn(wn(z)*wn(O),Nn(O),Nn(z)*wn(O)),H=rn(-Nn(z),0,wn(z)).applyAxisAngle(ne,(m()-.5)*1.7),ie=ne.clone().cross(H).normalize();ie.y<0&&ie.negate();let he=C*(.726+m()*.55),le=c.length/3,oe=y.clone().addScaledVector(R,(.23+.3*m())*M),_e=(Q,j,me,pe)=>{let ge=oe.clone().addScaledVector(ne,Q*q).addScaledVector(H,$*j).addScaledVector(ie,me*q),ve=ie.clone().addScaledVector(H,j*.62).addScaledVector(ne,(Q-.53)*.82).normalize();g(ge,ve,j*.49+.5,Q,-2,he*pe,T,F)};_e(0,0,0,.58),_e(.43,-1,.047,.95),_e(.54,0,.089,1.13),_e(.49,1,.046,.87),_e(1,0,-.041,1.07),p.push(le,le+1,le+2,le,le+2,le+3,le+1,le+4,le+2,le+2,le+4,le+3)}}}let d=new bt;for(let[m,x,S]of[["position",c,3],["normal",f,3],["uv",l,2],["detail",u,4]])d.setAttribute(m,new it(x,S));return d.setIndex(p),d}var Ku=new WeakMap;function Fa(i){if(Ku.has(i))return Ku.get(i);let e=i.heights,t=new Uint8Array(2304*2304),n=new Ft(t,2304,2304,_n);n.wrapS=n.wrapT=fs,n.minFilter=n.magFilter=ft,n.needsUpdate=!0;let s=new Set,r=!1;function o(c,f,u){let l=c+":"+f;if(!s.has(l)){s.add(l);for(let p=0;p<u.length;p+=8){let g=u[p+6]>=Yn,_=u[p+6]/ci|0,d=u[p+3]*.25,m=u[p]*.25+2304*.5,x=u[p+2]*.25+2304*.5,S=u[p+1],y=1/d,M=_===1,b=_===4,v=g?.5:M?.263:b?.235:_===3?.339:.434,w=g?.164:M?.495:b?.649:_===3?.72:.76,T=g?.485:M?.592:b?.544:_===3?.491:.612,C=.092*y+.031,P=1/(v+C),R=1/(T+C),A=(g?116:161+91*u[p+5])*Math.min(1,d*.72),E=Math.ceil(d*.49),I=Math.ceil(d*(g?.74:1.28)),L=Math.max(0,Math.floor(m)-E),F=Math.min(2303,Math.ceil(m)+I),U=Math.max(0,Math.floor(x)-E),z=Math.min(2303,Math.ceil(x)+I);for(let O=U;O<=z;O++){let q=(O-x)*y,$=2304*O;for(let ne=L;ne<=F;ne++){let H=(ne-m)*y,ie=.707107*(H-q)*P;if(Math.abs(ie)>1.17)continue;let he=(e[$+ne]-S)*.25*y,le=(.707107*(H+q)+1.11423*he-w)*R,oe=1-(M?.31:b?.11:.044)*Math.min(.94,Math.max(-1,le)),_e=1-le*le-ie*ie/(oe*oe),Q=1-(H*H+q*q)*6.4,j=Math.max(_e,Q*.537);if(j<=0)continue;let me=A*j*(2-j);t[$+ne]<me&&(t[$+ne]=me)}}}u.length&&(r=!0)}}function a(){r&&(n.needsUpdate=!0,r=!1)}let h={texture:n,paint:o,upload:a,rider:new B(0,-100,0)};return Ku.set(i,h),h}var th=`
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
${vi}
${Kn}
vec3 air(vec3 c,vec3 rd,float d){
  vec4 fog=airPath(rd,d,wp.y);
  return mix(c,fog.rgb,fog.a);
}
float shadow(){
  vec3 q=wp-rider;
  vec2 u=(q.xz-q.y*uSun.xz/uSun.y)*vec2(1.5,1.);
  return 1.-.55*exp(-dot(u,u)/(1.+abs(q.y)*.24)-abs(q.y)*.23);
}
`,C3=th+`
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
`,Vm=th+Ln+kc+lm+Zp+Lm+mo+`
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
`,R3=th+km;function P3(){let i=[],e=[],n=[];for(let r of[.25,128,64,32,16,8,4,2,1,.5]){let o=i.length/3;for(let a=-128;a<=128;a++)for(let h=-128;h<=128;h++){let c=i.length/3;if(i.push(h*r,r,a*r),a===128||h===128||r!==.25&&h>=-128/2&&h<128/2&&a>=-128/2&&a<128/2)continue;let f=c+256+1;e.push(c,f,c+1,c+1,f,f+1)}r<=8&&r>.25&&n.unshift(e.length)}let s=new bt;return s.userData.indices=n,s.setAttribute("position",new it(i,3)),s.setIndex(e),s}function Gm(i,e){let t=(u,l=!1)=>{let p=new Yt(e.assets[u+".webp"]);return p.flipY=!1,p.wrapS=p.wrapT=l?fs:Ot,p.anisotropy=8,p.needsUpdate=!0,p},n=new Ft(e.heights,2304,2304,_n,$n);n.magFilter=n.minFilter=ft,n.wrapS=n.wrapT=fs,n.needsUpdate=!0,i.userData.relief=n;let s={baseScale:1,uTreeRange:1,petalMap:Dm(),turfLayer:Im(),relief:n,treeCover:Fa(e).texture,weather:t("sun",!0),biome:t("biomes",!0),basin:t("basin",!0),cliff:t("rock_face_04diff"),stone:t("rock_face_04nor_gl"),farmland:t("aerial_grass_rockdiff"),pebble:t("aerial_grass_rocknor_gl"),meadow:t("leafy_grassdiff"),grass:t("leafy_grassnor_gl"),rider:Fa(e).rider,tm:0,power:0},r=Object.fromEntries(Object.entries(s).map(([u,l])=>[u,{value:l}]));Object.assign(r,ho(i).uniforms,Yp(i),i.userData.weather);let o=i.userData.wind=Pm(i,e,r),a=new tt(P3(),new nt({uniforms:r,vertexShader:C3,fragmentShader:Vm}));a.frustumCulled=!1;let h=xm(i,r);i.userData.clipmap=(u,l)=>{h(u);let p=u.position,g=Math.min(Math.abs(p.y),Math.abs(p.y-e.ground(p.x,p.z))),_=Math.max(l===0?2:0,g>143?4:g>72?3:g>36?2:g>16?1:0);r.uTreeRange.value=[2440,3920,4820][l],r.baseScale.value=1<<_,a.geometry.setDrawRange(0,a.geometry.userData.indices[_])};let c=new tt(new Ct(35e3,35e3,20,20).rotateX(-Math.PI/2),new nt({uniforms:r,vertexShader:th+Um,fragmentShader:R3}));c.frustumCulled=!1,i.add(a,c);let f=Fm(i,c,r);return _m(i,r),wm(i,e,r,Vm),(u,l,p,g,_)=>{o.update(u,l,g,p,_),f(u,l,g,p,_),r.tm.value=u,r.rider.value.copy(l),r.power.value=p}}var I3=`
${vi}
${Kn}
attribute vec4 root,variant;
uniform float uTime,uFar,uNear,uSolid,uCaster;
uniform vec4 uShadowRegion;
varying vec2 st;
varying vec4 tree,part,atmos;
varying vec3 pos,N;
varying vec4 habitat;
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
  float bush=step(${Yn}.,variant.z);
  float id=mod(variant.z,${Yn}.);
  float d=length(delta),species=floor(id/${ci}.);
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
    pos=center+(side*position.x*mix(1.,1.32,bush)+upper*position.y*mix(1.,.638+.63*abs(dir.y),bush))*h*${Ju.toFixed(3)};
    float heading=mod((atan(dir.x,dir.z)+phase)*(${js}./6.2831853),${js}.);
    float pitch=asin(clamp(dir.y,0.,1.))*(${_o-1}./1.57079633);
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
`,L3=`
${Ln}
${Ci}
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
    float theta=pitch*(1.57079633/${_o-1}.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/${js}.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/${Ju.toFixed(3)})*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,${js}.)+pitch*${js}.;
    vec2 at=vec2(atlas.z,${js*_o-1}.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(${Yn}.,${js*_o}.),-.77);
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
    float slope=min(${_o-1}.,atlas.y);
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
`,Ht=384,Qu=i=>((i+12)%48+48)%48,Hm=i=>11.5-Math.abs(Qu(i)-23.5);function D3(i,e,t,n){let s=Hm(e),r=Hm(t),o=_t(Math.imul(s,2654435769)^Math.imul(r,1884655161)),a=_t(Math.imul(s,50467)^Math.imul(r,870561)),h=[],c=1e9,f=-1e9;for(let p=0;p<3136;p++){let g=(s+(p%56+o())/56)*Ht,_=(r+((p/56|0)+o())/56)*Ht,d=i.height(g,_);if(d<.37||d>955)continue;let m=i.forest(g,_),x=i.flower(g,_),S=x>.38&&Math.sin(g*.022+_*.008)*.53+Math.sin(_*.031)*.47>.39,y=.5+.29*Math.cos(.028*g+1.4*Math.sin(.039*_))+.21*Math.sin(.061*_+.017*g),M=1-X(3,17,d),b=X(.04,.97,y),v=.5+.29*Math.sin(.23*g+.09*_)+.21*Math.cos(.186*_-.157*g),w=m*(.65+.36*b+.13*v),T=M*(.15+.33*y)*X(.29,.77,v)*X(.54,2.18,d);if(o()>Math.max(w,S?.073:0,T))continue;let C=i.slope(g,_);if(C>1.26+.29*o()||o()<X(.48,1.42,C)*.68)continue;let P=X(.16,.68,C),R=X(69,344,d),A=X(272,665,d),E=.5+.28*Math.sin(.018*g+.004*_)+.22*Math.sin(.019*_+.013*g),I=0;S||x>.28&&o()<.49?I=2:o()<M*(.31+.56*E)?I=4:o()<.045+R*(.19+.52*E)+.31*A?I=1:o()<.054+P*(.49+.43*b)+.32*R?I=3:o()<.115*E&&(I=4);let L=I*ci+Math.floor(o()*ci),F=o()<.178?.42+.27*o():.755+.586*o(),U=[13.9,17.8,9.6,12.3,14.6][I]*F*(.823+.334*v)*(.85+.253*m)*(1-.395*P)*(1-.32*M)*(1-.263*A),z=i.height(g+3,_)-i.height(g-3,_),O=i.height(g,_+3)-i.height(g,_-3),q=Pe((.86+.087*(z+O))/Math.sqrt(1+C*C),.235,1),$=i.shade(g,_)*(.48+.52*q),ne=Pe(.343*o()+.272*b+.194*E+.186*v+.017+(I===2?.32*(o()-.37):0));if(go(g,_,1.18))continue;let H=o();Ra(g,_,.25*U)||h.push(g,d-.116-C*.48,_,U,H,$,L,ne),c=Math.min(c,d-U*.21),f=Math.max(f,d+U*1.23);let ie=Math.floor((.96+1.33*P+.76*b+.34*M)*a()*1.42);for(let he=0;he<ie;he++){let le=a()*Math.PI*2,oe=U*(.17+a()*.29),_e=g+Math.sin(le)*oe,Q=_+Math.cos(le)*oe,j=i.height(_e,Q);if(j<.15||i.slope(_e,Q)>1.29)continue;let me=Math.min(6.6,U*(.144+.287*a()));Ra(_e,Q,.9)||h.push(_e,j-.21*me-.12,Q,me,a(),$*(.56+.37*a()),Yn+Math.floor(a()*3),.18+.42*a())}}let u=_t(Math.imul(s,265298999)^Math.imul(r,112587234)^12733);for(let p=0;p<729;p++){let g=(s+(p%27+u())/27)*Ht,_=(r+((p/27|0)+u())/27)*Ht,d=i.height(g,_);if(d<49||d>849)continue;let m=i.forest(g,_),x=i.slope(g,_),S=X(.29,.86,x)*(1-X(1.17,1.83,x)),y=.53+.28*Math.sin(g*.032+_*.067)+.19*Math.sin(g*.153-_*.049),M=X(49,131,d)*(1-X(544,849,d))*(1-.84*m);if(u()>y*M*S*.817||go(g,_,2))continue;let b=i.height(g-4,_)-i.height(g+4,_),v=i.height(g,_-4)-i.height(g,_+4),w=Math.atan2(v,b),T=u()<.7?1:2;for(let C=0;C<T;C++){let P=3.1+6.4*u(),R=g-Math.sin(w)*P*C,A=_+Math.cos(w)*P*C,E=i.height(R,A),I=(6.4+5.7*u())*(1-.23*C)*(.81+y*.23),L=u()<.13+X(301,650,E)*.27?1:3;if(C>0&&(i.slope(R,A)>1.46||go(R,A,1)))continue;let F=L*ci+Math.floor(u()*ci),U=i.shade(R,A)*(.83+.156*u());h.push(R,E-.214-.38*x,A,I,u(),U,F,.14+.43*u()),c=Math.min(c,E-I*.22),f=Math.max(f,E+I*1.23)}}let l=new Float32Array(h);if(n.paint(s,r,l),s!==e||r!==t){let p=Qu(e)<24?1:-1,g=Qu(t)<24?1:-1;for(let _=0;_<l.length;_+=8)l[_]=(e+.5)*Ht+p*(l[_]-(s+.5)*Ht),l[_+2]=(t+.5)*Ht+g*(l[_+2]-(r+.5)*Ht)}return{data:l,lo:c,hi:f}}function Wm(i,e,t,n,s){let r=new Qt;for(let[f,u]of Object.entries(t.attributes))r.setAttribute(f,u);r.setIndex(t.index);let o=new kn(s||new Float32Array(n*8),8);s||o.setUsage(Hs),r.setAttribute("root",new Zt(o,4,0)),r.setAttribute("variant",new Zt(o,4,4)),r.instanceCount=s?n:0;let a=Xs(new tt(r,e)),h=[],c=s?null:Ys(i,a,o);return a.frustumCulled=!1,a.name=s?"\u6797\u51A0":"\u4E54\u6728",i.add(a),{mesh:a,n:0,push(f,u){if(this.n>=n)return;let l=this.n++,p=h[l]??={points:new Float32Array(8),box:new un,shown:!1},g=f[u],_=f[u+1],d=f[u+2],m=f[u+3],x=m*.862+.47;p.box.min.set(g-x,_-m*.17,d-x),p.box.max.set(g+x,_+m*1.27,d+x);for(let S=0;S<8;S++)p.points[S]=f[u+S];p.shown=!1},publish(){let f=c.reset();for(let u=0;u<this.n;u++)f.push(h[u])},dispose(){c?.dispose(),i.remove(a),r.dispose()}}}function qm(i,e,t){let n=w=>{let T=new Yt(e.assets[w+".webp"]);return T.premultiplyAlpha=!0,T.needsUpdate=!0,T.anisotropy=w==="sprigs"?8:4,T},s=n("canopy"),r=n("sprigs"),o={relief:{value:i.userData.relief},...ho(i).uniforms,...i.userData.weather,uTime:{value:0},uFar:{value:0},uNear:{value:0},uSolid:{value:0},rider:{value:t.rider}};function a(w,T){return new nt({defines:{[w]:1},uniforms:{...o,uAtlas:{value:T}},side:gt,vertexShader:I3,fragmentShader:L3})}let h=[a("DETAIL",r),a("COARSE",r),a("CARD",s)],c=[new Map,new Map],f=[new Map,new Map];function u(w,T){let C=f[T];return w%=Yn,C.has(w)||C.set(w,Bm(w,T===1)),C.get(w)}let l=new Map,p=[];e.trunks=(w,T,C)=>{for(let P=Math.floor((w-8)/Ht);P<=Math.floor((w+8)/Ht);P++)for(let R=Math.floor((T-8)/Ht);R<=Math.floor((T+8)/Ht);R++){let A=l.get(P+":"+R)?.data;if(A)for(let E=0;E<A.length;E+=8){if(A[E+6]>=Yn||Math.abs(A[E]-w)>8||Math.abs(A[E+2]-T)>8)continue;let I=Math.floor(A[E+6]/ci),L=A[E+3]*(I===1?.016:I===4?.018:.024)+.046;C(A[E],A[E+2],L,L,0,A[E+1],A[E+1]+A[E+3]*.66)}}};let g=new B(1e8,1e8,1e8),_=new Je(1e8,1e8),d=-1,m=0,x=new B,S=new Je,y=new Ct(1,1);function M(w,T){let C=o.uFar.value;p.length=0,_.set(w,T),S.set(x.x,x.z);let P=Math.ceil(C/Ht)+1,R=Math.floor(w/Ht),A=Math.floor(T/Ht);for(let E=R-P;E<=R+P;E++)for(let I=A-P;I<=A+P;I++){let L=(E+.5)*Ht,F=(I+.5)*Ht,U=Math.hypot(L-w,F-T),z=E+":"+I;if(U<C+Ht*.98&&!l.has(z)){let O=((L-w)*x.x+(F-T)*x.z)/Math.max(1,U),q=U+Math.max(0,U-658)*(1-X(-.42,.78,O))*1.86;p.push({i:E,j:I,d:U,priority:q,key:z,cx:L,cz:F})}}p.sort((E,I)=>I.priority-E.priority);for(let[E,I]of l)Math.hypot(I.cx-w,I.cz-T)>C+Ht*1.42&&(I.draw?.dispose(),l.delete(E))}function b(){let w=performance.now(),T=!1;for(;p.length;){let{i:C,j:P,d:R,key:A,cx:E,cz:I}=p.at(-1);if(R>652&&performance.now()-w>(d===0?1.5:2.34))break;R<=652&&(T=!0),p.pop();let{data:L,lo:F,hi:U}=D3(e,C,P,t),z={data:L,cx:E,cz:I};if(L.length){z.draw=Wm(i,h[2],y,L.length/8,L);let O=z.draw.mesh;O.geometry.boundingSphere=new ri(new B(E,(F+U)/2,I),Math.hypot(Ht*.708+27,(U-F)*.5)),O.frustumCulled=!0}l.set(A,z),R<662&&(e.solidRevision=(e.solidRevision||0)+1)}(T||!p.length||++m>=5)&&(t.upload(),m=0)}function v(w){let{x:T,y:C,z:P}=w.position;for(let A of c)for(let E of A.values())E.n=0;let R=o.uNear.value*2.04+8;for(let{data:A,cx:E,cz:I}of l.values())if(!(Math.abs(E-T)>Ht*.5+R||Math.abs(I-P)>Ht*.5+R))for(let L=0;L<A.length;L+=8){let F=(A[L]-T)**2+(A[L+1]-C)**2+(A[L+2]-P)**2;if(F>R*R)continue;let U=A[L+3],z=A[L+6],O=z>=Yn,q=O?0:o.uSolid.value*Pe(.68+U*.024,.86,1.22),$=O?o.uSolid.value*.95:o.uNear.value*Pe(.42+U*.084,.87,2.04);for(let ne=0;ne<2;ne++){if(ne===0?O||F>(q+8)**2:F>($+8)**2||!O&&F<(q*.73-8)**2)continue;let H=c[ne].get(z);H||(H=Wm(i,h[ne],u(z,ne),ne===0?412:1900),c[ne].set(z,H)),H.push(A,L)}}for(let A of c)for(let E of A.values())E.publish();g.copy(w.position)}return{async prepare(w,T,C,P){this.update(w,T,C);let R=p.length,A=R+Yn*2,E=0;do{let I=performance.now();do if(E<Yn*2)u(E%Yn,Math.floor(E/Yn)),E++;else if(p.length)b();else break;while(performance.now()-I<13);P((R-p.length+E)/A),await new Promise(L=>requestAnimationFrame(L))}while(E<Yn*2||p.length);v(T)},update(w,T,C){let{x:P,z:R}=T.position;o.uTime.value=w,o.uFar.value=[2440,3920,4820][C],o.uNear.value=[77,149,191][C],o.uSolid.value=[23,47,63][C];let A=d!==C;d=C,T.getWorldDirection(x),(p.length&&Math.abs(S.x-x.x)+Math.abs(S.y-x.z)>.71||Math.hypot(P-_.x,R-_.y)>104||A)&&M(P,R),b(),(A||g.distanceToSquared(T.position)>36)&&v(T)},dispose(){for(let w of l.values())w.draw?.dispose();for(let w of c)for(let T of w.values())T.dispose();y.dispose(),s.dispose(),r.dispose();for(let w of h)w.dispose();for(let w of f){for(let T of w.values())T.dispose();w.clear()}l.clear(),p.length=0}}}var ef=[34,59,73];function N3(){let i=[],e=[],t=[],n=_t(25798053);for(let r=0;r<7;r++){let o=r*2.39996,a=.68*Math.sqrt((r+.11)/7),h=a*Math.cos(o),c=a*Math.sin(o),f=.17+.17*n();for(let u=0;u<6;u++){let v=function(w,T,C,P){i.push(y+p*w*_+g*d*T,C,M+g*w*_-p*d*T),e.push(P*x,.19+.62*r/7)},l=u*2.39996+n()+o,p=Math.cos(l),g=Math.sin(l),_=.146+.234*n(),d=.014+.023*n(),m=f*(.58+.77*n()),x=.71+.49*n(),S=.012+.087*n(),y=h+p*S,M=c+g*S,b=i.length/3;v(0,-.65,-.056,.261),v(0,.65,-.056,.245),v(.37,-1,m*.77,.747),v(.37,1,m*.765,.914),v(1,0,m*(.78+.39*n()),1.16),t.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4)}}let s=new Qt;return s.setAttribute("position",new it(i,3)),s.setAttribute("tint",new it(e,2)),s.setIndex(t),s}var F3=`
${Kn}
${Ln}
${$s}
attribute vec4 root,field;
attribute vec2 tint;
${vo}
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
  if(dist<43.&&(meadowArea.w>.0||uWake[0].w>.01||escortGust>.0||surgeOrigin.w<1.28)){
    vec4 touch=stemContact(xy);
    vec3 gust=partGrass(p,4);
    vec3 burst=surge(p);
    p.xz+=y*(gust.xy*1.16+burst.xy+touch.xy*(.43+.54*smoothstep(.01,.38,y)));
    p.y-=y*(max(burst.z,gust.z)*.78+touch.z*(.18+.34*touch.z));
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
`,z3="varying vec3 pigment; void main(){gl_FragColor=vec4(pigment,1.);}",Li=10;function U3(i,e,t){let n=_t(Math.imul(e,1746932769)^Math.imul(t,3257412099)),s=[],r=1/0,o=-1/0;for(let h=0;h<121;h++){let c=Li*(e+(h%11+n())/11),f=Li*(t+(Math.floor(h/11)+n())/11),u=i.height(c,f);if(u<.32||u>717)continue;let l=i.forest(c,f),p=i.slope(c,f);if(p>.75||n()<l*.67)continue;let g=Pe(.53+.203*Math.sin(c*.764+f*.15)+.137*Math.cos(f*1.181-c*.71)+.091*Math.cos(c*.227+f*.31)),_=(.62+.34*g+.372*n())*(1-X(.43,.88,p))*(.54+.46*X(.25,1.38,u));s.push(c,u,f,_,n(),i.shade(c,f)*(1-.37*l),g,n()),r=Math.min(r,u),o=Math.max(o,u)}let a=new un(new B(e*Li-2,r-1,t*Li-2),new B((e+1)*Li+2,o+1.62,(t+1)*Li+2));return{i:e,j:t,box:a,points:new Float32Array(s),shown:!1}}function Xm(i,e,t){let n={value:ef[1]},s=new nt({uniforms:{...t,pastureEnd:n},side:gt,vertexShader:F3,fragmentShader:z3}),r=N3(),o=21,a=new kn(new Float32Array(o**2*121*8),8);a.setUsage(xs),r.setAttribute("root",new Zt(a,4,0)),r.setAttribute("field",new Zt(a,4,4)),r.instanceCount=0;let h=new tt(r,s);h.frustumCulled=!1,h.visible=!1,h.name="\u8349\u5761",i.add(h);let c=Ys(i,h,a),f=new B(1e8,1e8,1e8),u=new Map;function l(p,g){if(n.value===ef[g]&&f.distanceToSquared(p.position)<22)return;let _=n.value=ef[g],{x:d,y:m,z:x}=f.copy(p.position),S=Math.floor(d/Li),y=Math.floor(x/Li),M=_+16.8,b=Math.ceil(M/Li),v=c.reset();if(m<838)for(let w=S-b;w<=S+b;w++)for(let T=y-b;T<=y+b;T++){let C=(w+.5)*Li,P=(T+.5)*Li;if((d-C)**2+(x-P)**2+(e.height(C,P)-m)**2>M*M)continue;let A=w+","+T,E=u.get(A);E||(E=U3(e,w,T),u.set(A,E)),E.shown=!1,E.points.length&&v.push(E)}for(let[w,T]of u)(m>=838||Math.abs(S-T.i)>b+1||Math.abs(y-T.j)>b+1)&&u.delete(w)}return{update:l,dispose(){u.clear(),c.dispose(),i.remove(h),r.dispose(),s.dispose()}}}var tf=[10,18,22],bo=Math.PI*2,{sin:jt,cos:pn}=Math;function k3(i){let e=[],t=[],n=[],s=[],r=_t(5337+i*776),o=0,a=0,h=0,c=0,f=(_,d,m,x,S)=>(e.push(_,d,m),t.push(x,S),x===1||x===2?n.push(_-h,m-c):n.push(o,a),e.length/3-1);function u(_,d){for(let m=0;m<=_;m++){let x=d(m/_);m>0&&s.push(x-3,x-2,x-1,x-1,x-2,x)}}function l(_,d,m,x,S,y,M,b,v,w=3){return(i===0||i===4)&&(o=_,a=m),u(w,T=>{let C=jt(S),P=pn(S),R=M*(T*.42+.58*T*T),A=y*(.52+.49*jt(T*3.71))*(1-.98*T**4),E=d+T*x+b*jt(T*Math.PI),I=v*(.38+.74*T);return f(_+P*R+C*A,E,m+C*R-P*A,0,I*1.16),f(_+P*R-C*A,E,m+C*R+P*A,0,I)})}function p(_,d,m,x,S=1){o=a=0;for(let y=0;y<2;y++)u(3,M=>{let b=y?x:0,v=y?0:x,w=S*(.59+M*.34),T=-.049+(d+.049)*M;return f(_*M*M-b,T,m*M*M-v,0,w),f(_*M*M+b,T,m*M*M+v,0,w)})}if(i===0||i===4){let _=i===4;for(let d=0;d<(_?21:19);d++){let m=r()*bo,x=.08+r()*.14,S=r(),y=_?.47+.78*S:.158+.253*S;l(x*pn(m),-.031,x*jt(m),y,m+.71*r(),_?.015:.011+.009*r(),.113+y*(.27+r()*.57),.04+.076*r(),.91+r()*.31,_?5:3)}if(_)for(let d=0;d<4;d++){let m=2.39*d,x=.32*pn(m),S=.32*jt(m),y=.72+r()*.64;p(x,y,S,.006);let M=.17+.15*r();for(let b=0;b<6;b++){let v=bo*b/6,w=bo*(b+1)/6;u(4,T=>{let C=.021*(.14+jt(T*Math.PI)**.49),P=x+T*.041,R=y+M*T,A=S+T*.023;return f(P+pn(v)*C,R,A+jt(v)*C,3,.81+.24*pn(v)),f(P+pn(w)*C,R,A+jt(w)*C,3,.81+.24*pn(w))})}}}else{let _=i===3,d=_?.815:.537,m=.075+(r()-.5)*.2,x=.101-r()*.237;p(m,d,x,.0038,.89);for(let S=0;S<6;S++){let y=.15+S*.097,M=S*2.39;l(y*y*m,d*y,y*y*x,.044+.091*r(),M,.012+.015*r(),.069+r()*.104,.044,.87+.19*r())}if(_)for(let S=0;S<46;S++){let y=S/45,M=S*2.4+.39*r(),b=.58+.41*(1-y),v=(.019+.013*r())*b,w=d-.294+y*.298,T=m*(w/d)**2,C=x*(w/d)**2;h=T,c=C;let P=f(T,w,C,1,.48);for(let R=0;R<6;R++){let A=bo*R/5,E=v*(1.12+.48*pn(A)),I=f(T+pn(M)*E+jt(M)*v*pn(A)*.88,w+.7*v+v*jt(A)*.88,C+jt(M)*E-pn(M)*v*pn(A)*.88,1,.76+.4*y+.12*jt(A));R&&s.push(P,I-1,I)}}else{let S=i===1,y=S?.059:.046,M=S?8:12;h=m,c=x;let b=(w,T,C,P,R)=>f(m+w,d+T+.31*w+.29*C,x+C,P,R),v=b(0,.014,0,2,1.16);for(let w=0;w<M;w++){let T=bo*w/M,C=y*(.83+.28*r()),P=(S?.22:.11)+.4*r(),R=.88+.22*r(),A=(H,ie,he)=>{let le=C*H,oe=C*ie*(S?.53:.346);return b(pn(T)*le-jt(T)*oe,C*P*H**1.76+.008*ie*ie,jt(T)*le+pn(T)*oe,1,R*he)},E=A(0,0,.43),I=A(.52,-.71,.9),L=A(.62,0,.97),F=A(.54,.66,.92),U=A(.924,-.48,1.09),z=A(1.01,0,1.12),O=A(.91,.47,1.09);s.push(E,I,L,L,F,E,L,I,U,L,U,z,L,z,O,L,O,F);let q=b(.014*pn(T),.006,.014*jt(T),2,.81),$=T+bo/M,ne=b(.014*pn($),.006,.014*jt($),2,.83);s.push(v,q,ne)}}}let g=new Qt;return g.setAttribute("position",new it(e,3)),g.setAttribute("petal",new it(t,2)),g.setAttribute("hinge",new it(n,2)),g.setIndex(s),g.computeVertexNormals(),g}var O3=`
${Ln}
${Kn}
${$s}
attribute vec4 root,variant;
attribute vec2 petal,hinge;
uniform float uTime;
${vo}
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
  bool flowerHead=petal.x>.5&&petal.x<2.5;
  vec2 offset=rot*hinge*root.w;
  vec4 touch=stemContact(root.xz+(flowerHead?vec2(0.):offset));
  if(touch.z+touch.w>.0){
    // Anchor the roots. Upper stems flex further and the flower heads
    // follow a moment later, nodding once as the load is taken away.
    float upper=smoothstep(.012,.50,y);
    float lag=(touch.w-touch.z)*upper;
    float press=clamp(touch.z+(.57+.19*variant.x)*lag,.0,1.);
    float arc=.38+.64*upper;
    vec2 lean=touch.xy*arc*(1.+.57*lag);
    d.xz+=y*lean;
    d.y-=y*arc*(.18*press+.40*press*press);
    if(flowerHead){
      float nod=dot(offset,lean)*(.86+.37*lag);
      d.y-=nod;
      d.xz-=.48*nod*lean;
    }
    norm=normalize(norm+vec3(lean.x*norm.y,-dot(norm.xz,lean),lean.y*norm.y));
  }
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
  pigment=albedo*petal.y*mix(petal.y,1.,.46*(1.-step(.5,petal.x)))*illum*(.91+.19*variant.x)*(1.-gust*.16)*(1.-.13*touch.z);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,B3=`varying vec3 pigment;
void main(){gl_FragColor=vec4(pigment,1.);}`,yi=6;function V3(i,e,t){let n=_t(Math.imul(e,2269958457)^Math.imul(t,2851823201)),s=Array.from({length:5},()=>[]);for(let r=0;r<416;r++){let o=yi*(e+n()),a=yi*(t+n()),h=i.height(o,a);if(h<-.38||h>714)continue;let c=.46+.21*jt(o*.67+a*.41)+.12*jt(a*.94+o*.13),f=.51+.253*jt(o*1.21+a*.51)+.224*pn(a*1.67-o*.36),u=i.slope(o,a);if(u>.85||n()<i.forest(o,a)*.58)continue;let l=i.forest(o,a),p=i.shade(o,a)*(1-.38*l);if(h<c+.26){let x=.58+.23*pn(o*.813+a*.338)+.12*jt(a*.53);h>.142&&n()<X(.12,.71,h)*.37&&s[0].push(o,h,a,.46+.43*n(),n(),p,0),x>.62&&n()<.028+.14*f&&s[4].push(o,h-.06,a,.55+.46*n()+.236*f,n(),p,0);continue}let g=i.flower(o,a),_=(.57+.54*n()+.31*f)*(1-.47*X(.2,.89,u));if(n()<.85&&s[0].push(o,h,a,_,n(),p,0),n()>.79*g+.027)continue;let d=n()<.13?n():i.flowerHue(o,a),m=d<.28&&n()<.67?3:n()<.53?1:2;s[m].push(o,h,a,_,n(),p,d)}return s.map(r=>new Float32Array(r))}function Ym(i,e,t){let n=t.observer={value:new B},s=new nt({uniforms:t,side:gt,vertexShader:O3,fragmentShader:B3}),r=[0,1,2,3,4].map(f=>{let u=k3(f),l=[24600,7200,7200,7200,4200][f],p=new kn(new Float32Array(8*l),8);p.setUsage(xs),u.setAttribute("root",new Zt(p,4,0)),u.setAttribute("variant",new Zt(p,4,4)),u.instanceCount=0;let g=new tt(u,s);return g.layers.enable(5),g.name=["\u8349\u53F6","\u79CB\u82F1","\u96CF\u83CA","\u7FE0\u96C0","\u9999\u84B2"][f],g.frustumCulled=!1,g.visible=!1,i.add(g),{m:g,geo:u,staging:new Float32Array(8*l),capacity:l,id:f,visibility:Ys(i,g,p)}}),o=new Map,a=new B(1e8,1e8,1e8),h=-1;function c(f,u){if(n.value.copy(f.position),a.distanceToSquared(f.position)<7.5&&h===u)return;a.copy(f.position),h=u;let l=tf[u],{x:p,y:g,z:_}=a,d=Math.floor(p/yi),m=Math.floor(_/yi),x=[];if(g<775){let S=l+yi+3,y=Math.ceil(S/yi);for(let M=d-y;M<=d+y;M++)for(let b=m-y;b<=m+y;b++){let v=(M+.5)*yi,w=(b+.5)*yi,T=(v-p)**2+(e.height(v,w)-g)**2+(w-_)**2;if(T>S**2)continue;let C=M*1e5+b,P=o.get(C);P||(P={i:M,j:b,patch:V3(e,M,b)},o.set(C,P)),x.push([T,P])}}x.sort((S,y)=>S[0]-y[0]),i.userData.inGrass=!1;for(let{staging:S,visibility:y,id:M,capacity:b}of r){let v=y.reset(),w=l*(M===4?1.07:M===3?.58:M===0?1:.709),T=0;for(let[C,P]of x){if(C>(w+7.3)**2)break;let R=P.patch[M],A=T,E=1/0,I=-1/0;for(let L=0;L<R.length&&T<b;L+=7){if((p-R[L])**2+(g-R[L+1])**2+(_-R[L+2])**2>(w+3.2)**2)continue;let F=8*T++;for(let U=0;U<7;U++)S[F+U]=R[L+U];S[F+7]=w,E=Math.min(E,R[L+1]),I=Math.max(I,R[L+1])}if(T>A){let L=P.i*yi,F=P.j*yi,U=M===4?2.73:1.83,z=new un(new B(L-U,E-.54,F-U),new B(L+yi+U,I+U,F+yi+U));v.push({box:z,points:S.subarray(A*8,T*8),shown:!1})}}T&&(i.userData.inGrass=!0)}for(let[S,{i:y,j:M}]of o)(Math.abs(d-y)>5||Math.abs(m-M)>5||!x.length)&&o.delete(S)}return{update:c,dispose(){o.clear();for(let{m:f,geo:u,visibility:l}of r)l.dispose(),i.remove(f),u.dispose();s.dispose()}}}var G3=`
${vi}
${Kn}
${$s}
${Ln}
uniform float uTime, uField, uBlades;
uniform sampler2D treeCover,relief;
${vo}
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
      vec4 touch=stemContact(origin.xz);
      float moved=max(gust.z,wave.z);
      p.xz+=(gust.xy*1.15+wave.xy*.91)*h*uv.y;
      p.y-=moved*h*.623*uv.y;
      float press=mix(touch.z,touch.w,.54*bloom);
      p.xz+=touch.xy*h*uv.y*(.39+.56*uv.y);
      p.y-=press*(.19+.32*press)*h*uv.y;
      vColor*=1.-moved*.27-press*.13;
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
`,H3=`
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
`;function W3(i,e,t){let n=new Ct,s=new Qt;s.setIndex(n.getIndex());for(let a in n.attributes)s.setAttribute(a,n.attributes[a]);let r=new kn(new Float32Array(t*8),8);r.setUsage(Hs),s.setAttribute("root",new Zt(r,4,0)),s.setAttribute("variant",new Zt(r,4,4)),s.instanceCount=0;let o=new tt(s,e);return o.name="\u8349\u7538",o.frustumCulled=!1,i.add(o),{mesh:o,buffer:r,publish(a){s.instanceCount=a,o.visible=a>0,a&&(r.clearUpdateRanges(),r.addUpdateRange(0,a*8),r.needsUpdate=!0)},dispose(){i.remove(o),s.dispose()}}}var nh=[[12,30,33,0],[12,25,42,1],[24,14,103,3],[24,18,202,4],[48,19,350,5]];function q3(i,e,t,n){let[s,r,,o]=nh[e],a=_t(Math.imul(t,3272800465)^Math.imul(n,2602814467)^Math.imul(o,998201)),h=[],c=o===0||o===3,f=[.76,.75,0,1.14,1.31,3.68][o],u=o===1?.029:o===4?.009:0;for(let l=0;l<r*r;l++){let p=(t+(l%r+a())/r)*s,g=(n+((l/r|0)+a())/r)*s,_=i.height(p,g);if(_<.27+a()*.53||_>725)continue;let d=i.flower(p,g,_);if(!c&&a()>d*.97+u)continue;let m=i.forest(p,g,_);if(a()<m*.69||i.slope(p,g)>(o>=3?.52:.72))continue;let x=.85+.1*Math.sin(p*.41+g*.648)+.06*Math.cos(g*.143-p*.6),S=f*(.66+a()*.86)*x*(_<2.1?.31+.69*Math.min(1,_/1.72):1),y=i.shade(p,g)*(1-.48*m),M=c?d:a()<(o>=4?.091:.146)?a():i.flowerHue(p,g)+.146*(o>=4?1:.62)*(a()-.5)+.057*Math.cos(.18*p+.394*g+Math.sin(g*.119)*1.76);h.push(p,_,g,S,a(),y,o,M)}return new Float32Array(h)}function Zm(i,e){let t=Fa(e),n=i.userData.wind,s=new Yt(e.assets["flora.webp"]);s.anisotropy=4,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r={...ho(i).uniforms,...i.userData.weather,uTime:{value:0},uAtlas:{value:s},uField:{value:1},uBlades:{value:0},treeCover:{value:t.texture},relief:{value:i.userData.relief},...n.plants},o=qm(i,e,t),a=Ym(i,e,r),h=Xm(i,e,r),c=new nt({uniforms:r,defines:{HERBS:1},vertexShader:G3,fragmentShader:H3,side:gt}),f=W3(i,c,25e4),u=nh.map(()=>new Map),l=1e8,p=1e8,g=1e8,_=-1;function d(S,y,M){let b=0,v=f.buffer.array;for(let w=0;w<nh.length;w++){let[T,,C]=nh[w],P=C*r.uField.value,R=Math.ceil(P/T)+1,A=u[w],E=Math.floor(S/T),I=Math.floor(M/T),L=P+T*.8+10;for(let F=E-R;F<=E+R;F++)for(let U=I-R;U<=I+R;U++){let z=(F+.5)*T,O=(U+.5)*T;if((z-S)**2+(O-M)**2+(e.height(z,O)-y)**2>L**2)continue;let q=F*1e5+U,$=A.get(q);if($||($={i:F,j:U,data:q3(e,w,F,U)},A.set(q,$)),b+$.data.length>v.length)break;v.set($.data,b),b+=$.data.length}for(let[F,U]of A)(Math.abs(E-U.i)>R+1||Math.abs(I-U.j)>R+1)&&A.delete(F)}f.publish(b/8)}function m(S,y,M,b=2){r.uTime.value=S,o.update(S,M,b),a.update(M,b),r.uBlades.value=tf[b],r.uField.value=[.69,.94,1.11][b],h.update(M,b);let{x:v,y:w,z:T}=M.position;((v-l)**2+(T-p)**2+(w-g)**2>64||b!==_)&&(d(v,w,T),l=v,g=w,p=T,_=b)}function x(){o.dispose(),a.dispose(),h.dispose(),f.dispose(),n.dispose(),c.dispose(),s.dispose(),u.forEach(S=>S.clear())}return{update:m,dispose:x,prepare:o.prepare.bind(o)}}var Sr=[0,187,324,513,598,719,831,862,1082,1163,1412,1572,1625,1800].map(i=>i/30),$m=[24.62,30.68];var wr=()=>new B;function jm(i){let e=0;for(;e<Sr.length-2&&Sr[e+1]<=i+1e-6;)e++;return e}function Jm(i,e,t,n){let s=i.film,r=jm(s),o=X(Sr[r],Sr[r+1],s),a=2.7+.36*Math.cos(s),h=.16+.34*Math.sin(s*1.13),c=-1.8-1.1*Math.cos(s*.74);switch(r){case 0:a=1.55+o*3.8,h=.12-.8*o,c=-.9-2.1*o;break;case 1:a=4.23+.55*o,h=-.513-.36*o,c=-1.87-1.74*o;break;case 2:a=2.78+2*o,h=-.8,c=-3-1.4*o;break;case 3:a=2.32,h=-.135,c=-3.49;break;case 4:a=1.8,h=-1.49,c=-5.44;break;case 5:a=2+1.7*o,h=.13-.63*o,c=-1-.2*o;break;case 6:a=3.48,h=-.26,c=-1.28;break;case 7:a=2.3+7*o,h=-1-3.8*o,c=-2-7.3*o;break;case 8:a=3.11,h=-2.8,c=-10;break;case 9:a=1.03,h=-.35-.53*o,c=-1.99-.66*o;break;case 10:a=3.4+o*1.2,h=-.56-o,c=-3.6-o*6.3;break;case 11:a=2.17-.08*o,h=-.19-o*.09,c=-1.22;break;case 12:a=1.75+o*.17,h=-.61-.42*o,c=-2.49-1.84*o;break}e.copy(i.p).addScaledVector(t,a).addScaledVector(n,c*Math.cos(i.glide)),e.y+=h+c*Math.sin(i.glide)}function Km(i,e,t,n,s,r,o){let a=wr(),h=wr(),c=wr(),f=wr(),u=wr(),l=wr(),p=wr().set(0,0,-1),g=new hn;function _(d,m){return d.portraitCenter?d.portraitCenter(m):d.root.localToWorld(m.set(0,1.1,-.72))}return function(m){let x=m.film,S=m.p,y=jm(x),M=x-Sr[y],b=Pe(M/(Sr[y+1]-Sr[y])),v=b*b*(3-2*b);h.copy(o).multiplyScalar(Math.cos(m.glide)),h.y=Math.sin(m.glide),a.crossVectors(r,h),_(i,c),_(e,f);let w=0,T=0,C=0,P=42,R=0,A=0,E=(z,O,q,$,ne=0,H=0)=>{n.copy(z).addScaledVector(r,O).addScaledVector(a,q).addScaledVector(h,$),s.copy(z),w=ne,T=H},I=(z,O,q,$=0,ne=0)=>{u.copy(S),u.y+=1,E(u,z,O,q,$,ne)};switch(y){case 0:{let z=X(.04,1.956,M),O=X(1.3,6.62,M);I(1.41+2.8*O,1.16+5.3*(1-z)+7.1*O,-2.57-33*O,-.24+.39*O,-2.8*(1-z)+.26*z-.32*O),P=51+5*z-12*O,C=.029-.111*O;break}case 1:E(f,1.01+.08*v,-.049-.04*v,.027-.396*X(2.545,4.63,M),-.28-.076*v,-.09+.034*v),C=-.034+.062*v,P=25.8,R=.51;break;case 2:I(.74-5.9*v,2.319+7.92*v,-5.964-54*v,-.24+.13*v,.43-.42*v),P=47-6*v,C=-.381+.221*v;break;case 3:{let z=X(.22,1.2,M),O=X(1.47,2.77,M);u.lerpVectors(c,f,z),E(u,-.195+.125*z,.09-.11*z-.24*O,1.12+1.98*z-2.36*O,.46-.59*z-.26*O,-.04+.18*z+1.24*O),P=28+6*z,C=.134-.26*v,R=.78-.3*z;break}case 4:{n.set(232-b*1,1.27+.14*v,542-228*b),s.copy(S),w=-.565+1.736*b,T=.416+.076*v,P=23.1;break}case 5:{let z=X(.05,1.55,M);I(.52+v*2.26,1.41+.44*z+1.7*v,-2.21-2.11*z-5.88*v,-.32+.113*v,-.88*(1-z)+.21*z+.59*Math.sin(z*3.14)),P=54+3.4*Math.sin(v*Math.PI),C=-.12+.22*v,A=.72;break}case 6:E(f,-.975,-.058,.27+.07*v,.213,-.21+.1*v),P=26,C=-.038,R=.72;break;case 7:{let z=X(1.25,7.79,M),O=X(.6,3.9,M);I(3.4-15*z,6.45-5.33*O+19*z,-9-101*z,-.23+.21*O,-.024+.23*O-.2*z),P=52-12*z,C=.29-.38*v,A=.86;break}case 8:I(113+31*v,49+18*v,-39+24*v,-.89+1.78*b,-.74+1.21*b),P=31,C=.096;break;case 9:{let z=X(0,2.17,M),O=X(.17,2.71,M),q=X(.3,4.67,M),$=-.42+2.22*O+.17*Math.sin(v*6.28),ne=.91+2.55*z+2.52*q;E(c,Math.sin($)*ne,.017+.21*z-.31*v,Math.cos($)*ne,-.06+.49*z-.21*v,.064+.25*z+.076*v),P=27.5+11.6*z,C=.17-.27*z+.095*v,R=.77-.57*z-.2*q;break}case 10:I(6.51-3.29*v,-1.43+.62*v,-2.04+2.28*v,.35-.2*v,.24-.18*v),P=36-4.4*v,C=.166-.11*v;break;case 11:E(c,-.336+.033*v,-.026-.017*v,.692-.041*v,.307+.07*v,.053-.121*v),P=27.3,C=-.134+.079*v,R=.8;break;case 12:I(-.61+15.4*v,-2.08+7.31*X(.47,5.59,M),4.7+8.7*v-9.51*X(1.64,6.1,M),.2-.194*v,.106+.11*v),P=45+4*v,C=.015-.152*v;break}let L=t.aspect,F=Math.tan(P*Math.PI/360),U=Math.min(1.14,F*Math.max(1,2.238/L));return l.set(w*Math.min(2.238*F,U*L),T*F,-1).normalize(),g.setFromUnitVectors(l,p),m.focusDistance=n.distanceTo(s),m.aperture=R,m.impact=A,m.shot=y,[Math.atan(U)*360/Math.PI,C,g]}}var nf=Object.freeze({capacity:100,drain:6,recovery:11,quiet:.43,resume:22,launch:2.4});function Qm(i,e,t){let n=nf;if(t<=0)return!!i.takeoff;e||(i.resting=!1),i.resting&&i.spirit>=n.resume&&(i.resting=!1);let s=e&&i.spirit>1e-6&&!i.resting;if(s)!i.pressing&&i.takeoff===0&&(i.burst=0,i.impulse=Pe(i.spirit/n.launch),i.spirit=Math.max(0,i.spirit-n.launch),i.launches++,i.launchPoint.copy(i.p)),i.rest=0,i.spirit=Math.max(0,i.spirit-t*n.drain),i.spirit<1e-6&&(i.spirit=0,i.resting=!0);else{let r=Math.min(t,Math.max(0,i.rest+t-n.quiet));i.rest+=t,i.spirit=Math.min(n.capacity,i.spirit+r*n.recovery),e&&i.spirit<1e-6&&(i.resting=!0)}return i.pressing=e,i.takeoff=+s,s}function sf(i){return 1-X(.064,.434,i)}function e0(i,e,t,n){let s=36+24*i,r=152+45*i,o=.3*X(.137,.434,t);return s+e*(r*(1-o)-s)+(114+33*i)*sf(t)*n}function t0(i,e){if(i<21){let t=e?Math.floor(2*i)*.5+.25:i;return bn(t)-.0245}if(i<32.99){let t=(i-dn-4.54)/.46;return e?t<-.45?qn-.0115:qn-.151-.183*Pe(Math.round(t),0,6):qn-.0115-.183*Pe(t+.76,0,6.76)}return 0}function za(i,e){if(!Mn(i,e))return!1;let t=$t(i,e),n=Math.abs(Dn(i,e));return t>=-32&&t<=32.99&&n<=(t<21?2.92:2.72)}function n0(i){let e=i.height||i.ground,t=new Map;function n(u,l){let p=Math.floor(u/6),g=Math.floor(l/6),_=p+":"+g,d=t.get(_),m=i.solidRevision||0;if(d&&d.version===m)return d.items;t.size>70&&t.clear();let x=[],S=6*p+3,y=6*g+3;function M(b,v,w,T,C,P,R){let A=Math.max(w,T)+5.9;Math.abs(b-S)>A||Math.abs(v-y)>A||x.push({x:b,z:v,rx:w,rz:T,c:Math.cos(C),s:Math.sin(C),base:P,top:R})}return i.trunks?.(S,y,M),i.stones?.(S,y,M),t.set(_,{version:m,items:x}),x}function s(u,l,p=!1){let g=e(u,l);return za(u,l)?Math.max(g,t0($t(u,l),p)):g}function r(u,l,p=.27,g=.72){let _=s(u,l);if(_<.215)return!1;if(Mn(u,l)){let d=$t(u,l),m=Math.abs(Dn(u,l));if(d>-32-p&&d<32.99+p){let x=d<21?2.15:2.4;if(m>x-p*.65&&m<3.36+p||Math.abs(d-dn)<4.61+p&&m>2.13-p*.65&&m<4.56+p||d>28&&m>2.2&&m<3.1)return!1}}if(!za(u,l)){let d=e(u+.37,l)-e(u-.37,l),m=e(u,l+.37)-e(u,l-.37);if(d*d+m*m>(g*.74)**2)return!1}for(let d of n(u,l)){if(_>d.top-.127||_+1.89<d.base)continue;let m=u-d.x,x=l-d.z,S=(m*d.c+x*d.s)/(d.rx+p),y=(x*d.c-m*d.s)/(d.rz+p);if(S*S+y*y<1)return!1}return!0}function o(u,l,p=.43){if(!r(u,l,p,.615)||Mn(u,l)&&Math.abs($t(u,l)-dn)<6.4&&Math.abs(Dn(u,l))<6.8)return!1;let g=s(u,l);for(let _=0;_<4;_++){let d=u+(_===0?p:_===2?-p:0),m=l+(_===1?p:_===3?-p:0);if(Math.abs(s(d,m)-g)>.33||s(d,m)<.24)return!1}return!0}function a(u,l,p,g=468,_=.45){if(o(u,l,_))return{x:u,z:l,y:s(u,l)};let d=null,m=1/0;for(let x=.86;x<=g&&x<m;x+=Math.max(.89,x*.116)){let S=Math.min(68,Math.ceil(7+x*2));for(let y=0;y<S;y++){let M=(y+x%1*.42)*Math.PI*2/S,b=u+x*Math.sin(p+M),v=l-x*Math.cos(p+M);if(!o(b,v,_))continue;let w=i.forest?.(b,v)||0,T=x*(1+.22*(1-Math.cos(M)))+w*Math.min(20,2+x*.33);T>=m||(m=T,d={x:b,y:s(b,v),z:v})}}return d}function h(u,l,p){let g=Math.hypot(l,p);if(g<1e-8)return!0;let _=(d,m)=>{let x=s(d,m);return Math.abs(x-u.y)>.034+g*.92||!r(d,m)?!1:(u.set(d,x,m),!0)};if(_(u.x+l,u.z+p))return!0;for(let d of[.51,-.51,.99,-.99,1.34,-1.34]){let m=Math.cos(d),x=Math.sin(d);if(_(u.x+m*(l*m-p*x),u.z+m*(l*x+p*m)))return!0}return!1}function c(u,l,p){if(za(u,l)){let y=$t(u,l),M=Math.sin(p),b=Math.cos(p),v=w=>{let T=u+M*w,C=l-b*w;return t0($t(T,C),!0)>e(T,C)+.015};if((y<21.217||y>29.46)&&(v(0)||v(-.069)||v(.176))){let w=y<21.217?.5:.46,T=y<21.217?0:dn+4.31,C=y+.055*Math.sin(p-Xn),P=(Math.floor((C-T)/w)+.5)*w+T,R=Pe(C,P-.077,P+.077)-C;u+=Math.cos(Xn)*R,l+=Math.sin(Xn)*R}}let g=s(u,l,!0),_=Math.sin(p),d=Math.cos(p),m=za(u,l)&&g>e(u,l)+.02,x=m?0:Math.atan2(e(u+.101*_,l-.101*d)-e(u-.101*_,l+.101*d),.202),S=m?0:Math.atan2((e(u+.09*d,l+.09*_)-e(u-.09*d,l-.09*_))*Math.cos(x),.18);return{x:u,y:g,z:l,yaw:p,pitch:Pe(x,-.58,.58),roll:Pe(S,-.56,.56),stone:m}}function f(u,l){if(!za(u,l)||s(u,l)<e(u,l)+.025)return!1;let p=$t(u,l);return p<22.482||p>28.095}return{ground:s,find:a,room:o,contact:c,stride:h,valid:r,stairs:f}}var{sin:Di,cos:Ks,PI:ih,hypot:Mo,abs:As,max:Es,min:Js}=Math,Fn=(i,e,t)=>i+(e-i)*t,sh=(i,e)=>Math.atan2(Di(e-i),Ks(e-i)),rf=i=>({sign:i,source:null,goal:null,free:!1,age:0,span:1,x:0,y:0,z:0,yaw:0,pitch:0,roll:0,rollOff:0,lift:0,stone:!1});function of(i,e=!1){let t=[rf(-1),rf(1)],n={feet:t,beat:0,walk:0,run:0,pace:0,weight:0,impact:0,bow:0,steps:0,stepSide:1,stone:!1,turn:0,descent:0,hurry:!1,slow:!1,phase:"air"},s=0,r=0,o=!1,a=!1,h=0,c=(d,m,x,S=x.sign*(e?-.047:.052),y=.1)=>{let M=y*x.sign,b=Di(m),v=Ks(m),w=i.contact(d.x+M*v+S*b,d.z+M*b-S*v,m+x.sign*.071);return As(w.y-d.y)>.34&&As(S)<.11?i.contact(d.x,d.z,m):w};function f(d,m){for(let x of t)Object.assign(x,rf(x.sign),c(d,m,x));n.x=s=d.x,n.y=d.y,n.z=r=d.z,n.yaw=m,o=!0,a=!0,h=0,n.beat=n.walk=n.pace=n.run=n.turn=n.descent=0,n.hurry=!1}function u(d){let{x:m,y:x,z:S,yaw:y,pitch:M,roll:b,stone:v}=d;d.source={x:m,y:x,z:S,yaw:y,pitch:M,roll:b,stone:v,turn:0,push:d.rollOff},d.free=!0}function l(d,m,x,S){let y=d.source,M=X(0,1,m);d.goal=x;let b=!!(y.stone||x.stone||d.stone),v=Di(ih*m);y.down??=b?X(.017,.14,y.y-x.y):0;let w=y.down,T=Fn(M-.052*n.run*v*v,X(0,.899,m),w);d.x=Fn(y.x,x.x,T),d.z=Fn(y.z,x.z,T);let C=b?X(.017,.17,x.y-y.y):0,P=X(.53-.39*X(.29,.79,y.y-x.y),1,m),R=Fn(y.y,x.y,Fn(Fn(M,X(0,.48,m),C),P,w)),A=i.ground(d.x,d.z,!0),E=Di(ih*(1-(1-m)**(1.48+n.run*.43))),I=Di(ih*Pe((m-.354)/.646)),L=E*E*S+v*v*((b?.098:.21*As(x.y-y.y))+.066*n.run)+.168*n.run*I*I;if(d.lift=L,d.y=Es(Js(R+L,n.y+.38),A+(b?.013:0)*v),b){let F=Di(d.yaw),U=Ks(d.yaw),z=Fn(y.pitch,x.pitch,M),O=q=>i.ground(d.x+F*q*Ks(z),d.z-U*q*Ks(z),!0)-q*Di(z);d.y=Es(d.y,O(.177),O(-.065))}y.turn+=sh(y.yaw+y.turn,x.yaw),d.roll=Fn(y.roll,x.roll,M),d.yaw=y.yaw+y.turn*M,d.pitch=Fn(y.pitch,x.pitch,M)}function p(d,m){let x=d.yaw+sh(d.yaw,d.goal.yaw);Object.assign(d,d.goal),d.yaw=x,d.free=!1,d.lift=0,m&&(n.steps++,n.stepSide=d.sign,n.stone=d.stone)}function g(d,m,x){if(!t.some(S=>S.free)){let S=null,y=.048;for(let M of t){let b=c(d,m,M),v=Mo(M.x-b.x,M.z-b.z);(v>y||As(sh(M.yaw,b.yaw))>.18)&&(S=M,y=v)}S&&(u(S),S.age=0,S.span=Pe(.145+y*.16,.158,.254))}for(let S of t){if(S.rollOff*=Math.exp(-x*22),!S.free)continue;S.age+=x;let y=Pe(S.age/S.span);l(S,y,c(d,m,S),S.source.y>d.y+.05?.012:.048),y>=1&&p(S,h<.44)}}function _(d,m,x,S=0){if(o||f(d,m),x<=0)return;let y=d.x-s,M=d.z-r,b=Mo(y,M)/x;n.x=s=d.x,n.y=d.y,n.z=r=d.z,n.yaw=m;let v=(ne,H,ie)=>Fn(ne,H,1-Math.exp(-x*ie));n.turn=v(n.turn,Pe(S,-1,1),9),n.pace=v(n.pace,b,b>n.pace?16:22);let w=.28*X(1.77,3.24,n.pace)+.72*X(3.24,7.42,n.pace);n.run=w;let T=b>.22||n.pace>.26||As(S)>.315;if(n.walk=v(n.walk,X(.075,1.35,n.pace),T?14:10),!T){if(h+=x,!a){for(let ne of t)ne.free&&(u(ne),ne.age=0,ne.span=.17);a=!0}(h<1.12||b>.005||t.some(ne=>ne.free))&&g(d,m,x);return}if(a||h>0){let ne=Di(m),H=Ks(m),ie=(t[0].x-t[1].x)*ne-(t[0].z-t[1].z)*H,he=t[0].free?0:t[1].free||ie>0?1:0;n.beat=he===0?1.475:.475;let le=t[he],oe=t[1-he];le.free&&(u(le),le.leaving=1.475,le.goal=null),oe.free&&(oe.goal=i.contact(oe.x,oe.z,oe.yaw),p(oe,!1))}h=0,a=!1;let C=Di(m)*.47,P=Ks(m)*.47,R=Pe((i.ground(d.x+C,d.z-P)-i.ground(d.x-C,d.z+P))/.53,-1,1),A=As(R),E=Es(b,n.pace),I=i.stairs(d.x,d.z)||E>3.7&&i.stairs(d.x+y*.225/x,d.z+M*.225/x);n.descent=v(n.descent,I?X(.06,.61,-R):0,16);let L=X(1.7,3.24,E),F=X(3.24,7.72,E),U=As(n.turn),z=1.463+.431*Js(1.71,E)+.924*L+1.146*F+.51*A+.93*U,O=I?Pe(E*(2-X(1.74,2.53,E)),1.97,4.42):z*(e?1.027:1),q=Js(1.1,(.8-.218*A+.022*F)*O/Es(.1,E)),$=.458+(.177+(I?.081*L:0))*R;n.beat=(n.beat+x*O)%2;for(let ne=0;ne<2;ne++){let H=t[ne],ie=(n.beat+ne)%2,he=(d.x-H.x)*Di(m)-(d.z-H.z)*Ks(m),le=Mo(d.x-H.x,d.z-H.z)>.5,oe=(he>.451-.116*Es(0,R)||le)&&ie>.09;if(!(oe||ie>=q||H.free&&ie>.26)){H.free&&p(H,!0);let we=sh(H.yaw,m+.071*H.sign),ke=Es(0,As(we)-.39);if(ke>0&&(H.yaw+=Math.sign(we)*Js(x*8.85,ke*(1-Math.exp(-x*21))),!H.stone)){let qe=i.contact(H.x,H.z,H.yaw);H.pitch=qe.pitch,H.roll=qe.roll}let G=1-X(0,Js(.204,q*.41),ie),je=X(q-Js(.246,q*.52),q,ie);H.rollOff=n.walk*(.146*G-(.301+.215*w)*je);continue}H.free||(u(H),H.leaving=oe?ie-x*O:Es(q,ie-x*O),H.goal=null);let Q=Pe((ie-H.leaving)/(2-H.leaving)),j=(2-ie)/O*(1-.43*U),me=Js(.62,j+$*q/O*(1-.43*U)),pe={x:d.x+y/x*me,z:d.z+M/x*me},ge=m+n.turn*Js(.24,me*1.12),ve=c(pe,ge,H,0,.088-.025*w),te=we=>As(we.y-d.y)>.397+.72*Es(0,Mo(we.x-d.x,we.z-d.z)-.42)||we.y<.07;if(te(ve)&&(ve=c(d,m,H,.11,.086),te(ve)&&(ve=i.contact(d.x,d.z,m))),H.goal){let we=H.goal,ke=Mo(ve.x-we.x,ve.z-we.z);if(Q>(we.stone&&I?.6:.898)&&!te(we))ve=we;else if(ke>x*(4.77+3.78*w)&&Q>.39&&!(ve.stone&&we.stone)){let G=x*(4.77+3.78*w-(2.87+1.77*w)*X(.49,.87,Q))/ke;ve=i.contact(Fn(we.x,ve.x,G),Fn(we.z,ve.z,G),ve.yaw),te(ve)&&(ve=te(we)?i.contact(d.x,d.z,m):we)}}let Ne=d.x+y/x*j,Ae=d.z+M/x*j,V=Mo(ve.x-Ne,ve.z-Ae),Y=.42-.16*Es(0,-R)+.23*(1-Q);if(V>Y&&(!ve.stone||V>.506)){let we=Y/V,ke=i.contact(Fn(Ne,ve.x,we),Fn(Ae,ve.z,we),ve.yaw);te(ke)||(ve=ke)}l(H,Q,ve,.065+.216*w);let re=n.walk*Fn(-(.301+.215*w),.146,X(.25,.837,Q))-(.138+.228*w)*Di(ih*X(.012,.562,Q));H.rollOff=Fn(H.source.push,re,X(0,.193,Q))}}return Object.assign(n,{reset:f,tick:_})}var{sin:Rs,cos:Ua,hypot:Qs,abs:er,min:Cs,max:_i,PI:Ar}=Math,rh=(i,e)=>1-Math.exp(-i*e),i0=(i,e)=>Math.atan2(Rs(e-i),Ua(e-i)),Tr=()=>new B,wo={slow:1.62,walk:3.24,run:7.72},X3={slow:1.334,walk:2.668,run:4.04},oh=[[-50,2420,-.535],[-350,1020,2.581],[348,450,.095],[106,-1449,.334],[-3466,-2408,2.2],null,[...ws(-12,0),Ar*.5+Xn],[2420,1840,-.535]];function s0(i,e,t){let n=n0(i),s=of(n),r=of(n,!0),{p:o,v:a}=e,h=Tr(),c=Tr(),f=Tr(),u=Tr(),l=Tr(),p=Tr(),g=Tr(),_=!1,d=0,m=0,x=0,S=!1,y=0,M=0,b=0,v=0,w=0,T=0,C=0,P=0,R=0,A=0,E=!1,I=0,L="air";e.gait=s,e.escort.gait=r;let F=te=>e.message?.(te);function U(te){s.phase=r.phase=L=te,te!=="walk"&&(s.slow=s.hurry=!1),M=0,v=0}function z(){U("air"),E=!1,P=T=0,w=0,s.weight=r.weight=s.impact=r.impact=s.bow=r.bow=0,s.walk=r.walk=s.run=r.run=0}function O(){e.auto=!1,e.skim=0,e.pressing=!1,e.burst=10,e.takeoff=e.pulse=0,e.roll=e.spin=0}function q(){s.reset(o,e.heading),s.weight=1,a.setScalar(0),e.speed=e.glide=e.boost=0,U("walk")}function $(te,Ne,Ae,V=580){let Y=n.find(te,Ne,Ae,V);return Y?(O(),e.heading=e.look=Ae,e.pitch=-.159,e.orbitX=e.orbitY=0,e.recenter=!1,o.set(Y.x,Y.y,Y.z),E=!1,q(),s.impact=0,s.bow=0,!0):!1}function ne(){U("touch"),h.copy(o),a.setScalar(0),e.speed=e.glide=0,s.reset(c,e.heading)}function H(te){O(),h.copy(o),f.copy(a),c.set(te.x,te.y,te.z);let Ne=Qs(c.x-o.x,c.z-o.z),Ae=c.y+1.68-o.y;if(Ne<.011&&Ae>-.702&&e.speed<3){ne();return}U("land"),y=.41+Cs(1.1,Math.sqrt(er(Ae)*.008))+_i(er(Ae)/115,Ne/44,Cs(.61,Ne*.061)),b=0;let V=Pe(Math.ceil(Ne/3),3,120);for(let Y=1;Y<V;Y++){let re=Y/V,we=o.x+(c.x-o.x)*re,ke=o.z+(c.z-o.z)*re,G=n.ground(we,ke);b=_i(b,(G+1.12-o.y-Ae*re)/Rs(Ar*re))}b=Pe(b,0,46+.42*Ne)}function ie(te=!1){if(e.film!==null||e.photo||L!=="air")return!1;if(Mn(o.x,o.z)&&er(Dn(o.x,o.z))<5.5&&o.y<Ea($t(o.x,o.z)))return te||F("\u6865\u4E0B\u6C34\u6DF1\u3000\u98DE\u51FA\u6865\u6D1E\u540E\u53EF\u843D\u5730"),!1;let Ne=te?0:.126,Ae=n.find(o.x+a.x*Ne,o.z+a.z*Ne,e.look,te?1.35:640);return Ae?((Qs(Ae.x-o.x,Ae.z-o.z)>7||o.y-Ae.y>23)&&F("\u6B63\u5728\u5BFB\u627E\u843D\u811A\u5904\u3000\u518D\u6B21\u6309 Z \u53EF\u53D6\u6D88"),C=0,H(Ae),!0):(te||F("\u9644\u8FD1\u6CA1\u6709\u843D\u811A\u5904\u3000\u53EF\u5728\u5C71\u6CB3\u56FE\u9009\u62E9\u6B65\u884C\u8D77\u70B9"),!1)}function he(){if(L==="rise"||L==="air")return;if(L==="land"){U("air"),a.multiplyScalar(.17),e.speed=a.length(),e.skim=0,w=.53;return}if(h.copy(o),I=s.weight,_=Mn(o.x,o.z)&&er($t(o.x,o.z)-dn)<6.51&&er(Dn(o.x,o.z))<5.2,c.copy(o),_){let Ne=$t(o.x,o.z)-dn,Ae=Rs(e.heading-Xn),V=er(Ae)>.45?Ae:Ne,[Y,re]=ws(dn+(V>0?8.2:-8.2),Pe(Dn(o.x,o.z),-1.34,1.34));c.set(Y,o.y,re)}else L==="walk"&&n.valid(o.x+.157*a.x,o.z+.157*a.z,.31)&&(c.x+=.157*a.x,c.z+=.157*a.z);let te=_i(2.17,t(c.x,c.z,o.y+2)-o.y+.91);y=_?1.59:.71+.042*Cs(18,te),c.y=o.y+te,O(),U("rise")}function le(){return L==="air"?ie():(he(),!0)}function oe(){return L!=="walk"||e.photo||e.film!==null?!1:(s.slow=!s.slow,!0)}function _e(te,Ne){if(w=_i(0,w-te),!Ne||w>0||e.speed>3||o.y>t(o.x,o.z)+.31){v=0;return}n.ground(o.x,o.z)<.28||(v+=te,v>=.18&&(v=0,ie(!0)||(w=1.5)))}function Q(te,Ne,Ae,V){let Y=Cs(1,Qs(Ne,Ae)),re=Y>.018?i0(e.heading,e.look+Math.atan2(Ne,Ae)):0,we=Pe(re*rh(14,te),-te*8.65,te*8.65);e.heading+=we;let ke=Rs(e.heading),G=Ua(e.heading),je=(n.ground(o.x+ke*.4,o.z-G*.4)-n.ground(o.x-ke*.4,o.z+G*.4))/.8,qe=n.stairs(o.x,o.z)||V&&n.stairs(o.x+ke*1.05,o.z-G*1.05),Se=er(je),xe=V?"run":s.slow?"slow":"walk",at=wo[xe]*(1-.36*X(.105,.683,Se)),Oe=qe?X3[xe]:at;s.hurry=V&&Y>.12;let He=Cs(at,Oe)*Y*(.16+.84*X(-.35,.93,Ua(re))),k=rh(Y?He>e.speed?10.8:14.8:16.5,te);a.x+=(He*ke-a.x)*k,a.z+=(-He*G-a.z)*k,!Y&&Qs(a.x,a.z)<.046&&(a.x=0,a.z=0),u.copy(o),n.stride(o,a.x*te,a.z*te);let D=Qs(o.x-u.x,o.z-u.z);e.speed=te>0?D/te:0,a.subVectors(o,u).multiplyScalar(1/Math.max(1e-5,te)),T=Y>.2&&e.speed<.075?T+te:0,T>.48&&P<=0&&(e.auto=!1,P=5,F("\u524D\u65B9\u96BE\u4EE5\u901A\u884C\u3000\u6309\u7A7A\u683C\u8D77\u98DE")),s.tick(o,e.heading,te,we/(te*6.1))}function j(te,Ne,Ae,V,Y){if(!(te<=0)&&(Y&&L!=="rise"&&he(),L!=="air")){if(M+=te,P=_i(0,P-te),e.boost*=Math.exp(-te*7.8),e.roll*=Math.exp(-te*12),e.glide*=Math.exp(-te*7.1),s.impact=_i(0,s.impact-te),L==="walk"){if(!n.valid(o.x,o.z,.21,.9)&&M<.31){let re=n.find(o.x,o.z,e.heading,9);re&&e.speed<.06&&(o.set(re.x,re.y,re.z),s.reset(o,e.heading))}Q(te,Ne,Ae,V),s.bow=.093*Math.sin(Ar*X(.39,.63,s.impact))+.014*X(0,.48,s.impact);return}if(u.copy(o),L==="land"){let re=Pe(M/y),we=X(0,1,re);o.lerpVectors(h,c,we),o.y+=we*1.68+b*Rs(Ar*we);let ke=M*Math.exp(-M*9.4)*(1-we);if(o.addScaledVector(f,ke),o.y=_i(o.y,n.ground(o.x,o.z)+1.03),re===1){if(!n.room(o.x,o.z,.315)&&C++<3){let G=n.find(o.x,o.z,e.look,41,.38);if(G){H(G);return}}if(!n.valid(o.x,o.z,.23,.79)){U("air"),F("\u8FD9\u91CC\u96BE\u4EE5\u843D\u811A\u3000\u8BF7\u6362\u4E2A\u4F4D\u7F6E");return}ne();return}}else if(L==="touch"){let re=Pe(M/.778);if(s.weight=X(.025,.86,re),o.lerpVectors(h,c,X(0,1,re*re*.53+re*.47)),s.bow=.033*Rs(Ar*X(.42,1,re))+.023*X(.78,1,re),re===1){q(),s.impact=.63,s.bow=.023,s.steps++,s.stone=s.feet.some(we=>we.stone);return}}else if(L==="rise"){let re=Pe(M/y),we=X(.081,_?.39:.787,re);if(s.weight=I*(1-we),s.bow=.106*Rs(Ar*X(0,_?.276:.438,re)),o.lerpVectors(h,c,_?X(.149,.815,re):1-(1-re)**4),_){let ke=n.ground(o.x,o.z)+1.21*X(.085,.433,re);o.y=ke+(c.y-ke)*X(.704,1,re)}else o.y=h.y+(c.y-h.y)*X(.135,1,re),I>.998&&re<.257&&s.tick(o,e.heading,te);if(re===1){U("air"),s.weight=s.bow=0,w=.54,a.setScalar(0),e.speed=0,e.skim=0;return}}a.subVectors(o,u).multiplyScalar(1/te),e.speed=a.length()}}function me(te,Ne,Ae,V){function Y(we,ke){let G=te.x+V*we+Ae*ke,je=te.z+Ae*we-V*ke;if(!n.valid(G,je,.281))return!1;let qe=n.ground(G,je);return er(qe-te.y)>.96?!1:(l.set(G,qe,je),!0)}if(Y(1.31,.76)||Y(.91,.96)||Y(.21,1.24)||Y(.12,-1.21)||Y(-.91,.58))return;let re=n.find(te.x,te.z,Ne,3,.28);re?l.set(re.x,re.y,re.z):l.copy(p)}function pe(te){let Ne=Pe((d+=te)/m),Ae=X(.012,.285,Ne)*(1-X(.689,1,Ne));r.weight=1-Ae,p.lerpVectors(g,l,X(.096,.986,Ne));let V=n.ground(p.x,p.z);p.y=_i(p.y,V)+Rs(Ar*Ne)**2*Cs(2.7,1.06+m),Ne>.52&&!S&&(r.reset(l,R),S=!0),Ne===1&&(m=x=A=0,p.copy(l),r.reset(p,R))}function ge(te,Ne){let Ae=l.x-p.x,V=l.z-p.z,Y=Qs(Ae,V),re=i0(R,Y>.2?Math.atan2(Ae,-V):Ne);if(R+=Pe(re*rh(9,te),-te*6.74,te*6.74),!m&&(Y>5.36||x>.64&&Y>1.45)&&(g.copy(p),m=Pe(.65+Y*.106,.77,1.56),d=0,S=!1),m){pe(te);return}let we=3.48+2.96*X(wo.slow,wo.run,e.speed),ke=Cs(Y*we,wo.run*1.18)*X(.07,.39,Y)*(.19+.81*X(-.62,.92,Ua(re)));A+=(ke-A)*rh(12,te);let G=Cs(.95,A*te/_i(1e-4,Y)),je=p.x-o.x,qe=p.z-o.z,Se=Qs(je,qe),xe=Pe((.828-Se)*11,0,4.12)*te/_i(.01,Se),at=p.x,Oe=p.z;n.stride(p,Ae*G+je*xe,V*G+qe*xe);let He=Qs(p.x-at,p.z-Oe);x=Y>1.41&&He<te*.36?x+te:_i(0,x-te*3),r.tick(p,R,te,re*.58)}function ve(te,Ne,Ae){r.weight=Ae?s.weight:0;let V=L==="rise"&&_&&E;if(!Ae||!s.weight&&!V)return E=!1,e.heading;let Y=e.heading;return(L!=="rise"||!E)&&me(L==="touch"?c:o,Y,Rs(Y),Ua(Y)),E||(p.copy(l),R=Y,A=x=m=0,r.reset(p,R),E=!0),Ne>0&&L==="walk"?ge(Ne,Y):m&&(r.weight=1-X(.012,.285,d/m)*(1-X(.689,1,d/m))),L==="rise"&&(r.weight=Cs(r.weight,s.weight)),V?(u.copy(o).add(p).sub(h),u.y=_i(u.y,n.ground(u.x,u.z)+.73*(1-s.weight)),te.lerp(u,1-X(.713,1,M/y))):te.lerp(p,s.weight),r.impact=s.impact,r.bow=s.bow,R}return{reset:z,toggle:le,toggleSlow:oe,place:$,step:j,partner:ve,followDown:_e,surface:n}}var hi=[["\u5F52\u4E91\u5DDD",125,2600,170,-.343,-.092,"\u4E24\u6C34\u5206\u6D41\uFF0C\u6CB3\u8C37\u5411\u5317\u5EF6\u4F38"],["\u7167\u82B1\u539F",-350,1020,-1.85,2.581,-.126,"\u63A0\u8FC7\u7E41\u82B1\uFF0C\u6CBF\u5761\u98DE\u5411\u6EAA\u6E7E"],["\u660E\u955C\u6E56",138,390,2.4,-.38,-.038,"\u8D34\u6C34\u800C\u884C\uFF0C\u671B\u89C1\u96EA\u5C71\u5012\u5F71"],["\u70DF\u841D\u6DA7",113,-1457,138,.258,-.236,"\u4E09\u6298\u98DE\u7011\uFF0C\u677E\u5F71\u5165\u9752\u6F6D"],["\u4E07\u4EDE\u96EA",-3050,-3e3,1530,-.09,-.15,"\u6CBF\u7740\u96EA\u810A\u98DE\u5411\u5317\u65B9"],["\u5929\u5916\u5929",1500,-2550,1825,-.575,-.107,"\u4E91\u6D77\u4E4B\u4E0A\uFF0C\u7FA4\u5CF0\u5982\u5C9B"],["\u6843\u6EAA\u6E21",...ws(0,73),2.3,Xn,-.151,"\u6CBF\u6EAA\u5411\u524D\uFF0C\u7A7F\u8FC7\u77F3\u62F1\u4E0E\u6843\u82B1"],["\u9752\u5C9A\u6CFD",2260,1900,74,.25,-.12,"\u7FA4\u5C71\u73AF\u6E56\uFF0C\u4E00\u6C34\u78A7\u4E8E\u5929"]],Sn=(...i)=>new B(...i),tr=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),ah=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function af(i,e,t,n){let s=t*n,r=Math.exp(-s),o=i[0]-e,a=i[1]-e,h=i[2]-e;return i[0]=e+o*r,i[1]=e+(a+s*o)*r,i[2]=e+(h+s*a+.5*s*s*o)*r,X(.018,.98,i[2])}var Y3=[[95,133,2650],[-124,168,2260],[-188,221,1920],[-18,212,1540],[61,116,1030],[182,21,610],[161,21.5,235],[-102,116,-60],[-214,148,-376],[-166,185,-642],[-67,249,-926],[-72,315,-1210],[91,352,-1552],[327,467,-1830],[470,617,-2080],[700,849,-2360]],r0=new ps(Y3.map(i=>Sn(...i)),!1,"catmullrom",.46),lf=i=>r0.getPoint(Pe(i/60));function o0(i,e,t,n){let s=Sn(),r=Sn(),o=Sn(),a=Sn(),h=Sn(),c=Sn(),f=Sn(),u=Km(e,t,n,f,o,a,h),l={p:s,v:r,heading:0,pitch:0,look:0,roll:0,boost:0,flight:0,dive:0,hover:0,light:!1,auto:!1,paired:!1,distanceZoom:1.32,runView:0,rear:0,speed:0,clock:0,hour:lo,timeFlow:!0,timeRate:1,film:null,burst:10,pulse:0,zoom:1.32,takeoff:0,fp:!1,photo:null,shake:!0,gold:!1,spirit:nf.capacity,resting:!1,rest:0,pressing:!1,launches:0,impulse:0,launchPoint:Sn(),skim:0,mark:-1,found:new Set,spin:0,glide:0,orbitX:0,orbitY:0,watch:!1,recenter:!1},p=Sn(),g=[0,0,0],_=[0,0,0],d=[0,0,0],m=Sn(),x=Sn(),S=1,y=0,M=l.escort={p:t.root.position,v:Sn(),launchPoint:Sn(),active:!1,transit:0,launches:0,burst:10};l.cloud=i.cloudMotion?.state;let b=Sn(),v=!1,w=0,T=0,C=0,P=10,R=(Q,j,me=s.y)=>{let pe=i.height?i.height(Q,j):i.ground(Q,j),ge=Math.max(0,pe),ve=(i.slope&&pe>-.47?X(.14,.91,i.slope(Q,j)):0)*(.66+11.04*X(-.47,27,pe));return hm(Q,j,me,ge+1.05+Math.max(ve,i.forest(Q,j)*13.2))},A=s0(i,l,R),E=()=>A.toggle();function I(Q,j){let me=j?[j[1],j[2],l.look]:oh[Q];if(!me)return!1;let[pe,ge,ve]=me,te=A.surface.find(pe,ge,ve,j?88:645);return te?(U(-2,["",te.x,te.z,te.y,ve,-.159]),A.place(te.x,te.z,ve)):!1}function L(){g.fill(0),d.fill(0),l.rear=0,l.dive=0,l.hover=l.flight,v=!1,w=0,T=C=0}let F=()=>2.7+15.3*X(510,910,s.y)*X(50,275,s.y-i.ground(s.x,s.z));function U(Q,j=null){A.reset();let[,me,pe,ge,ve,te]=j||hi[Q];l.heading=l.look=ve,l.pitch=te,l.auto=!1,l.film=l.photo=null,l.speed=l.boost=l.roll=l.spin=l.glide=l.takeoff=l.dive=l.pulse=l.runView=0,l.flight=l.hover=+l.light,_.fill(l.flight),L(),M.active=!1,P=l.burst=10,l.fp=!1,l.skim=0,l.transit=(l.transit||0)+1,l.impulse=0,l.resting=!1,l.pressing=!1,l.orbitX=l.orbitY=0,l.watch=l.recenter=!1,S=1,y=0,m.setScalar(0),s.set(me,ge<0?i.ground(me,pe)-ge:ge,pe),s.y=Math.max(s.y,R(me,pe)),s.y=$c(s),l.distanceZoom=l.zoom=Math.min(l.zoom,F()),r.set(0,0,0)}function z(){U(0),l.light=!0,l.flight=l.dive=1,l.hover=0,l.film=0,l.burst=10,_.fill(1),g.fill(1)}function O(Q){if(Q==="rise"){let j=Ei(l.hour);j.y<0&&j.negate();let me=Math.atan2(j.x,-j.z)-.086;U(-2,["\u4E91\u4E0B\u8D77\u70B9",2e3,-2425,618,me,Math.asin(j.y)-.179])}else U(-2,["\u63A0\u4E91\u8D77\u70B9",2450,-3250,1208,-.7854,-.158])}function q(){l.film=null,l.auto=!1,l.takeoff=0,l.look=l.heading,l.pitch=-.155,r.copy(h).multiplyScalar(26)}function $(Q,j){T=0,l.orbitX=ah(0,l.orbitX+Q),l.orbitY=Pe(l.orbitY+j,-1.41-l.pitch,1.26-l.pitch)}function ne(Q,j){l.photo?(l.photo.yaw+=Q,l.photo.pitch=Pe(l.photo.pitch+j,-1.48,1.48)):((Q||j)&&!l.watch&&!l.recenter&&(l.speed<1.2||l.gait.phase==="walk")&&(l.orbitX||l.orbitY)&&(x.copy(m),S=0,y=0,l.look+=l.orbitX,l.pitch=Pe(l.pitch+l.orbitY,-1.43,1.26),l.orbitX=l.orbitY=0),(Q||j)&&(l.recenter=!0),l.look+=Q,l.pitch=Pe(l.pitch+j,-1.43,1.26))}function H(Q){let j=l.film=Math.min(60,l.film+Q),me=r0.getTangent(j/60);s.copy(lf(j)),s.y=Math.max(s.y,R(s.x,s.z)),r.copy(me).multiplyScalar(lf(j+.05).distanceTo(lf(j-.05))*10),l.heading=l.look=Math.atan2(me.x,-me.z),l.glide=Math.asin(me.y),l.roll=.53*Math.sin(j*.74)*Math.cos(j*.24),l.speed=r.length(),l.boost=.045+.91*X(24.18,24.91,j)*(1-X(26.7,27.7,j))+.95*X(30.1,31,j)*(1-X(34,36.06,j));for(let pe of $m)j>=pe&&j-Q<pe+1e-7&&(l.burst=j-pe);l.pulse=Math.max(0,1-l.burst/.425)**1.85}function ie(Q,j,me,pe){let ge=ce=>+j.has(ce),ve=ge("ArrowRight")-ge("ArrowLeft");ne(ve*Q*1.68,(ge("ArrowUp")-ge("ArrowDown"))*Q*1.14);let te=ge("Space")-Math.max(ge("KeyC"),ge("ControlLeft"),ge("ControlRight")),Ne=!!(ge("ShiftLeft")||ge("ShiftRight")||ge("Boost")),Ae=l.gait.phase==="air",V=Qm(l,Ne&&Ae,Q),Y=Pe(ge("KeyD")-ge("KeyA")+me.x,-1,1),re=Pe(ge("KeyW")-ge("KeyS")+me.y,-1,1);if(!re&&(l.auto||Ae&&Ne&&!te&&!Y)&&(re=1),v=re>.01||Math.abs(Y)>.035,!l.watch&&(l.speed>1.2||re||Y||te||l.recenter||l.fp)){l.recenter=!0,T+=Q;let be=Math.min(1-Math.exp(-Q*8.7),Q*pe/Math.max(1e-4,Math.hypot(l.orbitX,l.orbitY)))*X(0,.037,T);l.orbitX*=1-be,l.orbitY*=1-be,Math.abs(l.orbitX)+Math.abs(l.orbitY)<7e-4&&(l.orbitX=l.orbitY=0,l.recenter=!1)}else T=0;if(!Ae){v=!1,A.step(Q,Y,re,Ne,te>0);return}let we=V?sf(l.burst)*l.impulse:0;l.boost=tr(Math.max(l.boost,we*.93),+V,V?13:6.3,Q),l.pulse=Math.max(0,1-l.burst/.411)**1.82;let ke=ah(l.heading,l.look),G=ke*(1-Math.exp(-Q*10));if(S===0&&!l.fp&&!re&&!Y&&!te&&l.speed<1.2){y+=Q;let ce=5.78*Q;l.heading+=ce*Math.tanh(G/Math.max(ce,1e-8))*X(0,.146,y)}else l.heading+=G;let je=Pe(-ke*2.36-Y*.56,-1,1)*X(1.2,13,l.speed);l.roll=tr(l.roll,je,7.9,Q);let qe=l.heading,Se=s.y-i.ground(s.x,s.z),xe=Math.abs(l.pitch+.158);te||re<=.01||xe>.187||Se>26?l.skim=0:!l.skim&&xe<.149&&Se<3.85&&(l.skim=Pe(Se,1.59,3.81));let at=(l.skim?1:1-X(3.68,6.25,Se))*(1-X(.126,.187,xe)),Oe=Pe(l.pitch+.158,-1.31,1.26)*(1-at),He=te||Math.sin(Oe)*re,k=re*Math.cos(Oe);o.set(Math.sin(qe)*k+Math.cos(qe)*Y,He,-Math.cos(qe)*k+Math.sin(qe)*Y),o.lengthSq()>1&&o.normalize(),V&&(P=l.burst);let D=e0(l.flight,l.boost,P,V?l.impulse:0);o.multiplyScalar(D*(.53+.47*Math.max(l.boost,X(1,18,Se),Math.abs(te)))),r.lerp(o,1-Math.exp(-Q*(V?13.8+51*we:6.3))),p.copy(s),s.addScaledVector(r,Q);let J=R(s.x,s.z),ye=D>209?19:11;for(let ce=1;ce<=ye;ce++){let be=ce*.336/ye;J=Math.max(J,R(s.x+r.x*be,s.z+r.z*be)-be*(6+be*D*.59))}if(s.y<J&&(s.y=J,r.y=Math.max(r.y,0)),l.skim&&r.y<.31&&Q>0){let ce=i.ground(s.x,s.z)+l.skim,be=(7+.38*Math.hypot(r.x,r.z))*Q;s.y=Math.max(J,s.y+at*Pe(tr(s.y,ce,15.2,Q)-s.y,-be,be))}um(s,r,p),s.y=Math.min(3690,s.y),s.y===3690&&(r.y=Math.min(0,r.y)),l.speed=r.length(),l.glide=tr(l.glide,Pe(Math.atan2(r.y,Math.hypot(r.x,r.z)+7),-.8,.8),6,Q),A.followDown(Q,te<0&&!Ne&&!re&&!Y)}function he(){let Q=l.photo;if(Q){if(Q.close){l.photo=Q.wide;return}l.photo={wide:Q,close:!0,yaw:e.faceAngle()+Math.PI+.33,pitch:-.055,dist:1.56,fov:25.5,hide:!1}}}function le(Q,j,me,pe=0,ge=0){o.copy(s),o.y+=1+(l.photo?.footOffset||0);let ve=Sn(Math.sin(Q)*Math.cos(j),Math.sin(j),-Math.cos(Q)*Math.cos(j));l.photo||(m.copy(a).multiplyScalar(pe),m.y=ge,S<1&&m.lerp(x,1-X(0,1,S)),o.add(m)),f.copy(o).addScaledVector(ve,-me)}function oe(Q,j){let me=l.heading;h.set(Math.sin(me),0,-Math.cos(me)),a.set(Math.cos(me),0,Math.sin(me));let pe=l.gait.weight,ge=1-pe;l.runView=pe?tr(l.runView,l.gait.run,6.3,j):0;let ve=Pe(l.speed/96)**.65*ge;w=l.film!==null?ve:tr(w,ve,ve>w?13:4.3,j),e.root.position.copy(s);let te=l.hover;e.root.position.y+=ge*(.048*Math.sin(Q*2.7)*(1-te)+te*(.105+.087*Math.sin(Q*1.93)));let Ne=X(.14,1,te);e.root.rotation.set(l.glide*(.45+.55*l.dive)*(1-.77*te)*ge,-me+((1-w)*.245*(1-l.flight)+Ne*(.5+.037*Math.sin(Q*1.1)))*ge,(l.roll*.52-.047*Ne)*ge,"YXZ"),e.root.visible=!l.fp&&!l.photo?.hide,e.update(Q,j,l.flight,w,l.roll,l.dive,l.gait);let Ae=l.paired||l.film!==null;if(t.root.visible=Ae&&!l.photo?.hide,Ae||A.partner(null,j,!1),Ae){let Se=t.root.position;if(b.copy(Se),l.film!==null)Jm(l,Se,a,h);else{let at=4+.82*Math.sin(Q*.78)+.74*w,Oe=(4.1+.54*Math.sin(Q*.46)+1.48*w)*(.74+.26*X(.49,1.2,n.aspect));if(Se.copy(s).addScaledVector(a,Oe).addScaledVector(h,at),Se.y+=.45+.64*Math.sin(Q*1.17)+at*Math.sin(l.glide),M.active&&j<=0)Se.y=b.y;else if(M.active&&l.speed>2){for(let He=1;He<=9;He++){let k=He*.029;Se.y=Math.max(Se.y,R(Se.x+r.x*k,Se.z+r.z*k,Se.y)-k*(5+k*l.speed*.76))}Se.y=Math.max(Se.y,b.y-(4+.18*l.speed)*j)}}Se.y=Math.max(R(Se.x,Se.z,Se.y),Se.y),Se.y=$c(Se);let xe=A.partner(Se,j,!0);M.active?j>0&&(M.v.subVectors(Se,b).multiplyScalar(1/j).clampLength(0,360),M.launches!==l.launches&&(M.launches=l.launches,M.launchPoint.copy(b))):(M.transit++,M.launches=l.launches,M.launchPoint.copy(Se),M.v.copy(r)),M.burst=l.burst,t.root.rotation.copy(e.root.rotation),t.root.rotation.y-=pe*ah(me,xe),t.update(Q+.4,j,l.flight,w,l.roll*.86,l.dive,M.gait)}M.active=Ae;let V=l.cloud?l.cloud.near*X(67,161,Math.hypot(r.x,r.z))*(1-X(.33,.81,Math.abs(l.glide))):0;C=tr(C,V,V>.22?3.61:2.31,j);let Y=l.shake?Math.sin(Math.PI*X(.08,.47,l.burst)):0,re=53+4*ve+11*l.boost+8*l.pulse+7*Y,we=l.roll*.084,ke=null;if(l.impact=1,l.aperture=0,l.shot=-1,l.photo)le(l.photo.yaw,l.photo.pitch,l.photo.dist),l.photo.close&&(f.sub(o),e.portraitCenter(o),f.add(o),l.focusDistance=l.photo.dist,l.aperture=.91),re=l.photo.fov,we=0;else if(l.film!==null)[re,we,ke]=u(l);else if(l.fp){f.copy(s),f.y+=1.14+.505*pe;let Se=l.pitch+.125,xe=me+ah(me,l.look)*pe;o.copy(f).add(Sn(Math.sin(xe)*Math.cos(Se),Math.sin(Se),-Math.cos(xe)*Math.cos(Se))),re+=12}else{S<1&&(S>0||l.speed>1.2||l.watch||l.rear>0)&&(S=Math.min(1,S+j/.48)),l.zoom>2.7&&(l.zoom=Math.min(l.zoom,F())),l.distanceZoom=Math.exp(tr(Math.log(l.distanceZoom),Math.log(l.zoom),14,j));let Se=6.34-.88*l.dive-.39*te+.47*ve+1.02*l.boost+.64*Y+3.66*C,xe=l.distanceZoom*(Se*ge+(3.57+.33*l.runView)*pe);re+=pe*(1.5+2.6*l.runView);let at=(1-X(.027,1,Math.abs(l.orbitX)+Math.abs(l.orbitY)*.78))*(1-l.rear),Oe=l.rear?X(2.7,18,F())*(1-X(.32,.754,Math.abs(l.glide))):0,He=l.look+l.orbitX+l.rear*(2.38+.283*Oe),k=Pe(l.pitch+l.orbitY-.088*l.dive*at,-1.49,1.39),D=k+(-.297-.481*Oe-k)*l.rear,J=xe+l.rear*Math.max(0,(14.7+134*Oe-xe)*ge+pe*1.05),ye=(.5+.05*ve+.018*te+.17*l.dive)*(.29+.71*at);le(He,D,J,(.075+.66*l.dive)*at*ge,ye*ge+.202*pe),l.rear>0&&(o.addScaledVector(h,-l.rear*(1.68+21*Oe)*ge),we*=1-.87*l.rear),l.viewYaw=He,l.viewAngle=D,l.viewDistance=J}let G=f.y,qe=pe>0&&Mn(s.x,s.z)&&!l.fp&&!l.photo?.close?A.surface.ground:i.ground;if(f.y=Math.max(f.y,Math.max(0,qe(f.x,f.z))+.67),!l.photo&&!l.fp&&l.film===null)for(let Se=.1;Se<1;Se+=.1)c.lerpVectors(o,f,Se),f.y+=Math.max(0,(Math.max(0,qe(c.x,c.z))+.47-c.y)/Se);if(pe>0&&!l.fp&&!l.photo?.close){let Se=X(.124,.49,l.photo?.pitch??l.viewAngle);o.y+=(f.y-G)*Se*pe}if(Mn(s.x,s.z)&&l.film===null&&!l.fp){for(let Se=.045;Se<=1;Se+=.035)if(c.lerpVectors(o,f,Se),fm(c.x,c.y,c.z,pe)){f.lerpVectors(o,f,Math.max(.03,Se-.046));break}}if(l.shake&&!l.photo&&l.impact>0){let Se=.026*l.pulse+.006*l.boost+.048*Y*Y;f.y+=Se*Math.sin(Q*87),f.x+=Se*Math.sin(Q*77),l.cloud&&l.film===null&&(re+=5.3*l.cloud.edge+2.7*l.cloud.light)}n.position.copy(f),n.lookAt(o),n.rotateZ(we),ke&&n.quaternion.multiply(ke),n.fov=re+(!ke&&n.aspect<1?12:0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function _e(Q,j,me){if(!l.photo){if(l.clock+=Q,l.timeFlow&&l.film===null&&Q>0&&(l.hour=qi(l.hour+Q*Ip*l.timeRate)),l.flight=af(_,+l.light,8.36,Q),l.rear=af(d,+(!l.fp&&l.film===null&&j.has("KeyX")),6.71,Q),l.film!==null)l.burst+=Q,H(Q);else{let Ne=j.has("ShiftLeft")||j.has("ShiftRight")||j.has("Boost")||l.speed>125,Ae=Math.max(1,Math.ceil(Q*(Ne?120:60)-1e-7));for(let V=0;V<Ae;V++)l.burst+=Q/Ae,ie(Q/Ae,j,me,Math.min(7.59,.181/Math.max(.001,Q)))}let pe=Math.hypot(r.x,r.z),ge=Math.sin(l.heading)*r.x-Math.cos(l.heading)*r.z,ve=l.film!==null?1:X(2,16,pe)*X(-.83,.07,ge/Math.max(.01,pe)),te=l.gait.phase!=="air"?0:v||l.film!==null?ve:ve*X(7,126,pe);l.dive=l.flight*af(g,te,te>g[0]?14.45:4.53,Q),l.hover=Pe(l.flight-l.dive)}i.cloudMotion?.advance(l),oe(l.clock,l.photo?0:Q)}return U(0),Object.assign(l,{step:_e,jump:U,begin:z,stop:q,aim:ne,swivel:$,safe:R,portrait:he,airway:O,restPose:L,zoomLimit:F,land:E,stroll:I,toggleSlow:A.toggleSlow})}var a0=new B(0,0,1),Z3=`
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
}`,$3=`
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
}`;function j3(i,e,t){if(t>1)return[0,0,0,0];let n=i-t*.113,s=Pe(n/.36),r=-1.26+t*.48+1.51*s+Math.max(0,n-.197)**2*145,o=.71+X(.02,.238,n)*(3.34-t*.81),a=.22+X(.012,.218,n)*1.92+X(.19,.405,n)*3.65,h=X(0,.029,n)*(1-X(.19,.415,n))*(t?.613:.946);return[r,o,a*(1-.13*t),h]}function J3(){let i=new Uint8Array(65536),e=9327181;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new Ft(i,256,256,_n);return t.wrapS=t.wrapT=Ot,t.magFilter=ft,t.generateMipmaps=!0,t.minFilter=Wt,t.needsUpdate=!0,t}function K3(i){let e=new ki(new Ct(1,1,39,2),new nt({uniforms:i,side:gt,transparent:!0,forceSinglePass:!0,blending:Vi,depthWrite:!1,vertexShader:`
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
    }`}),24);return e.frustumCulled=!1,e.renderOrder=-1,e}function Q3(){let i=new nt({uniforms:{phase:{value:0}},transparent:!0,depthWrite:!1,side:gt,blending:Vi,forceSinglePass:!0,vertexShader:`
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
     }`}),e=new tt(new Ct(2,2,29,29),i);return e.frustumCulled=!1,e.renderOrder=1,e}function cf(i){let e=new di,t=new B,n=new Ct(1,1,176,42),s={value:null},r={value:J3()},o={value:new B},a=Q3();e.add(a);let h=Array.from({length:2},(c,f)=>{let u=new nt({uniforms:{plume:{value:new Ke},flow:{value:0},layer:{value:f},sceneColor:s,turbulence:r,tint:o},vertexShader:Z3,fragmentShader:$3,transparent:!0,depthWrite:!1,side:gt,forceSinglePass:!0}),l=new tt(n,u);return l.frustumCulled=!1,l.renderOrder=-5+f,f!==1&&l.add(K3(u.uniforms)),e.add(l),l});return i.add(e),i.userData.condensation={group:e,texture:s},function(f,u,l,p){let g=p?.speed||0,_=(p?.boost||0)*X(76,151,g);if(e.visible=l>=0&&l<.529&&!p?.fp&&!p?.photo?.hide,!!e.visible){o.value.set(.055,.591,1.83),a.visible=l<.412,a.visible&&(a.material.uniforms.phase.value=l/.412,a.position.z=-.63+l*6.45+Math.max(0,l-.135)**2*128,a.scale.setScalar(.831+l*22.4)),g>1?t.copy(p.v).normalize().negate():t.copy(a0).applyQuaternion(u),e.quaternion.setFromUnitVectors(a0,t),e.position.copy(f),e.position.y+=.9;for(let d=0;d<h.length;d++){let m=h[d],x=m.material.uniforms,S=j3(l,_,d);m.visible=S[3]>.001,x.plume.value.set(...S),x.flow.value=p.clock+d*.716}}}}var is=()=>new B,ka={transparent:!0,depthTest:!0,depthWrite:!1,blending:Vi,side:gt,forceSinglePass:!0};function e_(i,e){let t=new Ct(1,1,90,8),n=new nt({...ka,uniforms:e,vertexShader:`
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
    }`}),s=new ki(t,n,5);return s.frustumCulled=!1,i.add(s),s}function t_(i,e){let t=new Ct(1,1,72,4),n=new nt({...ka,uniforms:e,vertexShader:`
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
   }`}),s=new ki(t,n,33);return s.visible=!1,s.frustumCulled=!1,i.add(s),s}function hf(i,e=!1){let n=e?12:14,s=121*n*2,r=new bt,o=new Jt(new Float32Array(3*s),3),a=[],h=[];for(let I=0;I<n;I++)for(let L=0;L<121;L++){let F=(I*121+L)*2;a.push(-1,L/120,I,1,L/120,I),L>0&&h.push(F-2,F-1,F,F,F-1,F+1)}r.setAttribute("position",o),r.setAttribute("strip",new it(a,3)),r.setIndex(h);let c={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new B(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},f=e_(i,c),u=t_(i,c),l=new tt(r,new nt({...ka,uniforms:c,...e?{defines:{CELADON:1},blending:Vs,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));l.frustumCulled=!1,i.add(l);let p=new tt(new Ct(1,1),new nt({...ka,uniforms:c,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));p.frustumCulled=!1,i.add(p);let g=new bt,_=e?23:64,d=new Jt(new Float32Array(_*3),3),m=new Jt(new Float32Array(_),1);g.setAttribute("position",d),g.setAttribute("size",m);let x=new Xo(g,new nt({...ka,uniforms:c,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));x.frustumCulled=!1,i.add(x);let S=[],y=is(),M=is(),b=is(),v=is(),w=is(),T=is(),C=is(),P=is(),R=is(),A=Array.from({length:_},(I,L)=>[L*.61803%1,Math.sin(L*124.25),Math.sin(L*85.2+.7),Math.sin(L*87.48)]),E=Array.from({length:121},is);return function(I,L,F,U,z,O,q,$=!0,ne=!1,H=null){let ie=H?.gait?.weight||0;ie>=.999&&($=!1);let he=1-ie,le=(H?.hover||0)*he,oe=(H?.dive??z)*he;if(c.form.value=z+(1-z)*X(0,.83,ie),u.visible=$&&c.form.value>.007&&c.form.value<.993,u.visible&&(u.position.copy(F.position),u.quaternion.copy(F.quaternion)),f.visible=$&&le>.015,l.visible=$&&(O>.008||oe>.06||z<.96),x.visible=$&&O>.32,p.visible=!1,f.visible&&(f.position.copy(F.position),c.still.value=le),c.clock.value=I,c.speed.value=.55*q+.45*O,!$){S.length=0;return}if(e||c.tint.value.set(...ne?[1.35,.58,.08]:[.018,.41,1.65]),!l.visible){S.length=0;return}let _e=F.quaternion;y.set(1,0,0).applyQuaternion(_e),M.set(0,1,0).applyQuaternion(_e),b.set(0,0,1).applyQuaternion(_e),v.copy(F.position).addScaledVector(b,.677-.371*oe).addScaledVector(M,-.037+1.054*oe);let Q=.22*(1-z)+.72*O+.19*q+.23*oe,j=U.position.distanceTo(F.position),me=H?.film,pe=X(17,63,j);for(me!=null&&(Q*=.52+.29*q,(H.shot===7||H.shot===8)&&(pe=Math.max(pe,X(30.8,31.49,me))),[1,3,4,6,9,10,11,12].includes(H.shot)&&(Q*=H.shot===4?.26:.43)),c.strength.value=Q*he,c.amp.value=e?.861:1,oe>.58&&pe>.02&&Q>.005&&(p.visible=!0,p.position.copy(F.position).addScaledVector(M,1).addScaledVector(b,-.4),p.scale.setScalar((1.4+Math.min(8,j*.097))*pe),p.quaternion.copy(U.quaternion)),S.length&&S[0].p.distanceToSquared(v)>850&&(S.length=0),!S.length||S[0].t<I-1e-5?S.unshift({t:I,p:v.clone()}):S[0].p.copy(v);S.length>2&&S[S.length-2].t<I-.725;)S.pop();let ge=0;for(let ve=0;ve<121;ve++){let te=ve/120,Ne=te*(.372+.628*te),Ae=I-Ne*(.207+.125*oe+.182*q);for(;ge+2<S.length&&S[ge+1].t>Ae;)ge++;let V=S[ge],Y=S[ge+1]||V;E[ve].lerpVectors(V.p,Y.p,Pe((V.t-Ae)/Math.max(V.t-Y.t,.001))).addScaledVector(b,te*(1.96+1.35*oe)),E[ve].addScaledVector(y,.088*te*Math.sin(I*4.41-9*te)),E[ve].y+=.124*te*Math.sin(I*4.7-11*te)}for(let ve=0;ve<121;ve++){let te=ve/120;R.subVectors(E[Math.min(120,ve+1)],E[Math.max(0,ve-1)]).normalize(),T.subVectors(U.position,E[ve]),P.crossVectors(R,T).normalize(),ve===0&&P.lengthSq()<.3&&P.copy(y),ve!==0&&P.dot(C)<0&&P.negate(),C.copy(P);let Ne=c.speed.value*X(0,.051,te),Ae=(.078+.174*oe+.072*O+.065*q)*(1+te*.96+pe*1.43)*(1+.109*Ne*Math.sin(52*te-10*I));for(let V=0;V<n;V++){let Y=(V*121+ve)*2,re=V*2.39996-I*(1.9+V*.088)+te*(6.88+V*.913)+Math.sin(te*12-I*4+V)*.34,we=.73*Math.sin(21*te-I*6+V*1.321)+.26*Math.sin(15*te-I*3.1+V*7),ke=V<2?0:Ae*(.64+.118*V)*(.24+.53*Math.sin(te*6.1+V)*Math.sin(te*6.1+V))*(.56+.74*X(.025,.4,te)+Ne*X(.02,.094,te)*(.71+.49*we)),G=V===0?Ae*2.29:V===1?Ae*(.508-.187*Ne):V<4?Ae*(.612-.19*Ne):(V>9?Ae*(.067+.114*Ne):.008+.0135*O+.014*Ne)*(1-te*.61),je=re+Ne*(1.54*we+.053*V+3.76*te);w.copy(E[ve]).addScaledVector(y,ke*Math.sin(je)).addScaledVector(M,ke*Math.cos(je)),o.setXYZ(Y,w.x-G*P.x,w.y-G*P.y,w.z-G*P.z),o.setXYZ(Y+1,w.x+G*P.x,w.y+G*P.y,w.z+G*P.z)}}if(x.visible)for(let ve=0;ve<_;ve++){let[te,Ne,Ae,V]=A[ve],Y=(te+I*(.7+O*.39+V*.21))%1,re=Y*120,we=re|0;w.lerpVectors(E[we],E[we+1],re-we);let ke=(.44+.58*O+.46*q)*(.15+Y*1.85);w.addScaledVector(y,Ne*ke).addScaledVector(M,Ae*ke+.33*Y),d.setXYZ(ve,w.x,w.y,w.z),m.setX(ve,(.108+.078*V+.136*O)*Math.sin(Y*Math.PI)*(.76+.48*Math.sin(ve+I*11)))}o.needsUpdate=d.needsUpdate=m.needsUpdate=!0}}var Er=(i,e)=>Math.hypot(i.x-hi[e][1],i.z-hi[e][2]),lh=[["\u5F52\u4E91\u5DDD","\u957F\u6CB3\u51FA\u5CAB\u3000\u767D\u9E64\u76F8\u968F"],["\u7167\u82B1\u539F","\u8349\u8272\u8FDE\u5929\u3000\u82B1\u5F00\u5982\u7EC7"],["\u660E\u955C\u6E56","\u4E00\u6E56\u6674\u96EA\u3000\u5012\u6620\u5343\u5CF0"],["\u70DF\u841D\u6DA7","\u98DE\u7011\u4E09\u6298\u3000\u843D\u5165\u677E\u95F4"],["\u4E07\u4EDE\u96EA","\u4E91\u5F00\u96EA\u810A\u3000\u5C71\u63A5\u5929\u5149"],["\u5929\u5916\u5929","\u4E91\u6D77\u65E0\u57A0\u3000\u7FA4\u5CF0\u6D6E\u7389"],["\u6843\u6EAA\u6E21","\u77F3\u6865\u6A2A\u6C34\u3000\u82B1\u843D\u6E05\u6EAA"],["\u9752\u5C9A\u6CFD","\u5C71\u5C9A\u5165\u6C34\u3000\u78A7\u6CE2\u5343\u9877"],["\u6D41\u4E91\u95F4","\u7A7F\u4E91\u800C\u8FC7\u3000\u98CE\u8D77\u8863\u895F"],["\u65E0\u6DAF\u5883","\u5929\u5730\u8FBD\u8FDC\u3000\u968F\u5FC3\u800C\u5F80"]];function l0(){let i=-1,e=-1,t=0,n=-1,s={id:0,site:0,arrival:!1};function r(o,a,h){let c=h!==n,f=0,u=1/0,l=0,p=1/0;for(let y=0;y<hi.length;y++){let M=Er(o,y);M<u&&(u=M,f=y),y!==5&&M<p&&(p=M,l=y)}let g=c?0:22;!c&&i>=0&&i<hi.length&&i!==5&&Er(o,i)<p+g&&(l=i);let _=Er(o,4)<850+(i===4?g:0)&&o.y>1100-(i===4?g:0),d=o.y>1340+(i===5?-g:g),m=o.y>835+(i===8||i===5?-g:g),x=p>1950+(i===9?-g:g),S=_?4:d?5:m?8:x?9:l;return S!==e&&(e=S,t=0),t+=a,s.arrival=!1,(c||S!==i&&t>=.158)&&(s.arrival=i!==-1,i=S),n=h,s.id=i,s.site=i<hi.length?i:f,s}return r}function c0(i,e,t,n,s=()=>{}){let r=!1,o=!1,a=!1,h=!1,c=()=>document.pointerLockElement===i,f=()=>matchMedia("(pointer:fine)").matches;function u(){o=!0,r=!1,a=!1,n()}function l(m=!1){if(m&&(o=!1),!(!m&&(!e.autoLock||o))&&!(!t()||!f()||!i.requestPointerLock||c()||r)){r=!0;try{i.requestPointerLock()?.then(()=>{r=!1},u)}catch{u()}}}function p(){c()&&(h=!1,s(!1),document.exitPointerLock())}function g(){a=a||c()||r,p()}function _(){t()&&(a&&l(!0),a=!1)}function d(){c()?(o=!0,a=!1,p()):l(!0)}return document.addEventListener("pointerlockchange",()=>{let m=c();if(m===h){n();return}h=m,s(m),m?(r=!1,o=!1,t()||g()):(o=!0,a=!1),n()}),document.addEventListener("pointerlockerror",u),{locked:c,toggle:d,suspend:g,restore:_,key:()=>l(),click(){e.autoLock&&l(!0)},preference(){o=!1,a=e.autoLock},get hint(){return c()?"\u9F20\u6807\u8F6C\u5411\u3000Esc \u91CA\u653E":e.autoLock&&i.requestPointerLock?"\u70B9\u51FB\u9501\u5B9A\u9F20\u6807":"\u5DE6\u952E\u62D6\u52A8\u8F6C\u5411"}}}function h0(i){let e=0,t=0,n="",s=0,r=0,o=0,a=()=>{e=t=s=r=o=0,n=""};function h(u,l,p=!1){if(!Number.isFinite(u+l)||!u&&!l)return;let g=i.photo?"photo":p?"orbit":"aim";n!==g&&(e=t=0,n=g),e+=u,t+=l;let _=Math.hypot(e,t);_>1.04&&(e*=1.04/_,t*=1.04/_)}function c(u,l,p,g,_){if(!Number.isFinite(u+l)||!u&&!l)return;let d=Math.hypot(u,l),m=p-s,x=m<40?Math.hypot(r,o):0;d>Math.max(183,x*5+67)&&(!s||m>93||d>317||Math.abs(u)>g*.29||Math.abs(l)>_*.31)||d>Math.max(812,g*.9)||(r=u,o=l,s=p,h(u*(i.watch?.0048:.0026),-l*(i.watch?.0039:.0021),i.watch))}function f(u){if(u<=0||!n)return;if(n==="photo"!=!!i.photo||i.film!==null){a();return}let l=Math.hypot(e,t);if(l<7e-6){e=t=0;return}let p=Math.min(.233,u*(n==="orbit"?8.25:7.16)),g=Math.min(1-Math.exp(-u*37),p/l),_=e*g,d=t*g;e-=_,t-=d,n==="orbit"?i.swivel(_,d):i.aim(_,d)}return{move:h,locked:c,tick:f,clear:a}}var n_={sun:'<circle cx="12" cy="12" r="4.8"/><path d="M12 1.6v2.7M12 19.7v2.7M1.6 12h2.7m15.4 0h2.7M4.65 4.65l1.9 1.9m10.9 10.9 1.9 1.9M4.65 19.35l1.9-1.9m10.9-10.9 1.9-1.9"/>',moon:'<path d="M11 2.6A9.47 9.47 0 1 0 21.4 14.1 8.2 8.2 0 0 1 11 2.6zM17.3 3.1v5m-2.5-2.5h5M21 9.8v.2"/>',dawn:'<path d="M2 16h20M5 19h8m2 0h4M6 16a6 6 0 0 1 12 0M12 3v3M4 7l1.9 1.9M20 7l-1.9 1.9"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.75 2.8 2.5 1.45 2.8-.75 2 3.5-2 2v2l2 2-2 3.5-2.8-.75-2.5 1.45L14 22h-4l-.75-2.8-2.5-1.45-2.8.75-2-3.5 2-2v-2l-2-2 2-3.5 2.8.75 2.5-1.45z"/>',alt:'<path d="M2 19L12 4l10 15H2zm6-9 4 3 4-3"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',play:'<path d="M5 3v18l15-9z" fill="currentColor" stroke-width=".7"/>',blade:'<g stroke-width=".65"><path fill="currentColor" d="M21.7 2.3 19 8 9.1 16.9l-2-2L16 5z"/><path stroke="#23768a" d="m8.4 15.6 11.5-11.5"/><path d="M3 21 8 16M5 12q2 5 7 7M3 11q-.2 3 3 5l2 2q2 3 5 3M4 19l1 1m2-2-1-1" stroke-width=".94"/><path d="M2 15Q5 3 15 3M9 23q10 .4 13-13"/></g>',light:'<path fill="currentColor" stroke-width=".5" d="M2 18Q9 4 19 5L11 13l9-5Q10 18 2 18M3 22l16-10Q12 20 3 22M2 14Q6 4 16 2Q9 5 2 14"/><path d="m18 4h5m-2.5-2.5v5" stroke-width=".8"/>'},nr=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+n_[i]+"</svg>";var Zn=i=>document.getElementById(i),ch=[1,3,10,30],u0=i=>Math.round(qi(i)*60)%1440;function f0(i,e,t){i.timeFlow=e.timeFlow!==!1,i.timeRate=ch.includes(e.timeRate)?e.timeRate:1,!i.timeFlow&&Number.isFinite(e.hour)&&(i.hour=qi(e.hour));let n=-1,s="",r=Zn("scrub");Zn("moments").innerHTML=ao.map(([l,p],g)=>'<button data-act="moment" data-moment="'+g+'" aria-label="'+p+" "+ya(l)+'">'+p+"</button>").join("");let o=[...Zn("moments").children];function a(l=!1){let p=u0(i.hour);if(p===n&&!l)return;n=p;let g=Fc(p/60),_=ya(i.hour);Zn("shichen").textContent=g,Zn("hour").textContent=_;let d=Ei(i.hour).y,m=d<-.052?"moon":d<.19?"dawn":"sun";m!==s&&(s=m,Zn("skyIcon").innerHTML=Zn("disk").innerHTML=nr(m)),l&&(Zn("dial").textContent=_,Zn("timeOfDay").textContent=g,Zn("setHours").textContent=g+"  "+_+"  \u203A",Zn("look").textContent=d<0?"\u671B\u6708":"\u671B\u65E5",Zn("passTime").textContent=i.timeFlow?"\u663C\u591C\u6D41\u8F6C":"\u5B9A\u683C\u5929\u65F6",Zn("flow").setAttribute("aria-pressed",String(i.timeFlow)),Zn("rate").textContent="\u4E00\u663C\u591C "+30/i.timeRate+" \u5206\u949F",Zn("rate").disabled=!i.timeFlow,r.value=p,r.setAttribute("aria-valuetext",g+" "+_),o.forEach((x,S)=>x.setAttribute("aria-pressed",String(p===u0(ao[S][0])))))}function h(l){i.hour=e.hour=qi(l),a(!0)}function c(){let l=Ei(i.hour);l.y<0&&l.negate(),i.look=Math.atan2(l.x,-l.z)-.087,(!i.gait||i.gait.phase==="air")&&(i.heading=i.look),i.orbitX=i.orbitY=0,i.watch=!1,i.pitch=Math.asin(l.y)-.153-(i.fp?.125:0),i.auto=!1,i.speed=i.takeoff=i.boost=i.pulse=i.spin=i.roll=i.glide=0,i.v.set(0,0,0),i.burst=10,i.skim=0,i.restPose()}function f(){e.timeFlow=i.timeFlow=!i.timeFlow,e.hour=i.hour}function u(){e.timeRate=i.timeRate=ch[(ch.indexOf(i.timeRate)+1)%ch.length]}return r.oninput=()=>h(+r.value/60),r.onchange=t,{update:a,toggle:f,rate:u,look:c,advance:()=>h(Lp(i.hour)),moment:l=>h(ao[l][0])}}var[d0,p0]=ws(dn,0);function m0(i,e){let t,n,s,r,o,a,h,c,f,u,l,p,g,_=Ei(12),d;function m(A,E,I=n){let L=t.createBufferSource(),F=t.createBiquadFilter(),U=t.createGain();return L.buffer=s,L.loop=!0,F.type=A,F.frequency.value=E,U.gain.value=0,L.connect(F).connect(U).connect(I),L.start(0,Math.random()*2),[L,F,U]}function x(){t&&(n.gain.setTargetAtTime(i.muted?0:i.volume*.01,t.currentTime,.04),c.gain.setTargetAtTime(i.music?.78:0,t.currentTime,.2))}function S(){if(t){t.state==="suspended"&&t.resume();return}t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination),s=t.createBuffer(2,t.sampleRate*4,t.sampleRate);for(let A=0;A<2;A++){let E=s.getChannelData(A);for(let I=0;I<E.length;I++)E[I]=Math.random()*2-1}[r,a,o]=m("lowpass",500),f=m("bandpass",918)[2],u=m("bandpass",2270)[2],p=m("bandpass",247)[2],l=m("bandpass",1450)[2],g=t.createStereoPanner(),g.connect(n),c=t.createGain(),c.connect(n),x(),fetch(window.JIANYOU.assets["flight.mp3"]).then(A=>A.arrayBuffer()).then(A=>t.decodeAudioData(A)).then(A=>{h=t.createBufferSource(),h.buffer=A,h.loop=!0,h.connect(c),h.start()}).catch(()=>{})}function y(A,E,I,L,F=0,U=n){let z=t.currentTime+F,O=t.createOscillator(),q=t.createGain();O.frequency.setValueAtTime(A,z),O.frequency.exponentialRampToValueAtTime(E,z+I),O.connect(q).connect(U),q.gain.setValueAtTime(0,z),q.gain.linearRampToValueAtTime(L,z+.017),q.gain.exponentialRampToValueAtTime(1e-4,z+I),O.start(z),O.stop(z+I)}function M(A,E){let I=t.currentTime+A,[L,F,U]=m("lowpass",6400);F.frequency.setValueAtTime(6400,I),F.frequency.exponentialRampToValueAtTime(390,I+.165),F.frequency.exponentialRampToValueAtTime(85,I+.88),U.gain.setValueAtTime(0,I),U.gain.linearRampToValueAtTime(.45*E,I+.004),U.gain.exponentialRampToValueAtTime(.095*E,I+.094),U.gain.exponentialRampToValueAtTime(.001,I+.9),L.stop(I+.91),y(117,36,.46,.31*E,A),y(65,32,.95,.14*E,A+.05)}function b(A,E=!1){if(!(!t||i.muted))if(A==="change"){let I=t.currentTime;d?.gain.setTargetAtTime(0,I,.046),d=t.createGain(),d.connect(n);let[L,F,U]=m("bandpass",740,d);F.frequency.setValueAtTime(E?390:4130,I),F.frequency.exponentialRampToValueAtTime(E?4190:477,I+.49),U.gain.linearRampToValueAtTime(.226,I+.227),U.gain.exponentialRampToValueAtTime(1e-4,I+.827),L.stop(I+.85),(E?[523.25,783.99,1174.66,1567.98]:[1567.98,1174.66,783.99,523.25]).forEach((O,q)=>y(O,O*.998,1.17+q*.19,.033+q*.002,.087+q*.081,d)),E||y(3135.96,3131,1.23,.018,.423,d)}else if(A==="dash"){let I=t.currentTime,[L,F,U]=m("lowpass",1800);F.frequency.setValueAtTime(4700,I),F.frequency.exponentialRampToValueAtTime(90,I+.73),U.gain.setValueAtTime(0,I),U.gain.linearRampToValueAtTime(.49,I+.051),U.gain.exponentialRampToValueAtTime(.001,I+.81),L.stop(I+.86),y(157,63,.31,.18),M(.186,1),M(.347,.58)}else A==="visit"?[523,784,1174,1568].forEach((I,L)=>y(I,I*.998,2.1,.062-L*.011,.14*L)):y(659,660,.59,.032)}let v=[0,0];function w(A,E,I,L){if(!A||A.steps===v[E]||(v[E]=A.steps,L||A.weight<.85||A.phase!=="walk"))return;let F=t.currentTime,U=t.createStereoPanner(),z=I.look+I.orbitX,O=(A.x-I.p.x)*Math.cos(z)+(A.z-I.p.z)*Math.sin(z);U.pan.value=Math.tanh(.42*O+.062*A.stepSide),U.connect(n);let q=A.impact>.56,$=A.stone,ne=A.y>884,H=(E?.39:1)*(q?1.47:.86+.33*A.run)*(.92+.16*Math.random()),ie=.91+.147*Math.random()+.034*A.stepSide;function he(le,oe,_e,Q,j,me="bandpass"){let[pe,ge,ve]=m(me,oe*ie,U),te=F+le,Ne=te+Q;ge.Q.value=.71,ge.frequency.exponentialRampToValueAtTime(oe*ie*.57,Ne),ve.gain.setValueAtTime(0,te),ve.gain.linearRampToValueAtTime(H*_e,te+j),ve.gain.exponentialRampToValueAtTime(1e-4,Ne),pe.stop(Ne+.008)}he(0,$?751:417,$?.29:.25,.132,.008,"lowpass"),he(.021,$?2680:ne?1550:3110,$?.071:ne?.114:.057,ne?.242:.143,.013),he(.062-.022*A.run,$?1205:ne?1910:2340,$?.043:.061,$?.083:.189,$?.006:.026),$?y(154*ie,63,.113,.044*H,.002,U):q&&y(101,42,.196,.049*H,.003,U)}let T=4,C=0,P=0;function R(A,E,I){if(!t)return;let L=A.clock,{x:F,y:U,z}=A.p,O=I||i.muted;w(A.gait,0,A,O),w(A.escort?.gait,1,A,O||!A.escort.active);let q=I?0:Math.hypot(A.v.x,A.v.z),$=q>6&&!A.gait.weight?Yu(e,F,U,z,q,A.boost):null,ne=$?$.wet*$.force:0,H=$?$.force*(1-$.wet)*(.27+.73*$.petal):0,ie=.83+.12*Math.sin(L*37)+.05*Math.sin(L*76);l.gain.setTargetAtTime(H*ie*.078,t.currentTime,.074),u.gain.setTargetAtTime(ne*(.11+.087*A.boost),t.currentTime,.102);let he=0;if(!I&&Mn(F,z)){let _e=Math.hypot(d0-F,p0-z,qn+5-U),Q=A.look+A.orbitX,j=((d0-F)*Math.cos(Q)+(p0-z)*Math.sin(Q))/Math.max(1,_e);g.pan.setTargetAtTime(.87*j,t.currentTime,.093);let me=.032*(1-X(8,53,_e));if(me>.004&&L>C&&!i.muted){C=L+5.3+5.2*Math.random();let pe=Math.random()<.45?1174.65:1567.98;y(pe,pe*.997,2.4,me,0,g),y(pe*2.617,pe*2.61,.8,me*.135,.015,g),y(pe*1.333,pe*1.329,1.68,me*.48,.29,g)}he=(1-X(3,12,Math.abs(Dn(F,z))))*(1-X(9,16,Math.abs($t(F,z))))*(1-X(7,12,U))}p.gain.setTargetAtTime(he*X(.5,33,A.speed)*(.23+.24*A.boost),t.currentTime,.062),f.gain.setTargetAtTime(I?0:.204*Mm(A.p),t.currentTime,.23);let le=A.cloud,oe=le?.wind||0;if(le&&P!==le.crossings&&(P=le.crossings,!I&&!i.muted&&le.age<.24)){let _e=le.strength,[Q,j,me]=m("bandpass",670),pe=t.currentTime;j.frequency.setValueAtTime(590,pe),j.frequency.exponentialRampToValueAtTime(5230,pe+.39),me.gain.setValueAtTime(0,pe),me.gain.linearRampToValueAtTime(.266*_e,pe+.079),me.gain.exponentialRampToValueAtTime(1e-4,pe+1.59),Q.stop(pe+1.6),y(128,42,.49,.15*_e);for(let[ge,ve]of[659.26,987.77,1318.51,1975.53].entries())y(ve,ve*1.001,2.3,.029*_e,.058+ge*.077)}if(o.gain.setTargetAtTime(I?.003:.037+.012*Math.sin(L*.85)+Math.min(.13,A.speed*.002)+.239*A.boost+.236*oe,t.currentTime,.12),a.frequency.setTargetAtTime((390+Math.min(977,A.speed*6)+Math.sin(L*3)*88)*(1-.63*oe)+781*(le?.light||0),t.currentTime,.108),!I&&!i.muted&&L>T&&A.p.y<500&&A.speed<42)if(Ei(A.hour,_).y<-.063){if(T=L+5+7*Math.random(),U-e.ground(F,z)<22&&A.speed<11){let Q=2140+Math.random()*540;for(let j=0;j<4;j++)y(Q,Q*.965,.069,.0037,j*.088)}}else T=L+6+13*Math.random(),y(2100,3700,.179,.011),y(3200,1700,.228,.008,.13),y(2330,3e3,.18,.006,.46)}return{start:S,sync:x,cue:b,update:R,suspend:()=>t?.suspend(),resume:()=>t?.resume()}}var Xe=i=>document.getElementById(i),g0="jianyou-sky-1",mn=(i,e)=>Xe(i).hidden=e,Pt=(i,e)=>{Xe(i).textContent!==String(e)&&(Xe(i).textContent=e)},i_=[["\u79FB\u52A8","\u5DE6\u4FA7\u6447\u6746"],["\u8F6C\u5411\u4FEF\u4EF0","\u5355\u6307\u62D6\u52A8\u7A7A\u767D\u5904"],["\u4FDD\u6301\u822A\u5411\u73AF\u89C6","\u53CC\u6307\u540C\u5411\u62D6\u52A8"],["\u955C\u5934\u8FDC\u8FD1","\u53CC\u6307\u634F\u5408\u6216\u5F20\u5F00"],["\u843D\u5730 / \u8D77\u98DE","\u8F7B\u70B9\u843D / \u98DE"],["\u4E0A\u5347 / \u4E0B\u964D","\u6309\u4F4F\u5347 / \u964D"],["\u5207\u6362\u6162\u8D70","\u843D\u5730\u540E\u8F7B\u70B9\u6162"],["\u51B2\u523A / \u5954\u8DD1","\u6309\u4F4F\u51B2 / \u8DD1"],["\u5FA1\u5251 / \u9041\u5149","\u8F7B\u70B9\u5F62\u6001\u56FE\u6807"],["\u76F4\u8EAB\u60AC\u6D6E","\u9041\u5149\u65F6\u677E\u5F00\u6447\u6746"],["\u5929\u65F6","\u8F7B\u70B9\u65F6\u8FB0"],["\u5C71\u6CB3\u56FE","\u8F7B\u70B9\u5730\u540D"],["\u7559\u5F71 / \u4EBA\u50CF","\u8F7B\u70B9\u76F8\u673A\u540E\u9009\u4EBA\u50CF"]],s_=[["\u524D\u540E\u5DE6\u53F3","W A S D"],["\u8F6C\u5411\u4FEF\u4EF0","\u79FB\u52A8\u9F20\u6807 / \u65B9\u5411\u952E"],["\u73AF\u89C6 / \u56DE\u671B","\u53F3\u952E\u62D6\u52A8 / \u6309\u4F4F X"],["\u4E0A\u5347 / \u4E0B\u964D","\u7A7A\u683C / C"],["\u843D\u5730 / \u8D77\u98DE","Z / \u7A7A\u683C"],["\u5207\u6362\u6162\u8D70","\u843D\u5730\u540E\u6309 Ctrl"],["\u51B2\u523A / \u5954\u8DD1","\u6309\u4F4F Shift"],["\u5FA1\u5251 / \u9041\u5149","Q"],["\u81EA\u52A8\u524D\u884C / \u540C\u884C","R / E"],["\u5C71\u6CB3\u56FE / \u4F34\u98DE","M / T"],["\u955C\u5934\u8FDC\u8FD1 / \u89C6\u89D2","\u6EDA\u8F6E / V"],["\u7559\u5F71 / \u9690\u85CF\u754C\u9762","P / H"],["\u7559\u5F71\u65F6\u5207\u6362\u4EBA\u50CF","Q"],["\u58F0\u97F3 / \u5168\u5C4F","K / F"],["\u5929\u65F6 / \u5FEB\u5207","Y / G"],["\u9501\u5B9A / \u91CA\u653E\u9F20\u6807","\u5355\u51FB / Esc\u3000\u5207\u6362 L"]];function v0(i,e,t,n){let s={autoLock:!0,music:!0,shake:!0,volume:63,muted:!1,quality:matchMedia("(pointer:coarse)").matches?0:1,visits:[0],paired:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(g0)))}catch{}e.found=new Set(s.visits),e.gold=!!s.gold,e.paired=s.paired,e.shake=s.shake;let r=new Set,o={x:0,y:0},a=m0(s,i),h=new Map,c=0;function f(V){e.photo?e.photo.fov=Pe(e.photo.fov*V,e.photo.close?13:18,94):e.zoom=Pe(e.zoom*V,.59,e.zoomLimit())}function u(){let[V,Y]=h.values();return V&&Y?Math.hypot(V.x-Y.x,V.y-Y.y):0}let l=null,p="",g=!1,_=!1,d=!1,m=0,x=performance.now(),S,y=null,M=null,b=()=>{s.visits=[...e.found];try{localStorage.setItem(g0,JSON.stringify(s))}catch{}},v=l0(),w=()=>matchMedia("(pointer:coarse)").matches||innerWidth<=690,T=document.querySelector('[data-hold="Boost"]'),C=document.querySelector('[data-hold="KeyC"]'),P=document.querySelector('[data-hold="Space"]'),R="",A=null,E=!1;e.message=V=>$(w()?V.replace("\u6309\u7A7A\u683C","\u8F7B\u70B9\u300C\u98DE\u300D").replace("\u518D\u6B21\u6309 Z","\u8F7B\u70B9\u300C\u505C\u300D"):V);function I(){let{phase:V,slow:Y}=e.gait;if(V===R&&A===e.light&&E===Y)return;let re=V==="walk",we=V==="touch"||V==="land",ke=V==="rise",G=e.light?"\u9041\u5149":"\u5FA1\u5251";!re&&(R==="walk"||R==="land"||R==="touch")&&Xe("message").classList.remove("on"),re&&R!=="walk"&&$(w()?"\u8F7B\u70B9\u300C\u6162\u300D\u5207\u6362\u6162\u8D70\u3000\u6309\u4F4F\u300C\u8DD1\u300D\u5954\u8DD1":"Ctrl \u6162\u8D70\u3000Shift \u5954\u8DD1\u3000\u7A7A\u683C\u8D77\u98DE",2350),R=V,A=e.light,E=Y,Pt("styleName",re?Y?"\u6162\u8D70":"\u6B65\u884C":we?"\u843D\u5730":ke?"\u8D77\u98DE":G),Xe("form").innerHTML=nr(e.light?"light":"blade"),Xe("mode").title=re?"\u8D77\u98DE\u65B9\u5F0F \xB7 "+G+"\u3000Q \u5207\u6362":"\u5207\u6362\u98DE\u884C\u65B9\u5F0F  Q",Xe("mode").setAttribute("aria-label",Xe("mode").title);let je=Xe("landTouch");je.dataset.act=re?"slow":"land",je.setAttribute("aria-label",re?"\u6162\u8D70":we?"\u53D6\u6D88\u843D\u5730":"\u843D\u5730\u884C\u8D70"),re?je.setAttribute("aria-pressed",String(Y)):je.removeAttribute("aria-pressed"),Pt("landTouch",re?"\u6162":we?"\u505C":"\u843D"),T.textContent=re?"\u8DD1":"\u51B2",T.setAttribute("aria-label",re?"\u5954\u8DD1":"\u51B2\u523A"),P.textContent=re?"\u98DE":"\u5347",P.setAttribute("aria-label",re?"\u8D77\u98DE":"\u4E0A\u5347"),mn("landTouch",ke),C.hidden=re,Xe("hud").classList.toggle("walking",re),Xe("message").classList.toggle("groundNote",re),Pt("resume",re?"\u7EE7\u7EED\u884C\u8D70":"\u7EE7\u7EED\u98DE\u884C"),Pt("auto",re?"\u81EA\u52A8\u884C\u8D70\u3000R":"\u4E58\u98CE\u524D\u884C\u3000R"),mn("auto",!e.auto),Xe("stepsHint").innerHTML=re?'<kbd>W A S D</kbd> \u884C\u8D70\u3000<button data-act="slow"><kbd>Ctrl</kbd> '+(Y?"\u6062\u590D\u6B65\u884C":"\u6162\u8D70")+"</button>\u3000<kbd>Shift</kbd> \u5954\u8DD1\u3000<kbd>\u7A7A\u683C</kbd> "+G+"\u8D77\u98DE":'<kbd>W A S D</kbd> \u98DE\u884C\u3000<kbd>\u7A7A\u683C</kbd> \u5347\u3000<kbd>C</kbd> \u964D\u3000<kbd>Shift</kbd> \u51B2\u523A\u3000<button data-act="land"><kbd>Z</kbd> '+(we?"\u53D6\u6D88":"\u843D\u5730")+"</button>",O()}let L=f0(e,s,b),F=()=>!p&&!e.photo&&e.film===null,U=h0(e),z=c0(t,s,F,O,V=>{U.clear(),V||(y=null,e.watch=!1)});function O(){Xe("tips").lastElementChild.innerHTML="<i>"+nr("mouse")+"</i> "+z.hint+"\u3000\u53F3\u952E\u73AF\u89C6\u3000<kbd>Q</kbd> "+(e.light?"\u5FA1\u5251":"\u9041\u5149")+"\u3000<kbd>M</kbd> \u5C71\u6CB3\u56FE",t.style.cursor=s.autoLock&&!e.photo?"crosshair":"grab"}function q(V){if(g||!F())return;let Y=Xe("arrival");Pt("zoneName",lh[V][0]),Pt("verse",lh[V][1]),Y.hidden=!0,Y.offsetWidth,Y.hidden=!1}Xe("arrival").onanimationend=V=>{V.target===Xe("arrival")&&mn("arrival",!0)};function $(V,Y=1860){g||(Pt("message",V),Xe("message").classList.add("on"),clearTimeout(S),S=setTimeout(()=>Xe("message").classList.remove("on"),Y))}function ne(){U.clear(),r.clear(),y=null,M=null,e.watch=!1,h.clear(),c=0,o.x=o.y=0,Xe("joy").firstElementChild.style.transform=""}function H(){Xe("portrait").textContent=e.photo?.close?"\u5168\u666F":"\u4EBA\u50CF",mn("hud",!!p||g||e.film!==null||!!e.photo),mn("panel",!p),mn("menu",p!=="menu"),mn("map",p!=="map"),mn("hours",p!=="hours"),Xe("panel").classList.toggle("preview",p==="hours"),F()||(mn("arrival",!0),z.suspend()),g&&mn("arrival",!0),L.update(!0),mn("cinema",e.film===null||!!p||g),mn("photo",!e.photo||g||!!p),mn("auto",!e.auto),Xe("sound").innerHTML=nr(s.muted?"mute":"sound"),I(),Pt("quality",["\u6D41\u7545","\u7CBE\u7EC6","\u6781\u81F4"][s.quality]+"  \u203A"),Pt("shake",s.shake?"\u5F00":"\u5173"),Pt("music",s.music?"\u5F00":"\u5173"),Pt("friend",e.paired?"\u7ED3\u4F34":"\u72EC\u884C"),Pt("fp",e.fp?"\u7B2C\u4E00\u4EBA\u79F0":"\u8DDF\u968F"),Pt("gold",e.found.size<8?"\u516B\u666F\u89E3\u9501\u91D1\u8272":e.gold?"\u91D1\u8272":"\u51B0\u84DD"),Pt("pause",_?"\u7EE7\u7EED":"\u6682\u505C"),Pt("lock",s.autoLock?"\u5F00":"\u5173"),O(),Xe("volume").value=s.volume,(g||p||e.film!==null||e.photo)&&Xe("message").classList.remove("on"),Xe("filmbar").classList.remove("hide"),a.sync()}function ie(){if(!d){let V=Xe("scroll").getContext("2d"),Y=V.createImageData(768,768),re=[86,131,116],we=[235,227,199];for(let ke=0;ke<768**2;ke++){let G=(ke%768-384)*12,je=(Math.floor(ke/768)-384)*12,qe=i.height(G,je),Se=Pe((Math.max(0,qe)/1480)**.6),xe=Pe((i.height(G+12,je+12)-i.height(G-12,je-12))/61,-.59,.49);for(let at=0;at<3;at++)Y.data[4*ke+at]=qe<0?[22,66,81][at]+qe*.22:(re[at]*(1-Se)+we[at]*Se)*(1+xe-i.forest(G,je)*.33)+i.flower(G,je)*[78,14,12][at]+(qe/113%1<.04?17:0);Y.data[4*ke+3]=255}V.putImageData(Y,0,0),d=!0}Xe("player").style.cssText="left:"+Pe(50+e.p.x/92.16,1,99)+"%;top:"+Pe(50+e.p.z/92.16,1,99)+"%;transform:rotate("+e.heading+"rad)",Xe("pins").innerHTML=hi.map((V,Y)=>'<button style="left:'+(50+V[1]/92.16)+"%;top:"+(50+V[2]/92.16)+'%" data-index="'+Y+'" title="'+V[0]+'">'+(Y+1)+"</button>").join(""),Xe("list").innerHTML=hi.map((V,Y)=>'<button data-index="'+Y+'"><span>'+(e.found.has(Y)?"\u2713":"0"+(Y+1))+"</span>"+V[0]+"</button>").join(""),Pt("count","\u5DF2\u6E38\u5386 "+e.found.size+" / 8\u3000"+(e.found.size<8?"\u96C6\u9F50\u516B\u666F\u89E3\u9501\u91D1\u8272\u5C3E\u8FF9":"\u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501")),he(m)}function he(V){if(m=V,mn("airways",V!==5),mn("maptip",V===5),mn("stroll",V===5),Pt("maptip","\u8F7B\u70B9\u5730\u56FE\u7A7A\u767D\u5904\u53EF\u81EA\u9009\u843D\u70B9"),V!==-2&&(l=null,Xe("customPin")?.remove()),document.querySelectorAll("[data-index]").forEach(Y=>Y.classList.toggle("active",+Y.dataset.index===V)),V===-2){Pt("desc","\u81EA\u9009\u843D\u70B9\u3000"+Math.round(Math.hypot(l[1]-e.p.x,l[2]-e.p.z))+" m"),Pt("mark","\u6E05\u9664\u9009\u70B9");return}Pt("desc",hi[V][6]+"\u3000"+Math.round(Er(e.p,V))+" m"),Pt("mark",e.mark===V?"\u53D6\u6D88\u6307\u5F15":"\u6307\u5F15")}Xe("pins").addEventListener("click",V=>{if(V.target!==Xe("pins"))return;let Y=Xe("chart").getBoundingClientRect(),re=Pe((V.clientX-Y.left)/Y.width),we=Pe((V.clientY-Y.top)/Y.height);l=["\u968F\u5FC3\u6E38",9216*(re-.5),9216*(we-.5),-58,e.look,-.2],Xe("customPin")?.remove();let ke=document.createElement("span");ke.id="customPin",ke.style.cssText="left:"+re*100+"%;top:"+we*100+"%",Xe("pins").appendChild(ke),he(-2)});function le(){e.film!==null&&e.stop(),_=!1,p="",g=!1,H(),z.restore()}function oe(V,Y){switch(x=performance.now(),a.start(),V!=="mode"&&a.cue("select"),V){case"hours":e.film!==null&&le(),e.photo=null,g=!1,ne(),p=p==="hours"?"":"hours";break;case"flow":L.toggle();break;case"rate":L.rate();break;case"moment":L.moment(+Y.dataset.moment);break;case"look":L.look();break;case"next":if(e.film!==null)return;L.advance(),p||$(Fc(e.hour)+"\u3000"+ya(e.hour),1260);break;case"lock":s.autoLock=!s.autoLock,z.preference();break;case"menu":case"map":V==="map"&&e.film!==null&&le(),V==="map"&&(e.photo=null),p=p===V?"":V,g=!1,ne(),p==="map"&&(m=e.mark>=0?e.mark:ve,l=null,ie());break;case"back":p?p="":e.photo?e.photo=null:g?g=!1:e.film!==null?le():p="menu",ne();break;case"mark":if(m===-2){he(ve);break}e.mark=e.mark===m?-1:m,p="";break;case"slow":e.toggleSlow()&&(I(),$(e.gait.slow?"\u6162\u8D70":"\u6062\u590D\u6B65\u884C",940));break;case"land":e.film!==null&&le(),e.land();break;case"stroll":if(!e.stroll(m,l)){Pt("maptip","\u6B64\u5904\u96BE\u4EE5\u843D\u811A\uFF0C\u8BF7\u9009\u66F4\u5E73\u7F13\u7684\u5CB8\u8FB9");return}p="",ne(),e.mark=-1;break;case"go":e.jump(m,l),p="",ne(),e.mark=-1;break;case"skim":case"rise":{e.airway(V),p="",ne(),e.mark=-1;let re=matchMedia("(pointer:coarse)").matches;$(V==="skim"?re?"\u6309\u4F4F\u300C\u51B2\u300D\u63A0\u8FC7\u4E91\u6D77":"\u6309\u4F4F Shift \u63A0\u4E91\u3000\u6309\u4F4F X \u56DE\u671B":re?"\u6309\u4F4F\u300C\u5347\u300D\u548C\u300C\u51B2\u300D\u7A7F\u4E91":"\u6309\u4F4F\u7A7A\u683C\u548C Shift \u7A7F\u4E91",2560);break}case"tour":if(e.film!==null&&!p){le();return}p="",g=!1,_=!1,ne(),e.begin();break;case"pause":e.film!==null&&(_=!_);break;case"take":le();break;case"mode":e.film!==null&&le(),e.light=!e.light,a.cue("change",e.light),e.gait.phase==="walk"&&$("\u8D77\u98DE\u65B9\u5F0F\u3000"+(e.light?"\u9041\u5149":"\u5FA1\u5251"),1240);break;case"photo":if(e.film!==null&&le(),e.photo)e.photo=null;else{let re=e.rear>.001&&!e.fp,we=e.gait.phase==="walk";e.fp=!1,g=!1,e.photo={yaw:re?e.viewYaw:e.look+e.orbitX,pitch:re?e.viewAngle:e.pitch+e.orbitY,dist:re?e.viewDistance:we?(3.57+.33*e.runView)*e.distanceZoom:6*e.zoom,footOffset:.202*e.gait.weight,fov:we?54.5+2.6*e.runView:49,hide:!1}}ne();break;case"portrait":e.portrait();break;case"model":e.photo&&(e.photo.hide=!e.photo.hide);break;case"save":{let re=document.createElement("a");re.download="\u5251\u6E38-"+Xe("loc").textContent+"-"+Date.now()+".png",re.href=t.toDataURL("image/png"),re.click(),$("\u5DF2\u4FDD\u5B58\u7559\u5F71");break}case"audio":s.muted=!s.muted;break;case"auto":e.auto=!e.auto;break;case"quality":s.quality=(s.quality+1)%3,n(s.quality);break;case"shake":e.shake=s.shake=!s.shake;break;case"friend":e.paired=s.paired=!e.paired;break;case"fp":e.fp=!e.fp;break;case"music":s.music=!s.music;break;case"gold":e.found.size===8&&(e.gold=s.gold=!e.gold);break;case"hide":g=!g;break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>$("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break}H(),b(),z.restore(),["go","land","stroll","mode","auto","fp","take","rise","skim"].includes(V)&&!y&&!e.watch&&z.key()}document.querySelectorAll("[data-icon]").forEach(V=>V.innerHTML=nr(V.dataset.icon)),Xe("controls").innerHTML=(matchMedia("(pointer:coarse)").matches?i_:s_).map(([V,Y])=>"<div><span>"+V+"</span><b>"+Y+"</b></div>").join(""),Xe("volume").oninput=V=>{s.volume=+V.target.value,s.muted=!1,Xe("sound").innerHTML=nr("sound"),a.sync(),b()};let _e=new WeakMap,Q=new Map;document.addEventListener("pointerdown",V=>{if(V.pointerType!=="touch")return;let Y=V.target.closest("button[data-act],button[data-index]");Y&&Q.set(V.pointerId,{el:Y,x:V.clientX,y:V.clientY,time:V.timeStamp,id:V.pointerId})}),document.addEventListener("pointercancel",V=>Q.delete(V.pointerId)),document.addEventListener("pointermove",V=>{let Y=Q.get(V.pointerId);Y&&Math.hypot(Y.x-V.clientX,Y.y-V.clientY)>12&&Q.delete(Y.id)}),document.addEventListener("pointerup",V=>{let Y=Q.get(V.pointerId);if(Q.delete(V.pointerId),!Y||V.timeStamp-Y.time>610||Math.hypot(Y.x-V.clientX,Y.y-V.clientY)>12)return;let re=Y.el;_e.set(re,Y),setTimeout(()=>{Y.delivered||_e.get(re)!==Y||!re.contains(document.elementFromPoint(Y.x,Y.y))||(Y.replayed=!0,re.click())},96)}),document.addEventListener("click",V=>{let Y=V.target.closest("button"),re=Y&&_e.get(Y);if(re&&V.isTrusted&&V.detail&&V.timeStamp-re.time<1100&&V.pointerType!=="mouse"&&(!V.pointerId||V.pointerId===re.id)){if(re.replayed)return;re.delivered=!0}Y&&(Y.blur(),Y.dataset.act&&oe(Y.dataset.act,Y),Y.dataset.index!==void 0&&he(+Y.dataset.index)),V.target===Xe("panel")&&oe("back")});let j={KeyZ:"land",KeyY:"hours",KeyG:"next",KeyT:"tour",KeyM:"map",Escape:"back",KeyP:"photo",KeyF:"full",KeyK:"audio",KeyR:"auto",KeyE:"friend",KeyQ:"mode",KeyV:"fp",KeyH:"hide",KeyB:"pause"},me="KeyW KeyS KeyA KeyD Space ShiftLeft ShiftRight ControlLeft ControlRight KeyC KeyX ArrowUp ArrowDown ArrowLeft ArrowRight".split(" ");window.addEventListener("keydown",V=>{let Y=V.code,re=Y==="ControlLeft"||Y==="ControlRight";if(!(V.altKey||V.metaKey||V.ctrlKey&&!re&&!(F()&&e.gait.phase==="walk"&&me.includes(Y)))&&!(V.target.type==="range"&&(Y.startsWith("Arrow")||Y==="Home"||Y==="End"))){if(Y==="KeyL"&&F()){V.preventDefault(),V.repeat||z.toggle();return}if(!(!me.includes(Y)&&!j[Y]&&Y!=="Enter")&&(V.preventDefault(),!V.repeat&&(a.start(),!(p&&!["Escape","KeyM","KeyK","KeyY"].includes(Y)&&!(p==="hours"&&Y==="KeyG"))))){if(e.photo){Y==="Enter"&&oe("save"),["KeyP","KeyH","KeyK","Escape","KeyF","KeyM"].includes(Y)&&oe(j[Y]),Y==="KeyV"&&oe("model"),Y==="KeyQ"&&oe("portrait");return}if(me.includes(Y)){if(e.film!==null&&le(),!y&&!e.watch&&z.key(),re&&e.gait.phase==="walk"){oe("slow");return}Y==="KeyS"&&(e.auto=!1,mn("auto",!0)),Y==="Space"&&e.gait.phase==="walk"&&e.land(),r.add(Y)}else j[Y]&&oe(j[Y])}}}),window.addEventListener("keyup",V=>r.delete(V.code)),window.addEventListener("blur",()=>{ne(),z.suspend()}),document.addEventListener("visibilitychange",()=>{ne(),document.hidden?a.suspend():a.resume()}),t.addEventListener("pointerdown",V=>{if(a.start(),x=performance.now(),e.film!==null){Xe("filmbar").classList.remove("hide");return}V.pointerType==="mouse"&&V.button===0&&!e.photo&&z.click(),V.pointerType!=="mouse"&&t.setPointerCapture(V.pointerId);let Y=!e.photo&&!e.fp&&V.button===2;e.watch=Y,Y&&(U.clear(),e.recenter=!1),y={id:V.pointerId,x:V.clientX,y:V.clientY,side:Y},V.pointerType==="touch"&&(h.set(V.pointerId,y),c=u(),h.size>1&&!e.photo&&!e.fp&&(e.watch=!0,e.recenter=!1))}),window.addEventListener("pointermove",V=>{if(e.film!==null&&(x=performance.now(),Xe("filmbar").classList.remove("hide")),z.locked()){if(!F())return;U.locked(V.movementX,V.movementY,V.timeStamp,innerWidth,innerHeight);return}if(h.size>=2&&h.has(V.pointerId)){let Y=h.get(V.pointerId);e.watch&&U.move((V.clientX-Y.x)*.00421,(Y.y-V.clientY)*.00348,!0),Y.x=V.clientX,Y.y=V.clientY;let re=u();re>6&&c>6&&f(c/re),c=re;return}if(y&&y.id===V.pointerId){let Y=V.pointerType==="touch"?.0056:.0038;y.side?U.move((V.clientX-y.x)*.00625,(y.y-V.clientY)*.00481,!0):U.move((V.clientX-y.x)*Y,(y.y-V.clientY)*Y*.82),y.x=V.clientX,y.y=V.clientY}if(M&&M.id===V.pointerId){let Y=V.clientX-M.x,re=V.clientY-M.y,we=Math.max(37,Math.hypot(Y,re));o.x=Y/we,o.y=-re/we,Xe("joy").firstElementChild.style.transform="translate("+o.x*37+"px,"+-o.y*37+"px)"}});for(let V of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(V,Y=>{h.delete(Y.pointerId)&&h.size<2&&(e.watch=!1,c=0),y?.id===Y.pointerId&&(y=h.values().next().value||null,e.watch=!1),M?.id===Y.pointerId&&(M=null,o.x=o.y=0,Xe("joy").firstElementChild.style.transform=""),Y.target.dataset?.hold&&r.delete(Y.target.dataset.hold)});Xe("joy").onpointerdown=V=>{Xe("joy").setPointerCapture(V.pointerId),M={id:V.pointerId,x:V.clientX,y:V.clientY},a.start()},document.querySelectorAll("[data-hold]").forEach(V=>V.onpointerdown=Y=>{a.start(),V.setPointerCapture(Y.pointerId),V.onlostpointercapture=()=>r.delete(V.dataset.hold),V.dataset.hold==="Space"&&e.gait.phase==="walk"&&e.land(),r.add(V.dataset.hold)}),t.onwheel=V=>{f(Math.exp(Pe(V.deltaY,-333,333)*92e-5))},t.oncontextmenu=V=>V.preventDefault(),t.ondblclick=V=>{V.button===0&&!s.autoLock&&F()&&!z.locked()&&z.toggle()};let pe=0,ge="",ve=0,te=0,Ne=10;for(let V=-72;V<144;V++){let Y=V*20;ge+='<i style="left:'+Y+"px;height:"+(V%3===0?9:4)+'px"></i>',V%9===0&&(ge+='<b style="left:'+Y+'px">'+["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][(V/9+8)%8]+"</b>")}Xe("ticks").innerHTML=ge,Xe("ticks").style.width="4320px";function Ae(V){let Y=performance.now();if(a.update(e,V,!!p||_||!!e.photo),p||e.photo)return;if(e.burst<Ne&&e.burst<.08&&!_&&a.cue("dash"),Ne=e.burst,e.film!==null){let je=Math.floor(e.film);Pt("time","00:"+String(Math.min(59,je)).padStart(2,"0")+" / 01:00"),Xe("filmbar").firstElementChild.style.width=e.film/60*100+"%",Xe("filmbar").classList.toggle("hide",!_&&Y-x>3100),e.film>=60&&(le(),$("\u81EA\u5728\u98DE\u884C"));return}I(),L.update();let re=v(e.p,V,e.transit);ve=re.site,Pt("loc",lh[re.id][0]),re.arrival&&q(re.id);let we=Math.ceil(e.spirit);Xe("mana").textContent!==String(we)&&(Pt("mana",we),Xe("spirit").setAttribute("aria-valuenow",we));let ke=Xe("spirit");ke.style.setProperty("--power",e.spirit.toFixed(2)+"%"),ke.classList.toggle("recover",!e.takeoff&&e.spirit<99.99&&e.rest>.43),ke.classList.toggle("low",e.spirit<15||e.resting);let G=e.gait.phase==="walk";if(hi.forEach((je,qe)=>{let Se=G&&oh[qe],xe=Se&&Math.hypot(e.p.x-Se[0],e.p.z-Se[1])<54,at=Er(e.p,qe)<(qe===5?470:215)&&Math.abs(e.p.y-(je[3]>0?je[3]:i.ground(je[1],je[2])-je[3]))<(qe===5?410:270);(xe||at)&&(e.found.has(qe)||(e.found.add(qe),b(),a.cue("visit"),e.found.size===8?$("\u516B\u666F\u5DF2\u9F50 \xB7 \u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501",3600):re.arrival||$("\u5C71\u6CB3\u7559\u5370 \xB7 "+je[0])),e.mark===qe&&(e.mark=-1))}),Pt("score",e.found.size+" / 8"),G&&Pt("styleName",e.gait.hurry&&e.speed>.18?"\u5954\u8DD1":e.gait.slow?"\u6162\u8D70":"\u6B65\u884C"),Pt("velocity",G&&e.speed>.05?e.speed.toFixed(1):Math.round(e.speed)),Pt("elevation",Math.round(e.p.y)),Xe("meter").setAttribute("stroke-dasharray",15+85*Pe(e.speed/(G?wo.run:137.9))+" 100"),pe=((G?e.look:e.heading)*180/Math.PI%360+360)%360,Xe("ticks").style.transform="translateX("+-4*pe+"px)",(e.speed>6||G&&e.speed>.22)&&(te=Y),Xe("hud").classList.toggle("flying",e.speed>6||te>0&&Y-te<1450),mn("guide",e.mark<0),e.mark>=0){let je=hi[e.mark],qe=Math.atan2(je[1]-e.p.x,e.p.z-je[2])-e.look,Se=Math.atan2(Math.sin(qe),Math.cos(qe));Xe("guide").style.left=Pe(50+Se*44,10,90)+"%",Xe("guide").lastElementChild.textContent=je[0]+" \xB7 "+Math.round(Er(e.p,e.mark))+" m"+(je[3]>e.p.y+270?" \u2191":e.p.y>Math.max(0,je[3])+380?" \u2193":"")}}return addEventListener("resize",()=>n(s.quality)),H(),n(s.quality),{keys:r,joy:o,ui:Ae,pref:s,pan:U,get halt(){return _||!!p},get preview(){return p==="hours"},get photo(){return!!e.photo}}}var Cr=document.querySelector("#sky"),Rr=document.querySelector("#load");async function r_(){let{scene:i,fx:e,camera:t,resize:n,render:s,prepare:r}=Ep(Cr),o=await Pp(v=>Rr.textContent="\u6B63\u5728\u94FA\u5C55\u5C71\u6CB3\u3000"+Math.round(60*v)+"%");Rr.textContent="\u7ED8\u5236\u82B1\u8349\u4E0E\u4E91\u5C42\u300062%",await new Promise(requestAnimationFrame);let a=Vp(i,o),h=Uu(),c=Uu(!0);i.add(h.root,c.root);let f=Gm(i,o),u=Zm(i,o),l=om(i,o),p=o0(o,h,c,t),g=hf(e),_=hf(e,!0),d=cf(e),m=v0(o,p,Cr,n);p.step(0,new Set,{x:0,y:0}),await u.prepare(0,t,m.pref.quality,v=>{Rr.textContent="\u94FA\u5C55\u8FDC\u5C71\u4E0E\u6797\u6D77\u3000"+Math.round(65+30*v)+"%"}),Rr.textContent="\u6C47\u805A\u5929\u5149\u300096%",await r(),await new Promise(requestAnimationFrame);let x=performance.now(),S=!0,y=0,M=0;function b(v){let w=Math.min(.064,Math.max(0,(v-x)*.001));x=v;let T=m.pref.quality;if(!m.halt||m.preview||Cr.width!==y||Cr.height!==M){(m.halt||S)&&(w=0),m.pan.tick(w),p.step(w,m.keys,m.joy);let C=p.clock,P=Math.min(1,p.speed/96);if(f(C,p.p,p.boost,p.v,p),u.update(C,w,t,T),l.update(C,w,t),a.update(C,w,t,T),g(C,w,h.root,t,p.flight,P,p.boost,h.root.visible,p.gold,p),_(C,w,c.root,t,p.flight,P,p.boost,c.root.visible,!1,p),d(p.p,h.root.quaternion,h.root.visible?p.burst:2,p,t),s(a,C,p.p,p.photo?0:p.boost,p.photo?0:p.pulse,p),S)for(let R=0;R<(T?5:2);R++)s(a,C,p.p,0,0,p);y=Cr.width,M=Cr.height}m.ui(w),S&&(S=!1,Rr.textContent="\u98CE\u8D77",document.getElementById("splash").style.opacity="0",setTimeout(()=>document.getElementById("splash").hidden=!0,770)),requestAnimationFrame(b)}requestAnimationFrame(b)}Cr.addEventListener("webglcontextlost",i=>{i.preventDefault(),Rr.textContent="\u56FE\u5F62\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";let e=document.getElementById("splash");e.hidden=!1,e.style.opacity=1});r_().catch(i=>{console.error(i),Rr.textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5"});})();
