(()=>{var $h=0,ic=1,Kh=2;var Xr=1,jh=2,er=3,Ji=0,mn=1,ht=2,us=0,tr=1,fs=2,sc=3,rc=4,Qh=5;var ds=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,ou=202,au=203,oc=204,ac=205,lu=206,cu=207,hu=208,uu=209,fu=210,du=211,pu=212,mu=213,gu=214,Go=0,Ho=1,Wo=2,Hs=3,Xo=4,qo=5,Yo=6,Zo=7,qr=0,xu=1,vu=2,si=0,lc=1,cc=2,hc=3,uc=4,fc=5,dc=6,pc=7;var mc=300,ps=301,nr=302,va=303,_a=304,dn=1e3,Qn=1001,Ti=1002,qt=1003,_u=1004;var Yr=1005;var ot=1006,ya=1007;var gn=1008;var an=1009,gc=1010,xc=1011,ir=1012,Ma=1013,xn=1014,Sn=1015,vn=1016,Sa=1017,ba=1018,ms=1020,vc=35902,_c=35899,yc=1021,Mc=1022,Nn=1023,Ai=1026,Ii=1027,_n=1028,wa=1029,$i=1030,Ta=1031;var Aa=1033,Zr=33776,Jr=33777,$r=33778,Kr=33779,Ea=35840,Ca=35841,Ra=35842,Ia=35843,Pa=36196,La=37492,Da=37496,Na=37488,Ua=37489,jr=37490,Fa=37491,Oa=37808,za=37809,Ba=37810,ka=37811,Va=37812,Ga=37813,Ha=37814,Wa=37815,Xa=37816,qa=37817,Ya=37818,Za=37819,Ja=37820,$a=37821,Ka=36492,ja=36494,Qa=36495,el=36283,tl=36284,Qr=36285,nl=36286;var Sr=2300,Jo=2301,ko=2302,Jl=2303,$l=2400,Kl=2401,jl=2402;var yu=3200;var eo=0,Mu=1,Pi="",In="srgb",br="srgb-linear",wr="linear",ct="srgb";var Vo=7680;var Su=519,bu=512,wu=513,Tu=514,gs=515,Au=516,Eu=517,Sc=518,bc=519,wc=35044,bn=35048;var Tc="300 es",kn=2e3,Ws=2001;function vd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){let i=Tr("canvas");return i.style.display="block",i}var _h={},Xs=null;function Ar(...i){let e="THREE."+i.shift();Xs?Xs("log",e,...i):console.log(e,...i)}function Ru(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Ru(i);let e="THREE."+i.shift();if(Xs)Xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Ru(i);let e="THREE."+i.shift();if(Xs)Xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _r(...i){let e=i.join(" ");e in _h||(_h[e]=!0,Fe(...i))}function Iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pu={[Go]:Go,[Wo]:Yo,[Xo]:Xo,[Hs]:qo,[Ho]:Ho,[Yo]:Wo,[Zo]:Zo,[qo]:Hs},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,yr=Math.PI/180,qs=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ac(i,e){return(i%e+e)%e}function yd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Md(i,e,t){return i!==e?(t-i)/(e-i):0}function Mr(i,e,t){return(1-t)*i+t*e}function Sd(i,e,t,n){return Mr(i,e,1-Math.exp(-t*n))}function bd(i,e=1){return e-Math.abs(Ac(i,e*2)-e)}function wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Td(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ad(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ed(i,e){return i+Math.random()*(e-i)}function Cd(i){return i*(.5-Math.random())}function Rd(i){i!==void 0&&(yh=i);let e=yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Id(i){return i*yr}function Pd(i){return i*qs}function Ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ec(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),l=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,h*f,h*l,a*c);break;case"YZY":i.set(h*l,a*u,h*f,a*c);break;case"ZXZ":i.set(h*f,h*l,a*u,a*c);break;case"XZX":i.set(a*u,h*m,h*d,a*c);break;case"YXY":i.set(h*d,a*u,h*m,a*c);break;case"ZYZ":i.set(h*m,h*d,a*u,a*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cc(i,e){if(e.constructor===Float32Array)return i;let t=il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rc(i,e){if(e.constructor===Float32Array)return i;let t=il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xs={DEG2RAD:yr,RAD2DEG:qs,generateUUID:Ki,clamp:je,euclideanModulo:Ac,mapLinear:yd,inverseLerp:Md,lerp:Mr,damp:Sd,pingpong:bd,smoothstep:wd,smootherstep:Td,randInt:Ad,randFloat:Ed,randFloatSpread:Cd,seededRandom:Rd,degToRad:Id,radToDeg:Pd,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:Ec,setQuaternionFromProperEuler:Nd,normalize:Rc,denormalize:Cc},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],l=r[o+0],d=r[o+1],m=r[o+2],M=r[o+3];if(f!==M||h!==l||c!==d||u!==m){let g=h*l+c*d+u*m+f*M;g<0&&(l=-l,d=-d,m=-m,M=-M,g=-g);let x=1-a;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);x=Math.sin(x*y)/w,a=Math.sin(a*y)/w,h=h*x+l*a,c=c*x+d*a,u=u*x+m*a,f=f*x+M*a}else{h=h*x+l*a,c=c*x+d*a,u=u*x+m*a,f=f*x+M*a;let y=1/Math.sqrt(h*h+c*c+u*u+f*f);h*=y,c*=y,u*=y,f*=y}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o],l=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+h*d-c*l,e[t+1]=h*m+u*l+c*f-a*d,e[t+2]=c*m+u*d+a*l-h*f,e[t+3]=u*m-a*f-h*l-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),l=h(n/2),d=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=l*u*f+c*d*m,this._y=c*d*f-l*u*m,this._z=c*u*m+l*d*f,this._w=c*u*f-l*d*m;break;case"YXZ":this._x=l*u*f+c*d*m,this._y=c*d*f-l*u*m,this._z=c*u*m-l*d*f,this._w=c*u*f+l*d*m;break;case"ZXY":this._x=l*u*f-c*d*m,this._y=c*d*f+l*u*m,this._z=c*u*m+l*d*f,this._w=c*u*f-l*d*m;break;case"ZYX":this._x=l*u*f-c*d*m,this._y=c*d*f+l*u*m,this._z=c*u*m-l*d*f,this._w=c*u*f+l*d*m;break;case"YZX":this._x=l*u*f+c*d*m,this._y=c*d*f+l*u*m,this._z=c*u*m-l*d*f,this._w=c*u*f-l*d*m;break;case"XZY":this._x=l*u*f-c*d*m,this._y=c*d*f-l*u*m,this._z=c*u*m+l*d*f,this._w=c*u*f+l*d*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],c=t[2],u=t[6],f=t[10],l=n+a+f;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(u-h)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(h+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*h,this._y=s*u+o*h+r*a-n*c,this._z=r*u+o*c+n*h-s*a,this._w=o*u-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let h=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);h=Math.sin(h*c)/u,t=Math.sin(t*c)/u,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+h*c+o*f-a*u,this.y=n+h*u+a*c-r*f,this.z=s+h*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new k,Mh=new on,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c)}set(e,t,n,s,r,o,a,h,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],u=n[4],f=n[7],l=n[2],d=n[5],m=n[8],M=s[0],g=s[3],x=s[6],y=s[1],w=s[4],v=s[7],_=s[2],b=s[5],p=s[8];return r[0]=o*M+a*y+h*_,r[3]=o*g+a*w+h*b,r[6]=o*x+a*v+h*p,r[1]=c*M+u*y+f*_,r[4]=c*g+u*w+f*b,r[7]=c*x+u*v+f*p,r[2]=l*M+d*y+m*_,r[5]=l*g+d*w+m*b,r[8]=l*x+d*v+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],f=u*o-a*c,l=a*h-u*r,d=c*r-o*h,m=t*f+n*l+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=f*M,e[1]=(s*c-u*n)*M,e[2]=(a*n-s*o)*M,e[3]=l*M,e[4]=(u*t-s*h)*M,e[5]=(s*r-a*t)*M,e[6]=d*M,e[7]=(n*h-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-s*c,s*h,-s*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(e,t)),this}rotate(e){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-e)),this}translate(e,t){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new ke,Sh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let i={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[br]:{primaries:e,whitePoint:n,transfer:wr,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var st=Ud();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,$o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cs===void 0&&(Cs=Tr("canvas")),Cs.width=e.width,Cs.height=e.height;let s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fd=0,Ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cl(s[o].image)):r.push(Cl(s[o]))}else r=Cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Od=0,Rl=new k,Lt=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=ot,o=gn,a=Nn,h=an,c=i.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ki(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Ti:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Ti:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=mc;Lt.DEFAULT_ANISOTROPY=1;var et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],u=h[4],f=h[8],l=h[1],d=h[5],m=h[9],M=h[2],g=h[6],x=h[10];if(Math.abs(u-l)<.01&&Math.abs(f-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+l)<.1&&Math.abs(f+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(d+1)/2,_=(x+1)/2,b=(u+l)/4,p=(f+M)/4,S=(m+g)/4;return w>v&&w>_?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=p/n):v>_?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=p/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(f-M)*(f-M)+(l-u)*(l-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-M)/y,this.z=(l-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Lt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mt=class extends Ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Er=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zs=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,h,c,u,f,l,d,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c,u,f,l,d,m,M,g)}set(e,t,n,s,r,o,a,h,c,u,f,l,d,m,M,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=h,x[2]=c,x[6]=u,x[10]=f,x[14]=l,x[3]=d,x[7]=m,x[11]=M,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let l=o*u,d=o*f,m=a*u,M=a*f;t[0]=h*u,t[4]=-h*f,t[8]=c,t[1]=d+m*c,t[5]=l-M*c,t[9]=-a*h,t[2]=M-l*c,t[6]=m+d*c,t[10]=o*h}else if(e.order==="YXZ"){let l=h*u,d=h*f,m=c*u,M=c*f;t[0]=l+M*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=M+l*a,t[10]=o*h}else if(e.order==="ZXY"){let l=h*u,d=h*f,m=c*u,M=c*f;t[0]=l-M*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=M-l*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let l=o*u,d=o*f,m=a*u,M=a*f;t[0]=h*u,t[4]=m*c-d,t[8]=l*c+M,t[1]=h*f,t[5]=M*c+l,t[9]=d*c-m,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let l=o*h,d=o*c,m=a*h,M=a*c;t[0]=h*u,t[4]=M-l*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=l-M*f}else if(e.order==="XZY"){let l=o*h,d=o*c,m=a*h,M=a*c;t[0]=h*u,t[4]=-f,t[8]=c*u,t[1]=l*f+M,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=M*f+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,Bd)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Bi.crossVectors(n,Cn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Bi.crossVectors(n,Cn)),Bi.normalize(),xo.crossVectors(Cn,Bi),s[0]=Bi.x,s[4]=xo.x,s[8]=Cn.x,s[1]=Bi.y,s[5]=xo.y,s[9]=Cn.y,s[2]=Bi.z,s[6]=xo.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],u=n[1],f=n[5],l=n[9],d=n[13],m=n[2],M=n[6],g=n[10],x=n[14],y=n[3],w=n[7],v=n[11],_=n[15],b=s[0],p=s[4],S=s[8],T=s[12],A=s[1],E=s[5],P=s[9],D=s[13],I=s[2],L=s[6],O=s[10],z=s[14],X=s[3],F=s[7],H=s[11],Z=s[15];return r[0]=o*b+a*A+h*I+c*X,r[4]=o*p+a*E+h*L+c*F,r[8]=o*S+a*P+h*O+c*H,r[12]=o*T+a*D+h*z+c*Z,r[1]=u*b+f*A+l*I+d*X,r[5]=u*p+f*E+l*L+d*F,r[9]=u*S+f*P+l*O+d*H,r[13]=u*T+f*D+l*z+d*Z,r[2]=m*b+M*A+g*I+x*X,r[6]=m*p+M*E+g*L+x*F,r[10]=m*S+M*P+g*O+x*H,r[14]=m*T+M*D+g*z+x*Z,r[3]=y*b+w*A+v*I+_*X,r[7]=y*p+w*E+v*L+_*F,r[11]=y*S+w*P+v*O+_*H,r[15]=y*T+w*D+v*z+_*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],c=e[13],u=e[2],f=e[6],l=e[10],d=e[14],m=e[3],M=e[7],g=e[11],x=e[15],y=h*d-c*l,w=a*d-c*f,v=a*l-h*f,_=o*d-c*u,b=o*l-h*u,p=o*f-a*u;return t*(M*y-g*w+x*v)-n*(m*y-g*_+x*b)+s*(m*w-M*_+x*p)-r*(m*v-M*b+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],h=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*h)+s*(r*c-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],f=e[9],l=e[10],d=e[11],m=e[12],M=e[13],g=e[14],x=e[15],y=t*a-n*o,w=t*h-s*o,v=t*c-r*o,_=n*h-s*a,b=n*c-r*a,p=s*c-r*h,S=u*M-f*m,T=u*g-l*m,A=u*x-d*m,E=f*g-l*M,P=f*x-d*M,D=l*x-d*g,I=y*D-w*P+v*E+_*A-b*T+p*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=(a*D-h*P+c*E)*L,e[1]=(s*P-n*D-r*E)*L,e[2]=(M*p-g*b+x*_)*L,e[3]=(l*b-f*p-d*_)*L,e[4]=(h*A-o*D-c*T)*L,e[5]=(t*D-s*A+r*T)*L,e[6]=(g*v-m*p-x*w)*L,e[7]=(u*p-l*v+d*w)*L,e[8]=(o*P-a*A+c*S)*L,e[9]=(n*A-t*P-r*S)*L,e[10]=(m*b-M*v+x*y)*L,e[11]=(f*v-u*b-d*y)*L,e[12]=(a*T-o*E-h*S)*L,e[13]=(t*E-n*T+s*S)*L,e[14]=(M*w-m*_-g*y)*L,e[15]=(u*_-f*w+l*y)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,u*a+n,u*h-s*o,0,c*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,c=r+r,u=o+o,f=a+a,l=r*c,d=r*u,m=r*f,M=o*u,g=o*f,x=a*f,y=h*c,w=h*u,v=h*f,_=n.x,b=n.y,p=n.z;return s[0]=(1-(M+x))*_,s[1]=(d+v)*_,s[2]=(m-w)*_,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(l+x))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(m+w)*p,s[9]=(g-y)*p,s[10]=(1-(l+M))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Rs.set(s[0],s[1],s[2]).length(),a=Rs.set(s[4],s[5],s[6]).length(),h=Rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,u=1/a,f=1/h;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=h,this}makePerspective(e,t,n,s,r,o,a=kn,h=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),l=(t+e)/(t-e),d=(n+s)/(n-s),m,M;if(h)m=r/(o-r),M=o*r/(o-r);else if(a===kn)m=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Ws)m=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,h=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),l=-(t+e)/(t-e),d=-(n+s)/(n-s),m,M;if(h)m=1/(o-r),M=o/(o-r);else if(a===kn)m=-2/(o-r),M=-(o+r)/(o-r);else if(a===Ws)m=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=l,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rs=new k,Xn=new qe,zd=new k(0,0,0),Bd=new k(1,1,1),Bi=new k,xo=new k,Cn=new k,wh=new qe,Th=new on,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],u=s[9],f=s[2],l=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kd=0,Ah=new k,Is=new on,_i=new qe,vo=new k,dr=new k,Vd=new k,Gd=new on,Eh=new k(1,0,0),Ch=new k(0,1,0),Rh=new k(0,0,1),Ih={type:"added"},Hd={type:"removed"},Ps={type:"childadded",child:null},Il={type:"childremoved",child:null},Ct=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ti,n=new on,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new ke}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Ch,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Ah.copy(e).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Ch,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(dr,vo,this.up):_i.lookAt(vo,dr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(_i),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ih),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hd),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ih),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let f=h[c];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),l=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let h=[];for(let c in a){let u=a[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new k(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),x=this._getHandJoint(c,M);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],l=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&l>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&l<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Ac(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Pl(o,r,e+1/3),this.g=Pl(o,r,e),this.b=Pl(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return st.workingToColorSpace(sn.copy(this),e),Math.round(je(sn.r*255,0,255))*65536+Math.round(je(sn.g*255,0,255))*256+Math.round(je(sn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,u=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=In){st.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(_o);let n=Mr(ki.h,_o.h,t),s=Mr(ki.s,_o.s,t),r=Mr(ki.l,_o.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new De;De.NAMES=Lu;var Rr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $s=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new k,yi=new k,Ll=new k,Mi=new k,Ls=new k,Ds=new k,Ph=new k,Dl=new k,Nl=new k,Ul=new k,Fl=new et,Ol=new et,zl=new et,Wi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),yi.subVectors(n,t),Ll.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(yi),h=qn.dot(Ll),c=yi.dot(yi),u=yi.dot(Ll),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let l=1/f,d=(c*h-a*u)*l,m=(o*u-a*h)*l;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Mi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Mi.x),h.addScaledVector(o,Mi.y),h.addScaledVector(a,Mi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fl.setScalar(0),Ol.setScalar(0),zl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),zl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(zl,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),yi.subVectors(e,t),qn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),qn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Ds.subVectors(r,n),Dl.subVectors(e,n);let h=Ls.dot(Dl),c=Ds.dot(Dl);if(h<=0&&c<=0)return t.copy(n);Nl.subVectors(e,s);let u=Ls.dot(Nl),f=Ds.dot(Nl);if(u>=0&&f<=u)return t.copy(s);let l=h*f-u*c;if(l<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),t.copy(n).addScaledVector(Ls,o);Ul.subVectors(e,r);let d=Ls.dot(Ul),m=Ds.dot(Ul);if(m>=0&&d<=m)return t.copy(r);let M=d*c-h*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ds,a);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Ph.subVectors(r,s),a=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(Ph,a);let x=1/(g+M+l);return o=M*x,a=l*x,t.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Mo.subVectors(this.max,pr),Ns.subVectors(e.a,pr),Us.subVectors(e.b,pr),Fs.subVectors(e.c,pr),Vi.subVectors(Us,Ns),Gi.subVectors(Fs,Us),as.subVectors(Ns,Fs);let t=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-as.z,as.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,as.z,0,-as.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-as.y,as.x,0];return!Bl(t,Ns,Us,Fs,Mo)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,Ns,Us,Fs,Mo))?!1:(So.crossVectors(Vi,Gi),t=[So.x,So.y,So.z],Bl(t,Ns,Us,Fs,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new k,new k,new k,new k,new k,new k,new k,new k],Yn=new k,yo=new ni,Ns=new k,Us=new k,Fs=new k,Vi=new k,Gi=new k,as=new k,pr=new k,Mo=new k,So=new k,ls=new k;function Bl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),h=e.dot(ls),c=t.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>a)return!1}return!0}var Pt=new k,bo=new Ne,Xd=0,rn=class extends ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wc,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rc(e,this.array)}};var Ir=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pr=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},qd=new ni,mr=new k,kl=new k,Pn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(kl)),this.expandByPoint(mr.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yd=0,Bn=new qe,Vl=new Ct,Os=new k,Rn=new ni,gr=new ni,Xt=new k,gt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?Pr:Ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Rn.min,gr.min),Rn.expandByPoint(Xt),Xt.addVectors(Rn.max,gr.max),Rn.expandByPoint(Xt)):(Rn.expandByPoint(gr.min),Rn.expandByPoint(gr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xt.fromBufferAttribute(a,c),h&&(Os.fromBufferAttribute(e,c),Xt.add(Os)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new k,h[T]=new k;let u=new k,f=new k,l=new k,d=new Ne,m=new Ne,M=new Ne,g=new k,x=new k;function y(T,A,E){c[T]=c[A]=c[E]=1,u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),l.fromBufferAttribute(n,E),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,A),M.fromBufferAttribute(r,E),f.sub(u),l.sub(u),m.sub(d),M.sub(d);let P=1/(m.x*M.y-M.x*m.y);isFinite(P)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(l,-m.y).multiplyScalar(P),x.copy(l).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(P),a[T].add(g),a[A].add(g),a[E].add(g),h[T].add(x),h[A].add(x),h[E].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,A=w.length;T<A;++T){let E=w[T],P=E.start,D=E.count;for(let I=P,L=P+D;I<L;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new k,_=new k,b=new k,p=new k;function S(T){b.fromBufferAttribute(s,T),p.copy(b);let A=a[T];v.copy(A),v.sub(b.multiplyScalar(b.dot(A))).normalize(),_.crossVectors(p,A);let P=_.dot(h[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,P)}for(let T=0,A=n.count;T<A;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let s=new k,r=new k,o=new k,a=new k,h=new k,c=new k,u=new k,f=new k;if(e)for(let l=0,d=e.count;l<d;l+=3){let m=e.getX(l+0),M=e.getX(l+1),g=e.getX(l+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),h.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),a.add(u),h.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let l=0,d=t.count;l<d;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),o.fromBufferAttribute(t,l+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(l+0,u.x,u.y,u.z),n.setXYZ(l+1,u.x,u.y,u.z),n.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,h){let c=a.array,u=a.itemSize,f=a.normalized,l=new c.constructor(h.length*u),d=0,m=0;for(let M=0,g=h.length;M<g;M++){a.isInterleavedBufferAttribute?d=h[M]*a.data.stride+a.offset:d=h[M]*u;for(let x=0;x<u;x++)l[m++]=c[d++]}return new rn(l,u,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=e(h,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let l=c[u],d=e(l,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let f=0,l=c.length;f<l;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let l=0,d=f.length;l<d;l++)u.push(f[l].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fn=new k,pn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?il(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ar("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ar("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rc(e,this.data.array)}},Gl=new k,Zd=new k,Jd=new ke,Zn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gl.subVectors(n,t).cross(Zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jd.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$d=0,ii=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=tr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new k,Hl=new k,wo=new k,To=new k,Lr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wo),a=To.dot(this.direction),h=-To.dot(wo),c=To.lengthSq(),u=Math.abs(1-o*o),f,l,d,m;if(u>0)if(f=o*h-a,l=o*a-h,m=r*u,f>=0)if(l>=-m)if(l<=m){let M=1/u;f*=M,l*=M,d=f*(f+o*l+2*a)+l*(o*f+l+2*h)+c}else l=r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;else l=-r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;else l<=-m?(f=Math.max(0,-(-o*r+a)),l=f>0?-r:Math.min(Math.max(-r,-h),r),d=-f*f+l*(l+2*h)+c):l<=m?(f=0,l=Math.min(Math.max(-r,-h),r),d=l*(l+2*h)+c):(f=Math.max(0,-(o*r+a)),l=f>0?r:Math.min(Math.max(-r,-h),r),d=-f*f+l*(l+2*h)+c);else l=o>0?-r:r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hl).addScaledVector(wo,l),d}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,l=this.origin;return c>=0?(n=(e.min.x-l.x)*c,s=(e.max.x-l.x)*c):(n=(e.max.x-l.x)*c,s=(e.min.x-l.x)*c),u>=0?(r=(e.min.y-l.y)*u,o=(e.max.y-l.y)*u):(r=(e.max.y-l.y)*u,o=(e.min.y-l.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-l.z)*f,h=(e.max.z-l.z)*f):(a=(e.max.z-l.z)*f,h=(e.min.z-l.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,h=a.x,c=a.y,u=a.z,f=e.x-o.x,l=e.y-o.y,d=e.z-o.z,m=t.x-o.x,M=t.y-o.y,g=t.z-o.z,x=n.x-o.x,y=n.y-o.y,w=n.z-o.z,v=Math.abs(h),_=Math.abs(c),b=Math.abs(u),p,S,T,A,E,P,D,I,L,O,z,X;if(v>=_&&v>=b?(T=h,P=f,L=m,X=x,h>=0?(p=c,S=u,A=l,E=d,D=M,I=g,O=y,z=w):(p=u,S=c,A=d,E=l,D=g,I=M,O=w,z=y)):_>=b?(T=c,P=l,L=M,X=y,c>=0?(p=u,S=h,A=d,E=f,D=g,I=m,O=w,z=x):(p=h,S=u,A=f,E=d,D=m,I=g,O=x,z=w)):(T=u,P=d,L=g,X=w,u>=0?(p=h,S=c,A=f,E=l,D=m,I=M,O=x,z=y):(p=c,S=h,A=l,E=f,D=M,I=m,O=y,z=x)),T===0)return null;let F=p/T,H=S/T,Z=1/T,se=A-F*P,le=E-H*P,N=D-F*L,V=I-H*L,ie=O-F*X,ue=z-H*X,ne=ie*V-ue*N,ve=se*ue-le*ie,Ge=N*le-V*se;if(s){if(ne<0||ve<0||Ge<0)return null}else if((ne<0||ve<0||Ge<0)&&(ne>0||ve>0||Ge>0))return null;let be=ne+ve+Ge;if(be===0)return null;let Ce=Z*(ne*P+ve*L+Ge*X);return(be>0?Ce<0:Ce>0)?null:this.at(Ce/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ks=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dh=new qe,cs=new Lr,Ao=new Pn,Nh=new k,Eo=new k,Co=new k,Ro=new k,Wl=new k,Io=new k,Uh=new k,Po=new k,Ke=class extends Ct{constructor(e=new gt,t=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=a[h],f=r[h];u!==0&&(Wl.fromBufferAttribute(f,e),o?Io.addScaledVector(Wl,u):Io.addScaledVector(Wl.sub(t),u))}t.add(Io)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(Ao.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Ao,Nh)===null||cs.origin.distanceToSquared(Nh)>(e.far-e.near)**2))&&(Dh.copy(r).invert(),cs.copy(e.ray).applyMatrix4(Dh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,l=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=l.length;m<M;m++){let g=l[m],x=o[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,_=w;v<_;v+=3){let b=a.getX(v),p=a.getX(v+1),S=a.getX(v+2);s=Lo(this,x,e,n,c,u,f,b,p,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let g=m,x=M;g<x;g+=3){let y=a.getX(g),w=a.getX(g+1),v=a.getX(g+2);s=Lo(this,o,e,n,c,u,f,y,w,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,M=l.length;m<M;m++){let g=l[m],x=o[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(h.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,_=w;v<_;v+=3){let b=v,p=v+1,S=v+2;s=Lo(this,x,e,n,c,u,f,b,p,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(h.count,d.start+d.count);for(let g=m,x=M;g<x;g+=3){let y=g,w=g+1,v=g+2;s=Lo(this,o,e,n,c,u,f,y,w,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Kd(i,e,t,n,s,r,o,a){let h;if(e.side===mn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Ji,a),h===null)return null;Po.copy(a),Po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:i}}function Lo(i,e,t,n,s,r,o,a,h,c){i.getVertexPosition(a,Eo),i.getVertexPosition(h,Co),i.getVertexPosition(c,Ro);let u=Kd(i,e,t,n,Eo,Co,Ro,Uh);if(u){let f=new k;Wi.getBarycoord(Uh,Eo,Co,Ro,f),s&&(u.uv=Wi.getInterpolatedAttribute(s,a,h,c,f,new Ne)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,a,h,c,f,new Ne)),o&&(u.normal=Wi.getInterpolatedAttribute(o,a,h,c,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let l={a,b:h,c,normal:new k,materialIndex:0};Wi.getNormal(Eo,Co,Ro,l.normal),u.face=l,u.barycoord=f}return u}var Yt=class extends Lt{constructor(e=null,t=1,n=1,s,r,o,a,h,c=qt,u=qt,f,l){super(null,o,a,h,c,u,s,r,f,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new qe,Fh=new qe,Do=[],Oh=new ni,jd=new qe,xr=new Ke,vr=new Pn,Jn=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Oh.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),vr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Fh.multiplyMatrices(n,zs),xr.matrixWorld=Fh,xr.raycast(e,Do);for(let o=0,a=Do.length;o<a;o++){let h=Do[o];h.instanceId=r,h.object=this,t.push(h)}Do.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yt(new Float32Array(s*this.count),s,this.count,_n,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=a,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hs=new Pn,Qd=new Ne(.5,.5),No=new k,Xi=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],c=r[3],u=r[4],f=r[5],l=r[6],d=r[7],m=r[8],M=r[9],g=r[10],x=r[11],y=r[12],w=r[13],v=r[14],_=r[15];if(s[0].setComponents(c-o,d-u,x-m,_-y).normalize(),s[1].setComponents(c+o,d+u,x+m,_+y).normalize(),s[2].setComponents(c+a,d+f,x+M,_+w).normalize(),s[3].setComponents(c-a,d-f,x-M,_-w).normalize(),n)s[4].setComponents(h,l,g,v).normalize(),s[5].setComponents(c-h,d-l,x-g,_-v).normalize();else if(s[4].setComponents(c-h,d-l,x-g,_-v).normalize(),t===kn)s[5].setComponents(c+h,d+l,x+g,_+v).normalize();else if(t===Ws)s[5].setComponents(h,l,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=Qd.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(No.x=s.normal.x>0?e.max.x:e.min.x,No.y=s.normal.y>0?e.max.y:e.min.y,No.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zh=new qe,Qo=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(zh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ea=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bh=new qe,Ql=new Lr,Uo=new Pn,Fo=new k,Dr=class extends Ct{constructor(e=new gt,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;Bh.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(Bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,f=n.attributes.position;if(c!==null){let l=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=l,M=d;m<M;m++){let g=c.getX(m);Fo.fromBufferAttribute(f,g),kh(Fo,g,h,s,e,t,this)}}else{let l=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=l,M=d;m<M;m++)Fo.fromBufferAttribute(f,m),kh(Fo,m,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kh(i,e,t,n,s,r,o){let a=Ql.distanceSqToPoint(i);if(a<t){let h=new k;Ql.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Nr=class extends Lt{constructor(e=[],t=ps,n,s,r,o,a,h,c,u){super(e,t,n,s,r,o,a,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qt=class extends Lt{constructor(e,t,n=xn,s,r,o,a=qt,h=qt,c,u=Ai,f=1){if(u!==Ai&&u!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:f};super(l,s,r,o,a,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ur=class extends Qt{constructor(e,t=xn,n=ps,s,r,o=qt,a=qt,h,c=Ai){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,h,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},js=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],f=[],l=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function m(M,g,x,y,w,v,_,b,p,S,T){let A=v/p,E=_/S,P=v/2,D=_/2,I=b/2,L=p+1,O=S+1,z=0,X=0,F=new k;for(let H=0;H<O;H++){let Z=H*E-D;for(let se=0;se<L;se++){let le=se*A-P;F[M]=le*y,F[g]=Z*w,F[x]=I,c.push(F.x,F.y,F.z),F[M]=0,F[g]=0,F[x]=b>0?1:-1,u.push(F.x,F.y,F.z),f.push(se/p),f.push(1-H/S),z+=1}}for(let H=0;H<S;H++)for(let Z=0;Z<p;Z++){let se=l+Z+L*H,le=l+Z+L*(H+1),N=l+(Z+1)+L*(H+1),V=l+(Z+1)+L*H;h.push(se,le,V),h.push(le,N,V),X+=6}a.addGroup(d,X,T),d+=X,l+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ta=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new k,v=new k,_=new k;for(let b=0;b<t.length;b+=3)d(t[b+0],w),d(t[b+1],v),d(t[b+2],_),h(w,v,_,y)}function h(y,w,v,_){let b=_+1,p=[];for(let S=0;S<=b;S++){p[S]=[];let T=y.clone().lerp(v,S/b),A=w.clone().lerp(v,S/b),E=b-S;for(let P=0;P<=E;P++)P===0&&S===b?p[S][P]=T:p[S][P]=T.clone().lerp(A,P/E)}for(let S=0;S<b;S++)for(let T=0;T<2*(b-S)-1;T++){let A=Math.floor(T/2);T%2===0?(l(p[S][A+1]),l(p[S+1][A]),l(p[S][A])):(l(p[S][A+1]),l(p[S+1][A+1]),l(p[S+1][A]))}}function c(y){let w=new k;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(y),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function u(){let y=new k;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let v=g(y)/2/Math.PI+.5,_=x(y)/Math.PI+.5;o.push(v,1-_)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let w=o[y+0],v=o[y+2],_=o[y+4],b=Math.max(w,v,_),p=Math.min(w,v,_);b>.9&&p<.1&&(w<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),_<.2&&(o[y+4]+=1))}}function l(y){r.push(y.x,y.y,y.z)}function d(y,w){let v=y*3;w.x=e[v+0],w.y=e[v+1],w.z=e[v+2]}function m(){let y=new k,w=new k,v=new k,_=new k,b=new Ne,p=new Ne,S=new Ne;for(let T=0,A=0;T<r.length;T+=9,A+=6){y.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),b.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),_.copy(y).add(w).add(v).divideScalar(3);let E=g(_);M(b,A+0,y,E),M(p,A+2,w,E),M(S,A+4,v,E)}}function M(y,w,v,_){_<0&&y.x===1&&(o[w]=y.x-1),v.x===0&&v.z===0&&(o[w]=_/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var na=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],l=n[s+1]-u,d=(o-u)/l;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ne:new k);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,h=new qe;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),l=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),l<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Ic(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,u,f){let l=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(h-o)/(u+f)+(h-a)/f;l*=u,d*=u,s(o,a,l,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Vh=new k,Gh=new k,Xl=new Ic,ql=new Ic,Yl=new Ic,Ci=class extends na{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Gh.subVectors(s[0],s[1]).add(s[0]),c=Gh);let f=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Vh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(l),d),g=Math.pow(l.distanceToSquared(u),d);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),Xl.initNonuniformCatmullRom(c.x,f.x,l.x,u.x,m,M,g),ql.initNonuniformCatmullRom(c.y,f.y,l.y,u.y,m,M,g),Yl.initNonuniformCatmullRom(c.z,f.z,l.z,u.z,m,M,g)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,f.x,l.x,u.x,this.tension),ql.initCatmullRom(c.y,f.y,l.y,u.y,this.tension),Yl.initCatmullRom(c.z,f.z,l.z,u.z,this.tension));return n.set(Xl.calc(h),ql.calc(h),Yl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Or=class i extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var At=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),c=a+1,u=h+1,f=e/a,l=t/h,d=[],m=[],M=[],g=[];for(let x=0;x<u;x++){let y=x*l-o;for(let w=0;w<c;w++){let v=w*f-r;m.push(v,-y,0),M.push(0,0,1),g.push(w/a),g.push(1-x/h)}}for(let x=0;x<h;x++)for(let y=0;y<a;y++){let w=y+c*x,v=y+c*(x+1),_=y+1+c*(x+1),b=y+1+c*x;d.push(w,v,b),d.push(v,_,b)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(M,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hh(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ep(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Du={clone:vs,merge:ln},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ia=class extends Qe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zr=class extends ii{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=qr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Br=class extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=qr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sa=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oa=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,a=2*t-n;break;case jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Kl:o=e,h=2*n-t;break;case jl:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this._offsetPrev,f=this._offsetNext,l=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),M=m*m,g=M*m,x=-l*g+2*l*M-l*m,y=(1+l)*g+(-1.5-2*l)*M+(-.5+l)*m+1,w=(-1-d)*g+(1.5+d)*M+.5*m,v=d*g-d*M;for(let _=0;_!==a;++_)r[_]=x*o[u+_]+y*o[c+_]+w*o[h+_]+v*o[f+_];return r}},aa=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=(n-t)/(s-t),f=1-u;for(let l=0;l!==a;++l)r[l]=o[c+l]*f+o[h+l]*u;return r}},la=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ca=class extends qi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),M=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*M+o[h+g]*m;return r}let l=a*2,d=e-1;for(let m=0;m!==a;++m){let M=o[c+m],g=o[h+m],x=d*l+m*2,y=f[x],w=f[x+1],v=e*l+m*2,_=u[v],b=u[v+1],p=sp(n,t,y,_,s);r[m]=Nu(p,M,w,b,g)}return r}};function Nu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ip(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function sp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Nu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let h=ip(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oo(e.settings)&&(n.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oo(this.settings)&&(Wh(this.settings.inTangents,e),Wh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oo(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){ze("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){ze("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&_d(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)h=!0;else{let f=a*n,l=f-n,d=f+n;for(let m=0;m!==n;++m){let M=t[f+m];if(M!==t[l+m]||M!==t[d+m]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*n,l=o*n;for(let d=0;d!==n;++d)t[l+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Jo;var Yi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Sr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="number";var fa=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)on.slerpFlat(r,0,o,c-a,o,c,h);return r}},kr=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Sr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="vector";var pa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,l=c.length;f<l;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uu=new pa,ma=class{constructor(e){this.manager=e!==void 0?e:Uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gr=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zl=new qe,qh=new k,Yh=new k,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zo=new k,Bo=new on,jn=new k,Hr=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zo,Bo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Bo,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zo,Bo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Bo,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new k,Zh=new Ne,Jh=new Ne,jt=class extends Hr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,Jh),t.subVectors(Jh,Zh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ri=class extends Hr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ec=class extends ga{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new ec}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Dn=class extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ks=-90,Vs=1,Qs=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(ks,Vs,e,t);s.layers=this.layers,this.add(s);let r=new jt(ks,Vs,e,t);r.layers=this.layers,this.add(r);let o=new jt(ks,Vs,e,t);o.layers=this.layers,this.add(o);let a=new jt(ks,Vs,e,t);a.layers=this.layers,this.add(a);let h=new jt(ks,Vs,e,t);h.layers=this.layers,this.add(h);let c=new jt(ks,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,u]=this.children,f=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,l,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xa=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lc="\\[\\]\\.:\\/",rp=new RegExp("["+Lc+"]","g"),Dc="[^"+Lc+"]",op="[^"+Lc.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",Dc),lp=/(WCOD+)?/.source.replace("WCOD",op),cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),up=new RegExp("^"+ap+lp+cp+hp+"$"),fp=["material","materials","bones","map"],tc=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rp,"")}static parseTrackName(e){let t=up.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=tc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new Float32Array(1);var $n=class extends jo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var nc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Nc(i,e,t,n){let s=dp(n);switch(t){case yc:return i*e;case _n:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case $i:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Aa:return i*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case La:case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case jr:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qr:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dp(i){switch(i){case an:case gc:return{byteLength:1,components:1};case ir:case xc:case vn:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case xn:case Ma:case Sn:return{byteLength:4,components:1};case vc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mp(i){let e=new WeakMap;function t(a,h){let c=a.array,u=a.usage,f=c.byteLength,l=i.createBuffer();i.bindBuffer(h,l),i.bufferData(h,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:l,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let l=0;for(let d=1;d<f.length;d++){let m=f[l],M=f[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++l,f[l]=M)}f.length=l+1;for(let d=0,m=f.length;d<m;d++){let M=f[d];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,G0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:_p,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:bp,batching_pars_vertex:wp,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Ep,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:zp,common:Bp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Jp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:am,envmap_vertex:Kp,fog_vertex:jp,fog_pars_vertex:Qp,fog_fragment:em,fog_pars_fragment:tm,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:bm,map_particle_fragment:wm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Em,morphinstance_vertex:Cm,morphcolor_vertex:Rm,morphnormal_vertex:Im,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:Hm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:o0,tonemapping_fragment:a0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:f0,uv_vertex:d0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:x0,backgroundCube_frag:v0,cube_vert:_0,cube_frag:y0,depth_vert:M0,depth_frag:S0,distance_vert:b0,distance_frag:w0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:E0,linedashed_frag:C0,meshbasic_vert:R0,meshbasic_frag:I0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:N0,meshnormal_vert:U0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:z0,meshphysical_vert:B0,meshphysical_frag:k0,meshtoon_vert:V0,meshtoon_frag:G0,points_vert:H0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:Z0},ye={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},oi={basic:{uniforms:ln([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ln([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ln([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ln([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ln([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new De(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ln([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ln([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ln([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ln([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ln([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ln([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:ln([ye.common,ye.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:ln([ye.lights,ye.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};oi.physical={uniforms:ln([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var sl={r:0,b:0,g:0},J0=new qe,rf=new ke;rf.set(-1,0,0,0,1,0,0,0,1);function $0(i,e,t,n,s,r){let o=new De(0),a=s===!0?0:1,h,c,u=null,f=0,l=null;function d(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let v=y.backgroundBlurriness>0;w=e.get(w,v)}return w}function m(y){let w=!1,v=d(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),w=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,w){let v=d(w);v&&v.isCubeTexture?(c===void 0&&(c=new Ke(new js(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:vs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,b,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rf),c.material.toneMapped=st.getTransfer(v.colorSpace)!==ct,(u!==v||f!==v.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,l=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Ke(new At(2,2),new Qe({name:"BackgroundMaterial",uniforms:vs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=st.getTransfer(v.colorSpace)!==ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,l=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function g(y,w){y.getRGB(sl,Pc(i)),t.buffers.color.setClear(sl.r,sl.g,sl.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:M,dispose:x}}function K0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(E,P,D,I,L){let O=!1,z=f(E,I,D,P);r!==z&&(r=z,c(r.object)),O=d(E,I,D,L),O&&m(E,I,D,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(E,P,D,I),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function h(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,P,D,I){let L=I.wireframe===!0,O=n[P.id];O===void 0&&(O={},n[P.id]=O);let z=E.isInstancedMesh===!0?E.id:0,X=O[z];X===void 0&&(X={},O[z]=X);let F=X[D.id];F===void 0&&(F={},X[D.id]=F);let H=F[L];return H===void 0&&(H=l(h()),F[L]=H),H}function l(E){let P=[],D=[],I=[];for(let L=0;L<t;L++)P[L]=0,D[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:I,object:E,attributes:{},index:null}}function d(E,P,D,I){let L=r.attributes,O=P.attributes,z=0,X=D.getAttributes();for(let F in X)if(X[F].location>=0){let Z=L[F],se=O[F];if(se===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),Z===void 0||Z.attribute!==se||se&&Z.data!==se.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function m(E,P,D,I){let L={},O=P.attributes,z=0,X=D.getAttributes();for(let F in X)if(X[F].location>=0){let Z=O[F];Z===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor));let se={};se.attribute=Z,Z&&Z.data&&(se.data=Z.data),L[F]=se,z++}r.attributes=L,r.attributesNum=z,r.index=I}function M(){let E=r.newAttributes;for(let P=0,D=E.length;P<D;P++)E[P]=0}function g(E){x(E,0)}function x(E,P){let D=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;D[E]=1,I[E]===0&&(i.enableVertexAttribArray(E),I[E]=1),L[E]!==P&&(i.vertexAttribDivisor(E,P),L[E]=P)}function y(){let E=r.newAttributes,P=r.enabledAttributes;for(let D=0,I=P.length;D<I;D++)P[D]!==E[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function w(E,P,D,I,L,O,z){z===!0?i.vertexAttribIPointer(E,P,D,L,O):i.vertexAttribPointer(E,P,D,I,L,O)}function v(E,P,D,I){M();let L=I.attributes,O=D.getAttributes(),z=P.defaultAttributeValues;for(let X in O){let F=O[X];if(F.location>=0){let H=L[X];if(H===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(H=E.instanceColor)),H!==void 0){let Z=H.normalized,se=H.itemSize,le=e.get(H);if(le===void 0)continue;let N=le.buffer,V=le.type,ie=le.bytesPerElement,ue=V===i.INT||V===i.UNSIGNED_INT||H.gpuType===Ma;if(H.isInterleavedBufferAttribute){let ne=H.data,ve=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Ge=H.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let be=0;be<F.locationSize;be++)x(F.location+be,ne.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<F.locationSize;be++)g(F.location+be);i.bindBuffer(i.ARRAY_BUFFER,N);for(let be=0;be<F.locationSize;be++)w(F.location+be,se/F.locationSize,V,Z,ve*ie,(Ge+se/F.locationSize*be)*ie,ue)}else{if(H.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)x(F.location+ne,H.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ne=0;ne<F.locationSize;ne++)g(F.location+ne);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ne=0;ne<F.locationSize;ne++)w(F.location+ne,se/F.locationSize,V,Z,se*ie,se/F.locationSize*ne*ie,ue)}}else if(z!==void 0){let Z=z[X];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(F.location,Z);break;case 3:i.vertexAttrib3fv(F.location,Z);break;case 4:i.vertexAttrib4fv(F.location,Z);break;default:i.vertexAttrib1fv(F.location,Z)}}}}y()}function _(){T();for(let E in n){let P=n[E];for(let D in P){let I=P[D];for(let L in I){let O=I[L];for(let z in O)u(O[z].object),delete O[z];delete I[L]}}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let D in P){let I=P[D];for(let L in I){let O=I[L];for(let z in O)u(O[z].object),delete O[z];delete I[L]}}delete n[E.id]}function p(E){for(let P in n){let D=n[P];for(let I in D){let L=D[I];if(L[E.id]===void 0)continue;let O=L[E.id];for(let z in O)u(O[z].object),delete O[z];delete L[E.id]}}}function S(E){for(let P in n){let D=n[P],I=E.isInstancedMesh===!0?E.id:0,L=D[I];if(L!==void 0){for(let O in L){let z=L[O];for(let X in z)u(z[X].object),delete z[X];delete L[O]}delete D[I],Object.keys(D).length===0&&delete n[P]}}}function T(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function j0(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function a(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let l=0;for(let d=0;d<u;d++)l+=c[d];t.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Q0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Nn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==an&&p!==Sn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=h(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:_,samples:b}}function eg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new ke,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,l){let d=f.length!==0||l||n!==0||s;return s=l,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,l){t=u(f,l,0)},this.setState=function(f,l,d){let m=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,w=y*4,v=x.clippingState||null;h.value=v,v=u(m,l,w,d);for(let _=0;_!==w;++_)v[_]=t[_];x.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,l,d,m){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=h.value,m!==!0||g===null){let x=d+M*4,y=l.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,v=d;w!==M;++w,v+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}var io=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:us});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===gn&&(t.minFilter=ot),new Qs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Fu=256,tg=3,ng=20,of=256,af=16,ig=3,sg=new k,rg=new De,ol=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new Ke(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sg}=r,h=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,l=h.autoClearColor,d=h.autoClearDepth,m=h.autoClearStencil,M=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,M===null&&(e.background=h.getClearColor(rg));let g=new Qs(n,s,u);return g.position.copy(a),g.update(h,e),h.autoClear=f,h.autoClearColor=l,h.autoClearDepth=d,h.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fu,Ec(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===nr?this._setSize(e.image.length===0?Fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ou(e,!1,!1),n=Math.log2(e)-tg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ou(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ps||e.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=og(),this._integrationMaterial=ag());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/af);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ig)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let h=a>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ou(i,e,t){return new io(i,{minFilter:gn,generateMipmaps:e,type:vn,colorSpace:br,depthBuffer:t})}function so(i,e,t){return new Qe({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:mn,blending:us,depthTest:!1,depthWrite:!1})}function og(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function ag(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function lg(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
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
	`)}function zu(){return so("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bu(){return so("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,d=!1){return l==null?null:d?o(l):r(l)}function r(l){if(l&&l.isTexture){let d=l.mapping;if(d===va||d===_a)if(e.has(l)){let m=e.get(l).texture;return a(m,l.mapping)}else{let m=l.image;if(m&&m.height>0){let M=new io(m.height);return M.fromEquirectangularTexture(i,l),e.set(l,M),l.addEventListener("dispose",c),a(M.texture,l.mapping)}else return null}}return l}function o(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let d=l.mapping,m=d===va||d===_a,M=d===ps||d===nr;if(m||M){let g=t.get(l),x=g!==void 0?g.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==x)return n===null&&(n=new ol(i)),g=m?n.fromEquirectangular(l,g):n.fromCubemap(l,g),g.texture.pmremVersion=l.pmremVersion,t.set(l,g),g.texture;if(g!==void 0)return g.texture;{let y=l.image;return m&&y&&y.height>0||M&&y&&h(y)?(n===null&&(n=new ol(i)),g=m?n.fromEquirectangular(l):n.fromCubemap(l),g.texture.pmremVersion=l.pmremVersion,t.set(l,g),l.addEventListener("dispose",u),g.texture):null}}}return l}function a(l,d){return d===va?l.mapping=ps:d===_a&&(l.mapping=nr),l}function h(l){let d=0,m=6;for(let M=0;M<m;M++)l[M]!==void 0&&d++;return d===m}function c(l){let d=l.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(l){let d=l.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_r("WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){h(m.target)}function h(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let M=r.get(m);M&&(e.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(m){let M=m.attributes;for(let g in M)e.update(M[g],i.ARRAY_BUFFER)}function f(m){let M=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=M!==null?M.array.length:g.array.length/3-1,w=g.count>=65535?Pr:Ir,v=new w(Math.ceil(y/3)*6,1),_=v.array;if(M!==null){let p=M.array;x=M.version;for(let S=0,T=0;S<y;S+=3){let A=p[S+0],E=p[S+1],P=p[S+2];_[T++]=A,_[T++]=E,_[T++]=E,_[T++]=P,_[T++]=P,_[T++]=A}}else{x=g.version;for(let p=0,S=0;p<y;p+=3){let T=p+0,A=p+1,E=p+2;_[S++]=T,_[S++]=A,_[S++]=A,_[S++]=E,_[S++]=E,_[S++]=T}}v.version=x;let b=r.get(m);b&&e.remove(b),r.set(m,v)}function l(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let M=s[m].deref();M!==void 0&&h(M)}}return{get:c,update:u,getWireframeAttribute:l,dispose:d}}function fg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,l){i.drawElements(n,l,r,f*o),t.update(l,n,1)}function c(f,l,d){d!==0&&(i.drawElementsInstanced(n,l,r,f*o,d),t.update(l,n,d))}function u(f,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,f,0,d);let M=0;for(let g=0;g<d;g++)M+=l[g];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=u}function dg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,e,t){let n=new WeakMap,s=new et;function r(o,a,h){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,l=n.get(a);if(l===void 0||l.count!==f){let T=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",T)};l!==void 0&&l.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),M===!0&&(w=3);let v=a.attributes.position.count*w,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*_*4*f),p=new Er(b,v,_,f);p.type=Sn,p.needsUpdate=!0;let S=w*4;for(let A=0;A<f;A++){let E=g[A],P=x[A],D=y[A],I=v*_*4*A;for(let L=0;L<E.count;L++){let O=L*S;d===!0&&(s.fromBufferAttribute(E,L),b[I+O+0]=s.x,b[I+O+1]=s.y,b[I+O+2]=s.z,b[I+O+3]=0),m===!0&&(s.fromBufferAttribute(P,L),b[I+O+4]=s.x,b[I+O+5]=s.y,b[I+O+6]=s.z,b[I+O+7]=0),M===!0&&(s.fromBufferAttribute(D,L),b[I+O+8]=s.x,b[I+O+9]=s.y,b[I+O+10]=s.z,b[I+O+11]=D.itemSize===4?s.w:1)}}l={count:f,texture:p,size:new Ne(v,_)},n.set(a,l),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let m=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function mg(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,l=e.get(c,f);if(r.get(l)!==u&&(e.update(l),r.set(l,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return l}function a(){r=new WeakMap}function h(c){let u=c.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var gg={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function xg(i,e,t,n,s,r){let o=new mt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,c=null,u=new gt;u.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $e([0,2,0,0,2,0],2));let f=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ke(u,f),d=new Ri(-1,1,1,-1,0,1),m=null,M=null,g=!1,x,y=null,w=[],v=!1;this.setSize=function(_,b){o.setSize(_,b),a!==null&&a.setSize(_,b),h!==null&&h.setSize(_,b);for(let p=0;p<w.length;p++){let S=w[p];S.setSize&&S.setSize(_,b)}},this.setEffects=function(_){w=_,v=w.length>0&&w[0].isRenderPass===!0;let b=o.width,p=o.height;w.length>0&&a===null&&(a=new mt(b,p,{type:vn,depthBuffer:!1,stencilBuffer:!1}),h=new mt(b,p,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(T=>T.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Qt(b,p),r===!0&&(c.format=Ii,c.type=ms)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let T=0;T<w.length;T++){let A=w[T];A.setSize&&A.setSize(b,p),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(_,b){if(g||_.toneMapping===si&&w.length===0)return!1;if(y=b,b!==null){let p=b.width,S=b.height;(o.width!==p||o.height!==S)&&this.setSize(p,S)}return v===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=si,!0},this.hasRenderPass=function(){return v},this.end=function(_,b){_.toneMapping=x,g=!0;let p=o,S=a;for(let T=0;T<w.length;T++){let A=w[T];A.enabled!==!1&&(A.render(_,S,p,b),A.needsSwap!==!1&&(p=S,S=S===a?h:a))}if(m!==_.outputColorSpace||M!==_.toneMapping){m=_.outputColorSpace,M=_.toneMapping,f.defines={},st.getTransfer(m)===ct&&(f.defines.SRGB_TRANSFER="");let T=gg[M];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,_.setRenderTarget(y),_.render(l,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var lf=new Lt,cf=new Qt(1,1),hf=new Ur(1),uf=new Er,ff=new Zs,df=new Nr,ku=[],Vu=[],Gu=new Float32Array(16),Hu=new Float32Array(9),Wu=new Float32Array(4);function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),Bt(t,n)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),Bt(t,n)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),Bt(t,n)}}function Tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function cl(i){return i.version===0&&(i.compareFunction=bc,i.needsUpdate=!0),i}function Dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cl(cf):r=lf,t.setTexture2D(e||r,s)}function Ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ff,s)}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cl(hf):r=df,t.setTextureCube(e||r,s)}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uf,s)}function Og(i){switch(i){case 5126:return vg;case 35664:return _g;case 35665:return yg;case 35666:return Mg;case 35674:return Sg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Eg;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Fg}}function zg(i,e){i.uniform1fv(this.addr,e)}function Bg(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function kg(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Vg(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function Gg(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hg(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wg(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xg(i,e){i.uniform1iv(this.addr,e)}function qg(i,e){i.uniform2iv(this.addr,e)}function Yg(i,e){i.uniform3iv(this.addr,e)}function Zg(i,e){i.uniform4iv(this.addr,e)}function Jg(i,e){i.uniform1uiv(this.addr,e)}function $g(i,e){i.uniform2uiv(this.addr,e)}function Kg(i,e){i.uniform3uiv(this.addr,e)}function jg(i,e){i.uniform4uiv(this.addr,e)}function Qg(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cl(cf):o=lf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function e1(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ff,r[o])}function t1(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cl(hf):o=df;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function n1(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||uf,r[o])}function i1(i){switch(i){case 5126:return zg;case 35664:return Bg;case 35665:return kg;case 35666:return Vg;case 35674:return Gg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return $g;case 36295:return Kg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}var Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Og(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i1(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function Xu(i,e){i.seq.push(e),i.map[e.id]=e}function s1(i,e,t){let n=i.name,s=n.length;for(Uc.lastIndex=0;;){let r=Uc.exec(n),o=Uc.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){Xu(t,c===void 0?new Oc(a,i,e):new zc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Bc(a),Xu(t,f)),t=f}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),h=e.getUniformLocation(t,a.name);s1(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function qu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r1=37297,o1=0;function a1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yu=new ke;function l1(i){st._getMatrix(Yu,st.workingColorSpace,i);let e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+a1(i.getShaderSource(e),a)}else return r}function c1(i,e){let t=l1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h1={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[pc]:"Neutral",[fc]:"Custom"};function u1(i,e){let t=h1[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new k;function f1(){st.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function p1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function no(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(g1,x1)}function x1(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kc(t)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(v1,_1)}function _1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var y1={[Xr]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function M1(i){return y1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S1={[nr]:"ENVMAP_MODE_REFRACTION"};function b1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w1={[qr]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function T1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w1[i.combine]||"ENVMAP_BLENDING_NONE"}function A1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=M1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=b1(t),f=T1(t),l=d1(t),d=p1(r),m=s.createProgram(),M,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(no).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(no).join(`
`),g.length>0&&(g+=`
`)):(M=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Je.tonemapping_pars_fragment:"",t.toneMapping!==si?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=kc(o),o=Ju(o,t),o=$u(o,t),a=kc(a),a=Ju(a,t),a=$u(a,t),o=Ku(o),a=Ku(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,M=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+M+o,w=x+g+a,v=qu(s,s.VERTEX_SHADER,y),_=qu(s,s.FRAGMENT_SHADER,w);s.attachShader(m,v),s.attachShader(m,_),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(A){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(_)||"",I=E.trim(),L=P.trim(),O=D.trim(),z=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,_);else{let F=Zu(s,v,"vertex"),H=Zu(s,_,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+F+`
`+H)}else I!==""?Fe("WebGLProgram: Program Info Log:",I):(L===""||O==="")&&(X=!1);X&&(A.diagnostics={runnable:z,programLog:I,vertexShader:{log:L,prefix:M},fragmentShader:{log:O,prefix:g}})}s.deleteShader(v),s.deleteShader(_),p=new sr(s,m),S=m1(s,m)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,r1)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=_,this}var E1=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function C1(i){return i===$i||i===jr||i===Qr}function R1(i,e,t,n,s,r){let o=new Cr,a=new Vc,h=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return h.add(p),p===0?"uv":`uv${p}`}function m(p,S,T,A,E,P){let D=A.fog,I=E.geometry,L=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||L,O),X=l[p.type],F=n.precision;p.precision!==null&&(F=n.getMaxPrecision(p.precision),F!==p.precision&&Fe("WebGLProgram.getParameters:",p.precision,"not supported, using",F,"instead."));let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=H!==void 0?H.length:0,se=0;I.morphAttributes.position!==void 0&&(se=1),I.morphAttributes.normal!==void 0&&(se=2),I.morphAttributes.color!==void 0&&(se=3);let le,N,V,ie;if(X){let _e=oi[X];le=_e.vertexShader,N=_e.fragmentShader}else{le=p.vertexShader,N=p.fragmentShader;let _e=a.getVertexShaderStage(p),ft=a.getFragmentShaderStage(p);a.update(p,_e,ft),V=_e.id,ie=ft.id}let ue=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ve=E.isInstancedMesh===!0,Ge=E.isBatchedMesh===!0,be=!!p.map,Ce=!!p.matcap,Pe=!!z,Re=Pe&&z.isPMREMTexture===!0,dt=!!p.aoMap,Be=!!p.lightMap,yt=!!p.bumpMap&&p.wireframe===!1,pt=!!p.normalMap,$t=!!p.displacementMap,St=!!p.emissiveMap,Ft=!!p.metalnessMap,hn=!!p.roughnessMap,On=p.anisotropy>0,W=p.clearcoat>0,zn=p.diffuseRoughness>0,bt=p.dispersion>0,wt=p.retroreflectivity>0,xe=p.iridescence>0,Ot=p.sheen>0,Ue=p.transmission>0,Ve=On&&!!p.anisotropyMap,U=W&&!!p.clearcoatMap,C=W&&!!p.clearcoatNormalMap,Y=W&&!!p.clearcoatRoughnessMap,re=zn&&!!p.diffuseRoughnessMap,te=xe&&!!p.iridescenceMap,ce=xe&&!!p.iridescenceThicknessMap,me=Ot&&!!p.sheenColorMap,j=Ot&&!!p.sheenRoughnessMap,Q=!!p.specularMap,fe=!!p.specularColorMap,B=!!p.specularIntensityMap,ee=Ue&&!!p.transmissionMap,K=Ue&&!!p.thicknessMap,de=!!p.gradientMap,ae=!!p.alphaMap,he=p.alphaTest>0,Ie=!!p.alphaHash,Ze=!!p.extensions,oe=si;p.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Le=Re?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xe={shaderID:X,shaderType:p.type,shaderName:p.name,vertexShader:le,fragmentShader:N,defines:p.defines,customVertexShaderID:V,customFragmentShaderID:ie,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:F,batching:Ge,batchingColor:Ge&&E._colorsTexture!==null,instancing:ve,instancingColor:ve&&E.instanceColor!==null,instancingMorph:ve&&E.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:be,matcap:Ce,envMap:Pe,envMapMode:Pe&&z.mapping,envMapPMREM:Re,envMapMaxLod:Re?Le.length-1:null,envMapSize:Re?Le[0].width:null,aoMap:dt,lightMap:Be,bumpMap:yt,normalMap:pt,displacementMap:$t,emissiveMap:St,normalMapObjectSpace:pt&&p.normalMapType===Mu,normalMapTangentSpace:pt&&p.normalMapType===eo,packedNormalMap:pt&&p.normalMapType===eo&&C1(p.normalMap.format),metalnessMap:Ft,roughnessMap:hn,anisotropy:On,anisotropyMap:Ve,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:Y,diffuseRoughness:zn,diffuseRoughnessMap:re,dispersion:bt,retroreflection:wt,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Ot,sheenColorMap:me,sheenRoughnessMap:j,specularMap:Q,specularColorMap:fe,specularIntensityMap:B,transmission:Ue,transmissionMap:ee,thicknessMap:K,gradientMap:de,opaque:p.transparent===!1&&p.blending===tr&&p.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:Ie,combine:p.combine,mapUv:be&&d(p.map.channel),aoMapUv:dt&&d(p.aoMap.channel),lightMapUv:Be&&d(p.lightMap.channel),bumpMapUv:yt&&d(p.bumpMap.channel),normalMapUv:pt&&d(p.normalMap.channel),displacementMapUv:$t&&d(p.displacementMap.channel),emissiveMapUv:St&&d(p.emissiveMap.channel),metalnessMapUv:Ft&&d(p.metalnessMap.channel),roughnessMapUv:hn&&d(p.roughnessMap.channel),anisotropyMapUv:Ve&&d(p.anisotropyMap.channel),clearcoatMapUv:U&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(p.sheenRoughnessMap.channel),specularMapUv:Q&&d(p.specularMap.channel),specularColorMapUv:fe&&d(p.specularColorMap.channel),specularIntensityMapUv:B&&d(p.specularIntensityMap.channel),transmissionMapUv:ee&&d(p.transmissionMap.channel),thicknessMapUv:K&&d(p.thicknessMap.channel),alphaMapUv:ae&&d(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(pt||On),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!I.attributes.uv&&(be||ae),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&pt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:be&&p.map.isVideoTexture===!0&&st.getTransfer(p.map.colorSpace)===ct,decodeVideoTextureEmissive:St&&p.emissiveMap.isVideoTexture===!0&&st.getTransfer(p.emissiveMap.colorSpace)===ct,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ht,flipSided:p.side===mn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ze&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&p.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Xe.vertexUv1s=h.has(1),Xe.vertexUv2s=h.has(2),Xe.vertexUv3s=h.has(3),h.clear(),Xe}function M(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)S.push(T),S.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(g(S,p),x(S,p),S.push(i.outputColorSpace)),S.push(p.customProgramCacheKey),S.join()}function g(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbes),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function x(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let S=l[p.type],T;if(S){let A=oi[S];T=Du.clone(A.uniforms)}else T=p.uniforms;return T}function w(p,S){let T=u.get(S);return T!==void 0?++T.usedTimes:(T=new A1(i,S,p,s),c.push(T),u.set(S,T)),T}function v(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function _(p){a.remove(p)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:_,programs:c,dispose:b}}function I1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function P1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ef(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l){let d=0;return l.isInstancedMesh&&(d+=2),l.isSkinnedMesh&&(d+=1),d}function a(l,d,m,M,g,x){let y=i[e];return y===void 0?(y={id:l.id,object:l,geometry:d,material:m,materialVariant:o(l),groupOrder:M,renderOrder:l.renderOrder,z:g,group:x},i[e]=y):(y.id=l.id,y.object=l,y.geometry=d,y.material=m,y.materialVariant=o(l),y.groupOrder=M,y.renderOrder=l.renderOrder,y.z=g,y.group=x),e++,y}function h(l,d,m,M,g,x,y){y.reversedDepth===!0&&(g=-g);let w=a(l,d,m,M,g,x);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(l,d,m,M,g,x){let y=a(l,d,m,M,g,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(l,d){t.length>1&&t.sort(l||P1),n.length>1&&n.sort(d||Qu),s.length>1&&s.sort(d||Qu)}function f(){for(let l=e,d=i.length;l<d;l++){let m=i[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:f,sort:u}}function L1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ef,i.set(n,[o])):s>=r.length?(o=new ef,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new De};break;case"SpotLight":t={position:new k,direction:new k,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function N1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U1=0;function F1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O1(i){let e=new D1,t=N1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new qe,o=new qe;function a(c){let u=0,f=0,l=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,m=0,M=0,g=0,x=0,y=0,w=0,v=0,_=0,b=0,p=0,S=0,T=0,A=0;c.sort(F1);for(let P=0,D=c.length;P<D;P++){let I=c[P],L=I.color,O=I.intensity,z=I.distance,X=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$i?X=I.shadow.map.texture:X=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=L.r*O,f+=L.g*O,l+=L.b*O;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],O);A++}else if(I.isSunLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,Z=t.get(I);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=X;let se=H.getViewportCount();for(let le=0;le<se;le++)n.sunShadowMatrix[M+le]=H.getMatrix(le),n.sunShadowCascade[M+le]=H._cascadeData[le];M+=se,m++}n.sun[d]=F,d++}else if(I.isDirectionalLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,Z=t.get(I);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=I.shadow.matrix,_++}n.directional[g]=F,g++}else if(I.isSpotLight){let F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(L).multiplyScalar(O),F.distance=z,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[y]=F;let H=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,H.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[y]=H.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=X,p++}y++}else if(I.isRectAreaLight){let F=e.get(I);F.color.copy(L).multiplyScalar(O),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=F,w++}else if(I.isPointLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let H=I.shadow,Z=t.get(I);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,n.pointShadow[x]=Z,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=I.shadow.matrix,b++}n.point[x]=F,x++}else if(I.isHemisphereLight){let F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(O),F.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[v]=F,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=l;let E=n.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==w||E.hemiLength!==v||E.numSunShadows!==m||E.numDirectionalShadows!==_||E.numPointShadows!==b||E.numSpotShadows!==p||E.numSpotMaps!==S||E.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=w,n.point.length=x,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,E.sunLength=d,E.directionalLength=g,E.pointLength=x,E.spotLength=y,E.rectAreaLength=w,E.hemiLength=v,E.numSunShadows=m,E.numDirectionalShadows=_,E.numPointShadows=b,E.numSpotShadows=p,E.numSpotMaps=S,E.numLightProbes=A,n.version=U1++)}function h(c,u){let f=0,l=0,d=0,m=0,M=0,g=0,x=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let _=n.sun[f];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let _=n.directional[l];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),l++}else if(v.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),m++}else if(v.isRectAreaLight){let _=n.rectArea[M];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:a,setupView:h,state:n}}function tf(i){let e=new O1(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function h(){e.setup(t),s.sort((f,l)=>f.priority-l.priority||f.id-l.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:a}}function z1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new tf(i),e.set(s,[a])):r>=o.length?(a=new tf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`,V1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],G1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],nf=new qe,to=new k,Fc=new k;function H1(i,e,t){let n=new Xi,s=new Ne,r=new Ne,o=new et,a=new sa,h=new ra,c={},u=t.maxTextureSize,f={[Ji]:mn,[mn]:Ji,[ht]:ht},l=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:B1,fragmentShader:k1}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let m=new gt;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ke(m,l),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let x=this.type;this.render=function(b,p,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===jh&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let T=i.getRenderTarget(),A=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(us),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=x!==this.type;D&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(L=>L.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,L=b.length;I<L;I++){let O=b[I],z=O.shadow;if(z===void 0){Fe("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=F,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===er){if(O.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new mt(s.x,s.y,{format:$i,type:vn,minFilter:ot,magFilter:ot,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new Qt(s.x,s.y,Sn),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=Ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt}else O.isPointLight?(z.map=new io(s.x),z.map.depthTexture=new Ur(s.x,xn)):(z.map=new mt(s.x,s.y),z.map.depthTexture=new Qt(s.x,s.y,xn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=Ai,this.type===Xr?(z.map.depthTexture.compareFunction=F?Sc:gs,z.map.depthTexture.minFilter=ot,z.map.depthTexture.magFilter=ot):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let H=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,S);let Z=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let se=0;se<H;se++){let le=z.getCamera(se);if(O.isPointLight){let N=z.camera,V=z.matrix,ie=O.distance||N.far;ie!==N.far&&(N.far=ie,N.updateProjectionMatrix()),to.setFromMatrixPosition(O.matrixWorld),N.position.copy(to),Fc.copy(N.position),Fc.add(V1[se]),N.up.copy(G1[se]),N.lookAt(Fc),N.updateMatrixWorld(),V.makeTranslation(-to.x,-to.y,-to.z),nf.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nf,N.coordinateSystem,N.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,se),i.clear();else{se===0&&(i.setRenderTarget(z.map),i.clear());let N=z.getViewport(se);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),P.viewport(o)}n=z.getFrustum(se),v(p,S,le,O,Z,this.type)}z.isPointLightShadow!==!0&&this.type===er&&y(z,S),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(T,A,E)};function y(b,p){let S=e.update(M);l.defines.VSM_SAMPLES!==b.blurSamples&&(l.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new mt(s.x,s.y,{format:$i,type:vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),l.uniforms.shadow_pass.value=b.map.depthTexture,l.uniforms.resolution.value.set(b.map.width,b.map.height),l.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,S,l,M,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,S,d,M,null)}function w(b,p,S,T){let A=null,E=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)A=E;else if(A=S.isPointLight===!0?h:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=A.uuid,D=p.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let L=I[D];L===void 0&&(L=A.clone(),I[D]=L,p.addEventListener("dispose",_)),A=L}if(A.visible=p.visible,A.wireframe=p.wireframe,T===er?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:f[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=S}return A}function v(b,p,S,T,A,E){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===er)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let I=e.update(b),L=b.material;if(Array.isArray(L)){let O=I.groups;for(let z=0,X=O.length;z<X;z++){let F=O[z],H=L[F.materialIndex];if(H&&H.visible){let Z=w(b,H,T,E);b.onBeforeShadow(i,b,p,S,I,Z,F),i.renderBufferDirect(S,null,I,Z,b,F),b.onAfterShadow(i,b,p,S,I,Z,F)}}}else if(L.visible){let O=w(b,L,T,E);b.onBeforeShadow(i,b,p,S,I,O,null),i.renderBufferDirect(S,null,I,O,b,null),b.onAfterShadow(i,b,p,S,I,O,null)}}let D=b.children;for(let I=0,L=D.length;I<L;I++)v(D[I],p,S,T,A,E)}function _(b){b.target.removeEventListener("dispose",_);for(let S in c){let T=c[S],A=b.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function W1(i,e){function t(){let B=!1,ee=new et,K=null,de=new et(0,0,0,0);return{setMask:function(ae){K!==ae&&!B&&(i.colorMask(ae,ae,ae,ae),K=ae)},setLocked:function(ae){B=ae},setClear:function(ae,he,Ie,Ze,oe){oe===!0&&(ae*=Ze,he*=Ze,Ie*=Ze),ee.set(ae,he,Ie,Ze),de.equals(ee)===!1&&(i.clearColor(ae,he,Ie,Ze),de.copy(ee))},reset:function(){B=!1,K=null,de.set(-1,0,0,0)}}}function n(){let B=!1,ee=!1,K=null,de=null,ae=null;return{setReversed:function(he){if(ee!==he){let Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ee=he;let Ze=ae;ae=null,this.setClear(Ze)}},getReversed:function(){return ee},setTest:function(he){he?ne(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(he){K!==he&&!B&&(i.depthMask(he),K=he)},setFunc:function(he){if(ee&&(he=Pu[he]),de!==he){switch(he){case Go:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=he}},setLocked:function(he){B=he},setClear:function(he){ae!==he&&(ae=he,ee&&(he=1-he),i.clearDepth(he))},reset:function(){B=!1,K=null,de=null,ae=null,ee=!1}}}function s(){let B=!1,ee=null,K=null,de=null,ae=null,he=null,Ie=null,Ze=null,oe=null;return{setTest:function(Le){B||(Le?ne(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Le){ee!==Le&&!B&&(i.stencilMask(Le),ee=Le)},setFunc:function(Le,Xe,_e){(K!==Le||de!==Xe||ae!==_e)&&(i.stencilFunc(Le,Xe,_e),K=Le,de=Xe,ae=_e)},setOp:function(Le,Xe,_e){(he!==Le||Ie!==Xe||Ze!==_e)&&(i.stencilOp(Le,Xe,_e),he=Le,Ie=Xe,Ze=_e)},setLocked:function(Le){B=Le},setClear:function(Le){oe!==Le&&(i.clearStencil(Le),oe=Le)},reset:function(){B=!1,ee=null,K=null,de=null,ae=null,he=null,Ie=null,Ze=null,oe=null}}}let r=new t,o=new n,a=new s,h={},c=new WeakMap,u={},f={},l={},d=new WeakMap,m=[],M=null,g=!1,x=null,y=null,w=null,v=null,_=null,b=null,p=null,S=new De(0,0,0),T=0,A=!1,E=null,P=null,D=null,I=null,L=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=X>=2);let H=null,Z={},se=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),N=new et().fromArray(se),V=new et().fromArray(le);function ie(B,ee,K,de){let ae=new Uint8Array(4),he=i.createTexture();i.bindTexture(B,he),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<K;Ie++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ee+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return he}let ue={};ue[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Hs),yt(!1),pt(ic),ne(i.CULL_FACE),dt(us);function ne(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function ve(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ge(B,ee){return l[B]!==ee?(i.bindFramebuffer(B,ee),l[B]=ee,B===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=ee),B===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function be(B,ee){let K=m,de=!1;if(B){K=d.get(ee),K===void 0&&(K=[],d.set(ee,K));let ae=B.textures;if(K.length!==ae.length||K[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ie=ae.length;he<Ie;he++)K[he]=i.COLOR_ATTACHMENT0+he;K.length=ae.length,de=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,de=!0);de&&i.drawBuffers(K)}function Ce(B){return M!==B?(i.useProgram(B),M=B,!0):!1}let Pe={[ds]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};Pe[nu]=i.MIN,Pe[iu]=i.MAX;let Re={[su]:i.ZERO,[ru]:i.ONE,[ou]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[du]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(B,ee,K,de,ae,he,Ie,Ze,oe,Le){if(B===us){g===!0&&(ve(i.BLEND),g=!1);return}if(g===!1&&(ne(i.BLEND),g=!0),B!==Qh){if(B!==x||Le!==A){if((y!==ds||_!==ds)&&(i.blendEquation(i.FUNC_ADD),y=ds,_=ds),Le)switch(B){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",B);break}else switch(B){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",B);break}w=null,v=null,b=null,p=null,S.set(0,0,0),T=0,x=B,A=Le}return}ae=ae||ee,he=he||K,Ie=Ie||de,(ee!==y||ae!==_)&&(i.blendEquationSeparate(Pe[ee],Pe[ae]),y=ee,_=ae),(K!==w||de!==v||he!==b||Ie!==p)&&(i.blendFuncSeparate(Re[K],Re[de],Re[he],Re[Ie]),w=K,v=de,b=he,p=Ie),(Ze.equals(S)===!1||oe!==T)&&(i.blendColor(Ze.r,Ze.g,Ze.b,oe),S.copy(Ze),T=oe),x=B,A=!1}function Be(B,ee){B.side===ht?ve(i.CULL_FACE):ne(i.CULL_FACE);let K=B.side===mn;ee&&(K=!K),yt(K),B.blending===tr&&B.transparent===!1?dt(us):dt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let de=B.stencilWrite;a.setTest(de),de&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),St(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(B){E!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),E=B)}function pt(B){B!==$h?(ne(i.CULL_FACE),B!==P&&(B===ic?i.cullFace(i.BACK):B===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),P=B}function $t(B){B!==D&&(z&&i.lineWidth(B),D=B)}function St(B,ee,K){B?(ne(i.POLYGON_OFFSET_FILL),(I!==ee||L!==K)&&(I=ee,L=K,o.getReversed()&&(ee=-ee,K=-K),i.polygonOffset(ee,K))):ve(i.POLYGON_OFFSET_FILL)}function Ft(B){B?ne(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function hn(B){B===void 0&&(B=i.TEXTURE0+O-1),H!==B&&(i.activeTexture(B),H=B)}function On(B,ee,K){K===void 0&&(H===null?K=i.TEXTURE0+O-1:K=H);let de=Z[K];de===void 0&&(de={type:void 0,texture:void 0},Z[K]=de),(de.type!==B||de.texture!==ee)&&(H!==K&&(i.activeTexture(K),H=K),i.bindTexture(B,ee||ue[B]),de.type=B,de.texture=ee)}function W(){let B=Z[H];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function zn(){try{i.compressedTexImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function wt(){try{i.texSubImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function xe(){try{i.texSubImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function Ve(){try{i.texStorage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function U(){try{i.texStorage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function C(){try{i.texImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function Y(){try{i.texImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function re(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function te(B,ee){f[B]!==ee&&(i.pixelStorei(B,ee),f[B]=ee)}function ce(B){N.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),N.copy(B))}function me(B){V.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function j(B,ee){let K=c.get(ee);K===void 0&&(K=new WeakMap,c.set(ee,K));let de=K.get(B);de===void 0&&(de=i.getUniformBlockIndex(ee,B.name),i.uniformBlockBinding(ee,de,de),K.set(B,de))}function Q(B,ee,K){let ae=c.get(ee).get(B);h[ae]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,K),h[ae]=K)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},H=null,Z={},l={},h={},d=new WeakMap,m=[],M=null,g=!1,x=null,y=null,w=null,v=null,_=null,b=null,p=null,S=new De(0,0,0),T=0,A=!1,E=null,P=null,D=null,I=null,L=null,N.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ve,bindFramebuffer:Ge,drawBuffers:be,useProgram:Ce,setBlending:dt,setMaterial:Be,setFlipSided:yt,setCullFace:pt,setLineWidth:$t,setPolygonOffset:St,setScissorTest:Ft,activeTexture:hn,bindTexture:On,unbindTexture:W,compressedTexImage2D:zn,compressedTexImage3D:bt,texImage2D:C,texImage3D:Y,pixelStorei:te,getParameter:re,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Ve,texStorage3D:U,texSubImage2D:wt,texSubImage3D:xe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ue,scissor:ce,viewport:me,reset:fe}}function X1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,f=new Set,l,d=new WeakMap,m=new Set,M=new FinalizationRegistry(U=>m.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,C){return g?new OffscreenCanvas(U,C):Tr("canvas")}function y(U,C,Y){let re=1,te=Ve(U);if((te.width>Y||te.height>Y)&&(re=Y/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ce=Math.floor(re*te.width),me=Math.floor(re*te.height);l===void 0&&(l=x(ce,me));let j=C?x(ce,me):l;return j.width=ce,j.height=me,j.getContext("2d").drawImage(U,0,0,ce,me),Fe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+me+")."),j}else return"data"in U&&Fe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),U;return U}function w(U){return U.generateMipmaps}function v(U){i.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,C,Y,re,te,ce=!1){if(U!==null){if(i[U]!==void 0)return i[U];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=C;if(C===i.RED&&(Y===i.FLOAT&&(j=i.R32F),Y===i.HALF_FLOAT&&(j=i.R16F),Y===i.UNSIGNED_BYTE&&(j=i.R8),Y===i.UNSIGNED_SHORT&&me&&(j=me.R16_EXT),Y===i.SHORT&&me&&(j=me.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.R8UI),Y===i.UNSIGNED_SHORT&&(j=i.R16UI),Y===i.UNSIGNED_INT&&(j=i.R32UI),Y===i.BYTE&&(j=i.R8I),Y===i.SHORT&&(j=i.R16I),Y===i.INT&&(j=i.R32I)),C===i.RG&&(Y===i.FLOAT&&(j=i.RG32F),Y===i.HALF_FLOAT&&(j=i.RG16F),Y===i.UNSIGNED_BYTE&&(j=i.RG8),Y===i.UNSIGNED_SHORT&&me&&(j=me.RG16_EXT),Y===i.SHORT&&me&&(j=me.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RG8UI),Y===i.UNSIGNED_SHORT&&(j=i.RG16UI),Y===i.UNSIGNED_INT&&(j=i.RG32UI),Y===i.BYTE&&(j=i.RG8I),Y===i.SHORT&&(j=i.RG16I),Y===i.INT&&(j=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(j=i.RGB16UI),Y===i.UNSIGNED_INT&&(j=i.RGB32UI),Y===i.BYTE&&(j=i.RGB8I),Y===i.SHORT&&(j=i.RGB16I),Y===i.INT&&(j=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),Y===i.UNSIGNED_INT&&(j=i.RGBA32UI),Y===i.BYTE&&(j=i.RGBA8I),Y===i.SHORT&&(j=i.RGBA16I),Y===i.INT&&(j=i.RGBA32I)),C===i.RGB&&(Y===i.UNSIGNED_SHORT&&me&&(j=me.RGB16_EXT),Y===i.SHORT&&me&&(j=me.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),C===i.RGBA){let Q=ce?wr:st.getTransfer(te);Y===i.FLOAT&&(j=i.RGBA32F),Y===i.HALF_FLOAT&&(j=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(j=Q===ct?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&me&&(j=me.RGBA16_EXT),Y===i.SHORT&&me&&(j=me.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function p(U,C){let Y;return U?C===null||C===xn||C===ms?Y=i.DEPTH24_STENCIL8:C===Sn?Y=i.DEPTH32F_STENCIL8:C===ir&&(Y=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===xn||C===ms?Y=i.DEPTH_COMPONENT24:C===Sn?Y=i.DEPTH_COMPONENT32F:C===ir&&(Y=i.DEPTH_COMPONENT16),Y}function S(U,C){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==qt&&U.minFilter!==ot?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function T(U){let C=new WeakRef(U);n.get(U).__ref=C,m.add(C),M.register(U,C,C)}function A(U){let C=n.get(U).__ref;C!==void 0&&(m.delete(C),M.unregister(C))}function E(U){D(U.target)}function P(U){I(U.target)}function D(U){U.removeEventListener("dispose",E),A(U),O(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function I(U){U.removeEventListener("dispose",P),A(U),X(U)}function L(){for(let U of m){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):D(C))}m.clear(),f.clear()}function O(U){let C=n.get(U);if(C.__webglInit===void 0)return;let Y=U.source,re=d.get(Y);if(re){let te=re[C.__cacheKey];te.usedTimes--,te.usedTimes===0&&z(U),Object.keys(re).length===0&&d.delete(Y)}n.remove(U)}function z(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let Y=U.source,re=d.get(Y);delete re[C.__cacheKey],o.memory.textures--}function X(U){let C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Y=U.depthTexture;if(Y&&Y.renderTarget===U&&D(Y),U.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let ce=0;ce<C.__webglFramebuffer[te].length;ce++)i.deleteFramebuffer(C.__webglFramebuffer[te][ce]);else i.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)i.deleteFramebuffer(C.__webglFramebuffer[te]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let re=U.textures;for(let te=0,ce=re.length;te<ce;te++){let me=n.get(re[te]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(re[te])}n.remove(U)}let F=0;function H(){F=0}function Z(){return F}function se(U){F=U}function le(){let U=F;return U>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,U}function N(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function V(U,C){let Y=n.get(U);if(U.isVideoTexture&&Ot(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Y.__version!==U.version){let re=U.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(Y,U,C);return}}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function ie(U,C){let Y=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){Be(Y,U,C);return}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function ue(U,C){let Y=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){Be(Y,U,C);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function ne(U,C){let Y=n.get(U);if(U.version>0&&Y.__version!==U.version){yt(Y,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}let ve={[dn]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Ti]:i.MIRRORED_REPEAT},Ge={[qt]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[ot]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[gn]:i.LINEAR_MIPMAP_LINEAR},be={[bu]:i.NEVER,[bc]:i.ALWAYS,[wu]:i.LESS,[gs]:i.LEQUAL,[Tu]:i.EQUAL,[Sc]:i.GEQUAL,[Au]:i.GREATER,[Eu]:i.NOTEQUAL};function Ce(U,C){if(C.type===Sn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===ot||C.magFilter===ya||C.magFilter===Yr||C.magFilter===gn||C.minFilter===ot||C.minFilter===ya||C.minFilter===Yr||C.minFilter===gn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ve[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ve[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ve[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Ge[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Ge[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,be[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===qt||C.minFilter!==Yr&&C.minFilter!==gn||C.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Pe(U,C){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",E),T(C));let re=C.source,te=d.get(re);te===void 0&&(te={},d.set(re,te));let ce=N(C);if(ce!==U.__cacheKey){te[ce]===void 0&&(te[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),te[ce].usedTimes++;let me=te[U.__cacheKey];me!==void 0&&(te[U.__cacheKey].usedTimes--,me.usedTimes===0&&z(C)),U.__cacheKey=ce,U.__webglTexture=te[ce].texture}return Y}function Re(U,C,Y){return Math.floor(Math.floor(U/Y)/C)}function dt(U,C,Y,re){let ce=U.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Y,re,C.data);else{ce.sort((B,ee)=>B.start-ee.start);let me=0;for(let B=1;B<ce.length;B++){let ee=ce[me],K=ce[B],de=ee.start+ee.count,ae=Re(K.start,C.width,4),he=Re(ee.start,C.width,4);K.start<=de+1&&ae===he&&Re(K.start+K.count-1,C.width,4)===ae?ee.count=Math.max(ee.count,K.start+K.count-ee.start):(++me,ce[me]=K)}ce.length=me+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let B=0,ee=ce.length;B<ee;B++){let K=ce[B],de=Math.floor(K.start/4),ae=Math.ceil(K.count/4),he=de%C.width,Ie=Math.floor(de/C.width),Ze=ae,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,he,Ie,Ze,oe,Y,re,C.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Be(U,C,Y){let re=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=i.TEXTURE_3D);let te=Pe(U,C),ce=C.source;t.bindTexture(re,U.__webglTexture,i.TEXTURE0+Y);let me=n.get(ce);if(ce.version!==me.__version||te===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),Le=C.colorSpace===Pi?null:st.getPrimaries(C.colorSpace),Xe=C.colorSpace===Pi||oe===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let Q=y(C.image,!1,s.maxTextureSize);Q=Ue(C,Q);let fe=r.convert(C.format,C.colorSpace),B=r.convert(C.type),ee=b(C.internalFormat,fe,B,C.normalized,C.colorSpace,C.isVideoTexture);Ce(re,C);let K,de=C.mipmaps,ae=C.isVideoTexture!==!0,he=me.__version===void 0||te===!0,Ie=ce.dataReady,Ze=S(C,Q);if(C.isDepthTexture)ee=p(C.format===Ii,C.type),he&&(ae?t.texStorage2D(i.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ee,Q.width,Q.height,0,fe,B,null));else if(C.isDataTexture)if(de.length>0){ae&&he&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,de[0].width,de[0].height);for(let oe=0,Le=de.length;oe<Le;oe++)K=de[oe],ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,fe,B,K.data):t.texImage2D(i.TEXTURE_2D,oe,ee,K.width,K.height,0,fe,B,K.data);C.generateMipmaps=!1}else ae?(he&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,Q.width,Q.height),Ie&&dt(C,Q,fe,B)):t.texImage2D(i.TEXTURE_2D,0,ee,Q.width,Q.height,0,fe,B,Q.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ae&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ee,de[0].width,de[0].height,Q.depth);for(let oe=0,Le=de.length;oe<Le;oe++)if(K=de[oe],C.format!==Nn)if(fe!==null)if(ae){if(Ie)if(C.layerUpdates.size>0){let Xe=Nc(K.width,K.height,C.format,C.type);for(let _e of C.layerUpdates){let ft=K.data.subarray(_e*Xe/K.data.BYTES_PER_ELEMENT,(_e+1)*Xe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,_e,K.width,K.height,1,fe,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,fe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ee,K.width,K.height,Q.depth,0,K.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,fe,B,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ee,K.width,K.height,Q.depth,0,fe,B,K.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ae&&he&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,de[0].width,de[0].height);for(let oe=0,Le=de.length;oe<Le;oe++)K=de[oe],C.format!==Nn?fe!==null?ae?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ee,K.width,K.height,0,K.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,fe,B,K.data):t.texImage2D(i.TEXTURE_2D,oe,ee,K.width,K.height,0,fe,B,K.data)}else if(C.isDataArrayTexture)if(ae){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ee,Q.width,Q.height,Q.depth),Ie)if(C.layerUpdates.size>0){let oe=Nc(Q.width,Q.height,C.format,C.type);for(let Le of C.layerUpdates){let Xe=Q.data.subarray(Le*oe/Q.data.BYTES_PER_ELEMENT,(Le+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,Q.width,Q.height,1,fe,B,Xe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,B,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,fe,B,Q.data);else if(C.isData3DTexture)ae?(he&&t.texStorage3D(i.TEXTURE_3D,Ze,ee,Q.width,Q.height,Q.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,B,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,fe,B,Q.data);else if(C.isFramebufferTexture){if(he)if(ae)t.texStorage2D(i.TEXTURE_2D,Ze,ee,Q.width,Q.height);else{let oe=Q.width,Le=Q.height;for(let Xe=0;Xe<Ze;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,ee,oe,Le,0,fe,B,null),oe>>=1,Le>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Q.parentNode!==oe){oe.appendChild(Q),f.add(C),oe.onpaint=Le=>{let Xe=Le.changedElements;for(let _e of f)Xe.includes(_e.image)&&(_e.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let Xe=i.RGBA,_e=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,_e,ft,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&he){let oe=Ve(de[0]);t.texStorage2D(i.TEXTURE_2D,Ze,ee,oe.width,oe.height)}for(let oe=0,Le=de.length;oe<Le;oe++)K=de[oe],ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,fe,B,K):t.texImage2D(i.TEXTURE_2D,oe,ee,fe,B,K);C.generateMipmaps=!1}else if(ae){if(he){let oe=Ve(Q);t.texStorage2D(i.TEXTURE_2D,Ze,ee,oe.width,oe.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,B,Q)}else t.texImage2D(i.TEXTURE_2D,0,ee,fe,B,Q);w(C)&&C.mipmapsAutoUpdate===!0&&v(re),me.__version=ce.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function yt(U,C,Y){if(C.image.length!==6)return;let re=Pe(U,C),te=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Y);let ce=n.get(te);if(te.version!==ce.__version||re===!0){t.activeTexture(i.TEXTURE0+Y);let me=st.getPrimaries(st.workingColorSpace),j=C.colorSpace===Pi?null:st.getPrimaries(C.colorSpace),Q=C.colorSpace===Pi||me===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let fe=C.isCompressedTexture||C.image[0].isCompressedTexture,B=C.image[0]&&C.image[0].isDataTexture,ee=[];for(let _e=0;_e<6;_e++)!fe&&!B?ee[_e]=y(C.image[_e],!0,s.maxCubemapSize):ee[_e]=B?C.image[_e].image:C.image[_e],ee[_e]=Ue(C,ee[_e]);let K=ee[0],de=r.convert(C.format,C.colorSpace),ae=r.convert(C.type),he=b(C.internalFormat,de,ae,C.normalized,C.colorSpace),Ie=C.isVideoTexture!==!0,Ze=ce.__version===void 0||re===!0,oe=te.dataReady,Le=S(C,K);Ce(i.TEXTURE_CUBE_MAP,C);let Xe;if(C.isDepthTexture){if(he=p(C.format===Ii,C.type),Ze)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,K.width,K.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,K.width,K.height,0,de,ae,null)}else if(fe){Ie&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,he,K.width,K.height);for(let _e=0;_e<6;_e++){Xe=ee[_e].mipmaps;for(let ft=0;ft<Xe.length;ft++){let Ht=Xe[ft];C.format!==Nn?de!==null?Ie?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,0,0,Ht.width,Ht.height,de,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,he,Ht.width,Ht.height,0,Ht.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,0,0,Ht.width,Ht.height,de,ae,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,he,Ht.width,Ht.height,0,de,ae,Ht.data)}}}else{if(Xe=C.mipmaps,Ie&&Ze){Xe.length>0&&Le++;let _e=Ve(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,he,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(B){Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ee[_e].width,ee[_e].height,de,ae,ee[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,ee[_e].width,ee[_e].height,0,de,ae,ee[_e].data);for(let ft=0;ft<Xe.length;ft++){let Oi=Xe[ft].image[_e].image;Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,0,0,Oi.width,Oi.height,de,ae,Oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,he,Oi.width,Oi.height,0,de,ae,Oi.data)}}else{Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de,ae,ee[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,de,ae,ee[_e]);for(let ft=0;ft<Xe.length;ft++){let Ht=Xe[ft];Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,0,0,de,ae,Ht.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,he,de,ae,Ht.image[_e])}}}w(C)&&C.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ce.__version=te.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function pt(U,C,Y,re,te,ce){let me=r.convert(Y.format,Y.colorSpace),j=r.convert(Y.type),Q=b(Y.internalFormat,me,j,Y.normalized,Y.colorSpace),fe=n.get(C),B=n.get(Y);if(B.__renderTarget=C,!fe.__hasExternalTextures){let ee=Math.max(1,C.width>>ce),K=Math.max(1,C.height>>ce);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,Q,ee,K,C.depth,0,me,j,null):t.texImage2D(te,ce,Q,ee,K,0,me,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),xe(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,B.__webglTexture,0,wt(C)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,te,B.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(U,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let re=C.depthTexture,te=re&&re.isDepthTexture?re.type:null,ce=p(C.stencilBuffer,te),me=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(C),ce,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(C),ce,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,U)}else{let re=C.textures;for(let te=0;te<re.length;te++){let ce=re[te],me=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),Q=b(ce.internalFormat,me,j,ce.normalized,ce.colorSpace);xe(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(C),Q,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(C),Q,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Q,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(U,C,Y){let re=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(C.depthTexture);te.__renderTarget=C;let ce=re?C.depthTexture.image[0]:C.depthTexture.image;(!te.__webglTexture||ce.width!==C.width||ce.height!==C.height)&&(ce.width=C.width,ce.height=C.height,C.depthTexture.needsUpdate=!0),re?ne(C.depthTexture,0):V(C.depthTexture,0);let me=te.__webglTexture,j=wt(C),Q=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,fe=C.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ai)xe(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,Q,me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,fe,Q,me,0);else if(C.depthTexture.format===Ii)xe(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,Q,me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,fe,Q,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(U){let C=n.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let re=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),re){let te=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),C.__depthDisposeCallback=te}C.__boundDepthTexture=re}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(Y)for(let re=0;re<6;re++)St(C.__webglFramebuffer[re],U,re);else U.texture.mipmaps.length>0?St(C.__webglFramebuffer[0],U,0):St(C.__webglFramebuffer,U,0);else if(Y){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]===void 0)C.__webglDepthbuffer[re]=i.createRenderbuffer(),$t(C.__webglDepthbuffer[re],U,!1);else{let te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=C.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ce)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),$t(C.__webglDepthbuffer,U,!1);else{let te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(U,C,Y){let re=n.get(U);C!==void 0&&pt(re.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ft(U)}function On(U){let C=U.texture,Y=n.get(U),re=n.get(C);U.addEventListener("dispose",P),T(U);let te=U.textures,ce=U.isWebGLCubeRenderTarget===!0,me=te.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=C.version,o.memory.textures++),ce){Y.__webglFramebuffer=[];for(let j=0;j<6;j++)if(C.mipmaps.length>0){Y.__webglFramebuffer[j]=[];for(let Q=0;Q<C.mipmaps.length;Q++)Y.__webglFramebuffer[j][Q]=i.createFramebuffer()}else Y.__webglFramebuffer[j]=i.createFramebuffer()}else{if(C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let j=0;j<C.mipmaps.length;j++)Y.__webglFramebuffer[j]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(me)for(let j=0,Q=te.length;j<Q;j++){let fe=n.get(te[j]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&xe(U)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let Q=te[j];Y.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[j]);let fe=r.convert(Q.format,Q.colorSpace),B=r.convert(Q.type),ee=b(Q.internalFormat,fe,B,Q.normalized,Q.colorSpace,U.isXRRenderTarget===!0),K=wt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ee,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Y.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(Y.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,C);for(let j=0;j<6;j++)if(C.mipmaps.length>0)for(let Q=0;Q<C.mipmaps.length;Q++)pt(Y.__webglFramebuffer[j][Q],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else pt(Y.__webglFramebuffer[j],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(C)?v(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(me){for(let j=0,Q=te.length;j<Q;j++){let fe=te[j],B=n.get(fe),ee=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ee=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,B.__webglTexture),Ce(ee,fe),pt(Y.__webglFramebuffer,U,fe,i.COLOR_ATTACHMENT0+j,ee,0),w(fe)&&v(ee)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(j=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),Ce(j,C),C.mipmaps.length>0)for(let Q=0;Q<C.mipmaps.length;Q++)pt(Y.__webglFramebuffer[Q],U,C,i.COLOR_ATTACHMENT0,j,Q);else pt(Y.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,j,0);w(C)?v(j):C.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Ft(U)}function W(U){let C=U.textures;for(let Y=0,re=C.length;Y<re;Y++){let te=C[Y];if(w(te)&&te.mipmapsAutoUpdate===!0){let ce=_(U),me=n.get(te).__webglTexture;t.bindTexture(ce,me),v(ce),t.unbindTexture()}}}let zn=[];function bt(U){if(U.samples>0){if(xe(U)===!1){let C=U.textures,Y=U.width,re=U.height,te=i.COLOR_BUFFER_BIT,ce=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(U),j=C.length>1;if(j)for(let fe=0;fe<C.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<C.length;fe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let B=n.get(C[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Y,re,0,0,Y,re,te,i.NEAREST),h===!0&&(zn.length=0,zn.push(i.COLOR_ATTACHMENT0+fe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&zn.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let fe=0;fe<C.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let B=n.get(C[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&h){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function wt(U){return Math.min(s.maxSamples,U.samples)}function xe(U){let C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ot(U){let C=o.render.frame;u.get(U)!==C&&(u.set(U,C),U.update())}function Ue(U,C){let Y=U.colorSpace,re=U.format,te=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==br&&Y!==Pi&&(st.getTransfer(Y)===ct?(re!==Nn||te!==an)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",Y)),C}function Ve(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=H,this.getTextureUnits=Z,this.setTextureUnits=se,this.setTexture2D=V,this.setTexture2DArray=ie,this.setTexture3D=ue,this.setTextureCube=ne,this.rebindTextures=hn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=xe,this.dispose=L}function q1(i,e){function t(n,s=Pi){let r,o=st.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return i.BYTE;if(n===xc)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===yc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===Nn)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===_n)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===$r||n===Kr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Ca||n===Ra||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Da||n===Na||n===Ua||n===jr||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===za||n===Ba||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===ja||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===tl||n===Qr||n===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qe({vertexShader:Y1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new At(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,u=null,f=null,l=null,d=null,m=null,M=typeof XRWebGLBinding<"u",g=new Hc,x={},y=t.getContextAttributes(),w=null,v=null,_=[],b=[],p=new Ne,S=null,T=null,A=new jt;A.viewport=new et;let E=new jt;E.viewport=new et;let P=[A,E],D=new xa,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let V=_[N];return V===void 0&&(V=new Js,_[N]=V),V.getTargetRaySpace()},this.getControllerGrip=function(N){let V=_[N];return V===void 0&&(V=new Js,_[N]=V),V.getGripSpace()},this.getHand=function(N){let V=_[N];return V===void 0&&(V=new Js,_[N]=V),V.getHandSpace()};function O(N){let V=b.indexOf(N.inputSource);if(V===-1)return;let ie=_[V];ie!==void 0&&(ie.update(N.inputSource,N.frame,c||o),ie.dispatchEvent({type:N.type,data:N.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let N=0;N<_.length;N++){let V=b[N];V!==null&&(b[N]=null,_[N].disconnect(V))}I=null,L=null,g.reset();for(let N in x)delete x[N];if(e.setRenderTarget(w),d=null,l=null,f=null,s=null,v=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),T!==null){let N=T.camera;N.fov=T.fov,N.zoom=T.zoom,N.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ue=null,ne=null;y.depth&&(ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=y.stencil?Ii:Ai,ue=y.stencil?ms:xn);let ve={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};f=this.getBinding(),l=f.createProjectionLayer(ve),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),v=new mt(l.textureWidth,l.textureHeight,{format:Nn,type:an,depthTexture:new Qt(l.textureWidth,l.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let ie={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new mt(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(N){for(let V=0;V<N.removed.length;V++){let ie=N.removed[V],ue=b.indexOf(ie);ue>=0&&(b[ue]=null,_[ue].disconnect(ie))}for(let V=0;V<N.added.length;V++){let ie=N.added[V],ue=b.indexOf(ie);if(ue===-1){for(let ve=0;ve<_.length;ve++)if(ve>=b.length){b.push(ie),ue=ve;break}else if(b[ve]===null){b[ve]=ie,ue=ve;break}if(ue===-1)break}let ne=_[ue];ne&&ne.connect(ie)}}function F(N,V){V===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(V.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let V=N.near,ie=N.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),D.near=E.near=A.near=V,D.far=E.far=A.far=ie,(I!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,L=D.far),D.layers.mask=N.layers.mask|6,A.layers.mask=D.layers.mask&-5,E.layers.mask=D.layers.mask&-3;let ue=N.parent,ne=D.cameras;F(D,ue);for(let ve=0;ve<ne.length;ve++)F(ne[ve],ue);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&N.isPerspectiveCamera&&(T={camera:N,fov:N.fov,zoom:N.zoom}),H(N,D,ue)};function H(N,V,ie){ie===null?N.matrix.copy(V.matrixWorld):(N.matrix.copy(ie.matrixWorld),N.matrix.invert(),N.matrix.multiply(V.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(V.projectionMatrix),N.projectionMatrixInverse.copy(V.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=qs*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(l===null&&d===null))return h},this.setFoveation=function(N){h=N,l!==null&&(l.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(N){return x[N]};let Z=null;function se(N,V){if(u=V.getViewerPose(c||o),m=V,u!==null){let ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ue=!1;ie.length!==D.cameras.length&&(D.cameras.length=0,ue=!0);for(let be=0;be<ie.length;be++){let Ce=ie[be],Pe=null;if(d!==null)Pe=d.getViewport(Ce);else{let dt=f.getViewSubImage(l,Ce);Pe=dt.viewport,be===0&&(e.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(v))}let Re=P[be];Re===void 0&&(Re=new jt,Re.layers.enable(be),Re.viewport=new et,P[be]=Re),Re.matrix.fromArray(Ce.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ce.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),be===0&&(D.matrix.copy(Re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ue===!0&&D.cameras.push(Re)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let be=f.getDepthInformation(ie[0]);be&&be.isValid&&be.texture&&g.init(be,s.renderState)}if(ne&&ne.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let be=0;be<ie.length;be++){let Ce=ie[be].camera;if(Ce){let Pe=x[Ce];Pe||(Pe=new Fr,x[Ce]=Pe);let Re=f.getCameraImage(Ce);Pe.sourceTexture=Re}}}}for(let ie=0;ie<_.length;ie++){let ue=b[ie],ne=_[ie];ue!==null&&ne!==void 0&&ne.update(ue,V,c||o)}Z&&Z(N,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),m=null}let le=new sf;le.setAnimationLoop(se),this.setAnimationLoop=function(N){Z=N},this.dispose=function(){}}},J1=new qe,pf=new ke;pf.set(-1,0,0,0,1,0,0,0,1);function $1(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Pc(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,w,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),l(g,x),x.isMeshPhysicalMaterial&&d(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),M(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?h(g,x,y,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===mn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===mn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=e.get(x),w=y.envMap,v=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function h(g,x,y,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=w*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function l(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===mn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function M(g,x){let y=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K1(i,e,t,n){let s={},r={};function o(y,w){let v=w.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,w){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let _=w.program;n.updateUBOMapping(y,_);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function h(y){let w=i.createBuffer(),v=y.__size,_=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,_),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],v=y.uniforms,_=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,p=v.length;b<p;b++){let S=v[b];if(Array.isArray(S))for(let T=0,A=S.length;T<A;T++)u(S[T],b,T,_);else u(S,b,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,v,_){if(l(y,w,v,_)===!0){let b=y.__offset,p=y.value;if(Array.isArray(p)){let S=0;for(let T=0;T<p.length;T++){let A=p[T],E=M(A,!0);f(A,y.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function l(y,w,v,_){let b=y.value,p=w+"_"+v;if(Array.isArray(b)){_[p]===void 0&&(_[p]=[]);let S=_[p],T=!1;for(let A=0;A<b.length;A++)d(b[A],S,A)===!0&&(T=!0);return T}return d(b,_,p)}function d(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let _=w[v];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(_.equals(y)===!1)return _.copy(y),!0}}return!1}function m(y){let w=y.uniforms,v=0,_=16;for(let p=0,S=w.length;p<S;p++){let T=Array.isArray(w[p])?w[p]:[w[p]];for(let A=0,E=T.length;A<E;A++){let P=T[A],D=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(w[p])||Array.isArray(P.value),L=v;for(let z=0,X=D.length;z<X;z++){let F=D[z],H=M(F,I),Z=v%_,se=Z%H.boundary,le=Z+se;v+=se,le!==0&&_-le<H.storage&&(v+=_-le),z===0&&(L=v),v+=H.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((v-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}let b=v%_;return b>0&&(v+=_-b),y.__size=v,y.__cache={},this}function M(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let w=y.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var j1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Q1(){return ri===null&&(ri=new Yt(j1,16,16,$i,vn),ri.name="DFG_LUT",ri.minFilter=ot,ri.magFilter=ot,ri.wrapS=Qn,ri.wrapT=Qn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var al=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:l=!1,outputBufferType:d=an}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let M=d,g=new Set([Aa,Ta,wa]),x=new Set([an,xn,ir,ms,Sa,ba]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},_=null,b=null,p=[],S=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,P=null,D=null,I=null,L=null;this._outputColorSpace=In;let O=0,z=0,X=null,F=-1,H=null,Z=new et,se=new et,le=null,N=new De(0),V=0,ie=t.width,ue=t.height,ne=1,ve=null,Ge=null,be=new et(0,0,ie,ue),Ce=new et(0,0,ie,ue),Pe=!1,Re=new Xi,dt=new Qo,Be=!1,yt=!1,pt=new qe,$t=new k,St=new et,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function On(){return X===null?ne:1}let W=n;function zn(R,G){return t.getContext(R,G)}let bt,wt,xe,Ot,Ue,Ve,U,C,Y,re,te,ce,me,j,Q,fe,B,ee,K,de,ae,he,Ie;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),W===null){let G="webgl2";if(W=zn(G,R),W===null)throw zn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(R){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+R.message),R}function Ze(){bt=new hg(W),bt.init(),ae=new q1(W,bt),wt=new Q0(W,bt,e,ae),xe=new W1(W,bt),wt.reversedDepthBuffer&&l&&xe.buffers.depth.setReversed(!0),D=W.createFramebuffer(),I=W.createFramebuffer(),L=W.createFramebuffer(),Ot=new dg(W),Ue=new I1,Ve=new X1(W,bt,xe,Ue,wt,ae,Ot),U=new cg(A),C=new mp(W),he=new K0(W,C),Y=new ug(W,C,Ot,he),re=new mg(W,Y,C,he,Ot),ee=new pg(W,wt,Ve),Q=new eg(Ue),te=new R1(A,U,bt,wt,he,Q),ce=new $1(A,Ue),me=new L1,j=new z1(bt),B=new $0(A,U,xe,re,m,h),fe=new H1(A,re,wt),Ie=new K1(W,Ot,wt,xe),K=new j0(W,bt,Ot),de=new fg(W,bt,Ot),Ot.programs=te.programs,A.capabilities=wt,A.extensions=bt,A.properties=Ue,A.renderLists=me,A.shadowMap=fe,A.state=xe,A.info=Ot}M!==an&&(T=new xg(M,t.width,t.height,a,s,r));let oe=new Wc(A,W);this.xr=oe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R!==void 0&&(ne=R,this.setSize(ie,ue,!1))},this.getSize=function(R){return R.set(ie,ue)},this.setSize=function(R,G,$=!0){if(oe.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=R,ue=G,t.width=Math.floor(R*ne),t.height=Math.floor(G*ne),$===!0&&(t.style.width=R+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(ie*ne,ue*ne).floor()},this.setDrawingBufferSize=function(R,G,$){ie=R,ue=G,ne=$,t.width=Math.floor(R*$),t.height=Math.floor(G*$),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(M===an){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(be)},this.setViewport=function(R,G,$,q){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,G,$,q),xe.viewport(Z.copy(be).multiplyScalar(On()).round())},this.getScissor=function(R){return R.copy(Ce)},this.setScissor=function(R,G,$,q){R.isVector4?Ce.set(R.x,R.y,R.z,R.w):Ce.set(R,G,$,q),xe.scissor(se.copy(Ce).multiplyScalar(On()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(R){xe.setScissorTest(Pe=R)},this.setOpaqueSort=function(R){ve=R},this.setTransparentSort=function(R){Ge=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,$=!0){let q=0;if(R){let J=!1;if(X!==null){let ge=X.texture.format;J=g.has(ge)}if(J){let ge=X.texture.type,we=x.has(ge),pe=B.getClearColor(),Me=B.getClearAlpha(),Ee=pe.r,He=pe.g,nt=pe.b;we?(y[0]=Ee,y[1]=He,y[2]=nt,y[3]=Me,W.clearBufferuiv(W.COLOR,0,y)):(w[0]=Ee,w[1]=He,w[2]=nt,w[3]=Me,W.clearBufferiv(W.COLOR,0,w))}else q|=W.COLOR_BUFFER_BIT}G&&(q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&W.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),B.dispose(),me.dispose(),j.dispose(),Ve.dispose(),Ue.dispose(),U.dispose(),re.dispose(),Y.dispose(),he.dispose(),Ie.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ch),oe.removeEventListener("sessionend",hh),ss.stop()};function Le(R){R.preventDefault(),Ar("WebGLRenderer: Context Lost."),E=!0}function Xe(){Ar("WebGLRenderer: Context Restored."),E=!1;let R=Ot.autoReset,G=fe.enabled,$=fe.autoUpdate,q=fe.needsUpdate,J=fe.type;Ze(),Ot.autoReset=R,fe.enabled=G,fe.autoUpdate=$,fe.needsUpdate=q,fe.type=J}function _e(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ft(R){let G=R.target;G.removeEventListener("dispose",ft),Ht(G)}function Ht(R){Oi(R),Ue.remove(R)}function Oi(R){let G=Ue.get(R).programs;G!==void 0&&(G.forEach(function($){te.releaseProgram($)}),R.isShaderMaterial&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,$,q,J,ge){G===null&&(G=Ft);let we=J.isMesh&&J.matrixWorld.determinantAffine()<0,pe=md(R,G,$,q,J);xe.setMaterial(q,we);let Me=$.index,Ee=1;if(q.wireframe===!0){if(Me=Y.getWireframeAttribute($),Me===void 0)return;Ee=2}let He=$.drawRange,nt=$.attributes.position,Te=He.start*Ee,it=(He.start+He.count)*Ee;ge!==null&&(Te=Math.max(Te,ge.start*Ee),it=Math.min(it,(ge.start+ge.count)*Ee)),Me!==null?(Te=Math.max(Te,0),it=Math.min(it,Me.count)):nt!=null&&(Te=Math.max(Te,0),it=Math.min(it,nt.count));let It=it-Te;if(It<0||It===1/0)return;he.setup(J,q,pe,$,Me);let vt,xt=K;if(Me!==null&&(vt=C.get(Me),xt=de,xt.setIndex(vt)),J.isMesh)q.wireframe===!0?(xe.setLineWidth(q.wireframeLinewidth*On()),xt.setMode(W.LINES)):xt.setMode(W.TRIANGLES);else if(J.isLine){let en=q.linewidth;en===void 0&&(en=1),xe.setLineWidth(en*On()),J.isLineSegments?xt.setMode(W.LINES):J.isLineLoop?xt.setMode(W.LINE_LOOP):xt.setMode(W.LINE_STRIP)}else J.isPoints?xt.setMode(W.POINTS):J.isSprite&&xt.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let en=J._multiDrawStarts,Ae=J._multiDrawCounts,un=J._multiDrawCount,lt=Me?C.get(Me).bytesPerElement:1,rs=Ue.get(q).currentProgram.getUniforms();for(let tn=0;tn<un;tn++)rs.setValue(W,"_gl_DrawID",tn),xt.render(en[tn]/lt,Ae[tn])}else if(J.isInstancedMesh)xt.renderInstances(Te,It,J.count);else if($.isInstancedBufferGeometry){let en=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,en);xt.renderInstances(Te,It,Ae)}else xt.render(Te,It)};function lh(R,G,$,q){P!==null&&R.isNodeMaterial&&P.setObject(q,R),Be===!0&&Q.setState(R,$,!1),R.transparent===!0&&R.side===ht&&R.forceSinglePass===!1?(R.side=mn,R.needsUpdate=!0,fr(R,G,q),R.side=Ji,R.needsUpdate=!0,fr(R,G,q),R.side=ht):fr(R,G,q)}this.compile=function(R,G,$=null){$===null&&($=R),P!==null&&P.renderStart(R,G,$),b=j.get($),b.init(G),S.push(b),$.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),R!==$&&R.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),yt=this.localClippingEnabled,Be=Q.init(this.clippingPlanes,yt),Be===!0&&Q.setGlobalState(this.clippingPlanes,G),P!==null&&fe.render(b.state.shadowsArray,$,G);let q=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ge=J.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){let pe=ge[we];lh(pe,$,G,J),q.add(pe)}else lh(ge,$,G,J),q.add(ge)}),b=S.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(R,G,$=null){let q=this.compile(R,G,$);return new Promise(J=>{function ge(){if(q.forEach(function(we){let Me=Ue.get(we).currentProgram;(Me===void 0||Me.isReady())&&q.delete(we)}),q.size===0){J(R);return}setTimeout(ge,10)}bt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let wl=null;function dd(R){wl&&wl(R)}function ch(){ss.stop()}function hh(){ss.start()}let ss=new sf;ss.setAnimationLoop(dd),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(R){wl=R,oe.setAnimationLoop(R),R===null?ss.stop():ss.start()},oe.addEventListener("sessionstart",ch),oe.addEventListener("sessionend",hh),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(R,G);let $=oe.enabled===!0&&oe.isPresenting===!0,q=T!==null&&(X===null||$)&&T.begin(A,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(G),G=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,G,X),b=j.get(R,S.length),b.init(G),b.state.textureUnits=Ve.getTextureUnits(),S.push(b),pt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?dt.setFromArrayCamera(G):Re.setFromProjectionMatrix(pt,kn,G.reversedDepth),yt=this.localClippingEnabled,Be=Q.init(this.clippingPlanes,yt),_=me.get(R,p.length),_.init(),p.push(_),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let we=A.xr.getDepthSensingMesh();we!==null&&Tl(we,G,-1/0,A.sortObjects)}Tl(R,G,0,A.sortObjects),_.finish(),P!==null&&P.updateLights(b.state.lightsArray),A.sortObjects===!0&&_.sort(ve,Ge),hn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,hn&&B.addToRenderList(_,R),this.info.autoReset===!0&&this.info.reset(),Be===!0&&Q.beginShadows();let J=b.state.shadowsArray;if(fe.render(J,R,G),Be===!0&&Q.endShadows(),(q&&T.hasRenderPass())===!1){let we=_.opaque,pe=_.transmissive;if(b.setupLights(),G.isArrayCamera){let Me=G.cameras;if(pe.length>0)for(let Ee=0,He=Me.length;Ee<He;Ee++){let nt=Me[Ee];fh(we,pe,R,nt)}hn&&B.render(R);for(let Ee=0,He=Me.length;Ee<He;Ee++){let nt=Me[Ee];uh(_,R,nt,nt.viewport)}}else pe.length>0&&fh(we,pe,R,G),hn&&B.render(R),uh(_,R,G)}X!==null&&z===0&&(Ve.updateMultisampleRenderTarget(X),Ve.updateRenderTargetMipmap(X)),q&&T.end(A),R.isScene===!0&&R.onAfterRender(A,R,G),he.resetDefaultState(),F=-1,H=null,S.pop(),S.length>0?(b=S[S.length-1],Ve.setTextureUnits(b.state.textureUnits),Be===!0&&Q.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?_=p[p.length-1]:_=null,P!==null&&P.renderEnd()};function Tl(R,G,$,q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let we=G.isArrayCamera?dt:Re;if(!R.frustumCulled||R.intersectsFrustum(we)){q&&St.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pt);let pe=re.update(R),Me=R.material;Me.visible&&_.push(R,pe,Me,$,St.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let we=G.isArrayCamera?dt:Re;if(!R.frustumCulled||R.intersectsFrustum(we)){let pe=re.update(R),Me=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),St.copy(R.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),St.copy(pe.boundingSphere.center)),St.applyMatrix4(R.matrixWorld).applyMatrix4(pt)),Array.isArray(Me)){let Ee=pe.groups;for(let He=0,nt=Ee.length;He<nt;He++){let Te=Ee[He],it=Me[Te.materialIndex];it&&it.visible&&_.push(R,pe,it,$,St.z,Te,G)}}else Me.visible&&_.push(R,pe,Me,$,St.z,null,G)}}}let ge=R.children;for(let we=0,pe=ge.length;we<pe;we++)Tl(ge[we],G,$,q)}function uh(R,G,$,q){let{opaque:J,transmissive:ge,transparent:we}=R;b.setupLightsView($),Be===!0&&Q.setGlobalState(A.clippingPlanes,$),q&&xe.viewport(Z.copy(q)),J.length>0&&mo(J,G,$),ge.length>0&&mo(ge,G,$),we.length>0&&mo(we,G,$),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function fh(R,G,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Te=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new mt(1,1,{generateMipmaps:!0,type:Te?vn:an,minFilter:gn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ge=b.state.transmissionRenderTarget[q.id],we=q.viewport||Z;ge.setSize(we.z*A.transmissionResolutionScale,we.w*A.transmissionResolutionScale);let pe=A.getRenderTarget(),Me=A.getActiveCubeFace(),Ee=A.getActiveMipmapLevel();A.setRenderTarget(ge),A.getClearColor(N),V=A.getClearAlpha(),V<1&&A.setClearColor(16777215,.5),A.clear(),hn&&B.render($);let He=A.toneMapping;A.toneMapping=si;let nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),Be===!0&&Q.setGlobalState(A.clippingPlanes,q),mo(R,$,q),Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let it=0,It=G.length;it<It;it++){let vt=G[it],{object:xt,geometry:en,material:Ae,group:un}=vt;if(Ae.side===ht&&xt.layers.test(q.layers)){let lt=Ae.side;Ae.side=mn,Ae.needsUpdate=!0,dh(xt,$,q,en,Ae,un),Ae.side=lt,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge))}A.setRenderTarget(pe,Me,Ee),A.setClearColor(N,V),nt!==void 0&&(q.viewport=nt),A.toneMapping=He}function mo(R,G,$){let q=G.isScene===!0?G.overrideMaterial:null;for(let J=0,ge=R.length;J<ge;J++){let we=R[J],{object:pe,geometry:Me,group:Ee}=we,He=we.material;He.allowOverride===!0&&q!==null&&(He=q),pe.layers.test($.layers)&&dh(pe,G,$,Me,He,Ee)}}function dh(R,G,$,q,J,ge){P!==null&&J.isNodeMaterial&&P.setObject(R,J),R.onBeforeRender(A,G,$,q,J,ge),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(A,G,$,q,R,ge),J.transparent===!0&&J.side===ht&&J.forceSinglePass===!1?(J.side=mn,J.needsUpdate=!0,A.renderBufferDirect($,G,q,J,R,ge),J.side=Ji,J.needsUpdate=!0,A.renderBufferDirect($,G,q,J,R,ge),J.side=ht):A.renderBufferDirect($,G,q,J,R,ge),R.onAfterRender(A,G,$,q,J,ge)}function ph(R){let G=0;for(let $ of R)$.texture!==null&&G++;return G}function fr(R,G,$){G.isScene!==!0&&(G=Ft);let q=Ue.get(R),J=b.state.lights,ge=b.state.shadowsArray,we=J.state.version,pe=te.getParameters(R,J.state,ge,G,$,b.state.lightProbeGridArray),Me=te.getProgramCacheKey(pe),Ee=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let He=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=U.get(R.envMap||q.environment,He),q.envMapRotation=q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ee===void 0&&(R.addEventListener("dispose",ft),Ee=new Map,q.programs=Ee,q.programVariants=new Map);let nt=Ee.get(Me);if(nt!==void 0){if(q.currentProgram===nt&&q.lightsStateVersion===we)return gh(R,pe),nt}else pe.uniforms=te.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,$,pe),R.onBeforeCompile(pe,A),nt=te.acquireProgram(pe,Me),Ee.set(Me,nt),q.uniforms=pe.uniforms;let Te=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Te.clippingPlanes=Q.uniform),gh(R,pe),q.needsLights=xd(R),q.lightsStateVersion=we,q.needsLights&&(Te.ambientLightColor.value=J.state.ambient,Te.lightProbe.value=J.state.probe,Te.sunLights.value=J.state.sun,Te.sunLightShadows.value=J.state.sunShadow,Te.directionalLights.value=J.state.directional,Te.directionalLightShadows.value=J.state.directionalShadow,Te.spotLights.value=J.state.spot,Te.spotLightShadows.value=J.state.spotShadow,Te.rectAreaLights.value=J.state.rectArea,Te.ltc_1.value=J.state.rectAreaLTC1,Te.ltc_2.value=J.state.rectAreaLTC2,Te.pointLights.value=J.state.point,Te.pointLightShadows.value=J.state.pointShadow,Te.hemisphereLights.value=J.state.hemi,Te.sunShadowMatrix.value=J.state.sunShadowMatrix,Te.sunShadowCascade.value=J.state.sunShadowCascade,Te.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Te.spotLightMatrix.value=J.state.spotLightMatrix,Te.spotLightMap.value=J.state.spotLightMap,Te.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=ph(b.state.lightProbeGridArray),q.currentProgram=nt,q.uniformsList=null,nt}function pd(R,G,$,q,J){let ge=Ue.get(R),we=ge.currentProgram.id+","+q+","+J,pe=ge.programVariants.get(we);return pe===void 0?(pe=fr(R,G,$),ge.programVariants.set(we,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=q,ge.toneMapping=J),pe}function mh(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=sr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function gh(R,G){let $=Ue.get(R);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function md(R,G,$,q,J){G.isScene!==!0&&(G=Ft),Ve.resetTextureUnits();let ge=G.fog,we=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,pe=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:st.workingColorSpace,Me=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ee=U.get(q.envMap||we,Me),He=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,nt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Te=!!$.morphAttributes.position,it=!!$.morphAttributes.normal,It=!!$.morphAttributes.color,vt=si;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(vt=A.toneMapping);let xt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,en=xt!==void 0?xt.length:0,Ae=Ue.get(q),un=b.state.lights;if(Be===!0&&(yt===!0||R!==H)){let Tt=R===H&&q.id===F;Q.setState(q,R,Tt)}let lt=!1,rs=!1;q.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==un.state.version||J.isBatchedMesh&&Ae.batching===!1||!J.isBatchedMesh&&Ae.batching===!0||J.isBatchedMesh&&Ae.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ae.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ae.instancing===!1||!J.isInstancedMesh&&Ae.instancing===!0||J.isSkinnedMesh&&Ae.skinning===!1||!J.isSkinnedMesh&&Ae.skinning===!0||J.isInstancedMesh&&Ae.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ae.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ae.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ae.instancingMorph===!1&&J.morphTexture!==null||Ae.envMap!==Ee||q.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==nt||Ae.morphTargets!==Te||Ae.morphNormals!==it||Ae.morphColors!==It||Ae.morphTargetsCount!==en||Ae.numLightProbeGrids!==ph(b.state.lightProbeGridArray)?lt=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==vt)&&(rs=!0):(lt=!0,Ae.__version=q.version);let tn=Ae.currentProgram;(lt===!0||rs===!0)&&(tn=rs===!0?pd(q,G,J,pe,vt):fr(q,G,J),P&&q.isNodeMaterial&&P.onUpdateProgram(q,tn,Ae));let go=!1,zi=!1,os=!1,rt=tn.getUniforms(),Kt=Ae.uniforms;if(xe.useProgram(tn.program)&&(go=!0,zi=!0,os=!0),q.id!==F&&(F=q.id,zi=!0),go||H!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),rt.setValue(W,"projectionMatrix",R.projectionMatrix),rt.setValue(W,"viewMatrix",R.matrixWorldInverse);let Wt=rt.map.cameraPosition;Wt!==void 0&&Wt.setValue(W,$t.setFromMatrixPosition(R.matrixWorld)),wt.logarithmicDepthBuffer&&rt.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&rt.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),H!==R&&(H=R,zi=!0,os=!0)}if(Ae.needsLights&&(un.state.sunShadowMap.length>0&&rt.setValue(W,"sunShadowMap",un.state.sunShadowMap,Ve),un.state.directionalShadowMap.length>0&&rt.setValue(W,"directionalShadowMap",un.state.directionalShadowMap,Ve),un.state.spotShadowMap.length>0&&rt.setValue(W,"spotShadowMap",un.state.spotShadowMap,Ve),un.state.pointShadowMap.length>0&&rt.setValue(W,"pointShadowMap",un.state.pointShadowMap,Ve)),J.isSkinnedMesh){rt.setOptional(W,J,"bindMatrix"),rt.setOptional(W,J,"bindMatrixInverse");let Tt=J.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),rt.setValue(W,"boneTexture",Tt.boneTexture,Ve))}J.isBatchedMesh&&(rt.setOptional(W,J,"batchingTexture"),rt.setValue(W,"batchingTexture",J._matricesTexture,Ve),rt.setOptional(W,J,"batchingIdTexture"),rt.setValue(W,"batchingIdTexture",J._indirectTexture,Ve),rt.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&rt.setValue(W,"batchingColorTexture",J._colorsTexture,Ve));let Wn=$.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ee.update(J,$,tn),(zi||Ae.receiveShadow!==J.receiveShadow)&&(Ae.receiveShadow=J.receiveShadow,rt.setValue(W,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Kt.envMapIntensity.value=G.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Q1()),zi){if(rt.setValue(W,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&gd(Kt,os),ge&&q.fog===!0&&ce.refreshFogUniforms(Kt,ge),ce.refreshMaterialUniforms(Kt,q,ne,ue,b.state.transmissionRenderTarget[R.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Tt=v,Wt=0;for(let vi of b.state.lightProbeGridArray)vi.texture!==null&&(Tt.textures[Wt]=vi.texture,Tt.min[Wt]=vi.boundingBox.min,Tt.max[Wt]=vi.boundingBox.max,Tt.resolution[Wt]=vi.resolution,Wt++);for(let vi in Tt)Tt[vi].length=Wt;Kt.probesSH.value=Tt.textures,Kt.probesMin.value=Tt.min,Kt.probesMax.value=Tt.max,Kt.probesResolution.value=Tt.resolution}sr.upload(W,mh(Ae),Kt,Ve)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(sr.upload(W,mh(Ae),Kt,Ve),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&rt.setValue(W,"center",J.center),rt.setValue(W,"modelViewMatrix",J.modelViewMatrix),rt.setValue(W,"normalMatrix",J.normalMatrix),rt.setValue(W,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let Tt=q.uniformsGroups;for(let Wt=0,vi=Tt.length;Wt<vi;Wt++){let vh=Tt[Wt];Ie.update(vh,tn),Ie.bind(vh,tn)}}return tn}function gd(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function xd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,G,$){let q=Ue.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ue.get(R.texture).__webglTexture=G,Ue.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let $=Ue.get(R);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,$=0){X=R,O=G,z=$;let q=null,J=!1,ge=!1;if(R){let pe=Ue.get(R);if(pe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(W.FRAMEBUFFER,pe.__webglFramebuffer),Z.copy(R.viewport),se.copy(R.scissor),le=R.scissorTest,xe.viewport(Z),xe.scissor(se),xe.setScissorTest(le),F=-1;return}else if(pe.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(pe.__hasExternalTextures)Ve.rebindTextures(R,Ue.get(R.texture).__webglTexture,Ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let He=R.depthTexture;if(pe.__boundDepthTexture!==He){if(He!==null&&Ue.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}let Me=R.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);let Ee=Ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ee[G])?q=Ee[G][$]:q=Ee[G],J=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?q=Ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Ee)?q=Ee[$]:q=Ee,Z.copy(R.viewport),se.copy(R.scissor),le=R.scissorTest}else Z.copy(be).multiplyScalar(ne).floor(),se.copy(Ce).multiplyScalar(ne).floor(),le=Pe;if($!==0&&(q=D),xe.bindFramebuffer(W.FRAMEBUFFER,q)&&xe.drawBuffers(R,q),xe.viewport(Z),xe.scissor(se),xe.setScissorTest(le),J){let pe=Ue.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe.__webglTexture,$)}else if(ge){let pe=G;for(let Me=0;Me<R.textures.length;Me++){let Ee=Ue.get(R.textures[Me]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Me,Ee.__webglTexture,$,pe)}}else if(R!==null&&$!==0){let pe=Ue.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pe.__webglTexture,$)}F=-1};function xh(R){let G=Ue.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=wt.textureFormatReadable(R.format),G.__typeReadable=wt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,$,q,J,ge,we,pe=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me){xe.bindFramebuffer(W.FRAMEBUFFER,Me);try{let Ee=R.textures[pe],He=Ee.format,nt=Ee.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+pe);let Te=xh(Ee);if(Te.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-q&&$>=0&&$<=R.height-J&&W.readPixels(G,$,q,J,ae.convert(He),ae.convert(nt),ge)}finally{let Ee=X!==null?Ue.get(X).__webglFramebuffer:null;xe.bindFramebuffer(W.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(R,G,$,q,J,ge,we,pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me)if(G>=0&&G<=R.width-q&&$>=0&&$<=R.height-J){xe.bindFramebuffer(W.FRAMEBUFFER,Me);let Ee=R.textures[pe],He=Ee.format,nt=Ee.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+pe);let Te=xh(Ee);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,it),W.bufferData(W.PIXEL_PACK_BUFFER,ge.byteLength,W.STREAM_READ),W.readPixels(G,$,q,J,ae.convert(He),ae.convert(nt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let It=X!==null?Ue.get(X).__webglFramebuffer:null;xe.bindFramebuffer(W.FRAMEBUFFER,It);let vt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Iu(W,vt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,it),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ge),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(it),W.deleteSync(vt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,$=0){let q=Math.pow(2,-$),J=Math.floor(R.image.width*q),ge=Math.floor(R.image.height*q),we=G!==null?G.x:0,pe=G!==null?G.y:0;Ve.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,$,0,0,we,pe,J,ge),xe.unbindTexture()},this.copyTextureToTexture=function(R,G,$=null,q=null,J=0,ge=0){let we,pe,Me,Ee,He,nt,Te,it,It,vt=R.isCompressedTexture?R.mipmaps[ge]:R.image;if($!==null)we=$.max.x-$.min.x,pe=$.max.y-$.min.y,Me=$.isBox3?$.max.z-$.min.z:1,Ee=$.min.x,He=$.min.y,nt=$.isBox3?$.min.z:0;else{let rt=Math.pow(2,-J);we=Math.floor(vt.width*rt),pe=Math.floor(vt.height*rt),R.isDataArrayTexture?Me=vt.depth:R.isData3DTexture?Me=Math.floor(vt.depth*rt):Me=1,Ee=0,He=0,nt=0}q!==null?(Te=q.x,it=q.y,It=q.z):(Te=0,it=0,It=0);let xt=ae.convert(G.format),en=ae.convert(G.type),Ae;G.isData3DTexture?(Ve.setTexture3D(G,0),Ae=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ve.setTexture2DArray(G,0),Ae=W.TEXTURE_2D_ARRAY):(Ve.setTexture2D(G,0),Ae=W.TEXTURE_2D),xe.activeTexture(W.TEXTURE0),xe.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),xe.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xe.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let un=xe.getParameter(W.UNPACK_ROW_LENGTH),lt=xe.getParameter(W.UNPACK_IMAGE_HEIGHT),rs=xe.getParameter(W.UNPACK_SKIP_PIXELS),tn=xe.getParameter(W.UNPACK_SKIP_ROWS),go=xe.getParameter(W.UNPACK_SKIP_IMAGES);xe.pixelStorei(W.UNPACK_ROW_LENGTH,vt.width),xe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,vt.height),xe.pixelStorei(W.UNPACK_SKIP_PIXELS,Ee),xe.pixelStorei(W.UNPACK_SKIP_ROWS,He),xe.pixelStorei(W.UNPACK_SKIP_IMAGES,nt);let zi=R.isDataArrayTexture||R.isData3DTexture,os=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let rt=Ue.get(R),Kt=Ue.get(G),Wn=Ue.get(rt.__renderTarget),Tt=Ue.get(Kt.__renderTarget);xe.bindFramebuffer(W.READ_FRAMEBUFFER,Wn.__webglFramebuffer),xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Wt=0;Wt<Me;Wt++)zi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.get(R).__webglTexture,J,nt+Wt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.get(G).__webglTexture,ge,It+Wt)),W.blitFramebuffer(Ee,He,Ee+we,He+pe,Te,it,Te+we,it+pe,W.DEPTH_BUFFER_BIT,W.NEAREST);xe.bindFramebuffer(W.READ_FRAMEBUFFER,null),xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||Ue.has(R)){let rt=Ue.get(R),Kt=Ue.get(G);xe.bindFramebuffer(W.READ_FRAMEBUFFER,I),xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,L);for(let Wn=0;Wn<Me;Wn++)zi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rt.__webglTexture,J,nt+Wn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,rt.__webglTexture,J),os?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.__webglTexture,ge,It+Wn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Kt.__webglTexture,ge),J!==0?W.blitFramebuffer(Ee,He,Ee+we,He+pe,Te,it,Te+we,it+pe,W.COLOR_BUFFER_BIT,W.NEAREST):os?W.copyTexSubImage3D(Ae,ge,Te,it,It+Wn,Ee,He,we,pe):W.copyTexSubImage2D(Ae,ge,Te,it,Ee,He,we,pe);xe.bindFramebuffer(W.READ_FRAMEBUFFER,null),xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else os?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Ae,ge,Te,it,It,we,pe,Me,xt,en,vt.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Ae,ge,Te,it,It,we,pe,Me,xt,vt.data):W.texSubImage3D(Ae,ge,Te,it,It,we,pe,Me,xt,en,vt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ge,Te,it,we,pe,xt,en,vt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ge,Te,it,vt.width,vt.height,xt,vt.data):W.texSubImage2D(W.TEXTURE_2D,ge,Te,it,we,pe,xt,en,vt);xe.pixelStorei(W.UNPACK_ROW_LENGTH,un),xe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,lt),xe.pixelStorei(W.UNPACK_SKIP_PIXELS,rs),xe.pixelStorei(W.UNPACK_SKIP_ROWS,tn),xe.pixelStorei(W.UNPACK_SKIP_IMAGES,go),ge===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(Ae),xe.unbindTexture()},this.initRenderTarget=function(R){Ue.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){O=0,z=0,X=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var ex=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,tx=`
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
}`;function mf(i,e){let t=1,n=0;for(;i>0;i=Math.floor(i/e))t/=e,n+=t*(i%e);return n}function gf(i){let e=new qe,t=new qe,n=new qe,s=new k,r=new k,o=new on,a=new k,h=new k,c=Array.from({length:2},()=>new mt(1,1,{...i,depthBuffer:!1})),u=Object.fromEntries(Object.entries({currentImage:null,previousImage:null,sceneDepth:null,reprojection:new qe,subject:new qe,cameraRange:new Ne,focus:new et,enable:0,moving:0,boost:0}).map(([x,y])=>[x,{value:y}])),f=new Ke(new At(2,2),new Qe({vertexShader:ex,fragmentShader:tx,uniforms:u,depthTest:!1,depthWrite:!1}));f.frustumCulled=!1;let l=0,d=-1,m=0;function M(x,y,w){let v=l%12+1,_=x.projectionMatrix;_.elements[8]=(mf(v,2)-.5)*1.83/y.width,_.elements[9]=(mf(v,3)-.5)*1.83/y.height,x.projectionMatrixInverse.copy(_).invert(),w.jitter?.(l)}function g(x,y,w,v,_,b){let p=c[l&1],S=c[1-(l&1)],T=S.width!==w.width||S.height!==w.height;p.setSize(w.width,w.height);let A=y.position,E=o.angleTo(y.quaternion),P=r.distanceTo(A);e.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),u.enable.value=+(l>0&&!T&&Math.abs(d-v)<.124&&Math.abs(m-y.fov)<5&&P<22&&E<.27),u.moving.value=Math.min(1,P*3.3+E*86);let D=y.matrixWorld,I=y.projectionMatrixInverse;u.reprojection.value.copy(t).multiply(D).multiply(I),h.subVectors(s,_),n.makeTranslation(h),u.subject.value.copy(t).multiply(n).multiply(D).multiply(I),u.currentImage.value=w.texture,u.previousImage.value=S.texture,u.sceneDepth.value=w.depthTexture,u.cameraRange.value.set(y.near,y.far),u.boost.value=b,a.copy(_),a.y+=1,a.applyMatrix4(y.matrixWorldInverse);let L=-a.z;return a.applyMatrix4(y.projectionMatrix),u.focus.value.set(a.x*.5+.5,a.y*.5+.5,L,L>.1?1.05*y.projectionMatrix.elements[5]/L:0),x.setRenderTarget(p),x.render(f,y),r.copy(A),o.copy(y.quaternion),m=y.fov,d=v,t.copy(e),s.copy(_),l++,y.updateProjectionMatrix(),p}return{begin:M,filter:g}}var nx="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ix=`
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
}`,sx=`
uniform sampler2D original,blurred,wide;
uniform vec2 focus,delta;
uniform float boost,pulse,at,aspect;
uniform vec2 lens;
uniform vec3 slip;
varying vec2 v;
vec3 depthOfField(vec3 color){
 // The temporal resolve stores logarithmic linear depth in alpha.
 // Scatter a disk pattern, rejecting the foreground to keep lashes sharp.
 float depth=exp2(texture2D(original,v).a*15.)-1.;
 float coc=smoothstep(.09,.82,1.-lens.x/max(depth,.01));
 if(coc<.005)return color;
 vec2 scale=.0124*lens.y*coc*vec2(1./aspect,1.);
 vec2 dir=vec2(.3,.953939);
 vec3 sum=color;
 float weight=1.;
 float limit=log2(1.+max(lens.x*1.106,min(depth*.865,lens.x*2.5)))/15.;
 for(int i=0;i<24;i++){
   float a=(float(i)+.52)/24.;
   vec4 sampleColor=textureLod(original,v+scale*dir*sqrt(a),0.);
   float alpha=smoothstep(limit-.003,limit+.004,sampleColor.a);
   float intensity=dot(sampleColor.rgb,vec3(.22,.69,.09));
   float b=alpha*(1.+smoothstep(.3,1.1,intensity))*(1.-.19*a);
   sum+=sampleColor.rgb*b;weight+=b;
   dir=mat2(-.7373689,.6754903,-.6754903,-.7373689)*dir;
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
}`;function xf(i){let e=new al({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new $s,n=new $s,s=new jt(56,1,.12,24e3);t.fog=new Rr(11589358,46e-5);let r=new Wr(16773075,2.4);r.position.set(-.52,.63,-.52),t.add(new Gr(16775666,10070698,2),r);let o={type:e.extensions.has("EXT_color_buffer_float")?vn:an},a=gf(o),h=new mt(2,2,{...o,depthTexture:new Qt(2,2)}),c=new mt(2,2,{...o,depthBuffer:!1}),[u,f,l,d]=Array.from({length:4},()=>new mt(2,2,{...o,depthBuffer:!1})),m=Object.fromEntries(Object.entries({original:h.texture,inputTex:null,blurred:f.texture,wide:d.texture,boost:0,pulse:0,at:0,aspect:1,lens:new Ne,slip:new k(0,0,1),stepSize:new Ne,first:0,focus:new Ne,delta:new Ne}).map(([S,T])=>[S,{value:T}])),M=new At(2,2),g=S=>{let T=new Ke(M,new Qe({uniforms:m,vertexShader:nx,fragmentShader:S,depthTest:!1,depthWrite:!1}));return T.frustumCulled=!1,T},x=g(ix),y=g(sx),w=1;function v(S){w=S;let T=innerWidth/innerHeight,A=Math.min(Math.max(innerWidth*innerHeight<55e4?1.14:.8,devicePixelRatio*[.82,1.21,1.5][S]),Math.sqrt([108e4,266e4,8294400][S]/(innerWidth*innerHeight))),E=Math.round(innerWidth*A),P=Math.round(innerHeight*A);e.setSize(E,P,!1),h.setSize(E,P);for(let D of[u,f,l,d])D.setSize(Math.ceil(E/(D===u||D===f?3:9)),Math.ceil(P/(D===u||D===f?3:9)));m.aspect.value=T,m.delta.value.set(1/E,1/P),s.aspect=T,s.updateProjectionMatrix()}function _(S,T,A,E,P=0){m.inputTex.value=S.texture,m.stepSize.value.set(A/T.width,E/T.height),m.first.value=P,e.setRenderTarget(T),e.render(x,s)}let b=new k;function p(S,T,A,E,P,D){E*=D?.impact??1,P*=D?.impact??1;for(let z of t.children)z.userData.prepareShadow?.(e,s,w,T);t.userData.clipmap?.(s,w),t.userData.cloudShadows?.(e,s,w,T),t.userData.strata?.(s,w),t.userData.sunDepth?.draw(e,s,w,T),t.userData.grassShadow?.(e,s,w,T),t.userData.lake?.(e,s,h,S,w),a.begin(s,h,S),e.autoClear=!0,e.setRenderTarget(h),e.render(t,s),S.composite(e,s,h);let I=n.userData.condensation;I?.group.visible&&(c.setSize(h.width,h.height),e.initRenderTarget(c),e.copyTextureToTexture(h.texture,c.texture),I.texture.value=c.texture),e.autoClear=!1,e.setRenderTarget(h),e.render(n,s);let L=a.filter(e,s,h,T,A,E);m.original.value=L.texture,_(L,u,1,0,1),_(u,f,0,1),_(f,l,1.7,0),_(l,d,0,1.7),b.copy(A),b.y+=.87,b.project(s),(!Number.isFinite(b.x)||Math.abs(b.x)+Math.abs(b.y)>1.3)&&b.set(0,0,0),m.focus.value.set(.5+b.x*.5,.5+b.y*.5),m.lens.value.set(D?.focusDistance||1,D?.aperture||0);let O=m.slip.value.set(0,0,1);D?.speed>6&&E>.04&&(O.copy(D.v).transformDirection(s.matrixWorldInverse),O.z=-O.z),m.at.value=T,m.boost.value=E,m.pulse.value=P,e.setRenderTarget(null),e.render(y,s)}return{scene:t,fx:n,camera:s,resize:v,render:p,renderer:e}}var tt=(i,e=0,t=1)=>i<e?e:i>t?t:i;function Se(i,e,t){return t=tt((t-i)/(e-i)),t*t*(3-2*t)}function vf(i){let e=document.createElement("canvas");e.width=e.height=2304;let t=e.getContext("2d");return t.drawImage(i,0,0),t.getImageData(0,0,2304,2304).data}function rx(i){let e=new Float32Array(5308416);for(let t=0;t<e.length;){let n=0;for(let s=0;s<2304;s++,t++){let r=i[t]+256*i[t+e.length];n=n+(r>>1^-(r&1))&65535,e[t]=n*.05-80}}return e}function _f(i){let e=rx(i["relief.bin"]),t=vf(i["biomes.webp"]),n=vf(i["sun.webp"]),s=h=>2304-Math.abs(Math.abs(h*.25+2304/2)%(2304*2)-2304);function r(h,c){let u=s(h),f=s(c),l=Math.min(u|0,2302),d=Math.min(f|0,2302),m=u-l,M=f-d,g=l+d*2304;return(e[g]*(1-m)+e[g+1]*m)*(1-M)+(e[g+2304]*(1-m)+e[g+2304+1]*m)*M}let o=(h,c)=>4*(Math.min(2303,Math.round(s(h)))+2304*Math.min(2303,Math.round(s(c))));function a(h,c){let u=r(h-3,c)-r(h+3,c),f=r(h,c-3)-r(h,c+3);return Math.sqrt(u*u+f*f)/6}return{assets:i,heights:e,height:r,slope:a,forest:(h,c)=>t[o(h,c)]/255,flower:(h,c)=>t[o(h,c)+1]/255,flowerHue:(h,c)=>t[o(h,c)+2]/255,shade:(h,c)=>{let u=o(h,c);return n[u]*(.43+.57*n[u+1]/255)/255},ground:(h,c)=>Math.max(0,r(h,c))}}async function yf(i){let e=window.JIANYOU.assets,t={},n=Object.keys(e).filter(r=>/\.(webp|bin|avif|png)$/.test(r)),s=0;return await Promise.all(n.map(async r=>{let o=e[r];if(r.endsWith(".bin")){let a=await fetch(o);t[r]=new Uint8Array(await new Response(a.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}else{let a=new Image;a.src=o,await a.decode(),t[r]=a}i(++s/n.length)})),_f(t)}function ox(){let t=231,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=new Uint8Array(884736*4);function r(l){let d=new Float32Array(884736),m=Float32Array.from({length:l*l*l},n),M=new Int32Array(96),g=new Int32Array(96),x=new Float32Array(96);for(let w=0;w<96;w++){let v=w*l/96;M[w]=Math.floor(v),g[w]=(M[w]+1)%l;let _=v-M[w];x[w]=_*_*(3-2*_)}let y=0;for(let w=0;w<96;w++)for(let v=0;v<96;v++){let _=(M[w]*l+M[v])*l,b=(M[w]*l+g[v])*l,p=(g[w]*l+M[v])*l,S=(g[w]*l+g[v])*l,T=x[w],A=x[v];for(let E=0;E<96;E++){let P=M[E],D=g[E],I=x[E];d[y++]=((m[_+P]*(1-I)+m[_+D]*I)*(1-A)+(m[b+P]*(1-I)+m[b+D]*I)*A)*(1-T)+((m[p+P]*(1-I)+m[p+D]*I)*(1-A)+(m[S+P]*(1-I)+m[S+D]*I)*A)*T}}return d}let o=r(6),a=r(12),h=r(24),c=r(48),u=new Float32Array(884736);for(let l=0;l<950;l++){let d=n()*96,m=n()*96,M=n()*96,g=6+n()*6,x=1/(g*g);for(let y=Math.ceil(M-g);y<=M+g;y++){let w=(y-M)**2;for(let v=Math.ceil(m-g);v<=m+g;v++){let _=w+(v-m)**2;if(_>g*g)continue;let b=((y+96)%96*96+(v+96)%96)*96;for(let p=Math.ceil(d-g);p<=d+g;p++){let S=1-(_+(p-d)**2)*x,T=b+(p+96)%96;S>u[T]&&(u[T]=S)}}}}for(let l=0;l<884736;l++)s[l*4]=255*(.58*o[l]+.25*a[l]+.12*h[l]+.05*c[l]),s[l*4+1]=255*(.64*u[l]+.22*h[l]+.14*c[l]),s[l*4+2]=255*o[l],s[l*4+3]=255*(.55*a[l]+.3*h[l]+.15*c[l]);let f=new Zs(s,96,96,96);return f.minFilter=f.magFilter=ot,f.wrapS=f.wrapT=f.wrapR=dn,f.needsUpdate=!0,f}function ax(i){let t=new Float32Array(589824),n=new Uint8Array(768*768);if(i?.heights)for(let r=0;r<768;r++)for(let o=0;o<768;o++){let a=r*768+o,h=i.heights[r*3*(768*3)+o*3],c=o&&r?t[a-768-1]-12*.63/.52:0;t[a]=Math.max(h,c),n[a]=Math.max(0,Math.min(255,Math.round(t[a]/8)))}let s=new Yt(n,768,768,_n);return s.minFilter=s.magFilter=ot,s.needsUpdate=!0,s}function lx(){let t=new Uint8Array(1024),n=new Float32Array(1024),s=[];for(let a=-5;a<=5;a++)for(let h=-5;h<=5;h++)s.push([a,h,Math.exp(-(a*a+h*h)/3.5)]);let r=427;for(let a=0;a<1024;a++)n[a]=.007*((r=Math.imul(196314165,r)+907633515>>>0)/4294967296);for(let a=0;a<1024;a++){let h=0;for(let f=1;f<1024;f++)n[f]<n[h]&&(h=f);let c=h%32,u=h>>5;t[h]=a>>2,n[h]=1e3;for(let[f,l,d]of s)n[(u+l&31)*32+(c+f&31)]+=d}let o=new Yt(t,32,32,_n);return o.wrapS=o.wrapT=dn,o.needsUpdate=!0,o}var Mf=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
uniform vec3 uSun;
varying vec2 vUv;
varying vec3 vRay;
`,cx=`
${Mf}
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
`,Sf=`
${Mf}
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
`,hx=`
${Sf}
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
`,ux=`
${Sf}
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
`,fx=`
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
`;function hl(i,e,t=1,n=!1){let s=new gt;s.setAttribute("position",new $e([-1,-1,0,3,-1,0,-1,3,0],3));let r=new Qe({uniforms:i,depthWrite:!1,depthTest:!0,transparent:n,premultipliedAlpha:n,vertexShader:`
      varying vec2 vUv;
      varying vec3 vRay;
      void main(){
        vUv=position.xy*.5+.5;
        vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],(position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.) *mat3(viewMatrix);
        gl_Position=vec4(position.xy,${t===1?"1.":"-projectionMatrix[2][2]+projectionMatrix[3][2]/15."},1.);
      }
    `,fragmentShader:e}),o=new Ke(s,r);return o.frustumCulled=!1,o.renderOrder=9998,o}function bf(i,e){let t=Array.from({length:2},()=>new mt(2,2,{depthBuffer:!1,type:vn}));for(let d of t)d.texture.name="Cloud radiance and coverage";let n={uJitter:{value:lx()},uShift:{value:0},uCeiling:{value:ax(e)},uNoise:{value:ox()},uTime:{value:0},uSun:{value:new k(-.52,.63,-.52).normalize()},uQuality:{value:1},uClip:{value:new Ne},uDepth:{value:null},uTexel:{value:new Ne},uLayer:{value:t[0].texture}},s=new mt(512,512,{depthBuffer:!1}),r=new k,o=i.userData.weather={cloudShade:{value:s.texture},cloudOrigin:{value:r}},a=hl({...n,...o},hx);a.material.depthTest=!1;let h=new k(1e6,1e6,0),c=-1e6;i.userData.cloudShadows=(d,m,M,g)=>{if(!M){r.z=0,c=-1e6;return}let{x,z:y}=m.position;(Math.hypot(x-h.x,y-h.y)>1760||Math.abs(g-c)>6.4)&&(h.set(24*Math.round(x/24),24*Math.round(y/24),1/12288),r.copy(h),d.autoClear=!0,d.setRenderTarget(s),d.render(a,m),c=g),r.set(h.x+1.65*(g-c),h.y-.482*(g-c),h.z)};let u=hl(n,cx);i.add(u);let f=hl(n,ux),l=hl(n,fx,15,!0);return f.material.depthTest=!1,{jitter(d){n.uShift.value=d*.61803398875%1},update(d,m,M,g=1){n.uTime.value=d,n.uQuality.value=g},composite(d,m,M,g=!1){let x=t[+g];if(n.uLayer.value=x.texture,!M.depthTexture)return;let y=Math.min(2,Math.max(0,Math.round(n.uQuality.value))),w=Math.min([.37,.557,.65][y],Math.sqrt([164e3,639e3,147e4][y]/(M.width*M.height))),v=Math.max(1,Math.ceil(M.width*w)),_=Math.max(1,Math.ceil(M.height*w));x.texture.type!==M.texture.type&&(x.dispose(),x.texture.type=M.texture.type),x.setSize(v,_),n.uDepth.value=M.depthTexture,n.uClip.value.set(m.near,m.far),n.uTexel.value.set(1/v,1/_);let b=d.getRenderTarget(),p=d.autoClear;d.autoClear=!1,d.setRenderTarget(x),d.render(f,m),d.setRenderTarget(M),d.render(l,m),d.setRenderTarget(b),d.autoClear=p}}}var ai=`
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
`,or=i=>(i.layers.enable(3),i);function ar(i){if(i.userData.sunDepth)return i.userData.sunDepth;let e=new k(-.52,.66,-.52).normalize(),t=new Ri(-1,1,1,-1,.1,1200);t.position.copy(e).multiplyScalar(520),t.lookAt(0,0,0),t.layers.set(3);let n=new Qt(2,2,xn);n.compareFunction=gs,n.minFilter=n.magFilter=ot;let s=new mt(2,2,{depthTexture:n,depthBuffer:!0}),r=new k,o=new qe,a=new et(0,0,0,0),h={uSolar:{value:o},uShadowRegion:{value:a},uShade:{value:null},uCaster:{value:0}},c=-9;function u(f,l,d,m){if(d===0){a.w=0,c=-9;return}let M=d===1?148:224,g=d===1?1792:3072,x=2*M/g,y=l.position;m-c<1/40&&m>=c&&r.distanceToSquared(y)<.54&&s.width===g||(c=m,s.setSize(g,g),r.copy(y).divideScalar(x).round().multiplyScalar(x),t.position.copy(r).addScaledVector(e,520),t.left=t.bottom=-M,t.top=t.right=M,t.updateProjectionMatrix(),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.set(r.x,r.y,r.z,1/M),h.uCaster.value=1,h.uShade.value=null,f.autoClear=!0,f.setRenderTarget(s),f.render(i,t),h.uCaster.value=0,h.uShade.value=n)}return i.userData.sunDepth={uniforms:h,draw:u}}function wf(i){let e=new k(-.52,.63,-.52).normalize(),t=new Ri(-1.42,1.42,1.42,-1.42,.1,6.1),n=new Qt(2,2,xn);n.compareFunction=gs,n.minFilter=n.magFilter=ot;let s=new mt(2,2,{depthTexture:n,depthBuffer:!0}),r=new k,o=new qe,a={figMap:{value:null},figVP:{value:o},figShadow:{value:0}},h=-10,c=0;return i.userData.prepareShadow=(u,f,l,d)=>{let m=f.position.distanceTo(i.position);if(a.figShadow.value=l&&i.visible?1-xs.smoothstep(m,6.3,13):0,!a.figShadow.value)return;let M=m<3.9&&l>0?1536:l===2?1024:640;if(d===h&&c===M&&r.distanceToSquared(i.position)<1e-5)return;s.setSize(M,M),c=M,h=d,r.copy(i.position),t.position.copy(r).addScaledVector(e,3.1),t.position.y+=1,t.lookAt(r.x,r.y+1,r.z),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let g=a.figShadow.value;a.figMap.value=null,a.figShadow.value=0,u.autoClear=!0,u.setRenderTarget(s),u.render(i,t),a.figMap.value=n,a.figShadow.value=g},a}function Tf(i){let e=new Ri(-1,1,1,-1,.1,95),t=new k(-.52,.66,-.52).normalize(),n=new k;e.position.copy(t),e.lookAt(0,0,0),e.layers.set(5);let s=new Qt(2,2,xn);s.compareFunction=gs,s.minFilter=s.magFilter=ot;let r=new mt(2,2,{depthTexture:s}),o=new qe,a=new et,h={herbMap:{value:null},herbVP:{value:o},herbArea:{value:a}},c=-10;return i.userData.grassShadow=(u,f,l,d)=>{if(!l||!i.userData.inGrass){a.w=0,c=-10;return}let m=l===1?12:16,M=l===1?1280:2048;if(d>=c&&d-c<1/48&&r.width===M&&n.distanceToSquared(f.position)<.13)return;c=d;let g=2*m/M;r.setSize(M,M),n.copy(f.position).divideScalar(g).round().multiplyScalar(g),a.set(n.x,n.y,n.z,1/m),e.position.copy(n).addScaledVector(t,48),e.left=e.bottom=-m,e.right=e.top=m,e.updateProjectionMatrix(),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u.autoClear=!0,u.setRenderTarget(r),u.render(i,e),h.herbMap.value=s},h}var Af=`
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
`;var{sin:Ye,cos:li,pow:Li,PI:Rt,abs:_s,max:ci,min:dl,sqrt:dx,exp:Yc}=Math,Xc=Rt*2,Un=(i,e,t)=>i+t*(e-i),pl=i=>ci(0,dl(i,1)),Zt=(i,e,t)=>{let n=pl((t-i)/(e-i));return n*n*(3-2*n)},ro=i=>Yc(-i*i),at=(i,e)=>Yc(-i*i-e*e),ul=(...i)=>new k(...i),Gn=i=>new De(i),oo=(i,e,t)=>[i*.001,e*.001,t*.001],fl=[-1,1],Ef=[[-1,.12,-69,-68.9,0],[0,9,-77,-58,0],[4,19.2,-82,-43,0],[9,25.5,-85.6,-30,1],[17,34.5,-87.7,-14,3],[24,41,-86,3,5],[34,48.7,-87.65,22,8],[45,54.3,-88.4,46,11],[55,58.9,-87.6,61,12],[69,63,-87,80,8],[80,68.3,-87.6,94,5],[92,72.2,-87.5,102,2],[105,72,-87.3,106,0],[117,71.1,-88.8,108,0],[130,71.5,-89,108,0],[151,72.2,-86.7,104,0],[170,69,-82.5,97,0],[190,60,-70,85,0],[205,51,-56,66,0],[219,32,-32,43,0],[226,.12,8.9,9,0]];function Cf(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=i[ci(0,t-2)],o=i[dl(i.length-1,t+1)],a=s[0]-n[0],h=pl((e-n[0])/a),c=1-h,u=[];for(let f=1;f<n.length;f++)u.push(c*c*h*a*(s[f]-r[f])/(s[0]-r[0])+h*h*c*a*(n[f]-o[f])/(o[0]-n[0])+c*c*(1+2*h)*n[f]+h*h*(1+2*c)*s[f]);return u}function Rf(i,e,t,n,s){let r=(s-n)*.5,o=_s(i),a=dl(.9999999,o/t),h=1-dx(1-a*a),c=.38*Zt(10,39,e)*(1-.41*Zt(113,178,e)),u=n+r*h*(1-c*(1-h)),f=(o-31)/20,l=e-105-.14*(o-31);u+=6.56*at(f,l/11.8)+1.74*at((o-19)/7.7,(e-111)/12),u-=4.66*at((o-29)/23,(e-121-.21*(o-24))/7.7),u-=4.09*at((o-41)/22,(e-86-.15*(o-41))/15),u+=1.76*at((o-43)/12,(e-57)/15),u-=1.29*at((o-29)/14,(e-95-.11*(o-32))/4.7);let d=Zt(60,71.8,e)*(1-Zt(93,137,e)),m=17.15-8.03*Zt(68,109,e);return u-=m*d*ro(i/(9.16+3.2*Zt(79,116,e))),u-=4.12*at(i/8.39,(e-72.5)/6.51)+2.99*at(i/12.1,(e-78)/18),u-=4.09*at(i/4.49,(e-65.7)/4.95),u-=6.78*at((o-11.67)/4.72,(e-68.9)/5.14),u+=2.37*at((o-8.79)/3.97,(e-65.1-.29*(o-9))/1.71),u+=1.16*at((o-16.7)/2.3,(e-69)/5.3),u+=.97*at((o-11.64+.67*(e-72))/2.41,(e-73)/4.65),u+=1.35*at(i/3.19,(e-56.8)/6.92),u-=3.15*at(i/21,(e-48.7)/11.8),u+=1.5*at((o-23.2)/4.14,(e-42.7)/4.11)+1.16*at(i/14,(e-31)/3.95),u-=1.49*at(i/18,(e-18)/9.8),u}function lr(i,e,t=0){return oo(i,e,Rf(i,e,...Cf(Ef,e))-t)}var px=Gn(16044477),mx=Gn(15046547),gx=Gn(7875886),qc=Gn(12353646);function If(i,e){let t=_s(i),n=e-105-.135*(t-31),s=at((t-31)/20.4,n/11.9),r=at((t-16)/10,(e-110)/14),o=at((t-10)/4.7,(e-86)/17),a=1-Zt(0,32,e),h=px.clone();h.lerp(qc,.31*Zt(39,76,t)+.16*at((t-45)/12,(e-55)/13)+.09*a),h.lerp(mx,.214*at((t-40)/23,(e-83)/15)+.43*at(i/18,(e-70)/9)+.29*at(i/20,(e-43)/10)),h.lerp(gx,pl(.31*r+.25*o+.806*s+.32*at((t-32)/19,(n-7.5)/6.2)+.37*at((t-22)/4.2,(e-44)/3.7)+.284*at(i/16,(e-63.3)/3.55)+.32*at(i/13,(e-33)/4.3)+.125*at((t-16.67+.13*(e-69))/2.4,(e-69)/6.9)+.133*at(i/4.13,(e-57)/6.6))),h.lerp(Gn(5516075),.76*at((t-8.4)/4.1,(e-64.74-.26*(t-9))/1.64));let c=119+43*Zt(3,27,-i)-.105*ci(0,i-29)-.22*ci(0,-i-31)+4*Ye(i*.14);return h.multiplyScalar(1-.507*Zt(c-21,c+22,e)-.25*Zt(41,74,t)-.17*a),h}function xx({surface:i}){i(174,133,(e,t)=>{let n=Xc*e,s=li(n),r=Un(-1,226,t),[o,a,h,c]=Cf(Ef,r),u=o*Ye(n),f=s>=0?Rf(u,r,o,a,h):Un(a,h,.5-.5*s),l=r+c*(1-s)*.81,d=s>-.1?If(u,r).lerp(qc,1-Zt(-.1,.23,s)):qc;return[...oo(u,l,f),d,0,u,r]},!0,0,.125,5)}function vx({surface:i,eyelids:e,line:t},n){let s=a=>{let h=pl(a),c=14.8+36.1*a,u=Li(ci(0,Ye(h*Rt)),.75),f=102.56+5.23*a+.13*Ye(a*Rt),l=f+4.41*u*(1.09-.18*h)+.44*Ye(2*Rt*h),d=f-4.27*u*(.91+.11*h)-.2*Ye(2*Rt*h);return[c,l,d,u]},r=(a,h,c=0,u=0)=>{let[f,l,d,m]=s(a),M=Un(d,l,h)+u;return[...lr(f*n,M,c+.86+m*(3.53+1.48*Ye(Rt*h)))]};e(!0),i(38,12,(a,h)=>{let c=r(a,h);return[...c,16777215,0,(_s(c[0])*1e3-31.3)/7.54,(c[1]*1e3-105.41)/7.49]},!1,0,.006,6);for(let a of[0,1])i(40,6,(h,c)=>{let[,u,f,l]=s(h),d=a?1:-1,m=r(h,a,.19,d*(a?-.32:.03)),M=lr(n*(14.8+36.1*h),(a?u:f)+d*(a?5.3:3.65)*l,.07),g=m.map((y,w)=>Un(y,M[w],c));g[2]-=.00127*l*Ye(c*Rt);let x=a?Gn(4134685).lerp(Gn(9854289),c):Gn(8732224).lerp(Gn(15643802),c);return[...g,x]},!1,0,.06,7),i(46,4,(h,c)=>{let u=h*(a?1.068:1),f=Li(ci(0,Ye(h*Rt)),.54),l=a?Un(-1.03,1.25,c):Un(-.84,.22,c);return[...r(u,a,.51,l*f*(.78+.62*h)),a?1313808:4858662]},!1,0,.01,7);e(!1),t(Array.from({length:11},(a,h)=>{let c=5.4+h*.68,u=63.68+.21*h+.16*Ye(h*.57);return lr(c*n,u,.27)}),a=>61e-5*Ye(a*Rt),7027249,11,5,.01);let o=Array.from({length:18},(a,h)=>{let c=.07+.9*h/17,[u,f,,l]=s(c);return lr(n*u,f+3.72*l,.35+l*1.15)});t(o,a=>55e-5*Ye(Rt*a),7685176,20,5,.04),i(42,9,(a,h)=>{let c=10.3+48.8*a,u=Ye(Rt*a),f=113.93+12.99*a+1.34*u-2.81*Zt(.74,1,a),l=(3.57+4.35*Li(ci(1e-5,u),.4))*(1-.63*a)*(1-Zt(.67,1,a)),d=f+(h-.5)*l;return[...lr(n*c,d,.95+.64*u),2627864,0,a,h]},!1,0,.014,8)}function _x({surface:i,line:e}){let t=(n,s)=>{let r=49.7*(n-.5),o=_s(r),a=43.31+1.56*Li(o/25.8,1.48)+.21*ro((o-8.9)/4.9)-.21*ro(o/3.61),h=Li(ci(0,Ye(n*Rt)),.86),c=s>0?6.1+.69*ro((o-6.2)/3.47):7.3,u=(s>0?.93:1.38)*Ye(_s(s)*Rt)+1.53*(1-s*s);return lr(r,a+c*s*h,.23+h*u)};i(58,20,(n,s)=>{let r=2*s-1,o=_s(r),a=_s(n-.5),h=Gn(r>=0?10048599:13006444);return h.lerp(Gn(5905190),.49*ro(r/.28)+.21*Zt(.24,.5,a)),h.lerp(If(a*49.1,42+r*6),.98*Zt(.33,1,o)),[...t(n,r),h,0,n,s]},!1,0,.146,10),e(Array.from({length:25},(n,s)=>t(s/24,0)),n=>7e-4*Li(Ye(Rt*n),.51),4529440,34,6,.03)}function yx({surface:i,oval:e,line:t},n){let s=[[62,108,-8],[72,116,-10],[80,112,-6],[81,99,-5],[77,83,-10],[74,74,-10],[69,72,-11]],r=o=>o.map(([a,h,c])=>oo(a*n,h,c));e(n*.071,.095,-.001,.0108,.0238,.0123,15183759,24,14,.09),e(n*.072,.094,-.011,.0062,.0152,.003,11693145,16,10,.07),t(r(s),o=>.0037*(1-.58*o),15841433,24,9,.1),t(r([[70,104,-14],[75,107,-14],[76,99,-15],[71,93,-14],[70,84,-11]]),o=>.0023*Ye(o*Rt),15642250,18,7,.11),e(n*.069,.078,-.008,.0064,.008,.006,15644060,16,11,.11),n>0&&(t(r([[68,77,-14],[70,71,-16],[71,69,-13],[72,72,-6],[71,77,-5]]),.00134,13737569,17,8,.75),e(.071,.069,-.012,.0021,.0033,.0023,10018018,10,7,.55))}function Pf(i,e){xx(i);for(let t of fl)vx(i,t),yx(i,t);_x(i)}function Lf(i,e){let{surface:t}=i,n=Gn(e?1579299:1972253),s=47,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=c=>n.clone().multiplyScalar(c);function a(c,u,f,l,d=1,m=0,M=27){let g=new Ci(c.map(S=>ul(...S))),x=u<2.6,y=x?18:M,w=g.getSpacedPoints(y),v=ul(...l).normalize(),_=w.map((S,T)=>{let A=w[dl(y,T+1)].clone().sub(w[ci(0,T-1)]).normalize(),E=ul().crossVectors(A,v).normalize();return v=ul().crossVectors(E,A).normalize(),[E,v]}),b=r()*23,p=.94+.28*r();t(x?5:12,y,(S,T,A,E)=>{let P=Math.round(y*T),[D,I]=_[P],L=S*Xc,O=Ye(L),z=li(L),F=((.36+.67*Ye(Rt*Li(T,.76))+.16*(1-T))*(1-Li(T,4.87))*Zt(0,.172,T)+.002)*(1+.065*Ye(T*13+b)),H=(.6+.4*Ye(Rt*T))*(1-T*T*T)*Zt(0,.152,T)+.003,Z=w[P].clone().addScaledVector(D,O*u*F).addScaledVector(I,z*f*H*(1+.1*li(O*11+T*6+b))),se=d*p*(.74+.29*ci(-.79,z))*(.71+.28*Ye(T*Rt));return[...oo(Z.x,Z.y,Z.z),o(se),T,b+O*u*.29,T]},!0,m,.11,9,!1)}t(97,34,(c,u)=>{let f=c*Xc,l=li(f),d=1.826-.612*l-.037*li(3*f+.3)-.073*Ye(f)**2-.087*Yc(-((6.1*Ye(f)+1.8)**2))+.009*Ye(f*31)+.007*li(f*13),m=(1-u)*d,M=.91*Ye(27*f+m*4)+.87*Ye(43*f+6*m),g=(82+M)*Ye(f)*Ye(m),x=10-(109+M)*l*Ye(m),y=134+105*li(m);return[...oo(g,y,x),o(.79+.14*Ye(23*f-3*m)),u,c*148,u]},!0,0,.11,9);for(let c of fl){for(let u=0;u<11;u++){let f=u/10,l=Ye(f*Rt)*16,d=r(),m=82-f*122,M=(37+42*Ye(.32+1.53*f))*c;a([[M*.58,62+55*f+12*d,m-4],[M,84+39*f,m+12],[M*.98,129+25*f,m+18],[c*(40+30*f),171+18*f,m+17],[c*(19+22*f),202+17*f,93-41*f],[c*(5+4*f),229+d*9,95]],16+l*.18,6.8,[c,0,.7-f],.74+.32*d)}for(let u=0;u<8;u++){let f=u/7,l=r(),d=u%3*7;a([[c*14,231-14*f,-43+37*f],[c*(31+f*7),244-10*f,-45+58*f],[c*(71+1*f),210-12*f,-53+89*f],[c*(88-14*f),167-7*f,-29+93*f],[c*(78-23*f),128-19*f,-9+105*f+d],[c*(49-28*f),86+12*l,76+40*f]],14-f*3,5+3*l,[.6*c,.6,-.43],.91+.36*l),e||a([[c*21,214,-67],[c*(66+f*9),203-22*f,-81+f*14],[c*(87+2*f),160-24*f,-38+51*f],[c*(91-4*f),132-21*f,-9+61*f],[c*(64-12*f),116-15*f,59+43*f]],1.16+1.86*l,1.04+.7*l,[c,.45,-.31],1.2)}for(let u=0;u<5;u++){let f=u/4;a([[c*(22+37*f),97+f*11,34-21*f],[c*(38+26*f),77+24*f,52-14*f],[c*(43+19*f),85+18*f,78-14*f],[c*34,123+4*f,109],[c*19,199,119]],17-5*f,9.6,[c,.3,.68],.7+.15*f)}for(let u=0;u<8;u++){let f=u/7;a([[c*53,204,-61],[c*77,165,-56+24*f],[c*77,136,-42+27*f],[c*73,106,-37+f*21],[c*(65+13*r()),78-22*r(),-32+21*f]],u<3?7.4:1.1,u<3?4.2:.97,[c,.13,-.3],.86)}}let h=e?5:-17;for(let c of fl){let u=c>0;for(let f=0;f<11;f++){let l=f/10,d=r(),m=f%2,M=u?Un(9,85,l):Un(24,84,l),g=h+c*Un(4,32,l),x=[[h+c*(1+4*d),235+9*d,-19+19*l],[g,248+8*d-13*l,-53+19*l],[Un(g,c*M,.55),217+8*d-20*l,-89+29*l-7*m],[c*(M*.64+(u?1:14)),177+6*d-21*l,-111+49*l*l-3*m],[c*(M*.87+(u?-2:9)),142-26*l+11*d+(u?0:18),-109+68*l*l],[c*(M-4+9*d),u?109+20*d-36*l:137+17*d-54*l,-105+96*l*l+7*d]];u?(x[1][0]-=11*l,x[2][0]+=25*l,x[2][1]+=7*m,x[3][0]+=11+7*Ye(Rt*l),x[4][0]+=14,x[3][1]+=8+14*m,x[4][1]+=4+12*m+13*Ye(l*Rt),x[5][0]+=7*l-4+22*m*l,x[5][1]+=3+Ye(5*l)*9+10*m+5*d,x[5][2]+=35*l*m+8*l,x[4][2]+=18*l*m):(x[3]=[Un(h-9,-81,l),197-39*l,-108+45*l*l],x[4]=[Un(-57,-92,l),157-50*l+16*d,-83+63*l*l],x[5]=[Un(-85,-71,l),134-55*l-13*d,-8+69*l*l]),a(x,(u?15.6:14.1)-2.4*d,6.71+2.7*d,[0,.73,-.72],1.01+.32*d);for(let y=0;y<(e?1:3);y++){let w=r()-.5;a(x.map(([v,_,b],p)=>[v+(p<2?4:18)*w,_+11*r()-5+m*4,b-4-6*r()+8*l]),.73+1.46*r(),.48+.94*r(),[0,1,-.73],.87+.58*r())}}}for(let c of fl)for(let u=0;u<(e?4:10);u++){let f=r(),l=r(),d=u/10;a([[c*27,224,-51],[c*66,204,-76+f*9],[c*(81+13*d),161,-62+13*f],[c*(76+7*l),109,-39-11*d],[c*(72-5*l),86,-41-16*d],[c*(70+11*l),63-18*f,-46-18*d]],u<2?1.46:.34+.63*l,u<2?.94:.23+.51*l,[c,.4,-.58],.85+r()*.42)}for(let c=0;c<(e?12:21);c++){let u=2.4*c,f=r(),l=(c<9?33:52)*Ye(u),d=(c<9?41:71)*li(u),m=820-129*f+98*Ye(2.35*u),M=[[.24*d,232+.13*l,98],[.39*d,253+l*.55,154],[.76*d,205+l*.89,236],[d+36,117+l,364],[d+11,76+l*.88,489],[d-14,65+l*.75,m*.786],[d+13,92+l,m]];a(M,24-9*f,19-6*f,[li(u),Ye(u),.1],.76+.33*f,2,28),e||a(M.map(([g,x,y],w)=>[g+24*r()-9,x+22*r()-11,y+(w===6?24:0)]),1.42,.96,[li(u),Ye(u),.1],1+f*.28,2,21)}for(let c=0;c<6;c++){let u=c/5;a([[h-8,225,-24],[h-3,225+14*u,-81],[h-8,189,-102-9*u],[-36-12*u,165-12*u,-97],[-61-6*u,135-11*u,-67],[-73,109-19*u,-36]],c<3?5.9:1.48,c<3?3:1.41,[0,.63,-.73],.9+.14*u)}for(let c=0;c<13;c++){let u=c/12,f=r();a([[h,227,-43],[h+5,210,-88],[h+14+11*u,176,-111-f*8],[h+15+16*u,145+10*f,-115],[h+4+u*13,114+f*18,-101+3*f]],c%3===0?4.7:1.55,.94+2*f,[0,1,-.46],1+.35*f)}for(let c=0;c<(e?13:31);c++){let u=r(),f=r(),l=r(),d=r(),m=r(),M=r(),g=13+u*54,x=g-16+8*f+4*u,y=108+l*17+7*Ye(6*u)-7*Li(u,5);a([[h+3,231,-65],[g*.42-4,223+m*18,-96+13*u],[g*.69+3,188+11*f,-115+17*u*u],[g+2,151+m*19,-117+24*u*u],[g-1+4*d,136+9*f,-112+28*u*u],[x,y,-97+18*u*u-8*m]],c%6===0?3.8:.24+.81*M,c%6===0?2.46:.24+.48*f,[.13,.56,-.92],.78+.46*m,0,23)}for(let c=0;c<14;c++){let u=c/14,f=r();a([[h+4,226,-85],[h+4+12*u,191+9*f,-101-4*f],[h-2+18*u,165+9*f,-105-3*f],[h+2+17*u,152+6*f,-102-5*f],[h-5+19*u,132+9*u+14*f,-93-7*f]],c%4===0?5:.54+1.4*f,1.4+1.2*f,[0,.52,-.85],.76+.39*u)}for(let c=0;c<(e?9:19);c++){let u=r(),f=r(),l=r(),d=r();a([[h+7,233,-62],[h-6,214+11*f,-97+7*u],[-29-17*u,185+21*l,-106+11*u],[-43-13*u,164+22*l,-96+3*u],[-68+11*d,148+23*f,-73+13*l],[-76-8*l,117+34*f,-37-12*f]],.42+.77*d,.62+.41*l,[0,.43,-.89],.93+.27*f)}}var{sin:Oe,cos:ut,max:lo,min:co,abs:Nf,sqrt:n2,exp:Mx,pow:Sx,PI:Nt}=Math,yn=2*Nt,Uf=(...i)=>new k(...i),kt=(i,e,t)=>i+(e-i)*t,ji=i=>co(1,lo(0,i)),ys=i=>Mx(-i*i),Qi=i=>(i=ji(i),i*i*(3-2*i)),bx=(i,e)=>new De(i).multiplyScalar(e),wn=(i,e,t)=>new De(i).lerp(new De(e),ji(t)),Ni=(i,e=0,t=0,n=0)=>{let s=new Vn;return i.add(s),s.position.set(e,t,n),s};function Jc(i,e){for(let t=1;t<i.length;t++){let n=i[t],s=i[t-1];if(e<=n[0]||t===i.length-1){let r=ji((e-s[0])/(n[0]-s[0]));return[kt(s[1],n[1],r),kt(s[2],n[2],r),kt(s[3]||0,n[3]||0,r),kt(s[4]||0,n[4]||0,r)]}}}function Ms(i,e,t=0){let n=[],s=[],r=[],o=[],a=[],h=e.userData.companion,c=!1;function u(M,g,x,y=!1,w=0,v=.25,_=0,b=!0){h&&b&&(M>=12&&(M=Math.round(.69*M)),g>=8&&(g=Math.round(.7*g)));let p=n.length/3,S=y?M:M+1;for(let T=0;T<=g;T++)for(let A=0;A<S;A++){let E=A/M,P=T/g,[D,I,L,O,z=0,X=E,F=P]=x(E,P,A,T),H=O?.isColor?O:new De(O);if(n.push(D,I,L),s.push(H.r,H.g,H.b),o.push(c?6:w+t,z,v,_),a.push(X,F),T<g&&A<M){let Z=p+T*S+A,se=p+T*S+(A+1)%S;r.push(Z,Z+S,se,se,Z+S,se+S)}}}function f(M,g,x=24,y=.25,w=0){u(h?Math.max(8,Math.round(x*.6)):x,M.length-1,(v,_,b,p)=>{let[S,T,A,E=0,P=0,D=g]=M[p];return[P+T*Oe(yn*v),S,E-A*ut(yn*v),D]},!0,w,y,0,!1)}function l(M,g,x,y,w,v,_,b=16,p=9,S=.25){u(b,p,(T,A)=>{let E=Nt*(A-.5);return[M+y*ut(E)*Oe(T*yn),g+w*Oe(E),x-v*ut(E)*ut(T*yn),_]},!0,0,S)}function d(M,g,x,y=16,w=6,v=.52,_=0){h?(y=Math.max(3,Math.round(y*.65)),w=Math.max(3,Math.round(w*.7))):typeof g=="number"&&g<.008&&(y=Math.max(5,Math.round(y*.86)),w=4);let b=new Ci(M.map(T=>Uf(...T))),p=b.computeFrenetFrames(y,!1),S=b.getSpacedPoints(y);u(w,y,(T,A,E,P)=>{let D=S[P],I=p.normals[P],L=p.binormals[P],O=typeof g=="function"?g(A):g,z=typeof x=="function"?x(A,T):x,X=ut(yn*T)*O,F=Oe(yn*T)*O;return[D.x+I.x*X+L.x*F,D.y+I.y*X+L.y*F,D.z+I.z*X+L.z*F,z,A]},!0,_,v,0,!1)}function m(){let M=new gt;for(let[x,y,w]of[["position",n,3],["color",s,3],["heroData",o,4],["uv",a,2]])M.setAttribute(x,new $e(y,w));M.setIndex(r),M.computeVertexNormals(),M.computeBoundingSphere(),M.boundingSphere.radius+=.55;let g=or(new Ke(M,e));return i.add(g),g}return{surface:u,shape:f,oval:l,line:d,finish:m,eyelids:M=>{c=M}}}function wx(i,e,t,n){let s=new zr({vertexColors:!0,side:ht,specular:6449016,shininess:32});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.uniforms.heroMotion=i,r.uniforms.heroBlink=e,r.uniforms.heroHover=t,r.vertexShader=`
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
        transformed.y-=tilt*.058;
        transformed.z-=tilt*.031;
      }else if(type>5.5){
        float u=clamp((abs(position.x)-.0148)/.0361,0.,1.);
        float closed=.10256+.00523*u-.00274*sin(3.14159265*u);
        transformed.y=mix(transformed.y,closed,heroBlink*(heroData.w>6.5?.85:1.));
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
        vec2 pt=hInfo.xy;
        float r=length(pt),phi=atan(pt.y,pt.x);
        float ring=sin(phi*41.+sin(r*8.)*.85)+.55*cos(phi*27.+cos(r*4.6));
        float sun=clamp(-pt.y-.11,.0,1.);
        vec3 iris=mix(vec3(.014,.01,.019),vec3(.147,.058,.038),sun);
        iris+=vec3(.021,.013,.006)*ring*sun;
        iris*=.27+.73*smoothstep(.34,.49,r)*(1.-smoothstep(.77,.99,r));
        float lid=1.-smoothstep(.106,.77,pt.y-.14*pt.x);
        vec3 sclera=mix(vec3(.636,.596,.62),vec3(.225,.134,.134),smoothstep(1.25,2.54,r));
        diffuseColor.rgb=mix(iris,sclera,smoothstep(.97,1.06,r))*(.26+.74*lid);
      }else if(hInfo.w>7.5 && hInfo.w<8.5){
        vec2 p=hInfo.xy;
        float hair=.55+.45*sin(194.*p.x-p.y*10.+sin(37.*p.x+2.*p.y));
        float density=(.797+.215*hair)*(.50+.5*smoothstep(0.,.12,p.x))*(1.-.45*smoothstep(.41,.96,p.y));
        diffuseColor.rgb=mix(vec3(.435,.194,.142),vec3(.019,.010,.012),smoothstep(.04,.83,density));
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
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.933,.867,.847),.169);
        outgoingLight+=.059*rim*vec3(1.,.65,.55);
        float chin=smoothstep(.063,.108,hLocal.y);
        vec3 key=normalize(mat3(viewMatrix)*vec3(-.51,.61,-.59));
        float sheen=pow(max(0.,dot(normal,normalize(key+normalize(vViewPosition)))),28.);
        outgoingLight+=vec3(.051,.043,.04)*sheen;
        outgoingLight*=mix(vec3(.865,.805,.807),vec3(1.),chin);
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
        outgoingLight*=1.-.52*exp(-dot(alar,alar));
        vec2 line=(x-vec2(15.75,67.8-.14*x.x))/vec2(1.8,3.4);
        outgoingLight*=1.-.14*exp(-dot(line,line));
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
        outgoingLight+=vec3(1.12,1.34,1.71)*light;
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
    `)},s}var Di=1120299,Df=1578534,_t=15849109,Fn=10910275,Hn=4577243,ao=15137279,Zc=15381138,hi=[-1,1];function Tx(i,e,t){let{surface:n,shape:s,line:r,oval:o,finish:a}=Ms(i,e),{light:h,blue:c,deep:u,edge:f,base:l}=t,d=[[.97,.14,.102],[1.075,.15,.11],[1.15,.139,.103],[1.2,.149,.106],[1.28,.17,.117],[1.39,.205,.128,-.004],[1.46,.222,.116],[1.5,.229,.103],[1.54,.207,.087],[1.571,.12,.071],[1.585,.063,.057]],m=(w,v,_=0)=>{let[b,p,S]=Jc(d,v),T=.0045*ut(12*w+5*v)+.0035*Oe(20*w-4*v)+.0035*Oe(v*68+w*6)*ys((v-1.18)/.09);return[(b+_+T)*Oe(w),v,S-(p+_+T)*ut(w)]};n(56,32,(w,v)=>{let _=yn*w,b=.974+v*.61,p=wn(c,h,Qi(v*.86));return[...m(_,b),p.multiplyScalar(.89+.1*Oe(17*_+5*v))]},!0,0,.142,4);let M=w=>.046+Qi((w-1.125)/.43)*.68;n(32,42,(w,v)=>{let _=1.129+.45*v;return[...m((2*w-1)*M(_),_,.008),Di,0,w,v]},!1,0,.11,12);for(let w of hi){let v=(_,b)=>{let p=1.116+.455*b;return m(w*(M(p)+_*.256-.033),p,.013+.007*Oe(Nt*_))};n(8,32,(_,b)=>[...v(_,b),wn(u,c,b),0,_,b],!1,0,.16,11);for(let _ of[0,.12,.94])r(Array.from({length:13},(b,p)=>v(_,p/12)),_===0?.0038:.0017,_===0?_t:f,32,5);for(let _=0;_<6;_++){let b=1.295+_*.032,p=M(b);r([m(w*.08,b,.012),m(w*p*.48,b+.01,.012),m(w*p*.75,b+.035,.012),m(w*p*.57,b+.04,.012)],.0019,_===5?_t:Fn,10,5)}for(let _=0;_<3;_++){let b=Nt+w*(.28+_*.085);r([m(b,1.55,.009),m(b+w*.32,1.49,.009),m(b+w*.32,1.425,.009),m(Nt+w*.16,1.308+_*.037,.009),m(Nt,1.28+_*.038,.009)],.0026,_===0?f:h,24,5)}for(let _=0;_<6;_++){let b=(S,T)=>m(Nt+w*S,T,.012),p=1.319+.021*_;r([b(.019,p),b(.15,p+.03),b(.21+.04*_,p+.058),b(.28+.078*_,p+.063),b(.33+.087*_,p+.074)],S=>.0041*Oe(Nt*S),_%3?f:_t,14,4,.53)}r([m(Nt,1.187,.012),m(Nt+w*.1,1.25,.012),m(Nt+w*.121,1.335,.012),m(Nt,1.394,.012)],.0024,_t,18,4,.63)}o(0,1.384,.128,.021,.033,.009,_t),o(0,1.384,.134,.015,.027,.012,u),o(0,1.384,.141,.009,.022,.009,Hn),s([[1.517,.112,.089],[1.59,.083,.078],[1.617,.079,.075],[1.622,.071,.068]],Di);for(let w of[1.586,1.598,1.614])s([[w,.084,.078],[w+.003,.084,.078]],w===1.614?_t:Fn,44,.55);for(let w of hi){for(let _=0;_<7;_++){let b=w*(_+1)*.175,p=(S,T,A)=>[Oe(S)*(.085+A),T,-ut(S)*(.079+A)];r([p(b-.08,1.59,0),p(b,1.597,4e-4),p(b+.08,1.599,0),p(b,1.606,0),p(b-.08,1.607,0)],83e-5,Fn,12,4,.47)}let v=(_,b)=>m(w*(M(b)+_*.256-.033),b,.016+.007*Oe(Nt*_));for(let _=0;_<6;_++){let b=1.353+.029*_;r([v(.25,b),v(.39,b+.011),v(.77,b+.014),v(.82,b+.024),v(.58,b+.029),v(.49,b+.022),v(.66,b+.022)],p=>.00145*Oe(p*Nt),ao,19,5,.46)}}r([[0,1.59,-.082],[.018,1.578,-.079],[.024,1.559,-.092],[0,1.526,-.109],[-.024,1.559,-.092],[-.018,1.578,-.079],[0,1.59,-.082]],.0029,_t,37,8,.75),o(0,1.559,-.094,.013,.021,.013,Fn,19,12,.76),o(0,1.559,-.104,.01,.016,.008,Hn,20,10,.86),s([[1.55,.065,.064],[1.616,.058,.057,0,0,12028272],[1.638,.054,.051,0,0,12946807],[1.663,.05,.05,0,0,9655876],[1.701,.044,.042,0,0,6897462],[1.727,0,0]],10515553,37,.073,7);let x=(w,v)=>{let _=w*yn,b=.066+.012*(1-v)**2;return[b*Oe(_),1.601+v*(.036-.012*ut(_)),-.001-(b-.004)*ut(_)]};n(80,6,(w,v)=>[...x(w,v),wn(1776948,593434,v)],!0,7,.094),n(80,1,(w,v)=>{let[_,b,p]=x(w,.889+.067*v);return[_*1.012,b,p*1.014,11701345]},!0,7,.49);function y(w,v,_){let b=w*yn,S=(.007+(_?.044:.018)*v)*(.79*ut(11*b+.52*Oe(7*v))+.31*Oe(18*b-3*v)),T=_?.267+.21*Sx(Nf(Oe(b*1.5)),2)+.099*ut(b):.19+.026*ut(b*6),A=.146+.128*v+.013*Oe(v*Nt)+S+(_?.018:0),E=.104+.213*v+S+(_?.02:0),P=kt(1.095,T,v);return[Oe(b+.085*Oe(v*3))*A,P,-ut(b+.085*Oe(v*3))*E]}n(78,29,(w,v)=>{let _=wn(l,Di,v).multiplyScalar(.91+.13*Oe(w*yn*11+v*1.5));return v>.947&&(_=wn(u,Di,.37)),[...y(w,v,!1),_,v,w*13,v]},!0,1,.22,1);for(let w of hi){let v=function(_,b){return y(.5+w*kt(.012*b*b,.482-.13*b*b,_),b,!0)};n(55,35,(_,b)=>{let p=v(_,b),S=wn(c,h,b*.79+.12*Oe(23*_+3*b));return(_>.947||_<.035||b>.945)&&(S=wn(u,c,.26)),[...p,S,b,_*6,b]},!1,1,.24,1);for(let _ of[0,.035,.942,.993])n(1,46,(b,p)=>{let[S,T,A]=v(_+b*.007,p);return[S*1.028,T,A*1.028,_===.035||_===.942?_t:f,p]},!1,1,.51);for(let _ of[.929,.952,.987])n(60,1,(b,p)=>{let[S,T,A]=v(b,_+p*.013);return[S*1.024,T-.004,A*1.024,_===.952?_t:f,_+p*.013]},!1,1,.51);for(let _=0;_<2;_++)n(10,42,(b,p)=>{let S=p*6+w*1.2+_*.76,T=(_?.015:.038)*(.94+.14*Oe(9*p)),A=p*(_?.75:.99),E=co(b,1-b),P=w*(.113+.24*p+.089*p*ut(S))+T*(b*2-1)*ut(S*.68),D=1.129-A+.04*p*p*(1-b)+.07*p*Oe(S),I=.099+.86*p+.06*p*Oe(S)+T*(b*2-1)*Oe(S*.68),L=_?wn(ao,Hn,.61):wn(u,c,p);return[P,D,I,E<.1?_?ao:_t:L,p]},!1,3,.49)}s([[1.041,.192,.163],[1.074,.186,.152],[1.13,.169,.138],[1.165,.161,.13]],Di,50);for(let w=0;w<9;w++){let v=1.038+.015*w,_=.196-w*.004,b=.167-w*.004;s([[v,_,b],[v+(w%4===0?.007:.003),_,b]],w%4===0?_t:u,48,.52)}for(let w of hi){for(let v of hi)r([[0,1.06,v*.16],[.076*w,1.093,v*.14],[.135*w,1.132,v*.09]],.0045,Fn,12,6),o(w*.083,1.104,v*.133,.014,.025,.011,_t),o(w*.083,1.104,v*.138,.009,.018,.01,Hn);o(0,1.102,w*.152,.054,.059,.02,Fn),o(0,1.102,w*.161,.047,.055,.02,_t),o(0,1.102,w*.175,.035,.043,.014,u),o(0,1.102,w*.18,.015,.035,.018,Hn)}a()}function Ax(i,e,t){let n=Ms(i,e),{surface:s,shape:r,line:o,oval:a,finish:h}=n;Pf(n,t),Lf(n,t),a(0,.218,.087,.055,.055,.055,Df),t&&a(0,.254,.073,.047,.055,.05,Df),r([[.205,.051,.051,.088],[.216,.055,.053,.088],[.241,.048,.048,.088],[.248,.051,.05,.088]],Fn,28,.72);for(let c of[.208,.221,.238,.248])r([[c,.056,.055,.088],[c+.003,.057,.055,.088]],_t);o([[-.127,.233,.083],[0,.233,.085],[.096,.233,.087]],c=>.0046*(1.25-c),_t,12,8,.9);for(let c of hi)o([[0,.221,.126],[c*.051,.246,.109],[c*.056,.265,.081],[c*.064,.281,.093]],u=>.007*(1-u),_t,15,7),a(.054*c,.232,.086,.009,.013,.011,Hn);a(-.108,.233,.083,.012,.009,.009,Hn),h()}function Ex(i,e,t,n){let s=Ni(i,e*.189,1.471,.007),{shape:r,line:o,oval:a,surface:h,finish:c}=Ms(s,t,e>0?10:20),{blue:u,light:f,deep:l,edge:d}=n,m=(v,_)=>{let b=yn*v,p=Oe(7*b+3*_)*Oe(Nt*_)*.009+.021*_*_*ut(b*6+Oe(5*_)),S=Qi(_*5)**.26,T=(.076+.012*Oe(_*Nt)+.027*_*_+p)*S,A=(.092+.012*Oe(_*Nt)+.065*_*_+p)*S,E=.079-_*(.601-.071*ut(b)+.022*Oe(4*b)*_),P=.092*_*_+.034*Oe(Nt*_)-A*ut(b);return[T*Oe(b)+e*.029*Oe(_*Nt),E,P]};h(38,32,(v,_)=>{let b=wn(f,u,.12+_*.7).multiplyScalar((.89+.115*ut(7*yn*v+3*_))*(1-.56*lo(0,-Oe(v*yn)*e)*ys((_-.3)/.3)));return[...m(v,_),_>.927?l:b,_,v,_]},!0,4,.169,2),h(42,8,(v,_)=>{let[b,p,S]=m(v,1);return[b*(1-_*.83),p+.074*_,kt(S,.035,.8*_),Di,1]},!0,4,.13);for(let v of[.886,.926,.952,.978])h(42,1,(_,b)=>{let p=v+b*.014,[S,T,A]=m(_,p);return[S*1.025,T,(A-.095)*1.03+.095,v===.952?_t:d,p]},!0,4,.45);for(let v=0;v<5;v++){let _=1-v*.111,b=Array.from({length:33},(p,S)=>{let T=yn*S/32,[A,E,P]=m(.25*e+.184*_*Oe(T),.19+.135*_*ut(T));return[A*1.035,E,P*1.03]});o(b,.0027,v===0?_t:d,36,5)}let M=[[-.593,.034,.04,.024],[-.546,.047,.055,.032],[-.449,.052,.057,.048],[-.365,.048,.046,.049],[-.271,.032,.034,.044]];r(M,l);for(let v of[-.589,-.569,-.556,-.465]){let[_,b,p]=Jc(M,v);r([[v,_+.003,b+.003,p],[v+.007,_+.005,b+.005,p]],v===-.569?d:_t,20,.52)}let g=15248528,x=14194042,y=13075056,w=[[-.681,.007,.025,.006,-.003*e,13142128],[-.67,.012,.034,.006,0,14195842],[-.655,.017,.038,.009],[-.638,.02,.04,.013],[-.615,.022,.038,.017],[-.592,.021,.033,.021],[-.569,.024,.033,.026,0,11235424]];h(41,24,(v,_)=>{let b=kt(-.681,-.569,_),[p,S,T,A]=Jc(w,b),E=yn*v,P=T-S*ut(E),D=ut((P+.016-.009*_)*389)*ys((_-.31)/.36)*lo(0,e*Oe(E)),I=ys((_-.23)/.076)*(.85+.19*ut((P+.013)*396)),L=wn(x,Zc,Qi((_+.05)*2.91)-I*.45).multiplyScalar(.96+.043*D+.031*Oe(E));return[A+p*Oe(E)+(78e-5*D+.0019*I)*e,b,P,L]},!0,0,.072);for(let v=0;v<4;v++){let _=[.073,.079,.072,.054][v],b=.016*v-.016,p=e>0&&v>1,S=p?[-.031,-.645,b-.009]:[-.012*e,-.673-_,b-.011+.001*v],T=p?[[-.002,-.671,b],[-.015,-.689,b-.002],[-.034,-.684,b-.005],[-.04,-.666,b-.008]]:[[.001*e,-.67,b-.002],[-.001*e,-.674-_*.43,b-.005],[-.007*e,-.674-_*.79,b-.009]],A=E=>.64*ys((E-.18)/.063)+.54*ys((E-.547)/.067)+.48*ys((E-.797)/.073);o([[0,-.647,b],...T,S],E=>(v===3?.00844:.00942)*(1-.313*E+.114*A(E)),(E,P)=>bx(wn(Zc,x,A(E)*.65+.2*E),.94+.085*E+.043*ut(P*6.28)),24,11,.111),a(...S,.00642,.0075,.00663,g,14,8,.09),p||h(10,9,(E,P)=>{let D=(E-.5)*2,I=(P-.5)*2,L=wn(15052702,P<.22?16571081:y,ji(.86*(1-Qi(P*5))+.59*Qi((P-.84)*6)+.28*D*D));return[S[0]+e*(.00808+.0021*I-.0014*D*D),S[1]+.0034+I*.0061*(1-.26*D*D),S[2]+.00487*D,L]},!1,0,.31)}return o([[-.012*e,-.614,0],[-.021*e,-.64,-.023],[-.026*e,-.662,-.033],[-.03*e,-.681,-.035]],v=>.015-.007*v+7e-4*ut(14*v),v=>wn(Zc,x,v*.55),15,10,.093),a(-.03*e,-.681,-.035,.008,.008,.008,g),c(),s}function Cx(i,e,t){let n=Ni(i,.074*e,.989,0),s=Ms(n,t);s.shape([[-.509,.057,.056],[-.458,.072,.081],[-.362,.071,.085],[-.14,.085,.104],[0,.084,.098]],Di),s.finish();let r=Ni(n,0,-.445,0),o=Ni(r,0,.445,0),a=Ms(o,t);a.shape([[-.883,.04,.054],[-.757,.045,.056],[-.625,.058,.067],[-.553,.062,.079],[-.465,.07,.076],[-.41,.064,.061]],Di),a.shape([[-.902,.053,.067],[-.839,.047,.056],[-.696,.064,.079],[-.567,.067,.083]],1778231,21,.19);for(let u of[-.578,-.603,-.814]){let f=u<-.72?.053:.068;a.shape([[u,f,f+.017],[u+.009,f+.003,f+.019]],Fn)}a.finish();let h=Ni(o,0,-.886,0),c=Ms(h,t);return c.shape([[-.071,.043,.121,-.051],[-.06,.053,.127,-.058],[-.039,.054,.128,-.058],[-.022,.052,.119,-.056],[-.01,.048,.094,-.029],[.016,.048,.067,-.005],[.07,.049,.058]],1579561),c.shape([[-.077,.05,.121,-.054],[-.071,.054,.124,-.054],[-.06,.054,.131,-.056]],1053993),c.shape([[-.06,.055,.131,-.055],[-.055,.055,.132,-.056]],Fn),c.line([[-.048,.036,.003],[0,.011,-.071],[.048,.036,.003]],.0042,_t),c.finish(),{thigh:n,knee:r,foot:h,sign:e}}function Rx(i,e){let t=Ni(i),{surface:n,line:s,oval:r,finish:o}=Ms(t,e),a=h=>.117*(1-.19*h)*co(1,4.5*h+.005);for(let h of hi){for(let c of hi){let u=(f,l)=>{let d=a(l);return[h*d*f,c*d*(.247-.238*f),-1.827+2.63*l]};for(let[f,l,d,m]of[[0,.102,13303807,Hn],[.102,.213,734290,3498880],[.213,.27,_t,Fn],[.27,.811,8903148,16317183],[.811,.92,4495538,8637673],[.92,1,13236991,ao]])n(1,21,(M,g)=>[...u(kt(f,l,M),g),M?m:d],!1,0,.82,f===0?3:0);for(let f=0;f<4;f++){let l=.93-f*.063;s([u(.19,l-.102),u(.59,l),u(.27,l-.019),u(.22,l+.009)],.003,_t,10,5)}for(let f=0;f<3;f++){let l=.248-f*.048,d=.554-f*.072,m=[[0,.02*c,.838],[h*.104,.029*c,.774],[h*l,.034*c,.724],[h*(l+.044),c*.048,d]];s(m,M=>.029*(1-M*M),f===1?4234410:_t,15,7,.75)}}r(h*.127,.017,.768,.035,.03,.072,Fn),r(h*.127,.044,.768,.021,.015,.045,Hn)}s([[0,0,.68],[0,0,1.249]],.038,Di,4,12,.46);for(let h=0;h<11;h++){let c=.763+h*.046;s([[0,0,c],[0,0,c+.012]],h%5===0?.048:.041,h%5===0?_t:Fn,2,12,.8)}r(0,0,.743,.089,.066,.135,Fn),r(0,.046,.747,.054,.036,.099,_t),r(0,.067,.737,.041,.028,.07,Hn),r(0,0,1.254,.071,.049,.077,_t),r(0,.041,1.252,.036,.022,.045,Hn);for(let h=0;h<8;h++){let c=.023*Oe(2.4*h),u=1.79+.14*ut(4*h);s([[0,0,1.3],[c,-.04,1.424],[c*2,-.076,1.53],[c*4,-.114,u]],f=>.007*(1-.86*f),h%3?Hn:ao,12,5,.32,5)}return o(),t}function $c(i=!1){let e=new Vn;e.name=i?"\u540C\u6E38":"\u5FA1\u5251";let t=Ni(e,0,1,0),n=Ni(t,0,-1,0),s=Ni(n,0,1.642,0),r={value:new et},o={value:0},a={value:0},h=wx(r,o,a,wf(e));h.userData.companion=i;let c=i?{light:16777215,blue:12371669,deep:3755632,edge:16055039,base:4739951}:{light:8904186,blue:2327985,deep:1198706,edge:14087935,base:1390935};Tx(n,h,c),Ax(s,h,i);let u=hi.map(g=>Ex(n,g,h,c)),f=hi.map(g=>Cx(n,g,h)),l=Rx(e,h);function d(g,x,y=0,w=0,v=0,_=y){let b=ji(y),p=ji(_),S=a.value=ji(b-p),T=ji(w),A=lo(-1,co(1,v)),E=g+(i?7:0);r.value.set(E*(4+1.2*i),p,T,A),o.value=x===0?0:Qi((Oe(E*1.47+.32*ut(E*.83))-.992)*125);let P=Oe(1.87*E),D=kt(-.105*T,-1.49,p)+S*(.036+.011*P);t.rotation.x=D,t.position.z=-(1-b)*.105*T,t.position.y=kt(1,1.03,p)+S*.011*P,s.rotation.x=-D*.903-.041+.021*Oe(1.81*E)-.16*p*lo(-.42,co(.53,e.rotation.x)),s.rotation.y=.16*A+.085*Oe(.7*E)*(1-T),s.rotation.x+=S*.045,s.rotation.y-=S*(.434+.068*Oe(E*.71)),s.rotation.z=-S*.039,s.position.y=1.642+.012*p,s.position.z=-.074*p;for(let I=0;I<2;I++){let L=u[I],{thigh:O,knee:z,foot:X,sign:F}=f[I],H=F>0;L.rotation.z=F*(kt(.273,.148,p)+.045*Oe(2*E+F)+.08*Nf(A))+.048*A,L.rotation.x=kt(-.15-.14*T+F*.22,-.102,p)+.039*ut(1.3*E+F),L.rotation.y=F>0?.28*(1-p):0,L.rotation.x=kt(L.rotation.x,(H?.273:-.779)+.033*P,S),L.rotation.y=kt(L.rotation.y,H?.443:-.43,S),L.rotation.z=kt(L.rotation.z,(H?.281:-.309)+.042*ut(E*1.58),S),O.rotation.x=kt(F*.193,F*.038,p)+S*(H?.418:.127)+S*.025*P,O.rotation.z=S*F*.048,z.rotation.x=S*(H?-.899:-.155),O.position.y=.977-.019*F*T*(1-p),O.position.x=F*kt(.043,.068,p),X.rotation.x=-O.rotation.x-D*(1-p)-1.109*p,X.rotation.x=kt(X.rotation.x,(H?-.576:-.442)-.042*P,S),X.rotation.y=-F*(.132+.12*S)}l.scale.setScalar(1-Qi(b*1.8)),l.visible=b<.555}d(0,0);function m(g){return s.localToWorld(g.set(0,.044,-.029))}function M(){let g=s.getWorldQuaternion(new on),x=Uf(0,0,-1).applyQuaternion(g);return Math.atan2(x.x,-x.z)}return{root:e,update:d,portraitCenter:m,faceAngle:M}}var{sin:Et,cos:Tn,abs:s2,PI:ui,max:Ff,min:r2}=Math,ml=ui*2,Ix=(...i)=>new k(...i),Mn=2106161,Kc=4805223,Ss=16776689,gl=12963802;function Px(){let i=[],e=[],t=[],n=[];function s(h,c,u,f=!1){let l=i.length/3,d=f?h:h+1;for(let m=0;m<=c;m++)for(let M=0;M<d;M++){let[g,x,y,w,v=0]=u(M/h,m/c,M,m),_=new De(w);if(i.push(g,x,y),e.push(_.r,_.g,_.b),n.push(v),m<c&&M<h){let b=l+m*d+M,p=l+m*d+(M+1)%d;t.push(b,p,b+d,p,p+d,b+d)}}}function r(h,c=0,u=9){s(u,h.length-1,(f,l,d,m)=>{let[M,g,x,y,w,v=0]=h[m];return[c+v+x*Et(ml*f),g+y*Tn(ml*f),M,w]},!0)}function o(h,c,u,f,l,d,m,M=8){s(M,5,(g,x)=>{let y=ui*(x-.5);return[h+f*Et(g*ml)*Tn(y),c+l*Tn(g*ml)*Tn(y),u+d*Et(y),m]},!0)}r([[-.344,.01,.015,.021,Mn],[-.246,.008,.075,.086,gl],[-.12,0,.108,.124,Ss],[.01,0,.127,.124,Ss],[.191,.009,.088,.075,Ss],[.322,.016,.042,.034,gl],[.43,.014,.014,.013,Mn]],0,12),r([[-.913,.096,.004,.004,Mn],[-.835,.102,.043,.049,Mn],[-.742,.088,.028,.031,Mn],[-.621,.089,.029,.03,Mn],[-.491,.059,.031,.034,Mn],[-.344,.014,.036,.044,Mn],[-.243,.012,.047,.049,Ss]]),r([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),o(0,.115,-.836,.044,.043,.073,Ss),o(0,.148,-.845,.032,.015,.044,12657686);for(let h of[-1,1]){o(h*.041,.117,-.859,.009,.012,.013,Mn,6),r([[.156,-.02,.024,.025,Kc],[.323,-.038,.014,.013,Mn],[.551,-.047,.009,.009,Mn],[.597,-.044,.014,.014,Kc],[.648,-.051,.009,.009,Mn],[.941,-.063,.007,.008,Mn],[1.031,-.068,.001,.001,Kc,.022*h]],h*.034,5),s(7,12,(c,u)=>{let f=Et(u*ui),l=.065+.979*u,d=-.18-.072*Et(u*ui)+.149*u*u+c*(.312+.178*f-.148*u),m=.058+.041*f+.062*Et(ui*c)-.036*c-.089*u*u;return[h*l,m,d,c>.91?gl:Ss,.93]});for(let c=0;c<19;c++){let u=c/18,f=Ff(0,(u-.56)/.44),l=.111+.88*u,d=.006+.33*f,m=.046+.022*u+.015*f,M=.272+.14*Et(ui*u)-.151*f*f,g=-.025+.038*Tn(ui*u);s(3,6,(x,y)=>{let w=l+d*y+(x-.5)*m*1.58*(1-y**4),v=g+y*M-(x-.5)*d*.23,_=.059+.075*Et(ui*u)-.084*u*u-.049*y+.028*Et(ui*y)-.015*x+.009*Et(4*c)*y;return[w*h,_,v,y<.25?gl:c%3?Mn:3158852,1+.34*y]})}for(let c=0;c<4;c++)s(2,4,(u,f)=>[(.016+c*.024+.051*f+(u-.5)*.054*(1-f**4))*h,.075-.042*f+.024*Et(ui*f),.15+f*(.335-.033*c),f<.34?Ss:Mn])}let a=new gt;return a.setAttribute("position",new $e(i,3)),a.setAttribute("color",new $e(e,3)),a.setAttribute("plume",new $e(n,1)),a.setIndex(t),a.computeVertexNormals(),a}function Lx(i){let e=new Br({vertexColors:!0,side:ht});return e.onBeforeCompile=t=>{t.uniforms.stamp=i,t.vertexShader=`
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
    `)},e}var jc=[[112,172,2487,86,59,1.46,13,8],[42,135,2285,129,131,2.01,-12,5],[241,83,2023,70,162,2.66,11,6],[-202,68,1308,150,115,1.18,14,7],[-540,129,1050,153,138,2.66,-13,5],[-18,20,310,246,178,1.17,15,9],[39,82,135,280,310,2.36,-13,7],[-2090,56,-1530,235,180,3.48,14,7],[2370,41,1840,248,354,4.72,-12,6],[-75,74,-745,89,120,1.76,12,5],[1487,1587,-2642,121,64,1.38,14,8],[1408,1581,-2510,162,88,2.21,-13,5]];function Of(i,e){let t=jc.reduce((u,f)=>u+f[7],0),n=Px(),s={value:0},r=new Ei(new Float32Array(t*3),3);r.setUsage(bn),n.setAttribute("stroke",r);let o=new Jn(n,Lx(s),t);o.name="\u4E91\u4E2D\u9E64",o.instanceMatrix.setUsage(bn),o.frustumCulled=!1,o.count=0,i.add(o);let a=new Ct,h=Ix();function c(u,f,l){let d=0;s.value=u;for(let m=0;m<jc.length;m++){let[M,g,x,y,w,v,_,b]=jc[m],p=v+u*_/((y+w)*.5),S=M+y*Tn(p),T=x+w*Et(p);if(h.set(S,g,T).distanceToSquared(l.position)>530**2)continue;let A=Math.atan2(_*y*Et(p),-_*w*Tn(p));for(let E=0;E<b;E++){let P=E+m*8,D=Math.ceil(E/2),I=(E%2?1:-1)*D*(4.65+.67*Tn(P*13))+.76*Et(u*.93+P),L=D*(4.74+.95*Et(1.25*P))+.38*Et(u*.64+P),O=S+Tn(A)*I+Et(A)*L,z=T-Et(A)*I+Tn(A)*L,X=u*(8.88+.62*Tn(P*3.1))+P*2.16,F=.06+.94*xs.smoothstep(Et(u*.84+P*.94),-.65,.09),H=Ff(g,e.ground(O,z)+29)+2.4*Et(u*.5+P*.93)+.058*F*Tn(X);a.position.set(O,H,z),a.rotation.set(.034*Tn(u*.5+P*.93),A+.035*Et(u*.94+P*.91),-.008*_+.054*Et(u*.71+P),"YXZ"),a.scale.setScalar(1.028+.089*Tn(P*5.7)),a.updateMatrix(),o.setMatrixAt(d,a.matrix),r.setXYZ(d,X,F,P),d++}}o.count=d,d&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}return{update:c}}var fi=`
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
`,di=`
uniform sampler2D cloudShade;
uniform vec3 cloudOrigin;
float sunVisibility(vec3 p){
 if(cloudOrigin.z<=0.)return 1.;
 vec2 uv=(p.xz+p.y*vec2(.8254)-cloudOrigin.xy)*cloudOrigin.z+.5;
 float edge=smoothstep(.0,.124,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
 float shadow=textureLod(cloudShade,uv,0.).r;
 return 1.-.43*edge*shadow*(1.-smoothstep(756.,1320.,p.y));
}
`;function Vt(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,i|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ho=[{x:252,z:-1656,inward:1,width:9.2,origin:1.4,steps:[[0,12,43],[20,32,84],[40,52,127]],rise:6.4},{x:-2616,z:-1616,inward:-1,width:13.9,origin:-1.3,steps:[[0,16,96],[24,40,159],[52,68,218]],rise:12.6}];var{sin:pi,cos:uo}=Math,es=(i,e)=>i.z+i.width*(.27*pi(e*.088+i.origin)+.14*pi(e*.168+i.origin)),xl=(i,e)=>i.width*(.902+.119*uo(e*.203-i.origin)+.077*pi(e*.42));function vl(i,e,t=1){for(let n of ho){if(Math.abs(e-n.z)>40+t)continue;let s=(i-n.x)*n.inward;if(!(s<-9-t||s>n.steps.at(-1)[1]+36+t)&&Math.abs(e-es(n,s))<xl(n,s)+t)return!0}return!1}function Nx(){let e=new Uint8Array(65536),t=Vt(32881),n=[4,8,16,32,64,128].map(r=>{let o=Float32Array.from({length:r*r},()=>t()-.5),a=(h,c)=>o[h%r+r*(c%r)];return(h,c)=>{let u=h*r/256,f=c*r/256,l=Math.floor(u),d=Math.floor(f),m=Se(0,1,u-l),M=Se(0,1,f-d);return(a(l,d)*(1-m)+a(l+1,d)*m)*(1-M)+(a(l,d+1)*(1-m)+a(l+1,d+1)*m)*M}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=.5;for(let h=0;h<6;h++)a+=n[h](o,r)*.723*.793**h;e[o+r*256]=Math.min(255,Math.max(0,a*255))}let s=new Yt(e,256,256,_n);return s.wrapS=s.wrapT=dn,s.generateMipmaps=!0,s.minFilter=gn,s.magFilter=ot,s.needsUpdate=!0,s}var zf=(i,e)=>.68*pi(i*8+e)+.43*uo(i*18.6-e)+1.05*pi(e*.4+3.4*i);function Ux(i){let e=[],t=[],n=[],s=[],r=(a,h,c)=>{let u=e.length/3;for(let f=0;f<=h;f++)for(let l=0;l<=a;l++){let d=l/a*2-1,m=f/h,[M,g,x,y,w,v,_,b]=c(d,m);if(e.push(i.x+M*i.inward,g,x),t.push(d,m,y,w),n.push(v,_,b,i.inward),l<a&&f<h){let p=u+l+(a+1)*f,S=p+a+1;s.push(p,S,p+1,p+1,S,S+1)}}};for(let a=0;a<i.steps.length;a++){let[h,c,u]=i.steps[a],f=a?i.steps[a-1][2]+.94:0,l=a===i.steps.length-1,d=l?c+38:i.steps[a+1][0],m=u-f,M=a*.43+i.origin*.86;r(60,30,(g,x)=>{let y=d+(c-d-.47)*x+zf(g,M)*x,w=es(i,y)+g*xl(i,y)*1.16,v=u+(l?i.rise:1)*(1-x)+.272*pi(7*g+x*11)+.197*uo(g*13.4-x*8);return[y,v,w,1,(d-c)*.23,l?0:1,M,0]});for(let g=0;g<3;g++)r(95,53,(x,y)=>{let w=x*11+M+.35*g,v=.44*pi(w*2.15)+.55*uo(w*1.454)+.33*pi(w*4.419),_=(1+.021*g)*(1+.03*y+.124*y*y),b=c+zf(x,M)*(1-.43*y)-y*(c-h+1.53+g*1.67+v*1.083),p=es(i,c)+(es(i,h)-es(i,c))*y+xl(i,c)*x*_+.53*pi(y*6.8+w)*y,S=u-(m+1.2)*y*y+.278*pi(7*x+(1-y)*11)+.192*uo(x*13.4-8);return[b,S,p,g===0?0:2,Math.sqrt(2*m/9.81),1-g*.224,M+g*.193,v]});a===0&&r(69,33,(g,x)=>[h+4-x*36,.021,es(i,h)+g*i.width*1.86,3,1,1,M,0])}let o=new gt;return o.setAttribute("position",new $e(e,3)),o.setAttribute("channel",new $e(t,4)),o.setAttribute("flow",new $e(n,4)),o.setIndex(s),o.computeBoundingSphere(),o}var Fx=`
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
`,Ox=`
${fi}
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
`;function Bf(i,e){let t=new Qe({uniforms:{tm:e.tm,weather:e.weather,foamMap:{value:Nx()}},vertexShader:Fx,fragmentShader:Ox,side:ht,transparent:!0,depthWrite:!1,forceSinglePass:!0});for(let n of ho){let s=new Ke(Ux(n),t);s.name="\u98DE\u7011",s.renderOrder=5,i.add(s),zx(i,n,t.uniforms)}}function kf(i,e,t,n,s){for(let r of ho){if(Math.abs(t-r.z)>n+40||Math.abs(e-r.x)>n+101)continue;let o=Vt(442905);for(let a=0;a<r.steps.length;a++){let[h,c,u]=r.steps[a],f=a?r.steps[a-1][2]+.9:0;for(let l=0;l<175;l++){let d=o(),m=o()<.5?1:-1,M,g,x,y=.67+o()**1.45*2.93;d<.345?(x=(.735+.729*o())*m,M=c-2.8+o()*6.1,g=u-y*(.24+.66*o())):d<.81?(x=(.881+.614*o())*m,M=h+(c-h)*o(),g=f+(u-f)*((M-h)/(c-h))**1.15):(x=(.23+1.25*o())*m,M=h-2-7*o(),g=f-y*(.51+.45*o()));let w=r.x+M*r.inward,v=es(r,M)+x*xl(r,M),_=.92+.876*o(),b=.64+.775*o(),p=.5+.42*o(),S=o(),T=o()*.81;if(w<e||v<t||w>=e+n||v>=t+n)continue;let A=i.height(w,v);if(g-A>y*.48)continue;let E=d<.81?y*1.01:0,P=Math.min(g-.382*y,A-.13*y);s.push(w+E*r.inward,P,v,S,_*y*1.19,b*y,p*y*1.41,T*.63),d<.81&&y>1.6&&s.push(w+(E+y*.24)*r.inward,P-b*y,v,T,_*y*1.075,b*y*1.56,p*y*1.62,S*.26)}}}}function zx(i,e,t){let n=new Dn,s=new At(1,1);n.setAttribute("position",s.attributes.position),n.setIndex(s.index);let r=[],o=Vt(7331);for(let c=0;c<e.steps.length;c++){let u=e.steps[c][0],f=c?e.steps[c-1][2]+1.15:.35;for(let l=0;l<62;l++)r.push(e.x+e.inward*(u-2-o()*2),f,es(e,u)+(o()-.5)*e.width*1.98,o())}n.setAttribute("base",new Ei(new Float32Array(r),4)),n.instanceCount=r.length/4;let a=new Qe({uniforms:t,side:ht,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
     }`}),h=new Ke(n,a);n.boundingSphere=new Pn(new k(e.x,98,e.z),195),h.renderOrder=6,i.add(h)}function Vf(i){let e=0;for(let t of ho){let n=Math.hypot(i.x-t.x-t.inward*22,i.z-t.z,.76*(i.y-55));e=Math.max(e,1-Se(8,198,n))}return e}var Bx=`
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
    float strataStep=smoothstep(-.183,.173,p.y+.085*p.x*cos(wave));
    p.x+=.26*(strataStep-.5)+.11*sin(6.*p.y+wave*.4);
    p.z+=.167*(strataStep-.5)*cos(wave);
    p.y+=.12*sin(3.4*p.z+wave)-.21*p.x;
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
    // Leave part of the local offset uncompensated to form an angular
    // exposed wall, and bury the uphill end. Limit the resulting ledge.
    float projection=clamp(-offset*.214,-axis.y*.734,axis.y*.343);
    float baseRock=1.-smoothstep(-.65,.63,position.y);
    worldPoint.y+=offset+projection*fade-baseRock*.58*axis.y;
    worldPoint.y-=axis.y*1.41*(1.-smoothstep(-.27,3.5,ground));
  #endif
  strata=vec4(site.w,position.y,axis.y,fade);
  wp=worldPoint;
  gl_Position=projectionMatrix*viewMatrix*vec4(worldPoint,1.);
}
`,kx=`
${fi}
${di}
${ai}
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
`,Qc=[[224,12,1224,2,18200],[80,12,389,1,17300],[32,14,152,1,14300],[12,16,52,1,18600]];function Vx(i,e,t,n){let[s,r]=Qc[e],o=Vt(Math.imul(t,1748741)^Math.imul(n,531149)^Math.imul(71372,e+1)),a=[],{height:h}=i;for(let c=0;c<r*r;c++){let u=(t+(c%r+o())/r)*s,f=(n+(Math.floor(c/r)+o())/r)*s,l=h(u,f);if(l<-1.08||l>794)continue;let d=i.slope(u,f),m=1-Se(.6,4.8,l),M=.5+.26*Math.sin(u*.117+f*.158)+.24*Math.sin(f*.051-u*.037),g=Se(.373,1.09,d),x=Se(.119,.674,d),y=e===0,w=Se(.65,1.68,d),v=y?g*(.39+.731*M):e===1?(.327*x+.34*m)*(.38+.71*M)*(1-.97*g):e===2?(.21*x+.5*m+.012)*(1-.91*g)*(.38+1.04*M):(.1+.65*m+.15*x)*(.2+1.17*M)*(1-.9*g);if(o()>v)continue;let _=y?(5.7+9.89*o())*(.58+.51*g+.215*w):e===1?(.63+2.449*o())*(.52+.53*x+.291*w):e===2?.12+.54*o()**1.6:.021+.133*o()**1.5,b=Math.atan2(h(u,f+3)-h(u,f-3),h(u+3,f)-h(u-3,f)),p=1+Math.floor(3.1*o());for(let S=0;S<p;S++){let T=_*1.46*S,A=b+1.574+(o()-.5)*1.47,E=u+T*Math.cos(A),P=f+T*Math.sin(A),D=h(E,P),I=_*(S===0?1:.311+.62*o())*(y?.39+.61*Se(3,45,D):1),L=I*(y?.367+.349*o():.4+.392*o()+g*.14),O=I*(y?.61+.34*o():.537+.486*o()),z=I*(y?.871+1.11*o():.823+.673*o());!y&&e>0&&i.slope(E,P)>.95+o()*.16||vl(E,P,I*.29)||a.push(E,D-L*(y?.41+.29*o():.26+.43*o()),P,o(),O,L,z,b+(o()-.5)*(y?.63:1.3))}}return e===1&&kf(i,t*s,n*s,s,a),new Float32Array(a)}function Gx(i,e,t,n,s){let[r,,o,a,h]=Qc[n],c=new Or(1,a),u=c.attributes.position;for(let w=0;w<u.count;w++){let v=u.getX(w),_=u.getY(w),b=u.getZ(w),p=n===0?5.9:4,T=1+(1/Math.pow(Math.abs(v)**p+Math.abs(_)**p+Math.abs(b)**p,1/p)-1)*(n===3?.44:n===0?.882:.698);u.setXYZ(w,v*T,_*T,b*T)}c.computeVertexNormals();let f=new Dn;f.setAttribute("position",u),f.setAttribute("normal",c.attributes.normal);let l=new $n(new Float32Array(h*8),8);l.setUsage(bn),f.setAttribute("site",new pn(l,4,0)),f.setAttribute("axis",new pn(l,4,4));let d={value:1},m=new Qe({defines:n===0?{OUTCROP:1}:{},uniforms:{...t,reach:d},vertexShader:Bx,fragmentShader:n===0?s:kx}),M=or(new Ke(f,m));M.name="\u5CA9\u5C42"+n,M.frustumCulled=!1,M.visible=!1,i.add(M);let g=new Map,x=-1,y=new k(2e6,2e6,2e6);return function(v,_){let b=v.position,p=Math.min(r*.46,o*.061);if(x===_&&b.distanceToSquared(y)<p**2)return;let{x:S,y:T,z:A}=y.copy(b);x=_;let E=d.value=o*[.53,.87,1.147][_],P=Math.ceil(E/r)+1,D=Math.floor(S/r),I=Math.floor(A/r),L=[];for(let z=I-P;z<=I+P;z++)for(let X=D-P;X<=D+P;X++){let F=(X+.5)*r,H=(z+.5)*r;if((F-S)**2+(H-A)**2>(E+r*.87)**2)continue;let Z=e.height(F,H),se=(F-S)**2+(H-A)**2+(Z-T)**2;if(se>(E+r*2.31)**2)continue;let le=X+":"+z,N=g.get(le);N||(N={i:X,j:z,array:Vx(e,n,X,z)},g.set(le,N)),L.push({array:N.array,d2:se})}L.sort((z,X)=>z.d2-X.d2);let O=0;for(let{array:z}of L){if(O+z.length>l.array.length)break;l.array.set(z,O),O+=z.length}for(let[z,X]of g)(Math.abs(X.i-D)>P+1||Math.abs(X.j-I)>P+1)&&g.delete(z);f.instanceCount=O/8,M.visible=O>0,O>0&&(l.clearUpdateRanges(),l.addUpdateRange(0,O),l.needsUpdate=!0)}}function Gf(i,e,t,n){let s=Qc.map((r,o)=>Gx(i,e,t,o,n));i.userData.strata=(r,o)=>s.forEach(a=>a(r,o))}function Hx(i=256){let e=new Float32Array(i*i*4),t=new Uint8Array(e.length),n=2*Math.PI,s=61,r=11735468,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s;h++){let c=1.25+.69*(o()+o()-1),u=3+Math.floor(27*o()**1.62),f=Math.round(Math.cos(c)*u),l=Math.round(Math.sin(c)*u),d=o()*n,m=(.6+o()*.62)/Math.hypot(f,l),M=Math.cos(n*f/i),g=Math.sin(n*f/i),x=f*m,y=l*m;for(let w=0;w<i;w++){let v=Math.cos(n*w*l/i+d),_=Math.sin(n*w*l/i+d);for(let b=4*w*i,p=b+i*4;b<p;b+=4){e[b]+=x*v,e[b+1]+=y*v,e[b+2]+=x*_,e[b+3]+=y*_;let S=v*M-_*g;_=v*g+_*M,v=S}}}for(let h=0;h<t.length;h++)t[h]=Math.max(0,Math.min(255,Math.round(e[h]*7.02+127.5)));let a=new Yt(t,i,i,Nn);return a.wrapS=a.wrapT=dn,a.generateMipmaps=!0,a.magFilter=ot,a.minFilter=gn,a.anisotropy=4,a.needsUpdate=!0,a}var _l=16;function Wx(){let i=Array.from({length:_l},()=>new et(0,0,0,-4)),e=1/12,t={value:0};return{line:{value:i},live:t,update(n,s,r,o=0){let a=i[0],h=r?Math.hypot(r.x,r.z):0,c=(1-Se(.96,7.15,s.y))*Se(.34,27,h)*(1+.37*o),u=n-a.w,f=s.x-a.x,l=s.z-a.y;if(u<0||u>.195||f*f+l*l>(3.52+u*231)**2)for(let M of i)M.set(s.x,s.z,0,n);else{let M=i[1].w;for(;n>=M+e;){M+=e;let g=Math.min(1,Math.max(0,(M-a.w)/Math.max(1e-6,u)));for(let x=_l-1;x>1;x--)i[x].copy(i[x-1]);i[1].set(a.x+f*g,a.y+l*g,a.z+(c-a.z)*g,M)}}a.set(s.x,s.z,c,n);let m=0;for(let M of i)m=Math.max(m,M.z);t.value=m}}}function Hf(i,e,t){let n=Wx();t.wakeLine=n.line,t.waterEnergy=n.live;let s=new jt,r=new k,o=new qe,a=new mt(1,1,{depthTexture:new Qt(1,1)});return a.texture.name="Lake \xB7 planar reflection",Object.assign(t,{ripples:{value:Hx()},surfaceImage:{value:a.texture},surfaceMatrix:{value:o},reflectionAmount:{value:0}}),i.userData.lake=(h,c,u,f,l)=>{c.getWorldDirection(r);let d=c.matrixWorld.elements,M=r.y-(Math.abs(d[1])*c.aspect+Math.abs(d[5]))*Math.tan(c.fov*Math.PI/360)/c.zoom>.003?0:1-Se(290,810,c.position.y);if(t.reflectionAmount.value=M,!M)return;a.texture.type!==u.texture.type&&(a.dispose(),a.texture.type=u.texture.type);let g=Math.min([.39,.576,.735][l],Math.sqrt([218e3,99e4,227e4][l]/(u.width*u.height)));a.setSize(Math.ceil(u.width*g),Math.ceil(u.height*g)),s.position.copy(c.position),s.position.y*=-1,r.y*=-1,s.up.set(0,1,0).applyQuaternion(c.quaternion),s.up.y*=-1,s.lookAt(r.add(s.position)),s.aspect=c.aspect,s.fov=c.fov,s.near=c.near,s.far=c.far,s.zoom=.893,s.updateProjectionMatrix(),s.updateMatrixWorld(),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),e.visible=!1,h.autoClear=!0,h.setRenderTarget(a),h.render(i,s),f.composite(h,s,a,!0),e.visible=!0},n.update}var Wf=`
uniform sampler2D surfaceImage,ripples;
uniform vec4 wakeLine[${_l}];
uniform float waterEnergy;
vec4 imprint(vec2 p){
  float nearest=1.e6;
  vec4 result=vec4(0.);
  for(int i=1;i<${_l};i++){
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
  h=max(.02,h*(.76+.25*bar)+(.26+.06*line)*line+(sediment-.34)*1.2);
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
  vec3 deep=vec3(.005,.094,.199);
  vec3 mid=mix(vec3(.026,.301,.288),deep,smoothstep(1.,13.,h));
  vec3 body=mix(mid,stone,trans);
  body=mix(body,vec3(.004,.062,.157),smoothstep(8.,44.,h)*.76);
  float runoff=(.5-soil.b)*.09+.055*(soil.g-.45);
  return body*(.447+.634*lit*lit+runoff);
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
  float strength=track.w*smoothstep(.0,.076,age)*(1.-smoothstep(.177,1.141,age));
  vec2 ortho=track.xy/max(.086,gap);
  float curtain=texture2D(farmland,p*.214+tm*vec2(.034,-.021)).g-.395;
  float distanceToLine=gap-.178-age*(4.23+1.14*track.w)+curtain*.446;
  float crest=distanceToLine/(.84+1.61*age);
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
  s*=.53+.56*smoothstep(.0,1.65,depth);
  s+=ortho*strength*(waves*.206*sin(crest*12.4)+.051*exp(-abs(crest)*.617)*cos(crest*11.71));
  s+=transverse*push*.182;
  s+=off/(length(off)+.1)*exp(-length(off)*.62)*sin(length(off)*6.5-tm*3.6)*.081*(1.-smoothstep(.91,4.8,rider.y));
  vec3 n=normalize(vec3(s.x,1.,s.y));
  float cosine=clamp(dot(n,v),.0,1.);
  float fresnel=.024+.875*pow(1.-cosine,4.81);
  vec3 water=bed(p,s,depth,v,lit);
  water*=.994+dot(s,vec2(.76,1.04));
  vec3 sky=reflected(v,n,d,depth,lit);
  vec3 color=mix(water,sky,fresnel);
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
  color*=shadow();
  // The reflected image already contains aerial perspective.
  gl_FragColor=vec4(mix(air(color,-v,d),color,.81*fresnel*reflectionAmount),1.);
}
`;var eh=new WeakMap;function fo(i){if(eh.has(i))return eh.get(i);let e=2304,t=new Uint8Array(e*e),n=new Yt(t,e,e,_n);n.wrapS=n.wrapT=Ti,n.minFilter=n.magFilter=ot,n.needsUpdate=!0;let s=new Set,r=!1;function o(c,u,f){let l=c+":"+u;if(!s.has(l)){s.add(l);for(let d=0;d<f.length;d+=8){let m=f[d+3]*.25,M=f[d]*.25+e*.5,g=f[d+2]*.25+e*.5,x=1/m,y=135+120*f[d+5],w=Math.ceil(m*.92),v=Math.max(0,Math.floor(M)-w),_=Math.min(e-1,Math.ceil(M)+w),b=Math.max(0,Math.floor(g)-w),p=Math.min(e-1,Math.ceil(g)+w);for(let S=b;S<=p;S++){let T=(S-g)*x,A=e*S;for(let E=v;E<=_;E++){let P=(E-M)*x,D=P+T-.54,I=P-T,L=1-D*D*.91-I*I*2.67;if(L<=0)continue;let O=y*L*(2-L);t[A+E]<O&&(t[A+E]=O)}}}f.length&&(r=!0)}}function a(){r&&(n.needsUpdate=!0,r=!1)}let h={texture:n,paint:o,upload:a,rider:new k(0,-100,0)};return eh.set(i,h),h}var yl=`
uniform sampler2D relief,treeCover,biome,basin,weather,cliff,stone,farmland,meadow,grass,pebble;
uniform vec3 rider;
uniform float tm,power;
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
${fi}
${di}
vec3 air(vec3 c,vec3 rd,float d){
  vec4 fog=airPath(rd,d,wp.y);
  return mix(c,fog.rgb,fog.a);
}
float shadow(){
  vec3 q=wp-rider;
  vec2 u=(q.xz+q.y*.79)*vec2(1.5,1.);
  return 1.-.55*exp(-dot(u,u)/(1.+abs(q.y)*.24)-abs(q.y)*.23);
}
`,Xx=yl+`
uniform float baseScale;
void main(){
  float zoom=position.y<.4?baseScale:1.;
  float grid=position.y*zoom;
  vec2 c=cameraPosition.xz,cell=position.xz*zoom;
  vec2 v=floor((c+cell)/grid+.5)*grid;
  float k=max(abs(cell.x),abs(cell.y))/grid;
  vec2 p=mix(v,floor((c+cell)/(2.*grid)+.5)*(2.*grid),smoothstep(93.,119.,k));
  wp=vec3(p.x,waterline(p,high(p)),p.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,qf=yl+ai+Af+`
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
    n=normalize(mix(n,facetN,.71));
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
  float hue=mask.b;
  vec3 flowers=mix(vec3(.74,.47,.83),vec3(.989,.459,.598),smoothstep(.19,.397,hue));
  flowers=mix(flowers,vec3(1.,.886,.807),smoothstep(.473,.678,hue));
  flowers=mix(flowers,vec3(.963,.747,.233),smoothstep(.673,.865,hue));
  float groups=texture2D(farmland,p*.0131+rough.rg*.22).g;
  float petalGroup=smoothstep(.168,.59, .36+1.02*(groups-.372)+l*.85+.48*striation+(.414-wet)*.38);
  float blooms=mix(.18,.661,smoothstep(29.,117.,dist))*(1.-.217*smoothstep(397.,2449.,dist));
  c=mix(c,flowers*(.951+.47*l),mask.g*blooms*(.23+.77*petalGroup));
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
  face*=1.-.57*growth*(1.-smoothstep(.12,.44,edge));
  float bedding=clamp(.45+(rc.r-.31)*1.34+(grain-.23)*.348+(convex-.45)*.31+band*.012,0.,1.);
  vec3 rock=mix(vec3(.213,.239,.278),vec3(.65,.618,.553),bedding);
  rock*=.951+.036*band+.121*fracture.r;
  rock*=mix(1.,fractureShade,(1.-smoothstep(221.,893.,dist))*face);
  rock*=mix(vec3(.633,.692,.739),vec3(1.),smoothstep(2.,86.,h+18.*(fracture.r-.41)));
  rock=mix(rock,vec3(.212,.313,.172)*(.74+rc.g),.49*growth*(1.-smoothstep(372.,799.,h)));
  #ifdef OUTCROP
    float ledge=smoothstep(.76,.97,n.y)*smoothstep(.29,.56,rc.g+wet*.13)*smoothstep(7.,39.,h);
    rock=mix(rock,c*.722,ledge*.813);
    face=1.;
  #endif
  float talus=smoothstep(.12,.65,channel)*(1.-smoothstep(.02,.51,convex))*smoothstep(95.,340.,h);
  float exposed=smoothstep(.68,1.14,bars*.62+.54*dry-.31*wet+.34*convex+.13*band+.64*(scree.b-.25));
  float crag=exposed*smoothstep(.004,.046,1.-n.y)*smoothstep(5.,46.,h)*(1.-trees*.815)*(1.-mask.g);
  c=mix(c,rock,max(face,max(.45*crag,.71*talus)));
  float beach=(1.-smoothstep(.06,1.4+silt*2.98,h+(m-.45)*1.67+l*3.75))*(1.-.87*face);
  vec3 gravel=mix(vec3(.411,.384,.312),vec3(.874,.786,.612),clamp(.204+.78*silt+.58*l,0.,1.));
  float tidemark=h-.324*(rough.r-.317)+.229*(fine-.5)+.045*sin(p.x*4.+p.y*1.12);
  float washed=1.-smoothstep(.027,.313,tidemark);
  float dampness=washed*mix(1.,.26,smoothstep(26.,474.,dist));
  float fleck=texture2D(cliff,p*.61).r;
  gravel*=.888+.126*smoothstep(.014,1.,tidemark);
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
  float cover=texture2D(treeCover,uv).r*(1.-smoothstep(930.,1450.,dist));
  float local=contactShadow(wp,.00015);
  float farTrees=cover*(.324+.676*smoothstep(88.,175.,dist));
  vec3 col=c*c*light*shadow()*mix(vec3(1.),vec3(.22,.31,.47),farTrees);
  col*=mix(vec3(.234,.29,.45),vec3(1.),local);
  col*=mix(vec3(.427,.515,.663),vec3(1.),grassLight(wp));
  col+=vec3(.014,.016,.006)*diff*(1.-face)*sh;
  float spec=pow(max(.0,dot(normalize(sun-normalize(ray)),n)),43.);
  col+=vec3(.143,.166,.179)*washed*spec*sh*local*beach;
  gl_FragColor=vec4(air(col,normalize(ray),dist),1.);
}
`,qx=yl+Wf;function Yx(){let i=[],e=[],n=[];for(let r of[.25,128,64,32,16,8,4,2,1,.5]){let o=i.length/3;for(let a=-128;a<=128;a++)for(let h=-128;h<=128;h++){let c=i.length/3;if(i.push(h*r,r,a*r),a===128||h===128||r!==.25&&h>=-128/2&&h<128/2&&a>=-128/2&&a<128/2)continue;let u=c+256+1;e.push(c,u,c+1,c+1,u,u+1)}r<=8&&r>.25&&n.unshift(e.length)}let s=new gt;return s.userData.indices=n,s.setAttribute("position",new $e(i,3)),s.setIndex(e),s}function Yf(i,e){let t=(c,u=!1)=>{let f=new Lt(e.assets[c+".webp"]);return f.flipY=!1,f.wrapS=f.wrapT=u?Ti:dn,f.anisotropy=4,f.needsUpdate=!0,f},n=new Yt(e.heights,2304,2304,_n,Sn);n.magFilter=n.minFilter=ot,n.wrapS=n.wrapT=Ti,n.needsUpdate=!0,i.userData.relief=n;let s={baseScale:1,relief:n,treeCover:fo(e).texture,weather:t("sun",!0),biome:t("biomes",!0),basin:t("basin",!0),cliff:t("rock_face_04diff"),stone:t("rock_face_04nor_gl"),farmland:t("aerial_grass_rockdiff"),pebble:t("aerial_grass_rocknor_gl"),meadow:t("leafy_grassdiff"),grass:t("leafy_grassnor_gl"),rider:fo(e).rider,tm:0,power:0},r=Object.fromEntries(Object.entries(s).map(([c,u])=>[c,{value:u}]));Object.assign(r,ar(i).uniforms,Tf(i),i.userData.weather);let o=new Ke(Yx(),new Qe({uniforms:r,vertexShader:Xx,fragmentShader:qf}));o.frustumCulled=!1,i.userData.clipmap=(c,u)=>{let f=Math.abs(c.position.y),l=Math.max(u===0?2:0,f>143?4:f>72?3:f>36?2:f>16?1:0);r.baseScale.value=1<<l,o.geometry.setDrawRange(0,o.geometry.userData.indices[l])};let a=new Ke(new At(35e3,35e3,20,20).rotateX(-Math.PI/2),new Qe({uniforms:r,vertexShader:yl+`
 void main(){
   wp=position+vec3(cameraPosition.x,0.,cameraPosition.z);
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,fragmentShader:qx}));a.frustumCulled=!1,i.add(o,a);let h=Hf(i,a,r);return Bf(i,r),Gf(i,e,r,qf),(c,u,f,l)=>{h(c,u,l,f),r.tm.value=c,r.rider.value.copy(u),r.power.value=f}}function Zf(i,e,t){let n=Array.from({length:7},()=>new et(0,-100,0,0)),s=new k(0,-100,0),r=new k,o=new k,a=new k,h=0,c=0,u=Vt(34792),f=148,l=new gt,d=[-.48,0,0,-.25,.09,-.27,.17,.08,-.3,.49,0,-.15,.395,-.05,0,.47,0,.16,.19,.13,.33,-.26,.12,.29,-.06,-.09,0];l.setAttribute("position",new $e(d,3)),l.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]),l.computeVertexNormals();let m=new Ks({side:ht,vertexColors:!0});l.setAttribute("color",new $e(Array.from({length:9},(p,S)=>S===8?[.88,.48,.55]:S<3?[.72,.6,.82]:[1,1,1]).flat(),3));let M=new Jn(l,m,f);M.name="Windborne blossom",M.frustumCulled=!1,M.instanceMatrix.setUsage(bn),M.count=0,i.add(M);let g=new Ct,x=[16774125,16748717,16737928,16760137,13872383,16774892].map(p=>new De(p)),y=Array.from({length:f},()=>({p:new k,v:new k,t:0,duration:0,color:new De,r:0,radius:0})),w=0;function v(p,S,T,A){let E=u()*Math.PI*2,P=u()*1.42+.31,D=y[w++%f];D.p.set(p.x+Math.sin(E)*P,p.y,p.z+Math.cos(E)*P),D.p.y=e.height(D.p.x,D.p.z)+.68+u()*.5,D.v.copy(r).multiplyScalar(.11+.34*u()),D.v.x+=Math.sin(E)*(2+T*1.9),D.v.z+=Math.cos(E)*(2+T*1.9),D.v.y=2.34+u()*3.89+T*1.23,D.r=u()*Math.PI*2,D.radius=.051+u()*.054,D.t=0,D.duration=.94+u()*.52;let I=u()<.48?Math.floor(u()*6):S<.28?4:S<.59?2:S<.75?0:3;D.color.copy(x[I]).multiplyScalar((.71+.85*u())*A)}function _(p,S,T,A){a.subVectors(t,s);let E=a.length();if(S=Math.min(.1,Math.max(0,S)),E>42||!isFinite(E)){for(let L of n)L.set(t.x,t.y,t.z,0);for(let L of y)L.duration=0;a.set(0,0,0),r.set(0,0,0)}r.lerp(o.copy(a).divideScalar(Math.max(.005,S)),1-Math.exp(-18*S));let P=Math.min(1,r.length()*.029);if(h+=S,h>.076){h=0;for(let L=n.length-1;L>0;L--)n[L].copy(n[L-1])}if(n[0].set(t.x,t.y,t.z,P),P>.08&&E<42){let L=e.height(t.x,t.z),O=Math.max(0,Math.min(1,(5.6+P*1.6-t.y+L)*.24)),z=e.flower(t.x,t.z);if(O>0&&z>.05){let X=e.flowerHue(t.x,t.z),F=e.shade(t.x,t.z);c+=Math.min(21,E*O*z*(1.2+T*.56));let H=c|0;c-=H;for(let Z=0;Z<H;Z++)o.lerpVectors(s,t,(Z+u())/H),v(o,X,P,F)}}s.copy(t);let D=0,I=Math.exp(-2*S);for(let L of y){if(L.t>=L.duration)continue;L.t+=S;let O=L.t/L.duration,z=L.radius*Math.min(1,Math.max(0,5*(1-O)));L.v.x=L.v.x*I+S*(.49+Math.sin(L.r+5*p)),L.v.z=L.v.z*I+S*Math.cos(L.r+p*7),L.v.y=L.v.y*Math.exp(-1.5*S)-S*4.3,L.p.addScaledVector(L.v,S),g.position.copy(L.p),g.rotation.set(L.r+L.t*8,L.r*.81+L.t*4,Math.sin(6*p+L.r)*1.7);let X=xs.smoothstep(L.p.distanceTo(A.position),.77,2.3);X<.001||(g.scale.setScalar(z*X),g.updateMatrix(),M.setMatrixAt(D,g.matrix),M.setColorAt(D++,L.color))}M.visible=D>0,M.count=D,D&&(M.instanceMatrix.needsUpdate=!0,M.instanceColor.needsUpdate=!0)}function b(){i.remove(M),M.dispose(),l.dispose(),m.dispose()}return{update:_,path:n,dispose:b}}var Zx=["oak","fir","peach","pine","poplar"],ts=3,bs=Zx.length*ts,ns=4,cr=3,nh=1.4,{sin:mi,cos:Ui,PI:po,sqrt:F2,pow:Jf,max:Jx,min:th}=Math,En=(...i)=>new k(...i),$x=En(0,1,0),An=(i,e,t,n)=>i.clone().add(En(Ui(e)*t,n,mi(e)*t));function Kx(i){let e=Math.floor(i/ts),t=i%ts,n=Vt(8353+i*149),s=e===1,r=e===2,o=e===3,a=e===4,h=[],c=[],u=(n()-.5)*(s?.052:o?.37:a?.131:.21),f=n()*2*po,l=(v,_,b,p,S)=>h.push({a:v,b:_,s:b,e:p,order:S}),d=(v,_,b,p,S,T)=>c.push({o:v,w:_,h:b,az:p,tilt:S,density:T,f:n()}),m=s?.014:o?.024:a?.016:r?.028:.026;for(let v=0;v<7;v++){let _=v*.898+n()*.4,b=An(En(),_,m*(1.74+n()),.011);l(En(0,.072,0),b,m*.64,m*.31,1),l(b,An(b,_+.13,m*(2.32+n()),-.025),m*.31,.001,2)}if(s){let v=En(0,-.16,0),_=10+t,b=.152+.047*t;for(let p=0;p<=_;p++){let S=p/_,T=b+S*(.961-b)+.009*mi(p*3.72),A=f+p*2.14,E=An(En(),f,T*T*u,T),P=m*(1-.94*S);l(v,E,P*(p?1.1:1.6),P,0),v=E;let D=5+p%3;for(let I=0;I<D;I++){let L=A+(I+.32*n())*po*2/D,O=(.015+(.197+.034*t)*Jf(1-S,.747))*(.61+.514*n())*(.93+.199*Ui(2.27*p+t)),z=(.172+.353*n())*O,X=An(E,L,O*.54,-z*.78),F=An(X,L+.13*n(),O*.594,-z*.09+.022);if(l(E,X,P*.41,.0018,1),l(X,F,.002,4e-4,2),d(X,.067+O*.838,.044+O*.173,L,-.33,.84),d(F,.042+O*.566,.028+O*.147,L,.267,1.11),p<_*.81)for(let H of[-1,1]){let Z=L+H*(.63+.32*n()),se=An(X,Z,O*.326,-z*.44);d(se,O*.67,.029+O*.29,Z,-.57,1.01)}}}return d(En(v.x,.977,v.z),.125,.067,0,1.42,1.16),{wood:h,crown:c}}let M=a?16:o?10:12,g=a?.154:o?.247+t*.064:r?.148:.147+t*.064,x=En(0,-.16,0),y=An(En(),f,-u*.128,g*.57);l(x,y,1.64*m,m,0),x=y;let w=2*po*n();for(let v=0;v<=M;v++){let _=v/M,b=g+((o||a?.938:.873)-g)*_,p=w+.89*_,S=mi(2.5*_+1.3)*(o?.089:.024)+_*u,T=An(En(),p,S,b);T.x+=(n()-.5)*(o?.085:a?.012:.029),T.z+=(n()-.5)*(o?.071:.028);let A=m*(1-.91*_);l(x,T,A*(v===0?1.08:1.16),A,0),x=T;let E=a?3:o?1+(n()>.48):v%3===0?2:1;for(let P=0;P<E;P++){let D=2.39996*v+P*2.93+n()*.61,I=.99-b,L=o?.329:r?.362:a?.104:.332,O=Jf(mi((.19+.805*_)*po),.59);L*=jx(t)*(.646+.517*n())*(.198+.802*O),!a&&!o&&(L*=1.096+.192*Ui(6.2*_+.6*t)),o&&(L*=.964+.18*mi(3*D));let z=(.143+.311*n())*I+.028;a&&(z=th(.247,I*.8)),o&&(z=-.033+n()*.113),r&&(z*=.75);let X=An(T,D,L*.334,z*.49),F=An(X,D+(n()-.5)*.73,L*.347,z*.23+(n()-.51)*.066),H=An(F,D+(n()-.5)*.49,L*.31,z*.27),Z=th(A*.79,m*.59);l(T,X,Z,Z*.74,1),l(X,F,Z*.74,Z*.418,1),l(F,H,Z*.418,Z*.153,2);let se=a?3:o?6:5+v%3;for(let le=0;le<se;le++){let N=le%2?1:-1,V=D+N*(.53+.926*n()),ie=le===0?H:le<3?F:X,ue=L*(.127+.28*n()),ne=An(ie,V,ue,o?-.006+.056*n():Jx(.014,(.981-ie.y)*(.071+.245*n())));a&&(ne.y=th(ne.y,1.01)),l(ie,ne,Z*.38,Z*.097,2);let ve=(.092+n()*.094)*(o?1.07:a?.811:r?1.16:1.23)*(.77+O*.23),Ge=o?.757:a?1.28:r?.93:1.01;d(ne,ve,ve*Ge,V,a?.98:o?.102:r?-.068:.37,.98);for(let be=0;be<2;be++){let Ce=be?1:-1,Pe=V+Ce*(.81+.56*n()),Re=An(ne,Pe,ve*(.203+.31*n()),ve*(o?.123:r?-.268:-.054+.338*n()));l(ne,Re,Z*.131,19e-5,3),d(Re,ve*.74,ve*Ge*.71,Pe,o?.08:r?-.51:.22,1.07)}}(r||!a&&!o)&&d(An(X,D+.67,.078,.071),.197,.181,D,.428,.75)}}return{wood:h,crown:c}}function jx(i){return[.96,1.097,.871][i]}function Qx(i){let t=new Float32Array(4913),n=(r,o,a)=>r+17*(o+a*17),s=(r,o,a)=>n(Math.round(8+r*10),Math.round(1+o*11),Math.round(8+a*10));for(let{o:r,w:o,h:a}of i)t[s(r.x,r.y,r.z)]+=o*a*2.7;for(let r=15;r>=0;r--)for(let o=1;o<16;o++)for(let a=1;a<16;a++){let h=n(a,r+1,o);t[h-17]+=.32*t[h]+.141*(t[h-289]+t[h+289]+t[h+1]+t[h-1])}return r=>.54+.46*Math.exp(-1.37*(t[s(r.x,r.y,r.z)+17]||0))}function $f(i,e=!1){let{wood:t,crown:n}=Kx(i),s=Vt(88191+i*501),r=Qx(n),o=Math.floor(i/ts),a=o===3,h=o===1,c=[],u=[],f=[],l=[],d=[];function m(x,y,w,v,_,b,p,S){c.push(x.x,x.y,x.z),u.push(y.x,y.y,y.z),f.push(_,b,p,S),l.push(w,v)}for(let{a:x,b:y,s:w,e:v,order:_}of t){if(e&&(_>1||w<.0019))continue;let b=y.clone().sub(x).normalize(),p=b.clone().cross(En(.43,.1,.83)).normalize(),S=p.clone().cross(b).normalize(),T=e?_?3:5:_===0?10:_===1?6:4,A=r(x);for(let E=0;E<=T;E++){let P=c.length/3,D=E/T,I=D*2*po,L=p.clone().multiplyScalar(Ui(I)).addScaledVector(S,mi(I)),O=.98+.07*mi(I*3)+.036*Ui(I*5+x.y*2);m(x.clone().addScaledVector(L,O*w),L,D,x.y,-1,A,0,0),m(y.clone().addScaledVector(L,O*v),L,D,y.y,-1,A,0,0),E<T&&d.push(P,P+1,P+2,P+2,P+1,P+3)}}let M=0;for(let{o:x,w:y,h:w,az:v,tilt:_,density:b,f:p}of n){let S=M++%3;if(e&&S===2)continue;let T=r(x),E=(h?2:a?4:o===2?6:0)+(p<.5?0:1),P=En(x.x*1.49,(x.y-(a?.62:.71))*1.13+.095,x.z*1.49).normalize(),D=e?2:S===0?4:3,I=.84+.31*p,L=s()*6.283;for(let O=0;O<D;O++){let z=v+(O===0?0:O===1?1.5:O===2?3.32:4.78)+(s()-.5)*.46,X=O===1?(h?.862:a?.54:1.35)+.23*s():O===2?-.44:_+(s()-.5)*.25,F=(e?1.29:1.016)*(.934+.201*s()),H=En(Ui(z)*Ui(X),mi(X),mi(z)*Ui(X)),Z=En(-mi(z),0,Ui(z)).applyAxisAngle(H,.78*(s()-.5)),se=H.clone().cross(Z).normalize();se.y<0&&se.negate();let le=c.length/3;for(let[N,V]of[[0,0],[1,0],[1,1],[0,1]]){let ie=(V-.49)*F,ue=(N-.5)*F,ne=x.clone().addScaledVector(H,ie*(h?y:w)).addScaledVector(Z,ue*(h?w*1.32:y)),ve=P.clone().multiplyScalar(.69).addScaledVector(se,.49).addScaledVector(Z,.79*ue).addScaledVector(H,.89*ie).addScaledVector($x,.12).normalize();m(ne,ve,N,V,E,T*I*b,p,L)}d.push(le,le+1,le+2,le+2,le+3,le)}}let g=new gt;for(let[x,y,w]of[["position",c,3],["normal",u,3],["uv",l,2],["detail",f,4]])g.setAttribute(x,new $e(y,w));return g.setIndex(d),g}var ev=`
${fi}
${di}
attribute vec4 root,variant;
uniform float uTime,uFar,uNear,uSolid,uCaster;
uniform vec4 uShadowRegion;
varying vec2 st;
varying vec4 tree,part,atmos;
varying vec3 pos,N;
#ifdef CARD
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
  float bush=step(${bs}.,variant.z);
  float id=mod(variant.z,${bs}.);
  float d=length(delta),species=floor(id/${ts}.);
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
    vec3 dir=normalize(cameraPosition-center);
    side=normalize(vec3(dir.z+.00001,0.,-dir.x));
    upper=cross(dir,side);
    pos=center+(side*position.x*mix(1.,1.32,bush)+upper*position.y*mix(1.,.638+.63*abs(dir.y),bush))*h*${nh.toFixed(3)};
    float heading=mod((atan(dir.x,dir.z)+phase)*(${ns}./6.2831853),${ns}.);
    float pitch=asin(clamp(dir.y,0.,1.))*(${cr-1}./1.57079633);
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
`,tv=`
${ai}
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
    float theta=pitch*(1.57079633/${cr-1}.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/${ns}.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/${nh.toFixed(3)})*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,${ns}.)+pitch*${ns}.;
    vec2 at=vec2(atlas.z,${ns*cr-1}.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(${bs}.,${ns*cr}.));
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
    float slope=min(${cr-1}.,atlas.y);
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
`,cn=384,ih=i=>((i+12)%48+48)%48,Kf=i=>11.5-Math.abs(ih(i)-23.5);function nv(i,e,t,n){let s=Kf(e),r=Kf(t),o=Vt(Math.imul(s,2654435769)^Math.imul(r,1884655161)),a=Vt(Math.imul(s,50467)^Math.imul(r,870561)),h=[],c=1e9,u=-1e9;for(let l=0;l<3136;l++){let d=(s+(l%56+o())/56)*cn,m=(r+((l/56|0)+o())/56)*cn,M=i.height(d,m);if(M<.37||M>955)continue;let g=i.forest(d,m),x=i.flower(d,m),y=x>.38&&Math.sin(d*.022+m*.008)*.53+Math.sin(m*.031)*.47>.39,w=.5+.29*Math.cos(.028*d+1.4*Math.sin(.039*m))+.21*Math.sin(.061*m+.017*d),v=1-Se(3,17,M),_=Se(.04,.97,w),b=.5+.29*Math.sin(.23*d+.09*m)+.21*Math.cos(.186*m-.157*d),p=g*(.65+.36*_+.13*b),S=v*(.15+.33*w)*Se(.29,.77,b)*Se(.54,2.18,M);if(o()>Math.max(p,y?.073:0,S))continue;let T=i.slope(d,m);if(T>1.26+.29*o()||o()<Se(.48,1.42,T)*.68)continue;let A=Se(.16,.68,T),E=Se(69,344,M),P=Se(272,665,M),D=.5+.28*Math.sin(.018*d+.004*m)+.22*Math.sin(.019*m+.013*d),I=0;y||x>.28&&o()<.49?I=2:o()<v*(.31+.56*D)?I=4:o()<.045+E*(.19+.52*D)+.31*P?I=1:o()<.054+A*(.49+.43*_)+.32*E?I=3:o()<.115*D&&(I=4);let L=I*ts+Math.floor(o()*ts),O=o()<.178?.42+.27*o():.755+.586*o(),z=[13.9,17.8,9.6,12.3,14.6][I]*O*(.823+.334*b)*(.85+.253*g)*(1-.395*A)*(1-.32*v)*(1-.263*P),X=i.height(d+3,m)-i.height(d-3,m),F=i.height(d,m+3)-i.height(d,m-3),H=tt((.86+.087*(X+F))/Math.sqrt(1+T*T),.235,1),Z=i.shade(d,m)*(.48+.52*H),se=tt(.343*o()+.272*_+.194*D+.186*b+.017+(I===2?.32*(o()-.37):0));if(vl(d,m,1.18))continue;h.push(d,M-.116-T*.48,m,z,o(),Z,L,se),c=Math.min(c,M-z*.21),u=Math.max(u,M+z*1.23);let le=Math.floor((.96+1.33*A+.76*_+.34*v)*a()*1.42);for(let N=0;N<le;N++){let V=a()*Math.PI*2,ie=z*(.17+a()*.29),ue=d+Math.sin(V)*ie,ne=m+Math.cos(V)*ie,ve=i.height(ue,ne);if(ve<.15||i.slope(ue,ne)>1.29)continue;let Ge=Math.min(6.6,z*(.144+.287*a()));h.push(ue,ve-.21*Ge-.12,ne,Ge,a(),Z*(.56+.37*a()),bs+Math.floor(a()*3),.18+.42*a())}}let f=new Float32Array(h);if(n.paint(s,r,f),s!==e||r!==t){let l=ih(e)<24?1:-1,d=ih(t)<24?1:-1;for(let m=0;m<f.length;m+=8)f[m]=(e+.5)*cn+l*(f[m]-(s+.5)*cn),f[m+2]=(t+.5)*cn+d*(f[m+2]-(r+.5)*cn)}return{data:f,lo:c,hi:u}}function jf(i,e,t,n,s){let r=new Dn;for(let[h,c]of Object.entries(t.attributes))r.setAttribute(h,c);r.setIndex(t.index);let o=new $n(s||new Float32Array(n*8),8);s||o.setUsage(bn),r.setAttribute("root",new pn(o,4,0)),r.setAttribute("variant",new pn(o,4,4)),r.instanceCount=s?n:0;let a=or(new Ke(r,e));return a.frustumCulled=!1,a.name=s?"\u6797\u51A0":"\u4E54\u6728",i.add(a),{mesh:a,n:0,push(h,c){if(this.n>=n)return;let u=this.n++*8;for(let f=0;f<8;f++)o.array[u+f]=h[c+f]},publish(){r.instanceCount=this.n,a.visible=this.n>0,this.n&&(o.clearUpdateRanges(),o.addUpdateRange(0,this.n*8),o.needsUpdate=!0)},dispose(){i.remove(a),r.dispose()}}}function Qf(i,e,t){let n=w=>{let v=new Lt(e.assets[w+".webp"]);return v.premultiplyAlpha=!0,v.needsUpdate=!0,v.anisotropy=2,v},s=n("canopy"),r=n("sprigs"),o={...ar(i).uniforms,...i.userData.weather,uTime:{value:0},uFar:{value:0},uNear:{value:0},uSolid:{value:0},rider:{value:t.rider}};function a(w,v){return new Qe({defines:{[w]:1},uniforms:{...o,uAtlas:{value:v}},side:ht,vertexShader:ev,fragmentShader:tv})}let h=[a("DETAIL",r),a("COARSE",r),a("CARD",s)],c=[new Map,new Map],u=new Map,f=[],l=new k(1e8,1e8,1e8),d=new Ne(1e8,1e8),m=-1,M=new At(1,1);function g(w,v){let _=o.uFar.value;f.length=0,d.set(w,v);let b=Math.ceil(_/cn)+1,p=Math.floor(w/cn),S=Math.floor(v/cn);for(let T=p-b;T<=p+b;T++)for(let A=S-b;A<=S+b;A++){let E=(T+.5)*cn,P=(A+.5)*cn,D=Math.hypot(E-w,P-v),I=T+":"+A;D<_+cn*.98&&!u.has(I)&&f.push({i:T,j:A,d:D,key:I,cx:E,cz:P})}f.sort((T,A)=>A.d-T.d);for(let[T,A]of u)Math.hypot(A.cx-w,A.cz-v)>_+cn*1.42&&(A.draw?.dispose(),u.delete(T))}function x(){let w=performance.now();for(;f.length;){let{i:v,j:_,d:b,key:p,cx:S,cz:T}=f.at(-1);if(b>652&&performance.now()-w>(m===0?1.7:2.6))break;f.pop();let{data:A,lo:E,hi:P}=nv(e,v,_,t),D={data:A,cx:S,cz:T};if(A.length){D.draw=jf(i,h[2],M,A.length/8,A);let I=D.draw.mesh;I.geometry.boundingSphere=new Pn(new k(S,(E+P)/2,T),Math.hypot(cn*.708+27,(P-E)*.5)),I.frustumCulled=!0}u.set(p,D)}t.upload()}function y(w){let{x:v,y:_,z:b}=w.position;for(let S of c)for(let T of S.values())T.n=0;let p=o.uNear.value*1.29+8;for(let{data:S,cx:T,cz:A}of u.values())if(!(Math.abs(T-v)>cn*.5+p||Math.abs(A-b)>cn*.5+p))for(let E=0;E<S.length;E+=8){let P=(S[E]-v)**2+(S[E+1]-_)**2+(S[E+2]-b)**2;if(P>p*p)continue;let D=S[E+3],I=S[E+6],L=I>=bs,O=L?0:o.uSolid.value*tt(.68+D*.024,.86,1.22),z=L?o.uSolid.value*.95:o.uNear.value*tt(.58+D*.031,.84,1.29);for(let X=0;X<2;X++){if(X===0?L||P>(O+8)**2:P>(z+8)**2||!L&&P<(O*.73-8)**2)continue;let F=c[X].get(I);F||(F=jf(i,h[X],$f(I%bs,X===1),X===0?412:1900),c[X].set(I,F)),F.push(S,E)}}for(let S of c)for(let T of S.values())T.publish();l.copy(w.position)}return{update(w,v,_){let{x:b,z:p}=v.position;o.uTime.value=w,o.uFar.value=[2090,3420,4410][_],o.uNear.value=[63,117,165][_],o.uSolid.value=[19,39,59][_];let S=m!==_;m=_,(Math.hypot(b-d.x,p-d.y)>104||S)&&g(b,p),x(),(S||l.distanceToSquared(v.position)>36)&&y(v)},dispose(){for(let w of u.values())w.draw?.dispose();for(let w of c)for(let v of w.values())v.dispose();M.dispose(),s.dispose(),r.dispose();for(let w of h)w.dispose();u.clear(),f.length=0}}}var hr=Math.PI*2,{sin:Ut,cos:Jt}=Math;function iv(i){let e=[],t=[],n=[],s=Vt(5337+i*776),r=(u,f,l,d,m)=>(e.push(u,f,l),t.push(d,m),e.length/3-1);function o(u,f){for(let l=0;l<=u;l++){let d=f(l/u);l>0&&n.push(d-3,d-2,d-1,d-1,d-2,d)}}function a(u,f,l,d,m,M,g,x,y,w=3){return o(w,v=>{let _=Ut(m),b=Jt(m),p=g*(v*.42+.58*v*v),S=M*(.52+.49*Ut(v*3.71))*(1-.98*v**4),T=f+v*d+x*Ut(v*Math.PI),A=y*(.38+.74*v);return r(u+b*p+_*S,T,l+_*p-b*S,0,A*1.16),r(u+b*p-_*S,T,l+_*p+b*S,0,A)})}function h(u,f,l,d,m=1){for(let M=0;M<2;M++)o(3,g=>{let x=M?d:0,y=M?0:d,w=m*(.59+g*.34),v=-.049+(f+.049)*g;return r(u*g*g-x,v,l*g*g-y,0,w),r(u*g*g+x,v,l*g*g+y,0,w)})}if(i===0||i===4){let u=i===4;for(let f=0;f<(u?21:17);f++){let l=s()*hr,d=.08+s()*.14,m=s(),M=u?.47+.78*m:.115+.257*m;a(d*Jt(l),-.041,d*Ut(l),M,l+.97*s(),u?.015:.0084,.083+M*s()*.71,.03+.07*s(),.72+s()*.54,u?5:3)}if(u)for(let f=0;f<4;f++){let l=2.39*f,d=.32*Jt(l),m=.32*Ut(l),M=.72+s()*.64;h(d,M,m,.006);let g=.17+.15*s();for(let x=0;x<6;x++){let y=hr*x/6,w=hr*(x+1)/6;o(4,v=>{let _=.021*(.14+Ut(v*Math.PI)**.49),b=d+v*.041,p=M+g*v,S=m+v*.023;return r(b+Jt(y)*_,p,S+Ut(y)*_,3,.81+.24*Jt(y)),r(b+Jt(w)*_,p,S+Ut(w)*_,3,.81+.24*Jt(w))})}}}else{let u=i===3,f=u?.815:.537,l=.075+(s()-.5)*.2,d=.101-s()*.237;h(l,f,d,.0038,.89);for(let m=0;m<6;m++){let M=.15+m*.097,g=m*2.39;a(M*M*l,f*M,M*M*d,.044+.091*s(),g,.012+.015*s(),.069+s()*.104,.044,.87+.19*s())}if(u)for(let m=0;m<46;m++){let M=m/45,g=m*2.4+.39*s(),x=.58+.41*(1-M),y=(.019+.013*s())*x,w=f-.294+M*.298,v=l*(w/f)**2,_=d*(w/f)**2,b=r(v,w,_,1,.48);for(let p=0;p<6;p++){let S=hr*p/5,T=y*(1.12+.48*Jt(S)),A=r(v+Jt(g)*T+Ut(g)*y*Jt(S)*.88,w+.7*y+y*Ut(S)*.88,_+Ut(g)*T-Jt(g)*y*Jt(S)*.88,1,.76+.4*M+.12*Ut(S));p&&n.push(b,A-1,A)}}else{let m=i===1,M=m?.059:.046,g=m?8:12,x=(w,v,_,b,p)=>r(l+w,f+v+.31*w+.29*_,d+_,b,p),y=x(0,.014,0,2,1.16);for(let w=0;w<g;w++){let v=hr*w/g,_=M*(.83+.28*s()),b=(m?.22:.11)+.4*s(),p=.88+.22*s(),S=(F,H,Z)=>{let se=_*F,le=_*H*(m?.53:.346);return x(Jt(v)*se-Ut(v)*le,_*b*F**1.76+.008*H*H,Ut(v)*se+Jt(v)*le,1,p*Z)},T=S(0,0,.43),A=S(.52,-.71,.9),E=S(.62,0,.97),P=S(.54,.66,.92),D=S(.924,-.48,1.09),I=S(1.01,0,1.12),L=S(.91,.47,1.09);n.push(T,A,E,E,P,T,E,A,D,E,D,I,E,I,L,E,L,P);let O=x(.014*Jt(v),.006,.014*Ut(v),2,.81),z=v+hr/g,X=x(.014*Jt(z),.006,.014*Ut(z),2,.83);n.push(y,O,X)}}}let c=new Dn;return c.setAttribute("position",new $e(e,3)),c.setAttribute("petal",new $e(t,2)),c.setIndex(n),c.computeVertexNormals(),c}var sv=`
${ai}
${di}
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
`,rv=`varying vec3 pigment;
void main(){gl_FragColor=vec4(pigment,1.);}`,is=6;function ov(i,e,t){let n=Vt(Math.imul(e,2269958457)^Math.imul(t,2851823201)),s=Array.from({length:5},()=>[]);for(let r=0;r<416;r++){let o=is*(e+n()),a=is*(t+n()),h=i.height(o,a);if(h<-.38||h>714)continue;let c=.46+.21*Ut(o*.67+a*.41)+.12*Ut(a*.94+o*.13),u=.51+.253*Ut(o*1.21+a*.51)+.224*Jt(a*1.67-o*.36),f=i.slope(o,a);if(f>.85||n()<i.forest(o,a)*.58)continue;let l=i.forest(o,a),d=i.shade(o,a)*(1-.38*l);if(h<c+.26){let y=.58+.23*Jt(o*.813+a*.338)+.12*Ut(a*.53);h>.142&&n()<Se(.12,.71,h)*.37&&s[0].push(o,h,a,.46+.43*n(),n(),d,0),y>.62&&n()<.028+.14*u&&s[4].push(o,h-.06,a,.55+.46*n()+.236*u,n(),d,0);continue}let m=i.flower(o,a),M=(.57+.54*n()+.31*u)*(1-.47*Se(.2,.89,f));if(n()<.85&&s[0].push(o,h,a,M,n(),d,0),n()>.79*m+.027)continue;let g=n()<.13?n():i.flowerHue(o,a),x=g<.28&&n()<.67?3:n()<.53?1:2;s[x].push(o,h,a,M,n(),d,g)}return s.map(r=>new Float32Array(r))}function ed(i,e,t){let n=t.observer={value:new k},s=new Qe({uniforms:t,side:ht,vertexShader:sv,fragmentShader:rv}),r=[0,1,2,3,4].map(u=>{let f=iv(u),l=[24e3,5500,5500,5500,4200][u],d=new $n(new Float32Array(8*l),8);d.setUsage(bn),f.setAttribute("root",new pn(d,4,0)),f.setAttribute("variant",new pn(d,4,4)),f.instanceCount=0;let m=new Ke(f,s);return m.layers.enable(5),m.name=["\u8349\u53F6","\u79CB\u82F1","\u96CF\u83CA","\u7FE0\u96C0","\u9999\u84B2"][u],m.frustumCulled=!1,m.visible=!1,i.add(m),{m,geo:f,b:d,capacity:l,id:u}}),o=new Map,a=new k(1e8,1e8,1e8),h=-1;function c(u,f){if(n.value.copy(u.position),a.distanceToSquared(u.position)<7.5&&h===f)return;a.copy(u.position),h=f;let l=[0,14,19][f],{x:d,y:m,z:M}=a,g=Math.floor(d/is),x=Math.floor(M/is),y=[];if(f!==0&&m<775){let w=l+is+3,v=Math.ceil(w/is);for(let _=g-v;_<=g+v;_++)for(let b=x-v;b<=x+v;b++){let p=(_+.5)*is,S=(b+.5)*is,T=(p-d)**2+(e.height(p,S)-m)**2+(S-M)**2;if(T>w**2)continue;let A=_*1e5+b,E=o.get(A);E||(E={i:_,j:b,patch:ov(e,_,b)},o.set(A,E)),y.push([T,E])}}y.sort((w,v)=>w[0]-v[0]),i.userData.inGrass=!1;for(let{m:w,b:v,geo:_,id:b,capacity:p}of r){let S=l*(b===4?1.12:b===3?.637:b===0?1:.786),T=0;for(let[A,E]of y){if(A>(S+7.3)**2)break;let P=E.patch[b];for(let D=0;D<P.length&&T<p;D+=7){if((d-P[D])**2+(m-P[D+1])**2+(M-P[D+2])**2>(S+3.2)**2)continue;let I=8*T++;for(let L=0;L<7;L++)v.array[I+L]=P[D+L];v.array[I+7]=S}}T&&(v.clearUpdateRanges(),v.addUpdateRange(0,T*8),v.needsUpdate=!0),_.instanceCount=T,w.visible=T>0,T&&(i.userData.inGrass=!0)}for(let[w,{i:v,j:_}]of o)(Math.abs(g-v)>5||Math.abs(x-_)>5||!y.length)&&o.delete(w)}return{update:c,dispose(){o.clear();for(let{m:u,geo:f}of r)i.remove(u),f.dispose();s.dispose()}}}var av=`
${fi}
${di}
${ai}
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
`,lv=`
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
`;function cv(i,e,t){let n=new At,s=new Dn;s.setIndex(n.getIndex());for(let a in n.attributes)s.setAttribute(a,n.attributes[a]);let r=new $n(new Float32Array(t*8),8);r.setUsage(bn),s.setAttribute("root",new pn(r,4,0)),s.setAttribute("variant",new pn(r,4,4)),s.instanceCount=0;let o=new Ke(s,e);return o.name="\u8349\u7538",o.frustumCulled=!1,i.add(o),{mesh:o,buffer:r,publish(a){s.instanceCount=a,o.visible=a>0,a&&(r.clearUpdateRanges(),r.addUpdateRange(0,a*8),r.needsUpdate=!0)},dispose(){i.remove(o),s.dispose()}}}var Ml=[[12,30,33,0],[12,25,42,1],[24,14,103,3],[24,18,202,4],[48,19,350,5]];function hv(i,e,t,n){let[s,r,,o]=Ml[e],a=Vt(Math.imul(t,3272800465)^Math.imul(n,2602814467)^Math.imul(o,998201)),h=[],c=o===0||o===3,u=[.76,.75,0,1.14,1.31,3.68][o],f=o===1?.029:o===4?.009:0;for(let l=0;l<r*r;l++){let d=(t+(l%r+a())/r)*s,m=(n+((l/r|0)+a())/r)*s,M=i.height(d,m);if(M<.27+a()*.53||M>725)continue;let g=i.flower(d,m,M);if(!c&&a()>g*.97+f)continue;let x=i.forest(d,m,M);if(a()<x*.69||i.slope(d,m)>(o>=3?.52:.72))continue;let y=.85+.1*Math.sin(d*.41+m*.648)+.06*Math.cos(m*.143-d*.6),w=u*(.66+a()*.86)*y*(M<2.1?.31+.69*Math.min(1,M/1.72):1),v=i.shade(d,m)*(1-.48*x),_=c?0:a()<(o>=4?.091:.146)?a():i.flowerHue(d,m)+.13*(o>=4?1:.45)*Math.cos(d*1.72-m*.645);h.push(d,M,m,w,a(),v,o,_)}return new Float32Array(h)}function td(i,e){let t=fo(e),n=Zf(i,e,t.rider),s=new Lt(e.assets["flora.webp"]);s.premultiplyAlpha=!0,s.needsUpdate=!0;let r={...ar(i).uniforms,...i.userData.weather,uTime:{value:0},uAtlas:{value:s},uField:{value:1},uBlades:{value:0},treeCover:{value:t.texture},relief:{value:i.userData.relief},uWake:{value:n.path}},o=Qf(i,e,t),a=ed(i,e,r),h=new Qe({uniforms:r,defines:{HERBS:1},vertexShader:av,fragmentShader:lv,side:ht}),c=cv(i,h,25e4),u=Ml.map(()=>new Map),f=1e8,l=1e8,d=1e8,m=-1;function M(y,w,v){let _=0,b=c.buffer.array;for(let p=0;p<Ml.length;p++){let[S,,T]=Ml[p],A=T*r.uField.value,E=Math.ceil(A/S)+1,P=u[p],D=Math.floor(y/S),I=Math.floor(v/S),L=A+S*.8+10;for(let O=D-E;O<=D+E;O++)for(let z=I-E;z<=I+E;z++){let X=(O+.5)*S,F=(z+.5)*S;if((X-y)**2+(F-v)**2+(e.height(X,F)-w)**2>L**2)continue;let H=O*1e5+z,Z=P.get(H);if(Z||(Z={i:O,j:z,data:hv(e,p,O,z)},P.set(H,Z)),_+Z.data.length>b.length)break;b.set(Z.data,_),_+=Z.data.length}for(let[O,z]of P)(Math.abs(D-z.i)>E+1||Math.abs(I-z.j)>E+1)&&P.delete(O)}c.publish(_/8)}function g(y,w,v,_=2){n.update(y,w,_,v),r.uTime.value=y,o.update(y,v,_),a.update(v,_),r.uBlades.value=[0,14,19][_],r.uField.value=[.53,.76,1][_];let{x:b,y:p,z:S}=v.position;((b-f)**2+(S-l)**2+(p-d)**2>64||_!==m)&&(M(b,p,S),f=b,d=p,l=S,m=_)}function x(){o.dispose(),a.dispose(),c.dispose(),n.dispose(),h.dispose(),s.dispose(),u.forEach(y=>y.clear())}return{update:g,dispose:x}}var Ts=[0,187,324,513,598,719,831,862,1082,1163,1412,1572,1625,1800].map(i=>i/30),nd=[24.62,30.68];var ws=()=>new k;function id(i){let e=0;for(;e<Ts.length-2&&Ts[e+1]<=i+1e-6;)e++;return e}function sd(i,e,t,n){let s=i.film,r=id(s),o=Se(Ts[r],Ts[r+1],s),a=2.7+.36*Math.cos(s),h=.16+.34*Math.sin(s*1.13),c=-1.8-1.1*Math.cos(s*.74);switch(r){case 0:a=1.55+o*3.8,h=.12-.8*o,c=-.9-2.1*o;break;case 1:a=4.23+.55*o,h=-.513-.36*o,c=-1.87-1.74*o;break;case 2:a=2.78+2*o,h=-.8,c=-3-1.4*o;break;case 3:a=2.32,h=-.135,c=-3.49;break;case 4:a=1.8,h=-1.49,c=-5.44;break;case 5:a=2+1.7*o,h=.13-.63*o,c=-1-.2*o;break;case 6:a=3.48,h=-.26,c=-1.28;break;case 7:a=2.3+7*o,h=-1-3.8*o,c=-2-7.3*o;break;case 8:a=3.11,h=-2.8,c=-10;break;case 9:a=1.03,h=-.35-.53*o,c=-1.99-.66*o;break;case 10:a=3.4+o*1.2,h=-.56-o,c=-3.6-o*6.3;break;case 11:a=2.17-.08*o,h=-.19-o*.09,c=-1.22;break;case 12:a=1.75+o*.17,h=-.61-.42*o,c=-2.49-1.84*o;break}e.copy(i.p).addScaledVector(t,a).addScaledVector(n,c*Math.cos(i.glide)),e.y+=h+c*Math.sin(i.glide)}function rd(i,e,t,n,s,r,o){let a=ws(),h=ws(),c=ws(),u=ws(),f=ws(),l=ws(),d=ws().set(0,0,-1),m=new on;function M(g,x){return g.portraitCenter?g.portraitCenter(x):g.root.localToWorld(x.set(0,1.1,-.72))}return function(x){let y=x.film,w=x.p,v=id(y),_=y-Ts[v],b=tt(_/(Ts[v+1]-Ts[v])),p=b*b*(3-2*b);h.copy(o).multiplyScalar(Math.cos(x.glide)),h.y=Math.sin(x.glide),a.crossVectors(r,h),M(i,c),M(e,u);let S=0,T=0,A=0,E=42,P=0,D=0,I=(F,H,Z,se,le=0,N=0)=>{n.copy(F).addScaledVector(r,H).addScaledVector(a,Z).addScaledVector(h,se),s.copy(F),S=le,T=N},L=(F,H,Z,se=0,le=0)=>{f.copy(w),f.y+=1,I(f,F,H,Z,se,le)};switch(v){case 0:{let F=Se(.04,1.956,_),H=Se(1.3,6.62,_);L(1.41+2.8*H,1.16+5.3*(1-F)+7.1*H,-2.57-33*H,-.24+.39*H,-2.8*(1-F)+.26*F-.32*H),E=51+5*F-12*H,A=.029-.111*H;break}case 1:I(u,1.01+.08*p,-.049-.04*p,.027-.396*Se(2.545,4.63,_),-.28-.076*p,-.09+.034*p),A=-.034+.062*p,E=25.8,P=.51;break;case 2:L(.74-5.9*p,2.319+7.92*p,-5.964-54*p,-.24+.13*p,.43-.42*p),E=47-6*p,A=-.381+.221*p;break;case 3:{let F=Se(.22,1.2,_),H=Se(1.47,2.77,_);f.lerpVectors(c,u,F),I(f,-.195+.125*F,.09-.11*F-.24*H,1.12+1.98*F-2.36*H,.46-.59*F-.26*H,-.04+.18*F+1.24*H),E=28+6*F,A=.134-.26*p,P=.78-.3*F;break}case 4:{n.set(232-b*1,1.27+.14*p,542-228*b),s.copy(w),S=-.565+1.736*b,T=.416+.076*p,E=23.1;break}case 5:{let F=Se(.05,1.55,_);L(.52+p*2.26,1.41+.44*F+1.7*p,-2.21-2.11*F-5.88*p,-.32+.113*p,-.88*(1-F)+.21*F+.59*Math.sin(F*3.14)),E=54+3.4*Math.sin(p*Math.PI),A=-.12+.22*p,D=.72;break}case 6:I(u,-.975,-.058,.27+.07*p,.213,-.21+.1*p),E=26,A=-.038,P=.72;break;case 7:{let F=Se(1.25,7.79,_),H=Se(.6,3.9,_);L(3.4-15*F,6.45-5.33*H+19*F,-9-101*F,-.23+.21*H,-.024+.23*H-.2*F),E=52-12*F,A=.29-.38*p,D=.86;break}case 8:L(113+31*p,49+18*p,-39+24*p,-.89+1.78*b,-.74+1.21*b),E=31,A=.096;break;case 9:{let F=Se(0,2.17,_),H=Se(.17,2.71,_),Z=Se(.3,4.67,_),se=-.42+2.22*H+.17*Math.sin(p*6.28),le=.91+2.55*F+2.52*Z;I(c,Math.sin(se)*le,.017+.21*F-.31*p,Math.cos(se)*le,-.06+.49*F-.21*p,.064+.25*F+.076*p),E=27.5+11.6*F,A=.17-.27*F+.095*p,P=.77-.57*F-.2*Z;break}case 10:L(6.51-3.29*p,-1.43+.62*p,-2.04+2.28*p,.35-.2*p,.24-.18*p),E=36-4.4*p,A=.166-.11*p;break;case 11:I(c,-.336+.033*p,-.026-.017*p,.692-.041*p,.307+.07*p,.053-.121*p),E=27.3,A=-.134+.079*p,P=.8;break;case 12:L(-.61+15.4*p,-2.08+7.31*Se(.47,5.59,_),4.7+8.7*p-9.51*Se(1.64,6.1,_),.2-.194*p,.106+.11*p),E=45+4*p,A=.015-.152*p;break}let O=t.aspect,z=Math.tan(E*Math.PI/360),X=Math.min(1.14,z*Math.max(1,2.238/O));return l.set(S*Math.min(2.238*z,X*O),T*z,-1).normalize(),m.setFromUnitVectors(l,d),x.focusDistance=n.distanceTo(s),x.aperture=P,x.impact=D,x.shot=v,[Math.atan(X)*360/Math.PI,A,m]}}var Kn=[["\u5F52\u4E91\u5DDD",125,2600,170,-.36,-.177,"\u4E24\u6C34\u5206\u6D41\uFF0C\u6CB3\u8C37\u5411\u5317\u5EF6\u4F38"],["\u7167\u82B1\u539F",-350,1020,-1.85,.093,-.097,"\u63A0\u8FC7\u7E41\u82B1\uFF0C\u6CBF\u5761\u98DE\u5411\u6E56\u9762"],["\u660E\u955C\u6E56",138,390,2.4,-.38,-.038,"\u8D34\u6C34\u800C\u884C\uFF0C\u671B\u89C1\u96EA\u5C71\u5012\u5F71"],["\u70DF\u841D\u6DA7",113,-1457,138,.258,-.236,"\u4E09\u6298\u98DE\u7011\uFF0C\u677E\u5F71\u5165\u9752\u6F6D"],["\u4E07\u4EDE\u96EA",-3050,-3e3,1530,-.09,-.15,"\u6CBF\u7740\u96EA\u810A\u98DE\u5411\u5317\u65B9"],["\u5929\u5916\u5929",1500,-2550,1590,-.67,-.24,"\u4E91\u6D77\u4E4B\u4E0A\uFF0C\u7FA4\u5CF0\u5982\u5C9B"],["\u6843\u6EAA\u6E21",706,1890,-3.1,-1.52,-.11,"\u7A7F\u884C\u6843\u6811\u95F4\uFF0C\u5411\u897F\u8FFD\u9010\u843D\u82F1"],["\u9752\u5C9A\u6CFD",2260,1900,74,.25,-.12,"\u7FA4\u5C71\u73AF\u6E56\uFF0C\u4E00\u6C34\u78A7\u4E8E\u5929"]],gi=(...i)=>new k(...i),As=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),od=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),uv=[[95,133,2650],[-124,168,2260],[-188,221,1920],[-18,212,1540],[61,116,1030],[182,21,610],[161,21.5,235],[-102,116,-60],[-214,148,-376],[-166,185,-642],[-67,249,-926],[-72,315,-1210],[91,352,-1552],[327,467,-1830],[470,617,-2080],[700,849,-2360]],ad=new Ci(uv.map(i=>gi(...i)),!1,"catmullrom",.46),sh=i=>ad.getPoint(tt(i/60));function ld(i,e,t,n){let s=gi(),r=gi(),o=gi(),a=gi(),h=gi(),c=gi(),u=gi(),f=rd(e,t,n,u,o,a,h),l={p:s,v:r,heading:0,pitch:0,look:0,roll:0,boost:0,flight:0,dive:0,hover:0,light:!1,auto:!1,paired:!1,speed:0,clock:0,film:null,burst:10,pulse:0,zoom:1,takeoff:0,fp:!1,photo:null,shake:!0,gold:!1,mark:-1,found:new Set,spin:0,glide:0,orbitX:0,orbitY:0,watch:!1,recenter:!1},d=(T,A)=>{let E=i.height?i.height(T,A):i.ground(T,A),P=Math.max(0,E),D=(i.slope&&E>-.47?Se(.14,.91,i.slope(T,A)):0)*(.66+11.04*Se(-.47,27,E));return P+1.05+Math.max(D,i.forest(T,A)*13.2)};function m(T,A=null){let[,E,P,D,I,L]=A||Kn[T];l.heading=l.look=I,l.pitch=L,l.auto=!1,l.film=l.photo=null,l.speed=l.boost=l.roll=l.spin=l.glide=l.takeoff=l.dive=l.pulse=0,l.flight=l.hover=+l.light,l.burst=10,l.fp=!1,l.zoom=1,l.orbitX=l.orbitY=0,l.watch=l.recenter=!1,s.set(E,D<0?i.ground(E,P)-D:D,P),s.y=Math.max(s.y,d(E,P)),r.set(0,0,0)}function M(){m(0),l.light=!0,l.flight=l.dive=1,l.hover=0,l.film=0,l.burst=10}function g(){l.film=null,l.auto=!1,l.takeoff=0,l.look=l.heading,l.pitch=-.155,r.copy(h).multiplyScalar(26)}function x(T,A){l.orbitX=od(0,l.orbitX+T),l.orbitY=tt(l.orbitY+A,-1.41-l.pitch,1.34-l.pitch)}function y(T,A){l.photo?(l.photo.yaw+=T,l.photo.pitch=tt(l.photo.pitch+A,-1.48,1.48)):((T||A)&&(l.recenter=!0),l.look+=T,l.pitch=tt(l.pitch+A,-1.43,1.26))}function w(T){let A=l.film=Math.min(60,l.film+T),E=ad.getTangent(A/60);s.copy(sh(A)),s.y=Math.max(s.y,d(s.x,s.z)),r.copy(E).multiplyScalar(sh(A+.05).distanceTo(sh(A-.05))*10),l.heading=l.look=Math.atan2(E.x,-E.z),l.glide=Math.asin(E.y),l.roll=.53*Math.sin(A*.74)*Math.cos(A*.24),l.speed=r.length(),l.boost=.045+.91*Se(24.18,24.91,A)*(1-Se(26.7,27.7,A))+.95*Se(30.1,31,A)*(1-Se(34,36.06,A));for(let P of nd)A>=P&&A-T<P+1e-7&&(l.burst=A-P);l.pulse=Math.max(0,1-l.burst/.425)**1.85}function v(T,A,E){let P=ie=>+A.has(ie),D=P("ArrowRight")-P("ArrowLeft");y(D*T*1.68,(P("ArrowUp")-P("ArrowDown"))*T*1.14);let I=P("Space")-Math.max(P("KeyC"),P("ControlLeft")),L=!!(P("ShiftLeft")||P("ShiftRight")||P("Boost")),O=tt(P("KeyD")-P("KeyA")+E.x,-1,1),z=tt(P("KeyW")-P("KeyS")+E.y,-1,1);!z&&(l.auto||L&&!I&&!O)&&(z=1),!l.watch&&(l.speed>1.2||z||O||I||l.recenter||l.fp)&&(l.recenter=!0,l.orbitX=As(l.orbitX,0,6.8,T),l.orbitY=As(l.orbitY,0,6.8,T),Math.abs(l.orbitX)+Math.abs(l.orbitY)<7e-4&&(l.orbitX=l.orbitY=0,l.recenter=!1)),L&&l.takeoff===0&&(l.burst=0),l.takeoff=+L,l.boost=As(l.boost,+L,L?9.5:5.2,T),l.pulse=Math.max(0,1-l.burst/.46)**1.67;let X=od(l.heading,l.look);l.heading+=X*(1-Math.exp(-T*10)),l.roll=As(l.roll,tt(-X*2.36-O*.56,-1,1),7.9,T);let F=l.heading,H=tt(l.pitch+.158,-1.31,1.26),Z=I||Math.sin(H)*z,se=z*Math.cos(H);o.set(Math.sin(F)*se+Math.cos(F)*O,Z,-Math.cos(F)*se+Math.sin(F)*O),o.lengthSq()>1&&o.normalize();let le=(l.light?60:36)+(l.light?137:116)*l.boost,N=s.y-i.ground(s.x,s.z);o.multiplyScalar(le*(.53+.47*Math.max(l.boost,Se(1,18,N),Math.abs(I)))),r.lerp(o,1-Math.exp(-T*(L?10.8:6.3))),s.addScaledVector(r,T);let V=d(s.x,s.z);for(let ie=1;ie<=9;ie++){let ue=ie*.038;V=Math.max(V,d(s.x+r.x*ue,s.z+r.z*ue)-ue*(6+ue*le*.59))}s.y<V&&(s.y=V,r.y=Math.max(r.y,0)),s.y=Math.min(3690,s.y),s.y===3690&&(r.y=Math.min(0,r.y)),l.speed=r.length(),l.glide=As(l.glide,tt(Math.atan2(r.y,Math.hypot(r.x,r.z)+7),-.8,.8),6,T)}function _(){let T=l.photo;if(T){if(T.close){l.photo=T.wide;return}l.photo={wide:T,close:!0,yaw:e.faceAngle()+Math.PI+.33,pitch:-.055,dist:1.56,fov:25.5,hide:!1}}}function b(T,A,E,P=0,D=0){o.copy(s),o.y+=1+D;let I=gi(Math.sin(T)*Math.cos(A),Math.sin(A),-Math.cos(T)*Math.cos(A));o.addScaledVector(a,P),u.copy(o).addScaledVector(I,-E)}function p(T,A){let E=l.heading;h.set(Math.sin(E),0,-Math.cos(E)),a.set(Math.cos(E),0,Math.sin(E));let P=tt(l.speed/96)**.65;e.root.position.copy(s);let D=l.hover;e.root.position.y+=.048*Math.sin(T*2.7)*(1-D)+D*(.105+.087*Math.sin(T*1.93)),e.root.rotation.set(l.glide*(.45+.55*l.dive)*(1-.77*D),-E+(1-P)*.245*(1-l.flight)+D*(.5+.037*Math.sin(T*1.1)),l.roll*.52-.047*D,"YXZ"),e.root.visible=!l.fp&&!l.photo?.hide,e.update(T,A,l.flight,P,l.roll,l.dive);let I=l.paired||l.film!==null;if(t.root.visible=I&&!l.photo?.hide,I){let F=t.root.position;if(l.film!==null)sd(l,F,a,h);else{let H=4+.82*Math.sin(T*.78);F.copy(s).addScaledVector(a,4.1+.54*Math.sin(T*.46)).addScaledVector(h,H),F.y+=.45+.64*Math.sin(T*1.17)+H*Math.sin(l.glide)}F.y=Math.max(d(F.x,F.z),F.y),t.root.rotation.copy(e.root.rotation),t.update(T+.4,A,l.flight,P,l.roll*.86,l.dive)}let L=l.shake?Math.sin(Math.PI*Se(.08,.47,l.burst)):0,O=53+4*P+15*l.boost+4*l.pulse+7*L,z=l.roll*.084,X=null;if(l.impact=1,l.aperture=0,l.shot=-1,l.photo)b(l.photo.yaw,l.photo.pitch,l.photo.dist),l.photo.close&&(u.sub(o),e.portraitCenter(o),u.add(o),l.focusDistance=l.photo.dist,l.aperture=.91),O=l.photo.fov,z=0;else if(l.film!==null)[O,z,X]=f(l);else if(l.fp){u.copy(s),u.y+=1.14;let F=l.pitch+.125;o.copy(u).add(gi(Math.sin(E)*Math.cos(F),Math.sin(F),-Math.cos(E)*Math.cos(F))),O+=12}else{let F=l.zoom*(6.34-.88*l.dive-.39*D+.47*P+1.02*l.boost+.64*L),H=1-Se(.027,1,Math.abs(l.orbitX)+Math.abs(l.orbitY)*.78);b(l.look+l.orbitX,tt(l.pitch+l.orbitY-.088*l.dive*H,-1.49,1.39),F,(.075+.66*l.dive)*H,(.5+.05*P+.018*D+.17*l.dive)*(.29+.71*H))}if(u.y=Math.max(u.y,i.ground(u.x,u.z)+.67),!l.photo&&!l.fp&&l.film===null)for(let F=.1;F<1;F+=.1)c.lerpVectors(o,u,F),u.y+=Math.max(0,(i.ground(c.x,c.z)+.47-c.y)/F);if(l.shake&&!l.photo&&l.impact>0){let F=.026*l.pulse+.006*l.boost+.048*L*L;u.y+=F*Math.sin(T*87),u.x+=F*Math.sin(T*77)}n.position.copy(u),n.lookAt(o),n.rotateZ(z),X&&n.quaternion.multiply(X),n.fov=O+(!X&&n.aspect<1?12:0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function S(T,A,E){if(!l.photo){l.clock+=T,l.burst+=T,l.flight=As(l.flight,+l.light,7.8,T),l.film!==null?w(T):v(T,A,E);let P=Math.hypot(r.x,r.z),D=Math.sin(l.heading)*r.x-Math.cos(l.heading)*r.z,I=l.film!==null?1:Se(2,16,P)*Se(-.83,.07,D/Math.max(.01,P)),L=l.flight*I;l.dive=As(l.dive,L,L>l.dive?11:8.7,T),l.dive<2e-4&&(l.dive=0),l.hover=tt(l.flight-l.dive)}p(l.clock,l.photo?0:T)}return m(0),Object.assign(l,{step:S,jump:m,begin:M,stop:g,aim:y,swivel:x,safe:d,portrait:_})}var cd=new k(0,0,1),fv=`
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
}`,dv=`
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
}`;function pv(i,e,t){if(t===2)return[-.64,3.94+.6*Math.sin(i*7),1.39+.24*Math.cos(i*6.3),.289*e*Se(.174,.52,i)];let n=i-t*.156,s=tt(n/.36),r=-1.26+t*.48+1.51*s+Math.max(0,n-.197)**2*145,o=.71+Se(.02,.238,n)*(3.34-t*.81),a=.22+Se(.012,.218,n)*1.92+Se(.19,.405,n)*3.65,h=Se(.005,.068,n)*(1-Se(.225,.495,n))*(t?.546:.96);return[r,o,a*(1-.13*t),h]}function mv(){let i=new Uint8Array(65536),e=9327181;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new Yt(i,256,256,_n);return t.wrapS=t.wrapT=dn,t.magFilter=ot,t.generateMipmaps=!0,t.minFilter=gn,t.needsUpdate=!0,t}function gv(i){let e=new Jn(new At(1,1,39,2),new Qe({uniforms:i,side:ht,transparent:!0,forceSinglePass:!0,blending:fs,depthWrite:!1,vertexShader:`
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
    }`}),24);return e.frustumCulled=!1,e.renderOrder=-1,e}function rh(i){let e=new Vn,t=new k,n=new At(1,1,176,42),s={value:null},r={value:mv()},o={value:new k},a=Array.from({length:3},(h,c)=>{let u=new Qe({uniforms:{plume:{value:new et},flow:{value:0},layer:{value:c},sceneColor:s,turbulence:r,tint:o},vertexShader:fv,fragmentShader:dv,transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0}),f=new Ke(n,u);return f.frustumCulled=!1,f.renderOrder=-5+c,c!==1&&f.add(gv(u.uniforms)),e.add(f),f});return i.add(e),i.userData.condensation={group:e,texture:s},function(c,u,f,l){let d=l?.speed||0,m=(l?.boost||0)*Se(76,151,d),M=(l?.film!=null||l?.takeoff||f<.71)&&!l?.fp&&!l?.photo?.hide;if(e.visible=M&&(f<.67||m>.018),!!e.visible){o.value.set(...l.gold?[1.48,.61,.21]:[.106,.69,1.13]),d>1?t.copy(l.v).normalize().negate():t.copy(cd).applyQuaternion(u),e.quaternion.setFromUnitVectors(cd,t),e.position.copy(c),e.position.y+=.9;for(let g=0;g<a.length;g++){let x=a[g],y=x.material.uniforms,w=pv(f,m,g);x.visible=w[3]>.001,y.plume.value.set(...w),y.flow.value=l.clock+g*.716}}}}var xi=()=>new k,Sl={transparent:!0,depthTest:!0,depthWrite:!1,blending:fs,side:ht,forceSinglePass:!0};function xv(i,e){let t=new At(1,1,90,8),n=new Qe({...Sl,uniforms:e,vertexShader:`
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
    }`}),s=new Jn(t,n,5);return s.frustumCulled=!1,i.add(s),s}function oh(i,e=!1){let n=e?8:14,s=121*n*2,r=new gt,o=new rn(new Float32Array(3*s),3),a=[],h=[];for(let I=0;I<n;I++)for(let L=0;L<121;L++){let O=(I*121+L)*2;a.push(-1,L/120,I,1,L/120,I),L>0&&h.push(O-2,O-1,O,O,O-1,O+1)}r.setAttribute("position",o),r.setAttribute("strip",new $e(a,3)),r.setIndex(h);let c={speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new k(...e?[.4,.69,1]:[.018,.41,1.65])},amp:{value:1}},u=xv(i,c),f=new Ke(r,new Qe({...Sl,uniforms:c,vertexShader:`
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
   }`}));f.frustumCulled=!1,i.add(f);let l=new Ke(new At(1,1),new Qe({...Sl,uniforms:c,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+vec3(1.,1.65,2.24)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));l.frustumCulled=!1,i.add(l);let d=new gt,m=e?23:64,M=new rn(new Float32Array(m*3),3),g=new rn(new Float32Array(m),1);d.setAttribute("position",M),d.setAttribute("size",g);let x=new Dr(d,new Qe({...Sl,uniforms:c,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint+vec3(.72,1.2,1.5))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));x.frustumCulled=!1,i.add(x);let y=[],w=xi(),v=xi(),_=xi(),b=xi(),p=xi(),S=xi(),T=xi(),A=xi(),E=xi(),P=Array.from({length:m},(I,L)=>[L*.61803%1,Math.sin(L*124.25),Math.sin(L*85.2+.7),Math.sin(L*87.48)]),D=Array.from({length:121},xi);return function(I,L,O,z,X,F,H,Z=!0,se=!1,le=null){let N=le?.hover||0,V=le?.dive??X;if(u.visible=Z&&N>.015,f.visible=Z&&(F>.008||V>.06||X<.96),x.visible=Z&&F>.32,l.visible=!1,u.visible&&(u.position.copy(O.position),c.still.value=N),c.clock.value=I,c.speed.value=.55*H+.45*F,!Z){y.length=0;return}if(e||c.tint.value.set(...se?[1.35,.58,.08]:[.018,.41,1.65]),!f.visible){y.length=0;return}let ie=O.quaternion;w.set(1,0,0).applyQuaternion(ie),v.set(0,1,0).applyQuaternion(ie),_.set(0,0,1).applyQuaternion(ie),b.copy(O.position).addScaledVector(_,.677-.371*V).addScaledVector(v,-.037+1.054*V);let ue=.22*(1-X)+.72*F+.19*H+.23*V,ne=z.position.distanceTo(O.position),ve=le?.film,Ge=Se(17,63,ne);for(ve!=null&&(ue*=.52+.29*H,(le.shot===7||le.shot===8)&&(Ge=Math.max(Ge,Se(30.8,31.49,ve))),[1,3,4,6,9,10,11,12].includes(le.shot)&&(ue*=le.shot===4?.26:.43)),c.strength.value=ue,c.amp.value=e?.76:1,V>.58&&Ge>.02&&ue>.005&&(l.visible=!0,l.position.copy(O.position).addScaledVector(v,1).addScaledVector(_,-.4),l.scale.setScalar((1.4+Math.min(8,ne*.097))*Ge),l.quaternion.copy(z.quaternion)),y.length&&y[0].p.distanceToSquared(b)>850&&(y.length=0),(!y.length||y[0].t<I-.006)&&y.unshift({t:I,p:b.clone()});y.length>2&&y[y.length-2].t<I-.725;)y.pop();let be=0;for(let Ce=0;Ce<121;Ce++){let Pe=Ce/120,Re=Pe*(.372+.628*Pe),dt=I-Re*(.207+.125*V+.182*H);for(;be+2<y.length&&y[be+1].t>dt;)be++;let Be=y[be],yt=y[be+1]||Be;D[Ce].lerpVectors(Be.p,yt.p,tt((Be.t-dt)/Math.max(Be.t-yt.t,.001))).addScaledVector(_,Pe*(1.96+1.35*V)),D[Ce].addScaledVector(w,.088*Pe*Math.sin(I*4.41-9*Pe)),D[Ce].y+=.124*Pe*Math.sin(I*4.7-11*Pe)}for(let Ce=0;Ce<121;Ce++){let Pe=Ce/120;E.subVectors(D[Math.min(120,Ce+1)],D[Math.max(0,Ce-1)]).normalize(),S.subVectors(z.position,D[Ce]),A.crossVectors(E,S).normalize(),Ce===0&&A.lengthSq()<.3&&A.copy(w),Ce!==0&&A.dot(T)<0&&A.negate(),T.copy(A);let Re=c.speed.value*Se(0,.051,Pe),dt=(.078+.174*V+.072*F+.065*H)*(1+Pe*.96+Ge*1.43)*(1+.109*Re*Math.sin(52*Pe-10*I));for(let Be=0;Be<n;Be++){let yt=(Be*121+Ce)*2,pt=Be*2.39996-I*(1.9+Be*.088)+Pe*(6.88+Be*.913)+Math.sin(Pe*12-I*4+Be)*.34,$t=.73*Math.sin(21*Pe-I*6+Be*1.321)+.26*Math.sin(15*Pe-I*3.1+Be*7),St=Be<2?0:dt*(.64+.118*Be)*(.24+.53*Math.sin(Pe*6.1+Be)*Math.sin(Pe*6.1+Be))*(.56+.74*Se(.025,.4,Pe)+Re*Se(.02,.094,Pe)*(.71+.49*$t)),Ft=Be===0?dt*2.29:Be===1?dt*(.508-.187*Re):Be<4?dt*(.612-.19*Re):(Be>9?dt*(.067+.114*Re):.008+.0135*F+.014*Re)*(1-Pe*.61),hn=pt+Re*(1.54*$t+.053*Be+3.76*Pe);p.copy(D[Ce]).addScaledVector(w,St*Math.sin(hn)).addScaledVector(v,St*Math.cos(hn)),o.setXYZ(yt,p.x-Ft*A.x,p.y-Ft*A.y,p.z-Ft*A.z),o.setXYZ(yt+1,p.x+Ft*A.x,p.y+Ft*A.y,p.z+Ft*A.z)}}if(x.visible)for(let Ce=0;Ce<m;Ce++){let[Pe,Re,dt,Be]=P[Ce],yt=(Pe+I*(.7+F*.39+Be*.21))%1,pt=yt*120,$t=pt|0;p.lerpVectors(D[$t],D[$t+1],pt-$t);let St=(.44+.58*F+.46*H)*(.15+yt*1.85);p.addScaledVector(w,Re*St).addScaledVector(v,dt*St+.33*yt),M.setXYZ(Ce,p.x,p.y,p.z),g.setX(Ce,(.108+.078*Be+.136*F)*Math.sin(yt*Math.PI)*(.76+.48*Math.sin(Ce+I*11)))}o.needsUpdate=M.needsUpdate=g.needsUpdate=!0}}var vv={map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.75 2.8 2.5 1.45 2.8-.75 2 3.5-2 2v2l2 2-2 3.5-2.8-.75-2.5 1.45L14 22h-4l-.75-2.8-2.5-1.45-2.8.75-2-3.5 2-2v-2l-2-2 2-3.5 2.8.75 2.5-1.45z"/>',alt:'<path d="M2 19L12 4l10 15H2zm6-9 4 3 4-3"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',play:'<path d="M5 3v18l15-9z" fill="currentColor" stroke-width=".7"/>',blade:'<g stroke-width=".65"><path fill="currentColor" d="M21.7 2.3 19 8 9.1 16.9l-2-2L16 5z"/><path stroke="#23768a" d="m8.4 15.6 11.5-11.5"/><path d="M3 21 8 16M5 12q2 5 7 7M3 11q-.2 3 3 5l2 2q2 3 5 3M4 19l1 1m2-2-1-1" stroke-width=".94"/><path d="M2 15Q5 3 15 3M9 23q10 .4 13-13"/></g>',light:'<path fill="currentColor" stroke-width=".5" d="M2 18Q9 4 19 5L11 13l9-5Q10 18 2 18M3 22l16-10Q12 20 3 22M2 14Q6 4 16 2Q9 5 2 14"/><path d="m18 4h5m-2.5-2.5v5" stroke-width=".8"/>'},ur=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+vv[i]+"</svg>";function hd(i){let e,t,n,s,r,o,a,h,c;function u(y,w){let v=e.createBufferSource(),_=e.createBiquadFilter(),b=e.createGain();return v.buffer=n,v.loop=!0,_.type=y,_.frequency.value=w,b.gain.value=0,v.connect(_).connect(b).connect(t),v.start(0,Math.random()*2),[v,_,b]}function f(){e&&(t.gain.setTargetAtTime(i.muted?0:i.volume*.01,e.currentTime,.04),h.gain.setTargetAtTime(i.music?.78:0,e.currentTime,.2))}function l(){if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext,t=e.createGain(),t.gain.value=0,t.connect(e.destination),n=e.createBuffer(2,e.sampleRate*4,e.sampleRate);for(let y=0;y<2;y++){let w=n.getChannelData(y);for(let v=0;v<w.length;v++)w[v]=Math.random()*2-1}[s,o,r]=u("lowpass",500),c=u("bandpass",918)[2],h=e.createGain(),h.connect(t),f(),fetch(window.JIANYOU.assets["flight.mp3"]).then(y=>y.arrayBuffer()).then(y=>e.decodeAudioData(y)).then(y=>{a=e.createBufferSource(),a.buffer=y,a.loop=!0,a.connect(h),a.start()}).catch(()=>{})}function d(y,w,v,_,b=0){let p=e.currentTime+b,S=e.createOscillator(),T=e.createGain();S.frequency.setValueAtTime(y,p),S.frequency.exponentialRampToValueAtTime(w,p+v),S.connect(T).connect(t),T.gain.setValueAtTime(0,p),T.gain.linearRampToValueAtTime(_,p+.017),T.gain.exponentialRampToValueAtTime(1e-4,p+v),S.start(p),S.stop(p+v)}function m(y,w){let v=e.currentTime+y,[_,b,p]=u("lowpass",6400);b.frequency.setValueAtTime(6400,v),b.frequency.exponentialRampToValueAtTime(390,v+.165),b.frequency.exponentialRampToValueAtTime(85,v+.88),p.gain.setValueAtTime(0,v),p.gain.linearRampToValueAtTime(.45*w,v+.004),p.gain.exponentialRampToValueAtTime(.095*w,v+.094),p.gain.exponentialRampToValueAtTime(.001,v+.9),_.stop(v+.91),d(117,36,.46,.31*w,y),d(65,32,.95,.14*w,y+.05)}function M(y){if(!(!e||i.muted))if(y==="dash"||y==="change"){let w=e.currentTime,[v,_,b]=u("lowpass",1800);_.frequency.setValueAtTime(y==="dash"?4700:2800,w),_.frequency.exponentialRampToValueAtTime(90,w+.73),b.gain.setValueAtTime(0,w),b.gain.linearRampToValueAtTime(.49,w+.051),b.gain.exponentialRampToValueAtTime(.001,w+.81),v.stop(w+.86),y==="dash"?(d(157,63,.31,.18),m(.186,1),m(.347,.58)):(d(523,1046,1.1,.08),d(1568,1570,1.9,.047,.12))}else y==="visit"?[523,784,1174,1568].forEach((w,v)=>d(w,w*.998,2.1,.062-v*.011,.14*v)):d(659,660,.59,.032)}let g=4;function x(y,w,v){if(!e)return;let _=y.clock;c.gain.setTargetAtTime(v?0:.204*Vf(y.p),e.currentTime,.23),r.gain.setTargetAtTime(v?.003:.037+.012*Math.sin(_*.85)+Math.min(.13,y.speed*.002)+.239*y.boost,e.currentTime,.12),o.frequency.setTargetAtTime(390+Math.min(977,y.speed*6)+Math.sin(_*3)*88,e.currentTime,.18),!v&&_>g&&y.p.y<500&&y.speed<42&&(g=_+6+13*Math.random(),d(2100,3700,.179,.011),d(3200,1700,.228,.008,.13),d(2330,3e3,.18,.006,.46))}return{start:l,sync:f,cue:M,update:x,suspend:()=>e?.suspend(),resume:()=>e?.resume()}}var We=i=>document.getElementById(i),ud="jianyou-sky-1",Fi=(i,e)=>We(i).hidden=e,Gt=(i,e)=>{We(i).textContent!==String(e)&&(We(i).textContent=e)},_v=[["\u79FB\u52A8","\u5DE6\u4FA7\u6447\u6746"],["\u8F6C\u5411\u4FEF\u4EF0","\u5355\u6307\u62D6\u52A8\u7A7A\u767D\u5904"],["\u4FDD\u6301\u822A\u5411\u73AF\u89C6","\u53CC\u6307\u540C\u5411\u62D6\u52A8"],["\u955C\u5934\u8FDC\u8FD1","\u53CC\u6307\u634F\u5408\u6216\u5F20\u5F00"],["\u4E0A\u5347 / \u4E0B\u964D","\u6309\u4F4F\u5347 / \u964D"],["\u51B2\u523A","\u6309\u4F4F\u51B2"],["\u5FA1\u5251 / \u9041\u5149","\u8F7B\u70B9\u5F62\u6001\u56FE\u6807"],["\u76F4\u8EAB\u60AC\u6D6E","\u9041\u5149\u65F6\u677E\u5F00\u6447\u6746"],["\u5C71\u6CB3\u56FE","\u8F7B\u70B9\u5730\u540D"],["\u7559\u5F71 / \u4EBA\u50CF","\u8F7B\u70B9\u76F8\u673A\u540E\u9009\u4EBA\u50CF"]],yv=[["\u524D\u540E\u5DE6\u53F3","W A S D"],["\u8F6C\u5411\u4FEF\u4EF0","\u5DE6\u952E\u62D6\u52A8 / \u65B9\u5411\u952E"],["\u73AF\u89C6\u89D2\u8272","\u53F3\u952E\u62D6\u52A8"],["\u4E0A\u5347 / \u4E0B\u964D","\u7A7A\u683C / C"],["\u51B2\u523A","\u6309\u4F4F Shift"],["\u5FA1\u5251 / \u9041\u5149","Q"],["\u81EA\u52A8\u524D\u884C / \u540C\u884C","R / E"],["\u5C71\u6CB3\u56FE / \u4F34\u98DE","M / T"],["\u955C\u5934\u8FDC\u8FD1 / \u89C6\u89D2","\u6EDA\u8F6E / V"],["\u7559\u5F71 / \u9690\u85CF\u754C\u9762","P / H"],["\u7559\u5F71\u65F6\u5207\u6362\u4EBA\u50CF","Q"],["\u58F0\u97F3 / \u5168\u5C4F","K / F"],["\u9501\u5B9A\u9F20\u6807","L / \u53CC\u51FB\u753B\u9762"]],ah=(i,e)=>Math.hypot(i.x-Kn[e][1],i.z-Kn[e][2]);function fd(i,e,t,n){let s={music:!0,shake:!0,volume:63,muted:!1,quality:matchMedia("(pointer:coarse)").matches?0:1,visits:[0],paired:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(ud)))}catch{}e.found=new Set(s.visits),e.gold=!!s.gold,e.paired=s.paired,e.shake=s.shake;let r=new Set,o={x:0,y:0},a=hd(s),h=new Map,c=0;function u(N){e.photo?e.photo.fov=tt(e.photo.fov*N,e.photo.close?13:18,94):e.zoom=tt(e.zoom*N,.59,2.7)}function f(){let[N,V]=h.values();return N&&V?Math.hypot(N.x-V.x,N.y-V.y):0}let l=null,d="",m=!1,M=!1,g=!1,x=0,y=performance.now(),w,v=null,_=null,b=()=>{s.visits=[...e.found];try{localStorage.setItem(ud,JSON.stringify(s))}catch{}};function p(N,V=1860){m||(Gt("message",N),We("message").classList.add("on"),clearTimeout(w),w=setTimeout(()=>We("message").classList.remove("on"),V))}function S(){document.pointerLockElement&&document.exitPointerLock(),r.clear(),v=null,_=null,e.watch=!1,h.clear(),c=0,o.x=o.y=0,We("joy").firstElementChild.style.transform=""}function T(){We("portrait").textContent=e.photo?.close?"\u5168\u666F":"\u4EBA\u50CF",Fi("hud",!!d||m||e.film!==null||!!e.photo),Fi("panel",!d),Fi("menu",d!=="menu"),Fi("map",d!=="map"),Fi("cinema",e.film===null||!!d||m),Fi("photo",!e.photo||m||!!d),Fi("auto",!e.auto),We("sound").innerHTML=ur(s.muted?"mute":"sound"),We("form").innerHTML=ur(e.light?"light":"blade"),Gt("styleName",e.light?"\u9041\u5149":"\u5FA1\u5251"),Gt("quality",["\u6D41\u7545","\u7CBE\u7EC6","\u6781\u81F4"][s.quality]+"  \u203A"),Gt("shake",s.shake?"\u5F00":"\u5173"),Gt("music",s.music?"\u5F00":"\u5173"),Gt("friend",e.paired?"\u7ED3\u4F34":"\u72EC\u884C"),Gt("fp",e.fp?"\u7B2C\u4E00\u4EBA\u79F0":"\u8DDF\u968F"),Gt("gold",e.found.size<8?"\u516B\u666F\u89E3\u9501\u91D1\u8272":e.gold?"\u91D1\u8272":"\u51B0\u84DD"),Gt("pause",M?"\u7EE7\u7EED":"\u6682\u505C"),We("tips").lastElementChild.innerHTML="<i>"+ur("mouse")+"</i> \u5DE6\u952E\u8F6C\u5411\u3000\u53F3\u952E\u73AF\u89C6\u3000<kbd>Q</kbd> "+(e.light?"\u5FA1\u5251":"\u9041\u5149")+"\u3000<kbd>M</kbd> \u5C71\u6CB3\u56FE",We("volume").value=s.volume,(m||d||e.film!==null||e.photo)&&We("message").classList.remove("on"),We("filmbar").classList.remove("hide"),a.sync()}function A(){if(!g){let N=We("scroll").getContext("2d"),V=N.createImageData(768,768),ie=[86,131,116],ue=[235,227,199];for(let ne=0;ne<768**2;ne++){let ve=(ne%768-384)*12,Ge=(Math.floor(ne/768)-384)*12,be=i.height(ve,Ge),Ce=tt((Math.max(0,be)/1480)**.6),Pe=tt((i.height(ve+12,Ge+12)-i.height(ve-12,Ge-12))/61,-.59,.49);for(let Re=0;Re<3;Re++)V.data[4*ne+Re]=be<0?[22,66,81][Re]+be*.22:(ie[Re]*(1-Ce)+ue[Re]*Ce)*(1+Pe-i.forest(ve,Ge)*.33)+i.flower(ve,Ge)*[78,14,12][Re]+(be/113%1<.04?17:0);V.data[4*ne+3]=255}N.putImageData(V,0,0),g=!0}We("player").style.cssText="left:"+tt(50+e.p.x/92.16,1,99)+"%;top:"+tt(50+e.p.z/92.16,1,99)+"%;transform:rotate("+e.heading+"rad)",We("pins").innerHTML=Kn.map((N,V)=>'<button style="left:'+(50+N[1]/92.16)+"%;top:"+(50+N[2]/92.16)+'%" data-index="'+V+'" title="'+N[0]+'">'+(V+1)+"</button>").join(""),We("list").innerHTML=Kn.map((N,V)=>'<button data-index="'+V+'"><span>'+(e.found.has(V)?"\u2713":"0"+(V+1))+"</span>"+N[0]+"</button>").join(""),Gt("count","\u5DF2\u6E38\u5386 "+e.found.size+" / 8\u3000"+(e.found.size<8?"\u96C6\u9F50\u516B\u666F\u89E3\u9501\u91D1\u8272\u5C3E\u8FF9":"\u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501")),E(x)}function E(N){if(x=N,N!==-2&&(l=null,We("customPin")?.remove()),document.querySelectorAll("[data-index]").forEach(V=>V.classList.toggle("active",+V.dataset.index===N)),N===-2){Gt("desc","\u81EA\u9009\u843D\u70B9\u3000"+Math.round(Math.hypot(l[1]-e.p.x,l[2]-e.p.z))+" m"),Gt("mark","\u6E05\u9664\u9009\u70B9");return}Gt("desc",Kn[N][6]+"\u3000"+Math.round(ah(e.p,N))+" m"),Gt("mark",e.mark===N?"\u53D6\u6D88\u6307\u5F15":"\u6307\u5F15")}We("pins").addEventListener("click",N=>{if(N.target!==We("pins"))return;let V=We("chart").getBoundingClientRect(),ie=tt((N.clientX-V.left)/V.width),ue=tt((N.clientY-V.top)/V.height);l=["\u968F\u5FC3\u6E38",9216*(ie-.5),9216*(ue-.5),-58,e.look,-.2],We("customPin")?.remove();let ne=document.createElement("span");ne.id="customPin",ne.style.cssText="left:"+ie*100+"%;top:"+ue*100+"%",We("pins").appendChild(ne),E(-2)});function P(){e.film!==null&&e.stop(),M=!1,d="",m=!1,T()}function D(N){switch(y=performance.now(),a.start(),N!=="mode"&&a.cue("select"),N){case"menu":case"map":N==="map"&&e.film!==null&&P(),N==="map"&&(e.photo=null),d=d===N?"":N,m=!1,S(),d==="map"&&(x=e.mark>=0?e.mark:H,l=null,A());break;case"back":d?d="":e.photo?e.photo=null:m?m=!1:e.film!==null?P():d="menu",S();break;case"mark":if(x===-2){E(H);break}e.mark=e.mark===x?-1:x,d="";break;case"go":e.jump(x,l),d="",S(),e.mark=-1,p((l||Kn[x])[0]);break;case"tour":if(e.film!==null&&!d){P();return}d="",m=!1,M=!1,S(),e.begin();break;case"pause":e.film!==null&&(M=!M);break;case"take":P();break;case"mode":e.film!==null&&P(),e.light=!e.light,a.cue("change");break;case"photo":e.film!==null&&P(),e.photo?e.photo=null:(e.fp=!1,m=!1,e.photo={yaw:e.look+e.orbitX,pitch:e.pitch+e.orbitY,dist:6*e.zoom,fov:49,hide:!1}),S();break;case"portrait":e.portrait();break;case"model":e.photo&&(e.photo.hide=!e.photo.hide);break;case"save":{let V=document.createElement("a");V.download="\u5251\u6E38-"+We("loc").textContent+"-"+Date.now()+".png",V.href=t.toDataURL("image/png"),V.click(),p("\u5DF2\u4FDD\u5B58\u7559\u5F71");break}case"audio":s.muted=!s.muted;break;case"auto":e.auto=!e.auto;break;case"quality":s.quality=(s.quality+1)%3,n(s.quality);break;case"shake":e.shake=s.shake=!s.shake;break;case"friend":e.paired=s.paired=!e.paired;break;case"fp":e.fp=!e.fp;break;case"music":s.music=!s.music;break;case"gold":e.found.size===8&&(e.gold=s.gold=!e.gold);break;case"hide":m=!m;break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>p("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break}T(),b()}document.querySelectorAll("[data-icon]").forEach(N=>N.innerHTML=ur(N.dataset.icon)),We("controls").innerHTML=(matchMedia("(pointer:coarse)").matches?_v:yv).map(([N,V])=>"<div><span>"+N+"</span><b>"+V+"</b></div>").join(""),We("volume").oninput=N=>{s.volume=+N.target.value,s.muted=!1,We("sound").innerHTML=ur("sound"),a.sync(),b()};let I=new WeakMap,L=new Map;document.addEventListener("pointerdown",N=>{if(N.pointerType!=="touch")return;let V=N.target.closest("button[data-act],button[data-index]");V&&L.set(N.pointerId,{el:V,x:N.clientX,y:N.clientY,time:N.timeStamp,id:N.pointerId})}),document.addEventListener("pointercancel",N=>L.delete(N.pointerId)),document.addEventListener("pointermove",N=>{let V=L.get(N.pointerId);V&&Math.hypot(V.x-N.clientX,V.y-N.clientY)>12&&L.delete(V.id)}),document.addEventListener("pointerup",N=>{let V=L.get(N.pointerId);if(L.delete(N.pointerId),!V||N.timeStamp-V.time>610||Math.hypot(V.x-N.clientX,V.y-N.clientY)>12)return;let ie=V.el;I.set(ie,V),setTimeout(()=>{V.delivered||I.get(ie)!==V||!ie.contains(document.elementFromPoint(V.x,V.y))||(V.replayed=!0,ie.click())},96)}),document.addEventListener("click",N=>{let V=N.target.closest("button"),ie=V&&I.get(V);if(ie&&N.isTrusted&&N.detail&&N.timeStamp-ie.time<1100&&N.pointerType!=="mouse"&&(!N.pointerId||N.pointerId===ie.id)){if(ie.replayed)return;ie.delivered=!0}V&&(V.blur(),V.dataset.act&&D(V.dataset.act),V.dataset.index!==void 0&&E(+V.dataset.index)),N.target===We("panel")&&D("back")});let O={KeyT:"tour",KeyM:"map",Escape:"back",KeyP:"photo",KeyF:"full",KeyK:"audio",KeyR:"auto",KeyE:"friend",KeyQ:"mode",KeyV:"fp",KeyH:"hide",KeyB:"pause"},z="KeyW KeyS KeyA KeyD Space ShiftLeft ShiftRight ControlLeft KeyC ArrowUp ArrowDown ArrowLeft ArrowRight".split(" ");window.addEventListener("keydown",N=>{let V=N.code;if(!(N.altKey||N.metaKey||N.ctrlKey&&V!=="ControlLeft")){if(V==="KeyL"&&!d&&e.film===null&&!e.photo){document.pointerLockElement?document.exitPointerLock():t.requestPointerLock?.()?.catch(()=>{});return}if(!(!z.includes(V)&&!O[V]&&V!=="Enter")&&(N.preventDefault(),!N.repeat&&(a.start(),!(d&&V!=="Escape"&&V!=="KeyM"&&V!=="KeyK")))){if(e.photo){V==="Enter"&&D("save"),["KeyP","KeyH","KeyK","Escape","KeyF","KeyM"].includes(V)&&D(O[V]),V==="KeyV"&&D("model"),V==="KeyQ"&&D("portrait");return}z.includes(V)?(e.film!==null&&P(),V==="KeyS"&&(e.auto=!1,Fi("auto",!0)),r.add(V)):O[V]&&D(O[V])}}}),window.addEventListener("keyup",N=>r.delete(N.code)),window.addEventListener("blur",S),document.addEventListener("visibilitychange",()=>{S(),document.hidden?a.suspend():a.resume()}),t.addEventListener("pointerdown",N=>{if(a.start(),y=performance.now(),e.film!==null){We("filmbar").classList.remove("hide");return}document.pointerLockElement!==t&&t.setPointerCapture(N.pointerId);let V=!e.photo&&!e.fp&&N.button===2;e.watch=V,e.recenter=!V&&!e.photo,v={id:N.pointerId,x:N.clientX,y:N.clientY,side:V},N.pointerType==="touch"&&(h.set(N.pointerId,v),c=f(),h.size>1&&!e.photo&&!e.fp&&(e.watch=!0,e.recenter=!1))}),window.addEventListener("pointermove",N=>{if(e.film!==null&&(y=performance.now(),We("filmbar").classList.remove("hide")),document.pointerLockElement===t){e.watch?e.swivel(N.movementX*.0048,-N.movementY*.0039):e.aim(N.movementX*.0026,-N.movementY*.0021);return}if(h.size>=2&&h.has(N.pointerId)){let V=h.get(N.pointerId);e.watch&&e.swivel((N.clientX-V.x)*.00421,(V.y-N.clientY)*.00348),V.x=N.clientX,V.y=N.clientY;let ie=f();ie>6&&c>6&&u(c/ie),c=ie;return}if(v&&v.id===N.pointerId){let V=N.pointerType==="touch"?.0056:.0038;v.side?e.swivel((N.clientX-v.x)*.00625,(v.y-N.clientY)*.00481):e.aim((N.clientX-v.x)*V,(v.y-N.clientY)*V*.82),v.x=N.clientX,v.y=N.clientY}if(_&&_.id===N.pointerId){let V=N.clientX-_.x,ie=N.clientY-_.y,ue=Math.max(37,Math.hypot(V,ie));o.x=V/ue,o.y=-ie/ue,We("joy").firstElementChild.style.transform="translate("+o.x*37+"px,"+-o.y*37+"px)"}});for(let N of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(N,V=>{h.delete(V.pointerId)&&h.size<2&&(e.watch=!1,c=0),v?.id===V.pointerId&&(v=h.values().next().value||null,e.watch=!1),_?.id===V.pointerId&&(_=null,o.x=o.y=0,We("joy").firstElementChild.style.transform=""),V.target.dataset?.hold&&r.delete(V.target.dataset.hold)});We("joy").onpointerdown=N=>{We("joy").setPointerCapture(N.pointerId),_={id:N.pointerId,x:N.clientX,y:N.clientY},a.start()},document.querySelectorAll("[data-hold]").forEach(N=>N.onpointerdown=V=>{a.start(),N.setPointerCapture(V.pointerId),r.add(N.dataset.hold)}),t.onwheel=N=>{u(Math.exp(tt(N.deltaY,-333,333)*92e-5))},t.oncontextmenu=N=>N.preventDefault(),t.ondblclick=N=>{N.button===0&&!e.photo&&e.film===null&&matchMedia("(pointer:fine)").matches&&t.requestPointerLock?.()?.catch(()=>{})};let X=0,F="",H=0,Z=0,se=10;for(let N=-72;N<144;N++){let V=N*20;F+='<i style="left:'+V+"px;height:"+(N%3===0?9:4)+'px"></i>',N%9===0&&(F+='<b style="left:'+V+'px">'+["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][(N/9+8)%8]+"</b>")}We("ticks").innerHTML=F,We("ticks").style.width="4320px";function le(N){let V=performance.now();if(a.update(e,N,!!d||M||!!e.photo),d||e.photo)return;if(e.burst<se&&e.burst<.08&&!M&&a.cue("dash"),se=e.burst,e.film!==null){let ne=Math.floor(e.film);Gt("time","00:"+String(Math.min(59,ne)).padStart(2,"0")+" / 01:00"),We("filmbar").firstElementChild.style.width=e.film/60*100+"%",We("filmbar").classList.toggle("hide",!M&&V-y>3100),e.film>=60&&(P(),p("\u81EA\u5728\u98DE\u884C"));return}let ie=0,ue=1e9;if(Kn.forEach((ne,ve)=>{let Ge=ah(e.p,ve);Ge<ue&&(ie=ve,ue=Ge),Ge<(ve===5?470:215)&&Math.abs(e.p.y-(ne[3]>0?ne[3]:i.ground(ne[1],ne[2])-ne[3]))<(ve===5?410:270)&&(e.found.has(ve)||(e.found.add(ve),b(),a.cue("visit"),p(e.found.size===8?"\u516B\u666F\u5DF2\u9F50 \xB7 \u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501":"\u5C71\u6CB3\u7559\u5370 \xB7 "+ne[0])),e.mark===ve&&(e.mark=-1))}),H=ie,Gt("loc",ie===4&&ue<850&&e.p.y>1100?"\u4E07\u4EDE\u96EA":e.p.y>1340?"\u5929\u5916\u5929":e.p.y>835?"\u6D41\u4E91\u95F4":ue>1950?"\u65E0\u6DAF\u5883":Kn[ie][0]),Gt("score",e.found.size+" / 8"),Gt("velocity",Math.round(e.speed)),Gt("elevation",Math.round(e.p.y)),We("meter").setAttribute("stroke-dasharray",15+85*tt(e.speed/196)+" 100"),X=(e.heading*180/Math.PI%360+360)%360,We("ticks").style.transform="translateX("+-4*X+"px)",e.speed>6&&(Z=V),We("hud").classList.toggle("flying",e.speed>6||Z>0&&V-Z<1450),Fi("guide",e.mark<0),e.mark>=0){let ne=Kn[e.mark],ve=Math.atan2(ne[1]-e.p.x,e.p.z-ne[2])-e.look,Ge=Math.atan2(Math.sin(ve),Math.cos(ve));We("guide").style.left=tt(50+Ge*44,10,90)+"%",We("guide").lastElementChild.textContent=ne[0]+" \xB7 "+Math.round(ah(e.p,e.mark))+" m"+(ne[3]>e.p.y+270?" \u2191":e.p.y>Math.max(0,ne[3])+380?" \u2193":"")}}return addEventListener("resize",()=>n(s.quality)),T(),n(s.quality),{keys:r,joy:o,ui:le,pref:s,get halt(){return M||!!d},get photo(){return!!e.photo}}}var Es=document.querySelector("#sky"),bl=document.querySelector("#load");async function Mv(){let{scene:i,fx:e,camera:t,resize:n,render:s}=xf(Es),r=await yf(b=>bl.textContent="\u6B63\u5728\u94FA\u5C55\u5C71\u6CB3\u3000"+Math.round(90*b)+"%"),o=bf(i,r),a=$c(),h=$c(!0);i.add(a.root,h.root);let c=Yf(i,r),u=td(i,r),f=Of(i,r),l=ld(r,a,h,t),d=oh(e),m=oh(e,!0),M=rh(e),g=fd(r,l,Es,n),x=performance.now(),y=!0,w=0,v=0;function _(b){let p=Math.min(.064,Math.max(0,(b-x)*.001));x=b;let S=g.pref.quality;if(!g.halt||Es.width!==w||Es.height!==v){(g.halt||y)&&(p=0),l.step(p,g.keys,g.joy);let T=l.clock,A=Math.min(1,l.speed/96);if(c(T,l.p,l.boost,l.v),y)for(let E=0;E<24;E++)u.update(T,0,t,S);u.update(T,p,t,S),f.update(T,p,t),o.update(T,p,t,S),d(T,p,a.root,t,l.flight,A,l.boost,a.root.visible,l.gold,l),m(T,p,h.root,t,l.flight,A,l.boost,h.root.visible,!1,l),M(l.p,a.root.quaternion,a.root.visible?l.burst:2,l,t),s(o,T,l.p,l.photo?0:l.boost,l.photo?0:l.pulse,l),w=Es.width,v=Es.height}g.ui(p),y&&(y=!1,bl.textContent="\u98CE\u8D77",document.getElementById("splash").style.opacity="0",setTimeout(()=>document.getElementById("splash").hidden=!0,770)),requestAnimationFrame(_)}requestAnimationFrame(_)}Es.addEventListener("webglcontextlost",i=>{i.preventDefault(),bl.textContent="\u56FE\u5F62\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";let e=document.getElementById("splash");e.hidden=!1,e.style.opacity=1});Mv().catch(i=>{console.error(i),bl.textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5"});})();
