(()=>{var hd=0,jh=1,ud=2;var ua=1,fd=2,ro=3,Gi=0,Bn=1,gt=2,dr=0,qs=1,Hi=2,Jh=3,Kh=4,oo=5;var pr=100,dd=101,pd=102,md=103,gd=104,Ys=200,ao=201,xd=202,vd=203,Qh=204,eu=205,$l=206,jl=207,yd=208,_d=209,bd=210,Md=211,wd=212,Sd=213,Td=214,yl=0,_l=1,bl=2,Gs=3,$r=4,Ml=5,wl=6,Sl=7,fa=0,Ad=1,Ed=2,Wi=0,tu=1,nu=2,iu=3,su=4,ru=5,ou=6,au=7;var lu=300,mr=301,lo=302,Jl=303,Kl=304,Ot=1e3,Ui=1001,gs=1002,un=1003,Cd=1004;var da=1005;var pt=1006,Ql=1007;var Yt=1008;var Rn=1009,cu=1010,hu=1011,co=1012,ec=1013,ai=1014,In=1015,_n=1016,tc=1017,nc=1018,gr=1020,uu=35902,fu=35899,du=1021,pu=1022,Zt=1023,xs=1026,_s=1027,nn=1028,ic=1029,Xi=1030,sc=1031;var rc=1033,pa=33776,ma=33777,ga=33778,xa=33779,oc=35840,ac=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,va=37490,mc=37491,gc=37808,xc=37809,vc=37810,yc=37811,_c=37812,bc=37813,Mc=37814,wc=37815,Sc=37816,Tc=37817,Ac=37818,Ec=37819,Cc=37820,Rc=37821,Ic=36492,Pc=36494,Lc=36495,Dc=36283,Nc=36284,ya=36285,Fc=36286;var Vo=2300,Tl=2301,xl=2302,Gh=2303,Hh=2400,Wh=2401,Xh=2402;var Rd=3200;var _a=0,Id=1,bs="",si="srgb",Go="srgb-linear",Ho="linear",Tt="srgb";var vl=7680;var Pd=519,Ld=512,Dd=513,Nd=514,ba=515,Fd=516,zd=517,mu=518,gu=519,xu=35044,ho=35048,Ei=35040;var vu="300 es",fi=2e3,jr=2001;function U0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=Wo("canvas");return i.style.display="block",i}var Df={},Jr=null;function Xo(...i){let e="THREE."+i.shift();Jr?Jr("log",e,...i):console.log(e,...i)}function kd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=kd(i);let e="THREE."+i.shift();if(Jr)Jr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=kd(i);let e="THREE."+i.shift();if(Jr)Jr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ko(...i){let e=i.join(" ");e in Df||(Df[e]=!0,et(...i))}function Od(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bd={[yl]:yl,[bl]:wl,[$r]:$r,[Gs]:Ml,[_l]:_l,[wl]:bl,[Sl]:Sl,[Ml]:Gs},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=1234567,Oo=Math.PI/180,Kr=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function yu(i,e){return(i%e+e)%e}function O0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function B0(i,e,t){return i!==e?(t-i)/(e-i):0}function Bo(i,e,t){return(1-t)*i+t*e}function V0(i,e,t,n){return Bo(i,e,1-Math.exp(-t*n))}function G0(i,e=1){return e-Math.abs(yu(i,e*2)-e)}function H0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function W0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function X0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function q0(i,e){return i+Math.random()*(e-i)}function Y0(i){return i*(.5-Math.random())}function Z0(i){i!==void 0&&(Nf=i);let e=Nf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $0(i){return i*Oo}function j0(i){return i*Kr}function J0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function K0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _u(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Q0(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),h=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),a=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(l*u,h*f,h*a,l*c);break;case"YZY":i.set(h*a,l*u,h*f,l*c);break;case"ZXZ":i.set(h*f,h*a,l*u,l*c);break;case"XZX":i.set(l*u,h*x,h*p,l*c);break;case"YXY":i.set(h*p,l*u,h*x,l*c);break;case"ZYZ":i.set(h*x,h*p,l*u,l*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bu(i,e){if(e.constructor===Float32Array)return i;let t=zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mu(i,e){if(e.constructor===Float32Array)return i;let t=zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pn={DEG2RAD:Oo,RAD2DEG:Kr,generateUUID:Zs,clamp:dt,euclideanModulo:yu,mapLinear:O0,inverseLerp:B0,lerp:Bo,damp:V0,pingpong:G0,smoothstep:H0,smootherstep:W0,randInt:X0,randFloat:q0,randFloatSpread:Y0,seededRandom:Z0,degToRad:$0,radToDeg:j0,isPowerOfTwo:J0,ceilPowerOfTwo:K0,floorPowerOfTwo:_u,setQuaternionFromProperEuler:Q0,normalize:Mu,denormalize:bu},je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let h=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],a=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(f!==_||h!==a||c!==p||u!==x){let d=h*a+c*p+u*x+f*_;d<0&&(a=-a,p=-p,x=-x,_=-_,d=-d);let m=1-l;if(d<.9995){let v=Math.acos(d),b=Math.sin(v);m=Math.sin(m*v)/b,l=Math.sin(l*v)/b,h=h*m+a*l,c=c*m+p*l,u=u*m+x*l,f=f*m+_*l}else{h=h*m+a*l,c=c*m+p*l,u=u*m+x*l,f=f*m+_*l;let v=1/Math.sqrt(h*h+c*c+u*u+f*f);h*=v,c*=v,u*=v,f*=v}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o],a=r[o+1],p=r[o+2],x=r[o+3];return e[t]=l*x+u*f+h*p-c*a,e[t+1]=h*x+u*a+c*f-l*p,e[t+2]=c*x+u*p+l*a-h*f,e[t+3]=u*x-l*f-h*a-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,h=Math.sin,c=l(n/2),u=l(s/2),f=l(r/2),a=h(n/2),p=h(s/2),x=h(r/2);switch(o){case"XYZ":this._x=a*u*f+c*p*x,this._y=c*p*f-a*u*x,this._z=c*u*x+a*p*f,this._w=c*u*f-a*p*x;break;case"YXZ":this._x=a*u*f+c*p*x,this._y=c*p*f-a*u*x,this._z=c*u*x-a*p*f,this._w=c*u*f+a*p*x;break;case"ZXY":this._x=a*u*f-c*p*x,this._y=c*p*f+a*u*x,this._z=c*u*x+a*p*f,this._w=c*u*f-a*p*x;break;case"ZYX":this._x=a*u*f-c*p*x,this._y=c*p*f+a*u*x,this._z=c*u*x-a*p*f,this._w=c*u*f+a*p*x;break;case"YZX":this._x=a*u*f+c*p*x,this._y=c*p*f+a*u*x,this._z=c*u*x-a*p*f,this._w=c*u*f-a*p*x;break;case"XZY":this._x=a*u*f-c*p*x,this._y=c*p*f-a*u*x,this._z=c*u*x+a*p*f,this._w=c*u*f+a*p*x;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],h=t[9],c=t[2],u=t[6],f=t[10],a=n+l+f;if(a>0){let p=.5/Math.sqrt(a+1);this._w=.25/p,this._x=(u-h)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(u-h)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(h+u)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+s*c-r*h,this._y=s*u+o*h+r*l-n*c,this._z=r*u+o*c+n*h-s*l,this._w=o*u-n*l-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let h=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);h=Math.sin(h*c)/u,t=Math.sin(t*c)/u,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,h=e.w,c=2*(o*s-l*n),u=2*(l*t-r*s),f=2*(r*n-o*t);return this.x=t+h*c+o*f-l*u,this.y=n+h*u+l*c-r*f,this.z=s+h*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*o-n*h,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new V,Ff=new fn,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,h,c)}set(e,t,n,s,r,o,l,h,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],h=n[6],c=n[1],u=n[4],f=n[7],a=n[2],p=n[5],x=n[8],_=s[0],d=s[3],m=s[6],v=s[1],b=s[4],y=s[7],M=s[2],S=s[5],g=s[8];return r[0]=o*_+l*v+h*M,r[3]=o*d+l*b+h*S,r[6]=o*m+l*y+h*g,r[1]=c*_+u*v+f*M,r[4]=c*d+u*b+f*S,r[7]=c*m+u*y+f*g,r[2]=a*_+p*v+x*M,r[5]=a*d+p*b+x*S,r[8]=a*m+p*y+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8],f=u*o-l*c,a=l*h-u*r,p=c*r-o*h,x=t*f+n*a+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(l*n-s*o)*_,e[3]=a*_,e[4]=(u*t-s*h)*_,e[5]=(s*r-l*t)*_,e[6]=p*_,e[7]=(n*h-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*l)+o+e,-s*c,s*h,-s*(-c*o+h*l)+l+t,0,0,1),this}scale(e,t){return ko("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(e,t)),this}rotate(e){return ko("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-e)),this}translate(e,t){return ko("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_h=new rt,zf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e1(){let i={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Go]:{primaries:e,whitePoint:n,transfer:Ho,toXYZ:zf,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:zf,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),i}var yt=e1();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=Wo("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t1=0,Qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(bh(s[o].image)):r.push(bh(s[o]))}else r=bh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var n1=0,Mh=new V,Jt=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=pt,o=Yt,l=Zt,h=Rn,c=i.DEFAULT_ANISOTROPY,u=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Zs(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ot:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ot:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=lu;Jt.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],u=h[4],f=h[8],a=h[1],p=h[5],x=h[9],_=h[2],d=h[6],m=h[10];if(Math.abs(u-a)<.01&&Math.abs(f-_)<.01&&Math.abs(x-d)<.01){if(Math.abs(u+a)<.1&&Math.abs(f+_)<.1&&Math.abs(x+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(p+1)/2,M=(m+1)/2,S=(u+a)/4,g=(f+_)/4,w=(x+d)/4;return b>y&&b>M?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=g/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=g/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((d-x)*(d-x)+(f-_)*(f-_)+(a-u)*(a-u));return Math.abs(v)<.001&&(v=1),this.x=(d-x)/v,this.y=(f-_)/v,this.z=(a-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends El{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qo=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,h,c,u,f,a,p,x,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,h,c,u,f,a,p,x,_,d)}set(e,t,n,s,r,o,l,h,c,u,f,a,p,x,_,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=h,m[2]=c,m[6]=u,m[10]=f,m[14]=a,m[3]=p,m[7]=x,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let a=o*u,p=o*f,x=l*u,_=l*f;t[0]=h*u,t[4]=-h*f,t[8]=c,t[1]=p+x*c,t[5]=a-_*c,t[9]=-l*h,t[2]=_-a*c,t[6]=x+p*c,t[10]=o*h}else if(e.order==="YXZ"){let a=h*u,p=h*f,x=c*u,_=c*f;t[0]=a+_*l,t[4]=x*l-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-l,t[2]=p*l-x,t[6]=_+a*l,t[10]=o*h}else if(e.order==="ZXY"){let a=h*u,p=h*f,x=c*u,_=c*f;t[0]=a-_*l,t[4]=-o*f,t[8]=x+p*l,t[1]=p+x*l,t[5]=o*u,t[9]=_-a*l,t[2]=-o*c,t[6]=l,t[10]=o*h}else if(e.order==="ZYX"){let a=o*u,p=o*f,x=l*u,_=l*f;t[0]=h*u,t[4]=x*c-p,t[8]=a*c+_,t[1]=h*f,t[5]=_*c+a,t[9]=p*c-x,t[2]=-c,t[6]=l*h,t[10]=o*h}else if(e.order==="YZX"){let a=o*h,p=o*c,x=l*h,_=l*c;t[0]=h*u,t[4]=_-a*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*f+x,t[10]=a-_*f}else if(e.order==="XZY"){let a=o*h,p=o*c,x=l*h,_=l*c;t[0]=h*u,t[4]=-f,t[8]=c*u,t[1]=a*f+_,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=l*u,t[10]=_*f+a}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i1,e,s1)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),zs.crossVectors(n,ni),zs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),zs.crossVectors(n,ni)),zs.normalize(),Za.crossVectors(ni,zs),s[0]=zs.x,s[4]=Za.x,s[8]=ni.x,s[1]=zs.y,s[5]=Za.y,s[9]=ni.y,s[2]=zs.z,s[6]=Za.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],h=n[8],c=n[12],u=n[1],f=n[5],a=n[9],p=n[13],x=n[2],_=n[6],d=n[10],m=n[14],v=n[3],b=n[7],y=n[11],M=n[15],S=s[0],g=s[4],w=s[8],A=s[12],E=s[1],I=s[5],C=s[9],T=s[13],R=s[2],P=s[6],D=s[10],z=s[14],U=s[3],L=s[7],O=s[11],G=s[15];return r[0]=o*S+l*E+h*R+c*U,r[4]=o*g+l*I+h*P+c*L,r[8]=o*w+l*C+h*D+c*O,r[12]=o*A+l*T+h*z+c*G,r[1]=u*S+f*E+a*R+p*U,r[5]=u*g+f*I+a*P+p*L,r[9]=u*w+f*C+a*D+p*O,r[13]=u*A+f*T+a*z+p*G,r[2]=x*S+_*E+d*R+m*U,r[6]=x*g+_*I+d*P+m*L,r[10]=x*w+_*C+d*D+m*O,r[14]=x*A+_*T+d*z+m*G,r[3]=v*S+b*E+y*R+M*U,r[7]=v*g+b*I+y*P+M*L,r[11]=v*w+b*C+y*D+M*O,r[15]=v*A+b*T+y*z+M*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],h=e[9],c=e[13],u=e[2],f=e[6],a=e[10],p=e[14],x=e[3],_=e[7],d=e[11],m=e[15],v=h*p-c*a,b=l*p-c*f,y=l*a-h*f,M=o*p-c*u,S=o*a-h*u,g=o*f-l*u;return t*(_*v-d*b+m*y)-n*(x*v-d*M+m*S)+s*(x*b-_*M+m*g)-r*(x*y-_*S+d*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(r*u-l*h)+s*(r*c-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8],f=e[9],a=e[10],p=e[11],x=e[12],_=e[13],d=e[14],m=e[15],v=t*l-n*o,b=t*h-s*o,y=t*c-r*o,M=n*h-s*l,S=n*c-r*l,g=s*c-r*h,w=u*_-f*x,A=u*d-a*x,E=u*m-p*x,I=f*d-a*_,C=f*m-p*_,T=a*m-p*d,R=v*T-b*C+y*I+M*E-S*A+g*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return e[0]=(l*T-h*C+c*I)*P,e[1]=(s*C-n*T-r*I)*P,e[2]=(_*g-d*S+m*M)*P,e[3]=(a*S-f*g-p*M)*P,e[4]=(h*E-o*T-c*A)*P,e[5]=(t*T-s*E+r*A)*P,e[6]=(d*y-x*g-m*b)*P,e[7]=(u*g-a*y+p*b)*P,e[8]=(o*C-l*E+c*w)*P,e[9]=(n*E-t*C-r*w)*P,e[10]=(x*S-_*y+m*v)*P,e[11]=(f*y-u*S-p*v)*P,e[12]=(l*A-o*I-h*w)*P,e[13]=(t*I-n*A+s*w)*P,e[14]=(_*b-x*M-d*v)*P,e[15]=(u*M-f*b+a*v)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,h=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*h,c*h+s*l,0,c*l+s*h,u*l+n,u*h-s*o,0,c*h-s*l,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,h=t._w,c=r+r,u=o+o,f=l+l,a=r*c,p=r*u,x=r*f,_=o*u,d=o*f,m=l*f,v=h*c,b=h*u,y=h*f,M=n.x,S=n.y,g=n.z;return s[0]=(1-(_+m))*M,s[1]=(p+y)*M,s[2]=(x-b)*M,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(a+m))*S,s[6]=(d+v)*S,s[7]=0,s[8]=(x+b)*g,s[9]=(d-v)*g,s[10]=(1-(a+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),l=Fr.set(s[4],s[5],s[6]).length(),h=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,u=1/l,f=1/h;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,t.setFromRotationMatrix(Mi),n.x=o,n.y=l,n.z=h,this}makePerspective(e,t,n,s,r,o,l=fi,h=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),a=(t+e)/(t-e),p=(n+s)/(n-s),x,_;if(h)x=r/(o-r),_=o*r/(o-r);else if(l===fi)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===jr)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=a,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=fi,h=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),a=-(t+e)/(t-e),p=-(n+s)/(n-s),x,_;if(h)x=1/(o-r),_=o/(o-r);else if(l===fi)x=-2/(o-r),_=-(o+r)/(o-r);else if(l===jr)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=a,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new V,Mi=new at,i1=new V(0,0,0),s1=new V(1,1,1),zs=new V,Za=new V,ni=new V,kf=new at,Of=new fn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],h=s[1],c=s[5],u=s[9],f=s[2],a=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(a,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(a,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(a,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Of.setFromEuler(this),this.setFromQuaternion(Of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},r1=0,Bf=new V,zr=new fn,cs=new at,$a=new V,Lo=new V,o1=new V,a1=new fn,Vf=new V(1,0,0),Gf=new V(0,1,0),Hf=new V(0,0,1),Wf={type:"added"},l1={type:"removed"},Ur={type:"childadded",child:null},wh={type:"childremoved",child:null},tn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new pi,n=new fn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new rt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return Bf.copy(e).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Lo,$a,this.up):cs.lookAt($a,Lo,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(cs),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l1),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,o1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,a1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let f=h[c];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){let l=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),a=o(e.skeletons),p=o(e.animations),x=o(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),a.length>0&&(n.skeletons=a),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let h=[];for(let c in l){let u=l[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new V(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let d=t.getJointPose(_,n),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],a=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&a>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&a<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},ja={h:0,s:0,l:0};function Sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=yu(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sh(o,r,e+1/3),this.g=Sh(o,r,e),this.b=Sh(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=si){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return yt.workingToColorSpace(Cn.copy(this),e),Math.round(dt(Cn.r*255,0,255))*65536+Math.round(dt(Cn.g*255,0,255))*256+Math.round(dt(Cn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),h,c,u=(l+o)/2;if(l===o)h=0,c=0;else{let f=o-l;switch(c=u<=.5?f/(o+l):f/(2-o-l),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=si){yt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(ja);let n=Bo(Us.h,ja.h,t),s=Bo(Us.s,ja.s,t),r=Bo(Us.l,ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ze;Ze.NAMES=Vd;var Zo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var no=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new V,hs=new V,Th=new V,us=new V,kr=new V,Or=new V,Xf=new V,Ah=new V,Eh=new V,Ch=new V,Rh=new Je,Ih=new Je,Ph=new Je,Vs=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),hs.subVectors(n,t),Th.subVectors(e,t);let o=wi.dot(wi),l=wi.dot(hs),h=wi.dot(Th),c=hs.dot(hs),u=hs.dot(Th),f=o*c-l*l;if(f===0)return r.set(0,0,0),null;let a=1/f,p=(c*h-l*u)*a,x=(o*u-l*h)*a;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,n,s,r,o,l,h){return this.getBarycoord(e,t,n,s,us)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,us.x),h.addScaledVector(o,us.y),h.addScaledVector(l,us.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rh.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),hs.subVectors(e,t),wi.cross(hs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),wi.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;kr.subVectors(s,n),Or.subVectors(r,n),Ah.subVectors(e,n);let h=kr.dot(Ah),c=Or.dot(Ah);if(h<=0&&c<=0)return t.copy(n);Eh.subVectors(e,s);let u=kr.dot(Eh),f=Or.dot(Eh);if(u>=0&&f<=u)return t.copy(s);let a=h*f-u*c;if(a<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),t.copy(n).addScaledVector(kr,o);Ch.subVectors(e,r);let p=kr.dot(Ch),x=Or.dot(Ch);if(x>=0&&p<=x)return t.copy(r);let _=p*c-h*x;if(_<=0&&c>=0&&x<=0)return l=c/(c-x),t.copy(n).addScaledVector(Or,l);let d=u*x-p*f;if(d<=0&&f-u>=0&&p-x>=0)return Xf.subVectors(r,s),l=(f-u)/(f-u+(p-x)),t.copy(s).addScaledVector(Xf,l);let m=1/(d+_+a);return o=_*m,l=a*m,t.copy(n).addScaledVector(kr,o).addScaledVector(Or,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),Ka.subVectors(this.max,Do),Br.subVectors(e.a,Do),Vr.subVectors(e.b,Do),Gr.subVectors(e.c,Do),ks.subVectors(Vr,Br),Os.subVectors(Gr,Vr),cr.subVectors(Br,Gr);let t=[0,-ks.z,ks.y,0,-Os.z,Os.y,0,-cr.z,cr.y,ks.z,0,-ks.x,Os.z,0,-Os.x,cr.z,0,-cr.x,-ks.y,ks.x,0,-Os.y,Os.x,0,-cr.y,cr.x,0];return!Lh(t,Br,Vr,Gr,Ka)||(t=[1,0,0,0,1,0,0,0,1],!Lh(t,Br,Vr,Gr,Ka))?!1:(Qa.crossVectors(ks,Os),t=[Qa.x,Qa.y,Qa.z],Lh(t,Br,Vr,Gr,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new V,new V,new V,new V,new V,new V,new V,new V],Si=new V,Ja=new Kt,Br=new V,Vr=new V,Gr=new V,ks=new V,Os=new V,cr=new V,Do=new V,Ka=new V,Qa=new V,hr=new V;function Lh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hr.fromArray(i,r);let l=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),h=e.dot(hr),c=t.dot(hr),u=n.dot(hr);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>l)return!1}return!0}var ps=h1();function h1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let h=0;h<256;++h){let c=h-127;c<-27?(n[h]=0,n[h|256]=32768,s[h]=24,s[h|256]=24):c<-14?(n[h]=1024>>-c-14,n[h|256]=1024>>-c-14|32768,s[h]=-c-1,s[h|256]=-c-1):c<=15?(n[h]=c+15<<10,n[h|256]=c+15<<10|32768,s[h]=13,s[h|256]=13):c<128?(n[h]=31744,n[h|256]=64512,s[h]=24,s[h|256]=24):(n[h]=31744,n[h|256]=64512,s[h]=13,s[h|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let h=1;h<1024;++h){let c=h<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[h]=c|u}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(l[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function u1(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),ps.floatView[0]=i;let e=ps.uint32View[0],t=e>>23&511;return ps.baseTable[t]+((e&8388607)>>ps.shiftTable[t])}function f1(i){let e=i>>10;return ps.uint32View[0]=ps.mantissaTable[ps.offsetTable[e]+(i&1023)]+ps.exponentTable[e],ps.floatView[0]}var $o=class{static toHalfFloat(e){return u1(e)}static fromHalfFloat(e){return f1(e)}},jt=new V,el=new je,d1=0,Vt=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?zc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mu(e,this.array)}};var jo=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jo=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},p1=new Kt,No=new V,Dh=new V,ri=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Dh)),this.expandByPoint(No.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m1=0,ui=new at,Nh=new tn,Hr=new V,ii=new Kt,Fo=new Kt,hn=new V,bt=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U0(e)?Jo:jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Fo.setFromBufferAttribute(l),this.morphTargetsRelative?(hn.addVectors(ii.min,Fo.min),ii.expandByPoint(hn),hn.addVectors(ii.max,Fo.max),ii.expandByPoint(hn)):(ii.expandByPoint(Fo.min),ii.expandByPoint(Fo.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],h=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)hn.fromBufferAttribute(l,c),h&&(Hr.fromBufferAttribute(e,c),hn.add(Hr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],h=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new V,h[A]=new V;let u=new V,f=new V,a=new V,p=new je,x=new je,_=new je,d=new V,m=new V;function v(A,E,I){c[A]=c[E]=c[I]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),a.fromBufferAttribute(n,I),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),f.sub(u),a.sub(u),x.sub(p),_.sub(p);let C=1/(x.x*_.y-_.x*x.y);isFinite(C)&&(d.copy(f).multiplyScalar(_.y).addScaledVector(a,-x.y).multiplyScalar(C),m.copy(a).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(C),l[A].add(d),l[E].add(d),l[I].add(d),h[A].add(m),h[E].add(m),h[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,E=b.length;A<E;++A){let I=b[A],C=I.start,T=I.count;for(let R=C,P=C+T;R<P;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new V,M=new V,S=new V,g=new V;function w(A){S.fromBufferAttribute(s,A),g.copy(S);let E=l[A];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),M.crossVectors(g,E);let C=M.dot(h[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,E=n.count;A<E;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let a=0,p=n.count;a<p;a++)n.setXYZ(a,0,0,0);let s=new V,r=new V,o=new V,l=new V,h=new V,c=new V,u=new V,f=new V;if(e)for(let a=0,p=e.count;a<p;a+=3){let x=e.getX(a+0),_=e.getX(a+1),d=e.getX(a+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,d),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),l.add(u),h.add(u),c.add(u),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let a=0,p=t.count;a<p;a+=3)s.fromBufferAttribute(t,a+0),r.fromBufferAttribute(t,a+1),o.fromBufferAttribute(t,a+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(a+0,u.x,u.y,u.z),n.setXYZ(a+1,u.x,u.y,u.z),n.setXYZ(a+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(l,h){let c=l.array,u=l.itemSize,f=l.normalized,a=new c.constructor(h.length*u),p=0,x=0;for(let _=0,d=h.length;_<d;_++){l.isInterleavedBufferAttribute?p=h[_]*l.data.stride+l.offset:p=h[_]*u;for(let m=0;m<u;m++)a[x++]=c[p++]}return new Vt(a,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],c=e(h,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let h=[],c=r[l];for(let u=0,f=c.length;u<f;u++){let a=c[u],p=e(a,n);h.push(p)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,h=o.length;l<h;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let f=0,a=c.length;f<a;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let a=0,p=f.length;a<p;a++)u.push(f[a].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kn=new V,Xt=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?zc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mu(e,this.data.array)}},Fh=new V,g1=new V,x1=new rt,Ti=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fh.subVectors(n,t).cross(g1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x1.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v1=0,Oi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=qs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=eu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let h=r[l];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ds=new V,zh=new V,tl=new V,nl=new V,Ko=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zh.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),nl.copy(this.origin).sub(zh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tl),l=nl.dot(this.direction),h=-nl.dot(tl),c=nl.lengthSq(),u=Math.abs(1-o*o),f,a,p,x;if(u>0)if(f=o*h-l,a=o*l-h,x=r*u,f>=0)if(a>=-x)if(a<=x){let _=1/u;f*=_,a*=_,p=f*(f+o*a+2*l)+a*(o*f+a+2*h)+c}else a=r,f=Math.max(0,-(o*a+l)),p=-f*f+a*(a+2*h)+c;else a=-r,f=Math.max(0,-(o*a+l)),p=-f*f+a*(a+2*h)+c;else a<=-x?(f=Math.max(0,-(-o*r+l)),a=f>0?-r:Math.min(Math.max(-r,-h),r),p=-f*f+a*(a+2*h)+c):a<=x?(f=0,a=Math.min(Math.max(-r,-h),r),p=a*(a+2*h)+c):(f=Math.max(0,-(o*r+l)),a=f>0?r:Math.min(Math.max(-r,-h),r),p=-f*f+a*(a+2*h)+c);else a=o>0?-r:r,f=Math.max(0,-(o*a+l)),p=-f*f+a*(a+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zh).addScaledVector(tl,a),p}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,h=n+o;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,h,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,a=this.origin;return c>=0?(n=(e.min.x-a.x)*c,s=(e.max.x-a.x)*c):(n=(e.max.x-a.x)*c,s=(e.min.x-a.x)*c),u>=0?(r=(e.min.y-a.y)*u,o=(e.max.y-a.y)*u):(r=(e.max.y-a.y)*u,o=(e.min.y-a.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(e.min.z-a.z)*f,h=(e.max.z-a.z)*f):(l=(e.max.z-a.z)*f,h=(e.min.z-a.z)*f),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,h=l.x,c=l.y,u=l.z,f=e.x-o.x,a=e.y-o.y,p=e.z-o.z,x=t.x-o.x,_=t.y-o.y,d=t.z-o.z,m=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(h),M=Math.abs(c),S=Math.abs(u),g,w,A,E,I,C,T,R,P,D,z,U;if(y>=M&&y>=S?(A=h,C=f,P=x,U=m,h>=0?(g=c,w=u,E=a,I=p,T=_,R=d,D=v,z=b):(g=u,w=c,E=p,I=a,T=d,R=_,D=b,z=v)):M>=S?(A=c,C=a,P=_,U=v,c>=0?(g=u,w=h,E=p,I=f,T=d,R=x,D=b,z=m):(g=h,w=u,E=f,I=p,T=x,R=d,D=m,z=b)):(A=u,C=p,P=d,U=b,u>=0?(g=h,w=c,E=f,I=a,T=x,R=_,D=m,z=v):(g=c,w=h,E=a,I=f,T=_,R=x,D=v,z=m)),A===0)return null;let L=g/A,O=w/A,G=1/A,$=E-L*C,J=I-O*C,H=T-L*P,te=R-O*P,re=D-L*U,ue=z-O*U,se=re*te-ue*H,ye=$*ue-J*re,ne=H*J-te*$;if(s){if(se<0||ye<0||ne<0)return null}else if((se<0||ye<0||ne<0)&&(se>0||ye>0||ne>0))return null;let j=se+ye+ne;if(j===0)return null;let ge=G*(se*C+ye*P+ne*U);return(j>0?ge<0:ge>0)?null:this.at(ge/j,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rl=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yf=new at,ur=new Ko,il=new ri,Zf=new V,sl=new V,rl=new V,ol=new V,Uh=new V,al=new V,$f=new V,ll=new V,tt=class extends tn{constructor(e=new bt,t=new Rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){al.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=l[h],f=r[h];u!==0&&(Uh.fromBufferAttribute(f,e),o?al.addScaledVector(Uh,u):al.addScaledVector(Uh.sub(t),u))}t.add(al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),ur.copy(e.ray).recast(e.near),!(il.containsPoint(ur.origin)===!1&&(ur.intersectSphere(il,Zf)===null||ur.origin.distanceToSquared(Zf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),ur.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,a=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,_=a.length;x<_;x++){let d=a[x],m=o[d.materialIndex],v=Math.max(d.start,p.start),b=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let y=v,M=b;y<M;y+=3){let S=l.getX(y),g=l.getX(y+1),w=l.getX(y+2);s=cl(this,m,e,n,c,u,f,S,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let d=x,m=_;d<m;d+=3){let v=l.getX(d),b=l.getX(d+1),y=l.getX(d+2);s=cl(this,o,e,n,c,u,f,v,b,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let x=0,_=a.length;x<_;x++){let d=a[x],m=o[d.materialIndex],v=Math.max(d.start,p.start),b=Math.min(h.count,Math.min(d.start+d.count,p.start+p.count));for(let y=v,M=b;y<M;y+=3){let S=y,g=y+1,w=y+2;s=cl(this,m,e,n,c,u,f,S,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(h.count,p.start+p.count);for(let d=x,m=_;d<m;d+=3){let v=d,b=d+1,y=d+2;s=cl(this,o,e,n,c,u,f,v,b,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function y1(i,e,t,n,s,r,o,l){let h;if(e.side===Bn?h=n.intersectTriangle(o,r,s,!0,l):h=n.intersectTriangle(s,r,o,e.side===Gi,l),h===null)return null;ll.copy(l),ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ll);return c<t.near||c>t.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,e,t,n,s,r,o,l,h,c){i.getVertexPosition(l,sl),i.getVertexPosition(h,rl),i.getVertexPosition(c,ol);let u=y1(i,e,t,n,sl,rl,ol,$f);if(u){let f=new V;Vs.getBarycoord($f,sl,rl,ol,f),s&&(u.uv=Vs.getInterpolatedAttribute(s,l,h,c,f,new je)),r&&(u.uv1=Vs.getInterpolatedAttribute(r,l,h,c,f,new je)),o&&(u.normal=Vs.getInterpolatedAttribute(o,l,h,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let a={a:l,b:h,c,normal:new V,materialIndex:0};Vs.getNormal(sl,rl,ol,a.normal),u.face=a,u.barycoord=f}return u}var It=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,l,h,c=un,u=un,f,a){super(null,o,l,h,c,u,s,r,f,a),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new at,jf=new at,hl=[],Jf=new Kt,_1=new at,zo=new tt,Uo=new ri,Bi=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Jf.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Uo.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),e.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),jf.multiplyMatrices(n,Wr),zo.matrixWorld=jf,zo.raycast(e,hl);for(let o=0,l=hl.length;o<l;o++){let h=hl[o];h.instanceId=r,h.object=this,t.push(h)}hl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new It(new Float32Array(s*this.count),s,this.count,nn,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fr=new ri,b1=new je(.5,.5),ul=new V,Vi=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],h=r[2],c=r[3],u=r[4],f=r[5],a=r[6],p=r[7],x=r[8],_=r[9],d=r[10],m=r[11],v=r[12],b=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,p-u,m-x,M-v).normalize(),s[1].setComponents(c+o,p+u,m+x,M+v).normalize(),s[2].setComponents(c+l,p+f,m+_,M+b).normalize(),s[3].setComponents(c-l,p-f,m-_,M-b).normalize(),n)s[4].setComponents(h,a,d,y).normalize(),s[5].setComponents(c-h,p-a,m-d,M-y).normalize();else if(s[4].setComponents(c-h,p-a,m-d,M-y).normalize(),t===fi)s[5].setComponents(c+h,p+a,m+d,M+y).normalize();else if(t===jr)s[5].setComponents(h,a,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);let t=b1.distanceTo(e.center);return fr.radius=.7071067811865476+t,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new at,Il=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(Kf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Pl=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qf=new at,qh=new Ko,fl=new ri,dl=new V,Qo=class extends tn{constructor(e=new bt,t=new Pl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;Qf.copy(s).invert(),qh.copy(e.ray).applyMatrix4(Qf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=n.index,f=n.attributes.position;if(c!==null){let a=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=a,_=p;x<_;x++){let d=c.getX(x);dl.fromBufferAttribute(f,d),ed(dl,d,h,s,e,t,this)}}else{let a=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=a,_=p;x<_;x++)dl.fromBufferAttribute(f,x),ed(dl,x,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ed(i,e,t,n,s,r,o){let l=qh.distanceSqToPoint(i);if(l<t){let h=new V;qh.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ea=class extends Jt{constructor(e=[],t=mr,n,s,r,o,l,h,c,u){super(e,t,n,s,r,o,l,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var On=class extends Jt{constructor(e,t,n=ai,s,r,o,l=un,h=un,c,u=xs,f=1){if(u!==xs&&u!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let a={width:e,height:t,depth:f};super(a,s,r,o,l,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ta=class extends On{constructor(e,t=ai,n=mr,s,r,o=un,l=un,h,c=xs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,h,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},na=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},io=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],f=[],a=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function x(_,d,m,v,b,y,M,S,g,w,A){let E=y/g,I=M/w,C=y/2,T=M/2,R=S/2,P=g+1,D=w+1,z=0,U=0,L=new V;for(let O=0;O<D;O++){let G=O*I-T;for(let $=0;$<P;$++){let J=$*E-C;L[_]=J*v,L[d]=G*b,L[m]=R,c.push(L.x,L.y,L.z),L[_]=0,L[d]=0,L[m]=S>0?1:-1,u.push(L.x,L.y,L.z),f.push($/g),f.push(1-O/w),z+=1}}for(let O=0;O<w;O++)for(let G=0;G<g;G++){let $=a+G+P*O,J=a+G+P*(O+1),H=a+(G+1)+P*(O+1),te=a+(G+1)+P*O;h.push($,J,te),h.push(J,H,te),U+=6}l.addGroup(p,U,A),p+=U,a+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ll=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let b=new V,y=new V,M=new V;for(let S=0;S<t.length;S+=3)p(t[S+0],b),p(t[S+1],y),p(t[S+2],M),h(b,y,M,v)}function h(v,b,y,M){let S=M+1,g=[];for(let w=0;w<=S;w++){g[w]=[];let A=v.clone().lerp(y,w/S),E=b.clone().lerp(y,w/S),I=S-w;for(let C=0;C<=I;C++)C===0&&w===S?g[w][C]=A:g[w][C]=A.clone().lerp(E,C/I)}for(let w=0;w<S;w++)for(let A=0;A<2*(S-w)-1;A++){let E=Math.floor(A/2);A%2===0?(a(g[w][E+1]),a(g[w+1][E]),a(g[w][E])):(a(g[w][E+1]),a(g[w+1][E+1]),a(g[w+1][E]))}}function c(v){let b=new V;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let v=new V;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=d(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;o.push(y,1-M)}x(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],M=o[v+4],S=Math.max(b,y,M),g=Math.min(b,y,M);S>.9&&g<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function a(v){r.push(v.x,v.y,v.z)}function p(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function x(){let v=new V,b=new V,y=new V,M=new V,S=new je,g=new je,w=new je;for(let A=0,E=0;A<r.length;A+=9,E+=6){v.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),S.set(o[E+0],o[E+1]),g.set(o[E+2],o[E+3]),w.set(o[E+4],o[E+5]),M.copy(v).add(b).add(y).divideScalar(3);let I=d(M);_(S,E+0,v,I),_(g,E+2,b,I),_(w,E+4,y,I)}}function _(v,b,y,M){M<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=M/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Dl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,h=r-1,c;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],a=n[s+1]-u,p=(o-u)/a;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),h=t||(o.isVector2?new je:new V);return h.copy(l).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],l=new V,h=new at;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),a=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),a<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(l,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(h.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function wu(){let i=0,e=0,t=0,n=0;function s(r,o,l,h){i=r,e=l,t=-3*r+3*o-2*l-h,n=2*r-2*o+l+h}return{initCatmullRom:function(r,o,l,h,c){s(o,l,c*(l-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,l,h,c,u,f){let a=(o-r)/c-(l-r)/(c+u)+(l-o)/u,p=(l-o)/u-(h-o)/(u+f)+(h-l)/f;a*=u,p*=u,s(o,l,a,p)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var td=new V,nd=new V,kh=new wu,Oh=new wu,Bh=new wu,vs=class extends Dl{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),h=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(nd.subVectors(s[0],s[1]).add(s[0]),c=nd);let f=s[l%r],a=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=td),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(a),p),d=Math.pow(a.distanceToSquared(u),p);_<1e-4&&(_=1),x<1e-4&&(x=_),d<1e-4&&(d=_),kh.initNonuniformCatmullRom(c.x,f.x,a.x,u.x,x,_,d),Oh.initNonuniformCatmullRom(c.y,f.y,a.y,u.y,x,_,d),Bh.initNonuniformCatmullRom(c.z,f.z,a.z,u.z,x,_,d)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,f.x,a.x,u.x,this.tension),Oh.initCatmullRom(c.y,f.y,a.y,u.y,this.tension),Bh.initCatmullRom(c.z,f.z,a.z,u.z,this.tension));return n.set(kh.calc(h),Oh.calc(h),Bh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var ia=class i extends Ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Et=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),h=Math.floor(s),c=l+1,u=h+1,f=e/l,a=t/h,p=[],x=[],_=[],d=[];for(let m=0;m<u;m++){let v=m*a-o;for(let b=0;b<c;b++){let y=b*f-r;x.push(y,-v,0),_.push(0,0,1),d.push(b/l),d.push(1-m/h)}}for(let m=0;m<h;m++)for(let v=0;v<l;v++){let b=v+c*m,y=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;p.push(b,y,S),p.push(y,M,S)}this.setIndex(p),this.setAttribute("position",new st(x,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(id(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function M1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Gd={clone:xr,merge:Ln},w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=S1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=M1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nl=class extends nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sa=class extends Oi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ra=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fl=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],h=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Wh:r=e,l=2*t-n;break;case Xh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Wh:o=e,h=2*n-t;break;case Xh:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=this._offsetPrev,f=this._offsetNext,a=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),_=x*x,d=_*x,m=-a*d+2*a*_-a*x,v=(1+a)*d+(-1.5-2*a)*_+(-.5+a)*x+1,b=(-1-p)*d+(1.5+p)*_+.5*x,y=p*d-p*_;for(let M=0;M!==l;++M)r[M]=m*o[u+M]+v*o[c+M]+b*o[h+M]+y*o[f+M];return r}},kl=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=(n-t)/(s-t),f=1-u;for(let a=0;a!==l;++a)r[a]=o[c+a]*f+o[h+a]*u;return r}},Ol=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bl=class extends Hs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(s-t),_=1-x;for(let d=0;d!==l;++d)r[d]=o[c+d]*_+o[h+d]*x;return r}let a=l*2,p=e-1;for(let x=0;x!==l;++x){let _=o[c+x],d=o[h+x],m=p*a+x*2,v=f[m],b=f[m+1],y=e*a+x*2,M=u[y],S=u[y+1],g=A1(n,t,v,M,s);r[x]=Hd(g,_,b,S,d)}return r}};function Hd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function T1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function A1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=Hd(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let h=T1(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pl(e.settings)&&(n.settings={inTangents:Xr(e.settings.inTangents,Array),outTangents:Xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break;case Gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pl(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pl(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){it("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(o!==null&&o>h){it("KeyframeTrack: Out of order keys.",this,l,h,o),e=!1;break}o=h}if(s!==void 0&&k0(s))for(let l=0,h=s.length;l!==h;++l){let c=s[l];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,o=1;for(let l=1;l<r;++l){let h=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)h=!0;else{let f=l*n,a=f-n,p=f+n;for(let x=0;x!==n;++x){let _=t[f+x];if(_!==t[a+x]||_!==t[p+x]){h=!0;break}}}if(h){if(l!==o){e[o]=e[l];let f=l*n,a=o*n;for(let p=0;p!==n;++p)t[a+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Tl;var Ws=class extends oi{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Vo;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="color";var Gl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="number";var Hl=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)fn.slerpFlat(r,0,o,c-l,o,c,h);return r}},oa=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends oi{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Vo;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,a=c.length;f<a;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wd=new Xl,ql=class{constructor(e){this.manager=e!==void 0?e:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},la=class extends aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vh=new at,od=new V,ad=new V,Yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===jr||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ml=new V,gl=new fn,zi=new V,ca=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ml,gl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ml,gl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new V,ld=new je,cd=new je,vn=class extends ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ys=class extends ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,h=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Yl{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qt=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qr=-90,Yr=1,so=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(qr,Yr,e,t);s.layers=this.layers,this.add(s);let r=new vn(qr,Yr,e,t);r.layers=this.layers,this.add(r);let o=new vn(qr,Yr,e,t);o.layers=this.layers,this.add(o);let l=new vn(qr,Yr,e,t);l.layers=this.layers,this.add(l);let h=new vn(qr,Yr,e,t);h.layers=this.layers,this.add(h);let c=new vn(qr,Yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,h]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,h,c,u]=this.children,f=e.getRenderTarget(),a=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,a,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Zl=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tu="\\[\\]\\.:\\/",E1=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",C1="[^"+Tu.replace("\\.","")+"]",R1=/((?:WC+[\/:])*)/.source.replace("WC",Au),I1=/(WCOD+)?/.source.replace("WCOD",C1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),L1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),D1=new RegExp("^"+R1+I1+P1+L1+"$"),N1=["material","materials","bones","map"],Zh=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(e){let t=D1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);N1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Zh;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var yn=class extends Cl{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var $h=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Eu(i,e,t,n){let s=F1(n);switch(t){case du:return i*e;case nn:return i*e/s.components*s.byteLength;case ic:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case sc:return i*e*2/s.components*s.byteLength;case pu:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case rc:return i*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:case cc:return Math.max(i,16)*Math.max(e,8)/4;case oc:case lc:return Math.max(i,8)*Math.max(e,8)/2;case hc:case uc:case dc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case va:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ya:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F1(i){switch(i){case Rn:case cu:return{byteLength:1,components:1};case co:case hu:case _n:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case ai:case ec:case In:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U1(i){let e=new WeakMap;function t(l,h){let c=l.array,u=l.usage,f=c.byteLength,a=i.createBuffer();i.bindBuffer(h,a),i.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:a,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let a=0;for(let p=1;p<f.length;p++){let x=f[a],_=f[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++a,f[a]=_)}f.length=a+1;for(let p=0,x=f.length;p<x;p++){let _=f[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:o}}var k1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O1=`#ifdef USE_ALPHAHASH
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
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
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
#endif`,X1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q1=`#ifdef USE_BATCHING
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
#endif`,Y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J1=`#ifdef USE_IRIDESCENCE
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
#endif`,K1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,zg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform float backgroundBlurriness;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define MATCAP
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
}`,nv=`#define MATCAP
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
}`,iv=`#define NORMAL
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
}`,sv=`#define NORMAL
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
}`,rv=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,av=`#define STANDARD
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
}`,lv=`#define STANDARD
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
}`,cv=`#define TOON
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
}`,hv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 color;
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
}`,mv=`uniform float rotation;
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
}`,gv=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:k1,alphahash_pars_fragment:O1,alphamap_fragment:B1,alphamap_pars_fragment:V1,alphatest_fragment:G1,alphatest_pars_fragment:H1,aomap_fragment:W1,aomap_pars_fragment:X1,batching_pars_vertex:q1,batching_vertex:Y1,begin_vertex:Z1,beginnormal_vertex:$1,bsdfs:j1,iridescence_fragment:J1,bumpmap_pars_fragment:K1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:og,common:ag,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:hg,emissivemap_fragment:ug,emissivemap_pars_fragment:fg,colorspace_fragment:dg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:xg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Rg,envmap_vertex:yg,fog_vertex:_g,fog_pars_vertex:bg,fog_fragment:Mg,fog_pars_fragment:wg,gradientmap_pars_fragment:Sg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Eg,lights_pars_begin:Cg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Pg,lights_phong_fragment:Lg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Fg,lights_fragment_begin:zg,lights_fragment_maps:Ug,lights_fragment_end:kg,lightprobes_pars_fragment:Og,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Hg,map_fragment:Wg,map_pars_fragment:Xg,map_particle_fragment:qg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:$g,morphinstance_vertex:jg,morphcolor_vertex:Jg,morphnormal_vertex:Kg,morphtarget_pars_vertex:Qg,morphtarget_vertex:ex,normal_fragment_begin:tx,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:fx,premultiplied_alpha_fragment:dx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:_x,shadowmap_vertex:bx,shadowmask_pars_fragment:Mx,skinbase_vertex:wx,skinning_pars_vertex:Sx,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Ex,specularmap_pars_fragment:Cx,tonemapping_fragment:Rx,tonemapping_pars_fragment:Ix,transmission_fragment:Px,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Nx,uv_vertex:Fx,worldpos_vertex:zx,background_vert:Ux,background_frag:kx,backgroundCube_vert:Ox,backgroundCube_frag:Bx,cube_vert:Vx,cube_frag:Gx,depth_vert:Hx,depth_frag:Wx,distance_vert:Xx,distance_frag:qx,equirect_vert:Yx,equirect_frag:Zx,linedashed_vert:$x,linedashed_frag:jx,meshbasic_vert:Jx,meshbasic_frag:Kx,meshlambert_vert:Qx,meshlambert_frag:ev,meshmatcap_vert:tv,meshmatcap_frag:nv,meshnormal_vert:iv,meshnormal_frag:sv,meshphong_vert:rv,meshphong_frag:ov,meshphysical_vert:av,meshphysical_frag:lv,meshtoon_vert:cv,meshtoon_frag:hv,points_vert:uv,points_frag:fv,shadow_vert:dv,shadow_frag:pv,sprite_vert:mv,sprite_frag:gv},ke={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Yi={basic:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Ln([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Ln([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Ln([ke.points,ke.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Ln([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Ln([ke.common,ke.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Ln([ke.sprite,ke.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Ln([ke.common,ke.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Ln([ke.lights,ke.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Yi.physical={uniforms:Ln([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Uc={r:0,b:0,g:0},xv=new at,dp=new rt;dp.set(-1,0,0,0,1,0,0,0,1);function vv(i,e,t,n,s,r){let o=new Ze(0),l=s===!0?0:1,h,c,u=null,f=0,a=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function x(v){let b=!1,y=p(v);y===null?d(o,l):y&&y.isColor&&(d(y,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,b){let y=p(b);y&&y.isCubeTexture?(c===void 0&&(c=new tt(new io(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:xr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dp),c.material.toneMapped=yt.getTransfer(y.colorSpace)!==Tt,(u!==y||f!==y.version||a!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,a=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new tt(new Et(2,2),new nt({name:"BackgroundMaterial",uniforms:xr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=yt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||a!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,a=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function d(v,b){v.getRGB(Uc,Su(i)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:x,addToRenderList:_,dispose:m}}function yv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=a(null),r=s,o=!1;function l(I,C,T,R,P){let D=!1,z=f(I,R,T,C);r!==z&&(r=z,c(r.object)),D=p(I,R,T,P),D&&x(I,R,T,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(I,C,T,R),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function h(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,C,T,R){let P=R.wireframe===!0,D=n[C.id];D===void 0&&(D={},n[C.id]=D);let z=I.isInstancedMesh===!0?I.id:0,U=D[z];U===void 0&&(U={},D[z]=U);let L=U[T.id];L===void 0&&(L={},U[T.id]=L);let O=L[P];return O===void 0&&(O=a(h()),L[P]=O),O}function a(I){let C=[],T=[],R=[];for(let P=0;P<t;P++)C[P]=0,T[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:T,attributeDivisors:R,object:I,attributes:{},index:null}}function p(I,C,T,R){let P=r.attributes,D=C.attributes,z=0,U=T.getAttributes();for(let L in U)if(U[L].location>=0){let G=P[L],$=D[L];if($===void 0&&(L==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),L==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),G===void 0||G.attribute!==$||$&&G.data!==$.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function x(I,C,T,R){let P={},D=C.attributes,z=0,U=T.getAttributes();for(let L in U)if(U[L].location>=0){let G=D[L];G===void 0&&(L==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),L==="instanceColor"&&I.instanceColor&&(G=I.instanceColor));let $={};$.attribute=G,G&&G.data&&($.data=G.data),P[L]=$,z++}r.attributes=P,r.attributesNum=z,r.index=R}function _(){let I=r.newAttributes;for(let C=0,T=I.length;C<T;C++)I[C]=0}function d(I){m(I,0)}function m(I,C){let T=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;T[I]=1,R[I]===0&&(i.enableVertexAttribArray(I),R[I]=1),P[I]!==C&&(i.vertexAttribDivisor(I,C),P[I]=C)}function v(){let I=r.newAttributes,C=r.enabledAttributes;for(let T=0,R=C.length;T<R;T++)C[T]!==I[T]&&(i.disableVertexAttribArray(T),C[T]=0)}function b(I,C,T,R,P,D,z){z===!0?i.vertexAttribIPointer(I,C,T,P,D):i.vertexAttribPointer(I,C,T,R,P,D)}function y(I,C,T,R){_();let P=R.attributes,D=T.getAttributes(),z=C.defaultAttributeValues;for(let U in D){let L=D[U];if(L.location>=0){let O=P[U];if(O===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){let G=O.normalized,$=O.itemSize,J=e.get(O);if(J===void 0)continue;let H=J.buffer,te=J.type,re=J.bytesPerElement,ue=te===i.INT||te===i.UNSIGNED_INT||O.gpuType===ec;if(O.isInterleavedBufferAttribute){let se=O.data,ye=se.isInterleavedBuffer===!0?se.stride:se.itemSize,ne=O.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let j=0;j<L.locationSize;j++)m(L.location+j,se.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let j=0;j<L.locationSize;j++)d(L.location+j);i.bindBuffer(i.ARRAY_BUFFER,H);for(let j=0;j<L.locationSize;j++)b(L.location+j,$/L.locationSize,te,G,ye*re,(ne+$/L.locationSize*j)*re,ue)}else{if(O.isInstancedBufferAttribute){for(let se=0;se<L.locationSize;se++)m(L.location+se,O.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let se=0;se<L.locationSize;se++)d(L.location+se);i.bindBuffer(i.ARRAY_BUFFER,H);for(let se=0;se<L.locationSize;se++)b(L.location+se,$/L.locationSize,te,G,$*re,$/L.locationSize*se*re,ue)}}else if(z!==void 0){let G=z[U];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(L.location,G);break;case 3:i.vertexAttrib3fv(L.location,G);break;case 4:i.vertexAttrib4fv(L.location,G);break;default:i.vertexAttrib1fv(L.location,G)}}}}v()}function M(){A();for(let I in n){let C=n[I];for(let T in C){let R=C[T];for(let P in R){let D=R[P];for(let z in D)u(D[z].object),delete D[z];delete R[P]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let C=n[I.id];for(let T in C){let R=C[T];for(let P in R){let D=R[P];for(let z in D)u(D[z].object),delete D[z];delete R[P]}}delete n[I.id]}function g(I){for(let C in n){let T=n[C];for(let R in T){let P=T[R];if(P[I.id]===void 0)continue;let D=P[I.id];for(let z in D)u(D[z].object),delete D[z];delete P[I.id]}}}function w(I){for(let C in n){let T=n[C],R=I.isInstancedMesh===!0?I.id:0,P=T[R];if(P!==void 0){for(let D in P){let z=P[D];for(let U in z)u(z[U].object),delete z[U];delete P[D]}delete T[R],Object.keys(T).length===0&&delete n[C]}}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:d,disableUnusedAttributes:v}}function _v(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function l(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let a=0;for(let p=0;p<u;p++)a+=c[p];t.update(a,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function bv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Zt&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let w=g===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Rn&&g!==In&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=h(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),a=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:a,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:S}}function Mv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ti,l=new rt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,a){let p=f.length!==0||a||n!==0||s;return s=a,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,a){t=u(f,a,0)},this.setState=function(f,a,p){let x=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!d)r?u(null):c();else{let v=r?0:n,b=v*4,y=m.clippingState||null;h.value=y,y=u(x,a,b,p);for(let M=0;M!==b;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,a,p,x){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=h.value,x!==!0||d===null){let m=p+_*4,v=a.matrixWorldInverse;l.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let b=0,y=p;b!==_;++b,y+=4)o.copy(f[b]).applyMatrix4(v,l),o.normal.toArray(d,y),d[y+3]=o.constant}h.value=d,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}var Sa=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new io(5,5,5),r=new nt({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:dr});r.uniforms.tEquirect.value=t;let o=new tt(s,r),l=t.minFilter;return t.minFilter===Yt&&(t.minFilter=pt),new so(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xd=256,wv=3,Sv=20,pp=256,mp=16,Tv=3,Av=new V,Ev=new Ze,Oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new so(1,10,null),this._boxMesh=new tt(new io(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=Av}=r,h=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,a=h.autoClearColor,p=h.autoClearDepth,x=h.autoClearStencil,_=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,_===null&&(e.background=h.getClearColor(Ev));let d=new so(n,s,u);return d.position.copy(l),d.update(h,e),h.autoClear=f,h.autoClearColor=a,h.autoClearDepth=p,h.autoClearStencil=x,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xd,_u(e))}_fromTexture(e,t){e.mapping===mr||e.mapping===lo?this._setSize(e.image.length===0?Xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qd(e,!1,!1),n=Math.log2(e)-wv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===mr||e.mapping===lo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cv(),this._integrationMaterial=Rv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Tv)r.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{let h=l>0?Math.log2(t)+.5*Math.log2(6/(pp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Iv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function qd(i,e,t){return new Sa(i,{minFilter:Yt,generateMipmaps:e,type:_n,colorSpace:Go,depthBuffer:t})}function Ta(i,e,t){return new nt({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Bn,blending:dr,depthTest:!1,depthWrite:!1})}function Cv(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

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
	`)}function Rv(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`)}function Iv(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sv}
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
	`)}function Yd(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,p=!1){return a==null?null:p?o(a):r(a)}function r(a){if(a&&a.isTexture){let p=a.mapping;if(p===Jl||p===Kl)if(e.has(a)){let x=e.get(a).texture;return l(x,a.mapping)}else{let x=a.image;if(x&&x.height>0){let _=new Sa(x.height);return _.fromEquirectangularTexture(i,a),e.set(a,_),a.addEventListener("dispose",c),l(_.texture,a.mapping)}else return null}}return a}function o(a){if(a&&a.isTexture&&a.isPMREMTexture!==!0){let p=a.mapping,x=p===Jl||p===Kl,_=p===mr||p===lo;if(x||_){let d=t.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return n===null&&(n=new Oc(i)),d=x?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let v=a.image;return x&&v&&v.height>0||_&&v&&h(v)?(n===null&&(n=new Oc(i)),d=x?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",u),d.texture):null}}}return a}function l(a,p){return p===Jl?a.mapping=mr:p===Kl&&(a.mapping=lo),a}function h(a){let p=0,x=6;for(let _=0;_<x;_++)a[_]!==void 0&&p++;return p===x}function c(a){let p=a.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(a){let p=a.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Lv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ko("WebGLRenderer: "+n+" extension not supported."),s}}}function Dv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){h(x.target)}function h(x){x.index!==null&&e.remove(x.index);for(let d in x.attributes)e.remove(x.attributes[d]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(x){let _=x.attributes;for(let d in _)e.update(_[d],i.ARRAY_BUFFER)}function f(x){let _=x.index,d=x.attributes.position,m=0;if(d===void 0)return;let v=_!==null?_.array.length:d.array.length/3-1,b=d.count>=65535?Jo:jo,y=new b(Math.ceil(v/3)*6,1),M=y.array;if(_!==null){let g=_.array;m=_.version;for(let w=0,A=0;w<v;w+=3){let E=g[w+0],I=g[w+1],C=g[w+2];M[A++]=E,M[A++]=I,M[A++]=I,M[A++]=C,M[A++]=C,M[A++]=E}}else{m=d.version;for(let g=0,w=0;g<v;g+=3){let A=g+0,E=g+1,I=g+2;M[w++]=A,M[w++]=E,M[w++]=E,M[w++]=I,M[w++]=I,M[w++]=A}}y.version=m;let S=r.get(x);S&&e.remove(S),r.set(x,y)}function a(x){let _=r.get(x);if(_){let d=x.index;d!==null&&_.version<d.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let _=s[x].deref();_!==void 0&&h(_)}}return{get:c,update:u,getWireframeAttribute:a,dispose:p}}function Nv(i,e,t){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function h(f,a){i.drawElements(n,a,r,f*o),t.update(a,n,1)}function c(f,a,p){p!==0&&(i.drawElementsInstanced(n,a,r,f*o,p),t.update(a,n,p))}function u(f,a,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,r,f,0,p);let _=0;for(let d=0;d<p;d++)_+=a[d];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=u}function Fv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zv(i,e,t){let n=new WeakMap,s=new Je;function r(o,l,h){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,a=n.get(l);if(a===void 0||a.count!==f){let A=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",A)};a!==void 0&&a.texture.dispose();let p=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let y=l.attributes.position.count*b,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*M*4*f),g=new qo(S,y,M,f);g.type=In,g.needsUpdate=!0;let w=b*4;for(let E=0;E<f;E++){let I=d[E],C=m[E],T=v[E],R=y*M*4*E;for(let P=0;P<I.count;P++){let D=P*w;p===!0&&(s.fromBufferAttribute(I,P),S[R+D+0]=s.x,S[R+D+1]=s.y,S[R+D+2]=s.z,S[R+D+3]=0),x===!0&&(s.fromBufferAttribute(C,P),S[R+D+4]=s.x,S[R+D+5]=s.y,S[R+D+6]=s.z,S[R+D+7]=0),_===!0&&(s.fromBufferAttribute(T,P),S[R+D+8]=s.x,S[R+D+9]=s.y,S[R+D+10]=s.z,S[R+D+11]=T.itemSize===4?s.w:1)}}a={count:f,texture:g,size:new je(y,M)},n.set(l,a),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=l.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",a.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",a.size)}return{update:r}}function Uv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,a=e.get(c,f);if(r.get(a)!==u&&(e.update(a),r.set(a,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return a}function l(){r=new WeakMap}function h(c){let u=c.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var kv={[tu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[su]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function Ov(i,e,t,n,s,r){let o=new Ft(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,c=null,u=new bt;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));let f=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),a=new tt(u,f),p=new ys(-1,1,1,-1,0,1),x=null,_=null,d=!1,m,v=null,b=[],y=!1;this.setSize=function(M,S){o.setSize(M,S),l!==null&&l.setSize(M,S),h!==null&&h.setSize(M,S);for(let g=0;g<b.length;g++){let w=b[g];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let S=o.width,g=o.height;b.length>0&&l===null&&(l=new Ft(S,g,{type:_n,depthBuffer:!1,stencilBuffer:!1}),h=new Ft(S,g,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(A=>A.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new On(S,g),r===!0&&(c.format=_s,c.type=gr)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let A=0;A<b.length;A++){let E=b[A];E.setSize&&E.setSize(S,g),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,S){if(d||M.toneMapping===Wi&&b.length===0)return!1;if(v=S,S!==null){let g=S.width,w=S.height;(o.width!==g||o.height!==w)&&this.setSize(g,w)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Wi,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=m,d=!0;let g=o,w=l;for(let A=0;A<b.length;A++){let E=b[A];E.enabled!==!1&&(E.render(M,w,g,S),E.needsSwap!==!1&&(g=w,w=w===l?h:l))}if(x!==M.outputColorSpace||_!==M.toneMapping){x=M.outputColorSpace,_=M.toneMapping,f.defines={},yt.getTransfer(x)===Tt&&(f.defines.SRGB_TRANSFER="");let A=kv[_];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,M.setRenderTarget(v),M.render(a,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var gp=new Jt,xp=new On(1,1),vp=new ta(1),yp=new qo,_p=new eo,bp=new ea,$d=[],jd=[],Jd=new Float32Array(16),Kd=new Float32Array(9),Qd=new Float32Array(4);function fo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$d[s];if(r===void 0&&(r=new Float32Array(s),$d[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vc(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),rn(t,n)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Kd.set(n),i.uniformMatrix3fv(this.addr,!1,Kd),rn(t,n)}}function qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Jd.set(n),i.uniformMatrix4fv(this.addr,!1,Jd),rn(t,n)}}function Yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Gc(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(xp):r=gp,t.setTexture2D(e||r,s)}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_p,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(vp):r=bp,t.setTextureCube(e||r,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yp,s)}function ry(i){switch(i){case 5126:return Bv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return $v;case 35669:case 35673:return jv;case 5125:return Jv;case 36294:return Kv;case 36295:return Qv;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function oy(i,e){i.uniform1fv(this.addr,e)}function ay(i,e){let t=fo(e,this.size,2);i.uniform2fv(this.addr,t)}function ly(i,e){let t=fo(e,this.size,3);i.uniform3fv(this.addr,t)}function cy(i,e){let t=fo(e,this.size,4);i.uniform4fv(this.addr,t)}function hy(i,e){let t=fo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uy(i,e){let t=fo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fy(i,e){let t=fo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dy(i,e){i.uniform1iv(this.addr,e)}function py(i,e){i.uniform2iv(this.addr,e)}function my(i,e){i.uniform3iv(this.addr,e)}function gy(i,e){i.uniform4iv(this.addr,e)}function xy(i,e){i.uniform1uiv(this.addr,e)}function vy(i,e){i.uniform2uiv(this.addr,e)}function yy(i,e){i.uniform3uiv(this.addr,e)}function _y(i,e){i.uniform4uiv(this.addr,e)}function by(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gc(xp):o=gp;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function My(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_p,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gc(vp):o=bp;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function Sy(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yp,r[o])}function Ty(i){switch(i){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return vy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Sy}}var Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function ep(i,e){i.seq.push(e),i.map[e.id]=e}function Ay(i,e,t){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),o=Cu.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h&&(l=l|0),c===void 0||c==="["&&o+2===s){ep(t,c===void 0?new Iu(l,i,e):new Pu(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new Lu(l),ep(t,f)),t=f}}}var uo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),h=e.getUniformLocation(t,l.name);Ay(l,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ey=37297,Cy=0;function Ry(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var np=new rt;function Iy(i){yt._getMatrix(np,yt.workingColorSpace,i);let e=`mat3( ${np.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Ho:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ip(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ry(i.getShaderSource(e),l)}else return r}function Py(i,e){let t=Iy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[tu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[su]:"ACESFilmic",[ou]:"AgX",[au]:"Neutral",[ru]:"Custom"};function Dy(i,e){let t=Ly[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new V;function Ny(){yt.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function zy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Uy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function wa(i){return i!==""}function sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(ky,Oy)}function Oy(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Du(t)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(i){return i.replace(By,Vy)}function Vy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ap(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Gy={[ua]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function Hy(i){return Gy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[lo]:"ENVMAP_MODE_REFRACTION"};function Xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[fa]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function Yy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qy[i.combine]||"ENVMAP_BLENDING_NONE"}function Zy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,h=Hy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xy(t),f=Yy(t),a=Fy(t),p=zy(r),x=s.createProgram(),_,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),d.length>0&&(d+=`
`)):(_=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),d=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Py("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),o=Du(o),o=sp(o,t),o=rp(o,t),l=Du(l),l=sp(l,t),l=rp(l,t),o=op(o),l=op(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[a,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",t.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+_+o,b=m+d+l,y=tp(s,s.VERTEX_SHADER,v),M=tp(s,s.FRAGMENT_SHADER,b);s.attachShader(x,y),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(y)||"",T=s.getShaderInfoLog(M)||"",R=I.trim(),P=C.trim(),D=T.trim(),z=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,M);else{let L=ip(s,y,"vertex"),O=ip(s,M,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+L+`
`+O)}else R!==""?et("WebGLProgram: Program Info Log:",R):(P===""||D==="")&&(U=!1);U&&(E.diagnostics={runnable:z,programLog:R,vertexShader:{log:P,prefix:_},fragmentShader:{log:D,prefix:d}})}s.deleteShader(y),s.deleteShader(M),g=new uo(s,x),w=Uy(s,x)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,Ey)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=M,this}var $y=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=$y++,this.code=e,this.usedTimes=0}};function jy(i){return i===Xi||i===va||i===ya}function Jy(i,e,t,n,s,r){let o=new Yo,l=new Nu,h=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,a={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return h.add(g),g===0?"uv":`uv${g}`}function x(g,w,A,E,I,C){let T=E.fog,R=I.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||P,D),U=a[g.type],L=n.precision;g.precision!==null&&(L=n.getMaxPrecision(g.precision),L!==g.precision&&et("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));let O=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,G=O!==void 0?O.length:0,$=0;R.morphAttributes.position!==void 0&&($=1),R.morphAttributes.normal!==void 0&&($=2),R.morphAttributes.color!==void 0&&($=3);let J,H,te,re;if(U){let Ue=Yi[U];J=Ue.vertexShader,H=Ue.fragmentShader}else{J=g.vertexShader,H=g.fragmentShader;let Ue=l.getVertexShaderStage(g),At=l.getFragmentShaderStage(g);l.update(g,Ue,At),te=Ue.id,re=At.id}let ue=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ye=I.isInstancedMesh===!0,ne=I.isBatchedMesh===!0,j=!!g.map,ge=!!g.matcap,pe=!!z,xe=pe&&z.isPMREMTexture===!0,Ae=!!g.aoMap,oe=!!g.lightMap,ze=!!g.bumpMap&&g.wireframe===!1,Pe=!!g.normalMap,Te=!!g.displacementMap,B=!!g.emissiveMap,Y=!!g.metalnessMap,ae=!!g.roughnessMap,we=g.anisotropy>0,W=g.clearcoat>0,ot=g.diffuseRoughness>0,Be=g.dispersion>0,be=g.retroreflectivity>0,me=g.iridescence>0,Qe=g.sheen>0,Le=g.transmission>0,Ve=we&&!!g.anisotropyMap,k=W&&!!g.clearcoatMap,N=W&&!!g.clearcoatNormalMap,K=W&&!!g.clearcoatRoughnessMap,ve=ot&&!!g.diffuseRoughnessMap,ce=me&&!!g.iridescenceMap,_e=me&&!!g.iridescenceThicknessMap,Ne=Qe&&!!g.sheenColorMap,he=Qe&&!!g.sheenRoughnessMap,fe=!!g.specularMap,Ce=!!g.specularColorMap,X=!!g.specularIntensityMap,de=Le&&!!g.transmissionMap,le=Le&&!!g.thicknessMap,Re=!!g.gradientMap,Se=!!g.alphaMap,Ee=g.alphaTest>0,Ye=!!g.alphaHash,ut=!!g.extensions,Me=Wi;g.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Ke=xe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ht={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:J,fragmentShader:H,defines:g.defines,customVertexShaderID:te,customFragmentShaderID:re,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:ne,batchingColor:ne&&I._colorsTexture!==null,instancing:ye,instancingColor:ye&&I.instanceColor!==null,instancingMorph:ye&&I.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:j,matcap:ge,envMap:pe,envMapMode:pe&&z.mapping,envMapPMREM:xe,envMapMaxLod:xe?Ke.length-1:null,envMapSize:xe?Ke[0].width:null,aoMap:Ae,lightMap:oe,bumpMap:ze,normalMap:Pe,displacementMap:Te,emissiveMap:B,normalMapObjectSpace:Pe&&g.normalMapType===Id,normalMapTangentSpace:Pe&&g.normalMapType===_a,packedNormalMap:Pe&&g.normalMapType===_a&&jy(g.normalMap.format),metalnessMap:Y,roughnessMap:ae,anisotropy:we,anisotropyMap:Ve,clearcoat:W,clearcoatMap:k,clearcoatNormalMap:N,clearcoatRoughnessMap:K,diffuseRoughness:ot,diffuseRoughnessMap:ve,dispersion:Be,retroreflection:be,iridescence:me,iridescenceMap:ce,iridescenceThicknessMap:_e,sheen:Qe,sheenColorMap:Ne,sheenRoughnessMap:he,specularMap:fe,specularColorMap:Ce,specularIntensityMap:X,transmission:Le,transmissionMap:de,thicknessMap:le,gradientMap:Re,opaque:g.transparent===!1&&g.blending===qs&&g.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ee,alphaHash:Ye,combine:g.combine,mapUv:j&&p(g.map.channel),aoMapUv:Ae&&p(g.aoMap.channel),lightMapUv:oe&&p(g.lightMap.channel),bumpMapUv:ze&&p(g.bumpMap.channel),normalMapUv:Pe&&p(g.normalMap.channel),displacementMapUv:Te&&p(g.displacementMap.channel),emissiveMapUv:B&&p(g.emissiveMap.channel),metalnessMapUv:Y&&p(g.metalnessMap.channel),roughnessMapUv:ae&&p(g.roughnessMap.channel),anisotropyMapUv:Ve&&p(g.anisotropyMap.channel),clearcoatMapUv:k&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:N&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(g.sheenRoughnessMap.channel),specularMapUv:fe&&p(g.specularMap.channel),specularColorMapUv:Ce&&p(g.specularColorMap.channel),specularIntensityMapUv:X&&p(g.specularIntensityMap.channel),transmissionMapUv:de&&p(g.transmissionMap.channel),thicknessMapUv:le&&p(g.thicknessMap.channel),alphaMapUv:Se&&p(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Pe||we),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(j||Se),fog:!!T,useFog:g.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&Pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:$,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:C.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:j&&g.map.isVideoTexture===!0&&yt.getTransfer(g.map.colorSpace)===Tt,decodeVideoTextureEmissive:B&&g.emissiveMap.isVideoTexture===!0&&yt.getTransfer(g.emissiveMap.colorSpace)===Tt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gt,flipSided:g.side===Bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ut&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&g.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ht.vertexUv1s=h.has(1),ht.vertexUv2s=h.has(2),ht.vertexUv3s=h.has(3),h.clear(),ht}function _(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)w.push(A),w.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(d(w,g),m(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function d(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let w=a[g.type],A;if(w){let E=Yi[w];A=Gd.clone(E.uniforms)}else A=g.uniforms;return A}function b(g,w){let A=u.get(w);return A!==void 0?++A.usedTimes:(A=new Zy(i,w,g,s),c.push(A),u.set(w,A)),A}function y(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function M(g){l.remove(g)}function S(){l.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:S}}function Ky(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,h){i.get(o)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(a){let p=0;return a.isInstancedMesh&&(p+=2),a.isSkinnedMesh&&(p+=1),p}function l(a,p,x,_,d,m){let v=i[e];return v===void 0?(v={id:a.id,object:a,geometry:p,material:x,materialVariant:o(a),groupOrder:_,renderOrder:a.renderOrder,z:d,group:m},i[e]=v):(v.id=a.id,v.object=a,v.geometry=p,v.material=x,v.materialVariant=o(a),v.groupOrder=_,v.renderOrder=a.renderOrder,v.z=d,v.group=m),e++,v}function h(a,p,x,_,d,m,v){v.reversedDepth===!0&&(d=-d);let b=l(a,p,x,_,d,m);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):t.push(b)}function c(a,p,x,_,d,m){let v=l(a,p,x,_,d,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function u(a,p){t.length>1&&t.sort(a||Qy),n.length>1&&n.sort(p||lp),s.length>1&&s.sort(p||lp)}function f(){for(let a=e,p=i.length;a<p;a++){let x=i[a];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:f,sort:u}}function e2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new cp,i.set(n,[o])):s>=r.length?(o=new cp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function t2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ze};break;case"SpotLight":t={position:new V,direction:new V,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function n2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i2=0;function s2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r2(i){let e=new t2,t=n2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new at,o=new at;function l(c){let u=0,f=0,a=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,x=0,_=0,d=0,m=0,v=0,b=0,y=0,M=0,S=0,g=0,w=0,A=0,E=0;c.sort(s2);for(let C=0,T=c.length;C<T;C++){let R=c[C],P=R.color,D=R.intensity,z=R.distance,U=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Xi?U=R.shadow.map.texture:U=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=P.r*D,f+=P.g*D,a+=P.b*D;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],D);E++}else if(R.isSunLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,G=t.get(R);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[x]=G,n.sunShadowMap[x]=U;let $=O.getViewportCount();for(let J=0;J<$;J++)n.sunShadowMatrix[_+J]=O.getMatrix(J),n.sunShadowCascade[_+J]=O._cascadeData[J];_+=$,x++}n.sun[p]=L,p++}else if(R.isDirectionalLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,G=t.get(R);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=L,d++}else if(R.isSpotLight){let L=e.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(P).multiplyScalar(D),L.distance=z,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[v]=L;let O=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,O.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=O.matrix,R.castShadow){let G=t.get(R);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=U,g++}v++}else if(R.isRectAreaLight){let L=e.get(R);L.color.copy(P).multiplyScalar(D),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=L,b++}else if(R.isPointLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let O=R.shadow,G=t.get(R);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=L,m++}else if(R.isHemisphereLight){let L=e.get(R);L.skyColor.copy(R.color).multiplyScalar(D),L.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[y]=L,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=a;let I=n.hash;(I.sunLength!==p||I.directionalLength!==d||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==g||I.numSpotMaps!==w||I.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=d,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,I.sunLength=p,I.directionalLength=d,I.pointLength=m,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=g,I.numSpotMaps=w,I.numLightProbes=E,n.version=i2++)}function h(c,u){let f=0,a=0,p=0,x=0,_=0,d=0,m=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let M=n.directional[a];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),a++}else if(y.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),x++}else if(y.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let M=n.hemi[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),d++}}}return{setup:l,setupView:h,state:n}}function hp(i){let e=new r2(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function h(){e.setup(t),s.sort((f,a)=>f.priority-a.priority||f.id-a.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:l}}function o2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new hp(i),e.set(s,[l])):r>=o.length?(l=new hp(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l2=`uniform sampler2D shadow_pass;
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
}`,c2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],h2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],up=new at,Ma=new V,Ru=new V;function u2(i,e,t){let n=new Vi,s=new je,r=new je,o=new Je,l=new Fl,h=new zl,c={},u=t.maxTextureSize,f={[Gi]:Bn,[Bn]:Gi,[gt]:gt},a=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:a2,fragmentShader:l2}),p=a.clone();p.defines.HORIZONTAL_PASS=1;let x=new bt;x.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(x,a),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let m=this.type;this.render=function(S,g,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===fd&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(dr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let T=m!==this.type;T&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(P=>P.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,P=S.length;R<P;R++){let D=S[R],z=D.shadow;if(z===void 0){et("WebGLShadowMap:",D,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let U=z.getFrameExtents();s.multiply(U),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,z.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=L,z.map===null||T===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ro){if(D.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ft(s.x,s.y,{format:Xi,type:_n,minFilter:pt,magFilter:pt,generateMipmaps:!1}),z.map.texture.name=D.name+".shadowMap",z.map.depthTexture=new On(s.x,s.y,In),z.map.depthTexture.name=D.name+".shadowMapDepth",z.map.depthTexture.format=xs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un}else D.isPointLight?(z.map=new Sa(s.x),z.map.depthTexture=new ta(s.x,ai)):(z.map=new Ft(s.x,s.y),z.map.depthTexture=new On(s.x,s.y,ai)),z.map.depthTexture.name=D.name+".shadowMap",z.map.depthTexture.format=xs,this.type===ua?(z.map.depthTexture.compareFunction=L?mu:ba,z.map.depthTexture.minFilter=pt,z.map.depthTexture.magFilter=pt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let O=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();D.isPointLight!==!0&&z.updateMatrices(D,w);let G=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let $=0;$<O;$++){let J=z.getCamera($);if(D.isPointLight){let H=z.camera,te=z.matrix,re=D.distance||H.far;re!==H.far&&(H.far=re,H.updateProjectionMatrix()),Ma.setFromMatrixPosition(D.matrixWorld),H.position.copy(Ma),Ru.copy(H.position),Ru.add(c2[$]),H.up.copy(h2[$]),H.lookAt(Ru),H.updateMatrixWorld(),te.makeTranslation(-Ma.x,-Ma.y,-Ma.z),up.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(up,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,$),i.clear();else{$===0&&(i.setRenderTarget(z.map),i.clear());let H=z.getViewport($);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),C.viewport(o)}n=z.getFrustum($),y(g,w,J,D,G,this.type)}z.isPointLightShadow!==!0&&this.type===ro&&v(z,w),z.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(A,E,I)};function v(S,g){let w=e.update(_);a.defines.VSM_SAMPLES!==S.blurSamples&&(a.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,a.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ft(s.x,s.y,{format:Xi,type:_n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),a.uniforms.shadow_pass.value=S.map.depthTexture,a.uniforms.resolution.value.set(S.map.width,S.map.height),a.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,w,a,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,w,p,_,null)}function b(S,g,w,A){let E=null,I=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?h:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=E.uuid,T=g.uuid,R=c[C];R===void 0&&(R={},c[C]=R);let P=R[T];P===void 0&&(P=E.clone(),R[T]=P,g.addEventListener("dispose",M)),E=P}if(E.visible=g.visible,E.wireframe=g.wireframe,A===ro?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=w}return E}function y(S,g,w,A,E,I){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ro)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let R=e.update(S),P=S.material;if(Array.isArray(P)){let D=R.groups;for(let z=0,U=D.length;z<U;z++){let L=D[z],O=P[L.materialIndex];if(O&&O.visible){let G=b(S,O,A,I);S.onBeforeShadow(i,S,g,w,R,G,L),i.renderBufferDirect(w,null,R,G,S,L),S.onAfterShadow(i,S,g,w,R,G,L)}}}else if(P.visible){let D=b(S,P,A,I);S.onBeforeShadow(i,S,g,w,R,D,null),i.renderBufferDirect(w,null,R,D,S,null),S.onAfterShadow(i,S,g,w,R,D,null)}}let T=S.children;for(let R=0,P=T.length;R<P;R++)y(T[R],g,w,A,E,I)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let A=c[w],E=S.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function f2(i,e){function t(){let X=!1,de=new Je,le=null,Re=new Je(0,0,0,0);return{setMask:function(Se){le!==Se&&!X&&(i.colorMask(Se,Se,Se,Se),le=Se)},setLocked:function(Se){X=Se},setClear:function(Se,Ee,Ye,ut,Me){Me===!0&&(Se*=ut,Ee*=ut,Ye*=ut),de.set(Se,Ee,Ye,ut),Re.equals(de)===!1&&(i.clearColor(Se,Ee,Ye,ut),Re.copy(de))},reset:function(){X=!1,le=null,Re.set(-1,0,0,0)}}}function n(){let X=!1,de=!1,le=null,Re=null,Se=null;return{setReversed:function(Ee){if(de!==Ee){let Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),de=Ee;let ut=Se;Se=null,this.setClear(ut)}},getReversed:function(){return de},setTest:function(Ee){Ee?se(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Ee){le!==Ee&&!X&&(i.depthMask(Ee),le=Ee)},setFunc:function(Ee){if(de&&(Ee=Bd[Ee]),Re!==Ee){switch(Ee){case yl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case $r:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ee}},setLocked:function(Ee){X=Ee},setClear:function(Ee){Se!==Ee&&(Se=Ee,de&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){X=!1,le=null,Re=null,Se=null,de=!1}}}function s(){let X=!1,de=null,le=null,Re=null,Se=null,Ee=null,Ye=null,ut=null,Me=null;return{setTest:function(Ke){X||(Ke?se(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Ke){de!==Ke&&!X&&(i.stencilMask(Ke),de=Ke)},setFunc:function(Ke,ht,Ue){(le!==Ke||Re!==ht||Se!==Ue)&&(i.stencilFunc(Ke,ht,Ue),le=Ke,Re=ht,Se=Ue)},setOp:function(Ke,ht,Ue){(Ee!==Ke||Ye!==ht||ut!==Ue)&&(i.stencilOp(Ke,ht,Ue),Ee=Ke,Ye=ht,ut=Ue)},setLocked:function(Ke){X=Ke},setClear:function(Ke){Me!==Ke&&(i.clearStencil(Ke),Me=Ke)},reset:function(){X=!1,de=null,le=null,Re=null,Se=null,Ee=null,Ye=null,ut=null,Me=null}}}let r=new t,o=new n,l=new s,h={},c=new WeakMap,u={},f={},a={},p=new WeakMap,x=[],_=null,d=!1,m=null,v=null,b=null,y=null,M=null,S=null,g=null,w=new Ze(0,0,0),A=0,E=!1,I=null,C=null,T=null,R=null,P=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,U=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(L)[1]),z=U>=1):L.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),z=U>=2);let O=null,G={},$=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),H=new Je().fromArray($),te=new Je().fromArray(J);function re(X,de,le,Re){let Se=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(X,Ee),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<le;Ye++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(de+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ee}let ue={};ue[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),se(i.DEPTH_TEST),o.setFunc(Gs),ze(!1),Pe(jh),se(i.CULL_FACE),Ae(dr);function se(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function ye(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function ne(X,de){return a[X]!==de?(i.bindFramebuffer(X,de),a[X]=de,X===i.DRAW_FRAMEBUFFER&&(a[i.FRAMEBUFFER]=de),X===i.FRAMEBUFFER&&(a[i.DRAW_FRAMEBUFFER]=de),!0):!1}function j(X,de){let le=x,Re=!1;if(X){le=p.get(de),le===void 0&&(le=[],p.set(de,le));let Se=X.textures;if(le.length!==Se.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ye=Se.length;Ee<Ye;Ee++)le[Ee]=i.COLOR_ATTACHMENT0+Ee;le.length=Se.length,Re=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Re=!0);Re&&i.drawBuffers(le)}function ge(X){return _!==X?(i.useProgram(X),_=X,!0):!1}let pe={[pr]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};pe[md]=i.MIN,pe[gd]=i.MAX;let xe={[Ys]:i.ZERO,[ao]:i.ONE,[xd]:i.SRC_COLOR,[Qh]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[$l]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[eu]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[jl]:i.ONE_MINUS_DST_ALPHA,[Md]:i.CONSTANT_COLOR,[wd]:i.ONE_MINUS_CONSTANT_COLOR,[Sd]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(X,de,le,Re,Se,Ee,Ye,ut,Me,Ke){if(X===dr){d===!0&&(ye(i.BLEND),d=!1);return}if(d===!1&&(se(i.BLEND),d=!0),X!==oo){if(X!==m||Ke!==E){if((v!==pr||M!==pr)&&(i.blendEquation(i.FUNC_ADD),v=pr,M=pr),Ke)switch(X){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hi:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",X);break}else switch(X){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jh:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",X);break}b=null,y=null,S=null,g=null,w.set(0,0,0),A=0,m=X,E=Ke}return}Se=Se||de,Ee=Ee||le,Ye=Ye||Re,(de!==v||Se!==M)&&(i.blendEquationSeparate(pe[de],pe[Se]),v=de,M=Se),(le!==b||Re!==y||Ee!==S||Ye!==g)&&(i.blendFuncSeparate(xe[le],xe[Re],xe[Ee],xe[Ye]),b=le,y=Re,S=Ee,g=Ye),(ut.equals(w)===!1||Me!==A)&&(i.blendColor(ut.r,ut.g,ut.b,Me),w.copy(ut),A=Me),m=X,E=!1}function oe(X,de){X.side===gt?ye(i.CULL_FACE):se(i.CULL_FACE);let le=X.side===Bn;de&&(le=!le),ze(le),X.blending===qs&&X.transparent===!1?Ae(dr):Ae(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Re=X.stencilWrite;l.setTest(Re),Re&&(l.setMask(X.stencilWriteMask),l.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),l.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),B(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(X){I!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),I=X)}function Pe(X){X!==hd?(se(i.CULL_FACE),X!==C&&(X===jh?i.cullFace(i.BACK):X===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),C=X}function Te(X){X!==T&&(z&&i.lineWidth(X),T=X)}function B(X,de,le){X?(se(i.POLYGON_OFFSET_FILL),(R!==de||P!==le)&&(R=de,P=le,o.getReversed()&&(de=-de,le=-le),i.polygonOffset(de,le))):ye(i.POLYGON_OFFSET_FILL)}function Y(X){X?se(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function ae(X){X===void 0&&(X=i.TEXTURE0+D-1),O!==X&&(i.activeTexture(X),O=X)}function we(X,de,le){le===void 0&&(O===null?le=i.TEXTURE0+D-1:le=O);let Re=G[le];Re===void 0&&(Re={type:void 0,texture:void 0},G[le]=Re),(Re.type!==X||Re.texture!==de)&&(O!==le&&(i.activeTexture(le),O=le),i.bindTexture(X,de||ue[X]),Re.type=X,Re.texture=de)}function W(){let X=G[O];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function be(){try{i.texSubImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function me(){try{i.texSubImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function Ve(){try{i.texStorage2D(...arguments)}catch(X){it("WebGLState:",X)}}function k(){try{i.texStorage3D(...arguments)}catch(X){it("WebGLState:",X)}}function N(){try{i.texImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function K(){try{i.texImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function ve(X){return f[X]!==void 0?f[X]:i.getParameter(X)}function ce(X,de){f[X]!==de&&(i.pixelStorei(X,de),f[X]=de)}function _e(X){H.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),H.copy(X))}function Ne(X){te.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),te.copy(X))}function he(X,de){let le=c.get(de);le===void 0&&(le=new WeakMap,c.set(de,le));let Re=le.get(X);Re===void 0&&(Re=i.getUniformBlockIndex(de,X.name),i.uniformBlockBinding(de,Re,Re),le.set(X,Re))}function fe(X,de,le){let Se=c.get(de).get(X);h[Se]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,le),h[Se]=le)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},O=null,G={},a={},h={},p=new WeakMap,x=[],_=null,d=!1,m=null,v=null,b=null,y=null,M=null,S=null,g=null,w=new Ze(0,0,0),A=0,E=!1,I=null,C=null,T=null,R=null,P=null,H.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:se,disable:ye,bindFramebuffer:ne,drawBuffers:j,useProgram:ge,setBlending:Ae,setMaterial:oe,setFlipSided:ze,setCullFace:Pe,setLineWidth:Te,setPolygonOffset:B,setScissorTest:Y,activeTexture:ae,bindTexture:we,unbindTexture:W,compressedTexImage2D:ot,compressedTexImage3D:Be,texImage2D:N,texImage3D:K,pixelStorei:ce,getParameter:ve,updateUBOMapping:he,uniformBlockBinding:fe,texStorage2D:Ve,texStorage3D:k,texSubImage2D:be,texSubImage3D:me,compressedTexSubImage2D:Qe,compressedTexSubImage3D:Le,scissor:_e,viewport:Ne,reset:Ce}}function d2(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,f=new Set,a,p=new WeakMap,x=new Set,_=new FinalizationRegistry(k=>x.delete(k)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,N){return d?new OffscreenCanvas(k,N):Wo("canvas")}function v(k,N,K){let ve=1,ce=Ve(k);if((ce.width>K||ce.height>K)&&(ve=K/Math.max(ce.width,ce.height)),ve<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let _e=Math.floor(ve*ce.width),Ne=Math.floor(ve*ce.height);a===void 0&&(a=m(_e,Ne));let he=N?m(_e,Ne):a;return he.width=_e,he.height=Ne,he.getContext("2d").drawImage(k,0,0,_e,Ne),et("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+_e+"x"+Ne+")."),he}else return"data"in k&&et("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),k;return k}function b(k){return k.generateMipmaps}function y(k){i.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(k,N,K,ve,ce,_e=!1){if(k!==null){if(i[k]!==void 0)return i[k];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ne;ve&&(Ne=e.get("EXT_texture_norm16"),Ne||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=N;if(N===i.RED&&(K===i.FLOAT&&(he=i.R32F),K===i.HALF_FLOAT&&(he=i.R16F),K===i.UNSIGNED_BYTE&&(he=i.R8),K===i.UNSIGNED_SHORT&&Ne&&(he=Ne.R16_EXT),K===i.SHORT&&Ne&&(he=Ne.R16_SNORM_EXT)),N===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.R8UI),K===i.UNSIGNED_SHORT&&(he=i.R16UI),K===i.UNSIGNED_INT&&(he=i.R32UI),K===i.BYTE&&(he=i.R8I),K===i.SHORT&&(he=i.R16I),K===i.INT&&(he=i.R32I)),N===i.RG&&(K===i.FLOAT&&(he=i.RG32F),K===i.HALF_FLOAT&&(he=i.RG16F),K===i.UNSIGNED_BYTE&&(he=i.RG8),K===i.UNSIGNED_SHORT&&Ne&&(he=Ne.RG16_EXT),K===i.SHORT&&Ne&&(he=Ne.RG16_SNORM_EXT)),N===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RG8UI),K===i.UNSIGNED_SHORT&&(he=i.RG16UI),K===i.UNSIGNED_INT&&(he=i.RG32UI),K===i.BYTE&&(he=i.RG8I),K===i.SHORT&&(he=i.RG16I),K===i.INT&&(he=i.RG32I)),N===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGB8UI),K===i.UNSIGNED_SHORT&&(he=i.RGB16UI),K===i.UNSIGNED_INT&&(he=i.RGB32UI),K===i.BYTE&&(he=i.RGB8I),K===i.SHORT&&(he=i.RGB16I),K===i.INT&&(he=i.RGB32I)),N===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),K===i.UNSIGNED_INT&&(he=i.RGBA32UI),K===i.BYTE&&(he=i.RGBA8I),K===i.SHORT&&(he=i.RGBA16I),K===i.INT&&(he=i.RGBA32I)),N===i.RGB&&(K===i.UNSIGNED_SHORT&&Ne&&(he=Ne.RGB16_EXT),K===i.SHORT&&Ne&&(he=Ne.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),N===i.RGBA){let fe=_e?Ho:yt.getTransfer(ce);K===i.FLOAT&&(he=i.RGBA32F),K===i.HALF_FLOAT&&(he=i.RGBA16F),K===i.UNSIGNED_BYTE&&(he=fe===Tt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ne&&(he=Ne.RGBA16_EXT),K===i.SHORT&&Ne&&(he=Ne.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function g(k,N){let K;return k?N===null||N===ai||N===gr?K=i.DEPTH24_STENCIL8:N===In?K=i.DEPTH32F_STENCIL8:N===co&&(K=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===ai||N===gr?K=i.DEPTH_COMPONENT24:N===In?K=i.DEPTH_COMPONENT32F:N===co&&(K=i.DEPTH_COMPONENT16),K}function w(k,N){return b(k)===!0||k.isFramebufferTexture&&k.minFilter!==un&&k.minFilter!==pt?Math.log2(Math.max(N.width,N.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?N.mipmaps.length:1}function A(k){let N=new WeakRef(k);n.get(k).__ref=N,x.add(N),_.register(k,N,N)}function E(k){let N=n.get(k).__ref;N!==void 0&&(x.delete(N),_.unregister(N))}function I(k){T(k.target)}function C(k){R(k.target)}function T(k){k.removeEventListener("dispose",I),E(k),D(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&f.delete(k)}function R(k){k.removeEventListener("dispose",C),E(k),U(k)}function P(){for(let k of x){let N=k.deref();N!==void 0&&(N.isRenderTarget===!0?R(N):T(N))}x.clear(),f.clear()}function D(k){let N=n.get(k);if(N.__webglInit===void 0)return;let K=k.source,ve=p.get(K);if(ve){let ce=ve[N.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&z(k),Object.keys(ve).length===0&&p.delete(K)}n.remove(k)}function z(k){let N=n.get(k);i.deleteTexture(N.__webglTexture);let K=k.source,ve=p.get(K);delete ve[N.__cacheKey],o.memory.textures--}function U(k){let N=n.get(k);N.__depthDisposeCallback&&N.__depthDisposeCallback();let K=k.depthTexture;if(K&&K.renderTarget===k&&T(K),k.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(N.__webglFramebuffer[ce]))for(let _e=0;_e<N.__webglFramebuffer[ce].length;_e++)i.deleteFramebuffer(N.__webglFramebuffer[ce][_e]);else i.deleteFramebuffer(N.__webglFramebuffer[ce]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[ce])}else{if(Array.isArray(N.__webglFramebuffer))for(let ce=0;ce<N.__webglFramebuffer.length;ce++)i.deleteFramebuffer(N.__webglFramebuffer[ce]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ce=0;ce<N.__webglColorRenderbuffer.length;ce++)N.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[ce]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let ve=k.textures;for(let ce=0,_e=ve.length;ce<_e;ce++){let Ne=n.get(ve[ce]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),o.memory.textures--),n.remove(ve[ce])}n.remove(k)}let L=0;function O(){L=0}function G(){return L}function $(k){L=k}function J(){let k=L;return k>=s.maxTextures&&et("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,k}function H(k){let N=[];return N.push(k.wrapS),N.push(k.wrapT),N.push(k.wrapR||0),N.push(k.magFilter),N.push(k.minFilter),N.push(k.anisotropy),N.push(k.internalFormat),N.push(k.format),N.push(k.type),N.push(k.generateMipmaps),N.push(k.mipmapsAutoUpdate),N.push(k.premultiplyAlpha),N.push(k.flipY),N.push(k.unpackAlignment),N.push(k.colorSpace),N.join()}function te(k,N){let K=n.get(k);if(k.isVideoTexture&&Qe(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&K.__version!==k.version){let ve=k.image;if(ve===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(K,k,N);return}}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+N)}function re(k,N){let K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){oe(K,k,N);return}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+N)}function ue(k,N){let K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){oe(K,k,N);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+N)}function se(k,N){let K=n.get(k);if(k.version>0&&K.__version!==k.version){ze(K,k,N);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+N)}let ye={[Ot]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},ne={[un]:i.NEAREST,[Cd]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[pt]:i.LINEAR,[Ql]:i.LINEAR_MIPMAP_NEAREST,[Yt]:i.LINEAR_MIPMAP_LINEAR},j={[Ld]:i.NEVER,[gu]:i.ALWAYS,[Dd]:i.LESS,[ba]:i.LEQUAL,[Nd]:i.EQUAL,[mu]:i.GEQUAL,[Fd]:i.GREATER,[zd]:i.NOTEQUAL};function ge(k,N){if(N.type===In&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===pt||N.magFilter===Ql||N.magFilter===da||N.magFilter===Yt||N.minFilter===pt||N.minFilter===Ql||N.minFilter===da||N.minFilter===Yt)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ye[N.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ye[N.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ye[N.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ne[N.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ne[N.minFilter]),N.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,j[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===un||N.minFilter!==da&&N.minFilter!==Yt||N.type===In&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function pe(k,N){let K=!1;k.__webglInit===void 0&&(k.__webglInit=!0,N.addEventListener("dispose",I),A(N));let ve=N.source,ce=p.get(ve);ce===void 0&&(ce={},p.set(ve,ce));let _e=H(N);if(_e!==k.__cacheKey){ce[_e]===void 0&&(ce[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ce[_e].usedTimes++;let Ne=ce[k.__cacheKey];Ne!==void 0&&(ce[k.__cacheKey].usedTimes--,Ne.usedTimes===0&&z(N)),k.__cacheKey=_e,k.__webglTexture=ce[_e].texture}return K}function xe(k,N,K){return Math.floor(Math.floor(k/K)/N)}function Ae(k,N,K,ve){let _e=k.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,K,ve,N.data);else{_e.sort((X,de)=>X.start-de.start);let Ne=0;for(let X=1;X<_e.length;X++){let de=_e[Ne],le=_e[X],Re=de.start+de.count,Se=xe(le.start,N.width,4),Ee=xe(de.start,N.width,4);le.start<=Re+1&&Se===Ee&&xe(le.start+le.count-1,N.width,4)===Se?de.count=Math.max(de.count,le.start+le.count-de.start):(++Ne,_e[Ne]=le)}_e.length=Ne+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let X=0,de=_e.length;X<de;X++){let le=_e[X],Re=Math.floor(le.start/4),Se=Math.ceil(le.count/4),Ee=Re%N.width,Ye=Math.floor(Re/N.width),ut=Se,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ye,ut,Me,K,ve,N.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function oe(k,N,K){let ve=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(ve=i.TEXTURE_3D);let ce=pe(k,N),_e=N.source;t.bindTexture(ve,k.__webglTexture,i.TEXTURE0+K);let Ne=n.get(_e);if(_e.version!==Ne.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let Me=yt.getPrimaries(yt.workingColorSpace),Ke=N.colorSpace===bs?null:yt.getPrimaries(N.colorSpace),ht=N.colorSpace===bs||Me===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment);let fe=v(N.image,!1,s.maxTextureSize);fe=Le(N,fe);let Ce=r.convert(N.format,N.colorSpace),X=r.convert(N.type),de=S(N.internalFormat,Ce,X,N.normalized,N.colorSpace,N.isVideoTexture);ge(ve,N);let le,Re=N.mipmaps,Se=N.isVideoTexture!==!0,Ee=Ne.__version===void 0||ce===!0,Ye=_e.dataReady,ut=w(N,fe);if(N.isDepthTexture)de=g(N.format===_s,N.type),Ee&&(Se?t.texStorage2D(i.TEXTURE_2D,1,de,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,de,fe.width,fe.height,0,Ce,X,null));else if(N.isDataTexture)if(Re.length>0){Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,ut,de,Re[0].width,Re[0].height);for(let Me=0,Ke=Re.length;Me<Ke;Me++)le=Re[Me],Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,le.width,le.height,Ce,X,le.data):t.texImage2D(i.TEXTURE_2D,Me,de,le.width,le.height,0,Ce,X,le.data);N.generateMipmaps=!1}else Se?(Ee&&t.texStorage2D(i.TEXTURE_2D,ut,de,fe.width,fe.height),Ye&&Ae(N,fe,Ce,X)):t.texImage2D(i.TEXTURE_2D,0,de,fe.width,fe.height,0,Ce,X,fe.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Se&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,de,Re[0].width,Re[0].height,fe.depth);for(let Me=0,Ke=Re.length;Me<Ke;Me++)if(le=Re[Me],N.format!==Zt)if(Ce!==null)if(Se){if(Ye)if(N.layerUpdates.size>0){let ht=Eu(le.width,le.height,N.format,N.type);for(let Ue of N.layerUpdates){let At=le.data.subarray(Ue*ht/le.data.BYTES_PER_ELEMENT,(Ue+1)*ht/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ue,le.width,le.height,1,Ce,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,le.width,le.height,fe.depth,Ce,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,de,le.width,le.height,fe.depth,0,le.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,le.width,le.height,fe.depth,Ce,X,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,de,le.width,le.height,fe.depth,0,Ce,X,le.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,ut,de,Re[0].width,Re[0].height);for(let Me=0,Ke=Re.length;Me<Ke;Me++)le=Re[Me],N.format!==Zt?Ce!==null?Se?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,le.width,le.height,Ce,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,de,le.width,le.height,0,le.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,le.width,le.height,Ce,X,le.data):t.texImage2D(i.TEXTURE_2D,Me,de,le.width,le.height,0,Ce,X,le.data)}else if(N.isDataArrayTexture)if(Se){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,de,fe.width,fe.height,fe.depth),Ye)if(N.layerUpdates.size>0){let Me=Eu(fe.width,fe.height,N.format,N.type);for(let Ke of N.layerUpdates){let ht=fe.data.subarray(Ke*Me/fe.data.BYTES_PER_ELEMENT,(Ke+1)*Me/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,fe.width,fe.height,1,Ce,X,ht)}N.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,X,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,fe.width,fe.height,fe.depth,0,Ce,X,fe.data);else if(N.isData3DTexture)Se?(Ee&&t.texStorage3D(i.TEXTURE_3D,ut,de,fe.width,fe.height,fe.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,X,fe.data)):t.texImage3D(i.TEXTURE_3D,0,de,fe.width,fe.height,fe.depth,0,Ce,X,fe.data);else if(N.isFramebufferTexture){if(Ee)if(Se)t.texStorage2D(i.TEXTURE_2D,ut,de,fe.width,fe.height);else{let Me=fe.width,Ke=fe.height;for(let ht=0;ht<ut;ht++)t.texImage2D(i.TEXTURE_2D,ht,de,Me,Ke,0,Ce,X,null),Me>>=1,Ke>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),fe.parentNode!==Me){Me.appendChild(fe),f.add(N),Me.onpaint=Ke=>{let ht=Ke.changedElements;for(let Ue of f)ht.includes(Ue.image)&&(Ue.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let ht=i.RGBA,Ue=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ht,Ue,At,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Se&&Ee){let Me=Ve(Re[0]);t.texStorage2D(i.TEXTURE_2D,ut,de,Me.width,Me.height)}for(let Me=0,Ke=Re.length;Me<Ke;Me++)le=Re[Me],Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ce,X,le):t.texImage2D(i.TEXTURE_2D,Me,de,Ce,X,le);N.generateMipmaps=!1}else if(Se){if(Ee){let Me=Ve(fe);t.texStorage2D(i.TEXTURE_2D,ut,de,Me.width,Me.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,X,fe)}else t.texImage2D(i.TEXTURE_2D,0,de,Ce,X,fe);b(N)&&N.mipmapsAutoUpdate===!0&&y(ve),Ne.__version=_e.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function ze(k,N,K){if(N.image.length!==6)return;let ve=pe(k,N),ce=N.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+K);let _e=n.get(ce);if(ce.version!==_e.__version||ve===!0){t.activeTexture(i.TEXTURE0+K);let Ne=yt.getPrimaries(yt.workingColorSpace),he=N.colorSpace===bs?null:yt.getPrimaries(N.colorSpace),fe=N.colorSpace===bs||Ne===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=N.isCompressedTexture||N.image[0].isCompressedTexture,X=N.image[0]&&N.image[0].isDataTexture,de=[];for(let Ue=0;Ue<6;Ue++)!Ce&&!X?de[Ue]=v(N.image[Ue],!0,s.maxCubemapSize):de[Ue]=X?N.image[Ue].image:N.image[Ue],de[Ue]=Le(N,de[Ue]);let le=de[0],Re=r.convert(N.format,N.colorSpace),Se=r.convert(N.type),Ee=S(N.internalFormat,Re,Se,N.normalized,N.colorSpace),Ye=N.isVideoTexture!==!0,ut=_e.__version===void 0||ve===!0,Me=ce.dataReady,Ke=w(N,le);ge(i.TEXTURE_CUBE_MAP,N);let ht;if(N.isDepthTexture){if(Ee=g(N.format===_s,N.type),ut)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,le.width,le.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,le.width,le.height,0,Re,Se,null)}else if(Ce){Ye&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ee,le.width,le.height);for(let Ue=0;Ue<6;Ue++){ht=de[Ue].mipmaps;for(let At=0;At<ht.length;At++){let ln=ht[At];N.format!==Zt?Re!==null?Ye?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,At,0,0,ln.width,ln.height,Re,ln.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,At,Ee,ln.width,ln.height,0,ln.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,At,0,0,ln.width,ln.height,Re,Se,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,At,Ee,ln.width,ln.height,0,Re,Se,ln.data)}}}else{if(ht=N.mipmaps,Ye&&ut){ht.length>0&&Ke++;let Ue=Ve(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ee,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(X){Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,de[Ue].width,de[Ue].height,Re,Se,de[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,de[Ue].width,de[Ue].height,0,Re,Se,de[Ue].data);for(let At=0;At<ht.length;At++){let Ns=ht[At].image[Ue].image;Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,At+1,0,0,Ns.width,Ns.height,Re,Se,Ns.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,At+1,Ee,Ns.width,Ns.height,0,Re,Se,Ns.data)}}else{Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Re,Se,de[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,Re,Se,de[Ue]);for(let At=0;At<ht.length;At++){let ln=ht[At];Ye?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,At+1,0,0,Re,Se,ln.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,At+1,Ee,Re,Se,ln.image[Ue])}}}b(N)&&N.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),_e.__version=ce.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function Pe(k,N,K,ve,ce,_e){let Ne=r.convert(K.format,K.colorSpace),he=r.convert(K.type),fe=S(K.internalFormat,Ne,he,K.normalized,K.colorSpace),Ce=n.get(N),X=n.get(K);if(X.__renderTarget=N,!Ce.__hasExternalTextures){let de=Math.max(1,N.width>>_e),le=Math.max(1,N.height>>_e);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,_e,fe,de,le,N.depth,0,Ne,he,null):t.texImage2D(ce,_e,fe,de,le,0,Ne,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),me(N)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ce,X.__webglTexture,0,be(N)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ce,X.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(k,N,K){if(i.bindRenderbuffer(i.RENDERBUFFER,k),N.depthBuffer){let ve=N.depthTexture,ce=ve&&ve.isDepthTexture?ve.type:null,_e=g(N.stencilBuffer,ce),Ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(N)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(N),_e,N.width,N.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(N),_e,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,_e,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,k)}else{let ve=N.textures;for(let ce=0;ce<ve.length;ce++){let _e=ve[ce],Ne=r.convert(_e.format,_e.colorSpace),he=r.convert(_e.type),fe=S(_e.internalFormat,Ne,he,_e.normalized,_e.colorSpace);me(N)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(N),fe,N.width,N.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(N),fe,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,fe,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(k,N,K){let ve=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(N.depthTexture);ce.__renderTarget=N;let _e=ve?N.depthTexture.image[0]:N.depthTexture.image;(!ce.__webglTexture||_e.width!==N.width||_e.height!==N.height)&&(_e.width=N.width,_e.height=N.height,N.depthTexture.needsUpdate=!0),ve?se(N.depthTexture,0):te(N.depthTexture,0);let Ne=ce.__webglTexture,he=be(N),fe=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ce=N.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(N.depthTexture.format===xs)me(N)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,fe,Ne,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,fe,Ne,0);else if(N.depthTexture.format===_s)me(N)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,fe,Ne,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,fe,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y(k){let N=n.get(k),K=k.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==k.depthTexture){let ve=k.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),ve){let ce=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,ve.removeEventListener("dispose",ce)};ve.addEventListener("dispose",ce),N.__depthDisposeCallback=ce}N.__boundDepthTexture=ve}if(k.depthTexture&&!N.__autoAllocateDepthBuffer)if(K)for(let ve=0;ve<6;ve++)B(N.__webglFramebuffer[ve],k,ve);else k.texture.mipmaps.length>0?B(N.__webglFramebuffer[0],k,0):B(N.__webglFramebuffer,k,0);else if(K){N.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[ve]),N.__webglDepthbuffer[ve]===void 0)N.__webglDepthbuffer[ve]=i.createRenderbuffer(),Te(N.__webglDepthbuffer[ve],k,!1);else{let ce=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,_e)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),Te(N.__webglDepthbuffer,k,!1);else{let ce=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(k,N,K){let ve=n.get(k);N!==void 0&&Pe(ve.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Y(k)}function we(k){let N=k.texture,K=n.get(k),ve=n.get(N);k.addEventListener("dispose",C),A(k);let ce=k.textures,_e=k.isWebGLCubeRenderTarget===!0,Ne=ce.length>1;if(Ne||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=N.version,o.memory.textures++),_e){K.__webglFramebuffer=[];for(let he=0;he<6;he++)if(N.mipmaps.length>0){K.__webglFramebuffer[he]=[];for(let fe=0;fe<N.mipmaps.length;fe++)K.__webglFramebuffer[he][fe]=i.createFramebuffer()}else K.__webglFramebuffer[he]=i.createFramebuffer()}else{if(N.mipmaps.length>0){K.__webglFramebuffer=[];for(let he=0;he<N.mipmaps.length;he++)K.__webglFramebuffer[he]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let he=0,fe=ce.length;he<fe;he++){let Ce=n.get(ce[he]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&me(k)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let he=0;he<ce.length;he++){let fe=ce[he];K.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let Ce=r.convert(fe.format,fe.colorSpace),X=r.convert(fe.type),de=S(fe.internalFormat,Ce,X,fe.normalized,fe.colorSpace,k.isXRRenderTarget===!0),le=be(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,de,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,K.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(K.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),ge(i.TEXTURE_CUBE_MAP,N);for(let he=0;he<6;he++)if(N.mipmaps.length>0)for(let fe=0;fe<N.mipmaps.length;fe++)Pe(K.__webglFramebuffer[he][fe],k,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else Pe(K.__webglFramebuffer[he],k,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);b(N)?y(i.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let he=0,fe=ce.length;he<fe;he++){let Ce=ce[he],X=n.get(Ce),de=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(de=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,X.__webglTexture),ge(de,Ce),Pe(K.__webglFramebuffer,k,Ce,i.COLOR_ATTACHMENT0+he,de,0),b(Ce)&&y(de)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(he=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ve.__webglTexture),ge(he,N),N.mipmaps.length>0)for(let fe=0;fe<N.mipmaps.length;fe++)Pe(K.__webglFramebuffer[fe],k,N,i.COLOR_ATTACHMENT0,he,fe);else Pe(K.__webglFramebuffer,k,N,i.COLOR_ATTACHMENT0,he,0);b(N)?y(he):N.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Y(k)}function W(k){let N=k.textures;for(let K=0,ve=N.length;K<ve;K++){let ce=N[K];if(b(ce)&&ce.mipmapsAutoUpdate===!0){let _e=M(k),Ne=n.get(ce).__webglTexture;t.bindTexture(_e,Ne),y(_e),t.unbindTexture()}}}let ot=[];function Be(k){if(k.samples>0){if(me(k)===!1){let N=k.textures,K=k.width,ve=k.height,ce=i.COLOR_BUFFER_BIT,_e=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(k),he=N.length>1;if(he)for(let Ce=0;Ce<N.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ce=0;Ce<N.length;Ce++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);let X=n.get(N[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,K,ve,0,0,K,ve,ce,i.NEAREST),h===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+Ce),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&ot.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ce=0;Ce<N.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);let X=n.get(N[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&h){let N=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function be(k){return Math.min(s.maxSamples,k.samples)}function me(k){let N=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Qe(k){let N=o.render.frame;u.get(k)!==N&&(u.set(k,N),k.update())}function Le(k,N){let K=k.colorSpace,ve=k.format,ce=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||K!==Go&&K!==bs&&(yt.getTransfer(K)===Tt?(ve!==Zt||ce!==Rn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",K)),N}function Ve(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=O,this.getTextureUnits=G,this.setTextureUnits=$,this.setTexture2D=te,this.setTexture2DArray=re,this.setTexture3D=ue,this.setTextureCube=se,this.rebindTextures=ae,this.setupRenderTarget=we,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=me,this.dispose=P}function p2(i,e){function t(n,s=bs){let r,o=yt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cu)return i.BYTE;if(n===hu)return i.SHORT;if(n===co)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===pu)return i.RGB;if(n===Zt)return i.RGBA;if(n===xs)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===nn)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===ac||n===lc||n===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===va||n===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===vc||n===yc||n===_c||n===bc||n===Mc||n===wc||n===Sc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pc||n===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===ya||n===Fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var m2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g2=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:m2,fragmentShader:g2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",h=1,c=null,u=null,f=null,a=null,p=null,x=null,_=typeof XRWebGLBinding<"u",d=new zu,m={},v=t.getContextAttributes(),b=null,y=null,M=[],S=[],g=new je,w=null,A=null,E=new vn;E.viewport=new Je;let I=new vn;I.viewport=new Je;let C=[E,I],T=new Zl,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let te=M[H];return te===void 0&&(te=new to,M[H]=te),te.getTargetRaySpace()},this.getControllerGrip=function(H){let te=M[H];return te===void 0&&(te=new to,M[H]=te),te.getGripSpace()},this.getHand=function(H){let te=M[H];return te===void 0&&(te=new to,M[H]=te),te.getHandSpace()};function D(H){let te=S.indexOf(H.inputSource);if(te===-1)return;let re=M[te];re!==void 0&&(re.update(H.inputSource,H.frame,c||o),re.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",U);for(let H=0;H<M.length;H++){let te=S[H];te!==null&&(S[H]=null,M[H].disconnect(te))}R=null,P=null,d.reset();for(let H in m)delete m[H];if(e.setRenderTarget(b),p=null,a=null,f=null,s=null,y=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),A!==null){let H=A.camera;H.fov=A.fov,H.zoom=A.zoom,H.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return a!==null?a:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ue=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?_s:xs,ue=v.stencil?gr:ai);let ye={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),a=f.createProjectionLayer(ye),s.updateRenderState({layers:[a]}),e.setPixelRatio(1),e.setSize(a.textureWidth,a.textureHeight,!1),y=new Ft(a.textureWidth,a.textureHeight,{format:Zt,type:Rn,depthTexture:new On(a.textureWidth,a.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1,storeMultisampledDepthBuffer:a.ignoreDepthValues===!1,storeMultisampledStencilBuffer:a.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ft(p.framebufferWidth,p.framebufferHeight,{format:Zt,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(l),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function U(H){for(let te=0;te<H.removed.length;te++){let re=H.removed[te],ue=S.indexOf(re);ue>=0&&(S[ue]=null,M[ue].disconnect(re))}for(let te=0;te<H.added.length;te++){let re=H.added[te],ue=S.indexOf(re);if(ue===-1){for(let ye=0;ye<M.length;ye++)if(ye>=S.length){S.push(re),ue=ye;break}else if(S[ye]===null){S[ye]=re,ue=ye;break}if(ue===-1)break}let se=M[ue];se&&se.connect(re)}}function L(H,te){te===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(te.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let te=H.near,re=H.far;d.texture!==null&&(d.depthNear>0&&(te=d.depthNear),d.depthFar>0&&(re=d.depthFar)),T.near=I.near=E.near=te,T.far=I.far=E.far=re,(R!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,P=T.far),T.layers.mask=H.layers.mask|6,E.layers.mask=T.layers.mask&-5,I.layers.mask=T.layers.mask&-3;let ue=H.parent,se=T.cameras;L(T,ue);for(let ye=0;ye<se.length;ye++)L(se[ye],ue);T.projectionMatrix.copy(E.projectionMatrix),T.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&H.isPerspectiveCamera&&(A={camera:H,fov:H.fov,zoom:H.zoom}),O(H,T,ue)};function O(H,te,re){re===null?H.matrix.copy(te.matrixWorld):(H.matrix.copy(re.matrixWorld),H.matrix.invert(),H.matrix.multiply(te.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrixInverse.copy(te.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Kr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(a===null&&p===null))return h},this.setFoveation=function(H){h=H,a!==null&&(a.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(T)},this.getCameraTexture=function(H){return m[H]};let G=null;function $(H,te){if(u=te.getViewerPose(c||o),x=te,u!==null){let re=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ue=!1;re.length!==T.cameras.length&&(T.cameras.length=0,ue=!0);for(let j=0;j<re.length;j++){let ge=re[j],pe=null;if(p!==null)pe=p.getViewport(ge);else{let Ae=f.getViewSubImage(a,ge);pe=Ae.viewport,j===0&&(e.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(y))}let xe=C[j];xe===void 0&&(xe=new vn,xe.layers.enable(j),xe.viewport=new Je,C[j]=xe),xe.matrix.fromArray(ge.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ge.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(pe.x,pe.y,pe.width,pe.height),j===0&&(T.matrix.copy(xe.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ue===!0&&T.cameras.push(xe)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let j=f.getDepthInformation(re[0]);j&&j.isValid&&j.texture&&d.init(j,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let j=0;j<re.length;j++){let ge=re[j].camera;if(ge){let pe=m[ge];pe||(pe=new na,m[ge]=pe);let xe=f.getCameraImage(ge);pe.sourceTexture=xe}}}}for(let re=0;re<M.length;re++){let ue=S[re],se=M[re];ue!==null&&se!==void 0&&se.update(ue,te,c||o)}G&&G(H,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let J=new fp;J.setAnimationLoop($),this.setAnimationLoop=function(H){G=H},this.dispose=function(){}}},x2=new at,Mp=new rt;Mp.set(-1,0,0,0,1,0,0,0,1);function v2(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Su(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),a(d,m),m.isMeshPhysicalMaterial&&p(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),x(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?h(d,m,v,b):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Bn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Bn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,y=v.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(x2.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Mp),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function h(d,m,v,b){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=b*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function a(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y2(i,e,t,n){let s={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function l(v,b){let y=s[v.id];y===void 0&&(x(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",d));let M=b.program;n.updateUBOMapping(v,M);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function h(v){let b=i.createBuffer(),y=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,g=y.length;S<g;S++){let w=y[S];if(Array.isArray(w))for(let A=0,E=w.length;A<E;A++)u(w[A],S,A,M);else u(w,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,y,M){if(a(v,b,y,M)===!0){let S=v.__offset,g=v.value;if(Array.isArray(g)){let w=0;for(let A=0;A<g.length;A++){let E=g[A],I=_(E,!0);f(E,v.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function a(v,b,y,M){let S=v.value,g=b+"_"+y;if(Array.isArray(S)){M[g]===void 0&&(M[g]=[]);let w=M[g],A=!1;for(let E=0;E<S.length;E++)p(S[E],w,E)===!0&&(A=!0);return A}return p(S,M,g)}function p(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let M=b[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function x(v){let b=v.uniforms,y=0,M=16;for(let g=0,w=b.length;g<w;g++){let A=Array.isArray(b[g])?b[g]:[b[g]];for(let E=0,I=A.length;E<I;E++){let C=A[E],T=Array.isArray(C.value)?C.value:[C.value],R=Array.isArray(b[g])||Array.isArray(C.value),P=y;for(let z=0,U=T.length;z<U;z++){let L=T[z],O=_(L,R),G=y%M,$=G%O.boundary,J=G+$;y+=$,J!==0&&M-J<O.storage&&(y+=M-J),z===0&&(P=y),y+=O.storage}let D=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new D((y-P)/Float32Array.BYTES_PER_ELEMENT),C.__offset=P}}let S=y%M;return S>0&&(y+=M-S),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(v){let b=v.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:m}}var _2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function b2(){return qi===null&&(qi=new It(_2,16,16,Xi,_n),qi.name="DFG_LUT",qi.minFilter=pt,qi.magFilter=pt,qi.wrapS=Ui,qi.wrapT=Ui,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Bc=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:a=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=p,d=new Set([rc,sc,ic]),m=new Set([Rn,ai,co,gr,tc,nc]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,g=[],w=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,C=null,T=null,R=null,P=null;this._outputColorSpace=si;let D=0,z=0,U=null,L=-1,O=null,G=new Je,$=new Je,J=null,H=new Ze(0),te=0,re=t.width,ue=t.height,se=1,ye=null,ne=null,j=new Je(0,0,re,ue),ge=new Je(0,0,re,ue),pe=!1,xe=new Vi,Ae=new Il,oe=!1,ze=!1,Pe=new at,Te=new V,B=new Je,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function we(){return U===null?se:1}let W=n;function ot(F,Z){return t.getContext(F,Z)}let Be,be,me,Qe,Le,Ve,k,N,K,ve,ce,_e,Ne,he,fe,Ce,X,de,le,Re,Se,Ee,Ye;try{let F={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),W===null){let Z="webgl2";if(W=ot(Z,F),W===null)throw ot(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(F){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),it("WebGLRenderer: "+F.message),F}function ut(){Be=new Lv(W),Be.init(),Se=new p2(W,Be),be=new bv(W,Be,e,Se),me=new f2(W,Be),be.reversedDepthBuffer&&a&&me.buffers.depth.setReversed(!0),T=W.createFramebuffer(),R=W.createFramebuffer(),P=W.createFramebuffer(),Qe=new Fv(W),Le=new Ky,Ve=new d2(W,Be,me,Le,be,Se,Qe),k=new Pv(E),N=new U1(W),Ee=new yv(W,N),K=new Dv(W,N,Qe,Ee),ve=new Uv(W,K,N,Ee,Qe),de=new zv(W,be,Ve),fe=new Mv(Le),ce=new Jy(E,k,Be,be,Ee,fe),_e=new v2(E,Le),Ne=new e2,he=new o2(Be),X=new vv(E,k,me,ve,x,h),Ce=new u2(E,ve,be),Ye=new y2(W,Qe,be,me),le=new _v(W,Be,Qe),Re=new Nv(W,Be,Qe),Qe.programs=ce.programs,E.capabilities=be,E.extensions=Be,E.properties=Le,E.renderLists=Ne,E.shadowMap=Ce,E.state=me,E.info=Qe}_!==Rn&&(A=new Ov(_,t.width,t.height,l,s,r));let Me=new Uu(E,W);this.xr=Me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let F=Be.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Be.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(F){F!==void 0&&(se=F,this.setSize(re,ue,!1))},this.getSize=function(F){return F.set(re,ue)},this.setSize=function(F,Z,ie=!0){if(Me.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}re=F,ue=Z,t.width=Math.floor(F*se),t.height=Math.floor(Z*se),ie===!0&&(t.style.width=F+"px",t.style.height=Z+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,F,Z)},this.getDrawingBufferSize=function(F){return F.set(re*se,ue*se).floor()},this.setDrawingBufferSize=function(F,Z,ie){re=F,ue=Z,se=ie,t.width=Math.floor(F*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,F,Z)},this.setEffects=function(F){if(_===Rn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let Z=0;Z<F.length;Z++)if(F[Z].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(G)},this.getViewport=function(F){return F.copy(j)},this.setViewport=function(F,Z,ie,Q){F.isVector4?j.set(F.x,F.y,F.z,F.w):j.set(F,Z,ie,Q),me.viewport(G.copy(j).multiplyScalar(we()).round())},this.getScissor=function(F){return F.copy(ge)},this.setScissor=function(F,Z,ie,Q){F.isVector4?ge.set(F.x,F.y,F.z,F.w):ge.set(F,Z,ie,Q),me.scissor($.copy(ge).multiplyScalar(we()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(F){me.setScissorTest(pe=F)},this.setOpaqueSort=function(F){ye=F},this.setTransparentSort=function(F){ne=F},this.getClearColor=function(F){return F.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(F=!0,Z=!0,ie=!0){let Q=0;if(F){let ee=!1;if(U!==null){let Fe=U.texture.format;ee=d.has(Fe)}if(ee){let Fe=U.texture.type,Ge=m.has(Fe),De=X.getClearColor(),Oe=X.getClearAlpha(),Xe=De.r,lt=De.g,xt=De.b;Ge?(v[0]=Xe,v[1]=lt,v[2]=xt,v[3]=Oe,W.clearBufferuiv(W.COLOR,0,v)):(b[0]=Xe,b[1]=lt,b[2]=xt,b[3]=Oe,W.clearBufferiv(W.COLOR,0,b))}else Q|=W.COLOR_BUFFER_BIT}Z&&(Q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&W.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),C=F},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),X.dispose(),Ne.dispose(),he.dispose(),Ve.dispose(),Le.dispose(),k.dispose(),ve.dispose(),K.dispose(),Ee.dispose(),Ye.dispose(),ce.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",wf),Me.removeEventListener("sessionend",Sf),or.stop()};function Ke(F){F.preventDefault(),Xo("WebGLRenderer: Context Lost."),I=!0}function ht(){Xo("WebGLRenderer: Context Restored."),I=!1;let F=Qe.autoReset,Z=Ce.enabled,ie=Ce.autoUpdate,Q=Ce.needsUpdate,ee=Ce.type;ut(),Qe.autoReset=F,Ce.enabled=Z,Ce.autoUpdate=ie,Ce.needsUpdate=Q,Ce.type=ee}function Ue(F){it("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function At(F){let Z=F.target;Z.removeEventListener("dispose",At),ln(Z)}function ln(F){Ns(F),Le.remove(F)}function Ns(F){let Z=Le.get(F).programs;Z!==void 0&&(Z.forEach(function(ie){ce.releaseProgram(ie)}),F.isShaderMaterial&&ce.releaseShaderCache(F))}this.renderBufferDirect=function(F,Z,ie,Q,ee,Fe){Z===null&&(Z=Y);let Ge=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,De=N0(F,Z,ie,Q,ee);me.setMaterial(Q,Ge);let Oe=ie.index,Xe=1;if(Q.wireframe===!0){if(Oe=K.getWireframeAttribute(ie),Oe===void 0)return;Xe=2}let lt=ie.drawRange,xt=ie.attributes.position,He=lt.start*Xe,vt=(lt.start+lt.count)*Xe;Fe!==null&&(He=Math.max(He,Fe.start*Xe),vt=Math.min(vt,(Fe.start+Fe.count)*Xe)),Oe!==null?(He=Math.max(He,0),vt=Math.min(vt,Oe.count)):xt!=null&&(He=Math.max(He,0),vt=Math.min(vt,xt.count));let $t=vt-He;if($t<0||$t===1/0)return;Ee.setup(ee,Q,De,ie,Oe);let Nt,Pt=le;if(Oe!==null&&(Nt=N.get(Oe),Pt=Re,Pt.setIndex(Nt)),ee.isMesh)Q.wireframe===!0?(me.setLineWidth(Q.wireframeLinewidth*we()),Pt.setMode(W.LINES)):Pt.setMode(W.TRIANGLES);else if(ee.isLine){let Tn=Q.linewidth;Tn===void 0&&(Tn=1),me.setLineWidth(Tn*we()),ee.isLineSegments?Pt.setMode(W.LINES):ee.isLineLoop?Pt.setMode(W.LINE_LOOP):Pt.setMode(W.LINE_STRIP)}else ee.isPoints?Pt.setMode(W.POINTS):ee.isSprite&&Pt.setMode(W.TRIANGLES);if(ee.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Pt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Tn=ee._multiDrawStarts,We=ee._multiDrawCounts,Un=ee._multiDrawCount,St=Oe?N.get(Oe).bytesPerElement:1,ar=Le.get(Q).currentProgram.getUniforms();for(let An=0;An<Un;An++)ar.setValue(W,"_gl_DrawID",An),Pt.render(Tn[An]/St,We[An])}else if(ee.isInstancedMesh)Pt.renderInstances(He,$t,ee.count);else if(ie.isInstancedBufferGeometry){let Tn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,We=Math.min(ie.instanceCount,Tn);Pt.renderInstances(He,$t,We)}else Pt.render(He,$t)};function Mf(F,Z,ie,Q){C!==null&&F.isNodeMaterial&&C.setObject(Q,F),oe===!0&&fe.setState(F,ie,!1),F.transparent===!0&&F.side===gt&&F.forceSinglePass===!1?(F.side=Bn,F.needsUpdate=!0,Po(F,Z,Q),F.side=Gi,F.needsUpdate=!0,Po(F,Z,Q),F.side=gt):Po(F,Z,Q)}this.compile=function(F,Z,ie=null){ie===null&&(ie=F),C!==null&&C.renderStart(F,Z,ie),S=he.get(ie),S.init(Z),w.push(S),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),F!==ie&&F.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Z.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),ze=this.localClippingEnabled,oe=fe.init(this.clippingPlanes,ze),oe===!0&&fe.setGlobalState(this.clippingPlanes,Z),C!==null&&Ce.render(S.state.shadowsArray,ie,Z);let Q=new Set;return F.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Fe=ee.material;if(Fe)if(Array.isArray(Fe))for(let Ge=0;Ge<Fe.length;Ge++){let De=Fe[Ge];Mf(De,ie,Z,ee),Q.add(De)}else Mf(Fe,ie,Z,ee),Q.add(Fe)}),S=w.pop(),C!==null&&C.renderEnd(),Q},this.compileAsync=function(F,Z,ie=null){let Q=this.compile(F,Z,ie);return new Promise(ee=>{function Fe(){if(Q.forEach(function(Ge){let Oe=Le.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&Q.delete(Ge)}),Q.size===0){ee(F);return}setTimeout(Fe,10)}Be.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let xh=null;function L0(F){xh&&xh(F)}function wf(){or.stop()}function Sf(){or.start()}let or=new fp;or.setAnimationLoop(L0),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(F){xh=F,Me.setAnimationLoop(F),F===null?or.stop():or.start()},Me.addEventListener("sessionstart",wf),Me.addEventListener("sessionend",Sf),this.render=function(F,Z){if(Z!==void 0&&Z.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(F,Z);let ie=Me.enabled===!0&&Me.isPresenting===!0,Q=A!==null&&(U===null||ie)&&A.begin(E,U);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Z),Z=Me.getCamera()),F.isScene===!0&&F.onBeforeRender(E,F,Z,U),S=he.get(F,w.length),S.init(Z),S.state.textureUnits=Ve.getTextureUnits(),w.push(S),Pe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Ae.setFromArrayCamera(Z):xe.setFromProjectionMatrix(Pe,fi,Z.reversedDepth),ze=this.localClippingEnabled,oe=fe.init(this.clippingPlanes,ze),M=Ne.get(F,g.length),M.init(),g.push(M),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ge=E.xr.getDepthSensingMesh();Ge!==null&&vh(Ge,Z,-1/0,E.sortObjects)}vh(F,Z,0,E.sortObjects),M.finish(),C!==null&&C.updateLights(S.state.lightsArray),E.sortObjects===!0&&M.sort(ye,ne),ae=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ae&&X.addToRenderList(M,F),this.info.autoReset===!0&&this.info.reset(),oe===!0&&fe.beginShadows();let ee=S.state.shadowsArray;if(Ce.render(ee,F,Z),oe===!0&&fe.endShadows(),(Q&&A.hasRenderPass())===!1){let Ge=M.opaque,De=M.transmissive;if(S.setupLights(),Z.isArrayCamera){let Oe=Z.cameras;if(De.length>0)for(let Xe=0,lt=Oe.length;Xe<lt;Xe++){let xt=Oe[Xe];Af(Ge,De,F,xt)}ae&&X.render(F);for(let Xe=0,lt=Oe.length;Xe<lt;Xe++){let xt=Oe[Xe];Tf(M,F,xt,xt.viewport)}}else De.length>0&&Af(Ge,De,F,Z),ae&&X.render(F),Tf(M,F,Z)}U!==null&&z===0&&(Ve.updateMultisampleRenderTarget(U),Ve.updateRenderTargetMipmap(U)),Q&&A.end(E),F.isScene===!0&&F.onAfterRender(E,F,Z),Ee.resetDefaultState(),L=-1,O=null,w.pop(),w.length>0?(S=w[w.length-1],Ve.setTextureUnits(S.state.textureUnits),oe===!0&&fe.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,C!==null&&C.renderEnd()};function vh(F,Z,ie,Q){if(F.visible===!1)return;if(F.layers.test(Z.layers)){if(F.isGroup)ie=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Z);else if(F.isLight)S.pushLight(F),F.castShadow&&S.pushShadow(F);else if(F.isSprite){let Ge=Z.isArrayCamera?Ae:xe;if(!F.frustumCulled||F.intersectsFrustum(Ge)){Q&&B.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Pe);let De=ve.update(F),Oe=F.material;Oe.visible&&M.push(F,De,Oe,ie,B.z,null,Z)}}else if(F.isMesh||F.isLine||F.isPoints){let Ge=Z.isArrayCamera?Ae:xe;if(!F.frustumCulled||F.intersectsFrustum(Ge)){let De=ve.update(F),Oe=F.material;if(Q&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),B.copy(F.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),B.copy(De.boundingSphere.center)),B.applyMatrix4(F.matrixWorld).applyMatrix4(Pe)),Array.isArray(Oe)){let Xe=De.groups;for(let lt=0,xt=Xe.length;lt<xt;lt++){let He=Xe[lt],vt=Oe[He.materialIndex];vt&&vt.visible&&M.push(F,De,vt,ie,B.z,He,Z)}}else Oe.visible&&M.push(F,De,Oe,ie,B.z,null,Z)}}}let Fe=F.children;for(let Ge=0,De=Fe.length;Ge<De;Ge++)vh(Fe[Ge],Z,ie,Q)}function Tf(F,Z,ie,Q){let{opaque:ee,transmissive:Fe,transparent:Ge}=F;S.setupLightsView(ie),oe===!0&&fe.setGlobalState(E.clippingPlanes,ie),Q&&me.viewport(G.copy(Q)),ee.length>0&&qa(ee,Z,ie),Fe.length>0&&qa(Fe,Z,ie),Ge.length>0&&qa(Ge,Z,ie),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Af(F,Z,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let He=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new Ft(1,1,{generateMipmaps:!0,type:He?_n:Rn,minFilter:Yt,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Fe=S.state.transmissionRenderTarget[Q.id],Ge=Q.viewport||G;Fe.setSize(Ge.z*E.transmissionResolutionScale,Ge.w*E.transmissionResolutionScale);let De=E.getRenderTarget(),Oe=E.getActiveCubeFace(),Xe=E.getActiveMipmapLevel();E.setRenderTarget(Fe),E.getClearColor(H),te=E.getClearAlpha(),te<1&&E.setClearColor(16777215,.5),E.clear(),ae&&X.render(ie);let lt=E.toneMapping;E.toneMapping=Wi;let xt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),oe===!0&&fe.setGlobalState(E.clippingPlanes,Q),qa(F,ie,Q),Ve.updateMultisampleRenderTarget(Fe),Ve.updateRenderTargetMipmap(Fe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let vt=0,$t=Z.length;vt<$t;vt++){let Nt=Z[vt],{object:Pt,geometry:Tn,material:We,group:Un}=Nt;if(We.side===gt&&Pt.layers.test(Q.layers)){let St=We.side;We.side=Bn,We.needsUpdate=!0,Ef(Pt,ie,Q,Tn,We,Un),We.side=St,We.needsUpdate=!0,He=!0}}He===!0&&(Ve.updateMultisampleRenderTarget(Fe),Ve.updateRenderTargetMipmap(Fe))}E.setRenderTarget(De,Oe,Xe),E.setClearColor(H,te),xt!==void 0&&(Q.viewport=xt),E.toneMapping=lt}function qa(F,Z,ie){let Q=Z.isScene===!0?Z.overrideMaterial:null;for(let ee=0,Fe=F.length;ee<Fe;ee++){let Ge=F[ee],{object:De,geometry:Oe,group:Xe}=Ge,lt=Ge.material;lt.allowOverride===!0&&Q!==null&&(lt=Q),De.layers.test(ie.layers)&&Ef(De,Z,ie,Oe,lt,Xe)}}function Ef(F,Z,ie,Q,ee,Fe){C!==null&&ee.isNodeMaterial&&C.setObject(F,ee),F.onBeforeRender(E,Z,ie,Q,ee,Fe),F.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ee.onBeforeRender(E,Z,ie,Q,F,Fe),ee.transparent===!0&&ee.side===gt&&ee.forceSinglePass===!1?(ee.side=Bn,ee.needsUpdate=!0,E.renderBufferDirect(ie,Z,Q,ee,F,Fe),ee.side=Gi,ee.needsUpdate=!0,E.renderBufferDirect(ie,Z,Q,ee,F,Fe),ee.side=gt):E.renderBufferDirect(ie,Z,Q,ee,F,Fe),F.onAfterRender(E,Z,ie,Q,ee,Fe)}function Cf(F){let Z=0;for(let ie of F)ie.texture!==null&&Z++;return Z}function Po(F,Z,ie){Z.isScene!==!0&&(Z=Y);let Q=Le.get(F),ee=S.state.lights,Fe=S.state.shadowsArray,Ge=ee.state.version,De=ce.getParameters(F,ee.state,Fe,Z,ie,S.state.lightProbeGridArray),Oe=ce.getProgramCacheKey(De),Xe=Q.programs;Q.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?Z.environment:null,Q.fog=Z.fog;let lt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;Q.envMap=k.get(F.envMap||Q.environment,lt),Q.envMapRotation=Q.environment!==null&&F.envMap===null?Z.environmentRotation:F.envMapRotation,Xe===void 0&&(F.addEventListener("dispose",At),Xe=new Map,Q.programs=Xe,Q.programVariants=new Map);let xt=Xe.get(Oe);if(xt!==void 0){if(Q.currentProgram===xt&&Q.lightsStateVersion===Ge)return If(F,De),xt}else De.uniforms=ce.getUniforms(F),C!==null&&F.isNodeMaterial&&C.build(F,ie,De),F.onBeforeCompile(De,E),xt=ce.acquireProgram(De,Oe),Xe.set(Oe,xt),Q.uniforms=De.uniforms;let He=Q.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(He.clippingPlanes=fe.uniform),If(F,De),Q.needsLights=z0(F),Q.lightsStateVersion=Ge,Q.needsLights&&(He.ambientLightColor.value=ee.state.ambient,He.lightProbe.value=ee.state.probe,He.sunLights.value=ee.state.sun,He.sunLightShadows.value=ee.state.sunShadow,He.directionalLights.value=ee.state.directional,He.directionalLightShadows.value=ee.state.directionalShadow,He.spotLights.value=ee.state.spot,He.spotLightShadows.value=ee.state.spotShadow,He.rectAreaLights.value=ee.state.rectArea,He.ltc_1.value=ee.state.rectAreaLTC1,He.ltc_2.value=ee.state.rectAreaLTC2,He.pointLights.value=ee.state.point,He.pointLightShadows.value=ee.state.pointShadow,He.hemisphereLights.value=ee.state.hemi,He.sunShadowMatrix.value=ee.state.sunShadowMatrix,He.sunShadowCascade.value=ee.state.sunShadowCascade,He.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,He.spotLightMatrix.value=ee.state.spotLightMatrix,He.spotLightMap.value=ee.state.spotLightMap,He.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Cf(S.state.lightProbeGridArray),Q.currentProgram=xt,Q.uniformsList=null,xt}function D0(F,Z,ie,Q,ee){let Fe=Le.get(F),Ge=Fe.currentProgram.id+","+Q+","+ee,De=Fe.programVariants.get(Ge);return De===void 0?(De=Po(F,Z,ie),Fe.programVariants.set(Ge,De)):(Fe.currentProgram=De,Fe.uniformsList=null,Fe.outputColorSpace=Q,Fe.toneMapping=ee),De}function Rf(F){if(F.uniformsList===null){let Z=F.currentProgram.getUniforms();F.uniformsList=uo.seqWithValue(Z.seq,F.uniforms)}return F.uniformsList}function If(F,Z){let ie=Le.get(F);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function N0(F,Z,ie,Q,ee){Z.isScene!==!0&&(Z=Y),Ve.resetTextureUnits();let Fe=Z.fog,Ge=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Z.environment:null,De=U===null?E.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:yt.workingColorSpace,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Xe=k.get(Q.envMap||Ge,Oe),lt=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,xt=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!ie.morphAttributes.position,vt=!!ie.morphAttributes.normal,$t=!!ie.morphAttributes.color,Nt=Wi;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Nt=E.toneMapping);let Pt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Tn=Pt!==void 0?Pt.length:0,We=Le.get(Q),Un=S.state.lights;if(oe===!0&&(ze===!0||F!==O)){let kt=F===O&&Q.id===L;fe.setState(Q,F,kt)}let St=!1,ar=!1;Q.version===We.__version?We.needsLights&&We.lightsStateVersion!==Un.state.version||ee.isBatchedMesh&&We.batching===!1||!ee.isBatchedMesh&&We.batching===!0||ee.isBatchedMesh&&We.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&We.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&We.instancing===!1||!ee.isInstancedMesh&&We.instancing===!0||ee.isSkinnedMesh&&We.skinning===!1||!ee.isSkinnedMesh&&We.skinning===!0||ee.isInstancedMesh&&We.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&We.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&We.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&We.instancingMorph===!1&&ee.morphTexture!==null||We.envMap!==Xe||Q.fog===!0&&We.fog!==Fe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==fe.numPlanes||We.numIntersection!==fe.numIntersection)||We.vertexAlphas!==lt||We.vertexTangents!==xt||We.morphTargets!==He||We.morphNormals!==vt||We.morphColors!==$t||We.morphTargetsCount!==Tn||We.numLightProbeGrids!==Cf(S.state.lightProbeGridArray)?St=!0:(We.outputColorSpace!==De||We.toneMapping!==Nt)&&(ar=!0):(St=!0,We.__version=Q.version);let An=We.currentProgram;(St===!0||ar===!0)&&(An=ar===!0?D0(Q,Z,ee,De,Nt):Po(Q,Z,ee),C&&Q.isNodeMaterial&&C.onUpdateProgram(Q,An,We));let Ya=!1,Fs=!1,lr=!1,Mt=An.getUniforms(),xn=We.uniforms;if(me.useProgram(An.program)&&(Ya=!0,Fs=!0,lr=!0),Q.id!==L&&(L=Q.id,Fs=!0),Ya||O!==F){me.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Mt.setValue(W,"projectionMatrix",F.projectionMatrix),Mt.setValue(W,"viewMatrix",F.matrixWorldInverse);let cn=Mt.map.cameraPosition;cn!==void 0&&cn.setValue(W,Te.setFromMatrixPosition(F.matrixWorld)),be.logarithmicDepthBuffer&&Mt.setValue(W,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Mt.setValue(W,"isOrthographic",F.isOrthographicCamera===!0),O!==F&&(O=F,Fs=!0,lr=!0)}if(We.needsLights&&(Un.state.sunShadowMap.length>0&&Mt.setValue(W,"sunShadowMap",Un.state.sunShadowMap,Ve),Un.state.directionalShadowMap.length>0&&Mt.setValue(W,"directionalShadowMap",Un.state.directionalShadowMap,Ve),Un.state.spotShadowMap.length>0&&Mt.setValue(W,"spotShadowMap",Un.state.spotShadowMap,Ve),Un.state.pointShadowMap.length>0&&Mt.setValue(W,"pointShadowMap",Un.state.pointShadowMap,Ve)),ee.isSkinnedMesh){Mt.setOptional(W,ee,"bindMatrix"),Mt.setOptional(W,ee,"bindMatrixInverse");let kt=ee.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Mt.setValue(W,"boneTexture",kt.boneTexture,Ve))}ee.isBatchedMesh&&(Mt.setOptional(W,ee,"batchingTexture"),Mt.setValue(W,"batchingTexture",ee._matricesTexture,Ve),Mt.setOptional(W,ee,"batchingIdTexture"),Mt.setValue(W,"batchingIdTexture",ee._indirectTexture,Ve),Mt.setOptional(W,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Mt.setValue(W,"batchingColorTexture",ee._colorsTexture,Ve));let bi=ie.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&de.update(ee,ie,An),(Fs||We.receiveShadow!==ee.receiveShadow)&&(We.receiveShadow=ee.receiveShadow,Mt.setValue(W,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Z.environment!==null&&(xn.envMapIntensity.value=Z.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=b2()),Fs){if(Mt.setValue(W,"toneMappingExposure",E.toneMappingExposure),We.needsLights&&F0(xn,lr),Fe&&Q.fog===!0&&_e.refreshFogUniforms(xn,Fe),_e.refreshMaterialUniforms(xn,Q,se,ue,S.state.transmissionRenderTarget[F.id]),We.needsLights&&We.numLightProbeGrids>0){let kt=y,cn=0;for(let ls of S.state.lightProbeGridArray)ls.texture!==null&&(kt.textures[cn]=ls.texture,kt.min[cn]=ls.boundingBox.min,kt.max[cn]=ls.boundingBox.max,kt.resolution[cn]=ls.resolution,cn++);for(let ls in kt)kt[ls].length=cn;xn.probesSH.value=kt.textures,xn.probesMin.value=kt.min,xn.probesMax.value=kt.max,xn.probesResolution.value=kt.resolution}uo.upload(W,Rf(We),xn,Ve)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(uo.upload(W,Rf(We),xn,Ve),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Mt.setValue(W,"center",ee.center),Mt.setValue(W,"modelViewMatrix",ee.modelViewMatrix),Mt.setValue(W,"normalMatrix",ee.normalMatrix),Mt.setValue(W,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let kt=Q.uniformsGroups;for(let cn=0,ls=kt.length;cn<ls;cn++){let Lf=kt[cn];Ye.update(Lf,An),Ye.bind(Lf,An)}}return An}function F0(F,Z){F.ambientLightColor.needsUpdate=Z,F.lightProbe.needsUpdate=Z,F.sunLights.needsUpdate=Z,F.sunLightShadows.needsUpdate=Z,F.directionalLights.needsUpdate=Z,F.directionalLightShadows.needsUpdate=Z,F.pointLights.needsUpdate=Z,F.pointLightShadows.needsUpdate=Z,F.spotLights.needsUpdate=Z,F.spotLightShadows.needsUpdate=Z,F.rectAreaLights.needsUpdate=Z,F.hemisphereLights.needsUpdate=Z}function z0(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(F,Z,ie){let Q=Le.get(F);Q.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Le.get(F.texture).__webglTexture=Z,Le.get(F.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Z){let ie=Le.get(F);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(F,Z=0,ie=0){U=F,D=Z,z=ie;let Q=null,ee=!1,Fe=!1;if(F){let De=Le.get(F);if(De.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(W.FRAMEBUFFER,De.__webglFramebuffer),G.copy(F.viewport),$.copy(F.scissor),J=F.scissorTest,me.viewport(G),me.scissor($),me.setScissorTest(J),L=-1;return}else if(De.__webglFramebuffer===void 0)Ve.setupRenderTarget(F);else if(De.__hasExternalTextures)Ve.rebindTextures(F,Le.get(F.texture).__webglTexture,Le.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let lt=F.depthTexture;if(De.__boundDepthTexture!==lt){if(lt!==null&&Le.has(lt)&&(F.width!==lt.image.width||F.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(F)}}let Oe=F.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Fe=!0);let Xe=Le.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Xe[Z])?Q=Xe[Z][ie]:Q=Xe[Z],ee=!0):F.samples>0&&Ve.useMultisampledRTT(F)===!1?Q=Le.get(F).__webglMultisampledFramebuffer:Array.isArray(Xe)?Q=Xe[ie]:Q=Xe,G.copy(F.viewport),$.copy(F.scissor),J=F.scissorTest}else G.copy(j).multiplyScalar(se).floor(),$.copy(ge).multiplyScalar(se).floor(),J=pe;if(ie!==0&&(Q=T),me.bindFramebuffer(W.FRAMEBUFFER,Q)&&me.drawBuffers(F,Q),me.viewport(G),me.scissor($),me.setScissorTest(J),ee){let De=Le.get(F.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Z,De.__webglTexture,ie)}else if(Fe){let De=Z;for(let Oe=0;Oe<F.textures.length;Oe++){let Xe=Le.get(F.textures[Oe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Oe,Xe.__webglTexture,ie,De)}}else if(F!==null&&ie!==0){let De=Le.get(F.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,ie)}L=-1};function Pf(F){let Z=Le.get(F);return(Z.__readFormat!==F.format||Z.__readType!==F.type)&&(Z.__readFormat=F.format,Z.__readType=F.type,Z.__formatReadable=be.textureFormatReadable(F.format),Z.__typeReadable=be.textureTypeReadable(F.type)),Z}this.readRenderTargetPixels=function(F,Z,ie,Q,ee,Fe,Ge,De=0){if(!(F&&F.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Le.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){me.bindFramebuffer(W.FRAMEBUFFER,Oe);try{let Xe=F.textures[De],lt=Xe.format,xt=Xe.type;F.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);let He=Pf(Xe);if(He.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=F.width-Q&&ie>=0&&ie<=F.height-ee&&W.readPixels(Z,ie,Q,ee,Se.convert(lt),Se.convert(xt),Fe)}finally{let Xe=U!==null?Le.get(U).__webglFramebuffer:null;me.bindFramebuffer(W.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(F,Z,ie,Q,ee,Fe,Ge,De=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Le.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(Z>=0&&Z<=F.width-Q&&ie>=0&&ie<=F.height-ee){me.bindFramebuffer(W.FRAMEBUFFER,Oe);let Xe=F.textures[De],lt=Xe.format,xt=Xe.type;F.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);let He=Pf(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,vt),W.bufferData(W.PIXEL_PACK_BUFFER,Fe.byteLength,W.STREAM_READ),W.readPixels(Z,ie,Q,ee,Se.convert(lt),Se.convert(xt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let $t=U!==null?Le.get(U).__webglFramebuffer:null;me.bindFramebuffer(W.FRAMEBUFFER,$t);let Nt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Od(W,Nt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,vt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Fe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(vt),W.deleteSync(Nt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Z=null,ie=0){let Q=Math.pow(2,-ie),ee=Math.floor(F.image.width*Q),Fe=Math.floor(F.image.height*Q),Ge=Z!==null?Z.x:0,De=Z!==null?Z.y:0;Ve.setTexture2D(F,0),W.copyTexSubImage2D(W.TEXTURE_2D,ie,0,0,Ge,De,ee,Fe),me.unbindTexture()},this.copyTextureToTexture=function(F,Z,ie=null,Q=null,ee=0,Fe=0){let Ge,De,Oe,Xe,lt,xt,He,vt,$t,Nt=F.isCompressedTexture?F.mipmaps[Fe]:F.image;if(ie!==null)Ge=ie.max.x-ie.min.x,De=ie.max.y-ie.min.y,Oe=ie.isBox3?ie.max.z-ie.min.z:1,Xe=ie.min.x,lt=ie.min.y,xt=ie.isBox3?ie.min.z:0;else{let Mt=Math.pow(2,-ee);Ge=Math.floor(Nt.width*Mt),De=Math.floor(Nt.height*Mt),F.isDataArrayTexture?Oe=Nt.depth:F.isData3DTexture?Oe=Math.floor(Nt.depth*Mt):Oe=1,Xe=0,lt=0,xt=0}Q!==null?(He=Q.x,vt=Q.y,$t=Q.z):(He=0,vt=0,$t=0);let Pt=Se.convert(Z.format),Tn=Se.convert(Z.type),We;Z.isData3DTexture?(Ve.setTexture3D(Z,0),We=W.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ve.setTexture2DArray(Z,0),We=W.TEXTURE_2D_ARRAY):(Ve.setTexture2D(Z,0),We=W.TEXTURE_2D),me.activeTexture(W.TEXTURE0),me.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),me.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),me.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let Un=me.getParameter(W.UNPACK_ROW_LENGTH),St=me.getParameter(W.UNPACK_IMAGE_HEIGHT),ar=me.getParameter(W.UNPACK_SKIP_PIXELS),An=me.getParameter(W.UNPACK_SKIP_ROWS),Ya=me.getParameter(W.UNPACK_SKIP_IMAGES);me.pixelStorei(W.UNPACK_ROW_LENGTH,Nt.width),me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Nt.height),me.pixelStorei(W.UNPACK_SKIP_PIXELS,Xe),me.pixelStorei(W.UNPACK_SKIP_ROWS,lt),me.pixelStorei(W.UNPACK_SKIP_IMAGES,xt);let Fs=F.isDataArrayTexture||F.isData3DTexture,lr=Z.isDataArrayTexture||Z.isData3DTexture;if(F.isDepthTexture){let Mt=Le.get(F),xn=Le.get(Z),bi=Le.get(Mt.__renderTarget),kt=Le.get(xn.__renderTarget);me.bindFramebuffer(W.READ_FRAMEBUFFER,bi.__webglFramebuffer),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let cn=0;cn<Oe;cn++)Fs&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,ee,xt+cn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Le.get(Z).__webglTexture,Fe,$t+cn)),W.blitFramebuffer(Xe,lt,Xe+Ge,lt+De,He,vt,He+Ge,vt+De,W.DEPTH_BUFFER_BIT,W.NEAREST);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ee!==0||F.isRenderTargetTexture||Le.has(F)){let Mt=Le.get(F),xn=Le.get(Z);me.bindFramebuffer(W.READ_FRAMEBUFFER,R),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,P);for(let bi=0;bi<Oe;bi++)Fs?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mt.__webglTexture,ee,xt+bi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mt.__webglTexture,ee),lr?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xn.__webglTexture,Fe,$t+bi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xn.__webglTexture,Fe),ee!==0?W.blitFramebuffer(Xe,lt,Xe+Ge,lt+De,He,vt,He+Ge,vt+De,W.COLOR_BUFFER_BIT,W.NEAREST):lr?W.copyTexSubImage3D(We,Fe,He,vt,$t+bi,Xe,lt,Ge,De):W.copyTexSubImage2D(We,Fe,He,vt,Xe,lt,Ge,De);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else lr?F.isDataTexture||F.isData3DTexture?W.texSubImage3D(We,Fe,He,vt,$t,Ge,De,Oe,Pt,Tn,Nt.data):Z.isCompressedArrayTexture?W.compressedTexSubImage3D(We,Fe,He,vt,$t,Ge,De,Oe,Pt,Nt.data):W.texSubImage3D(We,Fe,He,vt,$t,Ge,De,Oe,Pt,Tn,Nt):F.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Fe,He,vt,Ge,De,Pt,Tn,Nt.data):F.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Fe,He,vt,Nt.width,Nt.height,Pt,Nt.data):W.texSubImage2D(W.TEXTURE_2D,Fe,He,vt,Ge,De,Pt,Tn,Nt);me.pixelStorei(W.UNPACK_ROW_LENGTH,Un),me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St),me.pixelStorei(W.UNPACK_SKIP_PIXELS,ar),me.pixelStorei(W.UNPACK_SKIP_ROWS,An),me.pixelStorei(W.UNPACK_SKIP_IMAGES,Ya),Fe===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&W.generateMipmap(We),me.unbindTexture()},this.initRenderTarget=function(F){Le.get(F).__webglFramebuffer===void 0&&Ve.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Ve.setTextureCube(F,0):F.isData3DTexture?Ve.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Ve.setTexture2DArray(F,0):Ve.setTexture2D(F,0),me.unbindTexture()},this.resetState=function(){D=0,z=0,U=null,me.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};function _t(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,i|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function M2(i=1024){let e=new Uint8Array(i*i),t=_t(929225),n=(o,l,h)=>{let c=(o+i)%i+(l+i)%i*i;e[c]=Math.min(255,e[c]+h)};function s(o,l,h,c,u,f){let a=Math.ceil(1.5*h),p=Math.cos(f),x=Math.sin(f),_=h>2.9;for(let d=-a;d<=a;d++)for(let m=-a;m<=a;m++){let v=o+m-Math.floor(o),b=l+d-Math.floor(l),y=(v*p+b*x)/h,M=(v*x-b*p)/(u*h),S=y*y+M*M;if(S>1.64)continue;let g=Math.exp(-2.14*S);_&&(g=.37*g+.446*Math.exp(-18*(S-.62)**2)),n(Math.floor(o)-m,Math.floor(l)-d,g*c)}}for(let o=0;o<16500;o++){let l=t()*i,h=t()*i,c=t()**6;s(l,h,.68+2.02*c,38+t()**3*187,.61+.39*t(),6.283*t())}for(let o=0;o<653;o++){let l=t()*i,h=t()*i,c=1.83+6.1*t()**3;s(l,h,c,43+92*t(),.71+.29*t(),6.283*t());for(let u=0;u<6;u++)s(l+(t()-.5)*c*5,h+(t()-.5)*c*5,1.07,51+t()*111,.781,1)}let r=new It(e,i,i,nn);return r.generateMipmaps=!0,r.minFilter=Yt,r.magFilter=pt,r.wrapS=r.wrapT=Ot,r.needsUpdate=!0,r}var wp=`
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
`,Sp=`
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
`;function Tp(){return{solarDisc:{value:new Je},warmth:{value:0},lensDepth:{value:null},cloudMask:{value:null},lensTexture:{value:M2()}}}var po=new V;function Ap(i,e,t,n,s){let r=i.solarDisc.value,o=e.sunward.value;po.copy(o).transformDirection(t.matrixWorldInverse);let l=Math.max(0,Math.min(1,(o.y+.012)/.069));if(r.set(.5,.5,0,0),i.lensDepth.value=n,i.cloudMask.value=s,i.warmth.value=e.climate.value.z,po.z>=-.05||l<=0)return;let h=-.5*t.projectionMatrix.elements[5]/po.z,c=po.x*h/t.aspect,u=po.y*h,f=1-Pn.smoothstep(Math.max(Math.abs(c),Math.abs(u)),.38,.519),a=Pn.smoothstep(-po.z,.68,.969);r.set(c+.5,u+.5,l*f*a,(.014+.005*e.climate.value.z)*h)}var w2=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,S2=`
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
}`;function Ep(i,e){let t=1,n=0;for(;i>0;i=Math.floor(i/e))t/=e,n+=t*(i%e);return n}function Cp(i){let e=new at,t=new at,n=new at,s=new V,r=new V,o=new fn,l=new V,h=new V,c=Array.from({length:2},()=>new Ft(1,1,{...i,depthBuffer:!1})),u=Object.fromEntries(Object.entries({currentImage:null,previousImage:null,sceneDepth:null,reprojection:new at,subject:new at,cameraRange:new je,focus:new Je,enable:0,moving:0,boost:0}).map(([v,b])=>[v,{value:b}])),f=new tt(new Et(2,2),new nt({vertexShader:w2,fragmentShader:S2,uniforms:u,depthTest:!1,depthWrite:!1}));f.frustumCulled=!1;let a=0,p=-1,x=0;function _(v,b,y){let M=a%12+1,S=v.projectionMatrix,g=b.height<930?1.86:1.59;S.elements[8]=(Ep(M,2)-.5)*g/b.width,S.elements[9]=(Ep(M,3)-.5)*g/b.height,v.projectionMatrixInverse.copy(S).invert(),y.jitter?.(a)}function d(v){let b=c[a&1];return b.setSize(v.width,v.height),b}function m(v,b,y,M,S,g){let w=d(y),A=c[1-(a&1)],E=A.width!==y.width||A.height!==y.height,I=b.position,C=o.angleTo(b.quaternion),T=r.distanceTo(I);e.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),u.enable.value=+(a>0&&!E&&Math.abs(p-M)<.124&&Math.abs(x-b.fov)<5&&T<22&&C<.27),u.moving.value=Math.min(1,T*3.3+C*86);let R=b.matrixWorld,P=b.projectionMatrixInverse;u.reprojection.value.copy(t).multiply(R).multiply(P),h.subVectors(s,S),n.makeTranslation(h),u.subject.value.copy(t).multiply(n).multiply(R).multiply(P),u.currentImage.value=y.texture,u.previousImage.value=A.texture,u.sceneDepth.value=y.depthTexture,u.cameraRange.value.set(b.near,b.far),u.boost.value=g,l.copy(S),l.y+=1,l.applyMatrix4(b.matrixWorldInverse);let D=-l.z;return l.applyMatrix4(b.projectionMatrix),u.focus.value.set(l.x*.5+.5,l.y*.5+.5,D,D>.1?1.05*b.projectionMatrix.elements[5]/D:0),v.setRenderTarget(w),v.render(f,b),r.copy(I),o.copy(b.quaternion),x=b.fov,p=M,t.copy(e),s.copy(S),a++,b.updateProjectionMatrix(),w}return{begin:_,filter:m,resolve:f,scratch:d}}var Rp=`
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
`,Aa=new V;function Ip(){return{emergence:{value:new Je},lightFan:{value:new V}}}function Pp(i,e,t,n){let s=e?.cloud,r=i.emergence.value;if(!s||e.film!=null){r.set(0,0,0,0);return}let o=t.sunward.value,l=Pn.smoothstep(o.y,-.007,.096),h=Math.min(1,l*1.45);if(r.set(s.inside*(.63+.37*l),s.light*h,s.edge*h,s.age),r.y<.001)return;Aa.copy(o).transformDirection(n.matrixWorldInverse);let c=.5*n.projectionMatrix.elements[5]/Math.max(.3,-Aa.z),u=Aa.x*c/n.aspect,f=Aa.y*c,a=Math.max(1,Math.abs(u)/.78,Math.abs(f)/.749);u/=a,f/=a;let p=Pn.smoothstep(-Aa.z,-.12,.97);i.lightFan.value.set(.5+u,.5+f*p+.764*(1-p),p)}var T2="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",A2=`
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
}`,E2=`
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
}`,Lp=`
${Sp}
${Rp}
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
}`;function Dp(i){let e=new Bc({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearAlpha(0);let t=new no,n=new no;t.matrixAutoUpdate=n.matrixAutoUpdate=!1;let s=new vn(56,1,.12,24e3);t.fog=new Zo(11589358,46e-5);let r=new ha(16773075,2.4);r.position.set(-.52,.63,-.52);let o=new la(16775666,10070698,2);t.add(o,r);let l={type:e.extensions.has("EXT_color_buffer_float")?_n:Rn},h=Cp(l),c=new Ft(2,2,{...l,depthTexture:new On(2,2)}),u=new Ft(1,1,{...l,depthBuffer:!1}),[f,a,p,x]=Array.from({length:4},()=>new Ft(2,2,{...l,depthBuffer:!1})),_=Object.fromEntries(Object.entries({original:c.texture,inputTex:null,blurred:a.texture,wide:x.texture,backplate:u.texture,boost:0,pulse:0,at:0,aspect:1,lens:new je,slip:new V(0,0,1),stepSize:new je,first:0,focus:new je,delta:new je}).map(([C,T])=>[C,{value:T}]));Object.assign(_,Tp(),Ip());let d=new Et(2,2),m=C=>{let T=new tt(d,new nt({uniforms:_,vertexShader:C===Lp?wp:T2,fragmentShader:C,depthTest:!1,depthWrite:!1}));return T.frustumCulled=!1,T},v=m(A2),b=m(E2),y=m(Lp),M=1;function S(C){M=C;let T=innerWidth/innerHeight,R=Math.min(Math.max(innerWidth*innerHeight<55e4?1.14:.8,devicePixelRatio*[.82,1.21,1.5][C]),Math.sqrt([144e4,8294400,10485760][C]/(innerWidth*innerHeight))),P=Math.round(innerWidth*R),D=Math.round(innerHeight*R);e.setSize(P,D,!1),c.setSize(P,D);for(let z of[f,a,p,x])z.setSize(Math.ceil(P/(z===f||z===a?3:9)),Math.ceil(D/(z===f||z===a?3:9)));_.aspect.value=T,_.delta.value.set(1/P,1/D),s.aspect=T,s.updateProjectionMatrix()}function g(C,T,R,P,D=0){_.inputTex.value=C.texture,_.stepSize.value.set(R/T.width,P/T.height),_.first.value=D,e.setRenderTarget(T),e.render(v,s)}let w=new V,A=new Ze;function E(C,T,R,P,D,z){C.setHour(z?.hour,c.height);let U=C.light.uniforms;r.position.copy(U.uSun.value),r.color.set(16773075).multiply(A.setFromVector3(U.keyLight.value)),o.color.set(16775666).multiply(A.setFromVector3(U.skyFill.value)),o.groundColor.set(10070698).multiply(A.setFromVector3(U.skyFill.value)),P*=(z?.impact??1)*(.197+.803*(1-Pn.smoothstep(z?.burst??5,.137,.52))),D*=z?.impact??1;for(let $ of t.children)$.userData.prepareShadow?.(e,s,M,T,U);t.userData.clipmap?.(s,M),t.userData.cloudShadows?.(e,s,M,T),t.userData.strata?.(s,M),t.userData.sunDepth?.draw(e,s,M,T),t.userData.grassShadow?.(e,s,M,T),t.userData.lake?.(e,s,c,C,M),h.begin(s,c,C),e.autoClear=!0,e.setRenderTarget(c),e.render(t,s),C.composite(e,s,c);let L=n.userData.condensation;if(L?.group.visible){let $=h.scratch(c);e.initRenderTarget($),e.copyTextureToTexture(c.texture,$.texture),L.texture.value=$.texture}e.autoClear=!1,e.setRenderTarget(c),e.render(n,s);let O=h.filter(e,s,c,T,R,P);_.original.value=O.texture,Ap(_,U,s,c.depthTexture,C.coverage),Pp(_,z,U,s),g(O,f,1,0,1),g(f,a,0,1),g(a,p,1.7,0),g(p,x,0,1.7),w.copy(R),w.y+=.87,w.project(s),(!Number.isFinite(w.x)||Math.abs(w.x)+Math.abs(w.y)>1.3)&&w.set(0,0,0),_.focus.value.set(.5+w.x*.5,.5+w.y*.5),_.lens.value.set(z?.focusDistance||1,z?.aperture||0),_.lens.value.y>0&&(u.setSize(Math.ceil(c.width/4),Math.ceil(c.height/4)),e.setRenderTarget(u),e.render(b,s));let G=_.slip.value.set(0,0,1);z?.speed>6&&P>.04&&(G.copy(z.v).transformDirection(s.matrixWorldInverse),G.z=-G.z),_.at.value=T,_.boost.value=P,_.pulse.value=D,e.setRenderTarget(null),e.render(y,s)}async function I(C){let T=e.getRenderTarget(),R=h.scratch(c),P;try{e.setRenderTarget(c);let L=[t,n,v,b,h.resolve,...C?.passes||[]].map(G=>e.compileAsync(G,s));e.setRenderTarget(null),L.push(e.compileAsync(y,s)),P=Promise.all(L);let O=new Set;t.traverse(G=>{let $=G.material?.uniforms;if($)for(let{value:J}of Object.values($))J?.isTexture&&J.version&&!J.isRenderTargetTexture&&!J.isDepthTexture&&O.add(J)});for(let G of O)e.initTexture(G);e.initRenderTarget(R)}finally{e.setRenderTarget(T)}await P;let D=[];function z(U){U.visible||(D.push(U),U.visible=!0)}try{e.setRenderTarget(c),n.traverse(z),n.userData.condensation.texture.value=R.texture,e.render(n,s);for(let U of t.userData.wind.effects)z(U),e.render(U,s)}finally{for(let U of D)U.visible=!1;e.setRenderTarget(T)}}return{scene:t,fx:n,camera:s,resize:S,render:E,renderer:e,prepare:I}}var Ie=(i,e=0,t=1)=>i<e?e:i>t?t:i;function q(i,e,t){return t=Ie((t-i)/(e-i)),t*t*(3-2*t)}function Np(i,e){let t=document.createElement("canvas");t.width=t.height=2304;let n=t.getContext("2d");n.drawImage(i,0,0);let s=n.getImageData(0,0,2304,2304).data,r=new Uint8Array(2304*2304*e);for(let o=0,l=0;o<s.length;o+=4)r[l++]=s[o],r[l++]=s[o+1],e===3&&(r[l++]=s[o+2]);return t.width=t.height=1,r}function C2(i){let e=new Float32Array(5308416);for(let t=0;t<e.length;){let n=0;for(let s=0;s<2304;s++,t++){let r=i[t]+256*i[t+e.length];n=n+(r>>1^-(r&1))&65535,e[t]=n*.05-80}}return e}function Fp({"relief.bin":i,...e}){let t=C2(i),n=Np(e["biomes.webp"],3),s=Np(e["sun.webp"],2),r=p=>{let x=Math.abs(p*.25+1152);return 2304-Math.abs((x<2304*2?x:x%(2304*2))-2304)};function o(p,x){return l(r(p),r(x))}function l(p,x){let _=Math.min(p|0,2302),d=Math.min(x|0,2302),m=p-_,v=x-d,b=_+d*2304;return(t[b]*(1-m)+t[b+1]*m)*(1-v)+(t[b+2304]*(1-m)+t[b+2304+1]*m)*v}let h,c,u;function f(p,x){return(p!==h||x!==c)&&(h=p,c=x,u=Math.min(2303,Math.round(r(p)))+2304*Math.min(2303,Math.round(r(x)))),u}function a(p,x,_){let d=r(p),m=r(x),v=l(r(p+3),m)-l(r(p-3),m),b=l(d,r(x+3))-l(d,r(x-3));return _&&(_.x=v,_.z=b),Math.sqrt(v*v+b*b)/6}return{assets:e,heights:t,height:o,slope:a,forest:(p,x)=>n[3*f(p,x)]/255,flower:(p,x)=>n[3*f(p,x)+1]/255,flowerHue:(p,x)=>n[3*f(p,x)+2]/255,shade:(p,x)=>{let _=2*f(p,x);return s[_]*(.43+.57*s[_+1]/255)/255},ground:(p,x)=>Math.max(0,o(p,x))}}async function zp(i){let e=window.JIANYOU.assets,t={},n=Object.keys(e).filter(r=>/\.(webp|bin|avif|png)$/.test(r)),s=0;return await Promise.all(n.map(async r=>{let o=e[r];if(r.endsWith(".bin")){let l=await fetch(o);t[r]=new Uint8Array(await new Response(l.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}else{let l=new Image;l.src=o,await l.decode(),t[r]=l}i(++s/n.length)})),Fp(t)}var go=14+10/60,Up=1/75,mo=[[5.57,"\u7834\u6653"],[6.42,"\u671D\u971E"],[7.45,"\u6E05\u6668"],[12,"\u6B63\u5348"],[go,"\u6674\u663C"],[17.63,"\u843D\u65E5"],[18.37,"\u66AE\u8272"],[22.5,"\u661F\u591C"]],Zi=i=>(i%24+24)%24;function Ea(i){let e=Math.round(Zi(i)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}var Hc=i=>["\u5B50","\u4E11","\u5BC5","\u536F","\u8FB0","\u5DF3","\u5348","\u672A","\u7533","\u9149","\u620C","\u4EA5"][Math.floor(Zi(i+1)/2)]+"\u65F6";function kp(i){return(mo.find(([e])=>e>Zi(i)+.049)||mo[0])[0]}function Ci(i,e=new V){let t=(Zi(i)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Op(){let i=new V,e=new V,t=new V,n=new V,s=new V,r=new V,o=new Je,l=new V,h=Object.fromEntries(Object.entries({sunward:i,moonward:e,keyLight:n,skyFill:s,surfaceLight:r,uSun:t,climate:o,meridian:l}).map(([p,x])=>[p,{value:x}])),c=new V,u=new V,f=NaN;function a(p){if(p===f)return;f=p,Ci(p,i);let x=i.y;e.copy(i).negate();let _=1-q(-.129,-.053,x),d=_*Math.PI,m=i.x,v=i.z,b=Math.cos(d),y=Math.sin(d);t.set(b*m-y*v,0,y*m+b*v),t.y=Math.sqrt(x*x+.0159),t.normalize();let M=q(-.23,.346,x),S=q(.021,.457,x),g=q(-.267,-.012,x)*(1-q(.001,.39,x)),w=1-q(-.31,-.054,x);o.set(x,M,g,w);let A=p*Math.PI/12;l.set(Math.sin(A),Math.cos(A),q(-.044,.003,x));let E=q(-.54,.54,-i.x);n.set(1.18,.473,.235).lerp(c.set(1.077,.833,.581),q(-.043,.177,x)).lerp(u.set(1,1,1),S),n.addScaledVector(c.set(.159,.043,-.037),g*E),n.multiplyScalar(q(-.109,.097,x)*(.91+.09*S)),n.addScaledVector(c.set(.095,.186,.341),w),n.multiplyScalar(.062+.938*Math.abs(2*_-1)),s.set(.095,.158,.282).lerp(c.set(.415,.41,.527),q(-.255,-.045,x)),s.lerp(u.set(.863,.744,.736),q(-.091,.13,x)).lerp(c.set(1,1,1),S),s.addScaledVector(c.set(.058,.033,-.023),g*E),s.addScaledVector(c.set(-.036,.032,.079),g*(1-E)),r.copy(s).multiplyScalar(.57).addScaledVector(n,.43)}return a(go),{uniforms:h,update:a,get hour(){return f}}}var Ri=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate;
#endif
`;var Bp=`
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
`;var Vp=`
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
  // Rim and erosion together are bounded by [-.12214, .11086].
  // The density smoothstep is constant beyond these padded limits.
  if(c<-.088)return 0.;
  if(detail&&c<.283){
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
`;function Gp(i){let{data:e,width:t}=i.image,n=new Float64Array(4);function s(l,h,c){l=l*t-.5,h=h*t-.5,c=c*t-.5;let u=Math.floor(l),f=Math.floor(h),a=Math.floor(c);l-=u,h-=f,c-=a,u=(u%t+t)%t,f=(f%t+t)%t,a=(a%t+t)%t;let p=u===t-1?4-4*t:4,x=f===t-1?(1-t)*4*t:4*t,_=a===t-1?(1-t)*4*t*t:4*t*t,d=4*(u+t*(f+t*a));for(let m=0;m<4;m++){let v=d+m,b=(e[v]*(1-l)+e[v+p]*l)*(1-h)+(e[v+x]*(1-l)+e[v+p+x]*l)*h,y=(e[v+_]*(1-l)+e[v+p+_]*l)*(1-h)+(e[v+x+_]*(1-l)+e[v+p+x+_]*l)*h;n[m]=(b*(1-c)+y*c)/255}return n}function r(l,h,c,u,f){let a=(h-674)/889;if(a<-.11||a>1)return 0;let p=l-1500,x=c+2550,_=l-1.65*u,d=c+.482*u,[m,v,b,y]=s((_-1060)*138e-6,h*206e-6,(d-500)*138e-6),M=c+1147*(b-.493)-436*q(-70,1441,l),S=(1-q(1480**2,3890**2,p*p+x*x))*(1-q(-2940,-1009,M)),g=(1-q(-4420,-2910,c))*(1-q(.2,.71,a)),w=a+(y-.47)*.27+(.5-m)*.115;if(w<=0)return 0;let A=1-q(840,2200,Math.hypot(l-380,c+420)),E=q(-.03,.308,w+.191*b+.151*y-.182),I=S*(1-q(.213,.68,a))*(.25+.75*E),C=A*.157+.361*(1-q(0,.222,w))+.359*a*a+.152*q(-3390,-1480,c)*(1-E)+.064*q(-3130,-1420,c)*(1-q(-710,406,c)),T=m+.131*(b-.5)+.331*S+.411*g+.316*I-C-.657-.043*q(-1570,821,c),R=((l-112)/571)**2+((c-2617)/467)**2,P=(a-.49+.171*(y-.5))/.195;T=Math.max(T,.459+.411*(b-.5)+.255*(v-.54)-.536*R-.51*P*P);let D=-.707107*(l-2450+c+3250),z=.707107*(l-2450-c-3250),U=q(32,234,D)*(1-q(1310,2080,D))*(1-q(109,564,Math.abs(z)+148*(b-.48))),L=.17+.21*(v-.48)+.11*(y-.47)+.0049*(1208-h);T+=(Math.max(L-.045,Math.min(L+.147,T))-T)*U*q(824,1039,h);let O=((D+84)/242)**2+(z/320)**2;if(T=Math.min(T,.0062*(1066-h)+.584*O+.513*(v-.47)),T<-.27)return 0;let[G,$]=s(_*69e-5+y*.057,h*69e-5+y*.057,d*69e-5+y*.057);if(T+=.338*($-.486)+.182*(G-.5),T<.22){let[J,H]=s(_*.00236+.1+G*.11,h*.00236+u*72e-5+G*.11,d*.00236+.4+G*.11);if(T+=.124*(H-.527)+.072*(J-.5),f){let[,te,,re]=s(_*.00671+J*.09,h*.00671+J*.09+u*.001,d*.00671+J*.09+.1);T+=.044*(te-.528)+.031*(re-.5)}}return q(.008,.149,T)*q(0,.13,w)*(1-q(.83,1,a))}function o(l,h,c,u,f){let a=(h-1530)/1450;if(a<=0||a>=1)return 0;let p=l-2.13*u,x=c+.659*u,_=q(1630,2870,Math.hypot(l-1500,c+2550)),[d,,m,v]=s(93e-6*p+.017,146e-6*h+.17,101e-6*x+.51),b=d+.22*v+.085*m-.824+.128*(_-1)+.022-.144*q(-2850,-860,c);if(b-=.36*(1-q(0,.231,a))+.257*a*a,b<-.231)return 0;let[y,M]=s(p*49e-5+d*.079,h*49e-5+d*.079,x*49e-5+d*.079);b+=.346*(M-.417)+.163*(y-.5);let S=.17*y+u*4e-4,[g,w,,A]=s(p*.00152+S,h*.00152+S,x*.00152+S);return b+=.114*(w-.52)+.071*(A-.5),f&&Math.abs(b)<.177&&(b+=.048*(s(p*.004731+g*.117,h*.004731+g*.117,x*.004731+g*.117)[1]-.57)),q(.024,.159,b)*q(0,.19,a)*(1-q(.666,1,a))}return(l,h,c,u=0,f=1)=>Math.max(r(l,h,c,u,f),o(l,h,c,u,f))}var Ra=6.35,vr=22,ku=.052,Wc=()=>({p:new V,t:0,power:0,vapor:0});function Ca(i,e,t,n,s){return i.p.copy(e),i.t=t,i.power=n,i.vapor=s,i}function R2(){let i=Array.from({length:Math.ceil(Ra/ku)+3},Wc),e=Wc(),t=Wc(),n=Wc(),s=new V,r=new V,o=Array.from({length:vr*4},()=>new Je),l=new V,h=new V,c=Array.from({length:vr*2},()=>new V),u={vortexTail:{value:c},vortexData:{value:o},vortexTotal:{value:0},vortexMin:{value:l},vortexMax:{value:h}},f=0,a=0,p=0,x=g=>i[(f+g)%i.length],_=(g,w,A,E)=>{f=(f+i.length-1)%i.length,a=Math.min(a+1,i.length),Ca(x(0),g,w,A,E)},d=g=>g<0?t:g===0?e:x(g-1);function m(g,w,A){if(Math.max(g.power,w.power)<.007||A-w.t>Ra+.23)return;let E=u.vortexTotal.value*4;s.subVectors(w.p,g.p);let I=s.lengthSq();I<5e-4||(o[E].set(g.p.x,g.p.y,g.p.z,A-g.t),o[E+1].set(s.x,s.y,s.z,g.t-w.t),o[E+2].set(1/I,g.power,w.power,Math.sqrt(I)),o[E+3].set(g.vapor,w.vapor,0,0),l.min(g.p).min(w.p),h.max(g.p).max(w.p),u.vortexTotal.value++)}let v=new Uint16Array(i.length+1),b=new Uint16Array(v.length),y=new Float64Array(v.length);function M(g,w,A){if(v[g]=w,y[g]=0,w<=g+1)return;let E=d(g),I=d(w);s.subVectors(I.p,E.p);let C=Math.max(1e-5,E.t-I.t),T=C/1.9,R=g+w>>1;for(let P=g+1;P<w;P++){let D=d(P),z=(E.t-D.t)/C;r.subVectors(D.p,E.p).addScaledVector(s,-z);let U=.27+(A-D.t)*.53,L=D.power-E.power-(I.power-E.power)*z,O=D.vapor-E.vapor-(I.vapor-E.vapor)*z,G=Math.max(D.power,E.power,I.power),$=Math.max(r.lengthSq()*Math.min(1,G*10)/(U*U),L*L*219,O*O*43*G);$>T&&(T=$,R=P)}b[g]=R,y[g]=T}function S(g,w,A,E,I,C,T=1){let R=g-n.t,P=A.length(),z=q(445,600,w.y)*(1-q(2970,3120,w.y))*q(13,81,P)*(.62+.38*E)*(I?1.093:1)*q(0,.16,T);if((C||R<0||R>.2)&&(a=0,f=0,p=g,Ca(n,w,g,z,T),_(w,g,z,T)),R>0&&!C)for(;p+ku<=g;){p+=ku;let L=Ie((p-n.t)/R);r.lerpVectors(n.p,w,L),_(r,p,n.power+(z-n.power)*L,n.vapor+(T-n.vapor)*L)}for(Ca(e,w,g,z,T),Ca(n,w,g,z,T);a>0&&g-x(a-1).t>Ra+.17;)a--;if(u.vortexTotal.value=0,l.setScalar(1e8),h.setScalar(-1e8),!z&&!x(0).power){let L=!1;for(let O=1;O<a;O++)if(x(O).power>.007){L=!0;break}if(!L)return}if(z>.01){let L=19+z*(57+P*.202);Ca(t,w,g+L/Math.max(52,P),.001,T),t.p.addScaledVector(A,L/P),m(t,e,g)}if(a){M(0,a,g);for(let L=1+u.vortexTotal.value;L<vr;L++){let O=1,G=-1;for(let H=0;H<a;H=v[H])y[H]>O&&(O=y[H],G=H);if(G<0)break;let $=b[G],J=v[G];M(G,$,g),M($,J,g)}for(let L=0;L<a;L=v[L])m(d(L),d(v[L]),g)}let U=.25+Math.max(l.length(),h.length())*2e-6;for(let L=u.vortexTotal.value-1;L>=0;L--){let O=o[L*4],G=o[L*4+1],$=c[2*L],J=c[2*L+1];$.set(O.x+G.x,O.y+G.y,O.z+G.z),J.copy($),$.min(O).addScalar(-U),J.max(O).addScalar(U),L+1<u.vortexTotal.value&&($.min(c[2*L+2]),J.max(c[2*L+3]))}l.addScalar(-92),h.addScalar(92)}return{advance:S,uniforms:u}}function Hp(i){let e=R2(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},n=new V,s=new V,r=-1,o=-1,l=0,h=!1,c=0,u=0,f=0;function a(p){let{p:x,v:_,clock:d}=p,m=d-r,v=p.transit!==o||m<0||m>.218||s.distanceToSquared(x)>(4+m*383)**2;if(!v&&m<=0)return;s.copy(x),o=p.transit,r=d,v?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,l=0,h=!1,u=0,c=x.y):t.age+=m;let{x:b,y,z:M}=x,S=y>540&&y<3050,g=(C,T,R)=>i(b+C,y+T,M+R,d),w=0,A=0;if(S){w=g(0,0,0)*.38+(g(6,3,-3)+g(-6,-3,3))*.21+(g(-2,7,-4)+g(2,-7,4))*.1;let C=.5*(g(-7,-32,4)+g(7,-32,-4)),T=.49*g(0,-58,0)+.27*(g(9,-52,-7)+g(-9,-51,7));A=q(.01,.68,Math.max(w,g(0,16,0)*.73,C,g(0,-17,0),.61*T))}t.near+=(A-t.near)*(v?1:1-Math.exp(-m*(A>t.near?21:9.4))),e.advance(d,x,_,p.boost,p.paired||p.film!==null,v,t.near),t.density=w,t.inside+=(q(.016,.69,w)-t.inside)*(v?1:1-Math.exp(-m*(w>t.inside?7.7:13.4)));let E=_.y>7&&x.y>=f-.001;if(f=y,t.wind=Math.max(t.inside,.61*t.near)*q(10,150,p.speed),v)return;if(E&&w>.18?(l<.01&&(c=y),l+=m*(.17+.83*w)*Math.min(292,_.y),u=Math.max(u,_.y),l>23&&y-c>31&&(h=!0)):!E||!S?(l=u=0,h=!1):h||(l=Math.max(0,l-m*31)),h&&w<.28&&.25*g(0,13,0)+.26*g(2,29,1)+.24*g(-2,55,0)+.16*g(3,90,0)+.09*g(0,135,0)<.091&&w<.173){let T=q(-.007,.118,Ci(p.hour,n).y);T>.005&&t.age>2.6&&p.film===null&&!p.photo&&(t.age=0,t.strength=T*(.39+.61*q(8,131,u))*(.72+.28*q(23,121,l)),t.crossings++),l=u=0,h=!1}let I=t.age;t.light=t.strength*q(0,.079,I)*(1-q(.096,1.52,I))*Math.exp(-1.17*Math.max(0,I-.112)),t.edge=t.strength*q(0,.065,I)*(1-q(.074,.453,I))}return{state:t,advance:a,uniforms:e.uniforms,sample:i}}var Wp=`
uniform vec4 vortexData[${4*vr}];
uniform int vortexTotal;
uniform vec3 vortexTail[${vr*2}];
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
  for(int i=0;i<${vr};i++){
    if(i>=vortexTotal)break;
    // Keep the cheap first links. Only stop if the box enclosing ALL
    // remaining segments is already farther than the best projection.
    if(i>=2){
      vec3 margin=max(vec3(0.),max(vortexTail[2*i]-p,p-vortexTail[2*i+1]));
      if(dot(margin,margin)>distance2)break;
    }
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
  float heal=1.-smoothstep(1.22,${Ra},t);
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
`;function I2(){let t=231,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=new Uint8Array(884736*4);function r(a){let p=new Float32Array(884736),x=Float32Array.from({length:a*a*a},n),_=new Int32Array(96),d=new Int32Array(96),m=new Float32Array(96);for(let b=0;b<96;b++){let y=b*a/96;_[b]=Math.floor(y),d[b]=(_[b]+1)%a;let M=y-_[b];m[b]=M*M*(3-2*M)}let v=0;for(let b=0;b<96;b++)for(let y=0;y<96;y++){let M=(_[b]*a+_[y])*a,S=(_[b]*a+d[y])*a,g=(d[b]*a+_[y])*a,w=(d[b]*a+d[y])*a,A=m[b],E=m[y];for(let I=0;I<96;I++){let C=_[I],T=d[I],R=m[I];p[v++]=((x[M+C]*(1-R)+x[M+T]*R)*(1-E)+(x[S+C]*(1-R)+x[S+T]*R)*E)*(1-A)+((x[g+C]*(1-R)+x[g+T]*R)*(1-E)+(x[w+C]*(1-R)+x[w+T]*R)*E)*A}}return p}let o=r(6),l=r(12),h=r(24),c=r(48),u=new Float32Array(884736);for(let a=0;a<950;a++){let p=n()*96,x=n()*96,_=n()*96,d=6+n()*6,m=1/(d*d);for(let v=Math.ceil(_-d);v<=_+d;v++){let b=(v-_)**2;for(let y=Math.ceil(x-d);y<=x+d;y++){let M=b+(y-x)**2;if(M>d*d)continue;let S=((v+96)%96*96+(y+96)%96)*96;for(let g=Math.ceil(p-d);g<=p+d;g++){let w=1-(M+(g-p)**2)*m,A=S+(g+96)%96;w>u[A]&&(u[A]=w)}}}}for(let a=0;a<884736;a++)s[a*4]=255*(.58*o[a]+.25*l[a]+.12*h[a]+.05*c[a]),s[a*4+1]=255*(.64*u[a]+.22*h[a]+.14*c[a]),s[a*4+2]=255*o[a],s[a*4+3]=255*(.55*l[a]+.3*h[a]+.15*c[a]);let f=new eo(s,96,96,96);return f.minFilter=f.magFilter=pt,f.wrapS=f.wrapT=f.wrapR=Ot,f.needsUpdate=!0,f}function P2(i){let t=new Float32Array(589824),n=new Uint8Array(768*768);if(i?.heights)for(let r=0;r<768;r++)for(let o=0;o<768;o++){let l=r*768+o,h=i.heights[r*3*(768*3)+o*3],c=o&&r?t[l-768-1]-12*.63/.52:0;t[l]=Math.max(h,c),n[l]=Math.max(0,Math.min(255,Math.round(t[l]/8)))}let s=new It(n,768,768,nn);return s.minFilter=s.magFilter=pt,s.needsUpdate=!0,s}function L2(){let t=new Uint8Array(1024),n=new Float32Array(1024),s=[];for(let l=-5;l<=5;l++)for(let h=-5;h<=5;h++)s.push([l,h,Math.exp(-(l*l+h*h)/3.5)]);let r=427;for(let l=0;l<1024;l++)n[l]=.007*((r=Math.imul(196314165,r)+907633515>>>0)/4294967296);for(let l=0;l<1024;l++){let h=0;for(let f=1;f<1024;f++)n[f]<n[h]&&(h=f);let c=h%32,u=h>>5;t[h]=l>>2,n[h]=1e3;for(let[f,a,p]of s)n[(u+a&31)*32+(c+f&31)]+=p}let o=new It(t,32,32,nn);return o.wrapS=o.wrapT=Ot,o.needsUpdate=!0,o}var Xp=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${Ri}
uniform float uHeight;
varying vec2 vUv;
varying vec3 vRay;
`,D2=`
${Xp}
${Bp}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,qp=`
${Xp}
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
  // The remaining [0,1] noise taps can add at most .094652 + .036268.
  // Skip taps only if the full sum is already outside the density ramp.
  if(detail && f<.22){
    if(f<-.124)return 0.;
    vec4 edge = textureLod(uNoise,p*.00236+vec3(.1,uTime*.00072,.4)+cell.r*.11,0.);
    f+=.124*(edge.g-.527)+.072*(edge.r-.5);
    if(f<-.029)return 0.;
    if (uQuality>.5 && f<.189) {
      vec4 turbulence=textureLod(uNoise,p*.00671+edge.r*.09+vec3(0.,uTime*.001,.1),0.);
      f+=.044*(turbulence.g-.528)+.031*(turbulence.a-.5);
    }
  }
  return smoothstep(.008,.149,f)*smoothstep(0.,.13,h0)*(1.-smoothstep(.83,1.,h));
}
`,N2=`
${qp}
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
`,F2=`
${qp}
${Wp}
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
${Vp}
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
    if(k<=235.||k>=3720.||p.y<117.||p.y>499.)continue;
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
`,z2=`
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
`;function Xc(i,e,t=1,n=!1){let s=new bt;s.setAttribute("position",new st([-1,-1,0,3,-1,0,-1,3,0],3));let r=new nt({uniforms:i,depthWrite:!1,depthTest:!0,transparent:n,premultipliedAlpha:n,vertexShader:`
      varying vec2 vUv;
      varying vec3 vRay;
      void main(){
        vUv=position.xy*.5+.5;
        vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],(position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.) *mat3(viewMatrix);
        gl_Position=vec4(position.xy,${t===1?"1.":"-projectionMatrix[2][2]+projectionMatrix[3][2]/15."},1.);
      }
    `,fragmentShader:e}),o=new tt(s,r);return o.frustumCulled=!1,o.renderOrder=9998,o}function Yp(i,e){let t=Array.from({length:2},()=>new Ft(2,2,{depthBuffer:!1,type:_n}));for(let d of t)d.texture.name="Cloud radiance and coverage";let n=Op(),s={...n.uniforms,uHeight:{value:1080},uJitter:{value:L2()},uShift:{value:0},uCeiling:{value:P2(e)},uNoise:{value:I2()},uTime:{value:0},uQuality:{value:1},uClip:{value:new je},uDepth:{value:null},uTexel:{value:new je},uLayer:{value:t[0].texture}},r=new Ft(512,512,{depthBuffer:!1,format:Xi}),o=Hp(Gp(s.uNoise.value));e&&(e.cloudMotion=o),Object.assign(s,o.uniforms);let l=new V,h=i.userData.weather={...n.uniforms,billows:s.uNoise,cloudShade:{value:r.texture},cloudOrigin:{value:l}},c=Xc({...s,...h,groundHeight:{value:null}},N2);c.material.depthTest=!1;let u=new V(1e6,1e6,0),f=new V,a=-1e6;i.userData.cloudShadows=(d,m,v,b)=>{if(!v){l.z=0,a=-1e6;return}let{x:y,z:M}=m.position;(Math.hypot(y-u.x,M-u.y)>1760||Math.abs(b-a)>4.6||f.distanceToSquared(s.uSun.value)>72e-6)&&(f.copy(s.uSun.value),c.material.uniforms.groundHeight.value=i.userData.relief,u.set(24*Math.round(y/24),24*Math.round(M/24),1/12288),l.copy(u),d.autoClear=!0,d.setRenderTarget(r),d.render(c,m),a=b),l.set(u.x+1.65*(b-a),u.y-.482*(b-a),u.z)};let p=Xc(s,D2);i.add(p);let x=Xc(s,F2),_=Xc(s,z2,15,!0);return x.material.depthTest=!1,{light:n,flow:o,passes:[c,x,_],coverage:t[0].texture,setHour(d=go,m=1080){n.update(d),s.uHeight.value=m},jitter(d){s.uShift.value=d*.61803398875%1},update(d,m,v,b=1){s.uTime.value=d,s.uQuality.value=b},composite(d,m,v,b=!1){let y=t[+b];if(s.uLayer.value=y.texture,!v.depthTexture)return;let M=Math.min(2,Math.max(0,Math.round(s.uQuality.value))),S=Math.min([.39,.652,.793][M],Math.sqrt([218e3,107e4,189e4][M]/(v.width*v.height))),g=Math.max(1,Math.ceil(v.width*S)),w=Math.max(1,Math.ceil(v.height*S));y.texture.type!==v.texture.type&&(y.dispose(),y.texture.type=v.texture.type),y.setSize(g,w),s.uDepth.value=v.depthTexture,s.uClip.value.set(m.near,m.far),s.uTexel.value.set(1/g,1/w);let A=d.getRenderTarget(),E=d.autoClear;d.autoClear=!1,d.setRenderTarget(y),d.render(x,m),d.setRenderTarget(v),d.render(_,m),d.setRenderTarget(A),d.autoClear=E}}}var{cos:Ms,sin:Ii,PI:U2,sqrt:Zp,min:Ou,max:$p}=Math,Pi=(i,e,t)=>i+(e-i)*t,Li=()=>new V,$s=()=>new fn,xo=.445,Ia=.441,k2=.077,jp=xo+Ia-.002;function Jp(i,e,t,n,s,r,o){let l=new at,h=new pi,c=$s(),u=$s(),f=$s(),a=$s(),p=$s(),x=$s(),_=$s(),d=Li(),m=Li(),v=Li(),b=Li(),y=Li(),M=Li(),S=Li(),g=Li(),w=[0,1].map(()=>({hip:Li(),ankle:Li(),boot:$s(),offset:Li()})),A=.948;function E(C,T,R,P){let D=T.x-R.x,z=T.z-R.z,U=D*Ms(P)+z*Ii(P),L=-D*Ii(P)+z*Ms(P);p.setFromEuler(h.set(T.pitch,P-T.yaw,T.roll,"YXZ")),x.setFromAxisAngle(m.set(1,0,0),T.rollOff),C.boot.copy(p).multiply(x);let O=T.rollOff>0?.064:-.171;C.ankle.set(U,T.y-R.y,L).add(g.set(0,0,O).applyQuaternion(p)).add(g.set(0,k2,-O).applyQuaternion(C.boot))}function I(C,T,R,P){y.subVectors(C.ankle,C.hip);let D=Ie(y.length(),.174,xo+Ia-1e-4);y.normalize(),M.set(.097*T.sign,0,-1),M.addScaledVector(y,-M.dot(y)).normalize();let z=(xo**2-Ia**2+D*D)/(2*D),U=Zp($p(1e-5,xo**2-z*z));S.copy(y).multiplyScalar(z).addScaledVector(M,U),o.value[P].copy(S).add(C.hip).sub(d).applyQuaternion(_).y+=1,o.value[P+2].copy(C.ankle).sub(d).applyQuaternion(_).y+=1,v.copy(S).normalize().negate(),m.crossVectors(y,S).normalize(),b.crossVectors(m,v),l.makeBasis(m,v,b),f.setFromRotationMatrix(l);let L=-Math.acos(Ie((D*D-xo**2-Ia**2)/(2*xo*Ia),-1,1));T.thigh.position.lerp(C.offset,R),T.thigh.quaternion.slerp(u.copy(c).invert().multiply(f),R),T.knee.rotation.x=Pi(T.knee.rotation.x,L,R),a.setFromAxisAngle(m.set(1,0,0),L),T.foot.quaternion.slerp(u.copy(f).multiply(a).invert().multiply(C.boot),R)}return(C,T,R)=>{let P=C?.weight||0;if(r.value.x=P,!P){A=.948;return}let D=C.walk,z=C.run*D,U=U2*C.beat,L=Ms(U),O=Ii(U),G=-i.rotation.y,$=-.028*D*Ii(U-.18)+.008*(1-D)*Ii(T*1.26),J=-.014-.018*D-.109*z-.79*C.bow,H=(.108*D+.033*z)*Ms(U-.23)-.082*C.turn,te=(.038*D-.013*z)*Ii(U-.28)-.067*C.turn;c.setFromEuler(h.set(J,H,te,"YXZ"));let re=.917-.029*Ms(U*2-.24),ue=.89-.044*Ms(U*2-1.38),se=.85-.053*Ms(U*2+.86),ye=Pi(Pi(re,ue,C.run),se,C.descent),ne=Pi(.947+.0038*Ii(T*1.81),ye,D)-C.bow,j=1.1;for(let ge=0;ge<2;ge++){let pe=w[ge],xe=s[ge].sign;E(pe,C.feet[ge],C,G),pe.offset.set(.081*xe,.977+.012*xe*D*O,xe*.055*D*L),pe.hip.copy(pe.offset),pe.hip.y-=1,pe.hip.applyQuaternion(c),pe.hip.x+=$,pe.hip.y+=.023;let Ae=pe.ankle.x-pe.hip.x,oe=pe.ankle.z-pe.hip.z;j=Ou(j,pe.ankle.y-pe.hip.y+Zp($p(.29,jp*jp-Ae*Ae-oe*oe)))}ne=Ou(ne,j),R>0&&(A+=Ie(ne-A,-2.5*R,1.45*R)*(1-Math.exp(-R*59))),A=Ie(Ou(A,j+.002),.661,.975),e.position.x=$*P,e.position.y=Pi(e.position.y,A+.023,P),e.position.z*=1-P,e.quaternion.slerp(c,P),t.rotation.x=Pi(t.rotation.x,-.046-J*.86+.009*D*Ms(U*2+.32)+.015*Ii(T*1.43),P),t.rotation.y=Pi(t.rotation.y,-H*.81-.159*C.turn+.058*Ii(T*.71)*(1-D),P),t.rotation.z=Pi(t.rotation.z,-te*.81,P),r.value.set(P,D,z,U),_.copy(c).invert(),d.set($,A+.023,0);for(let ge=0;ge<2;ge++){let pe=n[ge],xe=s[ge].sign,Ae=xe*Ms(U-.18);pe.rotation.x=Pi(pe.rotation.x,-.207-.193*z+(.341*D+.253*z)*Ae+.032*Ii(2.01*T+xe)*(1-D),P),pe.rotation.y=Pi(pe.rotation.y,xe*(.061+.087*D+.173*z),P),pe.rotation.z=Pi(pe.rotation.z,xe*(.185+.021*Ae*D+.077*z+.021*Ii(1.61*T+xe)),P),w[ge].hip.y+=A,I(w[ge],s[ge],P,ge)}}}var qc=`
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
`,Dn=`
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
`;function Bu(){let i=new On(2,2,ai);return i.compareFunction=ba,i.minFilter=i.magFilter=pt,new Ft(2,2,{format:nn,depthTexture:i})}var js=i=>(i.layers.enable(3),i);function vo(i){if(i.userData.sunDepth)return i.userData.sunDepth;let e=new V(-.52,.66,-.52).normalize(),t=new ys(-1,1,1,-1,.1,1200);t.position.copy(e).multiplyScalar(520),t.lookAt(0,0,0),t.layers.set(3);let n=Bu(),s=n.depthTexture,r=new V,o=new at,l=new Je(0,0,0,0),h={uSolar:{value:o},uShadowRegion:{value:l},uShade:{value:null},uCaster:{value:0}},c=-9;function u(f,a,p,x){if(p===0){l.w=0,c=-9;return}let _=p===1?148:224,d=p===1?2560:3584,m=2*_/d,v=a.position,b=i.userData.weather.uSun.value,y=b.distanceToSquared(e)>3e-6;e.copy(b),!(!y&&x-c<1/40&&x>=c&&r.distanceToSquared(v)<.54&&n.width===d)&&(c=x,n.setSize(d,d),r.copy(v).divideScalar(m).round().multiplyScalar(m),t.position.copy(r).addScaledVector(e,520),t.lookAt(r),t.left=t.bottom=-_,t.top=t.right=_,t.updateProjectionMatrix(),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),l.set(r.x,r.y,r.z,1/_),h.uCaster.value=1,h.uShade.value=null,f.autoClear=!0,f.setRenderTarget(n),f.render(i,t),h.uCaster.value=0,h.uShade.value=s)}return i.userData.sunDepth={uniforms:h,draw:u}}function Kp(i){let e=new V(-.52,.63,-.52).normalize(),t=new ys(-1.42,1.42,1.42,-1.42,.1,6.1),n=Bu(),s=n.depthTexture,r=new V,o=new at,l={figLight:{value:e},figNight:{value:0},figMap:{value:null},figVP:{value:o},figShadow:{value:0}},h=-10,c=0;return i.userData.prepareShadow=(u,f,a,p,x)=>{let _=e.distanceToSquared(x.uSun.value)>1e-6;e.copy(x.uSun.value),l.figNight.value=1-x.climate.value.y;let d=f.position.distanceTo(i.position);if(l.figShadow.value=a&&i.visible?1-Pn.smoothstep(d,6.3,13):0,!l.figShadow.value)return;let m=d<3.9&&a>0?1536:a===2?1024:640;if(!_&&p===h&&c===m&&r.distanceToSquared(i.position)<1e-5)return;n.setSize(m,m),c=m,h=p,r.copy(i.position),t.position.copy(r).addScaledVector(e,3.1),t.position.y+=1,t.lookAt(r.x,r.y+1,r.z),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let v=l.figShadow.value;l.figMap.value=null,l.figShadow.value=0,u.autoClear=!0,u.setRenderTarget(n),u.render(i,t),l.figMap.value=s,l.figShadow.value=v},l}function Qp(i){let e=new ys(-1,1,1,-1,.1,95),t=new V(-.52,.66,-.52).normalize(),n=new V;e.position.copy(t),e.lookAt(0,0,0),e.layers.set(5);let s=Bu(),r=s.depthTexture,o=new at,l=new Je,h={herbMap:{value:null},herbVP:{value:o},herbArea:{value:l}},c=-10;return i.userData.grassShadow=(u,f,a,p)=>{if(!a||!i.userData.inGrass){l.w=0,c=-10;return}let x=a===1?12:16,_=a===1?1280:2048,d=i.userData.weather.uSun.value,m=d.distanceToSquared(t)>3e-6;if(t.copy(d),!m&&p>=c&&p-c<1/48&&s.width===_&&n.distanceToSquared(f.position)<.13)return;c=p;let v=2*x/_;s.setSize(_,_),n.copy(f.position).divideScalar(v).round().multiplyScalar(v),l.set(n.x,n.y,n.z,1/x),e.position.copy(n).addScaledVector(t,48),e.lookAt(n),e.left=e.bottom=-x,e.right=e.top=x,e.updateProjectionMatrix(),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u.autoClear=!0,u.setRenderTarget(s),u.render(i,e),h.herbMap.value=r},h}var em=`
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
`;var{sin:ct,cos:mi,pow:$i,PI:Gt,abs:yr,max:ji,min:$c,sqrt:O2,exp:Gu}=Math,Zc=Gt*2,li=(i,e,t)=>i+t*(e-i),jc=i=>ji(0,$c(i,1)),on=(i,e,t)=>{let n=jc((t-i)/(e-i));return n*n*(3-2*n)},yo=i=>Gu(-i*i),wt=(i,e)=>Gu(-i*i-e*e),Yc=(...i)=>new V(...i),gi=i=>new Ze(i),La=(i,e,t)=>[i*.001,e*.001,t*.001],Pa=[-1,1],tm=[[-1,.12,-69,-68.9,0],[0,7,-75,-58,0],[4,18.3,-82,-42,0],[9,26.5,-86.1,-29,1],[17,34.3,-88.1,-16,3],[24,40.3,-86.2,2,5],[34,47.3,-87.24,21,9],[45,53.4,-89.6,45,12],[55,58.5,-88.3,63,13],[69,63.6,-87,80,9],[80,68,-87.6,94,5],[92,71.6,-87.5,102,2],[105,72,-87.3,106,0],[117,71.1,-88.8,108,0],[130,71.5,-89,108,0],[151,72.2,-86.7,104,0],[170,69,-82.5,97,0],[190,60,-70,85,0],[205,51,-56,66,0],[219,32,-32,43,0],[226,.12,8.9,9,0]];function nm(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=i[ji(0,t-2)],o=i[$c(i.length-1,t+1)],l=s[0]-n[0],h=jc((e-n[0])/l),c=1-h,u=[];for(let f=1;f<n.length;f++)u.push(c*c*h*l*(s[f]-r[f])/(s[0]-r[0])+h*h*c*l*(n[f]-o[f])/(o[0]-n[0])+c*c*(1+2*h)*n[f]+h*h*(1+2*c)*s[f]);return u}function im(i,e,t,n,s){let r=(s-n)*.5,o=yr(i),l=$c(.9999999,o/t),h=1-O2(1-l*l),c=.38*on(10,39,e)*(1-.41*on(113,178,e)),u=n+r*h*(1-c*(1-h)),f=(o-31)/20,a=e-105-.14*(o-31);u+=5.88*wt(f,a/12.18)+1.41*wt((o-19)/7.7,(e-111)/12),u-=3.34*wt((o-29)/24,(e-122-.155*(o-24))/8.96),u-=4.36*wt((o-40)/24,(e-86-.143*(o-41))/16.1),u+=1.76*wt((o-43)/12,(e-57)/15),u-=1.29*wt((o-29)/14,(e-95-.11*(o-32))/4.7);let p=on(59,73.84,e)*(1-on(91,139,e)),x=15.6-7.16*on(67,109,e);return u-=x*p*yo(i/(10.65+2.82*on(79,116,e))),u-=5.38*wt(i/8.48,(e-71.8)/6.32)+2.89*wt(i/12.8,(e-78)/17),u-=5.37*wt(i/4.86,(e-65.2)/4.95),u-=7.27*wt((o-11.33)/5.08,(e-68.9)/5.69),u+=2.8*wt((o-8.67)/3.97,(e-65.1-.29*(o-9))/1.94),u+=1.76*wt((o-16.7)/2.47,(e-69)/5.3),u+=.97*wt((o-11.64+.67*(e-72))/2.41,(e-73)/4.65),u+=1.35*wt(i/3.19,(e-56.8)/6.92),u-=3.49*wt(i/20,(e-48.7)/11.8),u+=1.5*wt((o-23.2)/4.14,(e-42.7)/4.11)+1.16*wt(i/14,(e-31)/3.95),u-=1.49*wt(i/18,(e-18)/9.8),u}function _o(i,e,t=0){return La(i,e,im(i,e,...nm(tm,e))-t)}var B2=gi(16044477),V2=gi(15046547),G2=gi(7875886),Vu=gi(12353646);function sm(i,e){let t=yr(i),n=e-105-.135*(t-31),s=wt((t-31)/20.4,n/11.9),r=wt((t-16)/10,(e-110)/14),o=wt((t-10)/4.7,(e-86)/17),l=1-on(0,32,e),h=B2.clone();h.lerp(Vu,.31*on(39,76,t)+.16*wt((t-45)/12,(e-55)/13)+.09*l),h.lerp(V2,.214*wt((t-40)/23,(e-83)/15)+.43*wt(i/18,(e-70)/9)+.29*wt(i/20,(e-43)/10)),h.lerp(G2,jc(.31*r+.25*o+.72*s+.29*wt((t-32)/19,(n-7.5)/6.2)+.37*wt((t-22)/4.2,(e-44)/3.7)+.284*wt(i/16,(e-63.3)/3.55)+.32*wt(i/13,(e-33)/4.3)+.125*wt((t-16.67+.13*(e-69))/2.4,(e-69)/6.9)+.133*wt(i/4.13,(e-57)/6.6))),h.lerp(gi(5516075),.65*wt((t-8.4)/4.1,(e-64.74-.26*(t-9))/1.64));let c=119+43*on(3,27,-i)-.105*ji(0,i-29)-.22*ji(0,-i-31)+4*ct(i*.14);return h.multiplyScalar(1-.507*on(c-21,c+22,e)-.25*on(41,74,t)-.17*l),h}function H2({surface:i}){i(204,159,(e,t)=>{let n=Zc*e,s=mi(n),r=li(-1,226,t),[o,l,h,c]=nm(tm,r),u=o*ct(n),f=s>=0?im(u,r,o,l,h):li(l,h,.5-.5*s),a=r+c*(1-s)*.81+3.83*(1-on(1,35,r)),p=s>-.1?sm(u,r).lerp(Vu,1-on(-.1,.23,s)):Vu;return[...La(u,a,f),p,0,u,r]},!0,0,.125,5)}function W2({surface:i,eyelids:e,line:t},n){let s=l=>{let h=jc(l),c=14.8+36.1*l,u=$i(ji(0,ct(h*Gt)),.75),f=102.97+4.42*l+.17*ct(l*Gt),a=f+4.72*u*(1.021-.098*h)+.562*ct(2*Gt*h),p=f-4.46*u*(.906+.197*h)-.14*ct(2*Gt*h);return[c,a,p,u]},r=(l,h,c=0,u=0)=>{let[f,a,p,x]=s(l),_=li(p,a,h)+u;return[..._o(f*n,_,c+.86+x*(3.53+1.48*ct(Gt*h)))]};e(!0),i(38,12,(l,h)=>{let c=r(l,h);return[...c,16777215,0,(yr(c[0])*1e3-31.58)/7.63,(c[1]*1e3-105.32)/7.59]},!1,0,.006,6);for(let l of[0,1])i(40,6,(h,c)=>{let[,u,f,a]=s(h),p=l?1:-1,x=r(h,l,.19,p*(l?-.32:.03)),_=_o(n*(14.8+36.1*h),(l?u:f)+p*(l?5.3:3.65)*a,.07),d=x.map((v,b)=>li(v,_[b],c));d[2]-=.00127*a*ct(c*Gt);let m=l?gi(4134685).lerp(gi(9854289),c):gi(8732224).lerp(gi(15643802),c);return[...d,m]},!1,0,.06,7),i(46,4,(h,c)=>{let u=h*(l?1.068:1),f=$i(ji(0,ct(h*Gt)),.54),a=l?li(-.92,1.46,c):li(-.58,.13,c);return[...r(u,l,.51,a*f*(.78+.62*h)),l?1313808:4858662]},!1,0,.01,7);e(!1),t(Array.from({length:11},(l,h)=>{let c=5.4+h*.68,u=63.68+.21*h+.16*ct(h*.57);return _o(c*n,u,.27)}),l=>61e-5*ct(l*Gt),7027249,11,5,.01),t(Array.from({length:17},(l,h)=>r(.066+.784*h/16,0,.562,-.31)),l=>245e-6*$i(ct(l*Gt),.52),15183259,23,5,.81);for(let l=0;l<7;l++){let h=.712+.038*l,c=r(h,1,.637,.27),u=.001+.00135*l/7;t([c,[c[0]+n*.0012,c[1]+58e-5,c[2]-.00167],[c[0]+n*u*1.87,c[1]+.00136+l%3*34e-5,c[2]-.0021]],f=>27e-5*(1-f*f),2758166,5,3,.04)}let o=Array.from({length:18},(l,h)=>{let c=.07+.9*h/17,[u,f,,a]=s(c);return _o(n*u,f+4.25*a,.54+a*1.55)});t(o,l=>52e-5*ct(Gt*l),7881784,20,5,.04),i(42,9,(l,h)=>{let c=10.75+49.6*l,u=ct(Gt*l),f=115.18+11.37*l+1.49*u-2.82*on(.695,1,l),a=(3.13+4.66*$i(ji(1e-5,u),.53))*(1-.58*l)*(1-on(.615,1,l)),p=f+(h-.5)*a;return[..._o(n*c,p,.95+.64*u),2627864,0,l,h]},!1,0,.014,8)}function X2({surface:i,line:e}){let t=(n,s)=>{let r=49.7*(n-.5),o=yr(r),l=43.24+2.12*$i(o/25.8,2.03)+.37*yo((o-8.52)/4.69)-.224*yo(o/3.91)+.31*yo((r-20)/5),h=$i(ji(0,ct(n*Gt)),.86),c=s>0?5.68+1.16*yo((o-6.4)/3.62):7.52,u=(s>0?.93:1.38)*ct(yr(s)*Gt)+1.53*(1-s*s);return _o(r,l+c*s*h,.23+h*u)};i(58,20,(n,s)=>{let r=2*s-1,o=yr(r),l=yr(n-.5),h=gi(r>=0?10377045:13401456);return h.lerp(gi(5905190),.49*yo(r/.28)+.21*on(.24,.5,l)),h.lerp(sm(l*49.1,42+r*6),.98*on(.33,1,o)),[...t(n,r),h,0,n,s]},!1,0,.146,10),e(Array.from({length:25},(n,s)=>t(s/24,0)),n=>55e-5*$i(ct(Gt*n),.51),4529440,34,6,.03)}function q2({surface:i,oval:e,line:t},n){let s=[[62,108,-8],[72,116,-10],[80,112,-6],[81,99,-5],[77,83,-10],[74,74,-10],[69,72,-11]],r=o=>o.map(([l,h,c])=>La(l*n,h,c));e(n*.071,.095,-.001,.0108,.0238,.0123,15183759,24,14,.09),e(n*.072,.094,-.011,.0062,.0152,.003,11693145,16,10,.07),t(r(s),o=>.0037*(1-.58*o),15841433,24,9,.1),t(r([[70,104,-14],[75,107,-14],[76,99,-15],[71,93,-14],[70,84,-11]]),o=>.0023*ct(o*Gt),15642250,18,7,.11),e(n*.069,.078,-.008,.0064,.008,.006,15644060,16,11,.11),n>0&&(t(r([[68,77,-14],[70,71,-16],[71,69,-13],[72,72,-6],[71,77,-5]]),.00134,13737569,17,8,.75),e(.071,.069,-.012,.0021,.0033,.0023,10018018,10,7,.55))}function rm(i,e){H2(i);for(let t of Pa)W2(i,t),q2(i,t);X2(i)}function om(i,e){let{surface:t}=i,n=gi(e?1579299:1972253),s=47,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=c=>n.clone().multiplyScalar(c);function l(c,u,f,a,p=1,x=0,_=27){let d=new vs(c.map(w=>Yc(...w))),m=u<2.6,v=m?18:_,b=d.getSpacedPoints(v),y=Yc(...a).normalize(),M=b.map((w,A)=>{let E=b[$c(v,A+1)].clone().sub(b[ji(0,A-1)]).normalize(),I=Yc().crossVectors(E,y).normalize();return y=Yc().crossVectors(I,E).normalize(),[I,y]}),S=r()*23,g=.94+.28*r();t(m?5:12,v,(w,A,E,I)=>{let C=Math.round(v*A),[T,R]=M[C],P=w*Zc,D=ct(P),z=mi(P),L=((.36+.67*ct(Gt*$i(A,.76))+.16*(1-A))*(1-$i(A,4.87))*on(0,.172,A)+.002)*(1+.065*ct(A*13+S)),O=(.6+.4*ct(Gt*A))*(1-A*A*A)*on(0,.152,A)+.003,G=b[C].clone().addScaledVector(T,D*u*L).addScaledVector(R,z*f*O*(1+.1*mi(D*11+A*6+S))),$=p*g*(.74+.29*ji(-.79,z))*(.71+.28*ct(A*Gt));return[...La(G.x,G.y,G.z),o($),A,S+D*u*.29,A]},!0,x,.11,9,!1)}t(97,34,(c,u)=>{let f=c*Zc,a=mi(f),p=1.826-.612*a-.037*mi(3*f+.3)-.073*ct(f)**2-.087*Gu(-((6.1*ct(f)+1.8)**2))+.009*ct(f*31)+.007*mi(f*13),x=(1-u)*p,_=.91*ct(27*f+x*4)+.87*ct(43*f+6*x),d=(82+_)*ct(f)*ct(x),m=10-(109+_)*a*ct(x),v=134+105*mi(x);return[...La(d,v,m),o(.79+.14*ct(23*f-3*x)),u,c*148,u]},!0,0,.11,9);for(let c of Pa){for(let u=0;u<11;u++){let f=u/10,a=ct(f*Gt)*16,p=r(),x=-58+f*82;l([[c*(51-10*f),179-94*f,x-14],[c*(78-17*f),151+17*p-65*f,x+2],[c*(83-14*f),138-35*f+15*p,4+62*f],[c*(66-27*f),148-42*f+14*p,73+28*f],[c*(39-21*f),191-27*f+10*p,109+9*f],[c*12,236,95]],13.1+a*.17,5.73,[c,0,.69-f],.71+.36*p)}for(let u=0;u<8;u++){let f=u/7,a=r(),p=u%3*3.3,x=[[c*13,222-13*f,-57-14*f],[c*(45+f*13),232-23*f,-68-14*f],[c*(74+8*f),205-35*f,-45-10*f],[c*(83+7*f),186-45*f+p,-7+5*f],[c*(73+5*f),182-47*f,45+8*f+p],[c*(47+8*f),193-48*f,93+7*a],[c*(13+6*f),219+a*9,98+11*f]];l(x,12.6-1.74*f,4.4+2*a,[.6*c,.6,-.43],.91+.39*a),e||l(x.map(([_,d,m],v)=>[_+c*4.8,d+6*ct(1.52*v+f*2.6),m-2]),1.28+1.38*a,1.07+.7*a,[c,.45,-.31],1.2)}for(let u=0;u<5;u++){let f=u/4;l([[c*(22+37*f),97+f*11,34-21*f],[c*(38+26*f),77+24*f,52-14*f],[c*(43+19*f),85+18*f,78-14*f],[c*34,123+4*f,109],[c*19,199,119]],17-5*f,9.6,[c,.3,.68],.7+.15*f)}for(let u=0;u<8;u++){let f=u/7;l([[c*53,204,-61],[c*77,165,-56+24*f],[c*77,136,-42+27*f],[c*73,106,-37+f*21],[c*(65+13*r()),78-22*r(),-32+21*f]],u<3?7.4:1.1,u<3?4.2:.97,[c,.13,-.3],.86)}}let h=e?5:-17;for(let c of Pa){let u=c>0;for(let f=0;f<11;f++){let a=f/10,p=r(),x=f%2,_=u?li(9,85,a):li(24,84,a),d=h+c*li(4,32,a),m=[[h+c*(1+4*p),235+9*p,-19+19*a],[d,248+8*p-13*a,-53+19*a],[li(d,c*_,.55),217+8*p-20*a,-89+29*a-7*x],[c*(_*.64+(u?1:14)),177+6*p-21*a,-111+49*a*a-3*x],[c*(_*.87+(u?-2:9)),142-26*a+11*p+(u?0:18),-109+68*a*a],[c*(_-4+9*p),u?109+20*p-36*a:137+17*p-54*a,-105+96*a*a+7*p]];u?(m[1][0]-=11*a,m[2][0]+=25*a,m[2][1]+=7*x,m[3][0]+=11+7*ct(Gt*a),m[4][0]+=14,m[3][1]+=8+14*x,m[4][1]+=4+12*x+13*ct(a*Gt),m[5][0]+=7*a-4+22*x*a,m[5][1]+=3+ct(5*a)*9+10*x+5*p,m[5][2]+=35*a*x+8*a,m[4][2]+=18*a*x):(m[3]=[li(h-9,-81,a),197-39*a,-108+45*a*a],m[4]=[li(-57,-92,a),157-50*a+16*p,-83+63*a*a],m[5]=[li(-85,-71,a),134-55*a-13*p,-8+69*a*a]),l(m,(u?15.6:14.1)-2.4*p,6.71+2.7*p,[0,.73,-.72],1.01+.32*p);for(let v=0;v<(e?1:3);v++){let b=r()-.5;l(m.map(([y,M,S],g)=>[y+(g<2?4:18)*b,M+11*r()-5+x*4,S-4-6*r()+8*a]),.73+1.46*r(),.48+.94*r(),[0,1,-.73],.87+.58*r())}}}for(let c of Pa)for(let u=0;u<(e?4:10);u++){let f=r(),a=r(),p=u/10;l([[c*27,224,-51],[c*66,204,-76+f*9],[c*(81+13*p),161,-62+13*f],[c*(76+7*a),109,-39-11*p],[c*(72-4*a),86,-41-16*p],[c*(70+8*a),68-17*f,-39-16*p]],u<2?1.66:.49+.76*a,u<2?1.14:.32+.53*a,[c,.4,-.58],.85+r()*.42)}for(let c=0;c<(e?12:21);c++){let u=2.4*c,f=r(),a=(c<9?33:52)*ct(u),p=(c<9?41:71)*mi(u),x=820-129*f+98*ct(2.35*u),_=[[.24*p,232+.13*a,98],[.39*p,253+a*.55,154],[.76*p,205+a*.89,236],[p+36,117+a,364],[p+11,76+a*.88,489],[p-14,65+a*.75,x*.786],[p+13,92+a,x]];l(_,24-9*f,19-6*f,[mi(u),ct(u),.1],.76+.33*f,2,28),e||l(_.map(([d,m,v],b)=>[d+24*r()-9,m+22*r()-11,v+(b===6?24:0)]),1.42,.96,[mi(u),ct(u),.1],1+f*.28,2,21)}for(let c=0;c<6;c++){let u=c/5;l([[h-8,225,-24],[h-3,225+14*u,-81],[h-8,189,-102-9*u],[-36-12*u,165-12*u,-97],[-61-6*u,135-11*u,-67],[-73,109-19*u,-36]],c<3?5.9:1.48,c<3?3:1.41,[0,.63,-.73],.9+.14*u)}for(let c=0;c<13;c++){let u=c/12,f=r();l([[h,227,-43],[h+5,210,-88],[h+14+11*u,176,-111-f*8],[h+15+16*u,145+10*f,-115],[h+4+u*13,114+f*18,-101+3*f]],c%3===0?4.7:1.55,.94+2*f,[0,1,-.46],1+.35*f)}for(let c=0;c<(e?13:31);c++){let u=r(),f=r(),a=r(),p=r(),x=r(),_=r(),d=13+u*54,m=d-16+8*f+4*u,v=108+a*17+7*ct(6*u)-7*$i(u,5);l([[h+3,231,-65],[d*.42-4,223+x*18,-96+13*u],[d*.69+3,188+11*f,-115+17*u*u],[d+2,151+x*19,-117+24*u*u],[d-1+4*p,136+9*f,-112+28*u*u],[m,v,-97+18*u*u-8*x]],c%6===0?3.8:.24+.81*_,c%6===0?2.46:.24+.48*f,[.13,.56,-.92],.78+.46*x,0,23)}for(let c=0;c<14;c++){let u=c/14,f=r();l([[h+4,226,-85],[h+4+12*u,191+9*f,-101-4*f],[h-2+18*u,165+9*f,-105-3*f],[h+2+17*u,152+6*f,-102-5*f],[h-5+19*u,132+9*u+14*f,-93-7*f]],c%4===0?5:.54+1.4*f,1.4+1.2*f,[0,.52,-.85],.76+.39*u)}for(let c=0;c<(e?9:19);c++){let u=r(),f=r(),a=r(),p=r();l([[h+7,233,-62],[h-6,214+11*f,-97+7*u],[-29-17*u,185+21*a,-106+11*u],[-43-13*u,164+22*a,-96+3*u],[-68+11*p,148+23*f,-73+13*a],[-76-8*a,117+34*f,-37-12*f]],.42+.77*p,.62+.41*a,[0,.43,-.89],.93+.27*f)}for(let c=0;c<20;c++){let u=c/20*Zc,f=e?35:0,a=r(),p=(_,d,m)=>[mi(_)*m,d+f,85-13*e+m*ct(_)],x=[p(u,222,39),p(u+.19,246,45),p(u+.52,259,38+3*a),p(u+1.07,271+4*a,21),p(u+1.94,273+2*a,9),p(u+2.49,258,6)];l(x,7.4+2*a,4.94,[mi(u),0,ct(u)],.92+.17*a,0,15)}for(let c of Pa)for(let u=0;u<(e?7:15);u++){let f=u/15,a=r(),p=r(),x=[[c*(26-5*a),211,-48],[c*(53+7*a),224-35*f,-69+17*f],[c*(80+8*p),189-31*f,-41-11*a],[c*(87+6*p),171-46*f,3+7*p],[c*(77+6*p),165-38*f,59+15*f],[c*(46+8*f),193-56*f,106+14*f],[c*20,214+8*a,103+7*f]];l(x,u%4===0?3.38:.94+.698*a,u%4===0?1.88:.66,[c,.36,-.38],.911+.33*a)}}var{sin:$e,cos:mt,max:_r,min:Da,abs:cm,sqrt:Y2,exp:Z2,pow:am,PI:Ut}=Math,dn=2*Ut,hm=(...i)=>new V(...i),Bt=(i,e,t)=>i+(e-i)*t,Ss=i=>Da(1,_r(0,i)),$n=i=>Z2(-i*i),Hn=i=>(i=Ss(i),i*i*(3-2*i)),$2=(i,e)=>new Ze(i).multiplyScalar(e),Vn=(i,e,t)=>new Ze(i).lerp(new Ze(e),Ss(t)),Ts=(i,e=0,t=0,n=0)=>{let s=new di;return i.add(s),s.position.set(e,t,n),s};function Wu(i,e){for(let t=1;t<i.length;t++){let n=i[t],s=i[t-1];if(e<=n[0]||t===i.length-1){let r=Ss((e-s[0])/(n[0]-s[0]));return[Bt(s[1],n[1],r),Bt(s[2],n[2],r),Bt(s[3]||0,n[3]||0,r),Bt(s[4]||0,n[4]||0,r)]}}}function br(i,e,t=0){let n=[],s=[],r=[],o=[],l=[],h=e.userData.companion,c=!1;function u(_,d,m,v=!1,b=0,y=.25,M=0,S=!0){h&&S&&(_>=12&&(_=Math.round(.69*_)),d>=8&&(d=Math.round(.7*d)));let g=n.length/3,w=v?_:_+1;for(let A=0;A<=d;A++)for(let E=0;E<w;E++){let I=E/_,C=A/d,[T,R,P,D,z=0,U=I,L=C]=m(I,C,E,A),O=D?.isColor?D:new Ze(D);if(n.push(T,R,P),s.push(O.r,O.g,O.b),o.push(c?6:b+t,z,y,M),l.push(U,L),A<d&&E<_){let G=g+A*w+E,$=g+A*w+(E+1)%w;r.push(G,G+w,$,$,G+w,$+w)}}}function f(_,d,m=24,v=.25,b=0){u(h?Math.max(8,Math.round(m*.6)):m,_.length-1,(y,M,S,g)=>{let[w,A,E,I=0,C=0,T=d]=_[g];return[C+A*$e(dn*y),w,I-E*mt(dn*y),T]},!0,b,v,0,!1)}function a(_,d,m,v,b,y,M,S=16,g=9,w=.25){u(S,g,(A,E)=>{let I=Ut*(E-.5);return[_+v*mt(I)*$e(A*dn),d+b*$e(I),m-y*mt(I)*mt(A*dn),M]},!0,0,w,M===ws?14:0)}function p(_,d,m,v=16,b=6,y=.52,M=0){h?(v=Math.max(3,Math.round(v*.65)),b=Math.max(3,Math.round(b*.7))):typeof d=="number"&&d<.008&&(v=Math.max(5,Math.round(v*.86)),b=4);let S=new vs(_.map(A=>hm(...A))),g=S.computeFrenetFrames(v,!1),w=S.getSpacedPoints(v);u(b,v,(A,E,I,C)=>{let T=w[C],R=g.normals[C],P=g.binormals[C],D=typeof d=="function"?d(E):d,z=typeof m=="function"?m(E,A):m,U=mt(dn*A)*D,L=$e(dn*A)*D;return[T.x+R.x*U+P.x*L,T.y+R.y*U+P.y*L,T.z+R.z*U+P.z*L,z,E]},!0,M,y,0,!1)}function x(){let _=new bt;for(let[m,v,b]of[["position",n,3],["color",s,3],["heroData",o,4],["uv",l,2]])_.setAttribute(m,new st(v,b));_.setIndex(r),_.computeVertexNormals(),_.computeBoundingSphere(),_.boundingSphere.radius+=.55;let d=js(new tt(_,e));return i.add(d),d}return{surface:u,shape:f,oval:a,line:p,finish:x,eyelids:_=>{c=_}}}function j2(i,e,t,n,s,r,o){let l=new sa({blending:oo,blendSrc:ao,blendDst:Ys,blendSrcAlpha:Ys,blendDstAlpha:Ys,vertexColors:!0,side:gt,specular:6449016,shininess:32});return l.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.uniforms.heroMotion=i,h.uniforms.heroBlink=e,h.uniforms.heroHover=t,h.uniforms.formChange=s,h.uniforms.groundPose=r,h.uniforms.walkDrape=o,h.vertexShader=`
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
    `)},l}var Ji=1120299,lm=1578534,Ct=15849109,Gn=10910275,ws=4577243,Jc=15137279,Hu=15381138,Ki=[-1,1];function J2(i,e,t){let{surface:n,shape:s,line:r,oval:o,finish:l}=br(i,e),{light:h,blue:c,deep:u,edge:f,base:a}=t,p=[[.97,.14,.102],[1.075,.15,.11],[1.15,.139,.103],[1.2,.149,.106],[1.28,.17,.117],[1.39,.205,.128,-.004],[1.46,.222,.116],[1.5,.229,.103],[1.54,.207,.087],[1.571,.12,.071],[1.585,.063,.057]],x=(y,M,S=0)=>{let[g,w,A]=Wu(p,M),E=(.0045*mt(12*y+5*M)+.0035*$e(20*y-4*M)+.0035*$e(M*68+y*6)*$n((M-1.18)/.09))*(1-.86*Hn((M-1.488)/.079));return[(g+S+E)*$e(y),M,A-(w+S+E)*mt(y)]};n(56,32,(y,M)=>{let S=dn*y,g=.974+M*.61,w=Vn(c,h,Hn(M*.86));return[...x(S,g),w.multiplyScalar(.89+.1*$e(17*S+5*M))]},!0,0,.142,4);let _=y=>.046+Hn((y-1.125)/.43)*.68;n(32,42,(y,M)=>{let S=1.129+.45*M;return[...x((2*y-1)*_(S),S,.008),Ji,0,y,M]},!1,0,.11,12);for(let y of Ki){let M=(S,g)=>{let w=1.116+.455*g;return x(y*(_(w)+S*.256-.033),w,(.013+.007*$e(Ut*S))*(1-.95*Hn((w-1.519)/.049)))};n(8,32,(S,g)=>[...M(S,g),Vn(u,c,g),0,S,g],!1,0,.16,11);for(let S of[0,.12,.94])r(Array.from({length:13},(g,w)=>M(S,w/12)),S===0?.0038:.0017,S===0?Ct:f,32,5);for(let S=0;S<6;S++){let g=1.295+S*.032,w=_(g);r([x(y*.08,g,.012),x(y*w*.48,g+.01,.012),x(y*w*.75,g+.035,.012),x(y*w*.57,g+.04,.012)],.0019,S===5?Ct:Gn,10,5)}for(let S=0;S<3;S++){let g=Ut+y*(.28+S*.085);r([x(g,1.55,.009),x(g+y*.32,1.49,.009),x(g+y*.32,1.425,.009),x(Ut+y*.16,1.308+S*.037,.009),x(Ut,1.28+S*.038,.009)],.0026,S===0?f:h,24,5)}for(let S=0;S<6;S++){let g=(A,E)=>x(Ut+y*A,E,.012),w=1.319+.021*S;r([g(.019,w),g(.15,w+.03),g(.21+.04*S,w+.058),g(.28+.078*S,w+.063),g(.33+.087*S,w+.074)],A=>.0041*$e(Ut*A),S%3?f:Ct,14,4,.53)}r([x(Ut,1.187,.012),x(Ut+y*.1,1.25,.012),x(Ut+y*.121,1.335,.012),x(Ut,1.394,.012)],.0024,Ct,18,4,.63)}o(0,1.384,.128,.021,.033,.009,Ct),o(0,1.384,.134,.015,.027,.012,u),o(0,1.384,.141,.009,.022,.009,ws);let d=(y,M)=>{let S=dn*y,g=_r(0,mt(S)),w=1.57-.022*am(g,3),A=Bt(w,1.59,M),E=.0139+.004*$n((g-.79)/.18),[I,,C]=x(S,w,E),T=M*(1.27-.27*M);return[Bt(I,.083*$e(S),T),A,Bt(C,-.078*mt(S),T)]};n(112,10,(y,M)=>[...d(y,M),Ji],!0,0,.134),n(112,2,(y,M)=>{let[S,g,w]=d(y,0),A=1-M*.31;return[S*A,g-.005*M,w*A,725024]},!0,0,.082),n(112,2,(y,M)=>{let[S,g,w]=d(y,.042+M*.058);return[S*1.01,g,w*1.01,Gn]},!0,0,.62),s([[1.59,.083,.078],[1.617,.079,.075],[1.622,.071,.068]],Ji,60);for(let y of[1.586,1.598,1.614])s([[y,.084,.078],[y+.003,.084,.078]],y===1.614?Ct:Gn,44,.55);for(let y of Ki){for(let S=0;S<7;S++){let g=y*(S+1)*.175,w=(A,E,I)=>[$e(A)*(.085+I),E,-mt(A)*(.079+I)];r([w(g-.08,1.59,0),w(g,1.597,4e-4),w(g+.08,1.599,0),w(g,1.606,0),w(g-.08,1.607,0)],83e-5,Gn,12,4,.47)}let M=(S,g)=>x(y*(_(g)+S*.256-.033),g,.016+.007*$e(Ut*S));for(let S=0;S<6;S++){let g=1.353+.029*S;r([M(.25,g),M(.39,g+.011),M(.77,g+.014),M(.82,g+.024),M(.58,g+.029),M(.49,g+.022),M(.66,g+.022)],w=>.00145*$e(w*Ut),Jc,19,5,.46)}}r([[0,1.59,-.085],[.018,1.578,-.091],[.024,1.559,-.098],[0,1.526,-.109],[-.024,1.559,-.098],[-.018,1.578,-.091],[0,1.59,-.085]],.0029,Ct,37,8,.75),o(0,1.559,-.098,.014,.021,.01,Gn,31,17,.76),o(0,1.559,-.106,.01,.016,.007,ws,31,17,.86),n(64,21,(y,M)=>{let S=y*dn,g=1.568+.166*M,w=$n((mt(S)-.59+.5*M)/.214)*$e(Ut*M),A=$n((mt(S)-1)/.055)*$n((M-.465)/.143),E=.053+.011*$n((M-.07)/.21)+.0054*w+.009*Hn((M-.65)/.31),I=.052+.007*$n(M/.122)+.004*w+.005*A,C=.21+.58*Hn((.69*mt(S)+.89)*.89*M)+.11*$n((M-.256)/.062),T=Vn(15385259,8075566,C).multiplyScalar(.91+.067*w+.043*A);return[E*$e(S),g,.006*M-I*mt(S),T]},!0,7,.072,13);let v=(y,M)=>{let S=y*dn,g=.066+.012*(1-M)**2;return[g*$e(S),1.601+M*(.036-.012*mt(S)),-.001-(g-.004)*mt(S)]};n(80,6,(y,M)=>[...v(y,M),Vn(1776948,593434,M)],!0,7,.094),n(80,1,(y,M)=>{let[S,g,w]=v(y,.889+.067*M);return[S*1.012,g,w*1.014,11701345]},!0,7,.49),n(80,6,(y,M)=>{let[S,g,w]=v(y,1);return[S*(1-.43*M),g-.022*M*M,w*(1-.43*M),593432]},!0,7,.054);function b(y,M,S){let g=y*dn,A=(.007+(S?.044:.018)*M)*(.79*mt(11*g+.52*$e(7*M))+.31*$e(18*g-3*M)),E=S?.267+.21*am(cm($e(g*1.5)),2)+.099*mt(g):.19+.026*mt(g*6),I=.146+.128*M+.013*$e(M*Ut)+A+(S?.018:0),C=.104+.213*M+A+(S?.02:0),T=Bt(1.095,E,M);return[$e(g+.085*$e(M*3))*I,T,-mt(g+.085*$e(M*3))*C]}n(78,29,(y,M)=>{let S=Vn(a,Ji,M).multiplyScalar(.91+.13*$e(y*dn*11+M*1.5));return M>.947&&(S=Vn(u,Ji,.37)),[...b(y,M,!1),S,M,y*13,M]},!0,1,.22,1);for(let y of Ki){let M=function(S,g){return b(.5+y*Bt(.012*g*g,.482-.13*g*g,S),g,!0)};n(55,35,(S,g)=>{let w=M(S,g),A=Vn(c,h,g*.79+.12*$e(23*S+3*g));return(S>.947||S<.035||g>.945)&&(A=Vn(u,c,.26)),[...w,A,g,S*6,g]},!1,1,.24,1);for(let S of[0,.035,.942,.993])n(1,46,(g,w)=>{let[A,E,I]=M(S+g*.007,w);return[A*1.028,E,I*1.028,S===.035||S===.942?Ct:f,w]},!1,1,.51);for(let S of[.929,.952,.987])n(60,1,(g,w)=>{let[A,E,I]=M(g,S+w*.013);return[A*1.024,E-.004,I*1.024,S===.952?Ct:f,S+w*.013]},!1,1,.51);for(let S=0;S<2;S++)n(10,42,(g,w)=>{let A=w*6+y*1.2+S*.76,E=(S?.015:.038)*(.94+.14*$e(9*w)),I=w*(S?.75:.99),C=Da(g,1-g),T=y*(.113+.24*w+.089*w*mt(A))+E*(g*2-1)*mt(A*.68),R=1.129-I+.04*w*w*(1-g)+.07*w*$e(A),P=.099+.86*w+.06*w*$e(A)+E*(g*2-1)*$e(A*.68),D=S?Vn(Jc,ws,.61):Vn(u,c,w);return[T,R,P,C<.1?S?Jc:Ct:D,w]},!1,3,.49)}s([[1.041,.192,.163],[1.074,.186,.152],[1.13,.169,.138],[1.165,.161,.13]],Ji,50);for(let y=0;y<9;y++){let M=1.038+.015*y,S=.196-y*.004,g=.167-y*.004;s([[M,S,g],[M+(y%4===0?.007:.003),S,g]],y%4===0?Ct:u,48,.52)}for(let y of Ki){for(let M of Ki)r([[0,1.06,M*.16],[.076*y,1.093,M*.14],[.135*y,1.132,M*.09]],.0045,Gn,12,6),o(y*.083,1.104,M*.133,.014,.025,.011,Ct),o(y*.083,1.104,M*.138,.009,.018,.01,ws);o(0,1.102,y*.152,.054,.059,.02,Gn),o(0,1.102,y*.161,.047,.055,.02,Ct),o(0,1.102,y*.175,.035,.043,.014,u),o(0,1.102,y*.18,.015,.035,.018,ws)}l()}function K2(i,e,t){let n=br(i,e),{surface:s,shape:r,line:o,oval:l,finish:h}=n;rm(n,t),om(n,t),l(0,.218,.087,.055,.055,.055,lm,38,21,.09),t&&l(0,.254,.073,.047,.055,.05,lm,40,24,.09),r([[.205,.051,.051,.088],[.216,.055,.053,.088],[.241,.048,.048,.088],[.248,.051,.05,.088]],Gn,28,.72);for(let c of[.208,.221,.238,.248])r([[c,.056,.055,.088],[c+.003,.057,.055,.088]],Ct,44,.68);o([[-.127,.233,.083],[0,.233,.085],[.096,.233,.087]],c=>.0046*(1.25-c),Ct,12,8,.9);for(let c of Ki){o([[0,.221,.126],[c*.051,.246,.109],[c*.056,.265,.081],[c*.064,.281,.093]],u=>.007*(1-u),Ct,15,7);for(let u=-2;u<=2;u++){let f=u*.43,a=(p,x,_)=>[c*(.056+_)*mt(p),x,.088+(.055+_)*$e(p)];o([a(f-.187,.215,0),a(f-.093,.226,.002),a(f+.046,.228,.001),a(f+.152,.237,0),a(f+.125,.243,0),a(f,.244,0),a(f-.031,.239,0)],p=>.00158*(.78+.22*$e(Ut*p)),Ct,19,6,.617)}l(.056*c,.232,.086,.009,.013,.011,ws,22,14,.61)}l(-.108,.233,.083,.012,.009,.009,ws,22,14,.63),l(-.12,.233,.083,.003,.006,.006,Ct,18,12,.76),l(-.096,.233,.083,.0025,.0076,.0076,Ct,17,12,.76),h()}function Q2(i,e,t,n){let s=Ts(i,e*.189,1.471,.007),{shape:r,line:o,oval:l,surface:h,finish:c}=br(s,t,e>0?10:20),{blue:u,light:f,deep:a,edge:p}=n,x=(y,M)=>{let S=dn*y,g=$e(7*S+3*M)*$e(Ut*M)*.009+.021*M*M*mt(S*6+$e(5*M)),w=Hn(M*5)**.26,A=(.076+.012*$e(M*Ut)+.027*M*M+g)*w,E=(.092+.012*$e(M*Ut)+.065*M*M+g)*w,I=.079-M*(.601-.071*mt(S)+.022*$e(4*S)*M),C=.092*M*M+.034*$e(Ut*M)-E*mt(S);return[A*$e(S)+e*.029*$e(M*Ut),I,C]};h(64,48,(y,M)=>{let S=Vn(f,u,.12+M*.7).multiplyScalar((.89+.115*mt(7*dn*y+3*M))*(1-.56*_r(0,-$e(y*dn)*e)*$n((M-.3)/.3)));return[...x(y,M),M>.927?a:S,M,y,M]},!0,4,.169,2),h(42,8,(y,M)=>{let[S,g,w]=x(y,1);return[S*(1-M*.83),g+.074*M,Bt(w,.035,.8*M),Ji,1]},!0,4,.13);for(let y of[.886,.926,.952,.978])h(42,1,(M,S)=>{let g=y+S*.014,[w,A,E]=x(M,g);return[w*1.025,A,(E-.095)*1.03+.095,y===.952?Ct:p,g]},!0,4,.45);for(let[y,M,S]of[[1,.00214,Ct],[.938,.00142,p],[.901,73e-5,Gn]])h(96,7,(g,w)=>{let A=dn*g,E=dn*w,I=y+M/.078*mt(E),C=.25*e+.184*I*$e(A),T=.19+.135*I*mt(A),[R,P,D]=x(C,T),z=.00112+M*$e(E);return[R+z*e,P,D,S,T]},!0,4,.62);let _=[[-.593,.034,.04,.024],[-.546,.047,.055,.032],[-.449,.052,.057,.048],[-.365,.048,.046,.049],[-.271,.032,.034,.044]];r(_,a);for(let y of[-.589,-.569,-.556,-.465]){let[M,S,g]=Wu(_,y);r([[y,M+.003,S+.003,g],[y+.007,M+.005,S+.005,g]],y===-.569?p:Ct,20,.52)}let d=15381399,m=14194042,v=13075056,b=[[-.681,.007,.025,.006,-.003*e,13142128],[-.67,.012,.034,.006,0,14195842],[-.655,.017,.038,.009],[-.638,.02,.04,.013],[-.615,.022,.038,.017],[-.592,.021,.033,.021],[-.569,.024,.033,.026,0,11235424]];h(41,24,(y,M)=>{let S=Bt(-.681,-.569,M),[g,w,A,E]=Wu(b,S),I=dn*y,C=A-w*mt(I),T=mt((C+.016-.009*M)*389)*$n((M-.31)/.36)*_r(0,e*$e(I)),R=$n((M-.23)/.076)*(.85+.19*mt((C+.013)*396)),P=Vn(m,Hu,Hn((M+.05)*2.91)-R*.45).multiplyScalar(.96+.043*T+.031*$e(I));return[E+g*$e(I)+(78e-5*T+.0019*R)*e,S,C,P]},!0,0,.072);for(let y=0;y<4;y++){let M=[.073,.079,.072,.054][y],S=.016*y-.016,g=e>0&&y>1,w=g?[-.031,-.645,S-.009]:[-.012*e,-.673-M,S-.011+.001*y],A=g?[[-.002,-.671,S],[-.015,-.689,S-.002],[-.034,-.684,S-.005],[-.04,-.666,S-.008]]:[[.001*e,-.67,S-.002],[-.001*e,-.674-M*.43,S-.005],[-.007*e,-.674-M*.79,S-.009]],E=T=>.64*$n((T-.18)/.063)+.54*$n((T-.547)/.067)+.48*$n((T-.797)/.073),I=g?[-.028,-.639,S-.0095]:[w[0]-4e-4*e,w[1]-.0066,w[2]-17e-5],C=T=>Y2(_r(6e-5,1-Ss((T-.926)/.074)**2));o([[0,-.647,S],...A,w,I],T=>(y===3?.00827:.00907)*(1-.303*T+.11*E(T))*C(T),(T,R)=>$2(Vn(Hu,m,E(T)*.65+.24*T),.94+.084*T+.036*mt(R*6.28)),39,12,.094),g||h(10,9,(T,R)=>{let P=(T-.5)*2,D=(R-.5)*2,z=Vn(15052702,R<.22?16571081:v,Ss(.86*(1-Hn(R*5))+.59*Hn((R-.84)*6)+.28*P*P));return[w[0]+e*(.00719+.0014*D-.00165*P*P),w[1]+.0038+D*.0058*(1-.27*P*P),w[2]+.00487*P,z]},!1,0,.31)}return o([[-.012*e,-.614,0],[-.021*e,-.64,-.023],[-.026*e,-.662,-.033],[-.03*e,-.681,-.035]],y=>.015-.007*y+7e-4*mt(14*y),y=>Vn(Hu,m,y*.55),15,10,.093),l(-.03*e,-.681,-.035,.008,.008,.008,d),c(),s}function e3(i,e,t){let n=Ts(i,.074*e,.989,0),s=br(n,t);s.shape([[-.509,.057,.056],[-.458,.072,.081],[-.362,.071,.085],[-.14,.085,.104],[0,.084,.098]],Ji),s.finish();let r=Ts(n,0,-.445,0),o=Ts(r,0,.445,0),l=br(o,t);l.shape([[-.883,.04,.054],[-.757,.045,.056],[-.625,.058,.067],[-.553,.062,.079],[-.465,.07,.076],[-.41,.064,.061]],Ji),l.shape([[-.902,.053,.067],[-.839,.047,.056],[-.696,.064,.079],[-.567,.067,.083]],1778231,21,.19);for(let f of[-.578,-.603,-.814]){let a=f<-.72?.053:.068;l.shape([[f,a,a+.017],[f+.009,a+.003,a+.019]],Gn)}l.finish();let h=Ts(o,0,-.886,0),c=e<0?"L":"R";n.name="thigh."+c,r.name="knee."+c,h.name="ankle."+c;let u=br(h,t);return u.shape([[-.071,.043,.121,-.051],[-.06,.053,.127,-.058],[-.039,.054,.128,-.058],[-.022,.052,.119,-.056],[-.01,.048,.094,-.029],[.016,.048,.067,-.005],[.07,.049,.058]],1579561),u.shape([[-.077,.05,.121,-.054],[-.071,.054,.124,-.054],[-.06,.054,.131,-.056]],1053993),u.shape([[-.06,.055,.131,-.055],[-.055,.055,.132,-.056]],Gn),u.line([[-.048,.036,.003],[0,.011,-.071],[.048,.036,.003]],.0042,Ct),u.finish(),{thigh:n,knee:r,foot:h,sign:e}}function t3(i,e){let t=Ts(i),n=!!e.userData.companion,s=n?5503403:ws,r=n?14548974:Jc,{surface:o,line:l,oval:h,finish:c}=br(t,e),u=a=>.117*(1-.19*a)*Da(1,4.5*a+.005);for(let a of Ki){for(let p of Ki){let x=(_,d)=>{let m=u(d);return[a*m*_,p*m*(.247-.238*_),-1.827+2.63*d]};for(let[_,d,m,v]of[[0,.102,n?13303775:13303807,s],[.102,.213,n?741941:734290,n?3571809:3498880],[.213,.27,Ct,Gn],[.27,.811,n?7925175:8903148,n?14221292:16317183],[.811,.92,n?3452790:4495538,n?8645307:8637673],[.92,1,n?11927515:13236991,r]])o(1,21,(b,y)=>[...x(Bt(_,d,b),y),b?v:m],!1,0,.82,_===0?3:0);for(let _=0;_<4;_++){let d=.93-_*.063;l([x(.19,d-.102),x(.59,d),x(.27,d-.019),x(.22,d+.009)],.003,Ct,10,5)}for(let _=0;_<3;_++){let d=.248-_*.048,m=.554-_*.072,v=[[0,.02*p,.838],[a*.104,.029*p,.774],[a*d,.034*p,.724],[a*(d+.044),p*.048,m]];l(v,b=>.029*(1-b*b),_===1?4234410:Ct,15,7,.75)}}h(a*.127,.017,.768,.035,.03,.072,Gn),h(a*.127,.044,.768,.021,.015,.045,s)}l([[0,0,.68],[0,0,1.249]],.038,Ji,4,12,.46);for(let a=0;a<11;a++){let p=.763+a*.046;l([[0,0,p],[0,0,p+.012]],a%5===0?.048:.041,a%5===0?Ct:Gn,2,12,.8)}h(0,0,.743,.089,.066,.135,Gn),h(0,.046,.747,.054,.036,.099,Ct),h(0,.067,.737,.041,.028,.07,s),h(0,0,1.254,.071,.049,.077,Ct),h(0,.041,1.252,.036,.022,.045,s);for(let a=0;a<8;a++){let p=.023*$e(2.4*a),x=1.79+.14*mt(4*a);l([[0,0,1.3],[p,-.04,1.424],[p*2,-.076,1.53],[p*4,-.114,x]],_=>.007*(1-.86*_),a%3?s:r,12,5,.32,5)}let f=c().geometry.getAttribute("heroData");for(let a=0;a<f.count;a++)f.getW(a)!==3&&f.setW(a,15);return t}function Xu(i=!1){let e=new di;e.name=i?"\u540C\u6E38":"\u5FA1\u5251";let t=Ts(e,0,1,0),n=Ts(t,0,-1,0),s=Ts(n,0,1.642,0),r={value:new Je},o={value:0},l={value:0},h={value:new je(0,+i)},c={value:new Je},u={value:Array.from({length:4},()=>new V)},f=j2(r,o,l,Kp(e),h,c,u);f.userData.companion=i;let a=i?{light:16777215,blue:12371669,deep:3755632,edge:16055039,base:4739951}:{light:8904186,blue:2327985,deep:1198706,edge:14087935,base:1390935};J2(n,f,a),K2(s,f,i);let p=Ki.map(y=>Q2(n,y,f,a)),x=Ki.map(y=>e3(n,y,f)),_=t3(e,f),d=Jp(e,t,s,p,x,c,u);function m(y,M,S=0,g=0,w=0,A=S,E){let I=Ss(S),C=Ss(A),T=l.value=Ss(I-C),R=Ss(g),P=_r(-1,Da(1,w)),D=y+(i?7:0),z=E?.weight||0;h.value.x=I+(1-I)*Hn(z*1.24),l.value*=1-z,t.position.x=t.rotation.y=0;let U=$e(Ut*I),L=$e(Ut*T),O=Hn((T-.054)/.946),G=Hn((T-.168)/.832);r.value.set(D*(4+1.2*i),C,Bt(R,.071*(E?.walk||0)+.206*(E?.run||0),z),P),o.value=M===0?0:Hn(($e(D*1.47+.32*mt(D*.83))-.992)*125);let $=$e(1.87*D),J=Bt(-.105*R,-1.49,C)+T*(.036+.011*$);t.rotation.x=J,t.position.z=-(1-I)*.105*R,t.position.y=Bt(1,1.03,C)+T*.011*$+.171*U+.073*L,t.rotation.z=.048*U-.059*L,s.rotation.x=-J*.903-.041+.021*$e(1.81*D)-.16*C*_r(-.42,Da(.53,e.rotation.x)),s.rotation.y=.16*P+.085*$e(.7*D)*(1-R),s.rotation.x+=T*.045,s.rotation.y-=T*(.434+.068*$e(D*.71)),s.rotation.z=-T*.039,s.position.y=1.642+.012*C,s.position.z=-.074*C;for(let te=0;te<2;te++){let re=p[te],{thigh:ue,knee:se,foot:ye,sign:ne}=x[te],j=ne>0;ue.rotation.y=ye.rotation.z=0,re.rotation.z=ne*(Bt(.273,.148,C)+.045*$e(2*D+ne)+.08*cm(P))+.048*P,re.rotation.x=Bt(-.15-.14*R+ne*.22,-.102,C)+.039*mt(1.3*D+ne),re.rotation.y=ne>0?.28*(1-C):0,re.rotation.x=Bt(re.rotation.x,(j?.273:-.779)+.033*$,O)-U*(j?.156:.042),re.rotation.y=Bt(re.rotation.y,j?.443:-.43,O),re.rotation.z=Bt(re.rotation.z,(j?.281:-.309)+.042*mt(D*1.58),O)+ne*(.236*L+.138*U),ue.rotation.x=Bt(ne*.193,ne*.038,C)+G*(j?.418:.127)+T*.025*$+U*(j?.237:.072),ue.rotation.z=T*ne*.048,se.rotation.x=G*(j?-.899:-.155)-U*(j?.463:.172)-.11*L,ue.position.y=.977-.019*ne*R*(1-C),ue.position.x=ne*Bt(.043,.068,C),ue.position.z=0,ye.rotation.x=-ue.rotation.x-J*(1-C)-1.109*C,ye.rotation.x=Bt(ye.rotation.x,(j?-.576:-.442)-.042*$,T),ye.rotation.y=-ne*(.132+.12*T)}d(E,D,M);let H=Hn((h.value.x-.11)/.67);_.scale.set(1-.76*H,1-.57*H,1-.35*H),_.rotation.z=-.17*U,_.position.y=-.077*U,_.visible=h.value.x<.8}m(0,0);function v(y){return s.localToWorld(y.set(0,.044,-.029))}function b(){let y=s.getWorldQuaternion(new fn),M=hm(0,0,-1).applyQuaternion(y);return Math.atan2(M.x,-M.z)}return{root:e,update:m,portraitCenter:v,faceAngle:b}}var{sin:Ht,cos:jn,abs:DS,PI:Qi,max:um,min:NS}=Math,Kc=Qi*2,n3=(...i)=>new V(...i),Wn=2106161,qu=4805223,Mr=16776689,Qc=12963802;function i3(){let i=[],e=[],t=[],n=[];function s(h,c,u,f=!1){let a=i.length/3,p=f?h:h+1;for(let x=0;x<=c;x++)for(let _=0;_<p;_++){let[d,m,v,b,y=0]=u(_/h,x/c,_,x),M=new Ze(b);if(i.push(d,m,v),e.push(M.r,M.g,M.b),n.push(y),x<c&&_<h){let S=a+x*p+_,g=a+x*p+(_+1)%p;t.push(S,g,S+p,g,g+p,S+p)}}}function r(h,c=0,u=9){s(u,h.length-1,(f,a,p,x)=>{let[_,d,m,v,b,y=0]=h[x];return[c+y+m*Ht(Kc*f),d+v*jn(Kc*f),_,b]},!0)}function o(h,c,u,f,a,p,x,_=8){s(_,5,(d,m)=>{let v=Qi*(m-.5);return[h+f*Ht(d*Kc)*jn(v),c+a*jn(d*Kc)*jn(v),u+p*Ht(v),x]},!0)}r([[-.344,.01,.015,.021,Wn],[-.246,.008,.075,.086,Qc],[-.12,0,.108,.124,Mr],[.01,0,.127,.124,Mr],[.191,.009,.088,.075,Mr],[.322,.016,.042,.034,Qc],[.43,.014,.014,.013,Wn]],0,12),r([[-.913,.096,.004,.004,Wn],[-.835,.102,.043,.049,Wn],[-.742,.088,.028,.031,Wn],[-.621,.089,.029,.03,Wn],[-.491,.059,.031,.034,Wn],[-.344,.014,.036,.044,Wn],[-.243,.012,.047,.049,Mr]]),r([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),o(0,.115,-.836,.044,.043,.073,Mr),o(0,.148,-.845,.032,.015,.044,12657686);for(let h of[-1,1]){o(h*.041,.117,-.859,.009,.012,.013,Wn,6),r([[.156,-.02,.024,.025,qu],[.323,-.038,.014,.013,Wn],[.551,-.047,.009,.009,Wn],[.597,-.044,.014,.014,qu],[.648,-.051,.009,.009,Wn],[.941,-.063,.007,.008,Wn],[1.031,-.068,.001,.001,qu,.022*h]],h*.034,5),s(7,12,(c,u)=>{let f=Ht(u*Qi),a=.065+.979*u,p=-.18-.072*Ht(u*Qi)+.149*u*u+c*(.312+.178*f-.148*u),x=.058+.041*f+.062*Ht(Qi*c)-.036*c-.089*u*u;return[h*a,x,p,c>.91?Qc:Mr,.93]});for(let c=0;c<19;c++){let u=c/18,f=um(0,(u-.56)/.44),a=.111+.88*u,p=.006+.33*f,x=.046+.022*u+.015*f,_=.272+.14*Ht(Qi*u)-.151*f*f,d=-.025+.038*jn(Qi*u);s(3,6,(m,v)=>{let b=a+p*v+(m-.5)*x*1.58*(1-v**4),y=d+v*_-(m-.5)*p*.23,M=.059+.075*Ht(Qi*u)-.084*u*u-.049*v+.028*Ht(Qi*v)-.015*m+.009*Ht(4*c)*v;return[b*h,M,y,v<.25?Qc:c%3?Wn:3158852,1+.34*v]})}for(let c=0;c<4;c++)s(2,4,(u,f)=>[(.016+c*.024+.051*f+(u-.5)*.054*(1-f**4))*h,.075-.042*f+.024*Ht(Qi*f),.15+f*(.335-.033*c),f<.34?Mr:Wn])}let l=new bt;return l.setAttribute("position",new st(i,3)),l.setAttribute("color",new st(e,3)),l.setAttribute("plume",new st(n,1)),l.setIndex(t),l.computeVertexNormals(),l}function s3(i){let e=new ra({vertexColors:!0,side:gt});return e.onBeforeCompile=t=>{t.uniforms.stamp=i,t.vertexShader=`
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
    `)},e}var Yu=[[112,172,2487,86,59,1.46,13,8],[42,135,2285,129,131,2.01,-12,5],[241,83,2023,70,162,2.66,11,6],[-202,68,1308,150,115,1.18,14,7],[-540,129,1050,153,138,2.66,-13,5],[-18,20,310,246,178,1.17,15,9],[39,82,135,280,310,2.36,-13,7],[-2090,56,-1530,235,180,3.48,14,7],[2370,41,1840,248,354,4.72,-12,6],[-75,74,-745,89,120,1.76,12,5],[1487,1587,-2642,121,64,1.38,14,8],[1408,1581,-2510,162,88,2.21,-13,5]];function fm(i,e){let t=Yu.reduce((u,f)=>u+f[7],0),n=i3(),s={value:0},r=new Ai(new Float32Array(t*3),3);r.setUsage(ho),n.setAttribute("stroke",r);let o=new Bi(n,s3(s),t);o.name="\u4E91\u4E2D\u9E64",o.instanceMatrix.setUsage(ho),o.frustumCulled=!1,o.count=0,i.add(o);let l=new tn,h=n3();function c(u,f,a){let p=0;s.value=u;for(let x=0;x<Yu.length;x++){let[_,d,m,v,b,y,M,S]=Yu[x],g=y+u*M/((v+b)*.5),w=_+v*jn(g),A=m+b*Ht(g);if(h.set(w,d,A).distanceToSquared(a.position)>530**2)continue;let E=Math.atan2(M*v*Ht(g),-M*b*jn(g));for(let I=0;I<S;I++){let C=I+x*8,T=Math.ceil(I/2),R=(I%2?1:-1)*T*(4.65+.67*jn(C*13))+.76*Ht(u*.93+C),P=T*(4.74+.95*Ht(1.25*C))+.38*Ht(u*.64+C),D=w+jn(E)*R+Ht(E)*P,z=A-Ht(E)*R+jn(E)*P,U=u*(8.88+.62*jn(C*3.1))+C*2.16,L=.06+.94*Pn.smoothstep(Ht(u*.84+C*.94),-.65,.09),O=um(d,e.ground(D,z)+29)+2.4*Ht(u*.5+C*.93)+.058*L*jn(U);l.position.set(D,O,z),l.rotation.set(.034*jn(u*.5+C*.93),E+.035*Ht(u*.94+C*.91),-.008*M+.054*Ht(u*.71+C),"YXZ"),l.scale.setScalar(1.028+.089*jn(C*5.7)),l.updateMatrix(),o.setMatrixAt(p,l.matrix),r.setXYZ(p,U,L,C),p++}}o.count=p,p&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}return{update:c}}var xi=`
${Ri}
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
${Ri}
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
`;var bo=20;function dm(i){let e=Array.from({length:bo},()=>new Je),t=Array.from({length:4},()=>new Je),n=new Float64Array(bo).fill(-100),s=[0,0];i.solePoints={value:t},i.footprints={value:e},i.tracks={value:0};let r=0,o=-1;function l(h,c,u){let f=h?.weight>.94&&t[c*2].w<=.94;for(let a=0;a<2;a++){let p=t[c*2+a];if(!h?.weight){p.w=0;continue}let x=h.feet[a],_=Math.sin(x.yaw),d=Math.cos(x.yaw);p.set(x.x+.045*_,x.y,x.z-.045*d,h.weight),!(x.stone||x.free||x.y>4&&x.y<698||h.phase!=="walk")&&(!f&&(h.steps===s[c]||h.stepSide!==x.sign)||(e[r].set(x.x,x.z,d,_),n[r]=u,r=(r+1)%bo))}s[c]=h?.steps||0}return(h,c)=>{if(o!==c?.transit){o=c?.transit,n.fill(-100),r=0;for(let f of t)f.w=0}l(c?.gait,0,h),l(c?.escort?.active?c.escort.gait:null,1,h);let u=0;for(let f=0;f<bo;f++){let a=1-q(8,14,h-n[f]);if(!a){e[f].z=e[f].w=0;continue}u=f+1;let p=e[f],x=a/Math.max(1e-5,Math.hypot(p.z,p.w));p.z*=x,p.w*=x}i.tracks.value=u}}var pm=`
uniform vec4 footprints[${bo}];
uniform int tracks;
float impression(vec2 p){
  float strength=0.;
  for(int i=0;i<${bo};i++){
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
`;var r3="varying vec3 wp; void main(){if(cameraPosition.y<0. && wp.y<0.)discard;gl_FragColor=vec4(1.);}",o3="void main(){gl_FragColor=vec4(1.);}";function wr(i,e,t,n=r3){let{material:s}=e,{uniforms:r,defines:o,vertexShader:l,side:h}=s,c=new tt(e.geometry,new nt({uniforms:r,defines:o,vertexShader:l,side:h,colorWrite:!1,fragmentShader:n??o3}));c.name=e.name+" \xB7 \u6DF1\u5EA6",c.renderOrder=t,c.frustumCulled=e.frustumCulled,e.add(c),e.renderOrder=2,s.blending=oo,s.blendSrc=jl,s.blendDst=$l,s.blendSrcAlpha=Ys,s.blendDstAlpha=ao,mm(i).add(u=>{u.layers.test(e.layers)&&(s.depthFunc=u.isOrthographicCamera?Gs:$r,s.depthWrite=!!u.isOrthographicCamera,c.geometry=e.geometry)})}var Zu=new WeakMap;function mm(i){if(Zu.has(i))return Zu.get(i);let e=new Set,t=new Vi,n=new at,s=i.onBeforeRender;return i.onBeforeRender=function(r,o,l,h){s.call(this,r,o,l,h),t.setFromProjectionMatrix(n.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse));for(let c of e)c(l,t)},Zu.set(i,e),e}function a3(i,e){let t=new qt,n=new yn(new Float32Array(e.array.length),e.stride,e.meshPerAttribute);n.setUsage(e.usage),t.setIndex(i.index);for(let[s,r]of Object.entries(i.attributes))t.setAttribute(s,r.data===e?new Xt(n,r.itemSize,r.offset,r.normalized):r);return{geometry:t,data:n}}function es(i,e,t){let n=mm(i),s=e.geometry,r=[],o=[],l=0;function h(c,u){if(!c.layers.test(e.layers))return;let f=c.isOrthographicCamera?2:c.userData.reflection?1:0,a=o[f]??={rows:[],revision:-1},p=a.rows,x=0,_=a.revision!==l;for(let b of r)u.intersectsBox(b.box)&&(b!==p[x]&&(p[x]=b,_=!0),x++);if(x!==p.length&&(p.length=x,_=!0),a.revision=l,e.visible=x>0,!x||(a.geometry||Object.assign(a,f?a3(s,t):{geometry:s,data:t}),e.geometry=a.geometry,!_))return;let{geometry:d,data:m}=a,v=0;for(let b of p)m.array.set(b.points,v),v+=b.points.length;d.instanceCount=v/m.stride*m.meshPerAttribute,m.clearUpdateRanges(),m.addUpdateRange(0,v),m.needsUpdate=!0}return n.add(h),{reset(){return l++,r.length=0,r},dispose(){n.delete(h),e.geometry=s;for(let c=1;c<o.length;c++)o[c]?.geometry?.dispose();o.length=r.length=0}}}var ts=358.5,ns=1766,qn=.996,Sr=Math.cos(qn),Tr=Math.sin(qn),Qt=(i,e)=>(i-ts)*Sr+(e-ns)*Tr,Nn=(i,e)=>(e-ns)*Sr-(i-ts)*Tr,As=(i,e)=>[ts+Sr*i-Tr*e,ns+Tr*i+Sr*e],Fa=15.8,th=10.7,nh=-.72,Na=i=>nh+th*Math.sqrt(Math.max(0,1-(i/Fa)**2)),bn=i=>8.35+3.96*Math.cos(Math.PI*Ie(Math.abs(i)/32)),pn=25.4,Xn=bn(21),Mn=(i,e)=>Math.abs(i-ts)+Math.abs(e-ns)<83;function za(i,e,t=0){if(!Mn(i,e))return!1;let n=Qt(i,e),s=Math.abs(Nn(i,e));return Math.abs(n)<35+t&&s<(n>18?5.6:3.64)+t}var eh=i=>Na(i+.6)-2.78,gm=(i,e)=>i<13.53&&e<=eh(i)+1.59;function xm(i,e,t,n){if(!Mn(i,e))return n;let s=Qt(i,e),r=Math.abs(Nn(i,e)),o=Math.abs(s);if(r>20||o>42||gm(o,t))return n;let l=Math.max(r-4.35,o-33.35),h=bn(s)+(o<22?2.52:1.62),c=Math.hypot(s-pn,r),u=Xn+12.3-2.43*q(.5,4.1,c),f=Math.max(Math.abs(s-pn),r);return Math.max(n,h*(1-q(0,9.4,l)),u*(1-q(6.5,16.8,f)))}function ih(i){if(!Mn(i.x,i.z))return i.y;let e=Math.abs(Qt(i.x,i.z)),t=Math.abs(Nn(i.x,i.z));return t>=14.5||!gm(e,i.y)?i.y:Math.min(i.y,eh(e)+1.61*q(4.37,14.5,t))}function vm(i,e,t){if(!Mn(i.x,i.z))return;let n=Math.abs(Nn(i.x,i.z));if(n>14.5)return;let s=Qt(i.x,i.z),r=Qt(t.x,t.z);if(!(Math.abs(Nn(t.x,t.z))<=4.37&&t.y<=eh(Math.abs(r))+.05)){let f=ih(i);i.y>f&&(i.y=f,e.y=Math.min(0,e.y));return}if(n>4.37)return;let l=(Math.max(1.05,Math.min(t.y,i.y))+2.78-nh)/th,h=Math.max(Math.abs(r),Fa*Math.sqrt(Math.max(0,1-l*l))-.6),c=Ie(s,-h,h)-s;if(c){i.x+=c*Sr,i.z+=c*Tr;let f=e.x*Sr+e.z*Tr;f*c<0&&(e.x-=f*Sr,e.z-=f*Tr)}let u=eh(Math.abs(s+c));i.y>u&&(i.y=u,e.y=Math.min(0,e.y))}function ym(i,e,t,n=0){if(!Mn(i,t))return!1;let s=Qt(i,t),r=Math.abs(Nn(i,t));return Math.abs(s-pn)<5.66&&r<5.66&&e>Xn+3.64&&e<Xn+9.7?!0:n>.01?s>21&&s<30&&r<4.63?e<Xn-.143:Math.abs(s)<32&&r<3.4&&e>Na(s)-.37&&e<bn(s)-.119:Math.abs(s)<32&&r<3.4&&e>Na(s)-.37&&e<bn(s)+1.34}var sh=-23.02,_m=4.264,Ju=[...[-1,1].flatMap(i=>[-1,1].map(e=>[pn+i*_m,Xn+5.226,e*_m,1.28])),...[-1,1].map(i=>[sh,bn(sh)+4.57,i*4.089,1.226])],ju=Ju.map(([i,e,t,n])=>{let[s,r]=As(i,t);return[s,e-.915*n,r]}),l3=ju.map(i=>"vec3("+i.map(e=>e.toFixed(4)).join(",")+")").join(","),$u=`vec2(${ts.toFixed(2)},${ns.toFixed(2)})`,Mo=`
const vec3 coals[6]=vec3[6](${l3});
float lampPower(float t){
  return (1.-smoothstep(-.193,.162,climate.x))*(.946+.031*cos(t*3.1)+.022*sin(t*7.17));
}
vec3 warmStone(vec3 pos,vec3 n,float t){
  float lit=lampPower(t);
  if(lit<.001||distance(pos.xz,${$u})>51.)return vec3(0.);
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
  if(lit<.001||distance(pos.xz,${$u})>55.)return vec3(0.);
  vec3 dir=reflect(-view,n);
  float value=.0;
  for(int i=0;i<6;i++){
    vec3 gap=coals[i]-pos;
    float d=dot(gap,gap);
    float k=max(.0,dot(normalize(gap),dir));
    value+=(.014+1.23*pow(k,232.)+4.15*pow(k,1576.))*178./(87.+d);
  }
  value*=1.-smoothstep(36.,54.,distance(pos.xz,${$u}));
  return vec3(1.,.331,.046)*lit*value;
}
`;function bm(i,e){let t=new qt,n=new Et(2,2);t.setAttribute("position",n.attributes.position),t.setIndex(n.index),t.setAttribute("wick",new Ai(new Float32Array(ju.flat()),3)),t.instanceCount=ju.length;let s=new nt({uniforms:{tm:e.tm,climate:e.climate},transparent:!0,depthWrite:!1,blending:Hi,vertexShader:`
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
    }`}),r=new tt(t,s);return r.frustumCulled=!1,r.renderOrder=9,r.name="\u6843\u6EAA\u706F\u706B",i.add(r),r}var c3=`
invariant gl_Position;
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
}`,Sm=`
  if(cameraPosition.y<0.&&wp.y<-.01)discard;
  // A low, sideways orbit often runs exactly through a baluster.
  // Open the foreground rail on that side only. Preserve the sill,
  // opposite row and the full geometry in the shadow and reflection passes.
  if(solePoints[0].w>.28&&abs(p.z)>2.05&&cameraPosition.y>.0){
    vec3 arm=cameraPosition-rider-vec3(0.,1.,0.);
    vec3 rel=wp-rider-vec3(0.,1.,0.);
    float zEye=dot(cameraPosition.xz-vec2(${ts},${ns}.),vec2(${-Math.sin(qn)},${Math.cos(qn)}));
    float deckY=p.x<21.?8.35+3.96*cos(.09817477*min(32.,abs(p.x))):${Xn};
    if(p.y>deckY+.184&&zEye*sign(p.z)>2.12&&dot(rel,arm)>0.&&
        length(rel-arm*clamp(dot(rel,arm)/max(.001,dot(arm,arm)),.0,1.))<2.91)discard;
  }
`,h3=`
uniform vec3 rider;
uniform vec4 solePoints[4];
varying vec3 wp,p;
void main(){
  ${Sm}
  gl_FragColor=vec4(1.);
}
`,u3=`
${xi}
${Jn}
${Dn}
${qc}
${Mo}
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
  ${Sm}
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
}`,Tm=Math.PI*2,Ua=(i,e,t)=>new V(i,e,t),Qn=(i,e=0,t=1)=>[...new Ze(i).multiplyScalar(t).toArray(),e],ka=(i,e)=>i.map((t,n)=>n<3?t*e:t),rh=Qn(10065805,1),Kn=Qn(7766406),Es=Qn(14143150),ci=Qn(12500142),is=Qn(11487024,2),Ku=Qn(13126445,2),Ar=Qn(5516840,2),ss=Qn(2178117,2),f3=Qn(4482413,2),Mm=Qn(7117211,2),Dt=Qn(15250518,2),d3=Qn(15952934,3),Oa=Qn(2397323,2),p3=Qn(1195328,2);function wm(){let i=[],e=[];function t(c,u,f,a){i.push(...c,...u,...f),e.push(...a,...a,...a)}function n(c,u,f,a,p){t(c,u,f,p),t(f,a,c,p)}function s(c,u,f,a,p,x,_){let d=c-a/2,m=c+a/2,v=f-x/2,b=f+x/2,y=u-p/2,M=u+p/2,S=[d,y,v],g=[m,y,v],w=[m,y,b],A=[d,y,b],E=[d,M,v],I=[m,M,v],C=[m,M,b],T=[d,M,b];n(S,g,w,A,_),n(E,I,C,T,_),n(S,E,I,g,_),n(g,I,C,w,_),n(w,C,T,A,_),n(A,T,E,S,_)}function r(c,u,f,a,p=f,x=8){let _=Ua(...u).sub(Ua(...c)).normalize(),d=_.clone().cross(Math.abs(_.z)<.913?Ua(0,0,1):Ua(1,0,0)).normalize(),m=d.clone().cross(_);function v(M,S,g){let w=(M+.5)/x*Tm;return Ua(...S).addScaledVector(d,g*Math.cos(w)).addScaledVector(m,g*Math.sin(w)).toArray()}let b=v(0,c,f),y=v(0,u,p);for(let M=1;M<=x;M++){let S=v(M,c,f),g=v(M,u,p);n(b,y,g,S,a),M>1&&M<x&&(t(v(0,c,f),b,S,a),t(v(0,u,p),y,g,a)),b=S,y=g}}let o=(c,u,f,a,p,x,_=p,d)=>r([c,u,f],[c,u+a,f],p,x,_,d);function l(){let c=new bt;return c.setAttribute("position",new st(i,3)),c.setAttribute("paint",new st(e,4)),c.computeVertexNormals(),c.computeBoundingSphere(),c}function h(c,u,f,a){for(let p of[c,u,f,f,a,c])i.push(...p.p),e.push(...p.col)}return{tri:t,square:n,block:s,rod:r,post:o,finish:l,banner:h}}function m3(i,e){let{square:t,block:n,post:s,rod:r}=i,o=_t(20170318),l=(u,f,a)=>[Math.sin(u)*(Fa+f),nh+Math.cos(u)*(th+f),a],h=43,c=Math.PI/h;for(let u=0;u<h;u++){let f=-Math.PI/2+c*u,a=f+c,p=f+.00118,x=a-.00118,_=u===Math.floor(h/2),d=ka(ci,.77+.35*o()),m=_?1.54:.921;for(let v of[1,-1]){let b=v*2.72,y=v*(_?3.12:2.905+.047*o()),M=S=>{let[g]=l(S,0,b);return[g,bn(g)-.15,b]};t(l(f,0,b),l(a,0,b),M(a),M(f),rh),t(l(p,-.035,y),l(x,-.035,y),l(x,m,y),l(p,m,y),_?Es:d),t(l(p,m,b),l(x,m,b),l(x,m,y),l(p,m,y),ci),t(l(p,0,b),l(x,0,b),l(x,-.035,y),l(p,-.035,y),d);for(let S of[p,x])t(l(S,0,b),l(S,m,b),l(S,m,y),l(S,-.035,y),Kn);e.rod(l(f,1.037,v*2.783),l(a,1.037,v*2.783),.109,Es,.109,6)}t(l(f,.018,-2.725),l(a,.018,-2.725),l(a,.018,2.725),l(f,.018,2.725),Kn);for(let v=-2;v<=2;v++){let b=v*1.09-.534,y=b+1.068;e.square(l(p,0,b),l(x,0,b),l(x,0,y),l(p,0,y),ka(d,.64+.15*o()))}}for(let u of[-1,1]){for(let f=Fa;f<32-.001;){let a=Math.min(32,f+1.25);for(let p of[-2.72,2.72])t([f*u,-2.6,p],[a*u,-2.6,p],[a*u,bn(a)-.14,p],[f*u,bn(f)-.14,p],rh);f=a}n(u*23.9,-1.21,0,16.2,1.56,5.42,Kn);for(let f of[-1,1]){let a=u*18.42,p=f*2.78;n(a,1.04,p,2.56,4.98,1.67,rh),n(a,3.68,p,2.8,.34,1.962,ci),n(a,3.97,p,2.42,.25,1.63,Kn),n(a,4.176,p,2.11,.19,1.36,Es);for(let x=0;x<5;x++)e.block(a,.05+.51*x,p,2.596,.464,1.704,ka(Kn,.84+o()*.41))}}for(let u of[-1,1]){for(let[f,a,p,x]of[[.69,3.09,.19,Kn],[.602,3.24,.08,Es],[.501,3.31,.06,p3],[.301,3.36,.11,Dt],[.21,3.465,.15,Oa]])r([0,10.81,a*u],[0,10.81,(a+p)*u],f,x,f*.94,12);for(let f of[-1,1])for(let a=0;a<3;a++){let p=10.362+a*.281;r([f*.43,p,3.041*u],[f*(1.82+.45*a),p+.615,3.041*u],.151,Es,.049,6)}}for(let u=-64;u<42;u++){let f=u*.5,a=f+.5,p=bn(f+.25);n(f+.25,p-.245,0,.503,.441,5.86,ka(ci,.84+o()*.18));for(let x of[-1,1]){let _=2.93*x,d=(m,v,b)=>[m,bn(m)+v,_+b*x];t(d(f,-.45,.115),d(a,-.45,.115),d(a,-.15,.115),d(f,-.15,.115),Kn),t(d(f,-.15,.115),d(a,-.15,.115),d(a,-.15,-.31),d(f,-.15,-.31),ci),t(d(f,-.45,.115),d(a,-.45,.115),d(a,-.45,-.31),d(f,-.45,-.31),Kn),t(d(f,-.19,-.09),d(a,-.19,-.09),d(a,.18,-.09),d(f,.18,-.09),ci),t(d(f,.18,-.09),d(a,.18,-.09),d(a,.18,-.71),d(f,.18,-.71),Es),t(d(f,.18,-.71),d(a,.18,-.71),d(a,-.21,-.71),d(f,-.21,-.71),Kn)}}for(let u of[-1,1]){let f=u*2.567;for(let a=0;a<=22;a++){let p=-31.5+52.5*a/22,x=bn(p);if(n(p,x+.654,f,.362,1.371,.367,ci),n(p,x+1.364,f,.478,.132,.478,Kn),s(p,x+1.431,f,.177,.205,Es,.147),s(p,x+1.6,f,.21,.139,ci,.016),a===22)break;let _=p+52.5/22,d=bn(_),m=(v,b,y)=>r([p,x+v,f],[_,d+v,f],b,y,b,4);m(1.146,.154,Es),m(.421,.115,ci);for(let v=1;v<=4;v++){let b=v*.2,y=p+(_-p)*b,M=x+(d-x)*b;e.block(y,M+.77,f,.108,.689,.173,ci),e.block(y,M+.767,f,.213,.211,.202,Kn)}}}}function g3(i,e,t,n,s,r=1){let o=(l,h,c,u,f,a=8)=>i.post(t,n-h*r,s,(h-l)*r,c*r,f,u*r,a);o(0,.43,.019,.02,Dt),o(.39,.57,.311,.061,ss),o(.54,.6,.264,.264,Dt),o(.6,.749,.311,.213,Ku),o(.741,1.09,.314,.314,d3),o(1.08,1.238,.199,.314,Ku),o(1.239,1.31,.223,.223,Dt),o(1.3,1.4,.026,.186,ss);for(let l=0;l<8;l++){let h=(l+.5)*Tm/8,c=Math.sin(h)*r,u=Math.cos(h)*r,f=(a,p)=>[t+p*c,n-a*r,s+p*u];e.rod(f(.603,.221),f(.76,.316),.014,Dt,.015,4),e.rod(f(.76,.316),f(1.08,.316),.016,Dt,.016,4),e.rod(f(1.08,.316),f(1.216,.22),.016,Dt,.014,4)}for(let l of[-1,0,1]){let h=(x,_)=>[t+r*x,n-r*_,s+l*.036*r],c=(x,_,d)=>({p:h(x,_),col:[...Ku.slice(0,3),4+d*r]}),u=c(-.047,1.38,0),f=c(.047,1.38,0),a=c(.069+l*.071,1.988-l*.061,.77),p=c(-.051+l*.071,1.991-l*.061,.77);e.banner(u,f,a,p)}}function x3(i,e){let{square:t,block:n,post:s,rod:r}=i,o=pn,l=Xn,h=_t(6312);n(o,l*.5-1,0,8.75,l+1.6,8.39,rh),n(o,l-.56,0,9,.41,8.61,Kn),n(o,l-.192,0,9.12,.361,8.821,ci);for(let u=0;u<7;u++)n(o+4.54+.46*u,l-.528-.183*u,0,.496,.754,5.436,ci);for(let u of[-1,1]){for(let x of[-1,1]){let _=o+u*3.039,d=x*3.039;n(_,l+.132,d,.932,.29,.93,ci),s(_,l+.21,d,.311,.486,Kn,.342),s(_,l+.489,d,.158,.335,Es,.41),s(_,l+.63,d,4.18,.269,is,.219,12);for(let[m,v]of[[.697,.14],[.919,.054],[3.46,.09],[3.937,.049],[4.071,.128]])s(_,l+m,d,v,.279,Dt,.278,12);for(let m=0;m<3;m++){let v=3.962+m*.241;n(_+u*m*.25,l+v,d+x*m*.25,.946+m*.4,.25,.4,Ar),n(_+u*m*.25,l+v+.052,d+x*m*.25,.47,.245,.9+m*.4,m===1?Oa:is),e.block(_+u*m*.25,l+v+.122,d+x*m*.25,.959+m*.4,.063,.43,Dt)}for(let[m,v]of[[-u,0],[0,-x],[u,0],[0,x]]){let b=m*u+v*x<0?1.265:1.496,y=[_+m*b,l+4.358,d+v*b];r([_,l+3.396,d],y,.135,is,.181,6),e.rod([_,l+3.287,d],[y[0],l+4.24,y[2]],.041,Dt,.052,6)}for(let m=0;m<4;m++){let v=o+u*(2.91+.287*m),b=x*(2.919+.287*m);r([v,l+4.397+m*.061,b],[v+u*.831,l+4.895+m*.149,b+x*.831],.101,Ar,.076)}}for(let x=0;x<2;x++){let _=(d,m,v,b,y,M=3.04)=>{x?n(o+M*u,l+d,0,b,v,m,y):n(o,l+d,M*u,m,v,b,y)};_(4.339,8.6,.474,.34,Ar),_(4.178,7.81,.276,.378,Oa),_(4.005,7.998,.061,.381,Dt),_(4.411,7.655,.062,.388,Dt),_(4.618,9.772,.228,.419,is,4.134);for(let d=-5;d<=5;d++){let m=o+(x?u*3.047:d*.437),v=x?d*.437:u*3.047;e.block(m,l+4.199,v,x?.399:.165,.163,x?.165:.399,Dt)}_(6.459,4.116,1.567,.209,ss,1.956),_(6.832,4.62,.209,.314,is,1.956),_(6.155,4.213,.074,.243,Dt,1.956);for(let d=-6;d<=6;d++){let m=o+(x?u*2.06:d*.317),v=x?d*.317:u*2.06;e.block(m,l+6.449,v,x?.111:.054,.65,x?.051:.119,Dt)}}let f=3.172*u;n(o,l+.526,f,6.14,.176,.806,Ar),n(o,l+1.109,f+.168*u,6.11,.156,.223,is);for(let x=-6;x<=6;x++){let _=o+x*.436;n(_,l+.808,f+.168*u,.086,.532,.125,is),x%4===0&&n(_,l+.236,f,.397,.507,.48,is)}let a=sh,p=bn(a);s(a,p,2.633*u,.811,.364,Kn,.243),s(a,p+.731,2.633*u,4.239,.163,Ar,.108),s(a,p+4.872,2.633*u,.506,.192,Dt,.024),r([a,p+4.59,1.81*u],[a,p+4.59,4.531*u],.127,is,.119,4),r([a,p+3.669,2.633*u],[a,p+4.59,3.671*u],.083,Ar,.086,4)}function c(u,f,a,p,x,_){let d=(v,b,y,M=0)=>{let S=u*y,g=S*b,w=[S,g,-S,-g][v],A=[g,-S,-g,S][v],E=y**3*(b*b*.24+.76*b**4);return[o+w,l+f+a*(1-y)**2+p*E+M,A]},m=x?9:7;for(let v=0;v<4;v++){for(let S=0;S<m;S++){let g=x?.016:.299,w=g+(1-g)*S/m,A=g+(1-g)*(S+1)/m;for(let E=0;E<_;E++){let I=-1+E*2/_,C=I+2/_;t(d(v,I,w),d(v,C,w),d(v,C,A),d(v,I,A),ka(f3,.866+.213*h())),e.square(d(v,I,w,-.247),d(v,C,w,-.247),d(v,C,A,-.247),d(v,I,A,-.247),Ar);for(let T of[-1,1]){let R=.247/_*T;e.square(d(v,I+R,w),d(v,I,w,.103*w),d(v,I,A,.103*A),d(v,I+R,A),Mm)}S===m-1&&(t(d(v,I,1,-.247),d(v,C,1,-.247),d(v,C,1),d(v,I,1),ss),e.rod(d(v,I,1,-.111),d(v,I,1.013,-.111),.102,Mm,.088),e.rod(d(v,I,1.013,-.111),d(v,I,1.016,-.111),.044,Dt,.044),r(d(v,I,1,-.238),d(v,C,1,-.238),.047,Dt,.047,4))}r(d(v,1,w,.071),d(v,1,A,.071),.174,ss,.175),e.rod(d(v,1,w,.235),d(v,1,A,.235),.06,Dt,.06,6)}for(let S=0;S<=6;S++){let g=S/3-1;for(let w=0;w<3;w++){let A=.54+.153*w;r(d(v,g,A,-.291),d(v,g,A+.153,-.291),.098,is,.085,4)}}let b=d(v,1,1,.071),y=d(v,1,1.059,.212),M=d(v,1,1.097,.678);if(r(b,y,.177,ss,.17),r(y,M,.164,ss,.019),e.rod(d(v,1,1,.257),d(v,1,1.061,.36),.068,Dt,.051),e.rod(d(v,1,1.061,.36),M,.049,Dt,.033),!x){let[S,g,w]=d(v,1,.987,-.24);e.post(S,g-.37,w,.38,.019,Dt),e.post(S,g-.72,w,.39,.193,Dt,.067),e.post(S,g-.719,w,.093,.235,ss,.176),e.post(S,g-.891,w,.22,.032,Dt),e.post(S,g-1.252,w,.36,.015,Oa,.075,6)}}}c(5.365,4.986,3.08,1.173,!1,31),c(3.648,7.353,2.237,.862,!0,23);for(let[u,f,a,p,x]of[[9.196,.264,.611,.421,ss],[9.46,.191,.421,.371,Dt],[9.651,.273,.41,.48,Oa],[9.924,.361,.48,.121,Dt],[10.261,.322,.124,.205,ss],[10.577,.86,.159,.018,Dt]])s(o,l+u,0,f,a,x,p,12)}function v3(){let i=wm(),e=wm();m3(i,e),x3(i,e);for(let t of Ju)g3(i,e,...t);return[i.finish(),e.finish()]}function Am(i,e){let t=new nt({uniforms:e,vertexShader:c3,fragmentShader:u3,side:gt}),[n,s]=v3().map(o=>{let l=js(new tt(o,t));return l.rotation.y=-qn,l.name="\u6843\u6EAA\u6E21",wr(i,l,-3,h3),l.position.set(ts,0,ns),i.add(l),l}),r=bm(i,e);return o=>{let l=o.position,h=(l.x-ts)**2+(l.z-ns)**2+l.y**2;r.visible=h<534**2&&e.climate.value.x<.16,s.visible=h<320**2,n.visible=h<3180**2}}function Cm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,l=Object.keys(i.attributes),h=[],c=new Map,u=[],f=["getX","getY","getZ","getW"],a=e*.5,p=Math.log10(1/e),x=Math.pow(10,p),_=a*x;for(let m=0;m<r;m++){let v=n?n.getX(m):m,b="";for(let y=0,M=l.length;y<M;y++){let S=l[y],g=i.getAttribute(S),w=g.itemSize;for(let A=0;A<w;A++)b+=`${Math.trunc(g[f[A]](v)*x+_)},`}b in t?u.push(t[b]):(h.push(v),t[b]=o,u.push(o),o++)}let d=i.clone();for(let m in i.attributes)d.setAttribute(m,Em(i.attributes[m],h,c));for(let m in i.morphAttributes)d.morphAttributes[m]=i.morphAttributes[m].map(v=>Em(v,h,c));return d.setIndex(u),d}function Em(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let h=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)h[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(h,r,s.meshPerAttribute):new i.constructor(h,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let l=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var Ba=[{x:252,z:-1656,inward:1,width:9.2,origin:1.4,steps:[[0,12,43],[20,32,84],[40,52,127]],rise:6.4},{x:-2616,z:-1616,inward:-1,width:13.9,origin:-1.3,steps:[[0,16,96],[24,40,159],[52,68,218]],rise:12.6}];var{sin:rs,cos:Va}=Math,Js=(i,e)=>i.z+i.width*(.27*rs(e*.088+i.origin)+.14*rs(e*.168+i.origin)),oh=(i,e)=>i.width*(.902+.119*Va(e*.203-i.origin)+.077*rs(e*.42));function wo(i,e,t=1){for(let n of Ba){if(Math.abs(e-n.z)>40+t)continue;let s=(i-n.x)*n.inward;if(!(s<-9-t||s>n.steps.at(-1)[1]+36+t)&&Math.abs(e-Js(n,s))<oh(n,s)+t)return!0}return!1}function _3(){let e=new Uint8Array(65536),t=_t(32881),n=[4,8,16,32,64,128].map(r=>{let o=Float32Array.from({length:r*r},()=>t()-.5),l=(h,c)=>o[h%r+r*(c%r)];return(h,c)=>{let u=h*r/256,f=c*r/256,a=Math.floor(u),p=Math.floor(f),x=q(0,1,u-a),_=q(0,1,f-p);return(l(a,p)*(1-x)+l(a+1,p)*x)*(1-_)+(l(a,p+1)*(1-x)+l(a+1,p+1)*x)*_}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){let l=.5;for(let h=0;h<6;h++)l+=n[h](o,r)*.723*.793**h;e[o+r*256]=Math.min(255,Math.max(0,l*255))}let s=new It(e,256,256,nn);return s.wrapS=s.wrapT=Ot,s.generateMipmaps=!0,s.minFilter=Yt,s.magFilter=pt,s.needsUpdate=!0,s}var Rm=(i,e)=>.68*rs(i*8+e)+.43*Va(i*18.6-e)+1.05*rs(e*.4+3.4*i);function b3(i){let e=[],t=[],n=[],s=[],r=(l,h,c)=>{let u=e.length/3;for(let f=0;f<=h;f++)for(let a=0;a<=l;a++){let p=a/l*2-1,x=f/h,[_,d,m,v,b,y,M,S]=c(p,x);if(e.push(i.x+_*i.inward,d,m),t.push(p,x,v,b),n.push(y,M,S,i.inward),a<l&&f<h){let g=u+a+(l+1)*f,w=g+l+1;s.push(g,w,g+1,g+1,w,w+1)}}};for(let l=0;l<i.steps.length;l++){let[h,c,u]=i.steps[l],f=l?i.steps[l-1][2]+.94:0,a=l===i.steps.length-1,p=a?c+38:i.steps[l+1][0],x=u-f,_=l*.43+i.origin*.86;r(60,30,(d,m)=>{let v=p+(c-p-.47)*m+Rm(d,_)*m,b=Js(i,v)+d*oh(i,v)*1.16,y=u+(a?i.rise:1)*(1-m)+.272*rs(7*d+m*11)+.197*Va(d*13.4-m*8);return[v,y,b,1,(p-c)*.23,a?0:1,_,0]});for(let d=0;d<3;d++)r(95,53,(m,v)=>{let b=m*11+_+.35*d,y=.44*rs(b*2.15)+.55*Va(b*1.454)+.33*rs(b*4.419),M=(1+.021*d)*(1+.03*v+.124*v*v),S=c+Rm(m,_)*(1-.43*v)-v*(c-h+1.53+d*1.67+y*1.083),g=Js(i,c)+(Js(i,h)-Js(i,c))*v+oh(i,c)*m*M+.53*rs(v*6.8+b)*v,w=u-(x+1.2)*v*v+.278*rs(7*m+(1-v)*11)+.192*Va(m*13.4-8);return[S,w,g,d===0?0:2,Math.sqrt(2*x/9.81),1-d*.224,_+d*.193,y]});l===0&&r(69,33,(d,m)=>[h+4-m*36,.021,Js(i,h)+d*i.width*1.86,3,1,1,_,0])}let o=new bt;return o.setAttribute("position",new st(e,3)),o.setAttribute("channel",new st(t,4)),o.setAttribute("flow",new st(n,4)),o.setIndex(s),o.computeBoundingSphere(),o}var M3=`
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
`,w3=`
${xi}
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
`;function Im(i,e){let t=new nt({uniforms:{...i.userData.weather,tm:e.tm,weather:e.weather,foamMap:{value:_3()}},vertexShader:M3,fragmentShader:w3,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0});for(let n of Ba){let s=new tt(b3(n),t);s.name="\u98DE\u7011",s.renderOrder=5,i.add(s),S3(i,n,t.uniforms)}}function Pm(i,e,t,n,s){for(let r of Ba){if(Math.abs(t-r.z)>n+40||Math.abs(e-r.x)>n+101)continue;let o=_t(442905);for(let l=0;l<r.steps.length;l++){let[h,c,u]=r.steps[l],f=l?r.steps[l-1][2]+.9:0;for(let a=0;a<175;a++){let p=o(),x=o()<.5?1:-1,_,d,m,v=.67+o()**1.45*2.93;p<.345?(m=(.735+.729*o())*x,_=c-2.8+o()*6.1,d=u-v*(.24+.66*o())):p<.81?(m=(.881+.614*o())*x,_=h+(c-h)*o(),d=f+(u-f)*((_-h)/(c-h))**1.15):(m=(.23+1.25*o())*x,_=h-2-7*o(),d=f-v*(.51+.45*o()));let b=r.x+_*r.inward,y=Js(r,_)+m*oh(r,_),M=.92+.876*o(),S=.64+.775*o(),g=.5+.42*o(),w=o(),A=o()*.81;if(b<e||y<t||b>=e+n||y>=t+n)continue;let E=i.height(b,y);if(d-E>v*.48)continue;let I=p<.81?v*1.01:0,C=Math.min(d-.382*v,E-.13*v);s.push(b+I*r.inward,C,y,w,M*v*1.19,S*v,g*v*1.41,A*.63),p<.81&&v>1.6&&s.push(b+(I+v*.24)*r.inward,C-S*v,y,A,M*v*1.075,S*v*1.56,g*v*1.62,w*.26)}}}}function S3(i,e,t){let n=new qt,s=new Et(1,1);n.setAttribute("position",s.attributes.position),n.setIndex(s.index);let r=[],o=_t(7331);for(let c=0;c<e.steps.length;c++){let u=e.steps[c][0],f=c?e.steps[c-1][2]+1.15:.35;for(let a=0;a<62;a++)r.push(e.x+e.inward*(u-2-o()*2),f,Js(e,u)+(o()-.5)*e.width*1.98,o())}n.setAttribute("base",new Ai(new Float32Array(r),4)),n.instanceCount=r.length/4;let l=new nt({uniforms:t,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
     }`}),h=new tt(n,l);n.boundingSphere=new ri(new V(e.x,98,e.z),195),h.renderOrder=6,i.add(h)}function Lm(i){let e=0;for(let t of Ba){let n=Math.hypot(i.x-t.x-t.inward*22,i.z-t.z,.76*(i.y-55));e=Math.max(e,1-q(8,198,n))}return e}var T3=`
#ifdef OUTCROP
  invariant gl_Position;
#endif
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
`,A3=`
${xi}
${Jn}
${Dn}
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
`,Qu=[[224,12,1224,2,18200],[80,12,389,1,17300],[32,14,152,1,14300],[12,16,52,1,18600]];function E3(i,e,t,n){let[s,r]=Qu[e],o=_t(Math.imul(t,1748741)^Math.imul(n,531149)^Math.imul(71372,e+1)),l=[],{height:h}=i,c={x:0,z:0};for(let u=0;u<r*r;u++){let f=(t+(u%r+o())/r)*s,a=(n+(Math.floor(u/r)+o())/r)*s,p=h(f,a);if(p<-1.08||p>794)continue;let x=i.slope(f,a,c),_=1-q(.6,4.8,p),d=.5+.26*Math.sin(f*.117+a*.158)+.24*Math.sin(a*.051-f*.037),m=q(.373,1.09,x),v=q(.119,.674,x),b=e===0,y=q(.65,1.68,x),M=b?m*(.39+.731*d):e===1?(.327*v+.34*_)*(.38+.71*d)*(1-.97*m):e===2?(.21*v+.5*_+.012)*(1-.91*m)*(.38+1.04*d):(.1+.65*_+.15*v)*(.2+1.17*d)*(1-.9*m);if(o()>M)continue;let S=b?(5.7+9.89*o())*(.58+.51*m+.215*y):e===1?(.63+2.449*o())*(.52+.53*v+.291*y):e===2?.12+.54*o()**1.6:.021+.133*o()**1.5,g=Math.atan2(c.z,c.x),w=1+Math.floor(3.1*o());for(let A=0;A<w;A++){let E=S*1.46*A,I=g+1.574+(o()-.5)*1.47,C=f+E*Math.cos(I),T=a+E*Math.sin(I),R=A===0?p:h(C,T),P=S*(A===0?1:.311+.62*o())*(b?.39+.61*q(3,45,R):1),D=P*(b?.367+.349*o():.4+.392*o()+m*.14),z=P*(b?.61+.34*o():.537+.486*o()),U=P*(b?.871+1.11*o():.823+.673*o());!b&&(A===0?x:i.slope(C,T))>.95+o()*.16||wo(C,T,P*.29)||za(C,T,P*.58)||l.push(C,R-D*(b?.41+.29*o():.26+.43*o()),T,o(),z,D,U,g+(o()-.5)*(b?.63:1.3))}}return e===1&&Pm(i,t*s,n*s,s,l),new Float32Array(l)}function C3(i,e){let t=[];for(let n=0;n<i.length;n+=256){let s=i.subarray(n,n+256),r=new Kt,{min:o,max:l}=r;for(let h=0;h<s.length;h+=8){let c=s[h],u=s[h+1],f=s[h+2],a=1.94*Math.max(s[h+4],s[h+6])+.14,p=3.21*s[h+5]+(e===0?3.8*a:.05);o.x=Math.min(o.x,c-a),l.x=Math.max(l.x,c+a),o.y=Math.min(o.y,u-p),l.y=Math.max(l.y,u+p),o.z=Math.min(o.z,f-a),l.z=Math.max(l.z,f+a)}t.push({box:r,points:s})}return t}function R3(i,e,t,n,s){let[r,,o,l,h]=Qu[n],c=new ia(1,l),u=c.attributes.position;for(let M=0;M<u.count;M++){let S=u.getX(M),g=u.getY(M),w=u.getZ(M),A=n===0?5.9:4,I=1+(1/Math.pow(Math.abs(S)**A+Math.abs(g)**A+Math.abs(w)**A,1/A)-1)*(n===3?.44:n===0?.882:.698);u.setXYZ(M,S*I,g*I,w*I)}let f=new qt;if(n===0){let M=Cm(c.deleteAttribute("normal").deleteAttribute("uv"));f.setAttribute("position",M.attributes.position),f.setIndex(M.index)}else c.computeVertexNormals(),f.setAttribute("position",u),f.setAttribute("normal",c.attributes.normal);let a=new yn(new Float32Array(h*8),8);a.setUsage(Ei),f.setAttribute("site",new Xt(a,4,0)),f.setAttribute("axis",new Xt(a,4,4));let p={value:1},x=new nt({defines:n===0?{OUTCROP:1}:{},uniforms:{...t,reach:p},vertexShader:T3,fragmentShader:n===0?s:A3}),_=js(new tt(f,x));_.name="\u5CA9\u5C42"+n,_.frustumCulled=!1,_.visible=!1,i.add(_);let d=new Map;if(n<3){let M=e.stones;e.stones=(S,g,w)=>{M?.(S,g,w);let A=[110,32,13][n];for(let E=Math.floor((S-A)/r);E<=Math.floor((S+A)/r);E++)for(let I=Math.floor((g-A)/r);I<=Math.floor((g+A)/r);I++){let C=d.get(E+":"+I)?.array;if(C)for(let T=0;T<C.length;T+=8){let R=C[T+1],P=C[T+5];if(P<.227)continue;let D=Math.max(C[T+4],C[T+6])*1.41+6,z=C[T],U=C[T+2];if(Math.abs(S-z)>D||Math.abs(g-U)>D||n===0&&e.height(z,U)<.78)continue;let L=n===0?.935:1.03;w(z,U,L*C[T+4],L*C[T+6],C[T+7],R-P,R+P*(n===0?1.08:1.1))}}}}let m=-1,v=es(i,_,a);n===0&&wr(i,_,-2);let b=new V(2e6,2e6,2e6);function y(M,S){let g=M.position,w=Math.min(r*.46,o*.061);if(m===S&&g.distanceToSquared(b)<w**2)return;let{x:A,y:E,z:I}=b.copy(g);m=S;let C=p.value=o*[.53,.87,1.147][S],T=Math.ceil(C/r)+1,R=Math.floor(A/r),P=Math.floor(I/r),D=[];for(let L=P-T;L<=P+T;L++)for(let O=R-T;O<=R+T;O++){let G=(O+.5)*r,$=(L+.5)*r;if((G-A)**2+($-I)**2>(C+r*.87)**2)continue;let J=e.height(G,$),H=(G-A)**2+($-I)**2+(J-E)**2;if(H>(C+r*2.31)**2)continue;let te=O+":"+L,re=d.get(te);if(!re){let ue=E3(e,n,O,L);re={i:O,j:L,array:ue,rows:C3(ue,n)},d.set(te,re),n<3&&H<r*r*6&&(e.solidRevision=(e.solidRevision||0)+1)}D.push({batch:re,d2:H})}D.sort((L,O)=>L.d2-O.d2);let z=v.reset(),U=0;for(let{batch:L}of D){if(U+L.array.length>a.array.length)break;z.push(...L.rows),U+=L.array.length}for(let[L,O]of d)(Math.abs(O.i-R)>T+1||Math.abs(O.j-P)>T+1)&&d.delete(L)}return y}function Dm(i,e,t,n){let s=Qu.map((r,o)=>R3(i,e,t,o,n));i.userData.strata=(r,o)=>s.forEach(l=>l(r,o))}var ah=`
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
`;var os=192,Cs=8,zm=os/Cs,ef=zm*.5-.25,Nm=i=>i-os*Math.floor(i/os),lh=$o.toHalfFloat,I3=()=>({x:0,z:0,s:0,c:0,r:0,force:0,drive:0}),Fm=()=>Array.from({length:6},I3);function Um(){let i=new Uint16Array(4*os*os),e=new It(i,os,os,Zt,_n);e.wrapS=e.wrapT=Ot,e.minFilter=e.magFilter=pt,e.needsUpdate=!0;let t=new Je(0,0,1/zm,0),n=new Array(os*os),s=[],r=[],o=Fm(),l=Fm(),h=-1,c=-1,u=!1;function f(_,d){let m=_?.gait,v=l[d];if(v.force=l[d+1].force=l[d+2].force=0,!m?.weight||m.feet.every(y=>y.stone))return;let b=m.weight*(1-q(.051,.535,Math.abs(_.p.y-m.y)));if(b){v.s=Math.sin(m.yaw),v.c=-Math.cos(m.yaw),v.drive=.34*m.walk+.16*m.run,v.x=m.x+.39*v.drive*v.s,v.z=m.z+.39*v.drive*v.c,v.r=.61+.18*m.walk+.16*m.run,v.force=b*(.43+.23*m.walk+.16*m.run);for(let y=0;y<2;y++){let M=l[d+y+1],S=m.feet[y];S.stone||(M.s=Math.sin(S.yaw),M.c=-Math.cos(S.yaw),M.x=S.x+.063*M.s,M.z=S.z+.063*M.c,M.r=.403+.053*m.walk,M.force=b*.71*(1-q(.014,.202,S.lift)),M.drive=v.drive*.66)}}}function a(_,d,m){if(!d.force&&!_.force)return;let v=_.force+(d.force-_.force)*m;d.force?(!_.force||Math.abs(_.x-d.x)+Math.abs(_.z-d.z)>3)&&(_=d):d=_;let b=_.x+(d.x-_.x)*m,y=_.z+(d.z-_.z)*m,M=d.r;for(let S=Math.floor((y-M)*Cs);S<=(y+M)*Cs;S++){let g=(S+.5)/Cs-y;for(let w=Math.floor((b-M)*Cs);w<=(b+M)*Cs;w++){let A=(w+.5)/Cs-b,E=A*A+g*g,I=E/(M*M);if(I>=1)continue;let C=Nm(w)+Nm(S)*os,T=n[C];T||(T=r.pop()||{},T.k=C,T.x=(w+.5)/Cs,T.z=(S+.5)/Cs,T.u=T.v=T.h=T.tip=T.vx=T.vz=T.vh=0,T.tx=T.tz=T.load=T.drive=0,s.push(T),n[C]=T);let R=v*(1-I)**2*(1+1.17*I),P=(d.s*A+d.c*g)*d.drive*1.63,D=.84/Math.sqrt(.031+E);T.tx+=R*((A-d.s*P)*D+d.s*d.drive),T.tz+=R*((g-d.c*P)*D+d.c*d.drive),T.load+=R,T.drive=Math.max(T.drive,d.drive)}}}function p(_,d){let m=1-Math.exp(-_*11);for(let v=s.length-1;v>=0;v--){let b=s[v],y=b.k*4,M=Math.min(1,b.load),S=M>b.h?11.4+6.2*b.drive:4.48,g=Math.exp(-_*S),w=Math.max(1,b.load),A=b.tx/w,E=b.tz/w,I=b.u-A,C=b.v-E,T=b.h-M,R=b.vx+S*I,P=b.vz+S*C,D=b.vh+S*T;if(b.u=A+(I+_*R)*g,b.v=E+(C+_*P)*g,b.h=M+(T+_*D)*g,b.vx=(b.vx-S*_*R)*g,b.vz=(b.vz-S*_*P)*g,b.vh=(b.vh-S*_*D)*g,b.tip+=(b.h-b.tip)*m,b.tx=b.tz=b.load=b.drive=0,M===0&&b.tip<8e-4&&b.h<8e-4||Math.abs(b.x-t.x)>ef||Math.abs(b.z-t.y)>ef)n[b.k]=null,s[v]=s[s.length-1],s.pop(),r.push(b),i.fill(0,y,y+4),u=!0;else if(d){let z=lh(b.u),U=lh(b.v),L=lh(b.h),O=lh(b.tip);(i[y]!==z||i[y+1]!==U||i[y+2]!==L||i[y+3]!==O)&&(i[y]=z,i[y+1]=U,i[y+2]=L,i[y+3]=O,u=!0)}}}function x(_,d){if(c!==d?.transit||_<h||_-h>.5){for(let y of s)n[y.k]=null,r.push(y);s.length=0,i.fill(0),t.w=0;for(let y of o)y.force=0;c=d?.transit,h=_,u=!0}let m=_-h;if(m<=0||(h=_,!s.length&&!d?.gait?.weight&&!d?.escort?.gait?.weight))return;f(d,0),f(d?.escort?.active?d.escort:null,3),d?.gait?.weight&&(t.x=d.gait.x,t.y=d.gait.z);let v=Math.max(1,Math.ceil(m*90-1e-7));for(let y=1;y<=v;y++){for(let M=0;M<l.length;M++)a(o[M],l[M],(y-.5)/v);p(m/v,y===v)}let b=o;o=l,l=b,t.w=s.length?ef:0,s.length&&u&&(e.needsUpdate=!0,u=!1)}return{update:x,uniforms:{meadowBend:{value:e},meadowArea:{value:t}},dispose:()=>e.dispose()}}var Ks=`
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
`,So=`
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
`;function tf(i,e,t,n,s,r){let o=i.height(e,n),l=Math.max(0,-o),h=i.flower(e,n),c=t-Math.max(0,o),f=q(6,68,s)*(.65+r*.35)*(1-q(2.31+1.48*r,7.16+6.12*r,c)),a=q(.028,.81,l),p=q(.32,1.39,o)*q(.024,.43,h);return{bed:o,above:c,force:f,wet:a,petal:p}}function nf(i,e,t=920156){let n=Array.from({length:7},()=>new Je(0,-100,0,0)),s=new Je(0,-100,0,-1),r=new V,o=new V,l=new V,h=_t(t),c=-1,u=-1,f=-10,a=-1,p=-1,x=[0,0],_=1/16;function d(v,b,y,M,S,g=!1){let{bed:w,force:A,wet:E,petal:I,above:C}=tf(i,v.x,v.y,v.z,b,y);if(A<.003||C<-.1)return;let T=E>.025;if(!T&&w<.36)return;let R=+T,P=T?E*(22.73+25.61*y):I*(12.65+12.62*y)+.867;x[R]+=S*A*P;let D=Math.floor(x[R]);x[R]-=D;let z=i.flowerHue(v.x,v.z),U=i.shade(v.x,v.z);for(let L=0;L<D;L++){let O=h()<.5?1:-1,G=O*(.115+h()**1.36*(g?5.48:T?1.67:2.44)),$=l.x,J=l.z;if(g){let j=h()*Math.PI*2;$=Math.cos(j),J=Math.sin(j)}let H=g?.63+h()*3.12:h()-.5,te=v.x+$*H-J*G,re=v.z+J*H+$*G,ue=i.height(te,re);if(T?ue>-.04:ue<.19)continue;let se=T?.047+h()*.14:ue+.18+h()*.394,ye=I<.058||h()>.73+.263*I,ne=Ie(v.y-se,0,5.4);e(T,te,se,re,M,$,J,g?29:b,A,O,h(),g?-1:ne,ye?-1:z,U)}}function m(v,b,y,M,S){let g=v-c,w=r.distanceTo(b),A=S?.transit??0,E=A!==p||g<0||g>.195||!isFinite(w)||w>4.3+g*367,I=S?.gait?.weight?0:Math.hypot(y.x,y.z),C=q(1.3,41,I)*(.67+.33*M);if(E){r.copy(b),p=A;for(let T of n)T.set(b.x,b.y,b.z,0);s.set(0,-100,0,-1),f=-10,a=S?.launches??0,u=v,x.fill(0)}else if(g>0){if(l.set(b.x-r.x,0,b.z-r.z).normalize(),l.lengthSq()<.01&&l.set(1,0,0),S&&S.launches!==a&&S.burst<.18){f=v-S.burst,a=S.launches;let R=S.launchPoint;s.set(R.x,R.y,R.z,v-f),d(R,107,1,f,14.6,!0)}let T=Math.ceil(w/.81);if(I>6)for(let R=0;R<T;R++){let P=(R+.5)/T;o.lerpVectors(r,b,P),d(o,I,M,c+P*g,w/T)}for(;v-u>=_;){u+=_;for(let P=n.length-1;P>=2;P--)n[P].copy(n[P-1]);let R=Ie((u-c)/g);o.lerpVectors(r,b,R),n[1].set(o.x,o.y,o.z,n[0].w+(C-n[0].w)*R)}}return s.w=v-f,n[0].set(b.x,b.y,b.z,C),c=v,r.copy(b),E}return{advance:m,path:n,surge:s}}var P3=`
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
`,L3=`
${Ri}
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
`;function D3(){let i=[],e=[];for(let n=0;n<=6;n++){let s=n/6;for(let r=-2;r<=2;r++){let o=r*.5,l=o*(.019+.301*Math.sin(Math.PI*s*.838)**.73),h=-.5+s-.124*s**8*o**4-.067*s**12*(1-Math.abs(o))**4;i.push(h,.179*o*o*(.38+.62*s)+.059*Math.sin(s*5.92+o)-.092*Math.sin(s*3.14),l);let c=i.length/3-1;n&&r>-2&&e.push(c-6,c-1,c,c-6,c,c-5)}}let t=new bt;return t.setAttribute("position",new st(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function km(i,e,t,n){let s=t?new Et(2,2):D3(),r=new qt;r.setIndex(s.index);for(let x of["position","normal"])r.setAttribute(x,s.attributes[x]);let o=t?4:3,l=new yn(new Float32Array(n*16),16,o);l.setUsage(Ei);for(let[x,_]of["root","travel","info","dye"].entries())r.setAttribute(_,new Xt(l,4,x*4));let h=new nt({uniforms:e,defines:t?{SPRAY:1,FAN:o}:{FAN:o},vertexShader:P3,fragmentShader:L3,side:t?Gi:gt,transparent:t,depthWrite:!t,forceSinglePass:!0}),c=new tt(r,h);c.name=t?"\u5377\u6D6A \xB7 \u98DE\u6CAB":"\u5377\u82B1 \xB7 \u82B1\u74E3",c.frustumCulled=!1,c.visible=!1,t&&(c.renderOrder=9),i.add(c);let u=0,f=-1,a=0;l.onUpload(()=>{a=u,l.clearUpdateRanges()});function p(){f=-1,u=a=0,l.clearUpdateRanges(),c.visible=!1,r.instanceCount=0}return{mesh:c,array:l.array,put(x,_){return f=Math.max(f,x+_),16*(u++%n)},upload(x){if(x>f)return p();if(c.visible=u>0,r.instanceCount=Math.min(u,n)*o,a===u)return;let _=a%n,d=u-a;if(l.clearUpdateRanges(),d<n){let m=Math.min(d,n-_);l.addUpdateRange(16*_,16*m),m<d&&l.addUpdateRange(0,16*(d-m))}l.needsUpdate=!0},reset:p,dispose(){i.remove(c),h.dispose(),r.dispose()}}}function Om(i,e){let t=km(i,e,!1,11264),n=km(i,e,!0,16384),s=_t(412350),r=[16773343,16735628,16267369,16757276,11105535,16776189,16750521,8827213,11979347].map(l=>new Ze(l));function o(l,h,c,u,f,a,p,x,_,d,m,v,b,y){let M=l?.413+.347*s():.924+.622*s(),S=l?n:t,g=S.array,w=S.put(f,M),A=b<0?7+(s()>.5):s()<.416?Math.floor(7*s()):b<.28?4:b<.59?1:b<.75?5:3,E=r[A],I=(.71+.721*s())*(.46+.54*y);g[w]=h,g[w+1]=c,g[w+2]=u,g[w+3]=f,g[w+4]=a,g[w+5]=p,g[w+6]=x,g[w+7]=_,g[w+8]=d,g[w+9]=m,g[w+10]=s(),g[w+11]=v,g[w+12]=E.r*I,g[w+13]=E.g*I,g[w+14]=E.b*I,g[w+15]=M}return{petals:t,drops:n,emit:o,reset(){n.reset(),t.reset()},update(l){t.upload(l),n.upload(l)},dispose(){t.dispose(),n.dispose()}}}var N3=`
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
`,F3=`
${Ri}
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
`;function z3(){let i=[],e=[],t=[];for(let o of[-1,1])for(let l=0;l<=188;l++)for(let h=0;h<=19;h++){let c=i.length/3;i.push(0,0,o),e.push(l/188,h/19),l*h&&t.push(c-1,c-19-2,c-19-1,c,c-1,c-19-1)}let r=new bt;return r.setAttribute("position",new st(i,3)),r.setAttribute("uv",new st(e,2)),r.setIndex(t),r}function sf(i,e,t){let n=Array.from({length:33},()=>new Je),s=new nt({uniforms:{...t,sprayPath:{value:n}},vertexShader:N3,fragmentShader:F3,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),r=new tt(z3(),s);r.name="\u5377\u6D6A \xB7 \u6D6A\u950B",r.visible=!1,r.frustumCulled=!1,r.renderOrder=8,i.add(r);let o=Array.from({length:56},()=>new Je),l=-1,h=0,c=f=>o[(h+f)%o.length];function u(f,a,p,x,_){let d=Math.hypot(p.x,p.z),m=Pn.smoothstep,v=(1-m(a.y,1.36,8.2+x*3.3))*m(d,16,143)*(.59+.47*x),b=1-m(e.height(a.x,a.z),-.79,.061);if(_)for(let S of o)S.set(a.x,a.z,0,f);if(l!==f&&(h=(h+o.length-1)%o.length,l=f),c(0).set(a.x,a.z,b*v,f),d<12||v<.014||!b){r.visible=!1;return}let y=1,M=Math.min(.312,27/d);for(let S=0;S<n.length;S++){let g=M*S/(n.length-1),w=f-g;for(;y<o.length-1&&c(y).w>w;)y++;let A=c(y-1),E=c(y),I=Pn.clamp((A.w-w)/Math.max(1e-5,A.w-E.w),0,1),C=n[S].lerpVectors(A,E,I);C.w=g,(w<E.w-.001||e.height(C.x,C.y)>.08)&&(C.z=0)}r.visible=!0}return{mesh:r,update:u,dispose(){i.remove(r),r.geometry.dispose(),s.dispose()}}}function Bm(i,e,t){let n={...i.userData.weather,farmland:t.farmland,windTime:{value:0}},s=Om(i,n),r=sf(i,e,n),o=sf(i,e,n),l=nf(e,s.emit),h=nf(e,s.emit,613572);t.surgeOrigin={value:l.surge},t.escortOrigin={value:h.surge};let c=dm(t),u=Um(),f={...u.uniforms,uWake:{value:l.path},escortWake:{value:h.path},escortGust:{value:0},surgeOrigin:t.surgeOrigin,escortOrigin:t.escortOrigin},a=!1,p=0;return{update:(_,d,m,v,b)=>{n.windTime.value=_;let y=l.advance(_,d,m,v,b);y&&s.reset(),r.update(_,d,m,v,y);let M=b?.escort;if(c(_,b),u.update(_,b),M?.active){let S=h.advance(_,M.p,M.v,v,M);o.update(_,M.p,M.v,v,S),f.escortGust.value=1}else if(a||y||f.escortGust.value>0||h.surge.w<1.3){let S=Math.max(0,_-p);o.mesh.visible=!1,h.surge.w=y?9:h.surge.w+S;let g=0;for(let w of h.path)w.w=y?0:w.w*Math.exp(-10.3*S),g=Math.max(g,w.w);f.escortGust.value=g<.001?0:g}a=!!M?.active,p=_,s.update(_)},clouds:s,plants:f,effects:[s.petals.mesh,s.drops.mesh,r.mesh,o.mesh],path:l.path,surge:t.surgeOrigin,dispose(){u.dispose(),s.dispose(),r.dispose(),o.dispose()}}}function Vm(){let t=new Uint8Array(4194304),n=_t(812553),{cos:s,sin:r,PI:o}=Math;for(let h=0;h<t.length;h+=4)t[h+1]=37+n()*52,t[h+2]=n()*116,t[h+3]=146;for(let h=0;h<1860;h++){let c=n()*1024,u=n()*1024,f=.71*r(2*o*(c+u*2)/1024)+.56*s(2*o*(u*5-c*3)/1024),a=n()**2,p=.44+.48*n();for(let x=0;x<21;x++){let _=2.39996*x+n(),d=(n()-.5)*1.53,m=11+n()*24,v=s(_),b=r(_),y=n()*13,M=c+v*y,S=u+b*y,g=.84+1.52*n(),w=.48+.52*n(),A=188*a+66*n(),E=.86+.24*n(),I=s(f),C=r(f);for(let T=0;T<=1;T+=.74/m){let R=T*T*.82,P=120*w*(1.91*T-.73*T*T)+26,D=M+m*(v*T*.76+(p*I-d*b)*R),z=S+m*(b*T*.76+(p*C+d*v)*R),U=g*(.67+.51*r(T*3.8))*(1-T**8),L=Math.ceil(U);for(let O=(z|0)-L;O<=(z|0)+L;O++)for(let G=(D|0)-L;G<=(D|0)+L;G++){let $=G-D,J=O-z;if($*$+J*J>U*U)continue;let H=4*((G&1023)+(O&1023)*1024);if(t[H]>P)continue;let te=$*b-J*v>0?.9:1.07;t[H]=P,t[H+1]=Math.min(255,(69+115*T+24*w)*E*te),t[H+2]=A,t[H+3]=158+70*T}}}}for(let h=0;h<1024;h++)for(let c=0;c<1024;c++){let u=4*(c+h*1024),f=t[u],a=t[((c-3&1023)+(h-3&1023)*1024)*4];t[u+3]=Math.max(40,t[u+3]-Math.max(0,a-f)*1.23)}let l=new It(t,1024,1024,Zt);return l.generateMipmaps=!0,l.wrapS=l.wrapT=Ot,l.minFilter=Yt,l.magFilter=pt,l.anisotropy=8,l.needsUpdate=!0,l}var Gm=`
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
`;function Hm(){let t=new Uint8Array(1048576),n=_t(82365),s=Math.PI*2,{sqrt:r,cos:o,sin:l}=Math;for(let u=0;u<512*512;u++)t[4*u+3]=74+109*n();function h(u,f,a,p,x,_,d){let m=l(p),v=o(p),b=x>0,y=b?.72+n()*.26:.18+n()*.234,M=b?.827:.7,S=Math.ceil(a+.5);for(let g=(f|0)-S;g<=(f|0)+S;g++)for(let w=(u|0)-S;w<=(u|0)+S;w++){let A=(w-u)/a,E=(g-f)/a,I=A*v+E*m,C=(E*v-A*m)/y,T=I*I+C*C;if(T>1)continue;let R=4*((w&511)+(g&511)*512);if(b){if(T>.462&&T>M+.17*o(x*Math.atan2(I,C)))continue;t[R]=255,t[R+1]=Math.min(255,_*(.887+.113*T+.049*I)),t[R+2]=T<.042?147:d}else t[R+3]=_*(1-.31*T+.092*I)}}for(let u=0;u<18823;u++)h(n()*512,n()*512,2.7+5*n(),s*n(),0,105+144*n(),0);for(let u=0;u<617;u++){let f=n()*512,a=n()*512,p=2.5+15*n(),x=4+Math.floor(21*n()),_=n()<.088;for(let d=0;d<x;d++){let m=p*r(n()),v=s*n();h(f+m*o(v),a+m*l(v),1.39+1.83*n(),v,6+(n()*5|0),186+68*n(),_||n()<.043?255:0)}}let c=new It(t,512,512,Zt);return c.generateMipmaps=!0,c.wrapS=c.wrapT=Ot,c.magFilter=pt,c.minFilter=Yt,c.anisotropy=4,c.needsUpdate=!0,c}function U3(i=256){let e=new Float32Array(i*i*4),t=new Uint8Array(e.length),n=2*Math.PI,s=61,r=11735468,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s;h++){let c=1.25+.69*(o()+o()-1),u=3+Math.floor(27*o()**1.62),f=Math.round(Math.cos(c)*u),a=Math.round(Math.sin(c)*u),p=o()*n,x=(.6+o()*.62)/Math.hypot(f,a),_=Math.cos(n*f/i),d=Math.sin(n*f/i),m=f*x,v=a*x;for(let b=0;b<i;b++){let y=Math.cos(n*b*a/i+p),M=Math.sin(n*b*a/i+p);for(let S=4*b*i,g=S+i*4;S<g;S+=4){e[S]+=m*y,e[S+1]+=v*y,e[S+2]+=m*M,e[S+3]+=v*M;let w=y*_-M*d;M=y*d+M*_,y=w}}}for(let h=0;h<t.length;h++)t[h]=Math.max(0,Math.min(255,Math.round(e[h]*7.02+127.5)));let l=new It(t,i,i,Zt);return l.wrapS=l.wrapT=Ot,l.generateMipmaps=!0,l.magFilter=pt,l.minFilter=Yt,l.anisotropy=4,l.needsUpdate=!0,l}var To=16;function Wm(){let i=Array.from({length:To},()=>new Je(0,0,0,-4)),e=1/12,t={value:0};return{line:{value:i},live:t,update(n,s,r,o=0,l=!1){let h=i[0],c=r?Math.hypot(r.x,r.z):0,u=(1-q(1.61,7.15+o*4.17,s.y))*q(.34,27,c)*(1+.73*o),f=n-h.w,a=s.x-h.x,p=s.z-h.y;if(l||f<0||f>.195||a*a+p*p>(3.52+f*372)**2)for(let d of i)d.set(s.x,s.z,0,n);else{let d=i[1].w;for(;n>=d+e;){d+=e;let m=Math.min(1,Math.max(0,(d-h.w)/Math.max(1e-6,f)));for(let v=To-1;v>1;v--)i[v].copy(i[v-1]);i[1].set(h.x+a*m,h.y+p*m,h.z+(u-h.z)*m,d)}}h.set(s.x,s.z,u,n);let _=0;for(let d of i)_=Math.max(_,d.z);t.value=_}}}function k3(){let i=[0];for(let o=1;o<=112;o++)i.push(o/8);for(let o=1;o<=58;o++)i.push(14+o/8+.0034*o*o);i.push(37,42,51,65,82,121,210,490,1050,2400,5600,11400,18e3);let e=[...i.slice(1).reverse().map(o=>-o),...i],t=e.length,n=new Float32Array(t*t*3),s=new Uint32Array((t-1)*(t-1)*6);for(let o=0,l=0;o<t;o++)for(let h=0;h<t;h++){let c=h+o*t;n[3*c]=e[h],n[3*c+2]=e[o],!(h===t-1||o===t-1)&&(s[l++]=c,s[l++]=c+t,s[l++]=c+1,s[l++]=c+1,s[l++]=c+t,s[l++]=c+t+1)}let r=new bt;return r.setIndex(new Vt(s,1)),r.setAttribute("position",new Vt(n,3)),r}function Xm(i,e,t){let n=e.geometry,s,r=Wm(),o=Wm();t.wakeLine=r.line,t.waterEnergy=r.live,t.escortLine=o.line,t.escortEnergy=o.live,t.movingSurface={value:0};let l=new vn,h=new V;l.userData.reflection=!0;let c=new at,u=new Ft(1,1,{depthTexture:new On(1,1)});u.texture.name="Lake \xB7 planar reflection",Object.assign(t,{ripples:{value:U3()},surfaceImage:{value:u.texture},surfaceMatrix:{value:c},reflectionAmount:{value:0}}),i.userData.lake=(_,d,m,v,b)=>{let y=(r.live.value>.014||o.live.value>.014)&&b>0&&d.position.y<103,M=b>0&&!s;M&&(s=k3()),e.geometry=y||M?s:n,t.movingSurface.value=+y,d.getWorldDirection(h);let S=d.matrixWorld.elements,w=h.y-(Math.abs(S[1])*d.aspect+Math.abs(S[5]))*Math.tan(d.fov*Math.PI/360)/d.zoom>.003?0:1-q(b===0?280:534,b===0?810:1306,d.position.y);if(t.reflectionAmount.value=w,!w)return;u.texture.type!==m.texture.type&&(u.dispose(),u.texture.type=m.texture.type);let A=Math.min([.39,.576,.735][b],Math.sqrt([218e3,99e4,227e4][b]/(m.width*m.height)));u.setSize(Math.ceil(m.width*A),Math.ceil(m.height*A)),l.position.copy(d.position),l.position.y*=-1,h.y*=-1,l.up.set(0,1,0).applyQuaternion(d.quaternion),l.up.y*=-1,l.lookAt(h.add(l.position)),l.aspect=d.aspect,l.fov=d.fov,l.near=d.near,l.far=d.far,l.zoom=.893,l.updateProjectionMatrix(),l.updateMatrixWorld(),c.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),e.visible=!1,_.autoClear=!0,_.setRenderTarget(u),_.render(i,l),v.composite(_,l,u,!0),e.visible=!0};let f=!1,a=-1,p=-1,x=new V;return(_,d,m,v,b)=>{let y=b?.escort,M=a!==b?.transit;r.update(_,d,m,v,M),y?.active?(o.update(_,y.p,y.v,v,!f||p!==y.transit||M),x.copy(y.p),p=y.transit):o.live.value>0&&o.update(_,x,null,0,M),a=b?.transit,f=!!y?.active}}var qm=`
${Ks}
uniform vec4 wakeLine[${To}],escortLine[${To}];
uniform float waterEnergy,escortEnergy;
vec4 imprint(vec2 p,vec4 path[${To}]){
  float nearest=1.e6;
  vec4 result=vec4(0.);
  for(int i=1;i<${To};i++){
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
`,Ym=qm+`
invariant gl_Position;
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
}`,Zm=qm+Mo+`
${Dn}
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
`;var O3=["oak","fir","peach","pine","poplar"],hi=3,Yn=O3.length*hi,Qs=6,Eo=3,of=1.4,{sin:Fn,cos:wn,PI:Ao,sqrt:X4,pow:$m,max:B3,min:rf}=Math,an=(...i)=>new V(...i),V3=an(0,1,0),ei=(i,e,t,n)=>i.clone().add(an(wn(e)*t,n,Fn(e)*t));function G3(i){let e=Math.floor(i/hi),t=i%hi,n=_t(8353+i*149),s=e===1,r=e===2,o=e===3,l=e===4,h=[],c=[],u=(n()-.5)*(s?.052:o?.37:l?.131:.21),f=n()*2*Ao,a=(y,M,S,g,w)=>h.push({a:y,b:M,s:S,e:g,order:w}),p=(y,M,S,g,w,A)=>c.push({o:y,w:M,h:S,az:g,tilt:w,density:A,f:n()}),x=s?.012:o?.021:l?.014:.021;for(let y=0;y<7;y++){let M=y*.898+n()*.4,S=ei(an(),M,x*(1.74+n()),.011);a(an(0,.072,0),S,x*.64,x*.31,1),a(S,ei(S,M+.13,x*(2.32+n()),-.025),x*.31,.001,2)}if(s){let y=an(0,-.16,0),M=10+t,S=.152+.047*t;for(let g=0;g<=M;g++){let w=g/M,A=S+w*(.961-S)+.009*Fn(g*3.72),E=f+g*2.14,I=ei(an(),f,A*A*u,A),C=x*(1-.94*w);a(y,I,C*(g?1.1:1.6),C,0),y=I;let T=5+g%3;for(let R=0;R<T;R++){let P=E+(R+.32*n())*Ao*2/T,D=(.015+(.197+.034*t)*$m(1-w,.747))*(.61+.514*n())*(.93+.199*wn(2.27*g+t)),z=(.172+.353*n())*D,U=ei(I,P,D*.54,-z*.78),L=ei(U,P+.13*n(),D*.594,-z*.09+.022);if(a(I,U,C*.41,.0018,1),a(U,L,.002,4e-4,2),p(U,.067+D*.838,.044+D*.173,P,-.33,.84),p(L,.042+D*.566,.028+D*.147,P,.267,1.11),g<M*.81)for(let O of[-1,1]){let G=P+O*(.63+.32*n()),$=ei(U,G,D*.326,-z*.44);p($,D*.67,.029+D*.29,G,-.57,1.01)}}}return p(an(y.x,.977,y.z),.125,.067,0,1.42,1.16),{wood:h,crown:c}}let _=l?16:o?10:12,d=l?.154:o?.247+t*.064:r?.148:.147+t*.064,m=an(0,-.16,0),v=ei(an(),f,-u*.128,d*.57);a(m,v,1.64*x,x,0),m=v;let b=2*Ao*n();for(let y=0;y<=_;y++){let M=y/_,S=d+((o||l?.938:.873)-d)*M,g=b+.89*M,w=Fn(2.5*M+1.3)*(o?.089:.024)+M*u,A=ei(an(),g,w,S);A.x+=(n()-.5)*(o?.085:l?.012:.029),A.z+=(n()-.5)*(o?.071:.028);let E=x*(1-.91*M);a(m,A,E*(y===0?1.08:1.16),E,0),m=A;let I=l?3:o?1+(n()>.48):y%3===0?2:1;for(let C=0;C<I;C++){let T=2.39996*y+C*2.93+n()*.61,R=.99-S,P=o?.329:r?.362:l?.104:.332,D=$m(Fn((.19+.805*M)*Ao),.59);P*=H3(t)*(.646+.517*n())*(.198+.802*D),!l&&!o&&(P*=1.096+.192*wn(6.2*M+.6*t)),o&&(P*=.964+.18*Fn(3*T));let z=(.143+.311*n())*R+.028;l&&(z=rf(.247,R*.8)),o&&(z=-.033+n()*.113),r&&(z*=.75);let U=ei(A,T,P*.334,z*.49),L=ei(U,T+(n()-.5)*.73,P*.347,z*.23+(n()-.51)*.066),O=ei(L,T+(n()-.5)*.49,P*.31,z*.27),G=rf(E*.79,x*.59);a(A,U,G,G*.74,1),a(U,L,G*.74,G*.418,1),a(L,O,G*.418,G*.153,2);let $=l?3:o?6:5+y%3;for(let J=0;J<$;J++){let H=J%2?1:-1,te=T+H*(.53+.926*n()),re=J===0?O:J<3?L:U,ue=P*(.127+.28*n()),se=ei(re,te,ue,o?-.006+.056*n():B3(.014,(.981-re.y)*(.071+.245*n())));l&&(se.y=rf(se.y,1.01)),a(re,se,G*.38,G*.097,2);let ye=(.081+n()*.094)*(o?1.07:l?.811:r?1.16:1.23)*(.77+D*.23),ne=o?.757:l?1.28:r?.93:1.01;p(se,ye,ye*ne,te,l?.98:o?.102:r?-.068:.37,.98);for(let j=0;j<2;j++){let ge=j?1:-1,pe=te+ge*(.81+.56*n()),xe=ei(se,pe,ye*(.203+.31*n()),ye*(o?.123:r?-.268:-.054+.338*n()));a(se,xe,G*.131,19e-5,3),p(xe,ye*.705,ye*ne*.678,pe,o?.08:r?-.51:.22,1.07)}}(r||!l&&!o)&&p(ei(U,T+.67,.078,.071),.197,.181,T,.428,.75)}}return{wood:h,crown:c}}function H3(i){return[.96,1.097,.871][i]}function W3(i){let t=new Float32Array(4913),n=(r,o,l)=>r+17*(o+l*17),s=(r,o,l)=>n(Math.round(8+r*10),Math.round(1+o*11),Math.round(8+l*10));for(let{o:r,w:o,h:l}of i)t[s(r.x,r.y,r.z)]+=o*l*2.7;for(let r=15;r>=0;r--)for(let o=1;o<16;o++)for(let l=1;l<16;l++){let h=n(l,r+1,o);t[h-17]+=.32*t[h]+.141*(t[h-289]+t[h+289]+t[h+1]+t[h-1])}return r=>.54+.46*Math.exp(-1.37*(t[s(r.x,r.y,r.z)+17]||0))}function jm(i,e=!1){let{wood:t,crown:n}=G3(i),s=_t(88191+i*501),r=W3(n),o=Math.floor(i/hi),l=o===3,h=o===1,c=[],u=[],f=[],a=[],p=[];function x(m,v,b,y,M,S,g,w){c.push(m.x,m.y,m.z),u.push(v.x,v.y,v.z),f.push(M,S,g,w),a.push(b,y)}for(let{a:m,b:v,s:b,e:y,order:M}of t){if(e&&(M>1||b<.0019))continue;let S=v.clone().sub(m).normalize(),g=S.clone().cross(an(.43,.1,.83)).normalize(),w=g.clone().cross(S).normalize(),A=e?M?3:5:M===0?10:M===1?6:4,E=r(m);for(let I=0;I<=A;I++){let C=c.length/3,T=I/A,R=T*2*Ao,P=g.clone().multiplyScalar(wn(R)).addScaledVector(w,Fn(R)),D=.98+.07*Fn(R*3)+.036*wn(R*5+m.y*2);x(m.clone().addScaledVector(P,D*b),P,T,m.y,-1,E,0,0),x(v.clone().addScaledVector(P,D*y),P,T,v.y,-1,E,0,0),I<A&&p.push(C,C+1,C+2,C+2,C+1,C+3)}}let _=0;for(let{o:m,w:v,h:b,az:y,tilt:M,density:S,f:g}of n){let w=_++%3;if(e&&w===2)continue;let A=r(m),I=(h?2:l?4:o===2?6:0)+(g<.5?0:1),C=an(m.x*1.49,(m.y-(l?.62:.71))*1.13+.095,m.z*1.49).normalize(),T=e?2:w===0?4:3,R=.84+.31*g,P=s()*6.283;for(let D=0;D<T;D++){let z=y+(D===0?0:D===1?1.5:D===2?3.32:4.78)+(s()-.5)*.46,U=D===1?(h?.862:l?.54:1.35)+.23*s():D===2?-.44:M+(s()-.5)*.25,L=(e?1.23:1.03)*(.934+.201*s()),O=an(wn(z)*wn(U),Fn(U),Fn(z)*wn(U)),G=an(-Fn(z),0,wn(z)).applyAxisAngle(O,.78*(s()-.5)),$=O.clone().cross(G).normalize();$.y<0&&$.negate();let J=c.length/3;for(let[H,te]of[[0,0],[1,0],[1,1],[0,1]]){let re=(te-.49)*L,ue=(H-.5)*L,se=m.clone().addScaledVector(O,re*(h?v:b)).addScaledVector(G,ue*(h?b*1.32:v)),ye=C.clone().multiplyScalar(.59).addScaledVector($,.54).addScaledVector(G,.79*ue).addScaledVector(O,.89*re).addScaledVector(V3,.12).normalize();x(se,ye,H,te,I,A*R*S,g,P)}p.push(J,J+1,J+2,J+2,J+3,J)}}if(!e){let m=_t(867193+i*589),v=o===2;for(let b=0;b<n.length;b++){let{o:y,w:M,h:S,az:g,tilt:w,f:A}=n[b];if(b%3===2||y.y<.12)continue;let E=r(y),I=g+m()*.92-.46,C=an(wn(I)*wn(w),Fn(w),Fn(I)*wn(w)),T=an(-Fn(I),0,wn(I)),R=c.length/3;for(let U=0;U<4;U++){let L=y.clone().addScaledVector(C,(U>>1)*M*.53).addScaledVector(T,(U%2-.5)*.00119);x(L,an(0,1,0),U%2,U>>1,-1,E,0,0)}p.push(R,R+1,R+2,R+1,R+2,R+3);let P=h||l,D=P?7:5,z=m()*2*Ao;for(let U=0;U<D;U++){let L=I+(U/(D-1)-.5)*(P?1.27:3.2)+.39*m(),O=w*.45+(m()-.49)*(P?.61:1.32),G=(P?.026:.0156)*(.54+.78*m()),$=G*(P?.062:v?.335:.233)*(.76+.52*m()),J=an(wn(L)*wn(O),Fn(O),Fn(L)*wn(O)),H=an(-Fn(L),0,wn(L)).applyAxisAngle(J,(m()-.5)*1.7),te=J.clone().cross(H).normalize();te.y<0&&te.negate();let re=E*(.726+m()*.55),ue=c.length/3,se=y.clone().addScaledVector(C,(.23+.3*m())*M),ye=(ne,j,ge,pe)=>{let xe=se.clone().addScaledVector(J,ne*G).addScaledVector(H,$*j).addScaledVector(te,ge*G),Ae=te.clone().addScaledVector(H,j*.62).addScaledVector(J,(ne-.53)*.82).normalize();x(xe,Ae,j*.49+.5,ne,-2,re*pe,A,z)};ye(0,0,0,.58),ye(.43,-1,.047,.95),ye(.54,0,.089,1.13),ye(.49,1,.046,.87),ye(1,0,-.041,1.07),p.push(ue,ue+1,ue+2,ue,ue+2,ue+3,ue+1,ue+4,ue+2,ue+2,ue+4,ue+3)}}}let d=new bt;for(let[m,v,b]of[["position",c,3],["normal",u,3],["uv",a,2],["detail",f,4]])d.setAttribute(m,new st(v,b));return d.setIndex(p),d}var af=new WeakMap;function Ga(i){if(af.has(i))return af.get(i);let e=i.heights,t=new Uint8Array(2304*2304),n=new It(t,2304,2304,nn);n.wrapS=n.wrapT=gs,n.minFilter=n.magFilter=pt,n.needsUpdate=!0;let s=new Set,r=!1;function o(c,u,f){let a=c+":"+u;if(!s.has(a)){s.add(a);for(let p=0;p<f.length;p+=8){let x=f[p+6]>=Yn,_=f[p+6]/hi|0,d=f[p+3]*.25,m=f[p]*.25+2304*.5,v=f[p+2]*.25+2304*.5,b=f[p+1],y=1/d,M=_===1,S=_===4,g=x?.5:M?.263:S?.235:_===3?.339:.434,w=x?.164:M?.495:S?.649:_===3?.72:.76,A=x?.485:M?.592:S?.544:_===3?.491:.612,E=.092*y+.031,I=1/(g+E),C=1/(A+E),T=(x?116:161+91*f[p+5])*Math.min(1,d*.72),R=Math.ceil(d*.49),P=Math.ceil(d*(x?.74:1.28)),D=Math.max(0,Math.floor(m)-R),z=Math.min(2303,Math.ceil(m)+P),U=Math.max(0,Math.floor(v)-R),L=Math.min(2303,Math.ceil(v)+P);for(let O=U;O<=L;O++){let G=(O-v)*y,$=2304*O;for(let J=D;J<=z;J++){let H=(J-m)*y,te=.707107*(H-G)*I;if(Math.abs(te)>1.17)continue;let re=(e[$+J]-b)*.25*y,ue=(.707107*(H+G)+1.11423*re-w)*C,se=1-(M?.31:S?.11:.044)*Math.min(.94,Math.max(-1,ue)),ye=1-ue*ue-te*te/(se*se),ne=1-(H*H+G*G)*6.4,j=Math.max(ye,ne*.537);if(j<=0)continue;let ge=T*j*(2-j);t[$+J]<ge&&(t[$+J]=ge)}}}f.length&&(r=!0)}}function l(){r&&(n.needsUpdate=!0,r=!1)}let h={texture:n,paint:o,upload:l,rider:new V(0,-100,0)};return af.set(i,h),h}var ch=`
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
${xi}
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
`,X3=ch+`
${ah}
invariant gl_Position;
uniform float baseScale;
void main(){
  float grid=position.y*.25*(position.y<1.5?baseScale:1.);
  vec2 c=cameraPosition.xz,cell=position.xz*grid;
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
`,Jm=ch+Dn+qc+pm+em+Gm+Mo+`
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
`,q3=ch+Zm;function Y3(){let i=[.25,128,64,32,16,8,4,2,1,.5],e=128,t=[],n=new Int16Array(i.length*(2*e+1)**2*3),s=new Uint32Array((4+3*(i.length-1))*e*e*6),r=0,o=0;for(let h of i){for(let c=-e;c<=e;c++)for(let u=-e;u<=e;u++){let f=r/3;if(n[r++]=u,n[r++]=h*4,n[r++]=c,c===e||u===e||h!==.25&&u>=-e/2&&u<e/2&&c>=-e/2&&c<e/2)continue;let a=f+2*e+1;s[o++]=f,s[o++]=a,s[o++]=f+1,s[o++]=f+1,s[o++]=a,s[o++]=a+1}h<=8&&h>.25&&t.unshift(o)}let l=new bt;return l.userData.indices=t,l.setAttribute("position",new Vt(n,3)),l.setIndex(new Vt(s,1)),l}function lf(){return{petalMap:Hm(),turfLayer:Vm()}}function Km(i,e,t=lf()){let n=(a,p=!1)=>{let x=new Jt(e.assets[a+".webp"]);return x.flipY=!1,x.wrapS=x.wrapT=p?gs:Ot,x.anisotropy=8,x.needsUpdate=!0,x},s=new It(e.heights,2304,2304,nn,In);s.magFilter=s.minFilter=pt,s.wrapS=s.wrapT=gs,s.needsUpdate=!0,i.userData.relief=s;let r={baseScale:1,uTreeRange:1,...t,relief:s,treeCover:Ga(e).texture,weather:n("sun",!0),biome:n("biomes",!0),basin:n("basin",!0),cliff:n("rock_face_04diff"),stone:n("rock_face_04nor_gl"),farmland:n("aerial_grass_rockdiff"),pebble:n("aerial_grass_rocknor_gl"),meadow:n("leafy_grassdiff"),grass:n("leafy_grassnor_gl"),rider:Ga(e).rider,tm:0,power:0},o=Object.fromEntries(Object.entries(r).map(([a,p])=>[a,{value:p}]));Object.assign(o,vo(i).uniforms,Qp(i),i.userData.weather);let l=i.userData.wind=Bm(i,e,o),h=new tt(Y3(),new nt({uniforms:o,vertexShader:X3,fragmentShader:Jm}));h.frustumCulled=!1,h.name="\u5C71\u5DDD",wr(i,h,-3);let c=Am(i,o);i.userData.clipmap=(a,p)=>{c(a);let x=a.position,_=Math.min(Math.abs(x.y),Math.abs(x.y-e.ground(x.x,x.z))),d=Math.max(p===0?2:0,_>143?4:_>72?3:_>36?2:_>16?1:0);o.uTreeRange.value=[2440,3920,4820][p],o.baseScale.value=1<<d,h.geometry.setDrawRange(0,h.geometry.userData.indices[d])};let u=new tt(new Et(35e3,35e3,20,20).rotateX(-Math.PI/2),new nt({uniforms:o,vertexShader:ch+Ym,fragmentShader:q3}));u.frustumCulled=!1,u.name="\u6E56\u9762",wr(i,u,-4,null),i.add(h,u);let f=Xm(i,u,o);return Im(i,o),Dm(i,e,o,Jm),(a,p,x,_,d)=>{l.update(a,p,_,x,d),f(a,p,_,x,d),o.tm.value=a,o.rider.value.copy(p),o.power.value=x}}var Di=64,cf=2048,Qm=cf/(2*Di);function e0(i,e){let t=Math.ceil((Math.ceil(i/Di)+e)/Qm),n=t*Qm,s=new Float32Array(cf*t*4),r=new It(s,cf,t,Zt,In),o=Array.from({length:n},(u,f)=>n-1-f),l=new Uint8Array(n);r.onUpdate=()=>l.fill(0);let h=[];function c(u){for(let a of u)a.live=!0;for(let a of h){if(a.live)continue;let p=a.points;for(let x=p.length-2;x>=0;x-=2)o.push(p[x]);a.points=null}h.length=0;let f=!1;for(let a of u){if(a.live=!1,h.push(a),a.points)continue;let{plants:p}=a,x=a.points=new Float32Array(2*Math.ceil(p.length/(8*Di)));for(let _=0,d=0;_<x.length;_+=2,d+=8*Di){let m=o.pop(),v=m*8*Di,b=p.subarray(d,d+8*Di);x[_]=m,x[_+1]=b.length/8,s.set(b,v),l[m]||(r.addUpdateRange(v,8*Di),l[m]=1)}f=!0}f&&(r.needsUpdate=!0)}return{texture:r,pages:n,publish:c,dispose(){h.length=0,r.dispose()}}}var Z3=`
${xi}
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
  ${ah}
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
  float d=length(delta),species=floor(id/${hi}.);
  float h=root.w;
  float reach=mix(uNear*clamp(.42+h*.084,.87,2.04),uSolid*.95,bush);
  float quality=mix(uSolid*clamp(.68+h*.024,.86,1.22),0.,bush);
  float fadeOut=1.-smoothstep(.84*reach,reach,d);
  float high=1.-smoothstep(.73*quality,max(.01,quality),d);
  tree=vec4(species,variant.y,variant.w,0.);
  #ifdef CARD
    float limit=length(vec3(delta.x,delta.y*.44,delta.z));
    float farEnd=mix(uFar,min(1150.,uFar*.5),bush);
    float ink=1.-smoothstep(farEnd*.78,farEnd,limit);
    tree.w=(1.-fadeOut)*ink;
  #elif defined(COARSE)
    tree.w=(1.-high)*fadeOut;
  #else
    tree.w=high;
  #endif
  // Reject fully faded LODs before sampling the heightfield or bending
  // branches. Distant understory in a visible tile often ends up here.
  if(tree.w<.003){gl_Position=vec4(2.,2.,2.,1.);return;}
  float breeze=sin(root.x*.096+root.z*.145-uTime*1.72)*.63+.31*cos(root.z*.29+uTime*2.31);
  float phase=variant.x*6.283185;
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
    pos=center+(side*position.x*mix(1.,1.32,bush)+upper*position.y*mix(1.,.638+.63*abs(dir.y),bush))*h*${of.toFixed(3)};
    float heading=mod((atan(dir.x,dir.z)+phase)*(${Qs}./6.2831853),${Qs}.);
    float pitch=asin(clamp(dir.y,0.,1.))*(${Eo-1}./1.57079633);
    atlas=vec4(heading,pitch,id,dir.y);
    pos.x+=h*breeze*.004*uv.y*uv.y;
    N=dir;
    part=vec4(0.);
  #else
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
  tree.y*=sqrt(sunVisibility(root.xyz));
  atmos=airPath(-delta/max(.001,d),d,pos.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`,$3=`
${Dn}
${Ri}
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
    float theta=pitch*(1.57079633/${Eo-1}.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/${Qs}.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/${of.toFixed(3)})*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,${Qs}.)+pitch*${Qs}.;
    vec2 at=vec2(atlas.z,${Qs*Eo-1}.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(${Yn}.,${Qs*Eo}.),-.77);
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
    float slope=min(${Eo-1}.,atlas.y);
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
`,Wt=384,hf=i=>((i+12)%48+48)%48,t0=i=>11.5-Math.abs(hf(i)-23.5);function j3(i,e,t,n){let s=t0(e),r=t0(t),o=_t(Math.imul(s,2654435769)^Math.imul(r,1884655161)),l=_t(Math.imul(s,50467)^Math.imul(r,870561)),h=[],c={x:0,z:0},u=1e9,f=-1e9;for(let x=0;x<3136;x++){let _=(s+(x%56+o())/56)*Wt,d=(r+((x/56|0)+o())/56)*Wt,m=i.height(_,d);if(m<.37||m>955)continue;let v=i.forest(_,d),b=i.flower(_,d),y=o();if(m>=17&&y>1.141*v&&y>(b>.38?.073:0))continue;let M=b>.38&&Math.sin(_*.022+d*.008)*.53+Math.sin(d*.031)*.47>.39,S=.5+.29*Math.cos(.028*_+1.4*Math.sin(.039*d))+.21*Math.sin(.061*d+.017*_),g=1-q(3,17,m),w=q(.04,.97,S),A=.5+.29*Math.sin(.23*_+.09*d)+.21*Math.cos(.186*d-.157*_),E=v*(.65+.36*w+.13*A),I=g*(.15+.33*S)*q(.29,.77,A)*q(.54,2.18,m);if(y>Math.max(E,M?.073:0,I))continue;let C=i.slope(_,d,c);if(C>1.26+.29*o()||o()<q(.48,1.42,C)*.68)continue;let T=q(.16,.68,C),R=q(69,344,m),P=q(272,665,m),D=.5+.28*Math.sin(.018*_+.004*d)+.22*Math.sin(.019*d+.013*_),z=0;M||b>.28&&o()<.49?z=2:o()<g*(.31+.56*D)?z=4:o()<.045+R*(.19+.52*D)+.31*P?z=1:o()<.054+T*(.49+.43*w)+.32*R?z=3:o()<.115*D&&(z=4);let U=z*hi+Math.floor(o()*hi),L=o()<.178?.42+.27*o():.755+.586*o(),O=[13.9,17.8,9.6,12.3,14.6][z]*L*(.823+.334*A)*(.85+.253*v)*(1-.395*T)*(1-.32*g)*(1-.263*P),G=c.x,$=c.z,J=Ie((.86+.087*(G+$))/Math.sqrt(1+C*C),.235,1),H=i.shade(_,d)*(.48+.52*J),te=Ie(.343*o()+.272*w+.194*D+.186*A+.017+(z===2?.32*(o()-.37):0));if(wo(_,d,1.18))continue;let re=o();za(_,d,.25*O)||h.push(_,m-.116-C*.48,d,O,re,H,U,te),u=Math.min(u,m-O*.21),f=Math.max(f,m+O*1.23);let ue=Math.floor((.96+1.33*T+.76*w+.34*g)*l()*1.42);for(let se=0;se<ue;se++){let ye=l()*Math.PI*2,ne=O*(.17+l()*.29),j=_+Math.sin(ye)*ne,ge=d+Math.cos(ye)*ne,pe=i.height(j,ge);if(pe<.15||i.slope(j,ge)>1.29)continue;let xe=Math.min(6.6,O*(.144+.287*l()));za(j,ge,.9)||h.push(j,pe-.21*xe-.12,ge,xe,l(),H*(.56+.37*l()),Yn+Math.floor(l()*3),.18+.42*l())}}let a=_t(Math.imul(s,265298999)^Math.imul(r,112587234)^12733);for(let x=0;x<729;x++){let _=(s+(x%27+a())/27)*Wt,d=(r+((x/27|0)+a())/27)*Wt,m=i.height(_,d);if(m<49||m>849)continue;let v=i.forest(_,d),b=i.slope(_,d),y=q(.29,.86,b)*(1-q(1.17,1.83,b)),M=.53+.28*Math.sin(_*.032+d*.067)+.19*Math.sin(_*.153-d*.049),S=q(49,131,m)*(1-q(544,849,m))*(1-.84*v);if(a()>M*S*y*.817||wo(_,d,2))continue;let g=i.height(_-4,d)-i.height(_+4,d),w=i.height(_,d-4)-i.height(_,d+4),A=Math.atan2(w,g),E=a()<.7?1:2;for(let I=0;I<E;I++){let C=3.1+6.4*a(),T=_-Math.sin(A)*C*I,R=d+Math.cos(A)*C*I,P=i.height(T,R),D=(6.4+5.7*a())*(1-.23*I)*(.81+M*.23),z=a()<.13+q(301,650,P)*.27?1:3;if(I>0&&(i.slope(T,R)>1.46||wo(T,R,1)))continue;let U=z*hi+Math.floor(a()*hi),L=i.shade(T,R)*(.83+.156*a());h.push(T,P-.214-.38*b,R,D,a(),L,U,.14+.43*a()),u=Math.min(u,P-D*.22),f=Math.max(f,P+D*1.23)}}let p=new Float32Array(h);if(n.paint(s,r,p),s!==e||r!==t){let x=hf(e)<24?1:-1,_=hf(t)<24?1:-1;for(let d=0;d<p.length;d+=8)p[d]=(e+.5)*Wt+x*(p[d]-(s+.5)*Wt),p[d+2]=(t+.5)*Wt+_*(p[d+2]-(r+.5)*Wt)}return{data:p,lo:u,hi:f}}function n0(i,e,t,n,s){let r=new qt;for(let[u,f]of Object.entries(t.attributes))r.setAttribute(u,f);r.setIndex(t.index);let o=new yn(s||new Float32Array(n*8),8);s||o.setUsage(ho),r.setAttribute("root",new Xt(o,4,0)),r.setAttribute("variant",new Xt(o,4,4)),r.instanceCount=s?n:0;let l=js(new tt(r,e)),h=[],c=s?null:es(i,l,o);return l.matrixAutoUpdate=!1,l.frustumCulled=!1,l.name=s?"\u6797\u51A0":"\u4E54\u6728",i.add(l),{mesh:l,n:0,push(u,f){if(this.n>=n)return;let a=this.n++,p=h[a]??={points:new Float32Array(8),box:new Kt},x=u[f],_=u[f+1],d=u[f+2],m=u[f+3],v=m*.862+.47;p.box.min.set(x-v,_-m*.17,d-v),p.box.max.set(x+v,_+m*1.27,d+v);for(let b=0;b<8;b++)p.points[b]=u[f+b]},publish(){let u=c.reset();for(let f=0;f<this.n;f++)u.push(h[f])},dispose(){c?.dispose(),i.remove(l),r.dispose()}}}function i0(i,e,t){let n=w=>{let A=new Jt(e.assets[w+".webp"]);return A.premultiplyAlpha=!0,A.needsUpdate=!0,A.anisotropy=w==="sprigs"?8:4,A},s=n("canopy"),r=n("sprigs"),o={relief:{value:i.userData.relief},...vo(i).uniforms,...i.userData.weather,uTime:{value:0},uFar:{value:0},uNear:{value:0},uSolid:{value:0},rider:{value:t.rider}};function l(w,A){return new nt({defines:{[w]:1},uniforms:{...o,uAtlas:{value:A}},side:gt,vertexShader:Z3,fragmentShader:$3})}let h=[l("DETAIL",r),l("COARSE",r),l("CARD",s)],c=[new Map,new Map],u=[new Map,new Map];function f(w,A){let E=u[A];return w%=Yn,E.has(w)||E.set(w,jm(w,A===1)),E.get(w)}let a=new Map,p=[];e.trunks=(w,A,E)=>{for(let I=Math.floor((w-8)/Wt);I<=Math.floor((w+8)/Wt);I++)for(let C=Math.floor((A-8)/Wt);C<=Math.floor((A+8)/Wt);C++){let T=a.get(I+":"+C)?.data;if(T)for(let R=0;R<T.length;R+=8){if(T[R+6]>=Yn||Math.abs(T[R]-w)>8||Math.abs(T[R+2]-A)>8)continue;let P=Math.floor(T[R+6]/hi),D=T[R+3]*(P===1?.016:P===4?.018:.024)+.046;E(T[R],T[R+2],D,D,0,T[R+1],T[R+1]+T[R+3]*.66)}}};let x=new V(1e8,1e8,1e8),_=new je(1e8,1e8),d=-1,m=0,v=new V,b=new je,y=new Et(1,1);function M(w,A){let E=o.uFar.value;p.length=0,_.set(w,A),b.set(v.x,v.z);let I=Math.ceil(E/Wt)+1,C=Math.floor(w/Wt),T=Math.floor(A/Wt);for(let R=C-I;R<=C+I;R++)for(let P=T-I;P<=T+I;P++){let D=(R+.5)*Wt,z=(P+.5)*Wt,U=Math.hypot(D-w,z-A),L=R+":"+P;if(U<E+Wt*.98&&!a.has(L)){let O=((D-w)*v.x+(z-A)*v.z)/Math.max(1,U),G=U+Math.max(0,U-658)*(1-q(-.42,.78,O))*1.86;p.push({i:R,j:P,d:U,priority:G,key:L,cx:D,cz:z})}}p.sort((R,P)=>P.priority-R.priority);for(let[R,P]of a)Math.hypot(P.cx-w,P.cz-A)>E+Wt*1.42&&(P.draw?.dispose(),a.delete(R))}function S(){let w=performance.now(),A=!1;for(;p.length;){let{i:E,j:I,d:C,key:T,cx:R,cz:P}=p.at(-1);if(C>652&&performance.now()-w>(d===0?1.5:2.34))break;C<=652&&(A=!0),p.pop();let{data:D,lo:z,hi:U}=j3(e,E,I,t),L={data:D,cx:R,cz:P};if(D.length){L.draw=n0(i,h[2],y,D.length/8,D);let O=L.draw.mesh;O.geometry.boundingSphere=new ri(new V(R,(z+U)/2,P),Math.hypot(Wt*.708+27,(U-z)*.5)),O.frustumCulled=!0}a.set(T,L),C<662&&(e.solidRevision=(e.solidRevision||0)+1)}(A||!p.length||++m>=5)&&(t.upload(),m=0)}function g(w){let{x:A,y:E,z:I}=w.position;for(let T of c)for(let R of T.values())R.n=0;let C=o.uNear.value*2.04+8;for(let{data:T,cx:R,cz:P}of a.values())if(!(Math.abs(R-A)>Wt*.5+C||Math.abs(P-I)>Wt*.5+C))for(let D=0;D<T.length;D+=8){let z=(T[D]-A)**2+(T[D+1]-E)**2+(T[D+2]-I)**2;if(z>C*C)continue;let U=T[D+3],L=T[D+6],O=L>=Yn,G=O?0:o.uSolid.value*Ie(.68+U*.024,.86,1.22),$=O?o.uSolid.value*.95:o.uNear.value*Ie(.42+U*.084,.87,2.04);for(let J=0;J<2;J++){if(J===0?O||z>(G+8)**2:z>($+8)**2||!O&&z<(G*.73-8)**2)continue;let H=c[J].get(L);H||(H=n0(i,h[J],f(L,J),J===0?412:1900),c[J].set(L,H)),H.push(T,D)}}for(let T of c)for(let R of T.values())R.publish();x.copy(w.position)}return{async prepare(w,A,E,I){this.update(w,A,E);let C=p.length,T=C+Yn*2,R=0;do{let P=performance.now();do if(R<Yn*2)f(R%Yn,Math.floor(R/Yn)),R++;else if(p.length)S();else break;while(performance.now()-P<13);I((C-p.length+R)/T),await new Promise(D=>requestAnimationFrame(D))}while(R<Yn*2||p.length);g(A)},update(w,A,E){let{x:I,z:C}=A.position;o.uTime.value=w,o.uFar.value=[2440,3920,4820][E],o.uNear.value=[77,149,191][E],o.uSolid.value=[23,47,63][E];let T=d!==E;d=E,A.getWorldDirection(v),(p.length&&Math.abs(b.x-v.x)+Math.abs(b.y-v.z)>.71||Math.hypot(I-_.x,C-_.y)>104||T)&&M(I,C),S(),(T||x.distanceToSquared(A.position)>36)&&g(A)},dispose(){for(let w of a.values())w.draw?.dispose();for(let w of c)for(let A of w.values())A.dispose();y.dispose(),s.dispose(),r.dispose();for(let w of h)w.dispose();for(let w of u){for(let A of w.values())A.dispose();w.clear()}a.clear(),p.length=0}}}var uf=[34,59,73];function J3(){let i=[],e=[],t=[],n=_t(25798053);for(let r=0;r<7;r++){let o=r*2.39996,l=.68*Math.sqrt((r+.11)/7),h=l*Math.cos(o),c=l*Math.sin(o),u=.17+.17*n();for(let f=0;f<6;f++){let g=function(w,A,E,I){i.push(y+p*w*_+x*d*A,E,M+x*w*_-p*d*A),e.push(I*v,.19+.62*r/7)},a=f*2.39996+n()+o,p=Math.cos(a),x=Math.sin(a),_=.146+.234*n(),d=.014+.023*n(),m=u*(.58+.77*n()),v=.71+.49*n(),b=.012+.087*n(),y=h+p*b,M=c+x*b,S=i.length/3;g(0,-.65,-.056,.261),g(0,.65,-.056,.245),g(.37,-1,m*.77,.747),g(.37,1,m*.765,.914),g(1,0,m*(.78+.39*n()),1.16),t.push(S,S+1,S+2,S+1,S+3,S+2,S+2,S+3,S+4)}}let s=new qt;return s.setAttribute("position",new st(i,3)),s.setAttribute("tint",new st(e,2)),s.setIndex(t),s}var K3=`
${Jn}
${Dn}
${Ks}
attribute vec4 root,field;
attribute vec2 tint;
${So}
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
`,Q3="varying vec3 pigment; void main(){gl_FragColor=vec4(pigment,1.);}",Ni=10;function e_(i,e,t,n){let s=_t(Math.imul(e,1746932769)^Math.imul(t,3257412099)),r=0,o=1/0,l=-1/0;for(let c=0;c<121;c++){let u=Ni*(e+(c%11+s())/11),f=Ni*(t+(Math.floor(c/11)+s())/11),a=i.height(u,f);if(a<.32||a>717)continue;let p=i.forest(u,f),x=i.slope(u,f);if(x>.75||s()<p*.67)continue;let _=Ie(.53+.203*Math.sin(u*.764+f*.15)+.137*Math.cos(f*1.181-u*.71)+.091*Math.cos(u*.227+f*.31)),d=(.62+.34*_+.372*s())*(1-q(.43,.88,x))*(.54+.46*q(.25,1.38,a));n[r++]=u,n[r++]=a,n[r++]=f,n[r++]=d,n[r++]=s(),n[r++]=i.shade(u,f)*(1-.37*p),n[r++]=_,n[r++]=s(),o=Math.min(o,a),l=Math.max(l,a)}let h=new Kt(new V(e*Ni-2,o-1,t*Ni-2),new V((e+1)*Ni+2,l+1.62,(t+1)*Ni+2));return{i:e,j:t,box:h,points:n.slice(0,r)}}function s0(i,e,t){let n={value:uf[1]},s=new nt({uniforms:{...t,pastureEnd:n},side:gt,vertexShader:K3,fragmentShader:Q3}),r=J3(),o=21,l=new Float32Array(968),h=new yn(new Float32Array(o**2*121*8),8);h.setUsage(Ei),r.setAttribute("root",new Xt(h,4,0)),r.setAttribute("field",new Xt(h,4,4)),r.instanceCount=0;let c=new tt(r,s);c.frustumCulled=!1,c.visible=!1,c.name="\u8349\u5761",i.add(c);let u=es(i,c,h),f=new V(1e8,1e8,1e8),a=new Map;function p(x,_){if(n.value===uf[_]&&f.distanceToSquared(x.position)<22)return;let d=n.value=uf[_],{x:m,y:v,z:b}=f.copy(x.position),y=Math.floor(m/Ni),M=Math.floor(b/Ni),S=d+16.8,g=Math.ceil(S/Ni),w=u.reset();if(v<838)for(let A=y-g;A<=y+g;A++)for(let E=M-g;E<=M+g;E++){let I=(A+.5)*Ni,C=(E+.5)*Ni;if((m-I)**2+(b-C)**2+(e.height(I,C)-v)**2>S*S)continue;let R=A+","+E,P=a.get(R);P||(P=e_(e,A,E,l),a.set(R,P)),P.points.length&&w.push(P)}for(let[A,E]of a)(v>=838||Math.abs(y-E.i)>g+1||Math.abs(M-E.j)>g+1)&&a.delete(A)}return{update:p,dispose(){a.clear(),u.dispose(),i.remove(c),r.dispose(),s.dispose()}}}var ff=[10,18,22],Co=Math.PI*2,{sin:en,cos:mn}=Math;function t_(i){let e=[],t=[],n=[],s=[],r=_t(5337+i*776),o=0,l=0,h=0,c=0,u=(_,d,m,v,b)=>(e.push(_,d,m),t.push(v,b),v===1||v===2?n.push(_-h,m-c):n.push(o,l),e.length/3-1);function f(_,d){for(let m=0;m<=_;m++){let v=d(m/_);m>0&&s.push(v-3,v-2,v-1,v-1,v-2,v)}}function a(_,d,m,v,b,y,M,S,g,w=3){return(i===0||i===4)&&(o=_,l=m),f(w,A=>{let E=en(b),I=mn(b),C=M*(A*.42+.58*A*A),T=y*(.52+.49*en(A*3.71))*(1-.98*A**4),R=d+A*v+S*en(A*Math.PI),P=g*(.38+.74*A);return u(_+I*C+E*T,R,m+E*C-I*T,0,P*1.16),u(_+I*C-E*T,R,m+E*C+I*T,0,P)})}function p(_,d,m,v,b=1){o=l=0;for(let y=0;y<2;y++)f(3,M=>{let S=y?v:0,g=y?0:v,w=b*(.59+M*.34),A=-.049+(d+.049)*M;return u(_*M*M-S,A,m*M*M-g,0,w),u(_*M*M+S,A,m*M*M+g,0,w)})}if(i===0||i===4){let _=i===4;for(let d=0;d<(_?21:19);d++){let m=r()*Co,v=.08+r()*.14,b=r(),y=_?.47+.78*b:.158+.253*b;a(v*mn(m),-.031,v*en(m),y,m+.71*r(),_?.015:.011+.009*r(),.113+y*(.27+r()*.57),.04+.076*r(),.91+r()*.31,_?5:3)}if(_)for(let d=0;d<4;d++){let m=2.39*d,v=.32*mn(m),b=.32*en(m),y=.72+r()*.64;p(v,y,b,.006);let M=.17+.15*r();for(let S=0;S<6;S++){let g=Co*S/6,w=Co*(S+1)/6;f(4,A=>{let E=.021*(.14+en(A*Math.PI)**.49),I=v+A*.041,C=y+M*A,T=b+A*.023;return u(I+mn(g)*E,C,T+en(g)*E,3,.81+.24*mn(g)),u(I+mn(w)*E,C,T+en(w)*E,3,.81+.24*mn(w))})}}}else{let _=i===3,d=_?.815:.537,m=.075+(r()-.5)*.2,v=.101-r()*.237;p(m,d,v,.0038,.89);for(let b=0;b<6;b++){let y=.15+b*.097,M=b*2.39;a(y*y*m,d*y,y*y*v,.044+.091*r(),M,.012+.015*r(),.069+r()*.104,.044,.87+.19*r())}if(_)for(let b=0;b<46;b++){let y=b/45,M=b*2.4+.39*r(),S=.58+.41*(1-y),g=(.019+.013*r())*S,w=d-.294+y*.298,A=m*(w/d)**2,E=v*(w/d)**2;h=A,c=E;let I=u(A,w,E,1,.48);for(let C=0;C<6;C++){let T=Co*C/5,R=g*(1.12+.48*mn(T)),P=u(A+mn(M)*R+en(M)*g*mn(T)*.88,w+.7*g+g*en(T)*.88,E+en(M)*R-mn(M)*g*mn(T)*.88,1,.76+.4*y+.12*en(T));C&&s.push(I,P-1,P)}}else{let b=i===1,y=b?.059:.046,M=b?8:12;h=m,c=v;let S=(w,A,E,I,C)=>u(m+w,d+A+.31*w+.29*E,v+E,I,C),g=S(0,.014,0,2,1.16);for(let w=0;w<M;w++){let A=Co*w/M,E=y*(.83+.28*r()),I=(b?.22:.11)+.4*r(),C=.88+.22*r(),T=(H,te,re)=>{let ue=E*H,se=E*te*(b?.53:.346);return S(mn(A)*ue-en(A)*se,E*I*H**1.76+.008*te*te,en(A)*ue+mn(A)*se,1,C*re)},R=T(0,0,.43),P=T(.52,-.71,.9),D=T(.62,0,.97),z=T(.54,.66,.92),U=T(.924,-.48,1.09),L=T(1.01,0,1.12),O=T(.91,.47,1.09);s.push(R,P,D,D,z,R,D,P,U,D,U,L,D,L,O,D,O,z);let G=S(.014*mn(A),.006,.014*en(A),2,.81),$=A+Co/M,J=S(.014*mn($),.006,.014*en($),2,.83);s.push(g,G,J)}}}let x=new qt;return x.setAttribute("position",new st(e,3)),x.setAttribute("petal",new st(t,2)),x.setAttribute("hinge",new st(n,2)),x.setIndex(s),x.computeVertexNormals(),x}var n_=`
${Dn}
${Jn}
${Ks}
attribute vec4 root,variant;
attribute vec2 petal,hinge;
uniform float uTime;
${So}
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
`,i_=`varying vec3 pigment;
void main(){gl_FragColor=vec4(pigment,1.);}`,yi=6,r0=416;function s_(){let i=new Float32Array(r0*7),e=0;return{push(t,n,s,r,o,l,h){i[e++]=t,i[e++]=n,i[e++]=s,i[e++]=r,i[e++]=o,i[e++]=l,i[e++]=h},finish(){let t=i.slice(0,e);return e=0,t}}}function r_(i,e,t,n){let s=_t(Math.imul(e,2269958457)^Math.imul(t,2851823201));for(let r=0;r<r0;r++){let o=yi*(e+s()),l=yi*(t+s()),h=i.height(o,l);if(h<-.38||h>714)continue;let c=i.slope(o,l);if(c>.85)continue;let u=i.forest(o,l);if(s()<u*.58)continue;let f=.51+.253*en(o*1.21+l*.51)+.224*mn(l*1.67-o*.36),a=i.shade(o,l)*(1-.38*u);if(h<1.06&&h<.46+.21*en(o*.67+l*.41)+.12*en(l*.94+o*.13)+.26){let m=.58+.23*mn(o*.813+l*.338)+.12*en(l*.53);h>.142&&s()<q(.12,.71,h)*.37&&n[0].push(o,h,l,.46+.43*s(),s(),a,0),m>.62&&s()<.028+.14*f&&n[4].push(o,h-.06,l,.55+.46*s()+.236*f,s(),a,0);continue}let p=i.flower(o,l),x=(.57+.54*s()+.31*f)*(1-.47*q(.2,.89,c));if(s()<.85&&n[0].push(o,h,l,x,s(),a,0),s()>.79*p+.027)continue;let _=s()<.13?s():i.flowerHue(o,l),d=_<.28&&s()<.67?3:s()<.53?1:2;n[d].push(o,h,l,x,s(),a,_)}return n.map(r=>r.finish())}function o0(i,e,t){let n=Array.from({length:5},s_),s=t.observer={value:new V},r=new nt({uniforms:t,side:gt,vertexShader:n_,fragmentShader:i_}),o=[0,1,2,3,4].map(f=>{let a=t_(f),p=[24600,7200,7200,7200,4200][f],x=new yn(new Float32Array(8*p),8);x.setUsage(Ei),a.setAttribute("root",new Xt(x,4,0)),a.setAttribute("variant",new Xt(x,4,4)),a.instanceCount=0;let _=new tt(a,r);return _.layers.enable(5),_.name=["\u8349\u53F6","\u79CB\u82F1","\u96CF\u83CA","\u7FE0\u96C0","\u9999\u84B2"][f],_.frustumCulled=!1,_.visible=!1,i.add(_),{m:_,geo:a,staging:new Float32Array(8*p),capacity:p,id:f,visibility:es(i,_,x)}}),l=new Map,h=new V(1e8,1e8,1e8),c=-1;function u(f,a){if(s.value.copy(f.position),h.distanceToSquared(f.position)<7.5&&c===a)return;h.copy(f.position),c=a;let p=ff[a],{x,y:_,z:d}=h,m=Math.floor(x/yi),v=Math.floor(d/yi),b=[];if(_<775){let y=p+yi+3,M=Math.ceil(y/yi);for(let S=m-M;S<=m+M;S++)for(let g=v-M;g<=v+M;g++){let w=(S+.5)*yi,A=(g+.5)*yi,E=(w-x)**2+(e.height(w,A)-_)**2+(A-d)**2;if(E>y**2)continue;let I=S*1e5+g,C=l.get(I);C||(C={i:S,j:g,patch:r_(e,S,g,n)},l.set(I,C)),b.push([E,C])}}b.sort((y,M)=>y[0]-M[0]),i.userData.inGrass=!1;for(let{staging:y,visibility:M,id:S,capacity:g}of o){let w=M.reset(),A=p*(S===4?1.07:S===3?.58:S===0?1:.709),E=0;for(let[I,C]of b){if(I>(A+7.3)**2)break;let T=C.patch[S],R=E,P=1/0,D=-1/0;for(let z=0;z<T.length&&E<g;z+=7){if((x-T[z])**2+(_-T[z+1])**2+(d-T[z+2])**2>(A+3.2)**2)continue;let U=8*E++;for(let L=0;L<7;L++)y[U+L]=T[z+L];y[U+7]=A,P=Math.min(P,T[z+1]),D=Math.max(D,T[z+1])}if(E>R){let z=C.i*yi,U=C.j*yi,L=S===4?2.73:1.83,O=new Kt(new V(z-L,P-.54,U-L),new V(z+yi+L,D+L,U+yi+L));w.push({box:O,points:y.subarray(R*8,E*8)})}}E&&(i.userData.inGrass=!0)}for(let[y,{i:M,j:S}]of l)(Math.abs(m-M)>5||Math.abs(v-S)>5||!b.length)&&l.delete(y)}return{update:u,dispose(){l.clear();for(let{m:f,geo:a,visibility:p}of o)p.dispose(),i.remove(f),a.dispose();r.dispose()}}}var o_=`
${xi}
${Jn}
${Ks}
${Dn}
uniform float uTime, uField, uBlades;
uniform sampler2D treeCover,relief;
${So}
uniform highp sampler2D fieldPoints;
attribute vec2 page;
varying vec2 vUv;
varying vec3 vColor;
varying vec4 vFx;
varying float vDist;
varying vec3 vAtmosphere;
void main(){
  int index=gl_InstanceID % ${Di};
  if(index>=int(page.y)){gl_Position=vec4(2.,2.,2.,1.);return;}
  int at=2*(int(page.x)*${Di}+index),width=textureSize(fieldPoints,0).x;
  ivec2 slot=ivec2(at%width,at/width);
  vec4 root=texelFetch(fieldPoints,slot,0),variant=texelFetch(fieldPoints,slot+ivec2(1,0),0);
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
    // Even the most favourable view can only reduce this visibility.
    if(visibility<.092){gl_Position=vec4(2.,2.,2.,1.);return;}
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
  #endif
  vec4 mv=viewMatrix*vec4(p,1.);
  vDist=max(0.,-mv.z);
  vec4 fog=airPath(-normalize(toward),dist,p.y);
  vAtmosphere=fog.rgb*fog.a;
  vColor*=pow(surfaceLight,vec3(.45455))*sqrt(1.-fog.a);
  gl_Position=projectionMatrix*mv;
}
`,a_=`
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
`;function l_(i,e,t){let n=new Et,s=new qt;s.setIndex(n.getIndex());for(let u in n.attributes)s.setAttribute(u,n.attributes[u]);let r=Rs.reduce((u,[f,,a])=>u+(2*Math.ceil(a*Math.max(...df)/f)+3)**2,0),o=e0(t,r);e.uniforms.fieldPoints={value:o.texture};let l=new yn(new Float32Array(o.pages*2),2,Di);l.setUsage(Ei),s.setAttribute("page",new Xt(l,2,0)),s.instanceCount=0;let h=new tt(s,e);h.name="\u8349\u7538",h.frustumCulled=!1,i.add(h);let c=es(i,h,l);return{capacity:t*8,publish:o.publish,reset:c.reset,dispose(){o.dispose(),c.dispose(),i.remove(h),s.dispose()}}}var df=[.69,.94,1.11],Rs=[[12,30,33,0],[12,25,42,1],[24,14,103,3],[24,18,202,4],[48,19,350,5]];function a0(i,e,t,n,s){let[r,o,,l]=Rs[e],h=_t(Math.imul(t,3272800465)^Math.imul(n,2602814467)^Math.imul(l,998201)),c=0,u=1/0,f=-1/0,a=0,p=l===0||l===3,x=[.76,.75,0,1.14,1.31,3.68][l],_=l===1?.029:l===4?.009:0;for(let v=0;v<o*o;v++){let b=(t+(v%o+h())/o)*r,y=(n+((v/o|0)+h())/o)*r,M=i.height(b,y);if(M<.27+h()*.53||M>725)continue;let S=i.flower(b,y,M);if(!p&&h()>S*.97+_)continue;let g=i.forest(b,y,M);if(h()<g*.69||i.slope(b,y)>(l>=3?.52:.72))continue;let w=.85+.1*Math.sin(b*.41+y*.648)+.06*Math.cos(y*.143-b*.6),A=x*(.66+h()*.86)*w*(M<2.1?.31+.69*Math.min(1,M/1.72):1),E=i.shade(b,y)*(1-.48*g),I=p?S:h()<(l>=4?.091:.146)?h():i.flowerHue(b,y)+.146*(l>=4?1:.62)*(h()-.5)+.057*Math.cos(.18*b+.394*y+Math.sin(y*.119)*1.76);u=Math.min(u,M),f=Math.max(f,M),a=Math.max(a,A),s[c++]=b,s[c++]=M,s[c++]=y,s[c++]=A,s[c++]=h(),s[c++]=E,s[c++]=l,s[c++]=I}let d=1.5+a*(l===5?1.55:6.8),m=new Kt(new V(t*r-d,u-d,n*r-d),new V((t+1)*r+d,f+d,(n+1)*r+d));return{i:t,j:n,box:m,plants:s.slice(0,c),points:null,live:!1}}function l0(i,e){let t=Ga(e),n=i.userData.wind,s=new Jt(e.assets["flora.webp"]);s.anisotropy=4,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r={...vo(i).uniforms,...i.userData.weather,uTime:{value:0},uAtlas:{value:s},uField:{value:1},uBlades:{value:0},treeCover:{value:t.texture},relief:{value:i.userData.relief},...n.plants},o=i0(i,e,t),l=o0(i,e,r),h=s0(i,e,r),c=new nt({uniforms:r,defines:{HERBS:1},vertexShader:o_,fragmentShader:a_,side:gt}),u=l_(i,c,25e4),f=new Float32Array(8*Math.max(...Rs.map(([,g])=>g*g))),a=Rs.map(()=>new Map),p=1e8,x=1e8,_=1e8,d=-1,m=null;function*v([,g,w,A],E,I){let C=A<0?e.ground(g,w)-A:A,T=0;for(let R=0;R<Rs.length;R++){let[P,,D]=Rs[R],z=D*df[E]+P*.8+28,U=Math.ceil(z/P),L=Math.floor(g/P),O=Math.floor(w/P);for(let G=L-U;G<=L+U;G++)for(let $=O-U;$<=O+U;$++){let J=G*1e5+$;if(a[R].has(J))continue;let H=(G+.5)*P,te=($+.5)*P;if((H-g)**2+(te-w)**2+(e.height(H,te)-C)**2>z**2)continue;let re=a0(e,R,G,$,f);if(T+=re.plants.length,T>u.capacity)return;I[R].set(J,re),yield}}}function b(g,w){if(!g){m=null;return}if(g!==m?.point||w!==m.quality){let E=Rs.map(()=>new Map);m={point:g,quality:w,tiles:E,batch:v(g,w,E)}}let A=performance.now();for(;m.batch&&performance.now()-A<4;)m.batch.next().done&&(m.batch=null)}function y(g,w,A){let E=0,I=u.reset();for(let C=0;C<Rs.length;C++){let[T,,R]=Rs[C],P=R*r.uField.value,D=Math.ceil(P/T)+1,z=a[C],U=Math.floor(g/T),L=Math.floor(A/T),O=P+T*.8+10;for(let G=U-D;G<=U+D;G++)for(let $=L-D;$<=L+D;$++){let J=(G+.5)*T,H=($+.5)*T;if((J-g)**2+(H-A)**2+(e.height(J,H)-w)**2>O**2)continue;let te=G*1e5+$,re=z.get(te);if(re||(re=m?.tiles[C].get(te)??a0(e,C,G,$,f),z.set(te,re)),E+re.plants.length>u.capacity)break;re.plants.length&&I.push(re),E+=re.plants.length}for(let[G,$]of z)(Math.abs(U-$.i)>D+1||Math.abs(L-$.j)>D+1)&&z.delete(G)}u.publish(I)}function M(g,w,A,E=2){r.uTime.value=g,o.update(g,A,E),l.update(A,E),r.uBlades.value=ff[E],r.uField.value=df[E],h.update(A,E);let{x:I,y:C,z:T}=A.position;((I-p)**2+(T-x)**2+(C-_)**2>64||E!==d)&&(y(I,C,T),p=I,_=C,x=T,d=E)}function S(){m=null,o.dispose(),l.dispose(),h.dispose(),u.dispose(),n.dispose(),c.dispose(),s.dispose(),a.forEach(g=>g.clear())}return{update:M,dispose:S,preview:b,prepare:o.prepare.bind(o)}}var Cr=[0,187,324,513,598,719,831,862,1082,1163,1412,1572,1625,1800].map(i=>i/30),c0=[24.62,30.68];var Er=()=>new V;function h0(i){let e=0;for(;e<Cr.length-2&&Cr[e+1]<=i+1e-6;)e++;return e}function u0(i,e,t,n){let s=i.film,r=h0(s),o=q(Cr[r],Cr[r+1],s),l=2.7+.36*Math.cos(s),h=.16+.34*Math.sin(s*1.13),c=-1.8-1.1*Math.cos(s*.74);switch(r){case 0:l=1.55+o*3.8,h=.12-.8*o,c=-.9-2.1*o;break;case 1:l=4.23+.55*o,h=-.513-.36*o,c=-1.87-1.74*o;break;case 2:l=2.78+2*o,h=-.8,c=-3-1.4*o;break;case 3:l=2.32,h=-.135,c=-3.49;break;case 4:l=1.8,h=-1.49,c=-5.44;break;case 5:l=2+1.7*o,h=.13-.63*o,c=-1-.2*o;break;case 6:l=3.48,h=-.26,c=-1.28;break;case 7:l=2.3+7*o,h=-1-3.8*o,c=-2-7.3*o;break;case 8:l=3.11,h=-2.8,c=-10;break;case 9:l=1.03,h=-.35-.53*o,c=-1.99-.66*o;break;case 10:l=3.4+o*1.2,h=-.56-o,c=-3.6-o*6.3;break;case 11:l=2.17-.08*o,h=-.19-o*.09,c=-1.22;break;case 12:l=1.75+o*.17,h=-.61-.42*o,c=-2.49-1.84*o;break}e.copy(i.p).addScaledVector(t,l).addScaledVector(n,c*Math.cos(i.glide)),e.y+=h+c*Math.sin(i.glide)}function f0(i,e,t,n,s,r,o){let l=Er(),h=Er(),c=Er(),u=Er(),f=Er(),a=Er(),p=Er().set(0,0,-1),x=new fn;function _(d,m){return d.portraitCenter?d.portraitCenter(m):d.root.localToWorld(m.set(0,1.1,-.72))}return function(m){let v=m.film,b=m.p,y=h0(v),M=v-Cr[y],S=Ie(M/(Cr[y+1]-Cr[y])),g=S*S*(3-2*S);h.copy(o).multiplyScalar(Math.cos(m.glide)),h.y=Math.sin(m.glide),l.crossVectors(r,h),_(i,c),_(e,u);let w=0,A=0,E=0,I=42,C=0,T=0,R=(L,O,G,$,J=0,H=0)=>{n.copy(L).addScaledVector(r,O).addScaledVector(l,G).addScaledVector(h,$),s.copy(L),w=J,A=H},P=(L,O,G,$=0,J=0)=>{f.copy(b),f.y+=1,R(f,L,O,G,$,J)};switch(y){case 0:{let L=q(.04,1.956,M),O=q(1.3,6.62,M);P(1.41+2.8*O,1.16+5.3*(1-L)+7.1*O,-2.57-33*O,-.24+.39*O,-2.8*(1-L)+.26*L-.32*O),I=51+5*L-12*O,E=.029-.111*O;break}case 1:R(u,1.01+.08*g,-.049-.04*g,.027-.396*q(2.545,4.63,M),-.28-.076*g,-.09+.034*g),E=-.034+.062*g,I=25.8,C=.51;break;case 2:P(.74-5.9*g,2.319+7.92*g,-5.964-54*g,-.24+.13*g,.43-.42*g),I=47-6*g,E=-.381+.221*g;break;case 3:{let L=q(.22,1.2,M),O=q(1.47,2.77,M);f.lerpVectors(c,u,L),R(f,-.195+.125*L,.09-.11*L-.24*O,1.12+1.98*L-2.36*O,.46-.59*L-.26*O,-.04+.18*L+1.24*O),I=28+6*L,E=.134-.26*g,C=.78-.3*L;break}case 4:{n.set(232-S*1,1.27+.14*g,542-228*S),s.copy(b),w=-.565+1.736*S,A=.416+.076*g,I=23.1;break}case 5:{let L=q(.05,1.55,M);P(.52+g*2.26,1.41+.44*L+1.7*g,-2.21-2.11*L-5.88*g,-.32+.113*g,-.88*(1-L)+.21*L+.59*Math.sin(L*3.14)),I=54+3.4*Math.sin(g*Math.PI),E=-.12+.22*g,T=.72;break}case 6:R(u,-.975,-.058,.27+.07*g,.213,-.21+.1*g),I=26,E=-.038,C=.72;break;case 7:{let L=q(1.25,7.79,M),O=q(.6,3.9,M);P(3.4-15*L,6.45-5.33*O+19*L,-9-101*L,-.23+.21*O,-.024+.23*O-.2*L),I=52-12*L,E=.29-.38*g,T=.86;break}case 8:P(113+31*g,49+18*g,-39+24*g,-.89+1.78*S,-.74+1.21*S),I=31,E=.096;break;case 9:{let L=q(0,2.17,M),O=q(.17,2.71,M),G=q(.3,4.67,M),$=-.42+2.22*O+.17*Math.sin(g*6.28),J=.91+2.55*L+2.52*G;R(c,Math.sin($)*J,.017+.21*L-.31*g,Math.cos($)*J,-.06+.49*L-.21*g,.064+.25*L+.076*g),I=27.5+11.6*L,E=.17-.27*L+.095*g,C=.77-.57*L-.2*G;break}case 10:P(6.51-3.29*g,-1.43+.62*g,-2.04+2.28*g,.35-.2*g,.24-.18*g),I=36-4.4*g,E=.166-.11*g;break;case 11:R(c,-.336+.033*g,-.026-.017*g,.692-.041*g,.307+.07*g,.053-.121*g),I=27.3,E=-.134+.079*g,C=.8;break;case 12:P(-.61+15.4*g,-2.08+7.31*q(.47,5.59,M),4.7+8.7*g-9.51*q(1.64,6.1,M),.2-.194*g,.106+.11*g),I=45+4*g,E=.015-.152*g;break}let D=t.aspect,z=Math.tan(I*Math.PI/360),U=Math.min(1.14,z*Math.max(1,2.238/D));return a.set(w*Math.min(2.238*z,U*D),A*z,-1).normalize(),x.setFromUnitVectors(a,p),m.focusDistance=n.distanceTo(s),m.aperture=C,m.impact=T,m.shot=y,[Math.atan(U)*360/Math.PI,E,x]}}var pf=Object.freeze({capacity:100,drain:6,recovery:11,quiet:.43,resume:22,launch:2.4});function d0(i,e,t){let n=pf;if(t<=0)return!!i.takeoff;e||(i.resting=!1),i.resting&&i.spirit>=n.resume&&(i.resting=!1);let s=e&&i.spirit>1e-6&&!i.resting;if(s)!i.pressing&&i.takeoff===0&&(i.burst=0,i.impulse=Ie(i.spirit/n.launch),i.spirit=Math.max(0,i.spirit-n.launch),i.launches++,i.launchPoint.copy(i.p)),i.rest=0,i.spirit=Math.max(0,i.spirit-t*n.drain),i.spirit<1e-6&&(i.spirit=0,i.resting=!0);else{let r=Math.min(t,Math.max(0,i.rest+t-n.quiet));i.rest+=t,i.spirit=Math.min(n.capacity,i.spirit+r*n.recovery),e&&i.spirit<1e-6&&(i.resting=!0)}return i.pressing=e,i.takeoff=+s,s}function mf(i){return 1-q(.064,.434,i)}function p0(i,e,t,n){let s=36+24*i,r=152+45*i,o=.3*q(.137,.434,t);return s+e*(r*(1-o)-s)+(114+33*i)*mf(t)*n}function m0(i,e){if(i<21){let t=e?Math.floor(2*i)*.5+.25:i;return bn(t)-.0245}if(i<32.99){let t=(i-pn-4.54)/.46;return e?t<-.45?Xn-.0115:Xn-.151-.183*Ie(Math.round(t),0,6):Xn-.0115-.183*Ie(t+.76,0,6.76)}return 0}function Ha(i,e){if(!Mn(i,e))return!1;let t=Qt(i,e),n=Math.abs(Nn(i,e));return t>=-32&&t<=32.99&&n<=(t<21?2.92:2.72)}function g0(i){let e=i.height||i.ground,t=new Map;function n(f,a){let p=Math.floor(f/6),x=Math.floor(a/6),_=p+":"+x,d=t.get(_),m=i.solidRevision||0;if(d&&d.version===m)return d.items;t.size>70&&t.clear();let v=[],b=6*p+3,y=6*x+3;function M(S,g,w,A,E,I,C){let T=Math.max(w,A)+5.9;Math.abs(S-b)>T||Math.abs(g-y)>T||v.push({x:S,z:g,rx:w,rz:A,c:Math.cos(E),s:Math.sin(E),base:I,top:C})}return i.trunks?.(b,y,M),i.stones?.(b,y,M),t.set(_,{version:m,items:v}),v}function s(f,a,p=!1){let x=e(f,a);return Ha(f,a)?Math.max(x,m0(Qt(f,a),p)):x}function r(f,a,p=.27,x=.72){let _=s(f,a);if(_<.215)return!1;if(Mn(f,a)){let d=Qt(f,a),m=Math.abs(Nn(f,a));if(d>-32-p&&d<32.99+p){let v=d<21?2.15:2.4;if(m>v-p*.65&&m<3.36+p||Math.abs(d-pn)<4.61+p&&m>2.13-p*.65&&m<4.56+p||d>28&&m>2.2&&m<3.1)return!1}}if(!Ha(f,a)){let d=e(f+.37,a)-e(f-.37,a),m=e(f,a+.37)-e(f,a-.37);if(d*d+m*m>(x*.74)**2)return!1}for(let d of n(f,a)){if(_>d.top-.127||_+1.89<d.base)continue;let m=f-d.x,v=a-d.z,b=(m*d.c+v*d.s)/(d.rx+p),y=(v*d.c-m*d.s)/(d.rz+p);if(b*b+y*y<1)return!1}return!0}function o(f,a,p=.43){if(!r(f,a,p,.615)||Mn(f,a)&&Math.abs(Qt(f,a)-pn)<6.4&&Math.abs(Nn(f,a))<6.8)return!1;let x=s(f,a);for(let _=0;_<4;_++){let d=f+(_===0?p:_===2?-p:0),m=a+(_===1?p:_===3?-p:0);if(Math.abs(s(d,m)-x)>.33||s(d,m)<.24)return!1}return!0}function l(f,a,p,x=468,_=.45){if(o(f,a,_))return{x:f,z:a,y:s(f,a)};let d=null,m=1/0;for(let v=.86;v<=x&&v<m;v+=Math.max(.89,v*.116)){let b=Math.min(68,Math.ceil(7+v*2));for(let y=0;y<b;y++){let M=(y+v%1*.42)*Math.PI*2/b,S=f+v*Math.sin(p+M),g=a-v*Math.cos(p+M);if(!o(S,g,_))continue;let w=i.forest?.(S,g)||0,A=v*(1+.22*(1-Math.cos(M)))+w*Math.min(20,2+v*.33);A>=m||(m=A,d={x:S,y:s(S,g),z:g})}}return d}function h(f,a,p){let x=Math.hypot(a,p);if(x<1e-8)return!0;let _=(d,m)=>{let v=s(d,m);return Math.abs(v-f.y)>.034+x*.92||!r(d,m)?!1:(f.set(d,v,m),!0)};if(_(f.x+a,f.z+p))return!0;for(let d of[.51,-.51,.99,-.99,1.34,-1.34]){let m=Math.cos(d),v=Math.sin(d);if(_(f.x+m*(a*m-p*v),f.z+m*(a*v+p*m)))return!0}return!1}function c(f,a,p){if(Ha(f,a)){let y=Qt(f,a),M=Math.sin(p),S=Math.cos(p),g=w=>{let A=f+M*w,E=a-S*w;return m0(Qt(A,E),!0)>e(A,E)+.015};if((y<21.217||y>29.46)&&(g(0)||g(-.069)||g(.176))){let w=y<21.217?.5:.46,A=y<21.217?0:pn+4.31,E=y+.055*Math.sin(p-qn),I=(Math.floor((E-A)/w)+.5)*w+A,C=Ie(E,I-.077,I+.077)-E;f+=Math.cos(qn)*C,a+=Math.sin(qn)*C}}let x=s(f,a,!0),_=Math.sin(p),d=Math.cos(p),m=Ha(f,a)&&x>e(f,a)+.02,v=m?0:Math.atan2(e(f+.101*_,a-.101*d)-e(f-.101*_,a+.101*d),.202),b=m?0:Math.atan2((e(f+.09*d,a+.09*_)-e(f-.09*d,a-.09*_))*Math.cos(v),.18);return{x:f,y:x,z:a,yaw:p,pitch:Ie(v,-.58,.58),roll:Ie(b,-.56,.56),stone:m}}function u(f,a){if(!Ha(f,a)||s(f,a)<e(f,a)+.025)return!1;let p=Qt(f,a);return p<22.482||p>28.095}return{ground:s,find:l,room:o,contact:c,stride:h,valid:r,stairs:u}}var{sin:Fi,cos:tr,PI:hh,hypot:Ro,abs:Is,max:Ps,min:er}=Math,zn=(i,e,t)=>i+(e-i)*t,uh=(i,e)=>Math.atan2(Fi(e-i),tr(e-i)),gf=i=>({sign:i,source:null,goal:null,free:!1,age:0,span:1,x:0,y:0,z:0,yaw:0,pitch:0,roll:0,rollOff:0,lift:0,stone:!1});function xf(i,e=!1){let t=[gf(-1),gf(1)],n={feet:t,beat:0,walk:0,run:0,pace:0,weight:0,impact:0,bow:0,steps:0,stepSide:1,stone:!1,turn:0,descent:0,hurry:!1,slow:!1,phase:"air"},s=0,r=0,o=!1,l=!1,h=0,c=(d,m,v,b=v.sign*(e?-.047:.052),y=.1)=>{let M=y*v.sign,S=Fi(m),g=tr(m),w=i.contact(d.x+M*g+b*S,d.z+M*S-b*g,m+v.sign*.071);return Is(w.y-d.y)>.34&&Is(b)<.11?i.contact(d.x,d.z,m):w};function u(d,m){for(let v of t)Object.assign(v,gf(v.sign),c(d,m,v));n.x=s=d.x,n.y=d.y,n.z=r=d.z,n.yaw=m,o=!0,l=!0,h=0,n.beat=n.walk=n.pace=n.run=n.turn=n.descent=0,n.hurry=!1}function f(d){let{x:m,y:v,z:b,yaw:y,pitch:M,roll:S,stone:g}=d;d.source={x:m,y:v,z:b,yaw:y,pitch:M,roll:S,stone:g,turn:0,push:d.rollOff},d.free=!0}function a(d,m,v,b){let y=d.source,M=q(0,1,m);d.goal=v;let S=!!(y.stone||v.stone||d.stone),g=Fi(hh*m);y.down??=S?q(.017,.14,y.y-v.y):0;let w=y.down,A=zn(M-.052*n.run*g*g,q(0,.899,m),w);d.x=zn(y.x,v.x,A),d.z=zn(y.z,v.z,A);let E=S?q(.017,.17,v.y-y.y):0,I=q(.53-.39*q(.29,.79,y.y-v.y),1,m),C=zn(y.y,v.y,zn(zn(M,q(0,.48,m),E),I,w)),T=i.ground(d.x,d.z,!0),R=Fi(hh*(1-(1-m)**(1.48+n.run*.43))),P=Fi(hh*Ie((m-.354)/.646)),D=R*R*b+g*g*((S?.098:.21*Is(v.y-y.y))+.066*n.run)+.168*n.run*P*P;if(d.lift=D,d.y=Ps(er(C+D,n.y+.38),T+(S?.013:0)*g),S){let z=Fi(d.yaw),U=tr(d.yaw),L=zn(y.pitch,v.pitch,M),O=G=>i.ground(d.x+z*G*tr(L),d.z-U*G*tr(L),!0)-G*Fi(L);d.y=Ps(d.y,O(.177),O(-.065))}y.turn+=uh(y.yaw+y.turn,v.yaw),d.roll=zn(y.roll,v.roll,M),d.yaw=y.yaw+y.turn*M,d.pitch=zn(y.pitch,v.pitch,M)}function p(d,m){let v=d.yaw+uh(d.yaw,d.goal.yaw);Object.assign(d,d.goal),d.yaw=v,d.free=!1,d.lift=0,m&&(n.steps++,n.stepSide=d.sign,n.stone=d.stone)}function x(d,m,v){if(!t.some(b=>b.free)){let b=null,y=.048;for(let M of t){let S=c(d,m,M),g=Ro(M.x-S.x,M.z-S.z);(g>y||Is(uh(M.yaw,S.yaw))>.18)&&(b=M,y=g)}b&&(f(b),b.age=0,b.span=Ie(.145+y*.16,.158,.254))}for(let b of t){if(b.rollOff*=Math.exp(-v*22),!b.free)continue;b.age+=v;let y=Ie(b.age/b.span);a(b,y,c(d,m,b),b.source.y>d.y+.05?.012:.048),y>=1&&p(b,h<.44)}}function _(d,m,v,b=0){if(o||u(d,m),v<=0)return;let y=d.x-s,M=d.z-r,S=Ro(y,M)/v;n.x=s=d.x,n.y=d.y,n.z=r=d.z,n.yaw=m;let g=(J,H,te)=>zn(J,H,1-Math.exp(-v*te));n.turn=g(n.turn,Ie(b,-1,1),9),n.pace=g(n.pace,S,S>n.pace?16:22);let w=.28*q(1.77,3.24,n.pace)+.72*q(3.24,7.42,n.pace);n.run=w;let A=S>.22||n.pace>.26||Is(b)>.315;if(n.walk=g(n.walk,q(.075,1.35,n.pace),A?14:10),!A){if(h+=v,!l){for(let J of t)J.free&&(f(J),J.age=0,J.span=.17);l=!0}(h<1.12||S>.005||t.some(J=>J.free))&&x(d,m,v);return}if(l||h>0){let J=Fi(m),H=tr(m),te=(t[0].x-t[1].x)*J-(t[0].z-t[1].z)*H,re=t[0].free?0:t[1].free||te>0?1:0;n.beat=re===0?1.475:.475;let ue=t[re],se=t[1-re];ue.free&&(f(ue),ue.leaving=1.475,ue.goal=null),se.free&&(se.goal=i.contact(se.x,se.z,se.yaw),p(se,!1))}h=0,l=!1;let E=Fi(m)*.47,I=tr(m)*.47,C=Ie((i.ground(d.x+E,d.z-I)-i.ground(d.x-E,d.z+I))/.53,-1,1),T=Is(C),R=Ps(S,n.pace),P=i.stairs(d.x,d.z)||R>3.7&&i.stairs(d.x+y*.225/v,d.z+M*.225/v);n.descent=g(n.descent,P?q(.06,.61,-C):0,16);let D=q(1.7,3.24,R),z=q(3.24,7.72,R),U=Is(n.turn),L=1.463+.431*er(1.71,R)+.924*D+1.146*z+.51*T+.93*U,O=P?Ie(R*(2-q(1.74,2.53,R)),1.97,4.42):L*(e?1.027:1),G=er(1.1,(.8-.218*T+.022*z)*O/Ps(.1,R)),$=.458+(.177+(P?.081*D:0))*C;n.beat=(n.beat+v*O)%2;for(let J=0;J<2;J++){let H=t[J],te=(n.beat+J)%2,re=(d.x-H.x)*Fi(m)-(d.z-H.z)*tr(m),ue=Ro(d.x-H.x,d.z-H.z)>.5,se=(re>.451-.116*Ps(0,C)||ue)&&te>.09;if(!(se||te>=G||H.free&&te>.26)){H.free&&p(H,!0);let ae=uh(H.yaw,m+.071*H.sign),we=Ps(0,Is(ae)-.39);if(we>0&&(H.yaw+=Math.sign(ae)*er(v*8.85,we*(1-Math.exp(-v*21))),!H.stone)){let Be=i.contact(H.x,H.z,H.yaw);H.pitch=Be.pitch,H.roll=Be.roll}let W=1-q(0,er(.204,G*.41),te),ot=q(G-er(.246,G*.52),G,te);H.rollOff=n.walk*(.146*W-(.301+.215*w)*ot);continue}H.free||(f(H),H.leaving=se?te-v*O:Ps(G,te-v*O),H.goal=null);let ne=Ie((te-H.leaving)/(2-H.leaving)),j=(2-te)/O*(1-.43*U),ge=er(.62,j+$*G/O*(1-.43*U)),pe={x:d.x+y/v*ge,z:d.z+M/v*ge},xe=m+n.turn*er(.24,ge*1.12),Ae=c(pe,xe,H,0,.088-.025*w),oe=ae=>Is(ae.y-d.y)>.397+.72*Ps(0,Ro(ae.x-d.x,ae.z-d.z)-.42)||ae.y<.07;if(oe(Ae)&&(Ae=c(d,m,H,.11,.086),oe(Ae)&&(Ae=i.contact(d.x,d.z,m))),H.goal){let ae=H.goal,we=Ro(Ae.x-ae.x,Ae.z-ae.z);if(ne>(ae.stone&&P?.6:.898)&&!oe(ae))Ae=ae;else if(we>v*(4.77+3.78*w)&&ne>.39&&!(Ae.stone&&ae.stone)){let W=v*(4.77+3.78*w-(2.87+1.77*w)*q(.49,.87,ne))/we;Ae=i.contact(zn(ae.x,Ae.x,W),zn(ae.z,Ae.z,W),Ae.yaw),oe(Ae)&&(Ae=oe(ae)?i.contact(d.x,d.z,m):ae)}}let ze=d.x+y/v*j,Pe=d.z+M/v*j,Te=Ro(Ae.x-ze,Ae.z-Pe),B=.42-.16*Ps(0,-C)+.23*(1-ne);if(Te>B&&(!Ae.stone||Te>.506)){let ae=B/Te,we=i.contact(zn(ze,Ae.x,ae),zn(Pe,Ae.z,ae),Ae.yaw);oe(we)||(Ae=we)}a(H,ne,Ae,.065+.216*w);let Y=n.walk*zn(-(.301+.215*w),.146,q(.25,.837,ne))-(.138+.228*w)*Fi(hh*q(.012,.562,ne));H.rollOff=zn(H.source.push,Y,q(0,.193,ne))}}return Object.assign(n,{reset:u,tick:_})}var{sin:Ds,cos:Wa,hypot:nr,abs:ir,min:Ls,max:_i,PI:Ir}=Math,fh=(i,e)=>1-Math.exp(-i*e),x0=(i,e)=>Math.atan2(Ds(e-i),Wa(e-i)),Rr=()=>new V,Io={slow:1.62,walk:3.24,run:7.72},c_={slow:1.334,walk:2.668,run:4.04},dh=[[-50,2420,-.535],[-350,1020,2.581],[348,450,.095],[106,-1449,.334],[-3466,-2408,2.2],null,[...As(-12,0),Ir*.5+qn],[2420,1840,-.535]];function v0(i,e,t){let n=g0(i),s=xf(n),r=xf(n,!0),{p:o,v:l}=e,h=Rr(),c=Rr(),u=Rr(),f=Rr(),a=Rr(),p=Rr(),x=Rr(),_=!1,d=0,m=0,v=0,b=!1,y=0,M=0,S=0,g=0,w=0,A=0,E=0,I=0,C=0,T=0,R=!1,P=0,D="air";e.gait=s,e.escort.gait=r;let z=oe=>e.message?.(oe);function U(oe){s.phase=r.phase=D=oe,oe!=="walk"&&(s.slow=s.hurry=!1),M=0,g=0}function L(){U("air"),R=!1,I=A=0,w=0,s.weight=r.weight=s.impact=r.impact=s.bow=r.bow=0,s.walk=r.walk=s.run=r.run=0}function O(){e.auto=!1,e.skim=0,e.pressing=!1,e.burst=10,e.takeoff=e.pulse=0,e.roll=e.spin=0}function G(){s.reset(o,e.heading),s.weight=1,l.setScalar(0),e.speed=e.glide=e.boost=0,U("walk")}function $(oe,ze,Pe,Te=580){let B=n.find(oe,ze,Pe,Te);return B?(O(),e.heading=e.look=Pe,e.pitch=-.159,e.orbitX=e.orbitY=0,e.recenter=!1,o.set(B.x,B.y,B.z),R=!1,G(),s.impact=0,s.bow=0,!0):!1}function J(){U("touch"),h.copy(o),l.setScalar(0),e.speed=e.glide=0,s.reset(c,e.heading)}function H(oe){O(),h.copy(o),u.copy(l),c.set(oe.x,oe.y,oe.z);let ze=nr(c.x-o.x,c.z-o.z),Pe=c.y+1.68-o.y;if(ze<.011&&Pe>-.702&&e.speed<3){J();return}U("land"),y=.41+Ls(1.1,Math.sqrt(ir(Pe)*.008))+_i(ir(Pe)/115,ze/44,Ls(.61,ze*.061)),S=0;let Te=Ie(Math.ceil(ze/3),3,120);for(let B=1;B<Te;B++){let Y=B/Te,ae=o.x+(c.x-o.x)*Y,we=o.z+(c.z-o.z)*Y,W=n.ground(ae,we);S=_i(S,(W+1.12-o.y-Pe*Y)/Ds(Ir*Y))}S=Ie(S,0,46+.42*ze)}function te(oe=!1){if(e.film!==null||e.photo||D!=="air")return!1;if(Mn(o.x,o.z)&&ir(Nn(o.x,o.z))<5.5&&o.y<Na(Qt(o.x,o.z)))return oe||z("\u6865\u4E0B\u6C34\u6DF1\u3000\u98DE\u51FA\u6865\u6D1E\u540E\u53EF\u843D\u5730"),!1;let ze=oe?0:.126,Pe=n.find(o.x+l.x*ze,o.z+l.z*ze,e.look,oe?1.35:640);return Pe?((nr(Pe.x-o.x,Pe.z-o.z)>7||o.y-Pe.y>23)&&z("\u6B63\u5728\u5BFB\u627E\u843D\u811A\u5904\u3000\u518D\u6B21\u6309 Z \u53EF\u53D6\u6D88"),E=0,H(Pe),!0):(oe||z("\u9644\u8FD1\u6CA1\u6709\u843D\u811A\u5904\u3000\u53EF\u5728\u5C71\u6CB3\u56FE\u9009\u62E9\u6B65\u884C\u8D77\u70B9"),!1)}function re(){if(D==="rise"||D==="air")return;if(D==="land"){U("air"),l.multiplyScalar(.17),e.speed=l.length(),e.skim=0,w=.53;return}if(h.copy(o),P=s.weight,_=Mn(o.x,o.z)&&ir(Qt(o.x,o.z)-pn)<6.51&&ir(Nn(o.x,o.z))<5.2,c.copy(o),_){let ze=Qt(o.x,o.z)-pn,Pe=Ds(e.heading-qn),Te=ir(Pe)>.45?Pe:ze,[B,Y]=As(pn+(Te>0?8.2:-8.2),Ie(Nn(o.x,o.z),-1.34,1.34));c.set(B,o.y,Y)}else D==="walk"&&n.valid(o.x+.157*l.x,o.z+.157*l.z,.31)&&(c.x+=.157*l.x,c.z+=.157*l.z);let oe=_i(2.17,t(c.x,c.z,o.y+2)-o.y+.91);y=_?1.59:.71+.042*Ls(18,oe),c.y=o.y+oe,O(),U("rise")}function ue(){return D==="air"?te():(re(),!0)}function se(){return D!=="walk"||e.photo||e.film!==null?!1:(s.slow=!s.slow,!0)}function ye(oe,ze){if(w=_i(0,w-oe),!ze||w>0||e.speed>3||o.y>t(o.x,o.z)+.31){g=0;return}n.ground(o.x,o.z)<.28||(g+=oe,g>=.18&&(g=0,te(!0)||(w=1.5)))}function ne(oe,ze,Pe,Te){let B=Ls(1,nr(ze,Pe)),Y=B>.018?x0(e.heading,e.look+Math.atan2(ze,Pe)):0,ae=Ie(Y*fh(14,oe),-oe*8.65,oe*8.65);e.heading+=ae;let we=Ds(e.heading),W=Wa(e.heading),ot=(n.ground(o.x+we*.4,o.z-W*.4)-n.ground(o.x-we*.4,o.z+W*.4))/.8,Be=n.stairs(o.x,o.z)||Te&&n.stairs(o.x+we*1.05,o.z-W*1.05),be=ir(ot),me=Te?"run":s.slow?"slow":"walk",Qe=Io[me]*(1-.36*q(.105,.683,be)),Le=Be?c_[me]:Qe;s.hurry=Te&&B>.12;let Ve=Ls(Qe,Le)*B*(.16+.84*q(-.35,.93,Wa(Y))),k=fh(B?Ve>e.speed?10.8:14.8:16.5,oe);l.x+=(Ve*we-l.x)*k,l.z+=(-Ve*W-l.z)*k,!B&&nr(l.x,l.z)<.046&&(l.x=0,l.z=0),f.copy(o),n.stride(o,l.x*oe,l.z*oe);let N=nr(o.x-f.x,o.z-f.z);e.speed=oe>0?N/oe:0,l.subVectors(o,f).multiplyScalar(1/Math.max(1e-5,oe)),A=B>.2&&e.speed<.075?A+oe:0,A>.48&&I<=0&&(e.auto=!1,I=5,z("\u524D\u65B9\u96BE\u4EE5\u901A\u884C\u3000\u6309\u7A7A\u683C\u8D77\u98DE")),s.tick(o,e.heading,oe,ae/(oe*6.1))}function j(oe,ze,Pe,Te,B){if(!(oe<=0)&&(B&&D!=="rise"&&re(),D!=="air")){if(M+=oe,I=_i(0,I-oe),e.boost*=Math.exp(-oe*7.8),e.roll*=Math.exp(-oe*12),e.glide*=Math.exp(-oe*7.1),s.impact=_i(0,s.impact-oe),D==="walk"){if(!n.valid(o.x,o.z,.21,.9)&&M<.31){let Y=n.find(o.x,o.z,e.heading,9);Y&&e.speed<.06&&(o.set(Y.x,Y.y,Y.z),s.reset(o,e.heading))}ne(oe,ze,Pe,Te),s.bow=.093*Math.sin(Ir*q(.39,.63,s.impact))+.014*q(0,.48,s.impact);return}if(f.copy(o),D==="land"){let Y=Ie(M/y),ae=q(0,1,Y);o.lerpVectors(h,c,ae),o.y+=ae*1.68+S*Ds(Ir*ae);let we=M*Math.exp(-M*9.4)*(1-ae);if(o.addScaledVector(u,we),o.y=_i(o.y,n.ground(o.x,o.z)+1.03),Y===1){if(!n.room(o.x,o.z,.315)&&E++<3){let W=n.find(o.x,o.z,e.look,41,.38);if(W){H(W);return}}if(!n.valid(o.x,o.z,.23,.79)){U("air"),z("\u8FD9\u91CC\u96BE\u4EE5\u843D\u811A\u3000\u8BF7\u6362\u4E2A\u4F4D\u7F6E");return}J();return}}else if(D==="touch"){let Y=Ie(M/.778);if(s.weight=q(.025,.86,Y),o.lerpVectors(h,c,q(0,1,Y*Y*.53+Y*.47)),s.bow=.033*Ds(Ir*q(.42,1,Y))+.023*q(.78,1,Y),Y===1){G(),s.impact=.63,s.bow=.023,s.steps++,s.stone=s.feet.some(ae=>ae.stone);return}}else if(D==="rise"){let Y=Ie(M/y),ae=q(.081,_?.39:.787,Y);if(s.weight=P*(1-ae),s.bow=.106*Ds(Ir*q(0,_?.276:.438,Y)),o.lerpVectors(h,c,_?q(.149,.815,Y):1-(1-Y)**4),_){let we=n.ground(o.x,o.z)+1.21*q(.085,.433,Y);o.y=we+(c.y-we)*q(.704,1,Y)}else o.y=h.y+(c.y-h.y)*q(.135,1,Y),P>.998&&Y<.257&&s.tick(o,e.heading,oe);if(Y===1){U("air"),s.weight=s.bow=0,w=.54,l.setScalar(0),e.speed=0,e.skim=0;return}}l.subVectors(o,f).multiplyScalar(1/oe),e.speed=l.length()}}function ge(oe,ze,Pe,Te){function B(ae,we){let W=oe.x+Te*ae+Pe*we,ot=oe.z+Pe*ae-Te*we;if(!n.valid(W,ot,.281))return!1;let Be=n.ground(W,ot);return ir(Be-oe.y)>.96?!1:(a.set(W,Be,ot),!0)}if(B(1.31,.76)||B(.91,.96)||B(.21,1.24)||B(.12,-1.21)||B(-.91,.58))return;let Y=n.find(oe.x,oe.z,ze,3,.28);Y?a.set(Y.x,Y.y,Y.z):a.copy(p)}function pe(oe){let ze=Ie((d+=oe)/m),Pe=q(.012,.285,ze)*(1-q(.689,1,ze));r.weight=1-Pe,p.lerpVectors(x,a,q(.096,.986,ze));let Te=n.ground(p.x,p.z);p.y=_i(p.y,Te)+Ds(Ir*ze)**2*Ls(2.7,1.06+m),ze>.52&&!b&&(r.reset(a,C),b=!0),ze===1&&(m=v=T=0,p.copy(a),r.reset(p,C))}function xe(oe,ze){let Pe=a.x-p.x,Te=a.z-p.z,B=nr(Pe,Te),Y=x0(C,B>.2?Math.atan2(Pe,-Te):ze);if(C+=Ie(Y*fh(9,oe),-oe*6.74,oe*6.74),!m&&(B>5.36||v>.64&&B>1.45)&&(x.copy(p),m=Ie(.65+B*.106,.77,1.56),d=0,b=!1),m){pe(oe);return}let ae=3.48+2.96*q(Io.slow,Io.run,e.speed),we=Ls(B*ae,Io.run*1.18)*q(.07,.39,B)*(.19+.81*q(-.62,.92,Wa(Y)));T+=(we-T)*fh(12,oe);let W=Ls(.95,T*oe/_i(1e-4,B)),ot=p.x-o.x,Be=p.z-o.z,be=nr(ot,Be),me=Ie((.828-be)*11,0,4.12)*oe/_i(.01,be),Qe=p.x,Le=p.z;n.stride(p,Pe*W+ot*me,Te*W+Be*me);let Ve=nr(p.x-Qe,p.z-Le);v=B>1.41&&Ve<oe*.36?v+oe:_i(0,v-oe*3),r.tick(p,C,oe,Y*.58)}function Ae(oe,ze,Pe){r.weight=Pe?s.weight:0;let Te=D==="rise"&&_&&R;if(!Pe||!s.weight&&!Te)return R=!1,e.heading;let B=e.heading;return(D!=="rise"||!R)&&ge(D==="touch"?c:o,B,Ds(B),Wa(B)),R||(p.copy(a),C=B,T=v=m=0,r.reset(p,C),R=!0),ze>0&&D==="walk"?xe(ze,B):m&&(r.weight=1-q(.012,.285,d/m)*(1-q(.689,1,d/m))),D==="rise"&&(r.weight=Ls(r.weight,s.weight)),Te?(f.copy(o).add(p).sub(h),f.y=_i(f.y,n.ground(f.x,f.z)+.73*(1-s.weight)),oe.lerp(f,1-q(.713,1,M/y))):oe.lerp(p,s.weight),r.impact=s.impact,r.bow=s.bow,C}return{reset:L,toggle:ue,toggleSlow:se,place:$,step:j,partner:Ae,followDown:ye,surface:n}}var ti=[["\u5F52\u4E91\u5DDD",125,2600,170,-.343,-.092,"\u4E24\u6C34\u5206\u6D41\uFF0C\u6CB3\u8C37\u5411\u5317\u5EF6\u4F38"],["\u7167\u82B1\u539F",-350,1020,-1.85,2.581,-.126,"\u63A0\u8FC7\u7E41\u82B1\uFF0C\u6CBF\u5761\u98DE\u5411\u6EAA\u6E7E"],["\u660E\u955C\u6E56",138,390,2.4,-.38,-.038,"\u8D34\u6C34\u800C\u884C\uFF0C\u671B\u89C1\u96EA\u5C71\u5012\u5F71"],["\u70DF\u841D\u6DA7",113,-1457,138,.258,-.236,"\u4E09\u6298\u98DE\u7011\uFF0C\u677E\u5F71\u5165\u9752\u6F6D"],["\u4E07\u4EDE\u96EA",-3050,-3e3,1530,-.09,-.15,"\u6CBF\u7740\u96EA\u810A\u98DE\u5411\u5317\u65B9"],["\u5929\u5916\u5929",1500,-2550,1825,-.575,-.107,"\u4E91\u6D77\u4E4B\u4E0A\uFF0C\u7FA4\u5CF0\u5982\u5C9B"],["\u6843\u6EAA\u6E21",...As(0,73),2.3,qn,-.151,"\u6CBF\u6EAA\u5411\u524D\uFF0C\u7A7F\u8FC7\u77F3\u62F1\u4E0E\u6843\u82B1"],["\u9752\u5C9A\u6CFD",2260,1900,74,.25,-.12,"\u7FA4\u5C71\u73AF\u6E56\uFF0C\u4E00\u6C34\u78A7\u4E8E\u5929"]],Sn=(...i)=>new V(...i),sr=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),ph=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function vf(i,e,t,n){let s=t*n,r=Math.exp(-s),o=i[0]-e,l=i[1]-e,h=i[2]-e;return i[0]=e+o*r,i[1]=e+(l+s*o)*r,i[2]=e+(h+s*l+.5*s*s*o)*r,q(.018,.98,i[2])}var h_=[[95,133,2650],[-124,168,2260],[-188,221,1920],[-18,212,1540],[61,116,1030],[182,21,610],[161,21.5,235],[-102,116,-60],[-214,148,-376],[-166,185,-642],[-67,249,-926],[-72,315,-1210],[91,352,-1552],[327,467,-1830],[470,617,-2080],[700,849,-2360]],y0=new vs(h_.map(i=>Sn(...i)),!1,"catmullrom",.46),yf=i=>y0.getPoint(Ie(i/60));function _0(i,e,t,n){let s=Sn(),r=Sn(),o=Sn(),l=Sn(),h=Sn(),c=Sn(),u=Sn(),f=f0(e,t,n,u,o,l,h),a={p:s,v:r,heading:0,pitch:0,look:0,roll:0,boost:0,flight:0,dive:0,hover:0,light:!1,auto:!1,paired:!1,distanceZoom:1.32,runView:0,rear:0,speed:0,clock:0,hour:go,timeFlow:!0,timeRate:1,film:null,burst:10,pulse:0,zoom:1.32,takeoff:0,fp:!1,photo:null,shake:!0,gold:!1,spirit:pf.capacity,resting:!1,rest:0,pressing:!1,launches:0,impulse:0,launchPoint:Sn(),skim:0,mark:-1,found:new Set,spin:0,glide:0,orbitX:0,orbitY:0,watch:!1,recenter:!1},p=Sn(),x=[0,0,0],_=[0,0,0],d=[0,0,0],m=Sn(),v=Sn(),b=1,y=0,M=a.escort={p:t.root.position,v:Sn(),launchPoint:Sn(),active:!1,transit:0,launches:0,burst:10};a.cloud=i.cloudMotion?.state;let S=Sn(),g=!1,w=0,A=0,E=0,I=10,C=(ne,j,ge=s.y)=>{let pe=i.height?i.height(ne,j):i.ground(ne,j),xe=Math.max(0,pe),Ae=(i.slope&&pe>-.47?q(.14,.91,i.slope(ne,j)):0)*(.66+11.04*q(-.47,27,pe));return xm(ne,j,ge,xe+1.05+Math.max(Ae,i.forest(ne,j)*13.2))},T=v0(i,a,C),R=()=>T.toggle();function P(ne,j){let ge=j?[j[1],j[2],a.look]:dh[ne];if(!ge)return!1;let[pe,xe,Ae]=ge,oe=T.surface.find(pe,xe,Ae,j?88:645);return oe?(U(-2,["",oe.x,oe.z,oe.y,Ae,-.159]),T.place(oe.x,oe.z,Ae)):!1}function D(){x.fill(0),d.fill(0),a.rear=0,a.dive=0,a.hover=a.flight,g=!1,w=0,A=E=0}let z=()=>2.7+15.3*q(510,910,s.y)*q(50,275,s.y-i.ground(s.x,s.z));function U(ne,j=null){T.reset();let[,ge,pe,xe,Ae,oe]=j||ti[ne];a.heading=a.look=Ae,a.pitch=oe,a.auto=!1,a.film=a.photo=null,a.speed=a.boost=a.roll=a.spin=a.glide=a.takeoff=a.dive=a.pulse=a.runView=0,a.flight=a.hover=+a.light,_.fill(a.flight),D(),M.active=!1,I=a.burst=10,a.fp=!1,a.skim=0,a.transit=(a.transit||0)+1,a.impulse=0,a.resting=!1,a.pressing=!1,a.orbitX=a.orbitY=0,a.watch=a.recenter=!1,b=1,y=0,m.setScalar(0),s.set(ge,xe<0?i.ground(ge,pe)-xe:xe,pe),s.y=Math.max(s.y,C(ge,pe)),s.y=ih(s),a.distanceZoom=a.zoom=Math.min(a.zoom,z()),r.set(0,0,0)}function L(){U(0),a.light=!0,a.flight=a.dive=1,a.hover=0,a.film=0,a.burst=10,_.fill(1),x.fill(1)}function O(ne){if(ne==="rise"){let j=Ci(a.hour);j.y<0&&j.negate();let ge=Math.atan2(j.x,-j.z)-.086;U(-2,["\u4E91\u4E0B\u8D77\u70B9",2e3,-2425,618,ge,Math.asin(j.y)-.179])}else U(-2,["\u63A0\u4E91\u8D77\u70B9",2450,-3250,1208,-.7854,-.158])}function G(){a.film=null,a.auto=!1,a.takeoff=0,a.look=a.heading,a.pitch=-.155,r.copy(h).multiplyScalar(26)}function $(ne,j){A=0,a.orbitX=ph(0,a.orbitX+ne),a.orbitY=Ie(a.orbitY+j,-1.41-a.pitch,1.26-a.pitch)}function J(ne,j){a.photo?(a.photo.yaw+=ne,a.photo.pitch=Ie(a.photo.pitch+j,-1.48,1.48)):((ne||j)&&!a.watch&&!a.recenter&&(a.speed<1.2||a.gait.phase==="walk")&&(a.orbitX||a.orbitY)&&(v.copy(m),b=0,y=0,a.look+=a.orbitX,a.pitch=Ie(a.pitch+a.orbitY,-1.43,1.26),a.orbitX=a.orbitY=0),(ne||j)&&(a.recenter=!0),a.look+=ne,a.pitch=Ie(a.pitch+j,-1.43,1.26))}function H(ne){let j=a.film=Math.min(60,a.film+ne),ge=y0.getTangent(j/60);s.copy(yf(j)),s.y=Math.max(s.y,C(s.x,s.z)),r.copy(ge).multiplyScalar(yf(j+.05).distanceTo(yf(j-.05))*10),a.heading=a.look=Math.atan2(ge.x,-ge.z),a.glide=Math.asin(ge.y),a.roll=.53*Math.sin(j*.74)*Math.cos(j*.24),a.speed=r.length(),a.boost=.045+.91*q(24.18,24.91,j)*(1-q(26.7,27.7,j))+.95*q(30.1,31,j)*(1-q(34,36.06,j));for(let pe of c0)j>=pe&&j-ne<pe+1e-7&&(a.burst=j-pe);a.pulse=Math.max(0,1-a.burst/.425)**1.85}function te(ne,j,ge,pe){let xe=ce=>+j.has(ce),Ae=xe("ArrowRight")-xe("ArrowLeft");J(Ae*ne*1.68,(xe("ArrowUp")-xe("ArrowDown"))*ne*1.14);let oe=xe("Space")-Math.max(xe("KeyC"),xe("ControlLeft"),xe("ControlRight")),ze=!!(xe("ShiftLeft")||xe("ShiftRight")||xe("Boost")),Pe=a.gait.phase==="air",Te=d0(a,ze&&Pe,ne),B=Ie(xe("KeyD")-xe("KeyA")+ge.x,-1,1),Y=Ie(xe("KeyW")-xe("KeyS")+ge.y,-1,1);if(!Y&&(a.auto||Pe&&ze&&!oe&&!B)&&(Y=1),g=Y>.01||Math.abs(B)>.035,!a.watch&&(a.speed>1.2||Y||B||oe||a.recenter||a.fp)){a.recenter=!0,A+=ne;let _e=Math.min(1-Math.exp(-ne*8.7),ne*pe/Math.max(1e-4,Math.hypot(a.orbitX,a.orbitY)))*q(0,.037,A);a.orbitX*=1-_e,a.orbitY*=1-_e,Math.abs(a.orbitX)+Math.abs(a.orbitY)<7e-4&&(a.orbitX=a.orbitY=0,a.recenter=!1)}else A=0;if(!Pe){g=!1,T.step(ne,B,Y,ze,oe>0);return}let ae=Te?mf(a.burst)*a.impulse:0;a.boost=sr(Math.max(a.boost,ae*.93),+Te,Te?13:6.3,ne),a.pulse=Math.max(0,1-a.burst/.411)**1.82;let we=ph(a.heading,a.look),W=we*(1-Math.exp(-ne*10));if(b===0&&!a.fp&&!Y&&!B&&!oe&&a.speed<1.2){y+=ne;let ce=5.78*ne;a.heading+=ce*Math.tanh(W/Math.max(ce,1e-8))*q(0,.146,y)}else a.heading+=W;let ot=Ie(-we*2.36-B*.56,-1,1)*q(1.2,13,a.speed);a.roll=sr(a.roll,ot,7.9,ne);let Be=a.heading,be=s.y-i.ground(s.x,s.z),me=Math.abs(a.pitch+.158);oe||Y<=.01||me>.187||be>26?a.skim=0:!a.skim&&me<.149&&be<3.85&&(a.skim=Ie(be,1.59,3.81));let Qe=(a.skim?1:1-q(3.68,6.25,be))*(1-q(.126,.187,me)),Le=Ie(a.pitch+.158,-1.31,1.26)*(1-Qe),Ve=oe||Math.sin(Le)*Y,k=Y*Math.cos(Le);o.set(Math.sin(Be)*k+Math.cos(Be)*B,Ve,-Math.cos(Be)*k+Math.sin(Be)*B),o.lengthSq()>1&&o.normalize(),Te&&(I=a.burst);let N=p0(a.flight,a.boost,I,Te?a.impulse:0);o.multiplyScalar(N*(.53+.47*Math.max(a.boost,q(1,18,be),Math.abs(oe)))),r.lerp(o,1-Math.exp(-ne*(Te?13.8+51*ae:6.3))),p.copy(s),s.addScaledVector(r,ne);let K=C(s.x,s.z),ve=N>209?19:11;for(let ce=1;ce<=ve;ce++){let _e=ce*.336/ve;K=Math.max(K,C(s.x+r.x*_e,s.z+r.z*_e)-_e*(6+_e*N*.59))}if(s.y<K&&(s.y=K,r.y=Math.max(r.y,0)),a.skim&&r.y<.31&&ne>0){let ce=i.ground(s.x,s.z)+a.skim,_e=(7+.38*Math.hypot(r.x,r.z))*ne;s.y=Math.max(K,s.y+Qe*Ie(sr(s.y,ce,15.2,ne)-s.y,-_e,_e))}vm(s,r,p),s.y=Math.min(3690,s.y),s.y===3690&&(r.y=Math.min(0,r.y)),a.speed=r.length(),a.glide=sr(a.glide,Ie(Math.atan2(r.y,Math.hypot(r.x,r.z)+7),-.8,.8),6,ne),T.followDown(ne,oe<0&&!ze&&!Y&&!B)}function re(){let ne=a.photo;if(ne){if(ne.close){a.photo=ne.wide;return}a.photo={wide:ne,close:!0,yaw:e.faceAngle()+Math.PI+.33,pitch:-.055,dist:1.56,fov:25.5,hide:!1}}}function ue(ne,j,ge,pe=0,xe=0){o.copy(s),o.y+=1+(a.photo?.footOffset||0);let Ae=Sn(Math.sin(ne)*Math.cos(j),Math.sin(j),-Math.cos(ne)*Math.cos(j));a.photo||(m.copy(l).multiplyScalar(pe),m.y=xe,b<1&&m.lerp(v,1-q(0,1,b)),o.add(m)),u.copy(o).addScaledVector(Ae,-ge)}function se(ne,j){let ge=a.heading;h.set(Math.sin(ge),0,-Math.cos(ge)),l.set(Math.cos(ge),0,Math.sin(ge));let pe=a.gait.weight,xe=1-pe;a.runView=pe?sr(a.runView,a.gait.run,6.3,j):0;let Ae=Ie(a.speed/96)**.65*xe;w=a.film!==null?Ae:sr(w,Ae,Ae>w?13:4.3,j),e.root.position.copy(s);let oe=a.hover;e.root.position.y+=xe*(.048*Math.sin(ne*2.7)*(1-oe)+oe*(.105+.087*Math.sin(ne*1.93)));let ze=q(.14,1,oe);e.root.rotation.set(a.glide*(.45+.55*a.dive)*(1-.77*oe)*xe,-ge+((1-w)*.245*(1-a.flight)+ze*(.5+.037*Math.sin(ne*1.1)))*xe,(a.roll*.52-.047*ze)*xe,"YXZ"),e.root.visible=!a.fp&&!a.photo?.hide,e.update(ne,j,a.flight,w,a.roll,a.dive,a.gait);let Pe=a.paired||a.film!==null;if(t.root.visible=Pe&&!a.photo?.hide,Pe||T.partner(null,j,!1),Pe){let be=t.root.position;if(S.copy(be),a.film!==null)u0(a,be,l,h);else{let Qe=4+.82*Math.sin(ne*.78)+.74*w,Le=(4.1+.54*Math.sin(ne*.46)+1.48*w)*(.74+.26*q(.49,1.2,n.aspect));if(be.copy(s).addScaledVector(l,Le).addScaledVector(h,Qe),be.y+=.45+.64*Math.sin(ne*1.17)+Qe*Math.sin(a.glide),M.active&&j<=0)be.y=S.y;else if(M.active&&a.speed>2){for(let Ve=1;Ve<=9;Ve++){let k=Ve*.029;be.y=Math.max(be.y,C(be.x+r.x*k,be.z+r.z*k,be.y)-k*(5+k*a.speed*.76))}be.y=Math.max(be.y,S.y-(4+.18*a.speed)*j)}}be.y=Math.max(C(be.x,be.z,be.y),be.y),be.y=ih(be);let me=T.partner(be,j,!0);M.active?j>0&&(M.v.subVectors(be,S).multiplyScalar(1/j).clampLength(0,360),M.launches!==a.launches&&(M.launches=a.launches,M.launchPoint.copy(S))):(M.transit++,M.launches=a.launches,M.launchPoint.copy(be),M.v.copy(r)),M.burst=a.burst,t.root.rotation.copy(e.root.rotation),t.root.rotation.y-=pe*ph(ge,me),t.update(ne+.4,j,a.flight,w,a.roll*.86,a.dive,M.gait)}M.active=Pe;let Te=a.cloud?a.cloud.near*q(67,161,Math.hypot(r.x,r.z))*(1-q(.33,.81,Math.abs(a.glide))):0;E=sr(E,Te,Te>.22?3.61:2.31,j);let B=a.shake?Math.sin(Math.PI*q(.08,.47,a.burst)):0,Y=53+4*Ae+11*a.boost+8*a.pulse+7*B,ae=a.roll*.084,we=null;if(a.impact=1,a.aperture=0,a.shot=-1,a.photo)ue(a.photo.yaw,a.photo.pitch,a.photo.dist),a.photo.close&&(u.sub(o),e.portraitCenter(o),u.add(o),a.focusDistance=a.photo.dist,a.aperture=.91),Y=a.photo.fov,ae=0;else if(a.film!==null)[Y,ae,we]=f(a);else if(a.fp){u.copy(s),u.y+=1.14+.505*pe;let be=a.pitch+.125,me=ge+ph(ge,a.look)*pe;o.copy(u).add(Sn(Math.sin(me)*Math.cos(be),Math.sin(be),-Math.cos(me)*Math.cos(be))),Y+=12}else{b<1&&(b>0||a.speed>1.2||a.watch||a.rear>0)&&(b=Math.min(1,b+j/.48)),a.zoom>2.7&&(a.zoom=Math.min(a.zoom,z())),a.distanceZoom=Math.exp(sr(Math.log(a.distanceZoom),Math.log(a.zoom),14,j));let be=6.34-.88*a.dive-.39*oe+.47*Ae+1.02*a.boost+.64*B+3.66*E,me=a.distanceZoom*(be*xe+(3.57+.33*a.runView)*pe);Y+=pe*(1.5+2.6*a.runView);let Qe=(1-q(.027,1,Math.abs(a.orbitX)+Math.abs(a.orbitY)*.78))*(1-a.rear),Le=a.rear?q(2.7,18,z())*(1-q(.32,.754,Math.abs(a.glide))):0,Ve=a.look+a.orbitX+a.rear*(2.38+.283*Le),k=Ie(a.pitch+a.orbitY-.088*a.dive*Qe,-1.49,1.39),N=k+(-.297-.481*Le-k)*a.rear,K=me+a.rear*Math.max(0,(14.7+134*Le-me)*xe+pe*1.05),ve=(.5+.05*Ae+.018*oe+.17*a.dive)*(.29+.71*Qe);ue(Ve,N,K,(.075+.66*a.dive)*Qe*xe,ve*xe+.202*pe),a.rear>0&&(o.addScaledVector(h,-a.rear*(1.68+21*Le)*xe),ae*=1-.87*a.rear),a.viewYaw=Ve,a.viewAngle=N,a.viewDistance=K}let W=u.y,Be=pe>0&&Mn(s.x,s.z)&&!a.fp&&!a.photo?.close?T.surface.ground:i.ground;if(u.y=Math.max(u.y,Math.max(0,Be(u.x,u.z))+.67),!a.photo&&!a.fp&&a.film===null)for(let be=.1;be<1;be+=.1)c.lerpVectors(o,u,be),u.y+=Math.max(0,(Math.max(0,Be(c.x,c.z))+.47-c.y)/be);if(pe>0&&!a.fp&&!a.photo?.close){let be=q(.124,.49,a.photo?.pitch??a.viewAngle);o.y+=(u.y-W)*be*pe}if(Mn(s.x,s.z)&&a.film===null&&!a.fp){for(let be=.045;be<=1;be+=.035)if(c.lerpVectors(o,u,be),ym(c.x,c.y,c.z,pe)){u.lerpVectors(o,u,Math.max(.03,be-.046));break}}if(a.shake&&!a.photo&&a.impact>0){let be=.026*a.pulse+.006*a.boost+.048*B*B;u.y+=be*Math.sin(ne*87),u.x+=be*Math.sin(ne*77),a.cloud&&a.film===null&&(Y+=5.3*a.cloud.edge+2.7*a.cloud.light)}n.position.copy(u),n.lookAt(o),n.rotateZ(ae),we&&n.quaternion.multiply(we),n.fov=Y+(!we&&n.aspect<1?12:0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function ye(ne,j,ge){if(!a.photo){if(a.clock+=ne,a.timeFlow&&a.film===null&&ne>0&&(a.hour=Zi(a.hour+ne*Up*a.timeRate)),a.flight=vf(_,+a.light,8.36,ne),a.rear=vf(d,+(!a.fp&&a.film===null&&j.has("KeyX")),6.71,ne),a.film!==null)a.burst+=ne,H(ne);else{let ze=j.has("ShiftLeft")||j.has("ShiftRight")||j.has("Boost")||a.speed>125,Pe=Math.max(1,Math.ceil(ne*(ze?120:60)-1e-7));for(let Te=0;Te<Pe;Te++)a.burst+=ne/Pe,te(ne/Pe,j,ge,Math.min(7.59,.181/Math.max(.001,ne)))}let pe=Math.hypot(r.x,r.z),xe=Math.sin(a.heading)*r.x-Math.cos(a.heading)*r.z,Ae=a.film!==null?1:q(2,16,pe)*q(-.83,.07,xe/Math.max(.01,pe)),oe=a.gait.phase!=="air"?0:g||a.film!==null?Ae:Ae*q(7,126,pe);a.dive=a.flight*vf(x,oe,oe>x[0]?14.45:4.53,ne),a.hover=Ie(a.flight-a.dive)}i.cloudMotion?.advance(a),se(a.clock,a.photo?0:ne)}return U(0),Object.assign(a,{step:ye,jump:U,begin:L,stop:G,aim:J,swivel:$,safe:C,portrait:re,airway:O,restPose:D,zoomLimit:z,land:R,stroll:P,toggleSlow:T.toggleSlow})}var b0=new V(0,0,1),u_=`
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
}`,f_=`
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
}`;function d_(i,e,t){if(t>1)return[0,0,0,0];let n=i-t*.113,s=Ie(n/.36),r=-1.26+t*.48+1.51*s+Math.max(0,n-.197)**2*145,o=.71+q(.02,.238,n)*(3.34-t*.81),l=.22+q(.012,.218,n)*1.92+q(.19,.405,n)*3.65,h=q(0,.029,n)*(1-q(.19,.415,n))*(t?.613:.946);return[r,o,l*(1-.13*t),h]}function p_(){let i=new Uint8Array(65536),e=9327181;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new It(i,256,256,nn);return t.wrapS=t.wrapT=Ot,t.magFilter=pt,t.generateMipmaps=!0,t.minFilter=Yt,t.needsUpdate=!0,t}function m_(i){let e=new Bi(new Et(1,1,39,2),new nt({uniforms:i,side:gt,transparent:!0,forceSinglePass:!0,blending:Hi,depthWrite:!1,vertexShader:`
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
    }`}),24);return e.frustumCulled=!1,e.renderOrder=-1,e}function g_(){let i=new nt({uniforms:{phase:{value:0}},transparent:!0,depthWrite:!1,side:gt,blending:Hi,forceSinglePass:!0,vertexShader:`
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
     }`}),e=new tt(new Et(2,2,29,29),i);return e.frustumCulled=!1,e.renderOrder=1,e}function _f(i){let e=new di,t=new V,n=new Et(1,1,176,42),s={value:null},r={value:p_()},o={value:new V},l=g_();e.add(l);let h=Array.from({length:2},(c,u)=>{let f=new nt({uniforms:{plume:{value:new Je},flow:{value:0},layer:{value:u},sceneColor:s,turbulence:r,tint:o},vertexShader:u_,fragmentShader:f_,transparent:!0,depthWrite:!1,side:gt,forceSinglePass:!0}),a=new tt(n,f);return a.frustumCulled=!1,a.renderOrder=-5+u,u!==1&&a.add(m_(f.uniforms)),e.add(a),a});return i.add(e),i.userData.condensation={group:e,texture:s},function(u,f,a,p){let x=p?.speed||0,_=(p?.boost||0)*q(76,151,x);if(e.visible=a>=0&&a<.529&&!p?.fp&&!p?.photo?.hide,!!e.visible){o.value.set(.055,.591,1.83),l.visible=a<.412,l.visible&&(l.material.uniforms.phase.value=a/.412,l.position.z=-.63+a*6.45+Math.max(0,a-.135)**2*128,l.scale.setScalar(.831+a*22.4)),x>1?t.copy(p.v).normalize().negate():t.copy(b0).applyQuaternion(f),e.quaternion.setFromUnitVectors(b0,t),e.position.copy(u),e.position.y+=.9;for(let d=0;d<h.length;d++){let m=h[d],v=m.material.uniforms,b=d_(a,_,d);m.visible=b[3]>.001,v.plume.value.set(...b),v.flow.value=p.clock+d*.716}}}}var as=()=>new V,Xa={transparent:!0,depthTest:!0,depthWrite:!1,blending:Hi,side:gt,forceSinglePass:!0};function x_(i,e){let t=new Et(1,1,90,8),n=new nt({...Xa,uniforms:e,vertexShader:`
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
    }`}),s=new Bi(t,n,5);return s.frustumCulled=!1,i.add(s),s}function v_(i,e){let t=new Et(1,1,72,4),n=new nt({...Xa,uniforms:e,vertexShader:`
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
   }`}),s=new Bi(t,n,33);return s.visible=!1,s.frustumCulled=!1,i.add(s),s}function bf(i,e=!1){let n=e?12:14,s=121*n*2,r=new bt,o=new Vt(new Float32Array(3*s),3),l=[],h=[],c=new Float64Array(121*n),u=new Float64Array(121),f=new Float64Array(121),a=new Float64Array(n);for(let L=0;L<121;L++){let O=L/120;u[L]=.56+.74*q(.025,.4,O),f[L]=q(.02,.094,O)}for(let L=0;L<n;L++)for(let O=0;O<121;O++){let G=Math.sin(O/120*6.1+L);c[L*121+O]=.24+.53*G*G;let $=(L*121+O)*2;l.push(-1,O/120,L,1,O/120,L),O>0&&h.push($-2,$-1,$,$,$-1,$+1)}r.setAttribute("position",o),r.setAttribute("strip",new st(l,3)),r.setIndex(h);let p={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new V(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},x=x_(i,p),_=v_(i,p),d=new tt(r,new nt({...Xa,uniforms:p,...e?{defines:{CELADON:1},blending:qs,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));d.frustumCulled=!1,i.add(d);let m=new tt(new Et(1,1),new nt({...Xa,uniforms:p,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));m.frustumCulled=!1,i.add(m);let v=new bt,b=e?23:64,y=new Vt(new Float32Array(b*3),3),M=new Vt(new Float32Array(b),1);v.setAttribute("position",y),v.setAttribute("size",M);let S=new Qo(v,new nt({...Xa,uniforms:p,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));S.frustumCulled=!1,i.add(S);let g=[],w=as(),A=as(),E=as(),I=as(),C=as(),T=as(),R=as(),P=as(),D=as(),z=Array.from({length:b},(L,O)=>[O*.61803%1,Math.sin(O*124.25),Math.sin(O*85.2+.7),Math.sin(O*87.48)]),U=Array.from({length:121},as);return function(L,O,G,$,J,H,te,re=!0,ue=!1,se=null){let ye=se?.gait?.weight||0;ye>=.999&&(re=!1);let ne=1-ye,j=(se?.hover||0)*ne,ge=(se?.dive??J)*ne;if(p.form.value=J+(1-J)*q(0,.83,ye),_.visible=re&&p.form.value>.007&&p.form.value<.993,_.visible&&(_.position.copy(G.position),_.quaternion.copy(G.quaternion)),x.visible=re&&j>.015,d.visible=re&&(H>.008||ge>.06||J<.96),S.visible=re&&H>.32,m.visible=!1,x.visible&&(x.position.copy(G.position),p.still.value=j),p.clock.value=L,p.speed.value=.55*te+.45*H,!re){g.length=0;return}if(e||p.tint.value.set(...ue?[1.35,.58,.08]:[.018,.41,1.65]),!d.visible){g.length=0;return}let pe=G.quaternion;w.set(1,0,0).applyQuaternion(pe),A.set(0,1,0).applyQuaternion(pe),E.set(0,0,1).applyQuaternion(pe),I.copy(G.position).addScaledVector(E,.677-.371*ge).addScaledVector(A,-.037+1.054*ge);let xe=.22*(1-J)+.72*H+.19*te+.23*ge,Ae=$.position.distanceTo(G.position),oe=se?.film,ze=q(17,63,Ae);for(oe!=null&&(xe*=.52+.29*te,(se.shot===7||se.shot===8)&&(ze=Math.max(ze,q(30.8,31.49,oe))),[1,3,4,6,9,10,11,12].includes(se.shot)&&(xe*=se.shot===4?.26:.43)),p.strength.value=xe*ne,p.amp.value=e?.861:1,ge>.58&&ze>.02&&xe>.005&&(m.visible=!0,m.position.copy(G.position).addScaledVector(A,1).addScaledVector(E,-.4),m.scale.setScalar((1.4+Math.min(8,Ae*.097))*ze),m.quaternion.copy($.quaternion)),g.length&&g[0].p.distanceToSquared(I)>850&&(g.length=0),!g.length||g[0].t<L-1e-5?g.unshift({t:L,p:I.clone()}):g[0].p.copy(I);g.length>2&&g[g.length-2].t<L-.725;)g.pop();let Pe=0;for(let Te=2;Te<n;Te++)a[Te]=Te*2.39996-L*(1.9+Te*.088);for(let Te=0;Te<121;Te++){let B=Te/120,Y=B*(.372+.628*B),ae=L-Y*(.207+.125*ge+.182*te);for(;Pe+2<g.length&&g[Pe+1].t>ae;)Pe++;let we=g[Pe],W=g[Pe+1]||we;U[Te].lerpVectors(we.p,W.p,Ie((we.t-ae)/Math.max(we.t-W.t,.001))).addScaledVector(E,B*(1.96+1.35*ge)),U[Te].addScaledVector(w,.088*B*Math.sin(L*4.41-9*B)),U[Te].y+=.124*B*Math.sin(L*4.7-11*B)}for(let Te=0;Te<121;Te++){let B=Te/120;D.subVectors(U[Math.min(120,Te+1)],U[Math.max(0,Te-1)]).normalize(),T.subVectors($.position,U[Te]),P.crossVectors(D,T).normalize(),Te===0&&P.lengthSq()<.3&&P.copy(w),Te!==0&&P.dot(R)<0&&P.negate(),R.copy(P);let Y=p.speed.value*q(0,.051,B),ae=(.078+.174*ge+.072*H+.065*te)*(1+B*.96+ze*1.43)*(1+.109*Y*Math.sin(52*B-10*L));for(let we=0;we<n;we++){let W=we*121+Te,ot=W*2;if(C.copy(U[Te]),we>=2){let be=a[we]+B*(6.88+we*.913)+Math.sin(B*12-L*4+we)*.34,me=.73*Math.sin(21*B-L*6+we*1.321)+.26*Math.sin(15*B-L*3.1+we*7),Qe=ae*(.64+.118*we)*c[W]*(u[Te]+Y*f[Te]*(.71+.49*me)),Le=be+Y*(1.54*me+.053*we+3.76*B);C.addScaledVector(w,Qe*Math.sin(Le)).addScaledVector(A,Qe*Math.cos(Le))}let Be=we===0?ae*2.29:we===1?ae*(.508-.187*Y):we<4?ae*(.612-.19*Y):(we>9?ae*(.067+.114*Y):.008+.0135*H+.014*Y)*(1-B*.61);o.setXYZ(ot,C.x-Be*P.x,C.y-Be*P.y,C.z-Be*P.z),o.setXYZ(ot+1,C.x+Be*P.x,C.y+Be*P.y,C.z+Be*P.z)}}if(S.visible)for(let Te=0;Te<b;Te++){let[B,Y,ae,we]=z[Te],W=(B+L*(.7+H*.39+we*.21))%1,ot=W*120,Be=ot|0;C.lerpVectors(U[Be],U[Be+1],ot-Be);let be=(.44+.58*H+.46*te)*(.15+W*1.85);C.addScaledVector(w,Y*be).addScaledVector(A,ae*be+.33*W),y.setXYZ(Te,C.x,C.y,C.z),M.setX(Te,(.108+.078*we+.136*H)*Math.sin(W*Math.PI)*(.76+.48*Math.sin(Te+L*11)))}o.needsUpdate=y.needsUpdate=M.needsUpdate=!0}}var Pr=(i,e)=>Math.hypot(i.x-ti[e][1],i.z-ti[e][2]),mh=[["\u5F52\u4E91\u5DDD","\u957F\u6CB3\u51FA\u5CAB\u3000\u767D\u9E64\u76F8\u968F"],["\u7167\u82B1\u539F","\u8349\u8272\u8FDE\u5929\u3000\u82B1\u5F00\u5982\u7EC7"],["\u660E\u955C\u6E56","\u4E00\u6E56\u6674\u96EA\u3000\u5012\u6620\u5343\u5CF0"],["\u70DF\u841D\u6DA7","\u98DE\u7011\u4E09\u6298\u3000\u843D\u5165\u677E\u95F4"],["\u4E07\u4EDE\u96EA","\u4E91\u5F00\u96EA\u810A\u3000\u5C71\u63A5\u5929\u5149"],["\u5929\u5916\u5929","\u4E91\u6D77\u65E0\u57A0\u3000\u7FA4\u5CF0\u6D6E\u7389"],["\u6843\u6EAA\u6E21","\u77F3\u6865\u6A2A\u6C34\u3000\u82B1\u843D\u6E05\u6EAA"],["\u9752\u5C9A\u6CFD","\u5C71\u5C9A\u5165\u6C34\u3000\u78A7\u6CE2\u5343\u9877"],["\u6D41\u4E91\u95F4","\u7A7F\u4E91\u800C\u8FC7\u3000\u98CE\u8D77\u8863\u895F"],["\u65E0\u6DAF\u5883","\u5929\u5730\u8FBD\u8FDC\u3000\u968F\u5FC3\u800C\u5F80"]];function M0(){let i=-1,e=-1,t=0,n=-1,s={id:0,site:0,arrival:!1};function r(o,l,h){let c=h!==n,u=0,f=1/0,a=0,p=1/0;for(let y=0;y<ti.length;y++){let M=Pr(o,y);M<f&&(f=M,u=y),y!==5&&M<p&&(p=M,a=y)}let x=c?0:22;!c&&i>=0&&i<ti.length&&i!==5&&Pr(o,i)<p+x&&(a=i);let _=Pr(o,4)<850+(i===4?x:0)&&o.y>1100-(i===4?x:0),d=o.y>1340+(i===5?-x:x),m=o.y>835+(i===8||i===5?-x:x),v=p>1950+(i===9?-x:x),b=_?4:d?5:m?8:v?9:a;return b!==e&&(e=b,t=0),t+=l,s.arrival=!1,(c||b!==i&&t>=.158)&&(s.arrival=i!==-1,i=b),n=h,s.id=i,s.site=i<ti.length?i:u,s}return r}function w0(i,e,t,n,s=()=>{}){let r=!1,o=!1,l=!1,h=!1,c=()=>document.pointerLockElement===i,u=()=>matchMedia("(pointer:fine)").matches;function f(){o=!0,r=!1,l=!1,n()}function a(m=!1){if(m&&(o=!1),!(!m&&(!e.autoLock||o))&&!(!t()||!u()||!i.requestPointerLock||c()||r)){r=!0;try{i.requestPointerLock()?.then(()=>{r=!1},f)}catch{f()}}}function p(){c()&&(h=!1,s(!1),document.exitPointerLock())}function x(){l=l||c()||r,p()}function _(){t()&&(l&&a(!0),l=!1)}function d(){c()?(o=!0,l=!1,p()):a(!0)}return document.addEventListener("pointerlockchange",()=>{let m=c();if(m===h){n();return}h=m,s(m),m?(r=!1,o=!1,t()||x()):(o=!0,l=!1),n()}),document.addEventListener("pointerlockerror",f),{locked:c,toggle:d,suspend:x,restore:_,key:()=>a(),click(){e.autoLock&&a(!0)},preference(){o=!1,l=e.autoLock},get hint(){return c()?"\u9F20\u6807\u8F6C\u5411\u3000Esc \u91CA\u653E":e.autoLock&&i.requestPointerLock?"\u70B9\u51FB\u9501\u5B9A\u9F20\u6807":"\u5DE6\u952E\u62D6\u52A8\u8F6C\u5411"}}}function S0(i){let e=0,t=0,n="",s=0,r=0,o=0,l=()=>{e=t=s=r=o=0,n=""};function h(f,a,p=!1){if(!Number.isFinite(f+a)||!f&&!a)return;let x=i.photo?"photo":p?"orbit":"aim";n!==x&&(e=t=0,n=x),e+=f,t+=a;let _=Math.hypot(e,t);_>1.04&&(e*=1.04/_,t*=1.04/_)}function c(f,a,p,x,_){if(!Number.isFinite(f+a)||!f&&!a)return;let d=Math.hypot(f,a),m=p-s,v=m<40?Math.hypot(r,o):0;d>Math.max(183,v*5+67)&&(!s||m>93||d>317||Math.abs(f)>x*.29||Math.abs(a)>_*.31)||d>Math.max(812,x*.9)||(r=f,o=a,s=p,h(f*(i.watch?.0048:.0026),-a*(i.watch?.0039:.0021),i.watch))}function u(f){if(f<=0||!n)return;if(n==="photo"!=!!i.photo||i.film!==null){l();return}let a=Math.hypot(e,t);if(a<7e-6){e=t=0;return}let p=Math.min(.233,f*(n==="orbit"?8.25:7.16)),x=Math.min(1-Math.exp(-f*37),p/a),_=e*x,d=t*x;e-=_,t-=d,n==="orbit"?i.swivel(_,d):i.aim(_,d)}return{move:h,locked:c,tick:u,clear:l}}var y_={sun:'<circle cx="12" cy="12" r="4.8"/><path d="M12 1.6v2.7M12 19.7v2.7M1.6 12h2.7m15.4 0h2.7M4.65 4.65l1.9 1.9m10.9 10.9 1.9 1.9M4.65 19.35l1.9-1.9m10.9-10.9 1.9-1.9"/>',moon:'<path d="M11 2.6A9.47 9.47 0 1 0 21.4 14.1 8.2 8.2 0 0 1 11 2.6zM17.3 3.1v5m-2.5-2.5h5M21 9.8v.2"/>',dawn:'<path d="M2 16h20M5 19h8m2 0h4M6 16a6 6 0 0 1 12 0M12 3v3M4 7l1.9 1.9M20 7l-1.9 1.9"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.75 2.8 2.5 1.45 2.8-.75 2 3.5-2 2v2l2 2-2 3.5-2.8-.75-2.5 1.45L14 22h-4l-.75-2.8-2.5-1.45-2.8.75-2-3.5 2-2v-2l-2-2 2-3.5 2.8.75 2.5-1.45z"/>',alt:'<path d="M2 19L12 4l10 15H2zm6-9 4 3 4-3"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',play:'<path d="M5 3v18l15-9z" fill="currentColor" stroke-width=".7"/>',blade:'<g stroke-width=".65"><path fill="currentColor" d="M21.7 2.3 19 8 9.1 16.9l-2-2L16 5z"/><path stroke="#23768a" d="m8.4 15.6 11.5-11.5"/><path d="M3 21 8 16M5 12q2 5 7 7M3 11q-.2 3 3 5l2 2q2 3 5 3M4 19l1 1m2-2-1-1" stroke-width=".94"/><path d="M2 15Q5 3 15 3M9 23q10 .4 13-13"/></g>',light:'<path fill="currentColor" stroke-width=".5" d="M2 18Q9 4 19 5L11 13l9-5Q10 18 2 18M3 22l16-10Q12 20 3 22M2 14Q6 4 16 2Q9 5 2 14"/><path d="m18 4h5m-2.5-2.5v5" stroke-width=".8"/>'},rr=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+y_[i]+"</svg>";var Zn=i=>document.getElementById(i),gh=[1,3,10,30],T0=i=>Math.round(Zi(i)*60)%1440;function A0(i,e,t){i.timeFlow=e.timeFlow!==!1,i.timeRate=gh.includes(e.timeRate)?e.timeRate:1,!i.timeFlow&&Number.isFinite(e.hour)&&(i.hour=Zi(e.hour));let n=-1,s="",r=Zn("scrub");Zn("moments").innerHTML=mo.map(([a,p],x)=>'<button data-act="moment" data-moment="'+x+'" aria-label="'+p+" "+Ea(a)+'">'+p+"</button>").join("");let o=[...Zn("moments").children];function l(a=!1){let p=T0(i.hour);if(p===n&&!a)return;n=p;let x=Hc(p/60),_=Ea(i.hour);Zn("shichen").textContent=x,Zn("hour").textContent=_;let d=Ci(i.hour).y,m=d<-.052?"moon":d<.19?"dawn":"sun";m!==s&&(s=m,Zn("skyIcon").innerHTML=Zn("disk").innerHTML=rr(m)),a&&(Zn("dial").textContent=_,Zn("timeOfDay").textContent=x,Zn("setHours").textContent=x+"  "+_+"  \u203A",Zn("look").textContent=d<0?"\u671B\u6708":"\u671B\u65E5",Zn("passTime").textContent=i.timeFlow?"\u663C\u591C\u6D41\u8F6C":"\u5B9A\u683C\u5929\u65F6",Zn("flow").setAttribute("aria-pressed",String(i.timeFlow)),Zn("rate").textContent="\u4E00\u663C\u591C "+30/i.timeRate+" \u5206\u949F",Zn("rate").disabled=!i.timeFlow,r.value=p,r.setAttribute("aria-valuetext",x+" "+_),o.forEach((v,b)=>v.setAttribute("aria-pressed",String(p===T0(mo[b][0])))))}function h(a){i.hour=e.hour=Zi(a),l(!0)}function c(){let a=Ci(i.hour);a.y<0&&a.negate(),i.look=Math.atan2(a.x,-a.z)-.087,(!i.gait||i.gait.phase==="air")&&(i.heading=i.look),i.orbitX=i.orbitY=0,i.watch=!1,i.pitch=Math.asin(a.y)-.153-(i.fp?.125:0),i.auto=!1,i.speed=i.takeoff=i.boost=i.pulse=i.spin=i.roll=i.glide=0,i.v.set(0,0,0),i.burst=10,i.skim=0,i.restPose()}function u(){e.timeFlow=i.timeFlow=!i.timeFlow,e.hour=i.hour}function f(){e.timeRate=i.timeRate=gh[(gh.indexOf(i.timeRate)+1)%gh.length]}return r.oninput=()=>h(+r.value/60),r.onchange=t,{update:l,toggle:u,rate:f,look:c,advance:()=>h(kp(i.hour)),moment:a=>h(mo[a][0])}}var[E0,C0]=As(pn,0);function R0(i,e){let t,n,s,r,o,l,h,c,u,f,a,p,x,_=Ci(12),d;function m(T,R,P=n){let D=t.createBufferSource(),z=t.createBiquadFilter(),U=t.createGain();return D.buffer=s,D.loop=!0,z.type=T,z.frequency.value=R,U.gain.value=0,D.connect(z).connect(U).connect(P),D.start(0,Math.random()*2),[D,z,U]}function v(){t&&(n.gain.setTargetAtTime(i.muted?0:i.volume*.01,t.currentTime,.04),c.gain.setTargetAtTime(i.music?.78:0,t.currentTime,.2))}function b(){if(t){t.state==="suspended"&&t.resume();return}t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination),s=t.createBuffer(2,t.sampleRate*4,t.sampleRate);for(let T=0;T<2;T++){let R=s.getChannelData(T);for(let P=0;P<R.length;P++)R[P]=Math.random()*2-1}[r,l,o]=m("lowpass",500),u=m("bandpass",918)[2],f=m("bandpass",2270)[2],p=m("bandpass",247)[2],a=m("bandpass",1450)[2],x=t.createStereoPanner(),x.connect(n),c=t.createGain(),c.connect(n),v(),fetch(window.JIANYOU.assets["flight.mp3"]).then(T=>T.arrayBuffer()).then(T=>t.decodeAudioData(T)).then(T=>{h=t.createBufferSource(),h.buffer=T,h.loop=!0,h.connect(c),h.start()}).catch(()=>{})}function y(T,R,P,D,z=0,U=n){let L=t.currentTime+z,O=t.createOscillator(),G=t.createGain();O.frequency.setValueAtTime(T,L),O.frequency.exponentialRampToValueAtTime(R,L+P),O.connect(G).connect(U),G.gain.setValueAtTime(0,L),G.gain.linearRampToValueAtTime(D,L+.017),G.gain.exponentialRampToValueAtTime(1e-4,L+P),O.start(L),O.stop(L+P)}function M(T,R){let P=t.currentTime+T,[D,z,U]=m("lowpass",6400);z.frequency.setValueAtTime(6400,P),z.frequency.exponentialRampToValueAtTime(390,P+.165),z.frequency.exponentialRampToValueAtTime(85,P+.88),U.gain.setValueAtTime(0,P),U.gain.linearRampToValueAtTime(.45*R,P+.004),U.gain.exponentialRampToValueAtTime(.095*R,P+.094),U.gain.exponentialRampToValueAtTime(.001,P+.9),D.stop(P+.91),y(117,36,.46,.31*R,T),y(65,32,.95,.14*R,T+.05)}function S(T,R=!1){if(!(!t||i.muted))if(T==="change"){let P=t.currentTime;d?.gain.setTargetAtTime(0,P,.046),d=t.createGain(),d.connect(n);let[D,z,U]=m("bandpass",740,d);z.frequency.setValueAtTime(R?390:4130,P),z.frequency.exponentialRampToValueAtTime(R?4190:477,P+.49),U.gain.linearRampToValueAtTime(.226,P+.227),U.gain.exponentialRampToValueAtTime(1e-4,P+.827),D.stop(P+.85),(R?[523.25,783.99,1174.66,1567.98]:[1567.98,1174.66,783.99,523.25]).forEach((O,G)=>y(O,O*.998,1.17+G*.19,.033+G*.002,.087+G*.081,d)),R||y(3135.96,3131,1.23,.018,.423,d)}else if(T==="dash"){let P=t.currentTime,[D,z,U]=m("lowpass",1800);z.frequency.setValueAtTime(4700,P),z.frequency.exponentialRampToValueAtTime(90,P+.73),U.gain.setValueAtTime(0,P),U.gain.linearRampToValueAtTime(.49,P+.051),U.gain.exponentialRampToValueAtTime(.001,P+.81),D.stop(P+.86),y(157,63,.31,.18),M(.186,1),M(.347,.58)}else T==="visit"?[523,784,1174,1568].forEach((P,D)=>y(P,P*.998,2.1,.062-D*.011,.14*D)):y(659,660,.59,.032)}let g=[0,0];function w(T,R,P,D){if(!T||T.steps===g[R]||(g[R]=T.steps,D||T.weight<.85||T.phase!=="walk"))return;let z=t.currentTime,U=t.createStereoPanner(),L=P.look+P.orbitX,O=(T.x-P.p.x)*Math.cos(L)+(T.z-P.p.z)*Math.sin(L);U.pan.value=Math.tanh(.42*O+.062*T.stepSide),U.connect(n);let G=T.impact>.56,$=T.stone,J=T.y>884,H=(R?.39:1)*(G?1.47:.86+.33*T.run)*(.92+.16*Math.random()),te=.91+.147*Math.random()+.034*T.stepSide;function re(ue,se,ye,ne,j,ge="bandpass"){let[pe,xe,Ae]=m(ge,se*te,U),oe=z+ue,ze=oe+ne;xe.Q.value=.71,xe.frequency.exponentialRampToValueAtTime(se*te*.57,ze),Ae.gain.setValueAtTime(0,oe),Ae.gain.linearRampToValueAtTime(H*ye,oe+j),Ae.gain.exponentialRampToValueAtTime(1e-4,ze),pe.stop(ze+.008)}re(0,$?751:417,$?.29:.25,.132,.008,"lowpass"),re(.021,$?2680:J?1550:3110,$?.071:J?.114:.057,J?.242:.143,.013),re(.062-.022*T.run,$?1205:J?1910:2340,$?.043:.061,$?.083:.189,$?.006:.026),$?y(154*te,63,.113,.044*H,.002,U):G&&y(101,42,.196,.049*H,.003,U)}let A=4,E=0,I=0;function C(T,R,P){if(!t)return;let D=T.clock,{x:z,y:U,z:L}=T.p,O=P||i.muted;w(T.gait,0,T,O),w(T.escort?.gait,1,T,O||!T.escort.active);let G=P?0:Math.hypot(T.v.x,T.v.z),$=G>6&&!T.gait.weight?tf(e,z,U,L,G,T.boost):null,J=$?$.wet*$.force:0,H=$?$.force*(1-$.wet)*(.27+.73*$.petal):0,te=.83+.12*Math.sin(D*37)+.05*Math.sin(D*76);a.gain.setTargetAtTime(H*te*.078,t.currentTime,.074),f.gain.setTargetAtTime(J*(.11+.087*T.boost),t.currentTime,.102);let re=0;if(!P&&Mn(z,L)){let ye=Math.hypot(E0-z,C0-L,Xn+5-U),ne=T.look+T.orbitX,j=((E0-z)*Math.cos(ne)+(C0-L)*Math.sin(ne))/Math.max(1,ye);x.pan.setTargetAtTime(.87*j,t.currentTime,.093);let ge=.032*(1-q(8,53,ye));if(ge>.004&&D>E&&!i.muted){E=D+5.3+5.2*Math.random();let pe=Math.random()<.45?1174.65:1567.98;y(pe,pe*.997,2.4,ge,0,x),y(pe*2.617,pe*2.61,.8,ge*.135,.015,x),y(pe*1.333,pe*1.329,1.68,ge*.48,.29,x)}re=(1-q(3,12,Math.abs(Nn(z,L))))*(1-q(9,16,Math.abs(Qt(z,L))))*(1-q(7,12,U))}p.gain.setTargetAtTime(re*q(.5,33,T.speed)*(.23+.24*T.boost),t.currentTime,.062),u.gain.setTargetAtTime(P?0:.204*Lm(T.p),t.currentTime,.23);let ue=T.cloud,se=ue?.wind||0;if(ue&&I!==ue.crossings&&(I=ue.crossings,!P&&!i.muted&&ue.age<.24)){let ye=ue.strength,[ne,j,ge]=m("bandpass",670),pe=t.currentTime;j.frequency.setValueAtTime(590,pe),j.frequency.exponentialRampToValueAtTime(5230,pe+.39),ge.gain.setValueAtTime(0,pe),ge.gain.linearRampToValueAtTime(.266*ye,pe+.079),ge.gain.exponentialRampToValueAtTime(1e-4,pe+1.59),ne.stop(pe+1.6),y(128,42,.49,.15*ye);for(let[xe,Ae]of[659.26,987.77,1318.51,1975.53].entries())y(Ae,Ae*1.001,2.3,.029*ye,.058+xe*.077)}if(o.gain.setTargetAtTime(P?.003:.037+.012*Math.sin(D*.85)+Math.min(.13,T.speed*.002)+.239*T.boost+.236*se,t.currentTime,.12),l.frequency.setTargetAtTime((390+Math.min(977,T.speed*6)+Math.sin(D*3)*88)*(1-.63*se)+781*(ue?.light||0),t.currentTime,.108),!P&&!i.muted&&D>A&&T.p.y<500&&T.speed<42)if(Ci(T.hour,_).y<-.063){if(A=D+5+7*Math.random(),U-e.ground(z,L)<22&&T.speed<11){let ne=2140+Math.random()*540;for(let j=0;j<4;j++)y(ne,ne*.965,.069,.0037,j*.088)}}else A=D+6+13*Math.random(),y(2100,3700,.179,.011),y(3200,1700,.228,.008,.13),y(2330,3e3,.18,.006,.46)}return{start:b,sync:v,cue:S,update:C,suspend:()=>t?.suspend(),resume:()=>t?.resume()}}var qe=i=>document.getElementById(i),I0="jianyou-sky-1",gn=(i,e)=>{let t=qe(i);t.hidden!==e&&(t.hidden=e)},Rt=(i,e)=>{qe(i).textContent!==String(e)&&(qe(i).textContent=e)},__=[["\u79FB\u52A8","\u5DE6\u4FA7\u6447\u6746"],["\u8F6C\u5411\u4FEF\u4EF0","\u5355\u6307\u62D6\u52A8\u7A7A\u767D\u5904"],["\u4FDD\u6301\u822A\u5411\u73AF\u89C6","\u53CC\u6307\u540C\u5411\u62D6\u52A8"],["\u955C\u5934\u8FDC\u8FD1","\u53CC\u6307\u634F\u5408\u6216\u5F20\u5F00"],["\u843D\u5730 / \u8D77\u98DE","\u8F7B\u70B9\u843D / \u98DE"],["\u4E0A\u5347 / \u4E0B\u964D","\u6309\u4F4F\u5347 / \u964D"],["\u5207\u6362\u6162\u8D70","\u843D\u5730\u540E\u8F7B\u70B9\u6162"],["\u51B2\u523A / \u5954\u8DD1","\u6309\u4F4F\u51B2 / \u8DD1"],["\u5FA1\u5251 / \u9041\u5149","\u8F7B\u70B9\u5F62\u6001\u56FE\u6807"],["\u76F4\u8EAB\u60AC\u6D6E","\u9041\u5149\u65F6\u677E\u5F00\u6447\u6746"],["\u5929\u65F6","\u8F7B\u70B9\u65F6\u8FB0"],["\u5C71\u6CB3\u56FE","\u8F7B\u70B9\u5730\u540D"],["\u7559\u5F71 / \u4EBA\u50CF","\u8F7B\u70B9\u76F8\u673A\u540E\u9009\u4EBA\u50CF"]],b_=[["\u524D\u540E\u5DE6\u53F3","W A S D"],["\u8F6C\u5411\u4FEF\u4EF0","\u79FB\u52A8\u9F20\u6807 / \u65B9\u5411\u952E"],["\u73AF\u89C6 / \u56DE\u671B","\u53F3\u952E\u62D6\u52A8 / \u6309\u4F4F X"],["\u4E0A\u5347 / \u4E0B\u964D","\u7A7A\u683C / C"],["\u843D\u5730 / \u8D77\u98DE","Z / \u7A7A\u683C"],["\u5207\u6362\u6162\u8D70","\u843D\u5730\u540E\u6309 Ctrl"],["\u51B2\u523A / \u5954\u8DD1","\u6309\u4F4F Shift"],["\u5FA1\u5251 / \u9041\u5149","Q"],["\u81EA\u52A8\u524D\u884C / \u540C\u884C","R / E"],["\u5C71\u6CB3\u56FE / \u4F34\u98DE","M / T"],["\u955C\u5934\u8FDC\u8FD1 / \u89C6\u89D2","\u6EDA\u8F6E / V"],["\u7559\u5F71 / \u9690\u85CF\u754C\u9762","P / H"],["\u7559\u5F71\u65F6\u5207\u6362\u4EBA\u50CF","Q"],["\u58F0\u97F3 / \u5168\u5C4F","K / F"],["\u5929\u65F6 / \u5FEB\u5207","Y / G"],["\u9501\u5B9A / \u91CA\u653E\u9F20\u6807","\u5355\u51FB / Esc\u3000\u5207\u6362 L"]];function P0(i,e,t,n){let s={autoLock:!0,music:!0,shake:!0,volume:63,muted:!1,quality:matchMedia("(pointer:coarse)").matches?0:1,visits:[0],paired:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(I0)))}catch{}e.found=new Set(s.visits),e.gold=!!s.gold,e.paired=s.paired,e.shake=s.shake;let r=new Set,o={x:0,y:0},l=R0(s,i),h=new Map,c=0;function u(B){e.photo?e.photo.fov=Ie(e.photo.fov*B,e.photo.close?13:18,94):e.zoom=Ie(e.zoom*B,.59,e.zoomLimit())}function f(){let[B,Y]=h.values();return B&&Y?Math.hypot(B.x-Y.x,B.y-Y.y):0}let a=null,p="",x=!1,_=!1,d=!1,m=0,v=performance.now(),b,y=null,M=null,S=()=>{s.visits=[...e.found];try{localStorage.setItem(I0,JSON.stringify(s))}catch{}},g=M0(),w=()=>matchMedia("(pointer:coarse)").matches||innerWidth<=690,A=document.querySelector('[data-hold="Boost"]'),E=document.querySelector('[data-hold="KeyC"]'),I=document.querySelector('[data-hold="Space"]'),C="",T=null,R=!1;e.message=B=>$(w()?B.replace("\u6309\u7A7A\u683C","\u8F7B\u70B9\u300C\u98DE\u300D").replace("\u518D\u6B21\u6309 Z","\u8F7B\u70B9\u300C\u505C\u300D"):B);function P(){let{phase:B,slow:Y}=e.gait;if(B===C&&T===e.light&&R===Y)return;let ae=B==="walk",we=B==="touch"||B==="land",W=B==="rise",ot=e.light?"\u9041\u5149":"\u5FA1\u5251";!ae&&(C==="walk"||C==="land"||C==="touch")&&qe("message").classList.remove("on"),ae&&C!=="walk"&&$(w()?"\u8F7B\u70B9\u300C\u6162\u300D\u5207\u6362\u6162\u8D70\u3000\u6309\u4F4F\u300C\u8DD1\u300D\u5954\u8DD1":"Ctrl \u6162\u8D70\u3000Shift \u5954\u8DD1\u3000\u7A7A\u683C\u8D77\u98DE",2350),C=B,T=e.light,R=Y,Rt("styleName",ae?Y?"\u6162\u8D70":"\u6B65\u884C":we?"\u843D\u5730":W?"\u8D77\u98DE":ot),qe("form").innerHTML=rr(e.light?"light":"blade"),qe("mode").title=ae?"\u8D77\u98DE\u65B9\u5F0F \xB7 "+ot+"\u3000Q \u5207\u6362":"\u5207\u6362\u98DE\u884C\u65B9\u5F0F  Q",qe("mode").setAttribute("aria-label",qe("mode").title);let Be=qe("landTouch");Be.dataset.act=ae?"slow":"land",Be.setAttribute("aria-label",ae?"\u6162\u8D70":we?"\u53D6\u6D88\u843D\u5730":"\u843D\u5730\u884C\u8D70"),ae?Be.setAttribute("aria-pressed",String(Y)):Be.removeAttribute("aria-pressed"),Rt("landTouch",ae?"\u6162":we?"\u505C":"\u843D"),A.textContent=ae?"\u8DD1":"\u51B2",A.setAttribute("aria-label",ae?"\u5954\u8DD1":"\u51B2\u523A"),I.textContent=ae?"\u98DE":"\u5347",I.setAttribute("aria-label",ae?"\u8D77\u98DE":"\u4E0A\u5347"),gn("landTouch",W),E.hidden=ae,qe("hud").classList.toggle("walking",ae),qe("message").classList.toggle("groundNote",ae),Rt("resume",ae?"\u7EE7\u7EED\u884C\u8D70":"\u7EE7\u7EED\u98DE\u884C"),Rt("auto",ae?"\u81EA\u52A8\u884C\u8D70\u3000R":"\u4E58\u98CE\u524D\u884C\u3000R"),gn("auto",!e.auto),qe("stepsHint").innerHTML=ae?'<kbd>W A S D</kbd> \u884C\u8D70\u3000<button data-act="slow"><kbd>Ctrl</kbd> '+(Y?"\u6062\u590D\u6B65\u884C":"\u6162\u8D70")+"</button>\u3000<kbd>Shift</kbd> \u5954\u8DD1\u3000<kbd>\u7A7A\u683C</kbd> "+ot+"\u8D77\u98DE":'<kbd>W A S D</kbd> \u98DE\u884C\u3000<kbd>\u7A7A\u683C</kbd> \u5347\u3000<kbd>C</kbd> \u964D\u3000<kbd>Shift</kbd> \u51B2\u523A\u3000<button data-act="land"><kbd>Z</kbd> '+(we?"\u53D6\u6D88":"\u843D\u5730")+"</button>",O()}let D=A0(e,s,S),z=()=>!p&&!e.photo&&e.film===null,U=S0(e),L=w0(t,s,z,O,B=>{U.clear(),B||(y=null,e.watch=!1)});function O(){qe("tips").lastElementChild.innerHTML="<i>"+rr("mouse")+"</i> "+L.hint+"\u3000\u53F3\u952E\u73AF\u89C6\u3000<kbd>Q</kbd> "+(e.light?"\u5FA1\u5251":"\u9041\u5149")+"\u3000<kbd>M</kbd> \u5C71\u6CB3\u56FE",t.style.cursor=s.autoLock&&!e.photo?"crosshair":"grab"}function G(B){if(x||!z())return;let Y=qe("arrival");Rt("zoneName",mh[B][0]),Rt("verse",mh[B][1]),Y.hidden=!0,Y.offsetWidth,Y.hidden=!1}qe("arrival").onanimationend=B=>{B.target===qe("arrival")&&gn("arrival",!0)};function $(B,Y=1860){x||(Rt("message",B),qe("message").classList.add("on"),clearTimeout(b),b=setTimeout(()=>qe("message").classList.remove("on"),Y))}function J(){U.clear(),r.clear(),y=null,M=null,e.watch=!1,h.clear(),c=0,o.x=o.y=0,qe("joy").firstElementChild.style.transform=""}function H(){qe("portrait").textContent=e.photo?.close?"\u5168\u666F":"\u4EBA\u50CF",gn("hud",!!p||x||e.film!==null||!!e.photo),gn("panel",!p),gn("menu",p!=="menu"),gn("map",p!=="map"),gn("hours",p!=="hours"),qe("panel").classList.toggle("preview",p==="hours"),z()||(gn("arrival",!0),L.suspend()),x&&gn("arrival",!0),D.update(!0),gn("cinema",e.film===null||!!p||x),gn("photo",!e.photo||x||!!p),gn("auto",!e.auto),qe("sound").innerHTML=rr(s.muted?"mute":"sound"),P(),Rt("quality",["\u6D41\u7545","\u7CBE\u7EC6","\u6781\u81F4"][s.quality]+"  \u203A"),Rt("shake",s.shake?"\u5F00":"\u5173"),Rt("music",s.music?"\u5F00":"\u5173"),Rt("friend",e.paired?"\u7ED3\u4F34":"\u72EC\u884C"),Rt("fp",e.fp?"\u7B2C\u4E00\u4EBA\u79F0":"\u8DDF\u968F"),Rt("gold",e.found.size<8?"\u516B\u666F\u89E3\u9501\u91D1\u8272":e.gold?"\u91D1\u8272":"\u51B0\u84DD"),Rt("pause",_?"\u7EE7\u7EED":"\u6682\u505C"),Rt("lock",s.autoLock?"\u5F00":"\u5173"),O(),qe("volume").value=s.volume,(x||p||e.film!==null||e.photo)&&qe("message").classList.remove("on"),qe("filmbar").classList.remove("hide"),l.sync()}function te(){if(d)return;let B=qe("scroll").getContext("2d"),Y=B.createImageData(768,768),ae=[86,131,116],we=[235,227,199],W=[22,66,81],ot=[78,14,12];for(let Be=0;Be<768**2;Be++){let be=(Be%768-384)*12,me=(Math.floor(Be/768)-384)*12,Qe=i.height(be,me);if(Qe<0)for(let Le=0;Le<3;Le++)Y.data[4*Be+Le]=W[Le]+Qe*.22;else{let Le=Ie((Qe/1480)**.6),k=1+Ie((i.height(be+12,me+12)-i.height(be-12,me-12))/61,-.59,.49)-i.forest(be,me)*.33,N=i.flower(be,me),K=Qe/113%1<.04?17:0;for(let ve=0;ve<3;ve++)Y.data[4*Be+ve]=(ae[ve]*(1-Le)+we[ve]*Le)*k+N*ot[ve]+K}Y.data[4*Be+3]=255}B.putImageData(Y,0,0),d=!0}function re(){te(),qe("player").style.cssText="left:"+Ie(50+e.p.x/92.16,1,99)+"%;top:"+Ie(50+e.p.z/92.16,1,99)+"%;transform:rotate("+e.heading+"rad)",qe("pins").innerHTML=ti.map((B,Y)=>'<button style="left:'+(50+B[1]/92.16)+"%;top:"+(50+B[2]/92.16)+'%" data-index="'+Y+'" title="'+B[0]+'">'+(Y+1)+"</button>").join(""),qe("list").innerHTML=ti.map((B,Y)=>'<button data-index="'+Y+'"><span>'+(e.found.has(Y)?"\u2713":"0"+(Y+1))+"</span>"+B[0]+"</button>").join(""),Rt("count","\u5DF2\u6E38\u5386 "+e.found.size+" / 8\u3000"+(e.found.size<8?"\u96C6\u9F50\u516B\u666F\u89E3\u9501\u91D1\u8272\u5C3E\u8FF9":"\u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501")),ue(m)}function ue(B){if(m=B,gn("airways",B!==5),gn("maptip",B===5),gn("stroll",B===5),Rt("maptip","\u8F7B\u70B9\u5730\u56FE\u7A7A\u767D\u5904\u53EF\u81EA\u9009\u843D\u70B9"),B!==-2&&(a=null,qe("customPin")?.remove()),document.querySelectorAll("[data-index]").forEach(Y=>Y.classList.toggle("active",+Y.dataset.index===B)),B===-2){Rt("desc","\u81EA\u9009\u843D\u70B9\u3000"+Math.round(Math.hypot(a[1]-e.p.x,a[2]-e.p.z))+" m"),Rt("mark","\u6E05\u9664\u9009\u70B9");return}Rt("desc",ti[B][6]+"\u3000"+Math.round(Pr(e.p,B))+" m"),Rt("mark",e.mark===B?"\u53D6\u6D88\u6307\u5F15":"\u6307\u5F15")}qe("pins").addEventListener("click",B=>{if(B.target!==qe("pins"))return;let Y=qe("chart").getBoundingClientRect(),ae=Ie((B.clientX-Y.left)/Y.width),we=Ie((B.clientY-Y.top)/Y.height);a=["\u968F\u5FC3\u6E38",9216*(ae-.5),9216*(we-.5),-58,e.look,-.2],qe("customPin")?.remove();let W=document.createElement("span");W.id="customPin",W.style.cssText="left:"+ae*100+"%;top:"+we*100+"%",qe("pins").appendChild(W),ue(-2)});function se(){e.film!==null&&e.stop(),_=!1,p="",x=!1,H(),L.restore()}function ye(B,Y){switch(v=performance.now(),l.start(),B!=="mode"&&l.cue("select"),B){case"hours":e.film!==null&&se(),e.photo=null,x=!1,J(),p=p==="hours"?"":"hours";break;case"flow":D.toggle();break;case"rate":D.rate();break;case"moment":D.moment(+Y.dataset.moment);break;case"look":D.look();break;case"next":if(e.film!==null)return;D.advance(),p||$(Hc(e.hour)+"\u3000"+Ea(e.hour),1260);break;case"lock":s.autoLock=!s.autoLock,L.preference();break;case"menu":case"map":B==="map"&&e.film!==null&&se(),B==="map"&&(e.photo=null),p=p===B?"":B,x=!1,J(),p==="map"&&(m=e.mark>=0?e.mark:oe,a=null,re());break;case"back":p?p="":e.photo?e.photo=null:x?x=!1:e.film!==null?se():p="menu",J();break;case"mark":if(m===-2){ue(oe);break}e.mark=e.mark===m?-1:m,p="";break;case"slow":e.toggleSlow()&&(P(),$(e.gait.slow?"\u6162\u8D70":"\u6062\u590D\u6B65\u884C",940));break;case"land":e.film!==null&&se(),e.land();break;case"stroll":if(!e.stroll(m,a)){Rt("maptip","\u6B64\u5904\u96BE\u4EE5\u843D\u811A\uFF0C\u8BF7\u9009\u66F4\u5E73\u7F13\u7684\u5CB8\u8FB9");return}p="",J(),e.mark=-1;break;case"go":e.jump(m,a),p="",J(),e.mark=-1;break;case"skim":case"rise":{e.airway(B),p="",J(),e.mark=-1;let ae=matchMedia("(pointer:coarse)").matches;$(B==="skim"?ae?"\u6309\u4F4F\u300C\u51B2\u300D\u63A0\u8FC7\u4E91\u6D77":"\u6309\u4F4F Shift \u63A0\u4E91\u3000\u6309\u4F4F X \u56DE\u671B":ae?"\u6309\u4F4F\u300C\u5347\u300D\u548C\u300C\u51B2\u300D\u7A7F\u4E91":"\u6309\u4F4F\u7A7A\u683C\u548C Shift \u7A7F\u4E91",2560);break}case"tour":if(e.film!==null&&!p){se();return}p="",x=!1,_=!1,J(),e.begin();break;case"pause":e.film!==null&&(_=!_);break;case"take":se();break;case"mode":e.film!==null&&se(),e.light=!e.light,l.cue("change",e.light),e.gait.phase==="walk"&&$("\u8D77\u98DE\u65B9\u5F0F\u3000"+(e.light?"\u9041\u5149":"\u5FA1\u5251"),1240);break;case"photo":if(e.film!==null&&se(),e.photo)e.photo=null;else{let ae=e.rear>.001&&!e.fp,we=e.gait.phase==="walk";e.fp=!1,x=!1,e.photo={yaw:ae?e.viewYaw:e.look+e.orbitX,pitch:ae?e.viewAngle:e.pitch+e.orbitY,dist:ae?e.viewDistance:we?(3.57+.33*e.runView)*e.distanceZoom:6*e.zoom,footOffset:.202*e.gait.weight,fov:we?54.5+2.6*e.runView:49,hide:!1}}J();break;case"portrait":e.portrait();break;case"model":e.photo&&(e.photo.hide=!e.photo.hide);break;case"save":{let ae=document.createElement("a");ae.download="\u5251\u6E38-"+qe("loc").textContent+"-"+Date.now()+".png",ae.href=t.toDataURL("image/png"),ae.click(),$("\u5DF2\u4FDD\u5B58\u7559\u5F71");break}case"audio":s.muted=!s.muted;break;case"auto":e.auto=!e.auto;break;case"quality":s.quality=(s.quality+1)%3,n(s.quality);break;case"shake":e.shake=s.shake=!s.shake;break;case"friend":e.paired=s.paired=!e.paired;break;case"fp":e.fp=!e.fp;break;case"music":s.music=!s.music;break;case"gold":e.found.size===8&&(e.gold=s.gold=!e.gold);break;case"hide":x=!x;break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>$("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break}H(),S(),L.restore(),["go","land","stroll","mode","auto","fp","take","rise","skim"].includes(B)&&!y&&!e.watch&&L.key()}document.querySelectorAll("[data-icon]").forEach(B=>B.innerHTML=rr(B.dataset.icon)),qe("controls").innerHTML=(matchMedia("(pointer:coarse)").matches?__:b_).map(([B,Y])=>"<div><span>"+B+"</span><b>"+Y+"</b></div>").join(""),qe("volume").oninput=B=>{s.volume=+B.target.value,s.muted=!1,qe("sound").innerHTML=rr("sound"),l.sync(),S()};let ne=new WeakMap,j=new Map;document.addEventListener("pointerdown",B=>{if(B.pointerType!=="touch")return;let Y=B.target.closest("button[data-act],button[data-index]");Y&&j.set(B.pointerId,{el:Y,x:B.clientX,y:B.clientY,time:B.timeStamp,id:B.pointerId})}),document.addEventListener("pointercancel",B=>j.delete(B.pointerId)),document.addEventListener("pointermove",B=>{let Y=j.get(B.pointerId);Y&&Math.hypot(Y.x-B.clientX,Y.y-B.clientY)>12&&j.delete(Y.id)}),document.addEventListener("pointerup",B=>{let Y=j.get(B.pointerId);if(j.delete(B.pointerId),!Y||B.timeStamp-Y.time>610||Math.hypot(Y.x-B.clientX,Y.y-B.clientY)>12)return;let ae=Y.el;ne.set(ae,Y),setTimeout(()=>{Y.delivered||ne.get(ae)!==Y||!ae.contains(document.elementFromPoint(Y.x,Y.y))||(Y.replayed=!0,ae.click())},96)}),document.addEventListener("click",B=>{let Y=B.target.closest("button"),ae=Y&&ne.get(Y);if(ae&&B.isTrusted&&B.detail&&B.timeStamp-ae.time<1100&&B.pointerType!=="mouse"&&(!B.pointerId||B.pointerId===ae.id)){if(ae.replayed)return;ae.delivered=!0}Y&&(Y.blur(),Y.dataset.act&&ye(Y.dataset.act,Y),Y.dataset.index!==void 0&&ue(+Y.dataset.index)),B.target===qe("panel")&&ye("back")});let ge={KeyZ:"land",KeyY:"hours",KeyG:"next",KeyT:"tour",KeyM:"map",Escape:"back",KeyP:"photo",KeyF:"full",KeyK:"audio",KeyR:"auto",KeyE:"friend",KeyQ:"mode",KeyV:"fp",KeyH:"hide",KeyB:"pause"},pe="KeyW KeyS KeyA KeyD Space ShiftLeft ShiftRight ControlLeft ControlRight KeyC KeyX ArrowUp ArrowDown ArrowLeft ArrowRight".split(" ");window.addEventListener("keydown",B=>{let Y=B.code,ae=Y==="ControlLeft"||Y==="ControlRight";if(!(B.altKey||B.metaKey||B.ctrlKey&&!ae&&!(z()&&e.gait.phase==="walk"&&pe.includes(Y)))&&!(B.target.type==="range"&&(Y.startsWith("Arrow")||Y==="Home"||Y==="End"))){if(Y==="KeyL"&&z()){B.preventDefault(),B.repeat||L.toggle();return}if(!(!pe.includes(Y)&&!ge[Y]&&Y!=="Enter")&&(B.preventDefault(),!B.repeat&&(l.start(),!(p&&!["Escape","KeyM","KeyK","KeyY"].includes(Y)&&!(p==="hours"&&Y==="KeyG"))))){if(e.photo){Y==="Enter"&&ye("save"),["KeyP","KeyH","KeyK","Escape","KeyF","KeyM"].includes(Y)&&ye(ge[Y]),Y==="KeyV"&&ye("model"),Y==="KeyQ"&&ye("portrait");return}if(pe.includes(Y)){if(e.film!==null&&se(),!y&&!e.watch&&L.key(),ae&&e.gait.phase==="walk"){ye("slow");return}Y==="KeyS"&&(e.auto=!1,gn("auto",!0)),Y==="Space"&&e.gait.phase==="walk"&&e.land(),r.add(Y)}else ge[Y]&&ye(ge[Y])}}}),window.addEventListener("keyup",B=>r.delete(B.code)),window.addEventListener("blur",()=>{J(),L.suspend()}),document.addEventListener("visibilitychange",()=>{J(),document.hidden?l.suspend():l.resume()}),t.addEventListener("pointerdown",B=>{if(l.start(),v=performance.now(),e.film!==null){qe("filmbar").classList.remove("hide");return}B.pointerType==="mouse"&&B.button===0&&!e.photo&&L.click(),B.pointerType!=="mouse"&&t.setPointerCapture(B.pointerId);let Y=!e.photo&&!e.fp&&B.button===2;e.watch=Y,Y&&(U.clear(),e.recenter=!1),y={id:B.pointerId,x:B.clientX,y:B.clientY,side:Y},B.pointerType==="touch"&&(h.set(B.pointerId,y),c=f(),h.size>1&&!e.photo&&!e.fp&&(e.watch=!0,e.recenter=!1))}),window.addEventListener("pointermove",B=>{if(e.film!==null&&(v=performance.now(),qe("filmbar").classList.remove("hide")),L.locked()){if(!z())return;U.locked(B.movementX,B.movementY,B.timeStamp,innerWidth,innerHeight);return}if(h.size>=2&&h.has(B.pointerId)){let Y=h.get(B.pointerId);e.watch&&U.move((B.clientX-Y.x)*.00421,(Y.y-B.clientY)*.00348,!0),Y.x=B.clientX,Y.y=B.clientY;let ae=f();ae>6&&c>6&&u(c/ae),c=ae;return}if(y&&y.id===B.pointerId){let Y=B.pointerType==="touch"?.0056:.0038;y.side?U.move((B.clientX-y.x)*.00625,(y.y-B.clientY)*.00481,!0):U.move((B.clientX-y.x)*Y,(y.y-B.clientY)*Y*.82),y.x=B.clientX,y.y=B.clientY}if(M&&M.id===B.pointerId){let Y=B.clientX-M.x,ae=B.clientY-M.y,we=Math.max(37,Math.hypot(Y,ae));o.x=Y/we,o.y=-ae/we,qe("joy").firstElementChild.style.transform="translate("+o.x*37+"px,"+-o.y*37+"px)"}});for(let B of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(B,Y=>{h.delete(Y.pointerId)&&h.size<2&&(e.watch=!1,c=0),y?.id===Y.pointerId&&(y=h.values().next().value||null,e.watch=!1),M?.id===Y.pointerId&&(M=null,o.x=o.y=0,qe("joy").firstElementChild.style.transform=""),Y.target.dataset?.hold&&r.delete(Y.target.dataset.hold)});qe("joy").onpointerdown=B=>{qe("joy").setPointerCapture(B.pointerId),M={id:B.pointerId,x:B.clientX,y:B.clientY},l.start()},document.querySelectorAll("[data-hold]").forEach(B=>B.onpointerdown=Y=>{l.start(),B.setPointerCapture(Y.pointerId),B.onlostpointercapture=()=>r.delete(B.dataset.hold),B.dataset.hold==="Space"&&e.gait.phase==="walk"&&e.land(),r.add(B.dataset.hold)}),t.onwheel=B=>{u(Math.exp(Ie(B.deltaY,-333,333)*92e-5))},t.oncontextmenu=B=>B.preventDefault(),t.ondblclick=B=>{B.button===0&&!s.autoLock&&z()&&!L.locked()&&L.toggle()};let xe=0,Ae="",oe=0,ze=0,Pe=10;for(let B=-72;B<144;B++){let Y=B*20;Ae+='<i style="left:'+Y+"px;height:"+(B%3===0?9:4)+'px"></i>',B%9===0&&(Ae+='<b style="left:'+Y+'px">'+["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][(B/9+8)%8]+"</b>")}qe("ticks").innerHTML=Ae,qe("ticks").style.width="4320px";function Te(B){let Y=performance.now();if(l.update(e,B,!!p||_||!!e.photo),p||e.photo)return;if(e.burst<Pe&&e.burst<.08&&!_&&l.cue("dash"),Pe=e.burst,e.film!==null){let me=Math.floor(e.film);Rt("time","00:"+String(Math.min(59,me)).padStart(2,"0")+" / 01:00"),qe("filmbar").firstElementChild.style.width=e.film/60*100+"%",qe("filmbar").classList.toggle("hide",!_&&Y-v>3100),e.film>=60&&(se(),$("\u81EA\u5728\u98DE\u884C"));return}P(),D.update();let ae=g(e.p,B,e.transit);oe=ae.site,Rt("loc",mh[ae.id][0]),ae.arrival&&G(ae.id);let we=Math.ceil(e.spirit);qe("mana").textContent!==String(we)&&(Rt("mana",we),qe("spirit").setAttribute("aria-valuenow",we));let W=qe("spirit");W.style.setProperty("--power",e.spirit.toFixed(2)+"%"),W.classList.toggle("recover",!e.takeoff&&e.spirit<99.99&&e.rest>.43),W.classList.toggle("low",e.spirit<15||e.resting);let ot=e.gait.phase==="walk";ti.forEach((me,Qe)=>{let Le=ot&&dh[Qe],Ve=Le&&Math.hypot(e.p.x-Le[0],e.p.z-Le[1])<54,k=Pr(e.p,Qe)<(Qe===5?470:215)&&Math.abs(e.p.y-(me[3]>0?me[3]:i.ground(me[1],me[2])-me[3]))<(Qe===5?410:270);(Ve||k)&&(e.found.has(Qe)||(e.found.add(Qe),S(),l.cue("visit"),e.found.size===8?$("\u516B\u666F\u5DF2\u9F50 \xB7 \u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501",3600):ae.arrival||$("\u5C71\u6CB3\u7559\u5370 \xB7 "+me[0])),e.mark===Qe&&(e.mark=-1))}),Rt("score",e.found.size+" / 8"),ot&&Rt("styleName",e.gait.hurry&&e.speed>.18?"\u5954\u8DD1":e.gait.slow?"\u6162\u8D70":"\u6B65\u884C"),Rt("velocity",ot&&e.speed>.05?e.speed.toFixed(1):Math.round(e.speed)),Rt("elevation",Math.round(e.p.y));let Be=qe("meter"),be=15+85*Ie(e.speed/(ot?Io.run:137.9))+" 100";if(Be.getAttribute("stroke-dasharray")!==be&&Be.setAttribute("stroke-dasharray",be),xe=((ot?e.look:e.heading)*180/Math.PI%360+360)%360,qe("ticks").style.transform="translateX("+-4*xe+"px)",(e.speed>6||ot&&e.speed>.22)&&(ze=Y),qe("hud").classList.toggle("flying",e.speed>6||ze>0&&Y-ze<1450),gn("guide",e.mark<0),e.mark>=0){let me=ti[e.mark],Qe=Math.atan2(me[1]-e.p.x,e.p.z-me[2])-e.look,Le=Math.atan2(Math.sin(Qe),Math.cos(Qe));qe("guide").style.left=Ie(50+Le*44,10,90)+"%";let Ve=qe("guide").lastElementChild,k=me[0]+" \xB7 "+Math.round(Pr(e.p,e.mark))+" m"+(me[3]>e.p.y+270?" \u2191":e.p.y>Math.max(0,me[3])+380?" \u2193":"");Ve.textContent!==k&&(Ve.textContent=k)}}return addEventListener("resize",()=>n(s.quality)),H(),n(s.quality),{keys:r,joy:o,ui:Te,pref:s,pan:U,prepareMap:te,get destination(){return p==="map"?a||ti[m]:null},get halt(){return _||!!p},get preview(){return p==="hours"},get photo(){return!!e.photo}}}var Lr=document.querySelector("#sky"),Dr=document.querySelector("#load");async function M_(){let i=zp(I=>Dr.textContent="\u6B63\u5728\u94FA\u5C55\u5C71\u6CB3\u3000"+Math.round(60*I)+"%"),{scene:e,fx:t,camera:n,resize:s,render:r,prepare:o}=Dp(Lr);await new Promise(requestAnimationFrame);let l=Xu(),h=Xu(!0),c=lf(),u=await i;Dr.textContent="\u7ED8\u5236\u82B1\u8349\u4E0E\u4E91\u5C42\u300062%",await new Promise(requestAnimationFrame);let f=Yp(e,u);e.add(l.root,h.root);let a=Km(e,u,c),p=l0(e,u),x=fm(e,u),_=_0(u,l,h,n),d=bf(t),m=bf(t,!0),v=_f(t),b=P0(u,_,Lr,s);_.step(0,new Set,{x:0,y:0});let y=p.prepare(0,n,b.pref.quality,I=>{Dr.textContent="\u94FA\u5C55\u8FDC\u5C71\u4E0E\u6797\u6D77\u3000"+Math.round(65+30*I)+"%"}).then(()=>{Dr.textContent="\u6C47\u805A\u5929\u5149\u300096%"}),M=o(f);b.prepareMap(),await Promise.all([y,M]),await new Promise(requestAnimationFrame);let S=performance.now(),g=!0,w=0,A=0;function E(I){let C=Math.min(.064,Math.max(0,(I-S)*.001));S=I;let T=b.pref.quality;if(!b.halt||b.preview||Lr.width!==w||Lr.height!==A){(b.halt||g)&&(C=0),b.pan.tick(C),_.step(C,b.keys,b.joy);let R=_.clock,P=Math.min(1,_.speed/96);if(a(R,_.p,_.boost,_.v,_),p.update(R,C,n,T),x.update(R,C,n),f.update(R,C,n,T),d(R,C,l.root,n,_.flight,P,_.boost,l.root.visible,_.gold,_),m(R,C,h.root,n,_.flight,P,_.boost,h.root.visible,!1,_),v(_.p,l.root.quaternion,l.root.visible?_.burst:2,_,n),r(f,R,_.p,_.photo?0:_.boost,_.photo?0:_.pulse,_),g)for(let D=0;D<(T?5:2);D++)r(f,R,_.p,0,0,_);w=Lr.width,A=Lr.height}p.preview(b.destination,T),b.ui(C),g&&(g=!1,Dr.textContent="\u98CE\u8D77",document.getElementById("splash").style.opacity="0",setTimeout(()=>document.getElementById("splash").hidden=!0,770)),requestAnimationFrame(E)}requestAnimationFrame(E)}Lr.addEventListener("webglcontextlost",i=>{i.preventDefault(),Dr.textContent="\u56FE\u5F62\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";let e=document.getElementById("splash");e.hidden=!1,e.style.opacity=1});M_().catch(i=>{console.error(i),Dr.textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5"});})();
