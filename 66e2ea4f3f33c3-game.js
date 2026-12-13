(()=>{var ff=0,oh=1,df=2;var Lo=1,pf=2,Lr=3,Ci=0,Pn=1,lt=2,Gs=0,ws=1,Ri=2,ah=3,lh=4,mf=5;var Hs=100,gf=101,vf=102,xf=103,yf=104,_f=200,bf=201,Mf=202,wf=203,ch=204,hh=205,Sf=206,Tf=207,Af=208,Ef=209,Cf=210,Rf=211,If=212,Pf=213,Lf=214,Ua=0,za=1,ka=2,Mr=3,Oa=4,Ba=5,Va=6,Ga=7,Do=0,Df=1,Nf=2,Ii=0,uh=1,fh=2,dh=3,ph=4,mh=5,gh=6,vh=7;var xh=300,Ws=301,Dr=302,dl=303,pl=304,Vt=1e3,Mi=1001,ji=1002,rn=1003,Ff=1004;var No=1005;var ot=1006,ml=1007;var Gt=1008;var Mn=1009,yh=1010,_h=1011,Nr=1012,gl=1013,Ln=1014,On=1015,Dn=1016,vl=1017,xl=1018,qs=1020,bh=35902,Mh=35899,wh=1021,Sh=1022,dn=1023,Ji=1026,es=1027,pn=1028,yl=1029,Ss=1030,_l=1031;var bl=1033,Fo=33776,Uo=33777,zo=33778,ko=33779,Ml=35840,wl=35841,Sl=35842,Tl=35843,Al=36196,El=37492,Cl=37496,Rl=37488,Il=37489,Oo=37490,Pl=37491,Ll=37808,Dl=37809,Nl=37810,Fl=37811,Ul=37812,zl=37813,kl=37814,Ol=37815,Bl=37816,Vl=37817,Gl=37818,Hl=37819,Wl=37820,ql=37821,Xl=36492,Yl=36494,Zl=36495,$l=36283,jl=36284,Bo=36285,Jl=36286;var lo=2300,Ha=2301,Na=2302,Kc=2303,Qc=2400,eh=2401,th=2402;var Uf=3200;var Vo=0,zf=1,ts="",Jn="srgb",co="srgb-linear",ho="linear",yt="srgb";var Fa=7680;var kf=519,Of=512,Bf=513,Vf=514,Xs=515,Gf=516,Hf=517,Th=518,Ah=519,Eh=35044,Ts=35048,ns=35040;var Ch="300 es",si=2e3,wr=2001;function Sm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=uo("canvas");return i.style.display="block",i}var Nu={},Sr=null;function fo(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function qf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=qf(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=qf(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ro(...i){let e=i.join(" ");e in Nu||(Nu[e]=!0,We(...i))}function Xf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yf={[Ua]:Ua,[ka]:Va,[Oa]:Oa,[Mr]:Ba,[za]:za,[Va]:ka,[Ga]:Ga,[Ba]:Mr},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fu=1234567,oo=Math.PI/180,Tr=180/Math.PI;function As(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Rh(i,e){return(i%e+e)%e}function Am(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Em(i,e,t){return i!==e?(t-i)/(e-i):0}function ao(i,e,t){return(1-t)*i+t*e}function Cm(i,e,t,n){return ao(i,e,1-Math.exp(-t*n))}function Rm(i,e=1){return e-Math.abs(Rh(i,e*2)-e)}function Im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dm(i,e){return i+Math.random()*(e-i)}function Nm(i){return i*(.5-Math.random())}function Fm(i){i!==void 0&&(Fu=i);let e=Fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Um(i){return i*oo}function zm(i){return i*Tr}function km(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),l=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,h*f,h*l,a*c);break;case"YZY":i.set(h*l,a*u,h*f,a*c);break;case"ZXZ":i.set(h*f,h*l,a*u,a*c);break;case"XZX":i.set(a*u,h*m,h*d,a*c);break;case"YXY":i.set(h*d,a*u,h*m,a*c);break;case"ZYZ":i.set(h*m,h*d,a*u,a*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ph(i,e){if(e.constructor===Float32Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lh(i,e){if(e.constructor===Float32Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wn={DEG2RAD:oo,RAD2DEG:Tr,generateUUID:As,clamp:rt,euclideanModulo:Rh,mapLinear:Am,inverseLerp:Em,lerp:ao,damp:Cm,pingpong:Rm,smoothstep:Im,smootherstep:Pm,randInt:Lm,randFloat:Dm,randFloatSpread:Nm,seededRandom:Fm,degToRad:Um,radToDeg:zm,isPowerOfTwo:km,ceilPowerOfTwo:Om,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:Bm,normalize:Lh,denormalize:Ph},Be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],l=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||h!==l||c!==d||u!==m){let p=h*l+c*d+u*m+f*_;p<0&&(l=-l,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,h=h*g+l*a,c=c*g+d*a,u=u*g+m*a,f=f*g+_*a}else{h=h*g+l*a,c=c*g+d*a,u=u*g+m*a,f=f*g+_*a;let x=1/Math.sqrt(h*h+c*c+u*u+f*f);h*=x,c*=x,u*=x,f*=x}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o],l=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+h*d-c*l,e[t+1]=h*m+u*l+c*f-a*d,e[t+2]=c*m+u*d+a*l-h*f,e[t+3]=u*m-a*f-h*l-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),l=h(n/2),d=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=l*u*f+c*d*m,this._y=c*d*f-l*u*m,this._z=c*u*m+l*d*f,this._w=c*u*f-l*d*m;break;case"YXZ":this._x=l*u*f+c*d*m,this._y=c*d*f-l*u*m,this._z=c*u*m-l*d*f,this._w=c*u*f+l*d*m;break;case"ZXY":this._x=l*u*f-c*d*m,this._y=c*d*f+l*u*m,this._z=c*u*m+l*d*f,this._w=c*u*f-l*d*m;break;case"ZYX":this._x=l*u*f-c*d*m,this._y=c*d*f+l*u*m,this._z=c*u*m-l*d*f,this._w=c*u*f+l*d*m;break;case"YZX":this._x=l*u*f+c*d*m,this._y=c*d*f+l*u*m,this._z=c*u*m-l*d*f,this._w=c*u*f-l*d*m;break;case"XZY":this._x=l*u*f-c*d*m,this._y=c*d*f-l*u*m,this._z=c*u*m+l*d*f,this._w=c*u*f+l*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],c=t[2],u=t[6],f=t[10],l=n+a+f;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(u-h)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(h+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*h,this._y=s*u+o*h+r*a-n*c,this._z=r*u+o*c+n*h-s*a,this._w=o*u-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let h=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);h=Math.sin(h*c)/u,t=Math.sin(t*c)/u,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+h*c+o*f-a*u,this.y=n+h*u+a*c-r*f,this.z=s+h*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new k,Uu=new bn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c)}set(e,t,n,s,r,o,a,h,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],u=n[4],f=n[7],l=n[2],d=n[5],m=n[8],_=s[0],p=s[3],g=s[6],x=s[1],S=s[4],y=s[7],w=s[2],b=s[5],v=s[8];return r[0]=o*_+a*x+h*w,r[3]=o*p+a*S+h*b,r[6]=o*g+a*y+h*v,r[1]=c*_+u*x+f*w,r[4]=c*p+u*S+f*b,r[7]=c*g+u*y+f*v,r[2]=l*_+d*x+m*w,r[5]=l*p+d*S+m*b,r[8]=l*g+d*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],f=u*o-a*c,l=a*h-u*r,d=c*r-o*h,m=t*f+n*l+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=l*_,e[4]=(u*t-s*h)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*h-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-s*c,s*h,-s*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(e,t)),this}rotate(e){return ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-e)),this}translate(e,t){return ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new Je,zu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vm(){let i={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[co]:{primaries:e,whitePoint:n,transfer:ho,toXYZ:zu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:zu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var ft=Vm();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=uo("canvas")),ar.width=e.width,ar.height=e.height;let s=ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pc(s[o].image)):r.push(Pc(s[o]))}else r=Pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Hm=0,Lc=new k,qt=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=ot,o=Gt,a=dn,h=Mn,c=i.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=As(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ji:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ji:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=xh;qt.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],u=h[4],f=h[8],l=h[1],d=h[5],m=h[9],_=h[2],p=h[6],g=h[10];if(Math.abs(u-l)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+l)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,w=(g+1)/2,b=(u+l)/4,v=(f+_)/4,M=(m+p)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=v/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(l-u)*(l-u));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(f-_)/x,this.z=(l-u)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bt=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Er=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,h,c,u,f,l,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c,u,f,l,d,m,_,p)}set(e,t,n,s,r,o,a,h,c,u,f,l,d,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=h,g[2]=c,g[6]=u,g[10]=f,g[14]=l,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let l=o*u,d=o*f,m=a*u,_=a*f;t[0]=h*u,t[4]=-h*f,t[8]=c,t[1]=d+m*c,t[5]=l-_*c,t[9]=-a*h,t[2]=_-l*c,t[6]=m+d*c,t[10]=o*h}else if(e.order==="YXZ"){let l=h*u,d=h*f,m=c*u,_=c*f;t[0]=l+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=_+l*a,t[10]=o*h}else if(e.order==="ZXY"){let l=h*u,d=h*f,m=c*u,_=c*f;t[0]=l-_*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=_-l*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let l=o*u,d=o*f,m=a*u,_=a*f;t[0]=h*u,t[4]=m*c-d,t[8]=l*c+_,t[1]=h*f,t[5]=_*c+l,t[9]=d*c-m,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let l=o*h,d=o*c,m=a*h,_=a*c;t[0]=h*u,t[4]=_-l*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=l-_*f}else if(e.order==="XZY"){let l=o*h,d=o*c,m=a*h,_=a*c;t[0]=h*u,t[4]=-f,t[8]=c*u,t[1]=l*f+_,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=_*f+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,qm)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ps.crossVectors(n,$n),ps.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ps.crossVectors(n,$n)),ps.normalize(),ua.crossVectors($n,ps),s[0]=ps.x,s[4]=ua.x,s[8]=$n.x,s[1]=ps.y,s[5]=ua.y,s[9]=$n.y,s[2]=ps.z,s[6]=ua.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],u=n[1],f=n[5],l=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],S=n[7],y=n[11],w=n[15],b=s[0],v=s[4],M=s[8],T=s[12],E=s[1],A=s[5],I=s[9],R=s[13],C=s[2],D=s[6],U=s[10],F=s[14],B=s[3],N=s[7],V=s[11],W=s[15];return r[0]=o*b+a*E+h*C+c*B,r[4]=o*v+a*A+h*D+c*N,r[8]=o*M+a*I+h*U+c*V,r[12]=o*T+a*R+h*F+c*W,r[1]=u*b+f*E+l*C+d*B,r[5]=u*v+f*A+l*D+d*N,r[9]=u*M+f*I+l*U+d*V,r[13]=u*T+f*R+l*F+d*W,r[2]=m*b+_*E+p*C+g*B,r[6]=m*v+_*A+p*D+g*N,r[10]=m*M+_*I+p*U+g*V,r[14]=m*T+_*R+p*F+g*W,r[3]=x*b+S*E+y*C+w*B,r[7]=x*v+S*A+y*D+w*N,r[11]=x*M+S*I+y*U+w*V,r[15]=x*T+S*R+y*F+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],c=e[13],u=e[2],f=e[6],l=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],x=h*d-c*l,S=a*d-c*f,y=a*l-h*f,w=o*d-c*u,b=o*l-h*u,v=o*f-a*u;return t*(_*x-p*S+g*y)-n*(m*x-p*w+g*b)+s*(m*S-_*w+g*v)-r*(m*y-_*b+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],h=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*h)+s*(r*c-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],f=e[9],l=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],x=t*a-n*o,S=t*h-s*o,y=t*c-r*o,w=n*h-s*a,b=n*c-r*a,v=s*c-r*h,M=u*_-f*m,T=u*p-l*m,E=u*g-d*m,A=f*p-l*_,I=f*g-d*_,R=l*g-d*p,C=x*R-S*I+y*A+w*E-b*T+v*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=(a*R-h*I+c*A)*D,e[1]=(s*I-n*R-r*A)*D,e[2]=(_*v-p*b+g*w)*D,e[3]=(l*b-f*v-d*w)*D,e[4]=(h*E-o*R-c*T)*D,e[5]=(t*R-s*E+r*T)*D,e[6]=(p*y-m*v-g*S)*D,e[7]=(u*v-l*y+d*S)*D,e[8]=(o*I-a*E+c*M)*D,e[9]=(n*E-t*I-r*M)*D,e[10]=(m*b-_*y+g*x)*D,e[11]=(f*y-u*b-d*x)*D,e[12]=(a*T-o*A-h*M)*D,e[13]=(t*A-n*T+s*M)*D,e[14]=(_*S-m*w-p*x)*D,e[15]=(u*w-f*S+l*x)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,u*a+n,u*h-s*o,0,c*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,c=r+r,u=o+o,f=a+a,l=r*c,d=r*u,m=r*f,_=o*u,p=o*f,g=a*f,x=h*c,S=h*u,y=h*f,w=n.x,b=n.y,v=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+y)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(l+g))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(m+S)*v,s[9]=(p-x)*v,s[10]=(1-(l+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=lr.set(s[0],s[1],s[2]).length(),a=lr.set(s[4],s[5],s[6]).length(),h=lr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,u=1/a,f=1/h;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=h,this}makePerspective(e,t,n,s,r,o,a=si,h=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),l=(t+e)/(t-e),d=(n+s)/(n-s),m,_;if(h)m=r/(o-r),_=o*r/(o-r);else if(a===si)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===wr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si,h=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),l=-(t+e)/(t-e),d=-(n+s)/(n-s),m,_;if(h)m=1/(o-r),_=o/(o-r);else if(a===si)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===wr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=l,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new k,di=new et,Wm=new k(0,0,0),qm=new k(1,1,1),ps=new k,ua=new k,$n=new k,Ou=new et,Bu=new bn,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],u=s[9],f=s[2],l=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xm=0,Vu=new k,cr=new bn,Wi=new et,fa=new k,Qr=new k,Ym=new k,Zm=new bn,Gu=new k(1,0,0),Hu=new k(0,1,0),Wu=new k(0,0,1),qu={type:"added"},$m={type:"removed"},hr={type:"childadded",child:null},Dc={type:"childremoved",child:null},$t=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Si,n=new bn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Je}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Qr,fa,this.up):Wi.lookAt(fa,Qr,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Wi),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),hr.child=e,this.dispatchEvent(hr),hr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($m),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let f=h[c];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),l=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let h=[];for(let c in a){let u=a[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new k(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],l=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&l>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&l<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},da={h:0,s:0,l:0};function Nc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Rh(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nc(o,r,e+1/3),this.g=Nc(o,r,e),this.b=Nc(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){let n=Zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return ft.workingToColorSpace(_n.copy(this),e),Math.round(rt(_n.r*255,0,255))*65536+Math.round(rt(_n.g*255,0,255))*256+Math.round(rt(_n.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,u=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Jn){ft.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(da);let n=ao(ms.h,da.h,t),s=ao(ms.s,da.s,t),r=ao(ms.l,da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ke;ke.NAMES=Zf;var go=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rr=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new k,qi=new k,Fc=new k,Xi=new k,ur=new k,fr=new k,Xu=new k,Uc=new k,zc=new k,kc=new k,Oc=new Ze,Bc=new Ze,Vc=new Ze,ys=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),qi.subVectors(n,t),Fc.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(qi),h=pi.dot(Fc),c=qi.dot(qi),u=qi.dot(Fc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let l=1/f,d=(c*h-a*u)*l,m=(o*u-a*h)*l;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Xi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Xi.x),h.addScaledVector(o,Xi.y),h.addScaledVector(a,Xi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Oc.setScalar(0),Bc.setScalar(0),Vc.setScalar(0),Oc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oc,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),qi.subVectors(e,t),pi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),pi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),fr.subVectors(r,n),Uc.subVectors(e,n);let h=ur.dot(Uc),c=fr.dot(Uc);if(h<=0&&c<=0)return t.copy(n);zc.subVectors(e,s);let u=ur.dot(zc),f=fr.dot(zc);if(u>=0&&f<=u)return t.copy(s);let l=h*f-u*c;if(l<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),t.copy(n).addScaledVector(ur,o);kc.subVectors(e,r);let d=ur.dot(kc),m=fr.dot(kc);if(m>=0&&d<=m)return t.copy(r);let _=d*c-h*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(fr,a);let p=u*m-d*f;if(p<=0&&f-u>=0&&d-m>=0)return Xu.subVectors(r,s),a=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(Xu,a);let g=1/(p+_+l);return o=_*g,a=l*g,t.copy(n).addScaledVector(ur,o).addScaledVector(fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},on=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),ma.subVectors(this.max,eo),dr.subVectors(e.a,eo),pr.subVectors(e.b,eo),mr.subVectors(e.c,eo),gs.subVectors(pr,dr),vs.subVectors(mr,pr),ks.subVectors(dr,mr);let t=[0,-gs.z,gs.y,0,-vs.z,vs.y,0,-ks.z,ks.y,gs.z,0,-gs.x,vs.z,0,-vs.x,ks.z,0,-ks.x,-gs.y,gs.x,0,-vs.y,vs.x,0,-ks.y,ks.x,0];return!Gc(t,dr,pr,mr,ma)||(t=[1,0,0,0,1,0,0,0,1],!Gc(t,dr,pr,mr,ma))?!1:(ga.crossVectors(gs,vs),t=[ga.x,ga.y,ga.z],Gc(t,dr,pr,mr,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new k,new k,new k,new k,new k,new k,new k,new k],mi=new k,pa=new on,dr=new k,pr=new k,mr=new k,gs=new k,vs=new k,ks=new k,eo=new k,ma=new k,ga=new k,Os=new k;function Gc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),h=e.dot(Os),c=t.dot(Os),u=n.dot(Os);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>a)return!1}return!0}var Wt=new k,va=new Be,Jm=0,Zt=class extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ph(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lh(e,this.array)}};var vo=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Km=new on,to=new k,Hc=new k,Kn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Km.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(Hc)),this.expandByPoint(to.copy(e.center).sub(Hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qm=0,ii=new et,Wc=new $t,gr=new k,jn=new on,no=new on,sn=new k,pt=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sm(e)?xo:vo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(jn.min,no.min),jn.expandByPoint(sn),sn.addVectors(jn.max,no.max),jn.expandByPoint(sn)):(jn.expandByPoint(no.min),jn.expandByPoint(no.max))}jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),h&&(gr.fromBufferAttribute(e,c),sn.add(gr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new k,h[T]=new k;let u=new k,f=new k,l=new k,d=new Be,m=new Be,_=new Be,p=new k,g=new k;function x(T,E,A){c[T]=c[E]=c[A]=1,u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,E),l.fromBufferAttribute(n,A),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,A),f.sub(u),l.sub(u),m.sub(d),_.sub(d);let I=1/(m.x*_.y-_.x*m.y);isFinite(I)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(l,-m.y).multiplyScalar(I),g.copy(l).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(I),a[T].add(p),a[E].add(p),a[A].add(p),h[T].add(g),h[E].add(g),h[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,E=S.length;T<E;++T){let A=S[T],I=A.start,R=A.count;for(let C=I,D=I+R;C<D;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new k,w=new k,b=new k,v=new k;function M(T){b.fromBufferAttribute(s,T),v.copy(b);let E=a[T];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),w.crossVectors(v,E);let I=w.dot(h[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,I)}for(let T=0,E=n.count;T<E;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let s=new k,r=new k,o=new k,a=new k,h=new k,c=new k,u=new k,f=new k;if(e)for(let l=0,d=e.count;l<d;l+=3){let m=e.getX(l+0),_=e.getX(l+1),p=e.getX(l+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),h.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let l=0,d=t.count;l<d;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),o.fromBufferAttribute(t,l+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(l+0,u.x,u.y,u.z),n.setXYZ(l+1,u.x,u.y,u.z),n.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,h){let c=a.array,u=a.itemSize,f=a.normalized,l=new c.constructor(h.length*u),d=0,m=0;for(let _=0,p=h.length;_<p;_++){a.isInterleavedBufferAttribute?d=h[_]*a.data.stride+a.offset:d=h[_]*u;for(let g=0;g<u;g++)l[m++]=c[d++]}return new Zt(l,u,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=e(h,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let l=c[u],d=e(l,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let f=0,l=c.length;f<l;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let l=0,d=f.length;l<d;l++)u.push(f[l].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=As()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new k,Xt=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ph(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lh(e,this.data.array)}},qc=new k,e0=new k,t0=new Je,gi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qc.subVectors(n,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t0.getNormalMatrix(e),s=this.coplanarPoint(qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n0=0,Ti=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=As(),this.name="",this.type="Material",this.blending=ws,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=hh,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new k,Xc=new k,xa=new k,ya=new k,yo=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(Xc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=ya.dot(this.direction),h=-ya.dot(xa),c=ya.lengthSq(),u=Math.abs(1-o*o),f,l,d,m;if(u>0)if(f=o*h-a,l=o*a-h,m=r*u,f>=0)if(l>=-m)if(l<=m){let _=1/u;f*=_,l*=_,d=f*(f+o*l+2*a)+l*(o*f+l+2*h)+c}else l=r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;else l=-r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;else l<=-m?(f=Math.max(0,-(-o*r+a)),l=f>0?-r:Math.min(Math.max(-r,-h),r),d=-f*f+l*(l+2*h)+c):l<=m?(f=0,l=Math.min(Math.max(-r,-h),r),d=l*(l+2*h)+c):(f=Math.max(0,-(o*r+a)),l=f>0?r:Math.min(Math.max(-r,-h),r),d=-f*f+l*(l+2*h)+c);else l=o>0?-r:r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xc).addScaledVector(xa,l),d}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,l=this.origin;return c>=0?(n=(e.min.x-l.x)*c,s=(e.max.x-l.x)*c):(n=(e.max.x-l.x)*c,s=(e.min.x-l.x)*c),u>=0?(r=(e.min.y-l.y)*u,o=(e.max.y-l.y)*u):(r=(e.max.y-l.y)*u,o=(e.min.y-l.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-l.z)*f,h=(e.max.z-l.z)*f):(a=(e.max.z-l.z)*f,h=(e.min.z-l.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,h=a.x,c=a.y,u=a.z,f=e.x-o.x,l=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(h),w=Math.abs(c),b=Math.abs(u),v,M,T,E,A,I,R,C,D,U,F,B;if(y>=w&&y>=b?(T=h,I=f,D=m,B=g,h>=0?(v=c,M=u,E=l,A=d,R=_,C=p,U=x,F=S):(v=u,M=c,E=d,A=l,R=p,C=_,U=S,F=x)):w>=b?(T=c,I=l,D=_,B=x,c>=0?(v=u,M=h,E=d,A=f,R=p,C=m,U=S,F=g):(v=h,M=u,E=f,A=d,R=m,C=p,U=g,F=S)):(T=u,I=d,D=p,B=S,u>=0?(v=h,M=c,E=f,A=l,R=m,C=_,U=g,F=x):(v=c,M=h,E=l,A=f,R=_,C=m,U=x,F=g)),T===0)return null;let N=v/T,V=M/T,W=1/T,ee=E-N*I,ae=A-V*I,Y=R-N*D,se=C-V*D,X=U-N*B,Q=F-V*B,ne=X*se-Q*Y,he=ee*Q-ae*X,ge=Y*ae-se*ee;if(s){if(ne<0||he<0||ge<0)return null}else if((ne<0||he<0||ge<0)&&(ne>0||he>0||ge>0))return null;let O=ne+he+ge;if(O===0)return null;let Z=W*(ne*I+he*D+ge*B);return(O>0?Z<0:Z>0)?null:this.at(Z/O,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ya=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zu=new et,Bs=new yo,_a=new Kn,$u=new k,ba=new k,Ma=new k,wa=new k,Yc=new k,Sa=new k,ju=new k,Ta=new k,qe=class extends $t{constructor(e=new pt,t=new Ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=a[h],f=r[h];u!==0&&(Yc.fromBufferAttribute(f,e),o?Sa.addScaledVector(Yc,u):Sa.addScaledVector(Yc.sub(t),u))}t.add(Sa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(_a.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(_a,$u)===null||Bs.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Zu.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,l=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=l.length;m<_;m++){let p=l[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,w=S;y<w;y+=3){let b=a.getX(y),v=a.getX(y+1),M=a.getX(y+2);s=Aa(this,g,e,n,c,u,f,b,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=a.getX(p),S=a.getX(p+1),y=a.getX(p+2);s=Aa(this,o,e,n,c,u,f,x,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,_=l.length;m<_;m++){let p=l[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(h.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,w=S;y<w;y+=3){let b=y,v=y+1,M=y+2;s=Aa(this,g,e,n,c,u,f,b,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=p,S=p+1,y=p+2;s=Aa(this,o,e,n,c,u,f,x,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function i0(i,e,t,n,s,r,o,a){let h;if(e.side===Pn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Ci,a),h===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function Aa(i,e,t,n,s,r,o,a,h,c){i.getVertexPosition(a,ba),i.getVertexPosition(h,Ma),i.getVertexPosition(c,wa);let u=i0(i,e,t,n,ba,Ma,wa,ju);if(u){let f=new k;ys.getBarycoord(ju,ba,Ma,wa,f),s&&(u.uv=ys.getInterpolatedAttribute(s,a,h,c,f,new Be)),r&&(u.uv1=ys.getInterpolatedAttribute(r,a,h,c,f,new Be)),o&&(u.normal=ys.getInterpolatedAttribute(o,a,h,c,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let l={a,b:h,c,normal:new k,materialIndex:0};ys.getNormal(ba,Ma,wa,l.normal),u.face=l,u.barycoord=f}return u}var Dt=class extends qt{constructor(e=null,t=1,n=1,s,r,o,a,h,c=rn,u=rn,f,l){super(null,o,a,h,c,u,s,r,f,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends Zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new et,Ju=new et,Ea=[],Ku=new on,s0=new et,io=new qe,so=new Kn,Ai=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),Ku.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(Ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),so.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Ju.multiplyMatrices(n,vr),io.matrixWorld=Ju,io.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){let h=Ea[o];h.instanceId=r,h.object=this,t.push(h)}Ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dt(new Float32Array(s*this.count),s,this.count,pn,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=a,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vs=new Kn,r0=new Be(.5,.5),Ca=new k,Ei=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],c=r[3],u=r[4],f=r[5],l=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,g-m,w-x).normalize(),s[1].setComponents(c+o,d+u,g+m,w+x).normalize(),s[2].setComponents(c+a,d+f,g+_,w+S).normalize(),s[3].setComponents(c-a,d-f,g-_,w-S).normalize(),n)s[4].setComponents(h,l,p,y).normalize(),s[5].setComponents(c-h,d-l,g-p,w-y).normalize();else if(s[4].setComponents(c-h,d-l,g-p,w-y).normalize(),t===si)s[5].setComponents(c+h,d+l,g+p,w+y).normalize();else if(t===wr)s[5].setComponents(h,l,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=r0.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new et,Za=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Qu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $a=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ef=new et,nh=new yo,Ra=new Kn,Ia=new k,_o=class extends $t{constructor(e=new pt,t=new $a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;ef.copy(s).invert(),nh.copy(e.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,f=n.attributes.position;if(c!==null){let l=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=l,_=d;m<_;m++){let p=c.getX(m);Ia.fromBufferAttribute(f,p),tf(Ia,p,h,s,e,t,this)}}else{let l=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=l,_=d;m<_;m++)Ia.fromBufferAttribute(f,m),tf(Ia,m,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tf(i,e,t,n,s,r,o){let a=nh.distanceSqToPoint(i);if(a<t){let h=new k;nh.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bo=class extends qt{constructor(e=[],t=Ws,n,s,r,o,a,h,c,u){super(e,t,n,s,r,o,a,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var fn=class extends qt{constructor(e,t,n=Ln,s,r,o,a=rn,h=rn,c,u=Ji,f=1){if(u!==Ji&&u!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:f};super(l,s,r,o,a,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mo=class extends fn{constructor(e,t=Ln,n=Ws,s,r,o=rn,a=rn,h,c=Ji){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,h,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wo=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ir=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],f=[],l=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function m(_,p,g,x,S,y,w,b,v,M,T){let E=y/v,A=w/M,I=y/2,R=w/2,C=b/2,D=v+1,U=M+1,F=0,B=0,N=new k;for(let V=0;V<U;V++){let W=V*A-R;for(let ee=0;ee<D;ee++){let ae=ee*E-I;N[_]=ae*x,N[p]=W*S,N[g]=C,c.push(N.x,N.y,N.z),N[_]=0,N[p]=0,N[g]=b>0?1:-1,u.push(N.x,N.y,N.z),f.push(ee/v),f.push(1-V/M),F+=1}}for(let V=0;V<M;V++)for(let W=0;W<v;W++){let ee=l+W+D*V,ae=l+W+D*(V+1),Y=l+(W+1)+D*(V+1),se=l+(W+1)+D*V;h.push(ee,ae,se),h.push(ae,Y,se),B+=6}a.addGroup(d,B,T),d+=B,l+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ja=class i extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new k,y=new k,w=new k;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],y),d(t[b+2],w),h(S,y,w,x)}function h(x,S,y,w){let b=w+1,v=[];for(let M=0;M<=b;M++){v[M]=[];let T=x.clone().lerp(y,M/b),E=S.clone().lerp(y,M/b),A=b-M;for(let I=0;I<=A;I++)I===0&&M===b?v[M][I]=T:v[M][I]=T.clone().lerp(E,I/A)}for(let M=0;M<b;M++)for(let T=0;T<2*(b-M)-1;T++){let E=Math.floor(T/2);T%2===0?(l(v[M][E+1]),l(v[M+1][E]),l(v[M][E])):(l(v[M][E+1]),l(v[M+1][E+1]),l(v[M+1][E]))}}function c(x){let S=new k;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let x=new k;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=p(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(y,1-w)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){let S=o[x+0],y=o[x+2],w=o[x+4],b=Math.max(S,y,w),v=Math.min(S,y,w);b>.9&&v<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function l(x){r.push(x.x,x.y,x.z)}function d(x,S){let y=x*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function m(){let x=new k,S=new k,y=new k,w=new k,b=new Be,v=new Be,M=new Be;for(let T=0,E=0;T<r.length;T+=9,E+=6){x.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(o[E+0],o[E+1]),v.set(o[E+2],o[E+3]),M.set(o[E+4],o[E+5]),w.copy(x).add(S).add(y).divideScalar(3);let A=p(w);_(b,E+0,x,A),_(v,E+2,S,A),_(M,E+4,y,A)}}function _(x,S,y,w){w<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ja=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],l=n[s+1]-u,d=(o-u)/l;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Be:new k);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,h=new et;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),l=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),l<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Dh(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,u,f){let l=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(h-o)/(u+f)+(h-a)/f;l*=u,d*=u,s(o,a,l,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var nf=new k,sf=new k,Zc=new Dh,$c=new Dh,jc=new Dh,Ki=class extends Ja{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(sf.subVectors(s[0],s[1]).add(s[0]),c=sf);let f=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(l),d),p=Math.pow(l.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Zc.initNonuniformCatmullRom(c.x,f.x,l.x,u.x,m,_,p),$c.initNonuniformCatmullRom(c.y,f.y,l.y,u.y,m,_,p),jc.initNonuniformCatmullRom(c.z,f.z,l.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,f.x,l.x,u.x,this.tension),$c.initCatmullRom(c.y,f.y,l.y,u.y,this.tension),jc.initCatmullRom(c.z,f.z,l.z,u.z,this.tension));return n.set(Zc.calc(h),$c.calc(h),jc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var So=class i extends ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Mt=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),c=a+1,u=h+1,f=e/a,l=t/h,d=[],m=[],_=[],p=[];for(let g=0;g<u;g++){let x=g*l-o;for(let S=0;S<c;S++){let y=S*f-r;m.push(y,-x,0),_.push(0,0,1),p.push(S/a),p.push(1-g/h)}}for(let g=0;g<h;g++)for(let x=0;x<a;x++){let S=x+c*g,y=x+c*(g+1),w=x+1+c*(g+1),b=x+1+c*g;d.push(S,y,b),d.push(y,w,b)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(rf(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(rf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var $f={clone:Ys,merge:Sn},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends Xe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var To=class extends Ti{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Do,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ao=class extends Ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Do,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qa=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=e,a=2*t-n;break;case th:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case eh:o=e,h=2*n-t;break;case th:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this._offsetPrev,f=this._offsetNext,l=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,p=_*m,g=-l*p+2*l*_-l*m,x=(1+l)*p+(-1.5-2*l)*_+(-.5+l)*m+1,S=(-1-d)*p+(1.5+d)*_+.5*m,y=d*p-d*_;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+x*o[c+w]+S*o[h+w]+y*o[f+w];return r}},nl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=(n-t)/(s-t),f=1-u;for(let l=0;l!==a;++l)r[l]=o[c+l]*f+o[h+l]*u;return r}},il=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends _s{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[h+p]*m;return r}let l=a*2,d=e-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[h+m],g=d*l+m*2,x=f[g],S=f[g+1],y=e*l+m*2,w=u[y],b=u[y+1],v=h0(n,t,x,w,s);r[m]=jf(v,_,S,b,p)}return r}};function jf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function c0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function h0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=jf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let h=c0(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break;case Kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){$e("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){$e("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&Tm(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)h=!0;else{let f=a*n,l=f-n,d=f+n;for(let m=0;m!==n;++m){let _=t[f+m];if(_!==t[l+m]||_!==t[d+m]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*n,l=o*n;for(let d=0;d!==n;++d)t[l+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function of(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function af(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Ha;var bs=class extends Qn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=lo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="color";var ol=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="number";var al=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,h);return r}},Eo=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Qn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=lo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,l=c.length;f<l;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new cl,hl=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ro=class extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jc=new et,lf=new k,cf=new k,ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(lf),cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===wr||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},La=new k,Da=new bn,bi=new k,Io=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Da,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(La,Da,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new k,hf=new Be,uf=new Be,un=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,hf,uf),t.subVectors(uf,hf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qi=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ih=class extends ul{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var jt=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yr=-90,_r=1,Pr=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(yr,_r,e,t);s.layers=this.layers,this.add(s);let r=new un(yr,_r,e,t);r.layers=this.layers,this.add(r);let o=new un(yr,_r,e,t);o.layers=this.layers,this.add(o);let a=new un(yr,_r,e,t);a.layers=this.layers,this.add(a);let h=new un(yr,_r,e,t);h.layers=this.layers,this.add(h);let c=new un(yr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,u]=this.children,f=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,l,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",u0=new RegExp("["+Fh+"]","g"),Uh="[^"+Fh+"]",f0="[^"+Fh.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",Uh),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),v0=new RegExp("^"+d0+p0+m0+g0+"$"),x0=["material","materials","bones","map"],sh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=v0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=sh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e3=new Float32Array(1);var In=class extends Xa{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var rh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zh(i,e,t,n){let s=y0(n);switch(t){case wh:return i*e;case pn:return i*e/s.components*s.byteLength;case yl:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case Sh:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Fo:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:case Tl:return Math.max(i,16)*Math.max(e,8)/4;case Ml:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Al:case El:case Rl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Oo:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case Mn:case yh:return{byteLength:1,components:1};case Nr:case _h:case Dn:return{byteLength:2,components:1};case vl:case xl:return{byteLength:2,components:4};case Ln:case gl:case On:return{byteLength:4,components:1};case bh:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function b0(i){let e=new WeakMap;function t(a,h){let c=a.array,u=a.usage,f=c.byteLength,l=i.createBuffer();i.bindBuffer(h,l),i.bufferData(h,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:l,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let l=0;for(let d=1;d<f.length;d++){let m=f[l],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++l,f[l]=_)}f.length=l+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x1=`PhysicalMaterial material;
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
#endif`,y1=`uniform sampler2D dfgLUT;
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
}`,_1=`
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F1=`#if defined( USE_MORPHCOLORS )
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
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`#ifdef USE_MORPHTARGETS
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
#endif`,k1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:M0,alphahash_pars_fragment:w0,alphamap_fragment:S0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:E0,aomap_fragment:C0,aomap_pars_fragment:R0,batching_pars_vertex:I0,batching_vertex:P0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:U0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:B0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:H0,color_vertex:W0,common:q0,defaultnormal_vertex:X0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:$0,emissivemap_pars_fragment:j0,colorspace_fragment:J0,colorspace_pars_fragment:K0,envmap_fragment:Q0,envmap_common_pars_fragment:e1,envmap_pars_fragment:t1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:r1,fog_fragment:o1,fog_pars_fragment:a1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:u1,lights_pars_begin:f1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:v1,lights_physical_fragment:x1,lights_physical_pars_fragment:y1,lights_fragment_begin:_1,lights_fragment_maps:b1,lights_fragment_end:M1,lightprobes_pars_fragment:w1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:E1,map_fragment:C1,map_pars_fragment:R1,map_particle_fragment:I1,map_particle_pars_fragment:P1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:D1,morphinstance_vertex:N1,morphcolor_vertex:F1,morphnormal_vertex:U1,morphtarget_pars_vertex:z1,morphtarget_vertex:k1,normal_fragment_begin:O1,normal_fragment_maps:B1,normal_pars_fragment:V1,normal_pars_vertex:G1,normal_vertex:H1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:q1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:$1,packing:j1,premultiplied_alpha_fragment:J1,project_vertex:K1,dithering_fragment:Q1,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:vg,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:_g,background_vert:bg,background_frag:Mg,backgroundCube_vert:wg,backgroundCube_frag:Sg,cube_vert:Tg,cube_frag:Ag,depth_vert:Eg,depth_frag:Cg,distance_vert:Rg,distance_frag:Ig,equirect_vert:Pg,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Ug,meshlambert_vert:zg,meshlambert_frag:kg,meshmatcap_vert:Og,meshmatcap_frag:Bg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Hg,meshphong_frag:Wg,meshphysical_vert:qg,meshphysical_frag:Xg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:$g,points_frag:jg,shadow_vert:Jg,shadow_frag:Kg,sprite_vert:Qg,sprite_frag:ev},Ee={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Li={basic:{uniforms:Sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Sn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Sn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Sn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Sn([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Sn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Sn([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Sn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Sn([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Sn([Ee.common,Ee.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Sn([Ee.lights,Ee.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Li.physical={uniforms:Sn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ql={r:0,b:0,g:0},tv=new et,_d=new Je;_d.set(-1,0,0,0,1,0,0,0,1);function nv(i,e,t,n,s,r){let o=new ke(0),a=s===!0?0:1,h,c,u=null,f=0,l=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=e.get(S,y)}return S}function m(x){let S=!1,y=d(x);y===null?p(o,a):y&&y.isColor&&(p(y,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new qe(new Ir(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Ys(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=ft.getTransfer(y.colorSpace)!==yt,(u!==y||f!==y.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,l=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new qe(new Mt(2,2),new Xe({name:"BackgroundMaterial",uniforms:Ys(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=ft.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,l=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function p(x,S){x.getRGB(Ql,Nh(i)),t.buffers.color.setClear(Ql.r,Ql.g,Ql.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:_,dispose:g}}function iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(A,I,R,C,D){let U=!1,F=f(A,C,R,I);r!==F&&(r=F,c(r.object)),U=d(A,C,R,D),U&&m(A,C,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(A,I,R,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function h(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function f(A,I,R,C){let D=C.wireframe===!0,U=n[I.id];U===void 0&&(U={},n[I.id]=U);let F=A.isInstancedMesh===!0?A.id:0,B=U[F];B===void 0&&(B={},U[F]=B);let N=B[R.id];N===void 0&&(N={},B[R.id]=N);let V=N[D];return V===void 0&&(V=l(h()),N[D]=V),V}function l(A){let I=[],R=[],C=[];for(let D=0;D<t;D++)I[D]=0,R[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:C,object:A,attributes:{},index:null}}function d(A,I,R,C){let D=r.attributes,U=I.attributes,F=0,B=R.getAttributes();for(let N in B)if(B[N].location>=0){let W=D[N],ee=U[N];if(ee===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&(ee=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&(ee=A.instanceColor)),W===void 0||W.attribute!==ee||ee&&W.data!==ee.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function m(A,I,R,C){let D={},U=I.attributes,F=0,B=R.getAttributes();for(let N in B)if(B[N].location>=0){let W=U[N];W===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&(W=A.instanceColor));let ee={};ee.attribute=W,W&&W.data&&(ee.data=W.data),D[N]=ee,F++}r.attributes=D,r.attributesNum=F,r.index=C}function _(){let A=r.newAttributes;for(let I=0,R=A.length;I<R;I++)A[I]=0}function p(A){g(A,0)}function g(A,I){let R=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;R[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),D[A]!==I&&(i.vertexAttribDivisor(A,I),D[A]=I)}function x(){let A=r.newAttributes,I=r.enabledAttributes;for(let R=0,C=I.length;R<C;R++)I[R]!==A[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function S(A,I,R,C,D,U,F){F===!0?i.vertexAttribIPointer(A,I,R,D,U):i.vertexAttribPointer(A,I,R,C,D,U)}function y(A,I,R,C){_();let D=C.attributes,U=R.getAttributes(),F=I.defaultAttributeValues;for(let B in U){let N=U[B];if(N.location>=0){let V=D[B];if(V===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){let W=V.normalized,ee=V.itemSize,ae=e.get(V);if(ae===void 0)continue;let Y=ae.buffer,se=ae.type,X=ae.bytesPerElement,Q=se===i.INT||se===i.UNSIGNED_INT||V.gpuType===gl;if(V.isInterleavedBufferAttribute){let ne=V.data,he=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ge=V.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let O=0;O<N.locationSize;O++)g(N.location+O,ne.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let O=0;O<N.locationSize;O++)p(N.location+O);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let O=0;O<N.locationSize;O++)S(N.location+O,ee/N.locationSize,se,W,he*X,(ge+ee/N.locationSize*O)*X,Q)}else{if(V.isInstancedBufferAttribute){for(let ne=0;ne<N.locationSize;ne++)g(N.location+ne,V.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ne=0;ne<N.locationSize;ne++)p(N.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ne=0;ne<N.locationSize;ne++)S(N.location+ne,ee/N.locationSize,se,W,ee*X,ee/N.locationSize*ne*X,Q)}}else if(F!==void 0){let W=F[B];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}x()}function w(){T();for(let A in n){let I=n[A];for(let R in I){let C=I[R];for(let D in C){let U=C[D];for(let F in U)u(U[F].object),delete U[F];delete C[D]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let R in I){let C=I[R];for(let D in C){let U=C[D];for(let F in U)u(U[F].object),delete U[F];delete C[D]}}delete n[A.id]}function v(A){for(let I in n){let R=n[I];for(let C in R){let D=R[C];if(D[A.id]===void 0)continue;let U=D[A.id];for(let F in U)u(U[F].object),delete U[F];delete D[A.id]}}}function M(A){for(let I in n){let R=n[I],C=A.isInstancedMesh===!0?A.id:0,D=R[C];if(D!==void 0){for(let U in D){let F=D[U];for(let B in F)u(F[B].object),delete F[B];delete D[U]}delete R[C],Object.keys(R).length===0&&delete n[I]}}}function T(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function sv(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function a(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let l=0;for(let d=0;d<u;d++)l+=c[d];t.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==dn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Mn&&v!==On&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=h(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:b}}function ov(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gi,a=new Je,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,l){let d=f.length!==0||l||n!==0||s;return s=l,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,l){t=u(f,l,0)},this.setState=function(f,l,d){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let x=r?0:n,S=x*4,y=g.clippingState||null;h.value=y,y=u(m,l,S,d);for(let w=0;w!==S;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,l,d,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=h.value,m!==!0||p===null){let g=d+_*4,x=l.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,y=d;S!==_;++S,y+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}h.value=p,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Wo=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ir(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Gs});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===Gt&&(t.minFilter=ot),new Pr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Kf=256,av=3,lv=20,bd=256,Md=16,cv=3,hv=new k,uv=new ke,tc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new qe(new Ir(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=hv}=r,h=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,l=h.autoClearColor,d=h.autoClearDepth,m=h.autoClearStencil,_=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,_===null&&(e.background=h.getClearColor(uv));let p=new Pr(n,s,u);return p.position.copy(a),p.update(h,e),h.autoClear=f,h.autoClearColor=l,h.autoClearDepth=d,h.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kf,Ih(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===Dr?this._setSize(e.image.length===0?Kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qf(e,!1,!1),n=Math.log2(e)-av;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ws||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fv(),this._integrationMaterial=dv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Md);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-cv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let h=a>0?Math.log2(t)+.5*Math.log2(6/(bd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Qf(i,e,t){return new Wo(i,{minFilter:Gt,generateMipmaps:e,type:Dn,colorSpace:co,depthBuffer:t})}function qo(i,e,t){return new Xe({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Pn,blending:Gs,depthTest:!1,depthWrite:!1})}function fv(){return qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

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
	`)}function dv(){return qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function pv(){return qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lv}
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
	`)}function ed(){return qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(){return qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,d=!1){return l==null?null:d?o(l):r(l)}function r(l){if(l&&l.isTexture){let d=l.mapping;if(d===dl||d===pl)if(e.has(l)){let m=e.get(l).texture;return a(m,l.mapping)}else{let m=l.image;if(m&&m.height>0){let _=new Wo(m.height);return _.fromEquirectangularTexture(i,l),e.set(l,_),l.addEventListener("dispose",c),a(_.texture,l.mapping)}else return null}}return l}function o(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let d=l.mapping,m=d===dl||d===pl,_=d===Ws||d===Dr;if(m||_){let p=t.get(l),g=p!==void 0?p.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==g)return n===null&&(n=new tc(i)),p=m?n.fromEquirectangular(l,p):n.fromCubemap(l,p),p.texture.pmremVersion=l.pmremVersion,t.set(l,p),p.texture;if(p!==void 0)return p.texture;{let x=l.image;return m&&x&&x.height>0||_&&x&&h(x)?(n===null&&(n=new tc(i)),p=m?n.fromEquirectangular(l):n.fromCubemap(l),p.texture.pmremVersion=l.pmremVersion,t.set(l,p),l.addEventListener("dispose",u),p.texture):null}}}return l}function a(l,d){return d===dl?l.mapping=Ws:d===pl&&(l.mapping=Dr),l}function h(l){let d=0,m=6;for(let _=0;_<m;_++)l[_]!==void 0&&d++;return d===m}function c(l){let d=l.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(l){let d=l.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ro("WebGLRenderer: "+n+" extension not supported."),s}}}function vv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){h(m.target)}function h(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function f(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,S=p.count>=65535?xo:vo,y=new S(Math.ceil(x/3)*6,1),w=y.array;if(_!==null){let v=_.array;g=_.version;for(let M=0,T=0;M<x;M+=3){let E=v[M+0],A=v[M+1],I=v[M+2];w[T++]=E,w[T++]=A,w[T++]=A,w[T++]=I,w[T++]=I,w[T++]=E}}else{g=p.version;for(let v=0,M=0;v<x;v+=3){let T=v+0,E=v+1,A=v+2;w[M++]=T,w[M++]=E,w[M++]=E,w[M++]=A,w[M++]=A,w[M++]=T}}y.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,y)}function l(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&h(_)}}return{get:c,update:u,getWireframeAttribute:l,dispose:d}}function xv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,l){i.drawElements(n,l,r,f*o),t.update(l,n,1)}function c(f,l,d){d!==0&&(i.drawElementsInstanced(n,l,r,f*o,d),t.update(l,n,d))}function u(f,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,f,0,d);let _=0;for(let p=0;p<d;p++)_+=l[p];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=u}function yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,e,t){let n=new WeakMap,s=new Ze;function r(o,a,h){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,l=n.get(a);if(l===void 0||l.count!==f){let T=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",T)};l!==void 0&&l.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*f),v=new po(b,y,w,f);v.type=On,v.needsUpdate=!0;let M=S*4;for(let E=0;E<f;E++){let A=p[E],I=g[E],R=x[E],C=y*w*4*E;for(let D=0;D<A.count;D++){let U=D*M;d===!0&&(s.fromBufferAttribute(A,D),b[C+U+0]=s.x,b[C+U+1]=s.y,b[C+U+2]=s.z,b[C+U+3]=0),m===!0&&(s.fromBufferAttribute(I,D),b[C+U+4]=s.x,b[C+U+5]=s.y,b[C+U+6]=s.z,b[C+U+7]=0),_===!0&&(s.fromBufferAttribute(R,D),b[C+U+8]=s.x,b[C+U+9]=s.y,b[C+U+10]=s.z,b[C+U+11]=R.itemSize===4?s.w:1)}}l={count:f,texture:v,size:new Be(y,w)},n.set(a,l),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function bv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,l=e.get(c,f);if(r.get(l)!==u&&(e.update(l),r.set(l,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return l}function a(){r=new WeakMap}function h(c){let u=c.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Mv={[uh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function wv(i,e,t,n,s,r){let o=new bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,c=null,u=new pt;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));let f=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new qe(u,f),d=new Qi(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,x=null,S=[],y=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),h!==null&&h.setSize(w,b);for(let v=0;v<S.length;v++){let M=S[v];M.setSize&&M.setSize(w,b)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let b=o.width,v=o.height;S.length>0&&a===null&&(a=new bt(b,v,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),h=new bt(b,v,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(T=>T.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new fn(b,v),r===!0&&(c.format=es,c.type=qs)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let T=0;T<S.length;T++){let E=S[T];E.setSize&&E.setSize(b,v),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,b){if(p||w.toneMapping===Ii&&S.length===0)return!1;if(x=b,b!==null){let v=b.width,M=b.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return y===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Ii,!0},this.hasRenderPass=function(){return y},this.end=function(w,b){w.toneMapping=g,p=!0;let v=o,M=a;for(let T=0;T<S.length;T++){let E=S[T];E.enabled!==!1&&(E.render(w,M,v,b),E.needsSwap!==!1&&(v=M,M=M===a?h:a))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,f.defines={},ft.getTransfer(m)===yt&&(f.defines.SRGB_TRANSFER="");let T=Mv[_];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(x),w.render(l,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var wd=new qt,Sd=new fn(1,1),Td=new Mo(1),Ad=new po,Ed=new Er,Cd=new bo,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ic(i,e){let t=id[e];t===void 0&&(t=new Int32Array(e),id[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;od.set(n),i.uniformMatrix2fv(this.addr,!1,od),Kt(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),Kt(t,n)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),Kt(t,n)}}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function sc(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(Sd):r=wd,t.setTexture2D(e||r,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ed,s)}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(Td):r=Cd,t.setTextureCube(e||r,s)}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ad,s)}function Hv(i){switch(i){case 5126:return Sv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Uv;case 36295:return zv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(i,e){i.uniform1fv(this.addr,e)}function qv(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Xv(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Yv(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Zv(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $v(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jv(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jv(i,e){i.uniform1iv(this.addr,e)}function Kv(i,e){i.uniform2iv(this.addr,e)}function Qv(i,e){i.uniform3iv(this.addr,e)}function ex(i,e){i.uniform4iv(this.addr,e)}function tx(i,e){i.uniform1uiv(this.addr,e)}function nx(i,e){i.uniform2uiv(this.addr,e)}function ix(i,e){i.uniform3uiv(this.addr,e)}function sx(i,e){i.uniform4uiv(this.addr,e)}function rx(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sc(Sd):o=wd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ox(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ed,r[o])}function ax(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sc(Td):o=Cd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function lx(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ad,r[o])}function cx(i){switch(i){case 5126:return Wv;case 35664:return qv;case 35665:return Xv;case 35666:return Yv;case 35674:return Zv;case 35675:return $v;case 35676:return jv;case 5124:case 35670:return Jv;case 35667:case 35671:return Kv;case 35668:case 35672:return Qv;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return lx}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hv(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function ad(i,e){i.seq.push(e),i.map[e.id]=e}function hx(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),o=kh.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){ad(t,c===void 0?new Bh(a,i,e):new Vh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Gh(a),ad(t,f)),t=f}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),h=e.getUniformLocation(t,a.name);hx(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ld(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ux=37297,fx=0;function dx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var cd=new Je;function px(i){ft._getMatrix(cd,ft.workingColorSpace,i);let e=`mat3( ${cd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ho:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dx(i.getShaderSource(e),a)}else return r}function mx(i,e){let t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[uh]:"Linear",[fh]:"Reinhard",[dh]:"Cineon",[ph]:"ACESFilmic",[gh]:"AgX",[vh]:"Neutral",[mh]:"Custom"};function vx(i,e){let t=gx[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new k;function xx(){ft.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function _x(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ho(i){return i!==""}function ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(Mx,wx)}function wx(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(Sx,Tx)}function Tx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ax={[Lo]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Ex(i){return Ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cx={[Dr]:"ENVMAP_MODE_REFRACTION"};function Rx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ix={[Do]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[Nf]:"ENVMAP_BLENDING_ADD"};function Px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ix[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=Ex(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Rx(t),f=Px(t),l=yx(t),d=_x(r),m=s.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ho).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(_=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?it.tonemapping_pars_fragment:"",t.toneMapping!==Ii?vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=Hh(o),o=ud(o,t),o=fd(o,t),a=Hh(a),a=ud(a,t),a=fd(a,t),o=dd(o),a=dd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+_+o,S=g+p+a,y=ld(s,s.VERTEX_SHADER,x),w=ld(s,s.FRAGMENT_SHADER,S);s.attachShader(m,y),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(E){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(w)||"",C=A.trim(),D=I.trim(),U=R.trim(),F=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,w);else{let N=hd(s,y,"vertex"),V=hd(s,w,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+N+`
`+V)}else C!==""?We("WebGLProgram: Program Info Log:",C):(D===""||U==="")&&(B=!1);B&&(E.diagnostics={runnable:F,programLog:C,vertexShader:{log:D,prefix:_},fragmentShader:{log:U,prefix:p}})}s.deleteShader(y),s.deleteShader(w),v=new Fr(s,m),M=bx(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,ux)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var Dx=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qh(e),t.set(e,n)),n}},qh=class{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}};function Nx(i){return i===Ss||i===Oo||i===Bo}function Fx(i,e,t,n,s,r){let o=new mo,a=new Wh,h=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function m(v,M,T,E,A,I){let R=E.fog,C=A.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||D,U),B=l[v.type],N=n.precision;v.precision!==null&&(N=n.getMaxPrecision(v.precision),N!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",N,"instead."));let V=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,W=V!==void 0?V.length:0,ee=0;C.morphAttributes.position!==void 0&&(ee=1),C.morphAttributes.normal!==void 0&&(ee=2),C.morphAttributes.color!==void 0&&(ee=3);let ae,Y,se,X;if(B){let Ae=Li[B];ae=Ae.vertexShader,Y=Ae.fragmentShader}else{ae=v.vertexShader,Y=v.fragmentShader;let Ae=a.getVertexShaderStage(v),_t=a.getFragmentShaderStage(v);a.update(v,Ae,_t),se=Ae.id,X=_t.id}let Q=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),he=A.isInstancedMesh===!0,ge=A.isBatchedMesh===!0,O=!!v.map,Z=!!v.matcap,ue=!!F,de=ue&&F.isPMREMTexture===!0,Le=!!v.aoMap,Re=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,St=!!v.displacementMap,ct=!!v.emissiveMap,st=!!v.metalnessMap,mt=!!v.roughnessMap,zt=v.anisotropy>0,q=v.clearcoat>0,En=v.diffuseRoughness>0,Rt=v.dispersion>0,Tt=v.retroreflectivity>0,Me=v.iridescence>0,Pt=v.sheen>0,Ve=v.transmission>0,Ue=zt&&!!v.anisotropyMap,z=q&&!!v.clearcoatMap,P=q&&!!v.clearcoatNormalMap,J=q&&!!v.clearcoatRoughnessMap,fe=En&&!!v.diffuseRoughnessMap,ce=Me&&!!v.iridescenceMap,xe=Me&&!!v.iridescenceThicknessMap,Se=Pt&&!!v.sheenColorMap,re=Pt&&!!v.sheenRoughnessMap,oe=!!v.specularMap,_e=!!v.specularColorMap,G=!!v.specularIntensityMap,le=Ve&&!!v.transmissionMap,ie=Ve&&!!v.thicknessMap,be=!!v.gradientMap,me=!!v.alphaMap,ye=v.alphaTest>0,ze=!!v.alphaHash,nt=!!v.extensions,pe=Ii;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Ge=de?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,tt={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:ae,fragmentShader:Y,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:X,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:N,batching:ge,batchingColor:ge&&A._colorsTexture!==null,instancing:he,instancingColor:he&&A.instanceColor!==null,instancingMorph:he&&A.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:O,matcap:Z,envMap:ue,envMapMode:ue&&F.mapping,envMapPMREM:de,envMapMaxLod:de?Ge.length-1:null,envMapSize:de?Ge[0].width:null,aoMap:Le,lightMap:Re,bumpMap:Ie,normalMap:ve,displacementMap:St,emissiveMap:ct,normalMapObjectSpace:ve&&v.normalMapType===zf,normalMapTangentSpace:ve&&v.normalMapType===Vo,packedNormalMap:ve&&v.normalMapType===Vo&&Nx(v.normalMap.format),metalnessMap:st,roughnessMap:mt,anisotropy:zt,anisotropyMap:Ue,clearcoat:q,clearcoatMap:z,clearcoatNormalMap:P,clearcoatRoughnessMap:J,diffuseRoughness:En,diffuseRoughnessMap:fe,dispersion:Rt,retroreflection:Tt,iridescence:Me,iridescenceMap:ce,iridescenceThicknessMap:xe,sheen:Pt,sheenColorMap:Se,sheenRoughnessMap:re,specularMap:oe,specularColorMap:_e,specularIntensityMap:G,transmission:Ve,transmissionMap:le,thicknessMap:ie,gradientMap:be,opaque:v.transparent===!1&&v.blending===ws&&v.alphaToCoverage===!1,alphaMap:me,alphaTest:ye,alphaHash:ze,combine:v.combine,mapUv:O&&d(v.map.channel),aoMapUv:Le&&d(v.aoMap.channel),lightMapUv:Re&&d(v.lightMap.channel),bumpMapUv:Ie&&d(v.bumpMap.channel),normalMapUv:ve&&d(v.normalMap.channel),displacementMapUv:St&&d(v.displacementMap.channel),emissiveMapUv:ct&&d(v.emissiveMap.channel),metalnessMapUv:st&&d(v.metalnessMap.channel),roughnessMapUv:mt&&d(v.roughnessMap.channel),anisotropyMapUv:Ue&&d(v.anisotropyMap.channel),clearcoatMapUv:z&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(v.sheenRoughnessMap.channel),specularMapUv:oe&&d(v.specularMap.channel),specularColorMapUv:_e&&d(v.specularColorMap.channel),specularIntensityMapUv:G&&d(v.specularIntensityMap.channel),transmissionMapUv:le&&d(v.transmissionMap.channel),thicknessMapUv:ie&&d(v.thicknessMap.channel),alphaMapUv:me&&d(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ve||zt),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(O||me),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:O&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:ct&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===lt,flipSided:v.side===Pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:nt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&v.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function _(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)M.push(T),M.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(p(M,v),g(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let M=l[v.type],T;if(M){let E=Li[M];T=$f.clone(E.uniforms)}else T=v.uniforms;return T}function S(v,M){let T=u.get(M);return T!==void 0?++T.usedTimes:(T=new Lx(i,M,v,s),c.push(T),u.set(M,T)),T}function y(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function Ux(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function md(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l){let d=0;return l.isInstancedMesh&&(d+=2),l.isSkinnedMesh&&(d+=1),d}function a(l,d,m,_,p,g){let x=i[e];return x===void 0?(x={id:l.id,object:l,geometry:d,material:m,materialVariant:o(l),groupOrder:_,renderOrder:l.renderOrder,z:p,group:g},i[e]=x):(x.id=l.id,x.object=l,x.geometry=d,x.material=m,x.materialVariant=o(l),x.groupOrder=_,x.renderOrder=l.renderOrder,x.z=p,x.group=g),e++,x}function h(l,d,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let S=a(l,d,m,_,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(l,d,m,_,p,g){let x=a(l,d,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(l,d){t.length>1&&t.sort(l||zx),n.length>1&&n.sort(d||md),s.length>1&&s.sort(d||md)}function f(){for(let l=e,d=i.length;l<d;l++){let m=i[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:f,sort:u}}function kx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new gd,i.set(n,[o])):s>=r.length?(o=new gd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ox(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ke};break;case"SpotLight":t={position:new k,direction:new k,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hx(i){let e=new Ox,t=Bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new et,o=new et;function a(c){let u=0,f=0,l=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,x=0,S=0,y=0,w=0,b=0,v=0,M=0,T=0,E=0;c.sort(Gx);for(let I=0,R=c.length;I<R;I++){let C=c[I],D=C.color,U=C.intensity,F=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ss?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=D.r*U,f+=D.g*U,l+=D.b*U;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],U);E++}else if(C.isSunLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,W=t.get(C);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=B;let ee=V.getViewportCount();for(let ae=0;ae<ee;ae++)n.sunShadowMatrix[_+ae]=V.getMatrix(ae),n.sunShadowCascade[_+ae]=V._cascadeData[ae];_+=ee,m++}n.sun[d]=N,d++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,W=t.get(C);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=N,p++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(D).multiplyScalar(U),N.distance=F,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[x]=N;let V=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,V.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=V.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=B,v++}x++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(D).multiplyScalar(U),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=N,S++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let V=C.shadow,W=t.get(C);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=N,g++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(U),N.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[y]=N,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=l;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==S||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=S,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=E,n.version=Vx++)}function h(c,u){let f=0,l=0,d=0,m=0,_=0,p=0,g=u.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[l];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),l++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:h,state:n}}function vd(i){let e=new Hx(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function h(){e.setup(t),s.sort((f,l)=>f.priority-l.priority||f.id-l.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:a}}function Wx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vd(i),e.set(s,[a])):r>=o.length?(a=new vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,Yx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Zx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],xd=new et,Go=new k,Oh=new k;function $x(i,e,t){let n=new Ei,s=new Be,r=new Be,o=new Ze,a=new Qa,h=new el,c={},u=t.maxTextureSize,f={[Ci]:Pn,[Pn]:Ci,[lt]:lt},l=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:qx,fragmentShader:Xx}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qe(m,l),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let g=this.type;this.render=function(b,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===pf&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);let T=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Gs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=g!==this.type;R&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=b.length;C<D;C++){let U=b[C],F=U.shadow;if(F===void 0){We("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let B=F.getFrameExtents();s.multiply(B),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,F.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=N,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Lr){if(U.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bt(s.x,s.y,{format:Ss,type:Dn,minFilter:ot,magFilter:ot,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new fn(s.x,s.y,On),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=Ji,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=rn,F.map.depthTexture.magFilter=rn}else U.isPointLight?(F.map=new Wo(s.x),F.map.depthTexture=new Mo(s.x,Ln)):(F.map=new bt(s.x,s.y),F.map.depthTexture=new fn(s.x,s.y,Ln)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=Ji,this.type===Lo?(F.map.depthTexture.compareFunction=N?Th:Xs,F.map.depthTexture.minFilter=ot,F.map.depthTexture.magFilter=ot):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=rn,F.map.depthTexture.magFilter=rn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let V=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,M);let W=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let ee=0;ee<V;ee++){let ae=F.getCamera(ee);if(U.isPointLight){let Y=F.camera,se=F.matrix,X=U.distance||Y.far;X!==Y.far&&(Y.far=X,Y.updateProjectionMatrix()),Go.setFromMatrixPosition(U.matrixWorld),Y.position.copy(Go),Oh.copy(Y.position),Oh.add(Yx[ee]),Y.up.copy(Zx[ee]),Y.lookAt(Oh),Y.updateMatrixWorld(),se.makeTranslation(-Go.x,-Go.y,-Go.z),xd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(xd,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(F.map),i.clear());let Y=F.getViewport(ee);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(o)}n=F.getFrustum(ee),y(v,M,ae,U,W,this.type)}F.isPointLightShadow!==!0&&this.type===Lr&&x(F,M),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(T,E,A)};function x(b,v){let M=e.update(_);l.defines.VSM_SAMPLES!==b.blurSamples&&(l.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new bt(s.x,s.y,{format:Ss,type:Dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),l.uniforms.shadow_pass.value=b.map.depthTexture,l.uniforms.resolution.value.set(b.map.width,b.map.height),l.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,M,l,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,M,d,_,null)}function S(b,v,M,T){let E=null,A=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)E=A;else if(E=M.isPointLight===!0?h:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=E.uuid,R=v.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let D=C[R];D===void 0&&(D=E.clone(),C[R]=D,v.addEventListener("dispose",w)),E=D}if(E.visible=v.visible,E.wireframe=v.wireframe,T===Lr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=i.properties.get(E);I.light=M}return E}function y(b,v,M,T,E,A){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Lr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let C=e.update(b),D=b.material;if(Array.isArray(D)){let U=C.groups;for(let F=0,B=U.length;F<B;F++){let N=U[F],V=D[N.materialIndex];if(V&&V.visible){let W=S(b,V,T,A);b.onBeforeShadow(i,b,v,M,C,W,N),i.renderBufferDirect(M,null,C,W,b,N),b.onAfterShadow(i,b,v,M,C,W,N)}}}else if(D.visible){let U=S(b,D,T,A);b.onBeforeShadow(i,b,v,M,C,U,null),i.renderBufferDirect(M,null,C,U,b,null),b.onAfterShadow(i,b,v,M,C,U,null)}}let R=b.children;for(let C=0,D=R.length;C<D;C++)y(R[C],v,M,T,E,A)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let T=c[M],E=b.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function jx(i,e){function t(){let G=!1,le=new Ze,ie=null,be=new Ze(0,0,0,0);return{setMask:function(me){ie!==me&&!G&&(i.colorMask(me,me,me,me),ie=me)},setLocked:function(me){G=me},setClear:function(me,ye,ze,nt,pe){pe===!0&&(me*=nt,ye*=nt,ze*=nt),le.set(me,ye,ze,nt),be.equals(le)===!1&&(i.clearColor(me,ye,ze,nt),be.copy(le))},reset:function(){G=!1,ie=null,be.set(-1,0,0,0)}}}function n(){let G=!1,le=!1,ie=null,be=null,me=null;return{setReversed:function(ye){if(le!==ye){let ze=e.get("EXT_clip_control");ye?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),le=ye;let nt=me;me=null,this.setClear(nt)}},getReversed:function(){return le},setTest:function(ye){ye?ne(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(ye){ie!==ye&&!G&&(i.depthMask(ye),ie=ye)},setFunc:function(ye){if(le&&(ye=Yf[ye]),be!==ye){switch(ye){case Ua:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ye}},setLocked:function(ye){G=ye},setClear:function(ye){me!==ye&&(me=ye,le&&(ye=1-ye),i.clearDepth(ye))},reset:function(){G=!1,ie=null,be=null,me=null,le=!1}}}function s(){let G=!1,le=null,ie=null,be=null,me=null,ye=null,ze=null,nt=null,pe=null;return{setTest:function(Ge){G||(Ge?ne(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Ge){le!==Ge&&!G&&(i.stencilMask(Ge),le=Ge)},setFunc:function(Ge,tt,Ae){(ie!==Ge||be!==tt||me!==Ae)&&(i.stencilFunc(Ge,tt,Ae),ie=Ge,be=tt,me=Ae)},setOp:function(Ge,tt,Ae){(ye!==Ge||ze!==tt||nt!==Ae)&&(i.stencilOp(Ge,tt,Ae),ye=Ge,ze=tt,nt=Ae)},setLocked:function(Ge){G=Ge},setClear:function(Ge){pe!==Ge&&(i.clearStencil(Ge),pe=Ge)},reset:function(){G=!1,le=null,ie=null,be=null,me=null,ye=null,ze=null,nt=null,pe=null}}}let r=new t,o=new n,a=new s,h={},c=new WeakMap,u={},f={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,S=null,y=null,w=null,b=null,v=null,M=new ke(0,0,0),T=0,E=!1,A=null,I=null,R=null,C=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=B>=2);let V=null,W={},ee=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Y=new Ze().fromArray(ee),se=new Ze().fromArray(ae);function X(G,le,ie,be){let me=new Uint8Array(4),ye=i.createTexture();i.bindTexture(G,ye),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ie;ze++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(le+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ye}let Q={};Q[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Mr),Ie(!1),ve(oh),ne(i.CULL_FACE),Le(Gs);function ne(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function he(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function ge(G,le){return l[G]!==le?(i.bindFramebuffer(G,le),l[G]=le,G===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=le),G===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=le),!0):!1}function O(G,le){let ie=m,be=!1;if(G){ie=d.get(le),ie===void 0&&(ie=[],d.set(le,ie));let me=G.textures;if(ie.length!==me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,ze=me.length;ye<ze;ye++)ie[ye]=i.COLOR_ATTACHMENT0+ye;ie.length=me.length,be=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,be=!0);be&&i.drawBuffers(ie)}function Z(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let ue={[Hs]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};ue[xf]=i.MIN,ue[yf]=i.MAX;let de={[_f]:i.ZERO,[bf]:i.ONE,[Mf]:i.SRC_COLOR,[ch]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[hh]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(G,le,ie,be,me,ye,ze,nt,pe,Ge){if(G===Gs){p===!0&&(he(i.BLEND),p=!1);return}if(p===!1&&(ne(i.BLEND),p=!0),G!==mf){if(G!==g||Ge!==E){if((x!==Hs||w!==Hs)&&(i.blendEquation(i.FUNC_ADD),x=Hs,w=Hs),Ge)switch(G){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.ONE,i.ONE);break;case ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",G);break}else switch(G){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ah:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",G);break}S=null,y=null,b=null,v=null,M.set(0,0,0),T=0,g=G,E=Ge}return}me=me||le,ye=ye||ie,ze=ze||be,(le!==x||me!==w)&&(i.blendEquationSeparate(ue[le],ue[me]),x=le,w=me),(ie!==S||be!==y||ye!==b||ze!==v)&&(i.blendFuncSeparate(de[ie],de[be],de[ye],de[ze]),S=ie,y=be,b=ye,v=ze),(nt.equals(M)===!1||pe!==T)&&(i.blendColor(nt.r,nt.g,nt.b,pe),M.copy(nt),T=pe),g=G,E=!1}function Re(G,le){G.side===lt?he(i.CULL_FACE):ne(i.CULL_FACE);let ie=G.side===Pn;le&&(ie=!ie),Ie(ie),G.blending===ws&&G.transparent===!1?Le(Gs):Le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let be=G.stencilWrite;a.setTest(be),be&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ct(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function ve(G){G!==ff?(ne(i.CULL_FACE),G!==I&&(G===oh?i.cullFace(i.BACK):G===df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),I=G}function St(G){G!==R&&(F&&i.lineWidth(G),R=G)}function ct(G,le,ie){G?(ne(i.POLYGON_OFFSET_FILL),(C!==le||D!==ie)&&(C=le,D=ie,o.getReversed()&&(le=-le,ie=-ie),i.polygonOffset(le,ie))):he(i.POLYGON_OFFSET_FILL)}function st(G){G?ne(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function mt(G){G===void 0&&(G=i.TEXTURE0+U-1),V!==G&&(i.activeTexture(G),V=G)}function zt(G,le,ie){ie===void 0&&(V===null?ie=i.TEXTURE0+U-1:ie=V);let be=W[ie];be===void 0&&(be={type:void 0,texture:void 0},W[ie]=be),(be.type!==G||be.texture!==le)&&(V!==ie&&(i.activeTexture(ie),V=ie),i.bindTexture(G,le||Q[G]),be.type=G,be.texture=le)}function q(){let G=W[V];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function En(){try{i.compressedTexImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function Me(){try{i.texSubImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function Ue(){try{i.texStorage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function z(){try{i.texStorage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function P(){try{i.texImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function J(){try{i.texImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function fe(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function ce(G,le){f[G]!==le&&(i.pixelStorei(G,le),f[G]=le)}function xe(G){Y.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function Se(G){se.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),se.copy(G))}function re(G,le){let ie=c.get(le);ie===void 0&&(ie=new WeakMap,c.set(le,ie));let be=ie.get(G);be===void 0&&(be=i.getUniformBlockIndex(le,G.name),i.uniformBlockBinding(le,be,be),ie.set(G,be))}function oe(G,le,ie){let me=c.get(le).get(G);h[me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ie),h[me]=ie)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},V=null,W={},l={},h={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,S=null,y=null,w=null,b=null,v=null,M=new ke(0,0,0),T=0,E=!1,A=null,I=null,R=null,C=null,D=null,Y.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:he,bindFramebuffer:ge,drawBuffers:O,useProgram:Z,setBlending:Le,setMaterial:Re,setFlipSided:Ie,setCullFace:ve,setLineWidth:St,setPolygonOffset:ct,setScissorTest:st,activeTexture:mt,bindTexture:zt,unbindTexture:q,compressedTexImage2D:En,compressedTexImage3D:Rt,texImage2D:P,texImage3D:J,pixelStorei:ce,getParameter:fe,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:Ue,texStorage3D:z,texSubImage2D:Tt,texSubImage3D:Me,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ve,scissor:xe,viewport:Se,reset:_e}}function Jx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,f=new Set,l,d=new WeakMap,m=new Set,_=new FinalizationRegistry(z=>m.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,P){return p?new OffscreenCanvas(z,P):uo("canvas")}function x(z,P,J){let fe=1,ce=Ue(z);if((ce.width>J||ce.height>J)&&(fe=J/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let xe=Math.floor(fe*ce.width),Se=Math.floor(fe*ce.height);l===void 0&&(l=g(xe,Se));let re=P?g(xe,Se):l;return re.width=xe,re.height=Se,re.getContext("2d").drawImage(z,0,0,xe,Se),We("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+xe+"x"+Se+")."),re}else return"data"in z&&We("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),z;return z}function S(z){return z.generateMipmaps}function y(z){i.generateMipmap(z)}function w(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,P,J,fe,ce,xe=!1){if(z!==null){if(i[z]!==void 0)return i[z];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Se;fe&&(Se=e.get("EXT_texture_norm16"),Se||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=P;if(P===i.RED&&(J===i.FLOAT&&(re=i.R32F),J===i.HALF_FLOAT&&(re=i.R16F),J===i.UNSIGNED_BYTE&&(re=i.R8),J===i.UNSIGNED_SHORT&&Se&&(re=Se.R16_EXT),J===i.SHORT&&Se&&(re=Se.R16_SNORM_EXT)),P===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(re=i.R8UI),J===i.UNSIGNED_SHORT&&(re=i.R16UI),J===i.UNSIGNED_INT&&(re=i.R32UI),J===i.BYTE&&(re=i.R8I),J===i.SHORT&&(re=i.R16I),J===i.INT&&(re=i.R32I)),P===i.RG&&(J===i.FLOAT&&(re=i.RG32F),J===i.HALF_FLOAT&&(re=i.RG16F),J===i.UNSIGNED_BYTE&&(re=i.RG8),J===i.UNSIGNED_SHORT&&Se&&(re=Se.RG16_EXT),J===i.SHORT&&Se&&(re=Se.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(re=i.RG8UI),J===i.UNSIGNED_SHORT&&(re=i.RG16UI),J===i.UNSIGNED_INT&&(re=i.RG32UI),J===i.BYTE&&(re=i.RG8I),J===i.SHORT&&(re=i.RG16I),J===i.INT&&(re=i.RG32I)),P===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(re=i.RGB8UI),J===i.UNSIGNED_SHORT&&(re=i.RGB16UI),J===i.UNSIGNED_INT&&(re=i.RGB32UI),J===i.BYTE&&(re=i.RGB8I),J===i.SHORT&&(re=i.RGB16I),J===i.INT&&(re=i.RGB32I)),P===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),J===i.UNSIGNED_INT&&(re=i.RGBA32UI),J===i.BYTE&&(re=i.RGBA8I),J===i.SHORT&&(re=i.RGBA16I),J===i.INT&&(re=i.RGBA32I)),P===i.RGB&&(J===i.UNSIGNED_SHORT&&Se&&(re=Se.RGB16_EXT),J===i.SHORT&&Se&&(re=Se.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),P===i.RGBA){let oe=xe?ho:ft.getTransfer(ce);J===i.FLOAT&&(re=i.RGBA32F),J===i.HALF_FLOAT&&(re=i.RGBA16F),J===i.UNSIGNED_BYTE&&(re=oe===yt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Se&&(re=Se.RGBA16_EXT),J===i.SHORT&&Se&&(re=Se.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(z,P){let J;return z?P===null||P===Ln||P===qs?J=i.DEPTH24_STENCIL8:P===On?J=i.DEPTH32F_STENCIL8:P===Nr&&(J=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ln||P===qs?J=i.DEPTH_COMPONENT24:P===On?J=i.DEPTH_COMPONENT32F:P===Nr&&(J=i.DEPTH_COMPONENT16),J}function M(z,P){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==rn&&z.minFilter!==ot?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function T(z){let P=new WeakRef(z);n.get(z).__ref=P,m.add(P),_.register(z,P,P)}function E(z){let P=n.get(z).__ref;P!==void 0&&(m.delete(P),_.unregister(P))}function A(z){R(z.target)}function I(z){C(z.target)}function R(z){z.removeEventListener("dispose",A),E(z),U(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&f.delete(z)}function C(z){z.removeEventListener("dispose",I),E(z),B(z)}function D(){for(let z of m){let P=z.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):R(P))}m.clear(),f.clear()}function U(z){let P=n.get(z);if(P.__webglInit===void 0)return;let J=z.source,fe=d.get(J);if(fe){let ce=fe[P.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&F(z),Object.keys(fe).length===0&&d.delete(J)}n.remove(z)}function F(z){let P=n.get(z);i.deleteTexture(P.__webglTexture);let J=z.source,fe=d.get(J);delete fe[P.__cacheKey],o.memory.textures--}function B(z){let P=n.get(z);P.__depthDisposeCallback&&P.__depthDisposeCallback();let J=z.depthTexture;if(J&&J.renderTarget===z&&R(J),z.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(P.__webglFramebuffer[ce]))for(let xe=0;xe<P.__webglFramebuffer[ce].length;xe++)i.deleteFramebuffer(P.__webglFramebuffer[ce][xe]);else i.deleteFramebuffer(P.__webglFramebuffer[ce]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ce])}else{if(Array.isArray(P.__webglFramebuffer))for(let ce=0;ce<P.__webglFramebuffer.length;ce++)i.deleteFramebuffer(P.__webglFramebuffer[ce]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ce=0;ce<P.__webglColorRenderbuffer.length;ce++)P.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ce]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let fe=z.textures;for(let ce=0,xe=fe.length;ce<xe;ce++){let Se=n.get(fe[ce]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(fe[ce])}n.remove(z)}let N=0;function V(){N=0}function W(){return N}function ee(z){N=z}function ae(){let z=N;return z>=s.maxTextures&&We("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,z}function Y(z){let P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.mipmapsAutoUpdate),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function se(z,P){let J=n.get(z);if(z.isVideoTexture&&Pt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&J.__version!==z.version){let fe=z.image;if(fe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(J,z,P);return}}else z.isExternalTexture&&(J.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+P)}function X(z,P){let J=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){Re(J,z,P);return}else z.isExternalTexture&&(J.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+P)}function Q(z,P){let J=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){Re(J,z,P);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+P)}function ne(z,P){let J=n.get(z);if(z.version>0&&J.__version!==z.version){Ie(J,z,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+P)}let he={[Vt]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ji]:i.MIRRORED_REPEAT},ge={[rn]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[No]:i.NEAREST_MIPMAP_LINEAR,[ot]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[Gt]:i.LINEAR_MIPMAP_LINEAR},O={[Of]:i.NEVER,[Ah]:i.ALWAYS,[Bf]:i.LESS,[Xs]:i.LEQUAL,[Vf]:i.EQUAL,[Th]:i.GEQUAL,[Gf]:i.GREATER,[Hf]:i.NOTEQUAL};function Z(z,P){if(P.type===On&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===ot||P.magFilter===ml||P.magFilter===No||P.magFilter===Gt||P.minFilter===ot||P.minFilter===ml||P.minFilter===No||P.minFilter===Gt)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,he[P.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,he[P.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,he[P.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,ge[P.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,ge[P.minFilter]),P.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,O[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===rn||P.minFilter!==No&&P.minFilter!==Gt||P.type===On&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ue(z,P){let J=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",A),T(P));let fe=P.source,ce=d.get(fe);ce===void 0&&(ce={},d.set(fe,ce));let xe=Y(P);if(xe!==z.__cacheKey){ce[xe]===void 0&&(ce[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ce[xe].usedTimes++;let Se=ce[z.__cacheKey];Se!==void 0&&(ce[z.__cacheKey].usedTimes--,Se.usedTimes===0&&F(P)),z.__cacheKey=xe,z.__webglTexture=ce[xe].texture}return J}function de(z,P,J){return Math.floor(Math.floor(z/J)/P)}function Le(z,P,J,fe){let xe=z.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,J,fe,P.data);else{xe.sort((G,le)=>G.start-le.start);let Se=0;for(let G=1;G<xe.length;G++){let le=xe[Se],ie=xe[G],be=le.start+le.count,me=de(ie.start,P.width,4),ye=de(le.start,P.width,4);ie.start<=be+1&&me===ye&&de(ie.start+ie.count-1,P.width,4)===me?le.count=Math.max(le.count,ie.start+ie.count-le.start):(++Se,xe[Se]=ie)}xe.length=Se+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let G=0,le=xe.length;G<le;G++){let ie=xe[G],be=Math.floor(ie.start/4),me=Math.ceil(ie.count/4),ye=be%P.width,ze=Math.floor(be/P.width),nt=me,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,ye,ze,nt,pe,J,fe,P.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function Re(z,P,J){let fe=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(fe=i.TEXTURE_3D);let ce=ue(z,P),xe=P.source;t.bindTexture(fe,z.__webglTexture,i.TEXTURE0+J);let Se=n.get(xe);if(xe.version!==Se.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let pe=ft.getPrimaries(ft.workingColorSpace),Ge=P.colorSpace===ts?null:ft.getPrimaries(P.colorSpace),tt=P.colorSpace===ts||pe===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let oe=x(P.image,!1,s.maxTextureSize);oe=Ve(P,oe);let _e=r.convert(P.format,P.colorSpace),G=r.convert(P.type),le=b(P.internalFormat,_e,G,P.normalized,P.colorSpace,P.isVideoTexture);Z(fe,P);let ie,be=P.mipmaps,me=P.isVideoTexture!==!0,ye=Se.__version===void 0||ce===!0,ze=xe.dataReady,nt=M(P,oe);if(P.isDepthTexture)le=v(P.format===es,P.type),ye&&(me?t.texStorage2D(i.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,_e,G,null));else if(P.isDataTexture)if(be.length>0){me&&ye&&t.texStorage2D(i.TEXTURE_2D,nt,le,be[0].width,be[0].height);for(let pe=0,Ge=be.length;pe<Ge;pe++)ie=be[pe],me?ze&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,_e,G,ie.data):t.texImage2D(i.TEXTURE_2D,pe,le,ie.width,ie.height,0,_e,G,ie.data);P.generateMipmaps=!1}else me?(ye&&t.texStorage2D(i.TEXTURE_2D,nt,le,oe.width,oe.height),ze&&Le(P,oe,_e,G)):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,_e,G,oe.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){me&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,le,be[0].width,be[0].height,oe.depth);for(let pe=0,Ge=be.length;pe<Ge;pe++)if(ie=be[pe],P.format!==dn)if(_e!==null)if(me){if(ze)if(P.layerUpdates.size>0){let tt=zh(ie.width,ie.height,P.format,P.type);for(let Ae of P.layerUpdates){let _t=ie.data.subarray(Ae*tt/ie.data.BYTES_PER_ELEMENT,(Ae+1)*tt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ae,ie.width,ie.height,1,_e,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,oe.depth,_e,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,le,ie.width,ie.height,oe.depth,0,ie.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,oe.depth,_e,G,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,le,ie.width,ie.height,oe.depth,0,_e,G,ie.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{me&&ye&&t.texStorage2D(i.TEXTURE_2D,nt,le,be[0].width,be[0].height);for(let pe=0,Ge=be.length;pe<Ge;pe++)ie=be[pe],P.format!==dn?_e!==null?me?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,_e,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,le,ie.width,ie.height,0,ie.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?ze&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,_e,G,ie.data):t.texImage2D(i.TEXTURE_2D,pe,le,ie.width,ie.height,0,_e,G,ie.data)}else if(P.isDataArrayTexture)if(me){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,le,oe.width,oe.height,oe.depth),ze)if(P.layerUpdates.size>0){let pe=zh(oe.width,oe.height,P.format,P.type);for(let Ge of P.layerUpdates){let tt=oe.data.subarray(Ge*pe/oe.data.BYTES_PER_ELEMENT,(Ge+1)*pe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,oe.width,oe.height,1,_e,G,tt)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,G,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,_e,G,oe.data);else if(P.isData3DTexture)me?(ye&&t.texStorage3D(i.TEXTURE_3D,nt,le,oe.width,oe.height,oe.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,G,oe.data)):t.texImage3D(i.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,_e,G,oe.data);else if(P.isFramebufferTexture){if(ye)if(me)t.texStorage2D(i.TEXTURE_2D,nt,le,oe.width,oe.height);else{let pe=oe.width,Ge=oe.height;for(let tt=0;tt<nt;tt++)t.texImage2D(i.TEXTURE_2D,tt,le,pe,Ge,0,_e,G,null),pe>>=1,Ge>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),oe.parentNode!==pe){pe.appendChild(oe),f.add(P),pe.onpaint=Ge=>{let tt=Ge.changedElements;for(let Ae of f)tt.includes(Ae.image)&&(Ae.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let tt=i.RGBA,Ae=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Ae,_t,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(me&&ye){let pe=Ue(be[0]);t.texStorage2D(i.TEXTURE_2D,nt,le,pe.width,pe.height)}for(let pe=0,Ge=be.length;pe<Ge;pe++)ie=be[pe],me?ze&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,_e,G,ie):t.texImage2D(i.TEXTURE_2D,pe,le,_e,G,ie);P.generateMipmaps=!1}else if(me){if(ye){let pe=Ue(oe);t.texStorage2D(i.TEXTURE_2D,nt,le,pe.width,pe.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,G,oe)}else t.texImage2D(i.TEXTURE_2D,0,le,_e,G,oe);S(P)&&P.mipmapsAutoUpdate===!0&&y(fe),Se.__version=xe.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function Ie(z,P,J){if(P.image.length!==6)return;let fe=ue(z,P),ce=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+J);let xe=n.get(ce);if(ce.version!==xe.__version||fe===!0){t.activeTexture(i.TEXTURE0+J);let Se=ft.getPrimaries(ft.workingColorSpace),re=P.colorSpace===ts?null:ft.getPrimaries(P.colorSpace),oe=P.colorSpace===ts||Se===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let _e=P.isCompressedTexture||P.image[0].isCompressedTexture,G=P.image[0]&&P.image[0].isDataTexture,le=[];for(let Ae=0;Ae<6;Ae++)!_e&&!G?le[Ae]=x(P.image[Ae],!0,s.maxCubemapSize):le[Ae]=G?P.image[Ae].image:P.image[Ae],le[Ae]=Ve(P,le[Ae]);let ie=le[0],be=r.convert(P.format,P.colorSpace),me=r.convert(P.type),ye=b(P.internalFormat,be,me,P.normalized,P.colorSpace),ze=P.isVideoTexture!==!0,nt=xe.__version===void 0||fe===!0,pe=ce.dataReady,Ge=M(P,ie);Z(i.TEXTURE_CUBE_MAP,P);let tt;if(P.isDepthTexture){if(ye=v(P.format===es,P.type),nt)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,ie.width,ie.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,ie.width,ie.height,0,be,me,null)}else if(_e){ze&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ye,ie.width,ie.height);for(let Ae=0;Ae<6;Ae++){tt=le[Ae].mipmaps;for(let _t=0;_t<tt.length;_t++){let tn=tt[_t];P.format!==dn?be!==null?ze?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,0,0,tn.width,tn.height,be,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,ye,tn.width,tn.height,0,tn.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,0,0,tn.width,tn.height,be,me,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,ye,tn.width,tn.height,0,be,me,tn.data)}}}else{if(tt=P.mipmaps,ze&&nt){tt.length>0&&Ge++;let Ae=Ue(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ye,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(G){ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,le[Ae].width,le[Ae].height,be,me,le[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,le[Ae].width,le[Ae].height,0,be,me,le[Ae].data);for(let _t=0;_t<tt.length;_t++){let fs=tt[_t].image[Ae].image;ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,0,0,fs.width,fs.height,be,me,fs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,ye,fs.width,fs.height,0,be,me,fs.data)}}else{ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,be,me,le[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,be,me,le[Ae]);for(let _t=0;_t<tt.length;_t++){let tn=tt[_t];ze?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,0,0,be,me,tn.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,ye,be,me,tn.image[Ae])}}}S(P)&&P.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xe.__version=ce.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function ve(z,P,J,fe,ce,xe){let Se=r.convert(J.format,J.colorSpace),re=r.convert(J.type),oe=b(J.internalFormat,Se,re,J.normalized,J.colorSpace),_e=n.get(P),G=n.get(J);if(G.__renderTarget=P,!_e.__hasExternalTextures){let le=Math.max(1,P.width>>xe),ie=Math.max(1,P.height>>xe);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,xe,oe,le,ie,P.depth,0,Se,re,null):t.texImage2D(ce,xe,oe,le,ie,0,Se,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Me(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ce,G.__webglTexture,0,Tt(P)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ce,G.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(z,P,J){if(i.bindRenderbuffer(i.RENDERBUFFER,z),P.depthBuffer){let fe=P.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,xe=v(P.stencilBuffer,ce),Se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(P),xe,P.width,P.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(P),xe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,xe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,z)}else{let fe=P.textures;for(let ce=0;ce<fe.length;ce++){let xe=fe[ce],Se=r.convert(xe.format,xe.colorSpace),re=r.convert(xe.type),oe=b(xe.internalFormat,Se,re,xe.normalized,xe.colorSpace);Me(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(P),oe,P.width,P.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(P),oe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,oe,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(z,P,J){let fe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(P.depthTexture);ce.__renderTarget=P;let xe=fe?P.depthTexture.image[0]:P.depthTexture.image;(!ce.__webglTexture||xe.width!==P.width||xe.height!==P.height)&&(xe.width=P.width,xe.height=P.height,P.depthTexture.needsUpdate=!0),fe?ne(P.depthTexture,0):se(P.depthTexture,0);let Se=ce.__webglTexture,re=Tt(P),oe=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,_e=P.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===Ji)Me(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,oe,Se,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,_e,oe,Se,0);else if(P.depthTexture.format===es)Me(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,oe,Se,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,_e,oe,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(z){let P=n.get(z),J=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){let fe=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),fe){let ce=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),P.__depthDisposeCallback=ce}P.__boundDepthTexture=fe}if(z.depthTexture&&!P.__autoAllocateDepthBuffer)if(J)for(let fe=0;fe<6;fe++)ct(P.__webglFramebuffer[fe],z,fe);else z.texture.mipmaps.length>0?ct(P.__webglFramebuffer[0],z,0):ct(P.__webglFramebuffer,z,0);else if(J){P.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[fe]),P.__webglDepthbuffer[fe]===void 0)P.__webglDepthbuffer[fe]=i.createRenderbuffer(),St(P.__webglDepthbuffer[fe],z,!1);else{let ce=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=P.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,xe)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),St(P.__webglDepthbuffer,z,!1);else{let ce=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(z,P,J){let fe=n.get(z);P!==void 0&&ve(fe.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&st(z)}function zt(z){let P=z.texture,J=n.get(z),fe=n.get(P);z.addEventListener("dispose",I),T(z);let ce=z.textures,xe=z.isWebGLCubeRenderTarget===!0,Se=ce.length>1;if(Se||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=P.version,o.memory.textures++),xe){J.__webglFramebuffer=[];for(let re=0;re<6;re++)if(P.mipmaps.length>0){J.__webglFramebuffer[re]=[];for(let oe=0;oe<P.mipmaps.length;oe++)J.__webglFramebuffer[re][oe]=i.createFramebuffer()}else J.__webglFramebuffer[re]=i.createFramebuffer()}else{if(P.mipmaps.length>0){J.__webglFramebuffer=[];for(let re=0;re<P.mipmaps.length;re++)J.__webglFramebuffer[re]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Se)for(let re=0,oe=ce.length;re<oe;re++){let _e=n.get(ce[re]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Me(z)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let re=0;re<ce.length;re++){let oe=ce[re];J.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[re]);let _e=r.convert(oe.format,oe.colorSpace),G=r.convert(oe.type),le=b(oe.internalFormat,_e,G,oe.normalized,oe.colorSpace,z.isXRRenderTarget===!0),ie=Tt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,le,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,J.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),St(J.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Z(i.TEXTURE_CUBE_MAP,P);for(let re=0;re<6;re++)if(P.mipmaps.length>0)for(let oe=0;oe<P.mipmaps.length;oe++)ve(J.__webglFramebuffer[re][oe],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else ve(J.__webglFramebuffer[re],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);S(P)?y(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let re=0,oe=ce.length;re<oe;re++){let _e=ce[re],G=n.get(_e),le=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(le=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,G.__webglTexture),Z(le,_e),ve(J.__webglFramebuffer,z,_e,i.COLOR_ATTACHMENT0+re,le,0),S(_e)&&y(le)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(re=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,fe.__webglTexture),Z(re,P),P.mipmaps.length>0)for(let oe=0;oe<P.mipmaps.length;oe++)ve(J.__webglFramebuffer[oe],z,P,i.COLOR_ATTACHMENT0,re,oe);else ve(J.__webglFramebuffer,z,P,i.COLOR_ATTACHMENT0,re,0);S(P)?y(re):P.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&st(z)}function q(z){let P=z.textures;for(let J=0,fe=P.length;J<fe;J++){let ce=P[J];if(S(ce)&&ce.mipmapsAutoUpdate===!0){let xe=w(z),Se=n.get(ce).__webglTexture;t.bindTexture(xe,Se),y(xe),t.unbindTexture()}}}let En=[];function Rt(z){if(z.samples>0){if(Me(z)===!1){let P=z.textures,J=z.width,fe=z.height,ce=i.COLOR_BUFFER_BIT,xe=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(z),re=P.length>1;if(re)for(let _e=0;_e<P.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<P.length;_e++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let G=n.get(P[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,J,fe,0,0,J,fe,ce,i.NEAREST),h===!0&&(En.length=0,En.push(i.COLOR_ATTACHMENT0+_e),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&En.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,En))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let _e=0;_e<P.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let G=n.get(P[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&h){let P=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Tt(z){return Math.min(s.maxSamples,z.samples)}function Me(z){let P=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Pt(z){let P=o.render.frame;u.get(z)!==P&&(u.set(z,P),z.update())}function Ve(z,P){let J=z.colorSpace,fe=z.format,ce=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||J!==co&&J!==ts&&(ft.getTransfer(J)===yt?(fe!==dn||ce!==Mn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",J)),P}function Ue(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=ee,this.setTexture2D=se,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=ne,this.rebindTextures=mt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Me,this.dispose=D}function Kx(i,e){function t(n,s=ts){let r,o=ft.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===dn)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===pn)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Fo||n===Uo||n===zo||n===ko)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===wl||n===Sl||n===Tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===El||n===Cl||n===Rl||n===Il||n===Oo||n===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===El)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oo)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===zl||n===kl||n===Ol||n===Bl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===Yl||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===jl||n===Bo||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xe({vertexShader:Qx,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,u=null,f=null,l=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Xh,g={},x=t.getContextAttributes(),S=null,y=null,w=[],b=[],v=new Be,M=null,T=null,E=new un;E.viewport=new Ze;let A=new un;A.viewport=new Ze;let I=[E,A],R=new fl,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=w[Y];return se===void 0&&(se=new Cr,w[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=w[Y];return se===void 0&&(se=new Cr,w[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=w[Y];return se===void 0&&(se=new Cr,w[Y]=se),se.getHandSpace()};function U(Y){let se=b.indexOf(Y.inputSource);if(se===-1)return;let X=w[se];X!==void 0&&(X.update(Y.inputSource,Y.frame,c||o),X.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<w.length;Y++){let se=b[Y];se!==null&&(b[Y]=null,w[Y].disconnect(se))}C=null,D=null,p.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(S),d=null,l=null,f=null,s=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,Q=null,ne=null;x.depth&&(ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=x.stencil?es:Ji,Q=x.stencil?qs:Ln);let he={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};f=this.getBinding(),l=f.createProjectionLayer(he),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),y=new bt(l.textureWidth,l.textureHeight,{format:dn,type:Mn,depthTexture:new fn(l.textureWidth,l.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let X={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new bt(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(Y){for(let se=0;se<Y.removed.length;se++){let X=Y.removed[se],Q=b.indexOf(X);Q>=0&&(b[Q]=null,w[Q].disconnect(X))}for(let se=0;se<Y.added.length;se++){let X=Y.added[se],Q=b.indexOf(X);if(Q===-1){for(let he=0;he<w.length;he++)if(he>=b.length){b.push(X),Q=he;break}else if(b[he]===null){b[he]=X,Q=he;break}if(Q===-1)break}let ne=w[Q];ne&&ne.connect(X)}}function N(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let se=Y.near,X=Y.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(X=p.depthFar)),R.near=A.near=E.near=se,R.far=A.far=E.far=X,(C!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,D=R.far),R.layers.mask=Y.layers.mask|6,E.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let Q=Y.parent,ne=R.cameras;N(R,Q);for(let he=0;he<ne.length;he++)N(ne[he],Q);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,R,Q)};function V(Y,se,X){X===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(X.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(l===null&&d===null))return h},this.setFoveation=function(Y){h=Y,l!==null&&(l.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Y){return g[Y]};let W=null;function ee(Y,se){if(u=se.getViewerPose(c||o),m=se,u!==null){let X=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Q=!1;X.length!==R.cameras.length&&(R.cameras.length=0,Q=!0);for(let O=0;O<X.length;O++){let Z=X[O],ue=null;if(d!==null)ue=d.getViewport(Z);else{let Le=f.getViewSubImage(l,Z);ue=Le.viewport,O===0&&(e.setRenderTargetTextures(y,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(y))}let de=I[O];de===void 0&&(de=new un,de.layers.enable(O),de.viewport=new Ze,I[O]=de),de.matrix.fromArray(Z.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Z.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ue.x,ue.y,ue.width,ue.height),O===0&&(R.matrix.copy(de.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Q===!0&&R.cameras.push(de)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let O=f.getDepthInformation(X[0]);O&&O.isValid&&O.texture&&p.init(O,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let O=0;O<X.length;O++){let Z=X[O].camera;if(Z){let ue=g[Z];ue||(ue=new wo,g[Z]=ue);let de=f.getCameraImage(Z);ue.sourceTexture=de}}}}for(let X=0;X<w.length;X++){let Q=b[X],ne=w[X];Q!==null&&ne!==void 0&&ne.update(Q,se,c||o)}W&&W(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),m=null}let ae=new yd;ae.setAnimationLoop(ee),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}},ty=new et,Rd=new Je;Rd.set(-1,0,0,0,1,0,0,0,1);function ny(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Nh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),l(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?h(p,g,x,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,y=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function h(p,g,x,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function l(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iy(i,e,t,n){let s={},r={};function o(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,S){let y=s[x.id];y===void 0&&(m(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",p));let w=S.program;n.updateUBOMapping(x,w);let b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function h(x){let S=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,v=y.length;b<v;b++){let M=y[b];if(Array.isArray(M))for(let T=0,E=M.length;T<E;T++)u(M[T],b,T,w);else u(M,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,y,w){if(l(x,S,y,w)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let T=0;T<v.length;T++){let E=v[T],A=_(E,!0);f(E,x.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function f(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function l(x,S,y,w){let b=x.value,v=S+"_"+y;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let M=w[v],T=!1;for(let E=0;E<b.length;E++)d(b[E],M,E)===!0&&(T=!0);return T}return d(b,w,v)}function d(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let w=S[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function m(x){let S=x.uniforms,y=0,w=16;for(let v=0,M=S.length;v<M;v++){let T=Array.isArray(S[v])?S[v]:[S[v]];for(let E=0,A=T.length;E<A;E++){let I=T[E],R=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(S[v])||Array.isArray(I.value),D=y;for(let F=0,B=R.length;F<B;F++){let N=R[F],V=_(N,C),W=y%w,ee=W%V.boundary,ae=W+ee;y+=ee,ae!==0&&w-ae<V.storage&&(y+=w-ae),F===0&&(D=y),y+=V.storage}let U=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new U((y-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let b=y%w;return b>0&&(y+=w-b),x.__size=y,x.__cache={},this}function _(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let S=x.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function ry(){return Pi===null&&(Pi=new Dt(sy,16,16,Ss,Dn),Pi.name="DFG_LUT",Pi.minFilter=ot,Pi.magFilter=ot,Pi.wrapS=Mi,Pi.wrapT=Mi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var nc=class{constructor(e={}){let{canvas:t=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:l=!1,outputBufferType:d=Mn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,p=new Set([bl,_l,yl]),g=new Set([Mn,Ln,Nr,qs,vl,xl]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,b=null,v=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,I=null,R=null,C=null,D=null;this._outputColorSpace=Jn;let U=0,F=0,B=null,N=-1,V=null,W=new Ze,ee=new Ze,ae=null,Y=new ke(0),se=0,X=t.width,Q=t.height,ne=1,he=null,ge=null,O=new Ze(0,0,X,Q),Z=new Ze(0,0,X,Q),ue=!1,de=new Ei,Le=new Za,Re=!1,Ie=!1,ve=new et,St=new k,ct=new Ze,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function zt(){return B===null?ne:1}let q=n;function En(L,H){return t.getContext(L,H)}let Rt,Tt,Me,Pt,Ve,Ue,z,P,J,fe,ce,xe,Se,re,oe,_e,G,le,ie,be,me,ye,ze;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),q===null){let H="webgl2";if(q=En(H,L),q===null)throw En(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(L){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),$e("WebGLRenderer: "+L.message),L}function nt(){Rt=new gv(q),Rt.init(),me=new Kx(q,Rt),Tt=new rv(q,Rt,e,me),Me=new jx(q,Rt),Tt.reversedDepthBuffer&&l&&Me.buffers.depth.setReversed(!0),R=q.createFramebuffer(),C=q.createFramebuffer(),D=q.createFramebuffer(),Pt=new yv(q),Ve=new Ux,Ue=new Jx(q,Rt,Me,Ve,Tt,me,Pt),z=new mv(E),P=new b0(q),ye=new iv(q,P),J=new vv(q,P,Pt,ye),fe=new bv(q,J,P,ye,Pt),le=new _v(q,Tt,Ue),oe=new ov(Ve),ce=new Fx(E,z,Rt,Tt,ye,oe),xe=new ny(E,Ve),Se=new kx,re=new Wx(Rt),G=new nv(E,z,Me,fe,m,h),_e=new $x(E,fe,Tt),ze=new iy(q,Pt,Tt,Me),ie=new sv(q,Rt,Pt),be=new xv(q,Rt,Pt),Pt.programs=ce.programs,E.capabilities=Tt,E.extensions=Rt,E.properties=Ve,E.renderLists=Se,E.shadowMap=_e,E.state=Me,E.info=Pt}_!==Mn&&(T=new wv(_,t.width,t.height,a,s,r));let pe=new Yh(E,q);this.xr=pe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=Rt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Rt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(L){L!==void 0&&(ne=L,this.setSize(X,Q,!1))},this.getSize=function(L){return L.set(X,Q)},this.setSize=function(L,H,te=!0){if(pe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,Q=H,t.width=Math.floor(L*ne),t.height=Math.floor(H*ne),te===!0&&(t.style.width=L+"px",t.style.height=H+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(X*ne,Q*ne).floor()},this.setDrawingBufferSize=function(L,H,te){X=L,Q=H,ne=te,t.width=Math.floor(L*te),t.height=Math.floor(H*te),this.setViewport(0,0,L,H)},this.setEffects=function(L){if(_===Mn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let H=0;H<L.length;H++)if(L[H].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(O)},this.setViewport=function(L,H,te,j){L.isVector4?O.set(L.x,L.y,L.z,L.w):O.set(L,H,te,j),Me.viewport(W.copy(O).multiplyScalar(zt()).round())},this.getScissor=function(L){return L.copy(Z)},this.setScissor=function(L,H,te,j){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,H,te,j),Me.scissor(ee.copy(Z).multiplyScalar(zt()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(L){Me.setScissorTest(ue=L)},this.setOpaqueSort=function(L){he=L},this.setTransparentSort=function(L){ge=L},this.getClearColor=function(L){return L.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(L=!0,H=!0,te=!0){let j=0;if(L){let K=!1;if(B!==null){let Te=B.texture.format;K=p.has(Te)}if(K){let Te=B.texture.type,Pe=g.has(Te),we=G.getClearColor(),Ce=G.getClearAlpha(),Fe=we.r,Ke=we.g,ht=we.b;Pe?(x[0]=Fe,x[1]=Ke,x[2]=ht,x[3]=Ce,q.clearBufferuiv(q.COLOR,0,x)):(S[0]=Fe,S[1]=Ke,S[2]=ht,S[3]=Ce,q.clearBufferiv(q.COLOR,0,S))}else j|=q.COLOR_BUFFER_BIT}H&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),I=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),G.dispose(),Se.dispose(),re.dispose(),Ue.dispose(),Ve.dispose(),z.dispose(),fe.dispose(),J.dispose(),ye.dispose(),ze.dispose(),ce.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Su),pe.removeEventListener("sessionend",Tu),Fs.stop()};function Ge(L){L.preventDefault(),fo("WebGLRenderer: Context Lost."),A=!0}function tt(){fo("WebGLRenderer: Context Restored."),A=!1;let L=Pt.autoReset,H=_e.enabled,te=_e.autoUpdate,j=_e.needsUpdate,K=_e.type;nt(),Pt.autoReset=L,_e.enabled=H,_e.autoUpdate=te,_e.needsUpdate=j,_e.type=K}function Ae(L){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function _t(L){let H=L.target;H.removeEventListener("dispose",_t),tn(H)}function tn(L){fs(L),Ve.remove(L)}function fs(L){let H=Ve.get(L).programs;H!==void 0&&(H.forEach(function(te){ce.releaseProgram(te)}),L.isShaderMaterial&&ce.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,te,j,K,Te){H===null&&(H=st);let Pe=K.isMesh&&K.matrixWorld.determinantAffine()<0,we=bm(L,H,te,j,K);Me.setMaterial(j,Pe);let Ce=te.index,Fe=1;if(j.wireframe===!0){if(Ce=J.getWireframeAttribute(te),Ce===void 0)return;Fe=2}let Ke=te.drawRange,ht=te.attributes.position,De=Ke.start*Fe,ut=(Ke.start+Ke.count)*Fe;Te!==null&&(De=Math.max(De,Te.start*Fe),ut=Math.min(ut,(Te.start+Te.count)*Fe)),Ce!==null?(De=Math.max(De,0),ut=Math.min(ut,Ce.count)):ht!=null&&(De=Math.max(De,0),ut=Math.min(ut,ht.count));let Ht=ut-De;if(Ht<0||Ht===1/0)return;ye.setup(K,j,we,te,Ce);let It,At=ie;if(Ce!==null&&(It=P.get(Ce),At=be,At.setIndex(It)),K.isMesh)j.wireframe===!0?(Me.setLineWidth(j.wireframeLinewidth*zt()),At.setMode(q.LINES)):At.setMode(q.TRIANGLES);else if(K.isLine){let vn=j.linewidth;vn===void 0&&(vn=1),Me.setLineWidth(vn*zt()),K.isLineSegments?At.setMode(q.LINES):K.isLineLoop?At.setMode(q.LINE_LOOP):At.setMode(q.LINE_STRIP)}else K.isPoints?At.setMode(q.POINTS):K.isSprite&&At.setMode(q.TRIANGLES);if(K.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))At.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let vn=K._multiDrawStarts,Ne=K._multiDrawCounts,Cn=K._multiDrawCount,xt=Ce?P.get(Ce).bytesPerElement:1,Us=Ve.get(j).currentProgram.getUniforms();for(let xn=0;xn<Cn;xn++)Us.setValue(q,"_gl_DrawID",xn),At.render(vn[xn]/xt,Ne[xn])}else if(K.isInstancedMesh)At.renderInstances(De,Ht,K.count);else if(te.isInstancedBufferGeometry){let vn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ne=Math.min(te.instanceCount,vn);At.renderInstances(De,Ht,Ne)}else At.render(De,Ht)};function wu(L,H,te,j){I!==null&&L.isNodeMaterial&&I.setObject(j,L),Re===!0&&oe.setState(L,te,!1),L.transparent===!0&&L.side===lt&&L.forceSinglePass===!1?(L.side=Pn,L.needsUpdate=!0,Kr(L,H,j),L.side=Ci,L.needsUpdate=!0,Kr(L,H,j),L.side=lt):Kr(L,H,j)}this.compile=function(L,H,te=null){te===null&&(te=L),I!==null&&I.renderStart(L,H,te),b=re.get(te),b.init(H),M.push(b),te.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),L!==te&&L.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),Ie=this.localClippingEnabled,Re=oe.init(this.clippingPlanes,Ie),Re===!0&&oe.setGlobalState(this.clippingPlanes,H),I!==null&&_e.render(b.state.shadowsArray,te,H);let j=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Te=K.material;if(Te)if(Array.isArray(Te))for(let Pe=0;Pe<Te.length;Pe++){let we=Te[Pe];wu(we,te,H,K),j.add(we)}else wu(Te,te,H,K),j.add(Te)}),b=M.pop(),I!==null&&I.renderEnd(),j},this.compileAsync=function(L,H,te=null){let j=this.compile(L,H,te);return new Promise(K=>{function Te(){if(j.forEach(function(Pe){let Ce=Ve.get(Pe).currentProgram;(Ce===void 0||Ce.isReady())&&j.delete(Pe)}),j.size===0){K(L);return}setTimeout(Te,10)}Rt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ec=null;function ym(L){Ec&&Ec(L)}function Su(){Fs.stop()}function Tu(){Fs.start()}let Fs=new yd;Fs.setAnimationLoop(ym),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(L){Ec=L,pe.setAnimationLoop(L),L===null?Fs.stop():Fs.start()},pe.addEventListener("sessionstart",Su),pe.addEventListener("sessionend",Tu),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(L,H);let te=pe.enabled===!0&&pe.isPresenting===!0,j=T!==null&&(B===null||te)&&T.begin(E,B);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(H),H=pe.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,H,B),b=re.get(L,M.length),b.init(H),b.state.textureUnits=Ue.getTextureUnits(),M.push(b),ve.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Le.setFromArrayCamera(H):de.setFromProjectionMatrix(ve,si,H.reversedDepth),Ie=this.localClippingEnabled,Re=oe.init(this.clippingPlanes,Ie),w=Se.get(L,v.length),w.init(),v.push(w),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Pe=E.xr.getDepthSensingMesh();Pe!==null&&Cc(Pe,H,-1/0,E.sortObjects)}Cc(L,H,0,E.sortObjects),w.finish(),I!==null&&I.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(he,ge),mt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,mt&&G.addToRenderList(w,L),this.info.autoReset===!0&&this.info.reset(),Re===!0&&oe.beginShadows();let K=b.state.shadowsArray;if(_e.render(K,L,H),Re===!0&&oe.endShadows(),(j&&T.hasRenderPass())===!1){let Pe=w.opaque,we=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Ce=H.cameras;if(we.length>0)for(let Fe=0,Ke=Ce.length;Fe<Ke;Fe++){let ht=Ce[Fe];Eu(Pe,we,L,ht)}mt&&G.render(L);for(let Fe=0,Ke=Ce.length;Fe<Ke;Fe++){let ht=Ce[Fe];Au(w,L,ht,ht.viewport)}}else we.length>0&&Eu(Pe,we,L,H),mt&&G.render(L),Au(w,L,H)}B!==null&&F===0&&(Ue.updateMultisampleRenderTarget(B),Ue.updateRenderTargetMipmap(B)),j&&T.end(E),L.isScene===!0&&L.onAfterRender(E,L,H),ye.resetDefaultState(),N=-1,V=null,M.pop(),M.length>0?(b=M[M.length-1],Ue.setTextureUnits(b.state.textureUnits),Re===!0&&oe.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function Cc(L,H,te,j){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)te=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){let Pe=H.isArrayCamera?Le:de;if(!L.frustumCulled||L.intersectsFrustum(Pe)){j&&ct.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ve);let we=fe.update(L),Ce=L.material;Ce.visible&&w.push(L,we,Ce,te,ct.z,null,H)}}else if(L.isMesh||L.isLine||L.isPoints){let Pe=H.isArrayCamera?Le:de;if(!L.frustumCulled||L.intersectsFrustum(Pe)){let we=fe.update(L),Ce=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ct.copy(L.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ct.copy(we.boundingSphere.center)),ct.applyMatrix4(L.matrixWorld).applyMatrix4(ve)),Array.isArray(Ce)){let Fe=we.groups;for(let Ke=0,ht=Fe.length;Ke<ht;Ke++){let De=Fe[Ke],ut=Ce[De.materialIndex];ut&&ut.visible&&w.push(L,we,ut,te,ct.z,De,H)}}else Ce.visible&&w.push(L,we,Ce,te,ct.z,null,H)}}}let Te=L.children;for(let Pe=0,we=Te.length;Pe<we;Pe++)Cc(Te[Pe],H,te,j)}function Au(L,H,te,j){let{opaque:K,transmissive:Te,transparent:Pe}=L;b.setupLightsView(te),Re===!0&&oe.setGlobalState(E.clippingPlanes,te),j&&Me.viewport(W.copy(j)),K.length>0&&ca(K,H,te),Te.length>0&&ca(Te,H,te),Pe.length>0&&ca(Pe,H,te),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Eu(L,H,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let De=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new bt(1,1,{generateMipmaps:!0,type:De?Dn:Mn,minFilter:Gt,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Te=b.state.transmissionRenderTarget[j.id],Pe=j.viewport||W;Te.setSize(Pe.z*E.transmissionResolutionScale,Pe.w*E.transmissionResolutionScale);let we=E.getRenderTarget(),Ce=E.getActiveCubeFace(),Fe=E.getActiveMipmapLevel();E.setRenderTarget(Te),E.getClearColor(Y),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),mt&&G.render(te);let Ke=E.toneMapping;E.toneMapping=Ii;let ht=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),Re===!0&&oe.setGlobalState(E.clippingPlanes,j),ca(L,te,j),Ue.updateMultisampleRenderTarget(Te),Ue.updateRenderTargetMipmap(Te),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ut=0,Ht=H.length;ut<Ht;ut++){let It=H[ut],{object:At,geometry:vn,material:Ne,group:Cn}=It;if(Ne.side===lt&&At.layers.test(j.layers)){let xt=Ne.side;Ne.side=Pn,Ne.needsUpdate=!0,Cu(At,te,j,vn,Ne,Cn),Ne.side=xt,Ne.needsUpdate=!0,De=!0}}De===!0&&(Ue.updateMultisampleRenderTarget(Te),Ue.updateRenderTargetMipmap(Te))}E.setRenderTarget(we,Ce,Fe),E.setClearColor(Y,se),ht!==void 0&&(j.viewport=ht),E.toneMapping=Ke}function ca(L,H,te){let j=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Te=L.length;K<Te;K++){let Pe=L[K],{object:we,geometry:Ce,group:Fe}=Pe,Ke=Pe.material;Ke.allowOverride===!0&&j!==null&&(Ke=j),we.layers.test(te.layers)&&Cu(we,H,te,Ce,Ke,Fe)}}function Cu(L,H,te,j,K,Te){I!==null&&K.isNodeMaterial&&I.setObject(L,K),L.onBeforeRender(E,H,te,j,K,Te),L.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(E,H,te,j,L,Te),K.transparent===!0&&K.side===lt&&K.forceSinglePass===!1?(K.side=Pn,K.needsUpdate=!0,E.renderBufferDirect(te,H,j,K,L,Te),K.side=Ci,K.needsUpdate=!0,E.renderBufferDirect(te,H,j,K,L,Te),K.side=lt):E.renderBufferDirect(te,H,j,K,L,Te),L.onAfterRender(E,H,te,j,K,Te)}function Ru(L){let H=0;for(let te of L)te.texture!==null&&H++;return H}function Kr(L,H,te){H.isScene!==!0&&(H=st);let j=Ve.get(L),K=b.state.lights,Te=b.state.shadowsArray,Pe=K.state.version,we=ce.getParameters(L,K.state,Te,H,te,b.state.lightProbeGridArray),Ce=ce.getProgramCacheKey(we),Fe=j.programs;j.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;let Ke=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;j.envMap=z.get(L.envMap||j.environment,Ke),j.envMapRotation=j.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,Fe===void 0&&(L.addEventListener("dispose",_t),Fe=new Map,j.programs=Fe,j.programVariants=new Map);let ht=Fe.get(Ce);if(ht!==void 0){if(j.currentProgram===ht&&j.lightsStateVersion===Pe)return Pu(L,we),ht}else we.uniforms=ce.getUniforms(L),I!==null&&L.isNodeMaterial&&I.build(L,te,we),L.onBeforeCompile(we,E),ht=ce.acquireProgram(we,Ce),Fe.set(Ce,ht),j.uniforms=we.uniforms;let De=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(De.clippingPlanes=oe.uniform),Pu(L,we),j.needsLights=wm(L),j.lightsStateVersion=Pe,j.needsLights&&(De.ambientLightColor.value=K.state.ambient,De.lightProbe.value=K.state.probe,De.sunLights.value=K.state.sun,De.sunLightShadows.value=K.state.sunShadow,De.directionalLights.value=K.state.directional,De.directionalLightShadows.value=K.state.directionalShadow,De.spotLights.value=K.state.spot,De.spotLightShadows.value=K.state.spotShadow,De.rectAreaLights.value=K.state.rectArea,De.ltc_1.value=K.state.rectAreaLTC1,De.ltc_2.value=K.state.rectAreaLTC2,De.pointLights.value=K.state.point,De.pointLightShadows.value=K.state.pointShadow,De.hemisphereLights.value=K.state.hemi,De.sunShadowMatrix.value=K.state.sunShadowMatrix,De.sunShadowCascade.value=K.state.sunShadowCascade,De.directionalShadowMatrix.value=K.state.directionalShadowMatrix,De.spotLightMatrix.value=K.state.spotLightMatrix,De.spotLightMap.value=K.state.spotLightMap,De.pointShadowMatrix.value=K.state.pointShadowMatrix),j.numLightProbeGrids=Ru(b.state.lightProbeGridArray),j.currentProgram=ht,j.uniformsList=null,ht}function _m(L,H,te,j,K){let Te=Ve.get(L),Pe=Te.currentProgram.id+","+j+","+K,we=Te.programVariants.get(Pe);return we===void 0?(we=Kr(L,H,te),Te.programVariants.set(Pe,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=j,Te.toneMapping=K),we}function Iu(L){if(L.uniformsList===null){let H=L.currentProgram.getUniforms();L.uniformsList=Fr.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function Pu(L,H){let te=Ve.get(L);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function bm(L,H,te,j,K){H.isScene!==!0&&(H=st),Ue.resetTextureUnits();let Te=H.fog,Pe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,we=B===null?E.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ft.workingColorSpace,Ce=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Fe=z.get(j.envMap||Pe,Ce),Ke=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ht=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),De=!!te.morphAttributes.position,ut=!!te.morphAttributes.normal,Ht=!!te.morphAttributes.color,It=Ii;j.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(It=E.toneMapping);let At=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,vn=At!==void 0?At.length:0,Ne=Ve.get(j),Cn=b.state.lights;if(Re===!0&&(Ie===!0||L!==V)){let Ft=L===V&&j.id===N;oe.setState(j,L,Ft)}let xt=!1,Us=!1;j.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Cn.state.version||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==Fe||j.fog===!0&&Ne.fog!==Te||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==Ke||Ne.vertexTangents!==ht||Ne.morphTargets!==De||Ne.morphNormals!==ut||Ne.morphColors!==Ht||Ne.morphTargetsCount!==vn||Ne.numLightProbeGrids!==Ru(b.state.lightProbeGridArray)?xt=!0:(Ne.outputColorSpace!==we||Ne.toneMapping!==It)&&(Us=!0):(xt=!0,Ne.__version=j.version);let xn=Ne.currentProgram;(xt===!0||Us===!0)&&(xn=Us===!0?_m(j,H,K,we,It):Kr(j,H,K),I&&j.isNodeMaterial&&I.onUpdateProgram(j,xn,Ne));let ha=!1,ds=!1,zs=!1,gt=xn.getUniforms(),hn=Ne.uniforms;if(Me.useProgram(xn.program)&&(ha=!0,ds=!0,zs=!0),j.id!==N&&(N=j.id,ds=!0),ha||V!==L){Me.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),gt.setValue(q,"projectionMatrix",L.projectionMatrix),gt.setValue(q,"viewMatrix",L.matrixWorldInverse);let nn=gt.map.cameraPosition;nn!==void 0&&nn.setValue(q,St.setFromMatrixPosition(L.matrixWorld)),Tt.logarithmicDepthBuffer&&gt.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&gt.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),V!==L&&(V=L,ds=!0,zs=!0)}if(Ne.needsLights&&(Cn.state.sunShadowMap.length>0&&gt.setValue(q,"sunShadowMap",Cn.state.sunShadowMap,Ue),Cn.state.directionalShadowMap.length>0&&gt.setValue(q,"directionalShadowMap",Cn.state.directionalShadowMap,Ue),Cn.state.spotShadowMap.length>0&&gt.setValue(q,"spotShadowMap",Cn.state.spotShadowMap,Ue),Cn.state.pointShadowMap.length>0&&gt.setValue(q,"pointShadowMap",Cn.state.pointShadowMap,Ue)),K.isSkinnedMesh){gt.setOptional(q,K,"bindMatrix"),gt.setOptional(q,K,"bindMatrixInverse");let Ft=K.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),gt.setValue(q,"boneTexture",Ft.boneTexture,Ue))}K.isBatchedMesh&&(gt.setOptional(q,K,"batchingTexture"),gt.setValue(q,"batchingTexture",K._matricesTexture,Ue),gt.setOptional(q,K,"batchingIdTexture"),gt.setValue(q,"batchingIdTexture",K._indirectTexture,Ue),gt.setOptional(q,K,"batchingColorTexture"),K._colorsTexture!==null&&gt.setValue(q,"batchingColorTexture",K._colorsTexture,Ue));let fi=te.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&le.update(K,te,xn),(ds||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,gt.setValue(q,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(hn.envMapIntensity.value=H.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=ry()),ds){if(gt.setValue(q,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&Mm(hn,zs),Te&&j.fog===!0&&xe.refreshFogUniforms(hn,Te),xe.refreshMaterialUniforms(hn,j,ne,Q,b.state.transmissionRenderTarget[L.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Ft=y,nn=0;for(let Hi of b.state.lightProbeGridArray)Hi.texture!==null&&(Ft.textures[nn]=Hi.texture,Ft.min[nn]=Hi.boundingBox.min,Ft.max[nn]=Hi.boundingBox.max,Ft.resolution[nn]=Hi.resolution,nn++);for(let Hi in Ft)Ft[Hi].length=nn;hn.probesSH.value=Ft.textures,hn.probesMin.value=Ft.min,hn.probesMax.value=Ft.max,hn.probesResolution.value=Ft.resolution}Fr.upload(q,Iu(Ne),hn,Ue)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Fr.upload(q,Iu(Ne),hn,Ue),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&gt.setValue(q,"center",K.center),gt.setValue(q,"modelViewMatrix",K.modelViewMatrix),gt.setValue(q,"normalMatrix",K.normalMatrix),gt.setValue(q,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let Ft=j.uniformsGroups;for(let nn=0,Hi=Ft.length;nn<Hi;nn++){let Du=Ft[nn];ze.update(Du,xn),ze.bind(Du,xn)}}return xn}function Mm(L,H){L.ambientLightColor.needsUpdate=H,L.lightProbe.needsUpdate=H,L.sunLights.needsUpdate=H,L.sunLightShadows.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function wm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(L,H,te){let j=Ve.get(L);j.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ve.get(L.texture).__webglTexture=H,Ve.get(L.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,H){let te=Ve.get(L);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(L,H=0,te=0){B=L,U=H,F=te;let j=null,K=!1,Te=!1;if(L){let we=Ve.get(L);if(we.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(q.FRAMEBUFFER,we.__webglFramebuffer),W.copy(L.viewport),ee.copy(L.scissor),ae=L.scissorTest,Me.viewport(W),Me.scissor(ee),Me.setScissorTest(ae),N=-1;return}else if(we.__webglFramebuffer===void 0)Ue.setupRenderTarget(L);else if(we.__hasExternalTextures)Ue.rebindTextures(L,Ve.get(L.texture).__webglTexture,Ve.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ke=L.depthTexture;if(we.__boundDepthTexture!==Ke){if(Ke!==null&&Ve.has(Ke)&&(L.width!==Ke.image.width||L.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(L)}}let Ce=L.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let Fe=Ve.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Fe[H])?j=Fe[H][te]:j=Fe[H],K=!0):L.samples>0&&Ue.useMultisampledRTT(L)===!1?j=Ve.get(L).__webglMultisampledFramebuffer:Array.isArray(Fe)?j=Fe[te]:j=Fe,W.copy(L.viewport),ee.copy(L.scissor),ae=L.scissorTest}else W.copy(O).multiplyScalar(ne).floor(),ee.copy(Z).multiplyScalar(ne).floor(),ae=ue;if(te!==0&&(j=R),Me.bindFramebuffer(q.FRAMEBUFFER,j)&&Me.drawBuffers(L,j),Me.viewport(W),Me.scissor(ee),Me.setScissorTest(ae),K){let we=Ve.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,we.__webglTexture,te)}else if(Te){let we=H;for(let Ce=0;Ce<L.textures.length;Ce++){let Fe=Ve.get(L.textures[Ce]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ce,Fe.__webglTexture,te,we)}}else if(L!==null&&te!==0){let we=Ve.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,we.__webglTexture,te)}N=-1};function Lu(L){let H=Ve.get(L);return(H.__readFormat!==L.format||H.__readType!==L.type)&&(H.__readFormat=L.format,H.__readType=L.type,H.__formatReadable=Tt.textureFormatReadable(L.format),H.__typeReadable=Tt.textureTypeReadable(L.type)),H}this.readRenderTargetPixels=function(L,H,te,j,K,Te,Pe,we=0){if(!(L&&L.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ce=Ce[Pe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){Me.bindFramebuffer(q.FRAMEBUFFER,Ce);try{let Fe=L.textures[we],Ke=Fe.format,ht=Fe.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+we);let De=Lu(Fe);if(De.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-j&&te>=0&&te<=L.height-K&&q.readPixels(H,te,j,K,me.convert(Ke),me.convert(ht),Te)}finally{let Fe=B!==null?Ve.get(B).__webglFramebuffer:null;Me.bindFramebuffer(q.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(L,H,te,j,K,Te,Pe,we=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ce=Ce[Pe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(H>=0&&H<=L.width-j&&te>=0&&te<=L.height-K){Me.bindFramebuffer(q.FRAMEBUFFER,Ce);let Fe=L.textures[we],Ke=Fe.format,ht=Fe.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+we);let De=Lu(Fe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ut),q.bufferData(q.PIXEL_PACK_BUFFER,Te.byteLength,q.STREAM_READ),q.readPixels(H,te,j,K,me.convert(Ke),me.convert(ht),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Ht=B!==null?Ve.get(B).__webglFramebuffer:null;Me.bindFramebuffer(q.FRAMEBUFFER,Ht);let It=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Xf(q,It,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ut),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Te),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ut),q.deleteSync(It),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,H=null,te=0){let j=Math.pow(2,-te),K=Math.floor(L.image.width*j),Te=Math.floor(L.image.height*j),Pe=H!==null?H.x:0,we=H!==null?H.y:0;Ue.setTexture2D(L,0),q.copyTexSubImage2D(q.TEXTURE_2D,te,0,0,Pe,we,K,Te),Me.unbindTexture()},this.copyTextureToTexture=function(L,H,te=null,j=null,K=0,Te=0){let Pe,we,Ce,Fe,Ke,ht,De,ut,Ht,It=L.isCompressedTexture?L.mipmaps[Te]:L.image;if(te!==null)Pe=te.max.x-te.min.x,we=te.max.y-te.min.y,Ce=te.isBox3?te.max.z-te.min.z:1,Fe=te.min.x,Ke=te.min.y,ht=te.isBox3?te.min.z:0;else{let gt=Math.pow(2,-K);Pe=Math.floor(It.width*gt),we=Math.floor(It.height*gt),L.isDataArrayTexture?Ce=It.depth:L.isData3DTexture?Ce=Math.floor(It.depth*gt):Ce=1,Fe=0,Ke=0,ht=0}j!==null?(De=j.x,ut=j.y,Ht=j.z):(De=0,ut=0,Ht=0);let At=me.convert(H.format),vn=me.convert(H.type),Ne;H.isData3DTexture?(Ue.setTexture3D(H,0),Ne=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ue.setTexture2DArray(H,0),Ne=q.TEXTURE_2D_ARRAY):(Ue.setTexture2D(H,0),Ne=q.TEXTURE_2D),Me.activeTexture(q.TEXTURE0),Me.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),Me.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Me.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let Cn=Me.getParameter(q.UNPACK_ROW_LENGTH),xt=Me.getParameter(q.UNPACK_IMAGE_HEIGHT),Us=Me.getParameter(q.UNPACK_SKIP_PIXELS),xn=Me.getParameter(q.UNPACK_SKIP_ROWS),ha=Me.getParameter(q.UNPACK_SKIP_IMAGES);Me.pixelStorei(q.UNPACK_ROW_LENGTH,It.width),Me.pixelStorei(q.UNPACK_IMAGE_HEIGHT,It.height),Me.pixelStorei(q.UNPACK_SKIP_PIXELS,Fe),Me.pixelStorei(q.UNPACK_SKIP_ROWS,Ke),Me.pixelStorei(q.UNPACK_SKIP_IMAGES,ht);let ds=L.isDataArrayTexture||L.isData3DTexture,zs=H.isDataArrayTexture||H.isData3DTexture;if(L.isDepthTexture){let gt=Ve.get(L),hn=Ve.get(H),fi=Ve.get(gt.__renderTarget),Ft=Ve.get(hn.__renderTarget);Me.bindFramebuffer(q.READ_FRAMEBUFFER,fi.__webglFramebuffer),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let nn=0;nn<Ce;nn++)ds&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ve.get(L).__webglTexture,K,ht+nn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ve.get(H).__webglTexture,Te,Ht+nn)),q.blitFramebuffer(Fe,Ke,Fe+Pe,Ke+we,De,ut,De+Pe,ut+we,q.DEPTH_BUFFER_BIT,q.NEAREST);Me.bindFramebuffer(q.READ_FRAMEBUFFER,null),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||Ve.has(L)){let gt=Ve.get(L),hn=Ve.get(H);Me.bindFramebuffer(q.READ_FRAMEBUFFER,C),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,D);for(let fi=0;fi<Ce;fi++)ds?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,gt.__webglTexture,K,ht+fi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,gt.__webglTexture,K),zs?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,hn.__webglTexture,Te,Ht+fi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,hn.__webglTexture,Te),K!==0?q.blitFramebuffer(Fe,Ke,Fe+Pe,Ke+we,De,ut,De+Pe,ut+we,q.COLOR_BUFFER_BIT,q.NEAREST):zs?q.copyTexSubImage3D(Ne,Te,De,ut,Ht+fi,Fe,Ke,Pe,we):q.copyTexSubImage2D(Ne,Te,De,ut,Fe,Ke,Pe,we);Me.bindFramebuffer(q.READ_FRAMEBUFFER,null),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else zs?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Ne,Te,De,ut,Ht,Pe,we,Ce,At,vn,It.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Ne,Te,De,ut,Ht,Pe,we,Ce,At,It.data):q.texSubImage3D(Ne,Te,De,ut,Ht,Pe,we,Ce,At,vn,It):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Te,De,ut,Pe,we,At,vn,It.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Te,De,ut,It.width,It.height,At,It.data):q.texSubImage2D(q.TEXTURE_2D,Te,De,ut,Pe,we,At,vn,It);Me.pixelStorei(q.UNPACK_ROW_LENGTH,Cn),Me.pixelStorei(q.UNPACK_IMAGE_HEIGHT,xt),Me.pixelStorei(q.UNPACK_SKIP_PIXELS,Us),Me.pixelStorei(q.UNPACK_SKIP_ROWS,xn),Me.pixelStorei(q.UNPACK_SKIP_IMAGES,ha),Te===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Ne),Me.unbindTexture()},this.initRenderTarget=function(L){Ve.get(L).__webglFramebuffer===void 0&&Ue.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ue.setTextureCube(L,0):L.isData3DTexture?Ue.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ue.setTexture2DArray(L,0):Ue.setTexture2D(L,0),Me.unbindTexture()},this.resetState=function(){U=0,F=0,B=null,Me.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function dt(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,i|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function oy(i=1024){let e=new Uint8Array(i*i),t=dt(929225),n=(o,a,h)=>{let c=(o+i)%i+(a+i)%i*i;e[c]=Math.min(255,e[c]+h)};function s(o,a,h,c,u,f){let l=Math.ceil(1.5*h),d=Math.cos(f),m=Math.sin(f),_=h>2.9;for(let p=-l;p<=l;p++)for(let g=-l;g<=l;g++){let x=o+g-Math.floor(o),S=a+p-Math.floor(a),y=(x*d+S*m)/h,w=(x*m-S*d)/(u*h),b=y*y+w*w;if(b>1.64)continue;let v=Math.exp(-2.14*b);_&&(v=.37*v+.446*Math.exp(-18*(b-.62)**2)),n(Math.floor(o)-g,Math.floor(a)-p,v*c)}}for(let o=0;o<16500;o++){let a=t()*i,h=t()*i,c=t()**6;s(a,h,.68+2.02*c,38+t()**3*187,.61+.39*t(),6.283*t())}for(let o=0;o<653;o++){let a=t()*i,h=t()*i,c=1.83+6.1*t()**3;s(a,h,c,43+92*t(),.71+.29*t(),6.283*t());for(let u=0;u<6;u++)s(a+(t()-.5)*c*5,h+(t()-.5)*c*5,1.07,51+t()*111,.781,1)}let r=new Dt(e,i,i,pn);return r.generateMipmaps=!0,r.minFilter=Gt,r.magFilter=ot,r.wrapS=r.wrapT=Vt,r.needsUpdate=!0,r}var Id=`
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
`,Pd=`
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
`;function Ld(){return{solarDisc:{value:new Ze},warmth:{value:0},lensDepth:{value:null},cloudMask:{value:null},lensTexture:{value:oy()}}}var zr=new k;function Dd(i,e,t,n,s){let r=i.solarDisc.value,o=e.sunward.value;zr.copy(o).transformDirection(t.matrixWorldInverse);let a=Math.max(0,Math.min(1,(o.y+.012)/.069));if(r.set(.5,.5,0,0),i.lensDepth.value=n,i.cloudMask.value=s,i.warmth.value=e.climate.value.z,zr.z>=-.05||a<=0)return;let h=-.5*t.projectionMatrix.elements[5]/zr.z,c=zr.x*h/t.aspect,u=zr.y*h,f=1-wn.smoothstep(Math.max(Math.abs(c),Math.abs(u)),.38,.519),l=wn.smoothstep(-zr.z,.68,.969);r.set(c+.5,u+.5,a*f*l,(.014+.005*e.climate.value.z)*h)}var ay=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,ly=`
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
}`;function Nd(i,e){let t=1,n=0;for(;i>0;i=Math.floor(i/e))t/=e,n+=t*(i%e);return n}function Fd(i){let e=new et,t=new et,n=new et,s=new k,r=new k,o=new bn,a=new k,h=new k,c=Array.from({length:2},()=>new bt(1,1,{...i,depthBuffer:!1})),u=Object.fromEntries(Object.entries({currentImage:null,previousImage:null,sceneDepth:null,reprojection:new et,subject:new et,cameraRange:new Be,focus:new Ze,enable:0,moving:0,boost:0}).map(([g,x])=>[g,{value:x}])),f=new qe(new Mt(2,2),new Xe({vertexShader:ay,fragmentShader:ly,uniforms:u,depthTest:!1,depthWrite:!1}));f.frustumCulled=!1;let l=0,d=-1,m=0;function _(g,x,S){let y=l%12+1,w=g.projectionMatrix,b=x.height<930?1.86:1.59;w.elements[8]=(Nd(y,2)-.5)*b/x.width,w.elements[9]=(Nd(y,3)-.5)*b/x.height,g.projectionMatrixInverse.copy(w).invert(),S.jitter?.(l)}function p(g,x,S,y,w,b){let v=c[l&1],M=c[1-(l&1)],T=M.width!==S.width||M.height!==S.height;v.setSize(S.width,S.height);let E=x.position,A=o.angleTo(x.quaternion),I=r.distanceTo(E);e.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),u.enable.value=+(l>0&&!T&&Math.abs(d-y)<.124&&Math.abs(m-x.fov)<5&&I<22&&A<.27),u.moving.value=Math.min(1,I*3.3+A*86);let R=x.matrixWorld,C=x.projectionMatrixInverse;u.reprojection.value.copy(t).multiply(R).multiply(C),h.subVectors(s,w),n.makeTranslation(h),u.subject.value.copy(t).multiply(n).multiply(R).multiply(C),u.currentImage.value=S.texture,u.previousImage.value=M.texture,u.sceneDepth.value=S.depthTexture,u.cameraRange.value.set(x.near,x.far),u.boost.value=b,a.copy(w),a.y+=1,a.applyMatrix4(x.matrixWorldInverse);let D=-a.z;return a.applyMatrix4(x.projectionMatrix),u.focus.value.set(a.x*.5+.5,a.y*.5+.5,D,D>.1?1.05*x.projectionMatrix.elements[5]/D:0),g.setRenderTarget(v),g.render(f,x),r.copy(E),o.copy(x.quaternion),m=x.fov,d=y,t.copy(e),s.copy(w),l++,x.updateProjectionMatrix(),v}return{begin:_,filter:p}}var Ud=`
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
`,Xo=new k;function zd(){return{emergence:{value:new Ze},lightFan:{value:new k}}}function kd(i,e,t,n){let s=e?.cloud,r=i.emergence.value;if(!s||e.film!=null){r.set(0,0,0,0);return}let o=t.sunward.value,a=wn.smoothstep(o.y,-.007,.096),h=Math.min(1,a*1.45);if(r.set(s.inside*(.63+.37*a),s.light*h,s.edge*h,s.age),r.y<.001)return;Xo.copy(o).transformDirection(n.matrixWorldInverse);let c=.5*n.projectionMatrix.elements[5]/Math.max(.3,-Xo.z),u=Xo.x*c/n.aspect,f=Xo.y*c,l=Math.max(1,Math.abs(u)/.78,Math.abs(f)/.749);u/=l,f/=l;let d=wn.smoothstep(-Xo.z,-.12,.97);i.lightFan.value.set(.5+u,.5+f*d+.764*(1-d),d)}var cy="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",hy=`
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
}`,uy=`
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
}`,Od=`
${Pd}
${Ud}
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
}`;function Bd(i){let e=new nc({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new Rr,n=new Rr,s=new un(56,1,.12,24e3);t.fog=new go(11589358,46e-5);let r=new Po(16773075,2.4);r.position.set(-.52,.63,-.52);let o=new Ro(16775666,10070698,2);t.add(o,r);let a={type:e.extensions.has("EXT_color_buffer_float")?Dn:Mn},h=Fd(a),c=new bt(2,2,{...a,depthTexture:new fn(2,2)}),u=new bt(2,2,{...a,depthBuffer:!1}),f=new bt(1,1,{...a,depthBuffer:!1}),[l,d,m,_]=Array.from({length:4},()=>new bt(2,2,{...a,depthBuffer:!1})),p=Object.fromEntries(Object.entries({original:c.texture,inputTex:null,blurred:d.texture,wide:_.texture,backplate:f.texture,boost:0,pulse:0,at:0,aspect:1,lens:new Be,slip:new k(0,0,1),stepSize:new Be,first:0,focus:new Be,delta:new Be}).map(([R,C])=>[R,{value:C}]));Object.assign(p,Ld(),zd());let g=new Mt(2,2),x=R=>{let C=new qe(g,new Xe({uniforms:p,vertexShader:R===Od?Id:cy,fragmentShader:R,depthTest:!1,depthWrite:!1}));return C.frustumCulled=!1,C},S=x(hy),y=x(uy),w=x(Od),b=1;function v(R){b=R;let C=innerWidth/innerHeight,D=Math.min(Math.max(innerWidth*innerHeight<55e4?1.14:.8,devicePixelRatio*[.82,1.21,1.5][R]),Math.sqrt([144e4,8294400,10485760][R]/(innerWidth*innerHeight))),U=Math.round(innerWidth*D),F=Math.round(innerHeight*D);e.setSize(U,F,!1),c.setSize(U,F);for(let B of[l,d,m,_])B.setSize(Math.ceil(U/(B===l||B===d?3:9)),Math.ceil(F/(B===l||B===d?3:9)));p.aspect.value=C,p.delta.value.set(1/U,1/F),s.aspect=C,s.updateProjectionMatrix()}function M(R,C,D,U,F=0){p.inputTex.value=R.texture,p.stepSize.value.set(D/C.width,U/C.height),p.first.value=F,e.setRenderTarget(C),e.render(S,s)}let T=new k,E=new ke;function A(R,C,D,U,F,B){R.setHour(B?.hour,c.height);let N=R.light.uniforms;r.position.copy(N.uSun.value),r.color.set(16773075).multiply(E.setFromVector3(N.keyLight.value)),o.color.set(16775666).multiply(E.setFromVector3(N.skyFill.value)),o.groundColor.set(10070698).multiply(E.setFromVector3(N.skyFill.value)),U*=(B?.impact??1)*(.197+.803*(1-wn.smoothstep(B?.burst??5,.137,.52))),F*=B?.impact??1;for(let ae of t.children)ae.userData.prepareShadow?.(e,s,b,C,N);t.userData.clipmap?.(s,b),t.userData.cloudShadows?.(e,s,b,C),t.userData.strata?.(s,b),t.userData.sunDepth?.draw(e,s,b,C),t.userData.grassShadow?.(e,s,b,C),t.userData.lake?.(e,s,c,R,b),h.begin(s,c,R),e.autoClear=!0,e.setRenderTarget(c),e.render(t,s),R.composite(e,s,c);let V=n.userData.condensation;V?.group.visible&&(u.setSize(c.width,c.height),e.initRenderTarget(u),e.copyTextureToTexture(c.texture,u.texture),V.texture.value=u.texture),e.autoClear=!1,e.setRenderTarget(c),e.render(n,s);let W=h.filter(e,s,c,C,D,U);p.original.value=W.texture,Dd(p,N,s,c.depthTexture,R.coverage),kd(p,B,N,s),M(W,l,1,0,1),M(l,d,0,1),M(d,m,1.7,0),M(m,_,0,1.7),T.copy(D),T.y+=.87,T.project(s),(!Number.isFinite(T.x)||Math.abs(T.x)+Math.abs(T.y)>1.3)&&T.set(0,0,0),p.focus.value.set(.5+T.x*.5,.5+T.y*.5),p.lens.value.set(B?.focusDistance||1,B?.aperture||0),p.lens.value.y>0&&(f.setSize(Math.ceil(c.width/4),Math.ceil(c.height/4)),e.setRenderTarget(f),e.render(y,s));let ee=p.slip.value.set(0,0,1);B?.speed>6&&U>.04&&(ee.copy(B.v).transformDirection(s.matrixWorldInverse),ee.z=-ee.z),p.at.value=C,p.boost.value=U,p.pulse.value=F,e.setRenderTarget(null),e.render(w,s)}async function I(){let R=e.getRenderTarget(),C;try{e.setRenderTarget(c),C=Promise.all([e.compileAsync(t,s),e.compileAsync(n,s)]),u.setSize(c.width,c.height),e.initRenderTarget(u)}finally{e.setRenderTarget(R)}await C;let D=[];function U(F){F.visible||(D.push(F),F.visible=!0)}try{e.setRenderTarget(c),n.traverse(U),n.userData.condensation.texture.value=u.texture,e.render(n,s);for(let F of t.userData.wind.effects)U(F),e.render(F,s)}finally{for(let F of D)F.visible=!1;e.setRenderTarget(R)}}return{scene:t,fx:n,camera:s,resize:v,render:A,renderer:e,prepare:I}}var He=(i,e=0,t=1)=>i<e?e:i>t?t:i;function $(i,e,t){return t=He((t-i)/(e-i)),t*t*(3-2*t)}function Vd(i){let e=document.createElement("canvas");e.width=e.height=2304;let t=e.getContext("2d");return t.drawImage(i,0,0),t.getImageData(0,0,2304,2304).data}function fy(i){let e=new Float32Array(5308416);for(let t=0;t<e.length;){let n=0;for(let s=0;s<2304;s++,t++){let r=i[t]+256*i[t+e.length];n=n+(r>>1^-(r&1))&65535,e[t]=n*.05-80}}return e}function Gd(i){let e=fy(i["relief.bin"]),t=Vd(i["biomes.webp"]),n=Vd(i["sun.webp"]),s=h=>2304-Math.abs(Math.abs(h*.25+2304/2)%(2304*2)-2304);function r(h,c){let u=s(h),f=s(c),l=Math.min(u|0,2302),d=Math.min(f|0,2302),m=u-l,_=f-d,p=l+d*2304;return(e[p]*(1-m)+e[p+1]*m)*(1-_)+(e[p+2304]*(1-m)+e[p+2304+1]*m)*_}let o=(h,c)=>4*(Math.min(2303,Math.round(s(h)))+2304*Math.min(2303,Math.round(s(c))));function a(h,c){let u=r(h-3,c)-r(h+3,c),f=r(h,c-3)-r(h,c+3);return Math.sqrt(u*u+f*f)/6}return{assets:i,heights:e,height:r,slope:a,forest:(h,c)=>t[o(h,c)]/255,flower:(h,c)=>t[o(h,c)+1]/255,flowerHue:(h,c)=>t[o(h,c)+2]/255,shade:(h,c)=>{let u=o(h,c);return n[u]*(.43+.57*n[u+1]/255)/255},ground:(h,c)=>Math.max(0,r(h,c))}}async function Hd(i){let e=window.JIANYOU.assets,t={},n=Object.keys(e).filter(r=>/\.(webp|bin|avif|png)$/.test(r)),s=0;return await Promise.all(n.map(async r=>{let o=e[r];if(r.endsWith(".bin")){let a=await fetch(o);t[r]=new Uint8Array(await new Response(a.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}else{let a=new Image;a.src=o,await a.decode(),t[r]=a}i(++s/n.length)})),Gd(t)}var Or=14+10/60,Wd=1/75,kr=[[5.57,"\u7834\u6653"],[6.42,"\u671D\u971E"],[7.45,"\u6E05\u6668"],[12,"\u6B63\u5348"],[Or,"\u6674\u663C"],[17.63,"\u843D\u65E5"],[18.37,"\u66AE\u8272"],[22.5,"\u661F\u591C"]],Di=i=>(i%24+24)%24;function Yo(i){let e=Math.round(Di(i)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}var rc=i=>["\u5B50","\u4E11","\u5BC5","\u536F","\u8FB0","\u5DF3","\u5348","\u672A","\u7533","\u9149","\u620C","\u4EA5"][Math.floor(Di(i+1)/2)]+"\u65F6";function qd(i){return(kr.find(([e])=>e>Di(i)+.049)||kr[0])[0]}function xi(i,e=new k){let t=(Di(i)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Xd(){let i=new k,e=new k,t=new k,n=new k,s=new k,r=new k,o=new Ze,a=new k,h=Object.fromEntries(Object.entries({sunward:i,moonward:e,keyLight:n,skyFill:s,surfaceLight:r,uSun:t,climate:o,meridian:a}).map(([d,m])=>[d,{value:m}])),c=new k,u=new k,f=NaN;function l(d){if(d===f)return;f=d,xi(d,i);let m=i.y;e.copy(i).negate();let _=1-$(-.129,-.053,m),p=_*Math.PI,g=i.x,x=i.z,S=Math.cos(p),y=Math.sin(p);t.set(S*g-y*x,0,y*g+S*x),t.y=Math.sqrt(m*m+.0159),t.normalize();let w=$(-.23,.346,m),b=$(.021,.457,m),v=$(-.267,-.012,m)*(1-$(.001,.39,m)),M=1-$(-.31,-.054,m);o.set(m,w,v,M);let T=d*Math.PI/12;a.set(Math.sin(T),Math.cos(T),$(-.044,.003,m));let E=$(-.54,.54,-i.x);n.set(1.18,.473,.235).lerp(c.set(1.077,.833,.581),$(-.043,.177,m)).lerp(u.set(1,1,1),b),n.addScaledVector(c.set(.159,.043,-.037),v*E),n.multiplyScalar($(-.109,.097,m)*(.91+.09*b)),n.addScaledVector(c.set(.095,.186,.341),M),n.multiplyScalar(.062+.938*Math.abs(2*_-1)),s.set(.095,.158,.282).lerp(c.set(.415,.41,.527),$(-.255,-.045,m)),s.lerp(u.set(.863,.744,.736),$(-.091,.13,m)).lerp(c.set(1,1,1),b),s.addScaledVector(c.set(.058,.033,-.023),v*E),s.addScaledVector(c.set(-.036,.032,.079),v*(1-E)),r.copy(s).multiplyScalar(.57).addScaledVector(n,.43)}return l(Or),{uniforms:h,update:l,get hour(){return f}}}var yi=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate;
#endif
`;var Yd=`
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
`;var Zd=`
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
`;function $d(i){let{data:e,width:t}=i.image,n=new Float64Array(4);function s(a,h,c){a=a*t-.5,h=h*t-.5,c=c*t-.5;let u=Math.floor(a),f=Math.floor(h),l=Math.floor(c);a-=u,h-=f,c-=l,u=(u%t+t)%t,f=(f%t+t)%t,l=(l%t+t)%t;let d=u===t-1?4-4*t:4,m=f===t-1?(1-t)*4*t:4*t,_=l===t-1?(1-t)*4*t*t:4*t*t,p=4*(u+t*(f+t*l));for(let g=0;g<4;g++){let x=p+g,S=(e[x]*(1-a)+e[x+d]*a)*(1-h)+(e[x+m]*(1-a)+e[x+d+m]*a)*h,y=(e[x+_]*(1-a)+e[x+d+_]*a)*(1-h)+(e[x+m+_]*(1-a)+e[x+d+m+_]*a)*h;n[g]=(S*(1-c)+y*c)/255}return n}function r(a,h,c,u,f){let l=(h-674)/889;if(l<-.11||l>1)return 0;let d=a-1500,m=c+2550,_=a-1.65*u,p=c+.482*u,[g,x,S,y]=s((_-1060)*138e-6,h*206e-6,(p-500)*138e-6),w=c+1147*(S-.493)-436*$(-70,1441,a),b=(1-$(1480**2,3890**2,d*d+m*m))*(1-$(-2940,-1009,w)),v=(1-$(-4420,-2910,c))*(1-$(.2,.71,l)),M=l+(y-.47)*.27+(.5-g)*.115;if(M<=0)return 0;let T=1-$(840,2200,Math.hypot(a-380,c+420)),E=$(-.03,.308,M+.191*S+.151*y-.182),A=b*(1-$(.213,.68,l))*(.25+.75*E),I=T*.157+.361*(1-$(0,.222,M))+.359*l*l+.152*$(-3390,-1480,c)*(1-E)+.064*$(-3130,-1420,c)*(1-$(-710,406,c)),R=g+.131*(S-.5)+.331*b+.411*v+.316*A-I-.657-.043*$(-1570,821,c),C=((a-112)/571)**2+((c-2617)/467)**2,D=(l-.49+.171*(y-.5))/.195;R=Math.max(R,.459+.411*(S-.5)+.255*(x-.54)-.536*C-.51*D*D);let U=-.707107*(a-2450+c+3250),F=.707107*(a-2450-c-3250),B=$(32,234,U)*(1-$(1310,2080,U))*(1-$(109,564,Math.abs(F)+148*(S-.48))),N=.17+.21*(x-.48)+.11*(y-.47)+.0049*(1208-h);R+=(Math.max(N-.045,Math.min(N+.147,R))-R)*B*$(824,1039,h);let V=((U+84)/242)**2+(F/320)**2;if(R=Math.min(R,.0062*(1066-h)+.584*V+.513*(x-.47)),R<-.27)return 0;let[W,ee]=s(_*69e-5+y*.057,h*69e-5+y*.057,p*69e-5+y*.057);if(R+=.338*(ee-.486)+.182*(W-.5),R<.22){let[ae,Y]=s(_*.00236+.1+W*.11,h*.00236+u*72e-5+W*.11,p*.00236+.4+W*.11);if(R+=.124*(Y-.527)+.072*(ae-.5),f){let[,se,,X]=s(_*.00671+ae*.09,h*.00671+ae*.09+u*.001,p*.00671+ae*.09+.1);R+=.044*(se-.528)+.031*(X-.5)}}return $(.008,.149,R)*$(0,.13,M)*(1-$(.83,1,l))}function o(a,h,c,u,f){let l=(h-1530)/1450;if(l<=0||l>=1)return 0;let d=a-2.13*u,m=c+.659*u,_=$(1630,2870,Math.hypot(a-1500,c+2550)),[p,,g,x]=s(93e-6*d+.017,146e-6*h+.17,101e-6*m+.51),S=p+.22*x+.085*g-.824+.128*(_-1)+.022-.144*$(-2850,-860,c);if(S-=.36*(1-$(0,.231,l))+.257*l*l,S<-.231)return 0;let[y,w]=s(d*49e-5+p*.079,h*49e-5+p*.079,m*49e-5+p*.079);S+=.346*(w-.417)+.163*(y-.5);let b=.17*y+u*4e-4,[v,M,,T]=s(d*.00152+b,h*.00152+b,m*.00152+b);return S+=.114*(M-.52)+.071*(T-.5),f&&Math.abs(S)<.177&&(S+=.048*(s(d*.004731+v*.117,h*.004731+v*.117,m*.004731+v*.117)[1]-.57)),$(.024,.159,S)*$(0,.19,l)*(1-$(.666,1,l))}return(a,h,c,u=0,f=1)=>Math.max(r(a,h,c,u,f),o(a,h,c,u,f))}var $o=6.35,jo=22,Zh=.052,oc=()=>({p:new k,t:0,power:0,vapor:0});function Zo(i,e,t,n,s){return i.p.copy(e),i.t=t,i.power=n,i.vapor=s,i}function dy(){let i=Array.from({length:Math.ceil($o/Zh)+3},oc),e=oc(),t=oc(),n=oc(),s=new k,r=new k,o=Array.from({length:jo*4},()=>new Ze),a=new k,h=new k,c={vortexData:{value:o},vortexTotal:{value:0},vortexMin:{value:a},vortexMax:{value:h}},u=0,f=0,l=0,d=b=>i[(u+b)%i.length],m=(b,v,M,T)=>{u=(u+i.length-1)%i.length,f=Math.min(f+1,i.length),Zo(d(0),b,v,M,T)},_=b=>b<0?t:b===0?e:d(b-1);function p(b,v,M){if(Math.max(b.power,v.power)<.007||M-v.t>$o+.23)return;let T=c.vortexTotal.value*4;s.subVectors(v.p,b.p);let E=s.lengthSq();E<5e-4||(o[T].set(b.p.x,b.p.y,b.p.z,M-b.t),o[T+1].set(s.x,s.y,s.z,b.t-v.t),o[T+2].set(1/E,b.power,v.power,Math.sqrt(E)),o[T+3].set(b.vapor,v.vapor,0,0),a.min(b.p).min(v.p),h.max(b.p).max(v.p),c.vortexTotal.value++)}let g=new Uint16Array(i.length+1),x=new Uint16Array(g.length),S=new Float64Array(g.length);function y(b,v,M){if(g[b]=v,S[b]=0,v<=b+1)return;let T=_(b),E=_(v);s.subVectors(E.p,T.p);let A=Math.max(1e-5,T.t-E.t),I=A/1.9,R=b+v>>1;for(let C=b+1;C<v;C++){let D=_(C),U=(T.t-D.t)/A;r.subVectors(D.p,T.p).addScaledVector(s,-U);let F=.27+(M-D.t)*.53,B=D.power-T.power-(E.power-T.power)*U,N=D.vapor-T.vapor-(E.vapor-T.vapor)*U,V=Math.max(D.power,T.power,E.power),W=Math.max(r.lengthSq()*Math.min(1,V*10)/(F*F),B*B*219,N*N*43*V);W>I&&(I=W,R=C)}x[b]=R,S[b]=I}function w(b,v,M,T,E,A,I=1){let R=b-n.t,C=M.length(),U=$(445,600,v.y)*(1-$(2970,3120,v.y))*$(13,81,C)*(.62+.38*T)*(E?1.093:1)*$(0,.16,I);if((A||R<0||R>.2)&&(f=0,u=0,l=b,Zo(n,v,b,U,I),m(v,b,U,I)),R>0&&!A)for(;l+Zh<=b;){l+=Zh;let F=He((l-n.t)/R);r.lerpVectors(n.p,v,F),m(r,l,n.power+(U-n.power)*F,n.vapor+(I-n.vapor)*F)}for(Zo(e,v,b,U,I),Zo(n,v,b,U,I);f>0&&b-d(f-1).t>$o+.17;)f--;if(c.vortexTotal.value=0,a.setScalar(1e8),h.setScalar(-1e8),!U&&!d(0).power){let F=!1;for(let B=1;B<f;B++)if(d(B).power>.007){F=!0;break}if(!F)return}if(U>.01){let F=19+U*(57+C*.202);Zo(t,v,b+F/Math.max(52,C),.001,I),t.p.addScaledVector(M,F/C),p(t,e,b)}if(f){y(0,f,b);for(let F=1+c.vortexTotal.value;F<jo;F++){let B=1,N=-1;for(let ee=0;ee<f;ee=g[ee])S[ee]>B&&(B=S[ee],N=ee);if(N<0)break;let V=x[N],W=g[N];y(N,V,b),y(V,W,b)}for(let F=0;F<f;F=g[F])p(_(F),_(g[F]),b)}a.addScalar(-92),h.addScalar(92)}return{advance:w,uniforms:c}}function jd(i){let e=dy(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},n=new k,s=new k,r=-1,o=-1,a=0,h=!1,c=0,u=0,f=0;function l(d){let{p:m,v:_,clock:p}=d,g=p-r,x=d.transit!==o||g<0||g>.218||s.distanceToSquared(m)>(4+g*383)**2;if(!x&&g<=0)return;s.copy(m),o=d.transit,r=p,x?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,a=0,h=!1,u=0,c=m.y):t.age+=g;let{x:S,y,z:w}=m,b=y>540&&y<3050,v=(I,R,C)=>i(S+I,y+R,w+C,p),M=0,T=0;if(b){M=v(0,0,0)*.38+(v(6,3,-3)+v(-6,-3,3))*.21+(v(-2,7,-4)+v(2,-7,4))*.1;let I=.5*(v(-7,-32,4)+v(7,-32,-4)),R=.49*v(0,-58,0)+.27*(v(9,-52,-7)+v(-9,-51,7));T=$(.01,.68,Math.max(M,v(0,16,0)*.73,I,v(0,-17,0),.61*R))}t.near+=(T-t.near)*(x?1:1-Math.exp(-g*(T>t.near?21:9.4))),e.advance(p,m,_,d.boost,d.paired||d.film!==null,x,t.near),t.density=M,t.inside+=($(.016,.69,M)-t.inside)*(x?1:1-Math.exp(-g*(M>t.inside?7.7:13.4)));let E=_.y>7&&m.y>=f-.001;if(f=y,t.wind=Math.max(t.inside,.61*t.near)*$(10,150,d.speed),x)return;if(E&&M>.18?(a<.01&&(c=y),a+=g*(.17+.83*M)*Math.min(292,_.y),u=Math.max(u,_.y),a>23&&y-c>31&&(h=!0)):!E||!b?(a=u=0,h=!1):h||(a=Math.max(0,a-g*31)),h&&M<.28&&.25*v(0,13,0)+.26*v(2,29,1)+.24*v(-2,55,0)+.16*v(3,90,0)+.09*v(0,135,0)<.091&&M<.173){let R=$(-.007,.118,xi(d.hour,n).y);R>.005&&t.age>2.6&&d.film===null&&!d.photo&&(t.age=0,t.strength=R*(.39+.61*$(8,131,u))*(.72+.28*$(23,121,a)),t.crossings++),a=u=0,h=!1}let A=t.age;t.light=t.strength*$(0,.079,A)*(1-$(.096,1.52,A))*Math.exp(-1.17*Math.max(0,A-.112)),t.edge=t.strength*$(0,.065,A)*(1-$(.074,.453,A))}return{state:t,advance:l,uniforms:e.uniforms,sample:i}}var Jd=`
uniform vec4 vortexData[${4*jo}];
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
  for(int i=0;i<${jo};i++){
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
  float heal=1.-smoothstep(1.22,${$o},t);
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
`;function py(){let t=231,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=new Uint8Array(884736*4);function r(l){let d=new Float32Array(884736),m=Float32Array.from({length:l*l*l},n),_=new Int32Array(96),p=new Int32Array(96),g=new Float32Array(96);for(let S=0;S<96;S++){let y=S*l/96;_[S]=Math.floor(y),p[S]=(_[S]+1)%l;let w=y-_[S];g[S]=w*w*(3-2*w)}let x=0;for(let S=0;S<96;S++)for(let y=0;y<96;y++){let w=(_[S]*l+_[y])*l,b=(_[S]*l+p[y])*l,v=(p[S]*l+_[y])*l,M=(p[S]*l+p[y])*l,T=g[S],E=g[y];for(let A=0;A<96;A++){let I=_[A],R=p[A],C=g[A];d[x++]=((m[w+I]*(1-C)+m[w+R]*C)*(1-E)+(m[b+I]*(1-C)+m[b+R]*C)*E)*(1-T)+((m[v+I]*(1-C)+m[v+R]*C)*(1-E)+(m[M+I]*(1-C)+m[M+R]*C)*E)*T}}return d}let o=r(6),a=r(12),h=r(24),c=r(48),u=new Float32Array(884736);for(let l=0;l<950;l++){let d=n()*96,m=n()*96,_=n()*96,p=6+n()*6,g=1/(p*p);for(let x=Math.ceil(_-p);x<=_+p;x++){let S=(x-_)**2;for(let y=Math.ceil(m-p);y<=m+p;y++){let w=S+(y-m)**2;if(w>p*p)continue;let b=((x+96)%96*96+(y+96)%96)*96;for(let v=Math.ceil(d-p);v<=d+p;v++){let M=1-(w+(v-d)**2)*g,T=b+(v+96)%96;M>u[T]&&(u[T]=M)}}}}for(let l=0;l<884736;l++)s[l*4]=255*(.58*o[l]+.25*a[l]+.12*h[l]+.05*c[l]),s[l*4+1]=255*(.64*u[l]+.22*h[l]+.14*c[l]),s[l*4+2]=255*o[l],s[l*4+3]=255*(.55*a[l]+.3*h[l]+.15*c[l]);let f=new Er(s,96,96,96);return f.minFilter=f.magFilter=ot,f.wrapS=f.wrapT=f.wrapR=Vt,f.needsUpdate=!0,f}function my(i){let t=new Float32Array(589824),n=new Uint8Array(768*768);if(i?.heights)for(let r=0;r<768;r++)for(let o=0;o<768;o++){let a=r*768+o,h=i.heights[r*3*(768*3)+o*3],c=o&&r?t[a-768-1]-12*.63/.52:0;t[a]=Math.max(h,c),n[a]=Math.max(0,Math.min(255,Math.round(t[a]/8)))}let s=new Dt(n,768,768,pn);return s.minFilter=s.magFilter=ot,s.needsUpdate=!0,s}function gy(){let t=new Uint8Array(1024),n=new Float32Array(1024),s=[];for(let a=-5;a<=5;a++)for(let h=-5;h<=5;h++)s.push([a,h,Math.exp(-(a*a+h*h)/3.5)]);let r=427;for(let a=0;a<1024;a++)n[a]=.007*((r=Math.imul(196314165,r)+907633515>>>0)/4294967296);for(let a=0;a<1024;a++){let h=0;for(let f=1;f<1024;f++)n[f]<n[h]&&(h=f);let c=h%32,u=h>>5;t[h]=a>>2,n[h]=1e3;for(let[f,l,d]of s)n[(u+l&31)*32+(c+f&31)]+=d}let o=new Dt(t,32,32,pn);return o.wrapS=o.wrapT=Vt,o.needsUpdate=!0,o}var Kd=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${yi}
uniform float uHeight;
varying vec2 vUv;
varying vec3 vRay;
`,vy=`
${Kd}
${Yd}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,Qd=`
${Kd}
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
`,xy=`
${Qd}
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
`,yy=`
${Qd}
${Jd}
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
${Zd}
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
`,_y=`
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
`;function ac(i,e,t=1,n=!1){let s=new pt;s.setAttribute("position",new je([-1,-1,0,3,-1,0,-1,3,0],3));let r=new Xe({uniforms:i,depthWrite:!1,depthTest:!0,transparent:n,premultipliedAlpha:n,vertexShader:`
      varying vec2 vUv;
      varying vec3 vRay;
      void main(){
        vUv=position.xy*.5+.5;
        vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],(position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.) *mat3(viewMatrix);
        gl_Position=vec4(position.xy,${t===1?"1.":"-projectionMatrix[2][2]+projectionMatrix[3][2]/15."},1.);
      }
    `,fragmentShader:e}),o=new qe(s,r);return o.frustumCulled=!1,o.renderOrder=9998,o}function ep(i,e){let t=Array.from({length:2},()=>new bt(2,2,{depthBuffer:!1,type:Dn}));for(let p of t)p.texture.name="Cloud radiance and coverage";let n=Xd(),s={...n.uniforms,uHeight:{value:1080},uJitter:{value:gy()},uShift:{value:0},uCeiling:{value:my(e)},uNoise:{value:py()},uTime:{value:0},uQuality:{value:1},uClip:{value:new Be},uDepth:{value:null},uTexel:{value:new Be},uLayer:{value:t[0].texture}},r=new bt(512,512,{depthBuffer:!1}),o=jd($d(s.uNoise.value));e&&(e.cloudMotion=o),Object.assign(s,o.uniforms);let a=new k,h=i.userData.weather={...n.uniforms,billows:s.uNoise,cloudShade:{value:r.texture},cloudOrigin:{value:a}},c=ac({...s,...h,groundHeight:{value:null}},xy);c.material.depthTest=!1;let u=new k(1e6,1e6,0),f=new k,l=-1e6;i.userData.cloudShadows=(p,g,x,S)=>{if(!x){a.z=0,l=-1e6;return}let{x:y,z:w}=g.position;(Math.hypot(y-u.x,w-u.y)>1760||Math.abs(S-l)>4.6||f.distanceToSquared(s.uSun.value)>72e-6)&&(f.copy(s.uSun.value),c.material.uniforms.groundHeight.value=i.userData.relief,u.set(24*Math.round(y/24),24*Math.round(w/24),1/12288),a.copy(u),p.autoClear=!0,p.setRenderTarget(r),p.render(c,g),l=S),a.set(u.x+1.65*(S-l),u.y-.482*(S-l),u.z)};let d=ac(s,vy);i.add(d);let m=ac(s,yy),_=ac(s,_y,15,!0);return m.material.depthTest=!1,{light:n,flow:o,coverage:t[0].texture,setHour(p=Or,g=1080){n.update(p),s.uHeight.value=g},jitter(p){s.uShift.value=p*.61803398875%1},update(p,g,x,S=1){s.uTime.value=p,s.uQuality.value=S},composite(p,g,x,S=!1){let y=t[+S];if(s.uLayer.value=y.texture,!x.depthTexture)return;let w=Math.min(2,Math.max(0,Math.round(s.uQuality.value))),b=Math.min([.39,.652,.793][w],Math.sqrt([218e3,107e4,189e4][w]/(x.width*x.height))),v=Math.max(1,Math.ceil(x.width*b)),M=Math.max(1,Math.ceil(x.height*b));y.texture.type!==x.texture.type&&(y.dispose(),y.texture.type=x.texture.type),y.setSize(v,M),s.uDepth.value=x.depthTexture,s.uClip.value.set(g.near,g.far),s.uTexel.value.set(1/v,1/M);let T=p.getRenderTarget(),E=p.autoClear;p.autoClear=!1,p.setRenderTarget(y),p.render(m,g),p.setRenderTarget(x),p.render(_,g),p.setRenderTarget(T),p.autoClear=E}}}var Tn=`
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
`,Es=i=>(i.layers.enable(3),i);function Br(i){if(i.userData.sunDepth)return i.userData.sunDepth;let e=new k(-.52,.66,-.52).normalize(),t=new Qi(-1,1,1,-1,.1,1200);t.position.copy(e).multiplyScalar(520),t.lookAt(0,0,0),t.layers.set(3);let n=new fn(2,2,Ln);n.compareFunction=Xs,n.minFilter=n.magFilter=ot;let s=new bt(2,2,{depthTexture:n,depthBuffer:!0}),r=new k,o=new et,a=new Ze(0,0,0,0),h={uSolar:{value:o},uShadowRegion:{value:a},uShade:{value:null},uCaster:{value:0}},c=-9;function u(f,l,d,m){if(d===0){a.w=0,c=-9;return}let _=d===1?148:224,p=d===1?2560:3584,g=2*_/p,x=l.position,S=i.userData.weather.uSun.value,y=S.distanceToSquared(e)>3e-6;e.copy(S),!(!y&&m-c<1/40&&m>=c&&r.distanceToSquared(x)<.54&&s.width===p)&&(c=m,s.setSize(p,p),r.copy(x).divideScalar(g).round().multiplyScalar(g),t.position.copy(r).addScaledVector(e,520),t.lookAt(r),t.left=t.bottom=-_,t.top=t.right=_,t.updateProjectionMatrix(),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.set(r.x,r.y,r.z,1/_),h.uCaster.value=1,h.uShade.value=null,f.autoClear=!0,f.setRenderTarget(s),f.render(i,t),h.uCaster.value=0,h.uShade.value=n)}return i.userData.sunDepth={uniforms:h,draw:u}}function tp(i){let e=new k(-.52,.63,-.52).normalize(),t=new Qi(-1.42,1.42,1.42,-1.42,.1,6.1),n=new fn(2,2,Ln);n.compareFunction=Xs,n.minFilter=n.magFilter=ot;let s=new bt(2,2,{depthTexture:n,depthBuffer:!0}),r=new k,o=new et,a={figLight:{value:e},figNight:{value:0},figMap:{value:null},figVP:{value:o},figShadow:{value:0}},h=-10,c=0;return i.userData.prepareShadow=(u,f,l,d,m)=>{let _=e.distanceToSquared(m.uSun.value)>1e-6;e.copy(m.uSun.value),a.figNight.value=1-m.climate.value.y;let p=f.position.distanceTo(i.position);if(a.figShadow.value=l&&i.visible?1-wn.smoothstep(p,6.3,13):0,!a.figShadow.value)return;let g=p<3.9&&l>0?1536:l===2?1024:640;if(!_&&d===h&&c===g&&r.distanceToSquared(i.position)<1e-5)return;s.setSize(g,g),c=g,h=d,r.copy(i.position),t.position.copy(r).addScaledVector(e,3.1),t.position.y+=1,t.lookAt(r.x,r.y+1,r.z),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let x=a.figShadow.value;a.figMap.value=null,a.figShadow.value=0,u.autoClear=!0,u.setRenderTarget(s),u.render(i,t),a.figMap.value=n,a.figShadow.value=x},a}function np(i){let e=new Qi(-1,1,1,-1,.1,95),t=new k(-.52,.66,-.52).normalize(),n=new k;e.position.copy(t),e.lookAt(0,0,0),e.layers.set(5);let s=new fn(2,2,Ln);s.compareFunction=Xs,s.minFilter=s.magFilter=ot;let r=new bt(2,2,{depthTexture:s}),o=new et,a=new Ze,h={herbMap:{value:null},herbVP:{value:o},herbArea:{value:a}},c=-10;return i.userData.grassShadow=(u,f,l,d)=>{if(!l||!i.userData.inGrass){a.w=0,c=-10;return}let m=l===1?12:16,_=l===1?1280:2048,p=i.userData.weather.uSun.value,g=p.distanceToSquared(t)>3e-6;if(t.copy(p),!g&&d>=c&&d-c<1/48&&r.width===_&&n.distanceToSquared(f.position)<.13)return;c=d;let x=2*m/_;r.setSize(_,_),n.copy(f.position).divideScalar(x).round().multiplyScalar(x),a.set(n.x,n.y,n.z,1/m),e.position.copy(n).addScaledVector(t,48),e.lookAt(n),e.left=e.bottom=-m,e.right=e.top=m,e.updateProjectionMatrix(),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u.autoClear=!0,u.setRenderTarget(r),u.render(i,e),h.herbMap.value=s},h}var ip=`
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
`;var{sin:Qe,cos:oi,pow:Ni,PI:kt,abs:Zs,max:Fi,min:hc,sqrt:by,exp:jh}=Math,cc=kt*2,ei=(i,e,t)=>i+t*(e-i),uc=i=>Fi(0,hc(i,1)),Qt=(i,e,t)=>{let n=uc((t-i)/(e-i));return n*n*(3-2*n)},Vr=i=>jh(-i*i),vt=(i,e)=>jh(-i*i-e*e),lc=(...i)=>new k(...i),ai=i=>new ke(i),Ko=(i,e,t)=>[i*.001,e*.001,t*.001],Jo=[-1,1],sp=[[-1,.12,-69,-68.9,0],[0,7,-75,-58,0],[4,18.3,-82,-42,0],[9,26.5,-86.1,-29,1],[17,34.3,-88.1,-16,3],[24,40.3,-86.2,2,5],[34,47.3,-87.24,21,9],[45,53.4,-89.6,45,12],[55,58.5,-88.3,63,13],[69,63.6,-87,80,9],[80,68,-87.6,94,5],[92,71.6,-87.5,102,2],[105,72,-87.3,106,0],[117,71.1,-88.8,108,0],[130,71.5,-89,108,0],[151,72.2,-86.7,104,0],[170,69,-82.5,97,0],[190,60,-70,85,0],[205,51,-56,66,0],[219,32,-32,43,0],[226,.12,8.9,9,0]];function rp(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=i[Fi(0,t-2)],o=i[hc(i.length-1,t+1)],a=s[0]-n[0],h=uc((e-n[0])/a),c=1-h,u=[];for(let f=1;f<n.length;f++)u.push(c*c*h*a*(s[f]-r[f])/(s[0]-r[0])+h*h*c*a*(n[f]-o[f])/(o[0]-n[0])+c*c*(1+2*h)*n[f]+h*h*(1+2*c)*s[f]);return u}function op(i,e,t,n,s){let r=(s-n)*.5,o=Zs(i),a=hc(.9999999,o/t),h=1-by(1-a*a),c=.38*Qt(10,39,e)*(1-.41*Qt(113,178,e)),u=n+r*h*(1-c*(1-h)),f=(o-31)/20,l=e-105-.14*(o-31);u+=5.88*vt(f,l/12.18)+1.41*vt((o-19)/7.7,(e-111)/12),u-=3.34*vt((o-29)/24,(e-122-.155*(o-24))/8.96),u-=4.36*vt((o-40)/24,(e-86-.143*(o-41))/16.1),u+=1.76*vt((o-43)/12,(e-57)/15),u-=1.29*vt((o-29)/14,(e-95-.11*(o-32))/4.7);let d=Qt(59,73.84,e)*(1-Qt(91,139,e)),m=15.6-7.16*Qt(67,109,e);return u-=m*d*Vr(i/(10.65+2.82*Qt(79,116,e))),u-=5.38*vt(i/8.48,(e-71.8)/6.32)+2.89*vt(i/12.8,(e-78)/17),u-=5.37*vt(i/4.86,(e-65.2)/4.95),u-=7.27*vt((o-11.33)/5.08,(e-68.9)/5.69),u+=2.8*vt((o-8.67)/3.97,(e-65.1-.29*(o-9))/1.94),u+=1.76*vt((o-16.7)/2.47,(e-69)/5.3),u+=.97*vt((o-11.64+.67*(e-72))/2.41,(e-73)/4.65),u+=1.35*vt(i/3.19,(e-56.8)/6.92),u-=3.49*vt(i/20,(e-48.7)/11.8),u+=1.5*vt((o-23.2)/4.14,(e-42.7)/4.11)+1.16*vt(i/14,(e-31)/3.95),u-=1.49*vt(i/18,(e-18)/9.8),u}function Gr(i,e,t=0){return Ko(i,e,op(i,e,...rp(sp,e))-t)}var My=ai(16044477),wy=ai(15046547),Sy=ai(7875886),$h=ai(12353646);function ap(i,e){let t=Zs(i),n=e-105-.135*(t-31),s=vt((t-31)/20.4,n/11.9),r=vt((t-16)/10,(e-110)/14),o=vt((t-10)/4.7,(e-86)/17),a=1-Qt(0,32,e),h=My.clone();h.lerp($h,.31*Qt(39,76,t)+.16*vt((t-45)/12,(e-55)/13)+.09*a),h.lerp(wy,.214*vt((t-40)/23,(e-83)/15)+.43*vt(i/18,(e-70)/9)+.29*vt(i/20,(e-43)/10)),h.lerp(Sy,uc(.31*r+.25*o+.72*s+.29*vt((t-32)/19,(n-7.5)/6.2)+.37*vt((t-22)/4.2,(e-44)/3.7)+.284*vt(i/16,(e-63.3)/3.55)+.32*vt(i/13,(e-33)/4.3)+.125*vt((t-16.67+.13*(e-69))/2.4,(e-69)/6.9)+.133*vt(i/4.13,(e-57)/6.6))),h.lerp(ai(5516075),.65*vt((t-8.4)/4.1,(e-64.74-.26*(t-9))/1.64));let c=119+43*Qt(3,27,-i)-.105*Fi(0,i-29)-.22*Fi(0,-i-31)+4*Qe(i*.14);return h.multiplyScalar(1-.507*Qt(c-21,c+22,e)-.25*Qt(41,74,t)-.17*a),h}function Ty({surface:i}){i(204,159,(e,t)=>{let n=cc*e,s=oi(n),r=ei(-1,226,t),[o,a,h,c]=rp(sp,r),u=o*Qe(n),f=s>=0?op(u,r,o,a,h):ei(a,h,.5-.5*s),l=r+c*(1-s)*.81+3.83*(1-Qt(1,35,r)),d=s>-.1?ap(u,r).lerp($h,1-Qt(-.1,.23,s)):$h;return[...Ko(u,l,f),d,0,u,r]},!0,0,.125,5)}function Ay({surface:i,eyelids:e,line:t},n){let s=a=>{let h=uc(a),c=14.8+36.1*a,u=Ni(Fi(0,Qe(h*kt)),.75),f=102.97+4.42*a+.17*Qe(a*kt),l=f+4.72*u*(1.021-.098*h)+.562*Qe(2*kt*h),d=f-4.46*u*(.906+.197*h)-.14*Qe(2*kt*h);return[c,l,d,u]},r=(a,h,c=0,u=0)=>{let[f,l,d,m]=s(a),_=ei(d,l,h)+u;return[...Gr(f*n,_,c+.86+m*(3.53+1.48*Qe(kt*h)))]};e(!0),i(38,12,(a,h)=>{let c=r(a,h);return[...c,16777215,0,(Zs(c[0])*1e3-31.58)/7.63,(c[1]*1e3-105.32)/7.59]},!1,0,.006,6);for(let a of[0,1])i(40,6,(h,c)=>{let[,u,f,l]=s(h),d=a?1:-1,m=r(h,a,.19,d*(a?-.32:.03)),_=Gr(n*(14.8+36.1*h),(a?u:f)+d*(a?5.3:3.65)*l,.07),p=m.map((x,S)=>ei(x,_[S],c));p[2]-=.00127*l*Qe(c*kt);let g=a?ai(4134685).lerp(ai(9854289),c):ai(8732224).lerp(ai(15643802),c);return[...p,g]},!1,0,.06,7),i(46,4,(h,c)=>{let u=h*(a?1.068:1),f=Ni(Fi(0,Qe(h*kt)),.54),l=a?ei(-.92,1.46,c):ei(-.58,.13,c);return[...r(u,a,.51,l*f*(.78+.62*h)),a?1313808:4858662]},!1,0,.01,7);e(!1),t(Array.from({length:11},(a,h)=>{let c=5.4+h*.68,u=63.68+.21*h+.16*Qe(h*.57);return Gr(c*n,u,.27)}),a=>61e-5*Qe(a*kt),7027249,11,5,.01),t(Array.from({length:17},(a,h)=>r(.066+.784*h/16,0,.562,-.31)),a=>245e-6*Ni(Qe(a*kt),.52),15183259,23,5,.81);for(let a=0;a<7;a++){let h=.712+.038*a,c=r(h,1,.637,.27),u=.001+.00135*a/7;t([c,[c[0]+n*.0012,c[1]+58e-5,c[2]-.00167],[c[0]+n*u*1.87,c[1]+.00136+a%3*34e-5,c[2]-.0021]],f=>27e-5*(1-f*f),2758166,5,3,.04)}let o=Array.from({length:18},(a,h)=>{let c=.07+.9*h/17,[u,f,,l]=s(c);return Gr(n*u,f+4.25*l,.54+l*1.55)});t(o,a=>52e-5*Qe(kt*a),7881784,20,5,.04),i(42,9,(a,h)=>{let c=10.75+49.6*a,u=Qe(kt*a),f=115.18+11.37*a+1.49*u-2.82*Qt(.695,1,a),l=(3.13+4.66*Ni(Fi(1e-5,u),.53))*(1-.58*a)*(1-Qt(.615,1,a)),d=f+(h-.5)*l;return[...Gr(n*c,d,.95+.64*u),2627864,0,a,h]},!1,0,.014,8)}function Ey({surface:i,line:e}){let t=(n,s)=>{let r=49.7*(n-.5),o=Zs(r),a=43.24+2.12*Ni(o/25.8,2.03)+.37*Vr((o-8.52)/4.69)-.224*Vr(o/3.91)+.31*Vr((r-20)/5),h=Ni(Fi(0,Qe(n*kt)),.86),c=s>0?5.68+1.16*Vr((o-6.4)/3.62):7.52,u=(s>0?.93:1.38)*Qe(Zs(s)*kt)+1.53*(1-s*s);return Gr(r,a+c*s*h,.23+h*u)};i(58,20,(n,s)=>{let r=2*s-1,o=Zs(r),a=Zs(n-.5),h=ai(r>=0?10377045:13401456);return h.lerp(ai(5905190),.49*Vr(r/.28)+.21*Qt(.24,.5,a)),h.lerp(ap(a*49.1,42+r*6),.98*Qt(.33,1,o)),[...t(n,r),h,0,n,s]},!1,0,.146,10),e(Array.from({length:25},(n,s)=>t(s/24,0)),n=>55e-5*Ni(Qe(kt*n),.51),4529440,34,6,.03)}function Cy({surface:i,oval:e,line:t},n){let s=[[62,108,-8],[72,116,-10],[80,112,-6],[81,99,-5],[77,83,-10],[74,74,-10],[69,72,-11]],r=o=>o.map(([a,h,c])=>Ko(a*n,h,c));e(n*.071,.095,-.001,.0108,.0238,.0123,15183759,24,14,.09),e(n*.072,.094,-.011,.0062,.0152,.003,11693145,16,10,.07),t(r(s),o=>.0037*(1-.58*o),15841433,24,9,.1),t(r([[70,104,-14],[75,107,-14],[76,99,-15],[71,93,-14],[70,84,-11]]),o=>.0023*Qe(o*kt),15642250,18,7,.11),e(n*.069,.078,-.008,.0064,.008,.006,15644060,16,11,.11),n>0&&(t(r([[68,77,-14],[70,71,-16],[71,69,-13],[72,72,-6],[71,77,-5]]),.00134,13737569,17,8,.75),e(.071,.069,-.012,.0021,.0033,.0023,10018018,10,7,.55))}function lp(i,e){Ty(i);for(let t of Jo)Ay(i,t),Cy(i,t);Ey(i)}function cp(i,e){let{surface:t}=i,n=ai(e?1579299:1972253),s=47,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=c=>n.clone().multiplyScalar(c);function a(c,u,f,l,d=1,m=0,_=27){let p=new Ki(c.map(M=>lc(...M))),g=u<2.6,x=g?18:_,S=p.getSpacedPoints(x),y=lc(...l).normalize(),w=S.map((M,T)=>{let E=S[hc(x,T+1)].clone().sub(S[Fi(0,T-1)]).normalize(),A=lc().crossVectors(E,y).normalize();return y=lc().crossVectors(A,E).normalize(),[A,y]}),b=r()*23,v=.94+.28*r();t(g?5:12,x,(M,T,E,A)=>{let I=Math.round(x*T),[R,C]=w[I],D=M*cc,U=Qe(D),F=oi(D),N=((.36+.67*Qe(kt*Ni(T,.76))+.16*(1-T))*(1-Ni(T,4.87))*Qt(0,.172,T)+.002)*(1+.065*Qe(T*13+b)),V=(.6+.4*Qe(kt*T))*(1-T*T*T)*Qt(0,.152,T)+.003,W=S[I].clone().addScaledVector(R,U*u*N).addScaledVector(C,F*f*V*(1+.1*oi(U*11+T*6+b))),ee=d*v*(.74+.29*Fi(-.79,F))*(.71+.28*Qe(T*kt));return[...Ko(W.x,W.y,W.z),o(ee),T,b+U*u*.29,T]},!0,m,.11,9,!1)}t(97,34,(c,u)=>{let f=c*cc,l=oi(f),d=1.826-.612*l-.037*oi(3*f+.3)-.073*Qe(f)**2-.087*jh(-((6.1*Qe(f)+1.8)**2))+.009*Qe(f*31)+.007*oi(f*13),m=(1-u)*d,_=.91*Qe(27*f+m*4)+.87*Qe(43*f+6*m),p=(82+_)*Qe(f)*Qe(m),g=10-(109+_)*l*Qe(m),x=134+105*oi(m);return[...Ko(p,x,g),o(.79+.14*Qe(23*f-3*m)),u,c*148,u]},!0,0,.11,9);for(let c of Jo){for(let u=0;u<11;u++){let f=u/10,l=Qe(f*kt)*16,d=r(),m=-58+f*82;a([[c*(51-10*f),179-94*f,m-14],[c*(78-17*f),151+17*d-65*f,m+2],[c*(83-14*f),138-35*f+15*d,4+62*f],[c*(66-27*f),148-42*f+14*d,73+28*f],[c*(39-21*f),191-27*f+10*d,109+9*f],[c*12,236,95]],13.1+l*.17,5.73,[c,0,.69-f],.71+.36*d)}for(let u=0;u<8;u++){let f=u/7,l=r(),d=u%3*3.3,m=[[c*13,222-13*f,-57-14*f],[c*(45+f*13),232-23*f,-68-14*f],[c*(74+8*f),205-35*f,-45-10*f],[c*(83+7*f),186-45*f+d,-7+5*f],[c*(73+5*f),182-47*f,45+8*f+d],[c*(47+8*f),193-48*f,93+7*l],[c*(13+6*f),219+l*9,98+11*f]];a(m,12.6-1.74*f,4.4+2*l,[.6*c,.6,-.43],.91+.39*l),e||a(m.map(([_,p,g],x)=>[_+c*4.8,p+6*Qe(1.52*x+f*2.6),g-2]),1.28+1.38*l,1.07+.7*l,[c,.45,-.31],1.2)}for(let u=0;u<5;u++){let f=u/4;a([[c*(22+37*f),97+f*11,34-21*f],[c*(38+26*f),77+24*f,52-14*f],[c*(43+19*f),85+18*f,78-14*f],[c*34,123+4*f,109],[c*19,199,119]],17-5*f,9.6,[c,.3,.68],.7+.15*f)}for(let u=0;u<8;u++){let f=u/7;a([[c*53,204,-61],[c*77,165,-56+24*f],[c*77,136,-42+27*f],[c*73,106,-37+f*21],[c*(65+13*r()),78-22*r(),-32+21*f]],u<3?7.4:1.1,u<3?4.2:.97,[c,.13,-.3],.86)}}let h=e?5:-17;for(let c of Jo){let u=c>0;for(let f=0;f<11;f++){let l=f/10,d=r(),m=f%2,_=u?ei(9,85,l):ei(24,84,l),p=h+c*ei(4,32,l),g=[[h+c*(1+4*d),235+9*d,-19+19*l],[p,248+8*d-13*l,-53+19*l],[ei(p,c*_,.55),217+8*d-20*l,-89+29*l-7*m],[c*(_*.64+(u?1:14)),177+6*d-21*l,-111+49*l*l-3*m],[c*(_*.87+(u?-2:9)),142-26*l+11*d+(u?0:18),-109+68*l*l],[c*(_-4+9*d),u?109+20*d-36*l:137+17*d-54*l,-105+96*l*l+7*d]];u?(g[1][0]-=11*l,g[2][0]+=25*l,g[2][1]+=7*m,g[3][0]+=11+7*Qe(kt*l),g[4][0]+=14,g[3][1]+=8+14*m,g[4][1]+=4+12*m+13*Qe(l*kt),g[5][0]+=7*l-4+22*m*l,g[5][1]+=3+Qe(5*l)*9+10*m+5*d,g[5][2]+=35*l*m+8*l,g[4][2]+=18*l*m):(g[3]=[ei(h-9,-81,l),197-39*l,-108+45*l*l],g[4]=[ei(-57,-92,l),157-50*l+16*d,-83+63*l*l],g[5]=[ei(-85,-71,l),134-55*l-13*d,-8+69*l*l]),a(g,(u?15.6:14.1)-2.4*d,6.71+2.7*d,[0,.73,-.72],1.01+.32*d);for(let x=0;x<(e?1:3);x++){let S=r()-.5;a(g.map(([y,w,b],v)=>[y+(v<2?4:18)*S,w+11*r()-5+m*4,b-4-6*r()+8*l]),.73+1.46*r(),.48+.94*r(),[0,1,-.73],.87+.58*r())}}}for(let c of Jo)for(let u=0;u<(e?4:10);u++){let f=r(),l=r(),d=u/10;a([[c*27,224,-51],[c*66,204,-76+f*9],[c*(81+13*d),161,-62+13*f],[c*(76+7*l),109,-39-11*d],[c*(72-4*l),86,-41-16*d],[c*(70+8*l),68-17*f,-39-16*d]],u<2?1.66:.49+.76*l,u<2?1.14:.32+.53*l,[c,.4,-.58],.85+r()*.42)}for(let c=0;c<(e?12:21);c++){let u=2.4*c,f=r(),l=(c<9?33:52)*Qe(u),d=(c<9?41:71)*oi(u),m=820-129*f+98*Qe(2.35*u),_=[[.24*d,232+.13*l,98],[.39*d,253+l*.55,154],[.76*d,205+l*.89,236],[d+36,117+l,364],[d+11,76+l*.88,489],[d-14,65+l*.75,m*.786],[d+13,92+l,m]];a(_,24-9*f,19-6*f,[oi(u),Qe(u),.1],.76+.33*f,2,28),e||a(_.map(([p,g,x],S)=>[p+24*r()-9,g+22*r()-11,x+(S===6?24:0)]),1.42,.96,[oi(u),Qe(u),.1],1+f*.28,2,21)}for(let c=0;c<6;c++){let u=c/5;a([[h-8,225,-24],[h-3,225+14*u,-81],[h-8,189,-102-9*u],[-36-12*u,165-12*u,-97],[-61-6*u,135-11*u,-67],[-73,109-19*u,-36]],c<3?5.9:1.48,c<3?3:1.41,[0,.63,-.73],.9+.14*u)}for(let c=0;c<13;c++){let u=c/12,f=r();a([[h,227,-43],[h+5,210,-88],[h+14+11*u,176,-111-f*8],[h+15+16*u,145+10*f,-115],[h+4+u*13,114+f*18,-101+3*f]],c%3===0?4.7:1.55,.94+2*f,[0,1,-.46],1+.35*f)}for(let c=0;c<(e?13:31);c++){let u=r(),f=r(),l=r(),d=r(),m=r(),_=r(),p=13+u*54,g=p-16+8*f+4*u,x=108+l*17+7*Qe(6*u)-7*Ni(u,5);a([[h+3,231,-65],[p*.42-4,223+m*18,-96+13*u],[p*.69+3,188+11*f,-115+17*u*u],[p+2,151+m*19,-117+24*u*u],[p-1+4*d,136+9*f,-112+28*u*u],[g,x,-97+18*u*u-8*m]],c%6===0?3.8:.24+.81*_,c%6===0?2.46:.24+.48*f,[.13,.56,-.92],.78+.46*m,0,23)}for(let c=0;c<14;c++){let u=c/14,f=r();a([[h+4,226,-85],[h+4+12*u,191+9*f,-101-4*f],[h-2+18*u,165+9*f,-105-3*f],[h+2+17*u,152+6*f,-102-5*f],[h-5+19*u,132+9*u+14*f,-93-7*f]],c%4===0?5:.54+1.4*f,1.4+1.2*f,[0,.52,-.85],.76+.39*u)}for(let c=0;c<(e?9:19);c++){let u=r(),f=r(),l=r(),d=r();a([[h+7,233,-62],[h-6,214+11*f,-97+7*u],[-29-17*u,185+21*l,-106+11*u],[-43-13*u,164+22*l,-96+3*u],[-68+11*d,148+23*f,-73+13*l],[-76-8*l,117+34*f,-37-12*f]],.42+.77*d,.62+.41*l,[0,.43,-.89],.93+.27*f)}for(let c=0;c<20;c++){let u=c/20*cc,f=e?35:0,l=r(),d=(_,p,g)=>[oi(_)*g,p+f,85-13*e+g*Qe(_)],m=[d(u,222,39),d(u+.19,246,45),d(u+.52,259,38+3*l),d(u+1.07,271+4*l,21),d(u+1.94,273+2*l,9),d(u+2.49,258,6)];a(m,7.4+2*l,4.94,[oi(u),0,Qe(u)],.92+.17*l,0,15)}for(let c of Jo)for(let u=0;u<(e?7:15);u++){let f=u/15,l=r(),d=r(),m=[[c*(26-5*l),211,-48],[c*(53+7*l),224-35*f,-69+17*f],[c*(80+8*d),189-31*f,-41-11*l],[c*(87+6*d),171-46*f,3+7*d],[c*(77+6*d),165-38*f,59+15*f],[c*(46+8*f),193-56*f,106+14*f],[c*20,214+8*l,103+7*f]];a(m,u%4===0?3.38:.94+.698*l,u%4===0?1.88:.66,[c,.36,-.38],.911+.33*l)}}var{sin:Oe,cos:at,max:$s,min:Qo,abs:fp,sqrt:Ry,exp:Iy,pow:hp,PI:Nt}=Math,an=2*Nt,dp=(...i)=>new k(...i),Ot=(i,e,t)=>i+(e-i)*t,ss=i=>Qo(1,$s(0,i)),Bn=i=>Iy(-i*i),Vn=i=>(i=ss(i),i*i*(3-2*i)),Py=(i,e)=>new ke(i).multiplyScalar(e),Nn=(i,e,t)=>new ke(i).lerp(new ke(e),ss(t)),rs=(i,e=0,t=0,n=0)=>{let s=new ri;return i.add(s),s.position.set(e,t,n),s};function Kh(i,e){for(let t=1;t<i.length;t++){let n=i[t],s=i[t-1];if(e<=n[0]||t===i.length-1){let r=ss((e-s[0])/(n[0]-s[0]));return[Ot(s[1],n[1],r),Ot(s[2],n[2],r),Ot(s[3]||0,n[3]||0,r),Ot(s[4]||0,n[4]||0,r)]}}}function js(i,e,t=0){let n=[],s=[],r=[],o=[],a=[],h=e.userData.companion,c=!1;function u(_,p,g,x=!1,S=0,y=.25,w=0,b=!0){h&&b&&(_>=12&&(_=Math.round(.69*_)),p>=8&&(p=Math.round(.7*p)));let v=n.length/3,M=x?_:_+1;for(let T=0;T<=p;T++)for(let E=0;E<M;E++){let A=E/_,I=T/p,[R,C,D,U,F=0,B=A,N=I]=g(A,I,E,T),V=U?.isColor?U:new ke(U);if(n.push(R,C,D),s.push(V.r,V.g,V.b),o.push(c?6:S+t,F,y,w),a.push(B,N),T<p&&E<_){let W=v+T*M+E,ee=v+T*M+(E+1)%M;r.push(W,W+M,ee,ee,W+M,ee+M)}}}function f(_,p,g=24,x=.25,S=0){u(h?Math.max(8,Math.round(g*.6)):g,_.length-1,(y,w,b,v)=>{let[M,T,E,A=0,I=0,R=p]=_[v];return[I+T*Oe(an*y),M,A-E*at(an*y),R]},!0,S,x,0,!1)}function l(_,p,g,x,S,y,w,b=16,v=9,M=.25){u(b,v,(T,E)=>{let A=Nt*(E-.5);return[_+x*at(A)*Oe(T*an),p+S*Oe(A),g-y*at(A)*at(T*an),w]},!0,0,M,w===is?14:0)}function d(_,p,g,x=16,S=6,y=.52,w=0){h?(x=Math.max(3,Math.round(x*.65)),S=Math.max(3,Math.round(S*.7))):typeof p=="number"&&p<.008&&(x=Math.max(5,Math.round(x*.86)),S=4);let b=new Ki(_.map(T=>dp(...T))),v=b.computeFrenetFrames(x,!1),M=b.getSpacedPoints(x);u(S,x,(T,E,A,I)=>{let R=M[I],C=v.normals[I],D=v.binormals[I],U=typeof p=="function"?p(E):p,F=typeof g=="function"?g(E,T):g,B=at(an*T)*U,N=Oe(an*T)*U;return[R.x+C.x*B+D.x*N,R.y+C.y*B+D.y*N,R.z+C.z*B+D.z*N,F,E]},!0,w,y,0,!1)}function m(){let _=new pt;for(let[g,x,S]of[["position",n,3],["color",s,3],["heroData",o,4],["uv",a,2]])_.setAttribute(g,new je(x,S));_.setIndex(r),_.computeVertexNormals(),_.computeBoundingSphere(),_.boundingSphere.radius+=.55;let p=Es(new qe(_,e));return i.add(p),p}return{surface:u,shape:f,oval:l,line:d,finish:m,eyelids:_=>{c=_}}}function Ly(i,e,t,n,s){let r=new To({vertexColors:!0,side:lt,specular:6449016,shininess:32});return r.onBeforeCompile=o=>{Object.assign(o.uniforms,n),o.uniforms.heroMotion=i,o.uniforms.heroBlink=e,o.uniforms.heroHover=t,o.uniforms.formChange=s,o.vertexShader=`
      attribute vec4 heroData;
      uniform mat4 figVP;
      varying vec3 lightSpace;
      uniform vec4 heroMotion;
      uniform float heroBlink,heroHover;
      varying vec4 hInfo;
      varying vec3 hLocal;
    `+o.vertexShader.replace("#include <beginnormal_vertex>",`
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
    `),o.fragmentShader=`
      varying vec3 lightSpace;
      uniform highp sampler2DShadow figMap;
      uniform float figShadow,figNight;
      uniform vec2 formChange;
      uniform vec3 figLight;
      uniform vec4 heroMotion;
      varying vec4 hInfo;
      varying vec3 hLocal;
    `+o.fragmentShader.replace("#include <color_fragment>",`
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
    `)},r}var Ui=1120299,up=1578534,wt=15849109,Fn=10910275,is=4577243,fc=15137279,Jh=15381138,zi=[-1,1];function Dy(i,e,t){let{surface:n,shape:s,line:r,oval:o,finish:a}=js(i,e),{light:h,blue:c,deep:u,edge:f,base:l}=t,d=[[.97,.14,.102],[1.075,.15,.11],[1.15,.139,.103],[1.2,.149,.106],[1.28,.17,.117],[1.39,.205,.128,-.004],[1.46,.222,.116],[1.5,.229,.103],[1.54,.207,.087],[1.571,.12,.071],[1.585,.063,.057]],m=(y,w,b=0)=>{let[v,M,T]=Kh(d,w),E=(.0045*at(12*y+5*w)+.0035*Oe(20*y-4*w)+.0035*Oe(w*68+y*6)*Bn((w-1.18)/.09))*(1-.86*Vn((w-1.488)/.079));return[(v+b+E)*Oe(y),w,T-(M+b+E)*at(y)]};n(56,32,(y,w)=>{let b=an*y,v=.974+w*.61,M=Nn(c,h,Vn(w*.86));return[...m(b,v),M.multiplyScalar(.89+.1*Oe(17*b+5*w))]},!0,0,.142,4);let _=y=>.046+Vn((y-1.125)/.43)*.68;n(32,42,(y,w)=>{let b=1.129+.45*w;return[...m((2*y-1)*_(b),b,.008),Ui,0,y,w]},!1,0,.11,12);for(let y of zi){let w=(b,v)=>{let M=1.116+.455*v;return m(y*(_(M)+b*.256-.033),M,(.013+.007*Oe(Nt*b))*(1-.95*Vn((M-1.519)/.049)))};n(8,32,(b,v)=>[...w(b,v),Nn(u,c,v),0,b,v],!1,0,.16,11);for(let b of[0,.12,.94])r(Array.from({length:13},(v,M)=>w(b,M/12)),b===0?.0038:.0017,b===0?wt:f,32,5);for(let b=0;b<6;b++){let v=1.295+b*.032,M=_(v);r([m(y*.08,v,.012),m(y*M*.48,v+.01,.012),m(y*M*.75,v+.035,.012),m(y*M*.57,v+.04,.012)],.0019,b===5?wt:Fn,10,5)}for(let b=0;b<3;b++){let v=Nt+y*(.28+b*.085);r([m(v,1.55,.009),m(v+y*.32,1.49,.009),m(v+y*.32,1.425,.009),m(Nt+y*.16,1.308+b*.037,.009),m(Nt,1.28+b*.038,.009)],.0026,b===0?f:h,24,5)}for(let b=0;b<6;b++){let v=(T,E)=>m(Nt+y*T,E,.012),M=1.319+.021*b;r([v(.019,M),v(.15,M+.03),v(.21+.04*b,M+.058),v(.28+.078*b,M+.063),v(.33+.087*b,M+.074)],T=>.0041*Oe(Nt*T),b%3?f:wt,14,4,.53)}r([m(Nt,1.187,.012),m(Nt+y*.1,1.25,.012),m(Nt+y*.121,1.335,.012),m(Nt,1.394,.012)],.0024,wt,18,4,.63)}o(0,1.384,.128,.021,.033,.009,wt),o(0,1.384,.134,.015,.027,.012,u),o(0,1.384,.141,.009,.022,.009,is);let p=(y,w)=>{let b=an*y,v=$s(0,at(b)),M=1.57-.022*hp(v,3),T=Ot(M,1.59,w),E=.0139+.004*Bn((v-.79)/.18),[A,,I]=m(b,M,E),R=w*(1.27-.27*w);return[Ot(A,.083*Oe(b),R),T,Ot(I,-.078*at(b),R)]};n(112,10,(y,w)=>[...p(y,w),Ui],!0,0,.134),n(112,2,(y,w)=>{let[b,v,M]=p(y,0),T=1-w*.31;return[b*T,v-.005*w,M*T,725024]},!0,0,.082),n(112,2,(y,w)=>{let[b,v,M]=p(y,.042+w*.058);return[b*1.01,v,M*1.01,Fn]},!0,0,.62),s([[1.59,.083,.078],[1.617,.079,.075],[1.622,.071,.068]],Ui,60);for(let y of[1.586,1.598,1.614])s([[y,.084,.078],[y+.003,.084,.078]],y===1.614?wt:Fn,44,.55);for(let y of zi){for(let b=0;b<7;b++){let v=y*(b+1)*.175,M=(T,E,A)=>[Oe(T)*(.085+A),E,-at(T)*(.079+A)];r([M(v-.08,1.59,0),M(v,1.597,4e-4),M(v+.08,1.599,0),M(v,1.606,0),M(v-.08,1.607,0)],83e-5,Fn,12,4,.47)}let w=(b,v)=>m(y*(_(v)+b*.256-.033),v,.016+.007*Oe(Nt*b));for(let b=0;b<6;b++){let v=1.353+.029*b;r([w(.25,v),w(.39,v+.011),w(.77,v+.014),w(.82,v+.024),w(.58,v+.029),w(.49,v+.022),w(.66,v+.022)],M=>.00145*Oe(M*Nt),fc,19,5,.46)}}r([[0,1.59,-.085],[.018,1.578,-.091],[.024,1.559,-.098],[0,1.526,-.109],[-.024,1.559,-.098],[-.018,1.578,-.091],[0,1.59,-.085]],.0029,wt,37,8,.75),o(0,1.559,-.098,.014,.021,.01,Fn,31,17,.76),o(0,1.559,-.106,.01,.016,.007,is,31,17,.86),n(64,21,(y,w)=>{let b=y*an,v=1.568+.166*w,M=Bn((at(b)-.59+.5*w)/.214)*Oe(Nt*w),T=Bn((at(b)-1)/.055)*Bn((w-.465)/.143),E=.053+.011*Bn((w-.07)/.21)+.0054*M+.009*Vn((w-.65)/.31),A=.052+.007*Bn(w/.122)+.004*M+.005*T,I=.21+.58*Vn((.69*at(b)+.89)*.89*w)+.11*Bn((w-.256)/.062),R=Nn(15385259,8075566,I).multiplyScalar(.91+.067*M+.043*T);return[E*Oe(b),v,.006*w-A*at(b),R]},!0,7,.072,13);let x=(y,w)=>{let b=y*an,v=.066+.012*(1-w)**2;return[v*Oe(b),1.601+w*(.036-.012*at(b)),-.001-(v-.004)*at(b)]};n(80,6,(y,w)=>[...x(y,w),Nn(1776948,593434,w)],!0,7,.094),n(80,1,(y,w)=>{let[b,v,M]=x(y,.889+.067*w);return[b*1.012,v,M*1.014,11701345]},!0,7,.49),n(80,6,(y,w)=>{let[b,v,M]=x(y,1);return[b*(1-.43*w),v-.022*w*w,M*(1-.43*w),593432]},!0,7,.054);function S(y,w,b){let v=y*an,T=(.007+(b?.044:.018)*w)*(.79*at(11*v+.52*Oe(7*w))+.31*Oe(18*v-3*w)),E=b?.267+.21*hp(fp(Oe(v*1.5)),2)+.099*at(v):.19+.026*at(v*6),A=.146+.128*w+.013*Oe(w*Nt)+T+(b?.018:0),I=.104+.213*w+T+(b?.02:0),R=Ot(1.095,E,w);return[Oe(v+.085*Oe(w*3))*A,R,-at(v+.085*Oe(w*3))*I]}n(78,29,(y,w)=>{let b=Nn(l,Ui,w).multiplyScalar(.91+.13*Oe(y*an*11+w*1.5));return w>.947&&(b=Nn(u,Ui,.37)),[...S(y,w,!1),b,w,y*13,w]},!0,1,.22,1);for(let y of zi){let w=function(b,v){return S(.5+y*Ot(.012*v*v,.482-.13*v*v,b),v,!0)};n(55,35,(b,v)=>{let M=w(b,v),T=Nn(c,h,v*.79+.12*Oe(23*b+3*v));return(b>.947||b<.035||v>.945)&&(T=Nn(u,c,.26)),[...M,T,v,b*6,v]},!1,1,.24,1);for(let b of[0,.035,.942,.993])n(1,46,(v,M)=>{let[T,E,A]=w(b+v*.007,M);return[T*1.028,E,A*1.028,b===.035||b===.942?wt:f,M]},!1,1,.51);for(let b of[.929,.952,.987])n(60,1,(v,M)=>{let[T,E,A]=w(v,b+M*.013);return[T*1.024,E-.004,A*1.024,b===.952?wt:f,b+M*.013]},!1,1,.51);for(let b=0;b<2;b++)n(10,42,(v,M)=>{let T=M*6+y*1.2+b*.76,E=(b?.015:.038)*(.94+.14*Oe(9*M)),A=M*(b?.75:.99),I=Qo(v,1-v),R=y*(.113+.24*M+.089*M*at(T))+E*(v*2-1)*at(T*.68),C=1.129-A+.04*M*M*(1-v)+.07*M*Oe(T),D=.099+.86*M+.06*M*Oe(T)+E*(v*2-1)*Oe(T*.68),U=b?Nn(fc,is,.61):Nn(u,c,M);return[R,C,D,I<.1?b?fc:wt:U,M]},!1,3,.49)}s([[1.041,.192,.163],[1.074,.186,.152],[1.13,.169,.138],[1.165,.161,.13]],Ui,50);for(let y=0;y<9;y++){let w=1.038+.015*y,b=.196-y*.004,v=.167-y*.004;s([[w,b,v],[w+(y%4===0?.007:.003),b,v]],y%4===0?wt:u,48,.52)}for(let y of zi){for(let w of zi)r([[0,1.06,w*.16],[.076*y,1.093,w*.14],[.135*y,1.132,w*.09]],.0045,Fn,12,6),o(y*.083,1.104,w*.133,.014,.025,.011,wt),o(y*.083,1.104,w*.138,.009,.018,.01,is);o(0,1.102,y*.152,.054,.059,.02,Fn),o(0,1.102,y*.161,.047,.055,.02,wt),o(0,1.102,y*.175,.035,.043,.014,u),o(0,1.102,y*.18,.015,.035,.018,is)}a()}function Ny(i,e,t){let n=js(i,e),{surface:s,shape:r,line:o,oval:a,finish:h}=n;lp(n,t),cp(n,t),a(0,.218,.087,.055,.055,.055,up,38,21,.09),t&&a(0,.254,.073,.047,.055,.05,up,40,24,.09),r([[.205,.051,.051,.088],[.216,.055,.053,.088],[.241,.048,.048,.088],[.248,.051,.05,.088]],Fn,28,.72);for(let c of[.208,.221,.238,.248])r([[c,.056,.055,.088],[c+.003,.057,.055,.088]],wt,44,.68);o([[-.127,.233,.083],[0,.233,.085],[.096,.233,.087]],c=>.0046*(1.25-c),wt,12,8,.9);for(let c of zi){o([[0,.221,.126],[c*.051,.246,.109],[c*.056,.265,.081],[c*.064,.281,.093]],u=>.007*(1-u),wt,15,7);for(let u=-2;u<=2;u++){let f=u*.43,l=(d,m,_)=>[c*(.056+_)*at(d),m,.088+(.055+_)*Oe(d)];o([l(f-.187,.215,0),l(f-.093,.226,.002),l(f+.046,.228,.001),l(f+.152,.237,0),l(f+.125,.243,0),l(f,.244,0),l(f-.031,.239,0)],d=>.00158*(.78+.22*Oe(Nt*d)),wt,19,6,.617)}a(.056*c,.232,.086,.009,.013,.011,is,22,14,.61)}a(-.108,.233,.083,.012,.009,.009,is,22,14,.63),a(-.12,.233,.083,.003,.006,.006,wt,18,12,.76),a(-.096,.233,.083,.0025,.0076,.0076,wt,17,12,.76),h()}function Fy(i,e,t,n){let s=rs(i,e*.189,1.471,.007),{shape:r,line:o,oval:a,surface:h,finish:c}=js(s,t,e>0?10:20),{blue:u,light:f,deep:l,edge:d}=n,m=(y,w)=>{let b=an*y,v=Oe(7*b+3*w)*Oe(Nt*w)*.009+.021*w*w*at(b*6+Oe(5*w)),M=Vn(w*5)**.26,T=(.076+.012*Oe(w*Nt)+.027*w*w+v)*M,E=(.092+.012*Oe(w*Nt)+.065*w*w+v)*M,A=.079-w*(.601-.071*at(b)+.022*Oe(4*b)*w),I=.092*w*w+.034*Oe(Nt*w)-E*at(b);return[T*Oe(b)+e*.029*Oe(w*Nt),A,I]};h(64,48,(y,w)=>{let b=Nn(f,u,.12+w*.7).multiplyScalar((.89+.115*at(7*an*y+3*w))*(1-.56*$s(0,-Oe(y*an)*e)*Bn((w-.3)/.3)));return[...m(y,w),w>.927?l:b,w,y,w]},!0,4,.169,2),h(42,8,(y,w)=>{let[b,v,M]=m(y,1);return[b*(1-w*.83),v+.074*w,Ot(M,.035,.8*w),Ui,1]},!0,4,.13);for(let y of[.886,.926,.952,.978])h(42,1,(w,b)=>{let v=y+b*.014,[M,T,E]=m(w,v);return[M*1.025,T,(E-.095)*1.03+.095,y===.952?wt:d,v]},!0,4,.45);for(let[y,w,b]of[[1,.00214,wt],[.938,.00142,d],[.901,73e-5,Fn]])h(96,7,(v,M)=>{let T=an*v,E=an*M,A=y+w/.078*at(E),I=.25*e+.184*A*Oe(T),R=.19+.135*A*at(T),[C,D,U]=m(I,R),F=.00112+w*Oe(E);return[C+F*e,D,U,b,R]},!0,4,.62);let _=[[-.593,.034,.04,.024],[-.546,.047,.055,.032],[-.449,.052,.057,.048],[-.365,.048,.046,.049],[-.271,.032,.034,.044]];r(_,l);for(let y of[-.589,-.569,-.556,-.465]){let[w,b,v]=Kh(_,y);r([[y,w+.003,b+.003,v],[y+.007,w+.005,b+.005,v]],y===-.569?d:wt,20,.52)}let p=15381399,g=14194042,x=13075056,S=[[-.681,.007,.025,.006,-.003*e,13142128],[-.67,.012,.034,.006,0,14195842],[-.655,.017,.038,.009],[-.638,.02,.04,.013],[-.615,.022,.038,.017],[-.592,.021,.033,.021],[-.569,.024,.033,.026,0,11235424]];h(41,24,(y,w)=>{let b=Ot(-.681,-.569,w),[v,M,T,E]=Kh(S,b),A=an*y,I=T-M*at(A),R=at((I+.016-.009*w)*389)*Bn((w-.31)/.36)*$s(0,e*Oe(A)),C=Bn((w-.23)/.076)*(.85+.19*at((I+.013)*396)),D=Nn(g,Jh,Vn((w+.05)*2.91)-C*.45).multiplyScalar(.96+.043*R+.031*Oe(A));return[E+v*Oe(A)+(78e-5*R+.0019*C)*e,b,I,D]},!0,0,.072);for(let y=0;y<4;y++){let w=[.073,.079,.072,.054][y],b=.016*y-.016,v=e>0&&y>1,M=v?[-.031,-.645,b-.009]:[-.012*e,-.673-w,b-.011+.001*y],T=v?[[-.002,-.671,b],[-.015,-.689,b-.002],[-.034,-.684,b-.005],[-.04,-.666,b-.008]]:[[.001*e,-.67,b-.002],[-.001*e,-.674-w*.43,b-.005],[-.007*e,-.674-w*.79,b-.009]],E=R=>.64*Bn((R-.18)/.063)+.54*Bn((R-.547)/.067)+.48*Bn((R-.797)/.073),A=v?[-.028,-.639,b-.0095]:[M[0]-4e-4*e,M[1]-.0066,M[2]-17e-5],I=R=>Ry($s(6e-5,1-ss((R-.926)/.074)**2));o([[0,-.647,b],...T,M,A],R=>(y===3?.00827:.00907)*(1-.303*R+.11*E(R))*I(R),(R,C)=>Py(Nn(Jh,g,E(R)*.65+.24*R),.94+.084*R+.036*at(C*6.28)),39,12,.094),v||h(10,9,(R,C)=>{let D=(R-.5)*2,U=(C-.5)*2,F=Nn(15052702,C<.22?16571081:x,ss(.86*(1-Vn(C*5))+.59*Vn((C-.84)*6)+.28*D*D));return[M[0]+e*(.00719+.0014*U-.00165*D*D),M[1]+.0038+U*.0058*(1-.27*D*D),M[2]+.00487*D,F]},!1,0,.31)}return o([[-.012*e,-.614,0],[-.021*e,-.64,-.023],[-.026*e,-.662,-.033],[-.03*e,-.681,-.035]],y=>.015-.007*y+7e-4*at(14*y),y=>Nn(Jh,g,y*.55),15,10,.093),a(-.03*e,-.681,-.035,.008,.008,.008,p),c(),s}function Uy(i,e,t){let n=rs(i,.074*e,.989,0),s=js(n,t);s.shape([[-.509,.057,.056],[-.458,.072,.081],[-.362,.071,.085],[-.14,.085,.104],[0,.084,.098]],Ui),s.finish();let r=rs(n,0,-.445,0),o=rs(r,0,.445,0),a=js(o,t);a.shape([[-.883,.04,.054],[-.757,.045,.056],[-.625,.058,.067],[-.553,.062,.079],[-.465,.07,.076],[-.41,.064,.061]],Ui),a.shape([[-.902,.053,.067],[-.839,.047,.056],[-.696,.064,.079],[-.567,.067,.083]],1778231,21,.19);for(let u of[-.578,-.603,-.814]){let f=u<-.72?.053:.068;a.shape([[u,f,f+.017],[u+.009,f+.003,f+.019]],Fn)}a.finish();let h=rs(o,0,-.886,0),c=js(h,t);return c.shape([[-.071,.043,.121,-.051],[-.06,.053,.127,-.058],[-.039,.054,.128,-.058],[-.022,.052,.119,-.056],[-.01,.048,.094,-.029],[.016,.048,.067,-.005],[.07,.049,.058]],1579561),c.shape([[-.077,.05,.121,-.054],[-.071,.054,.124,-.054],[-.06,.054,.131,-.056]],1053993),c.shape([[-.06,.055,.131,-.055],[-.055,.055,.132,-.056]],Fn),c.line([[-.048,.036,.003],[0,.011,-.071],[.048,.036,.003]],.0042,wt),c.finish(),{thigh:n,knee:r,foot:h,sign:e}}function zy(i,e){let t=rs(i),n=!!e.userData.companion,s=n?5503403:is,r=n?14548974:fc,{surface:o,line:a,oval:h,finish:c}=js(t,e),u=l=>.117*(1-.19*l)*Qo(1,4.5*l+.005);for(let l of zi){for(let d of zi){let m=(_,p)=>{let g=u(p);return[l*g*_,d*g*(.247-.238*_),-1.827+2.63*p]};for(let[_,p,g,x]of[[0,.102,n?13303775:13303807,s],[.102,.213,n?741941:734290,n?3571809:3498880],[.213,.27,wt,Fn],[.27,.811,n?7925175:8903148,n?14221292:16317183],[.811,.92,n?3452790:4495538,n?8645307:8637673],[.92,1,n?11927515:13236991,r]])o(1,21,(S,y)=>[...m(Ot(_,p,S),y),S?x:g],!1,0,.82,_===0?3:0);for(let _=0;_<4;_++){let p=.93-_*.063;a([m(.19,p-.102),m(.59,p),m(.27,p-.019),m(.22,p+.009)],.003,wt,10,5)}for(let _=0;_<3;_++){let p=.248-_*.048,g=.554-_*.072,x=[[0,.02*d,.838],[l*.104,.029*d,.774],[l*p,.034*d,.724],[l*(p+.044),d*.048,g]];a(x,S=>.029*(1-S*S),_===1?4234410:wt,15,7,.75)}}h(l*.127,.017,.768,.035,.03,.072,Fn),h(l*.127,.044,.768,.021,.015,.045,s)}a([[0,0,.68],[0,0,1.249]],.038,Ui,4,12,.46);for(let l=0;l<11;l++){let d=.763+l*.046;a([[0,0,d],[0,0,d+.012]],l%5===0?.048:.041,l%5===0?wt:Fn,2,12,.8)}h(0,0,.743,.089,.066,.135,Fn),h(0,.046,.747,.054,.036,.099,wt),h(0,.067,.737,.041,.028,.07,s),h(0,0,1.254,.071,.049,.077,wt),h(0,.041,1.252,.036,.022,.045,s);for(let l=0;l<8;l++){let d=.023*Oe(2.4*l),m=1.79+.14*at(4*l);a([[0,0,1.3],[d,-.04,1.424],[d*2,-.076,1.53],[d*4,-.114,m]],_=>.007*(1-.86*_),l%3?s:r,12,5,.32,5)}let f=c().geometry.getAttribute("heroData");for(let l=0;l<f.count;l++)f.getW(l)!==3&&f.setW(l,15);return t}function Qh(i=!1){let e=new ri;e.name=i?"\u540C\u6E38":"\u5FA1\u5251";let t=rs(e,0,1,0),n=rs(t,0,-1,0),s=rs(n,0,1.642,0),r={value:new Ze},o={value:0},a={value:0},h={value:new Be(0,+i)},c=Ly(r,o,a,tp(e),h);c.userData.companion=i;let u=i?{light:16777215,blue:12371669,deep:3755632,edge:16055039,base:4739951}:{light:8904186,blue:2327985,deep:1198706,edge:14087935,base:1390935};Dy(n,c,u),Ny(s,c,i);let f=zi.map(g=>Fy(n,g,c,u)),l=zi.map(g=>Uy(n,g,c)),d=zy(e,c);function m(g,x,S=0,y=0,w=0,b=S){let v=ss(S),M=ss(b),T=a.value=ss(v-M),E=ss(y),A=$s(-1,Qo(1,w)),I=g+(i?7:0);h.value.x=v;let R=Oe(Nt*v),C=Oe(Nt*T),D=Vn((T-.054)/.946),U=Vn((T-.168)/.832);r.value.set(I*(4+1.2*i),M,E,A),o.value=x===0?0:Vn((Oe(I*1.47+.32*at(I*.83))-.992)*125);let F=Oe(1.87*I),B=Ot(-.105*E,-1.49,M)+T*(.036+.011*F);t.rotation.x=B,t.position.z=-(1-v)*.105*E,t.position.y=Ot(1,1.03,M)+T*.011*F+.171*R+.073*C,t.rotation.z=.048*R-.059*C,s.rotation.x=-B*.903-.041+.021*Oe(1.81*I)-.16*M*$s(-.42,Qo(.53,e.rotation.x)),s.rotation.y=.16*A+.085*Oe(.7*I)*(1-E),s.rotation.x+=T*.045,s.rotation.y-=T*(.434+.068*Oe(I*.71)),s.rotation.z=-T*.039,s.position.y=1.642+.012*M,s.position.z=-.074*M;for(let V=0;V<2;V++){let W=f[V],{thigh:ee,knee:ae,foot:Y,sign:se}=l[V],X=se>0;W.rotation.z=se*(Ot(.273,.148,M)+.045*Oe(2*I+se)+.08*fp(A))+.048*A,W.rotation.x=Ot(-.15-.14*E+se*.22,-.102,M)+.039*at(1.3*I+se),W.rotation.y=se>0?.28*(1-M):0,W.rotation.x=Ot(W.rotation.x,(X?.273:-.779)+.033*F,D)-R*(X?.156:.042),W.rotation.y=Ot(W.rotation.y,X?.443:-.43,D),W.rotation.z=Ot(W.rotation.z,(X?.281:-.309)+.042*at(I*1.58),D)+se*(.236*C+.138*R),ee.rotation.x=Ot(se*.193,se*.038,M)+U*(X?.418:.127)+T*.025*F+R*(X?.237:.072),ee.rotation.z=T*se*.048,ae.rotation.x=U*(X?-.899:-.155)-R*(X?.463:.172)-.11*C,ee.position.y=.977-.019*se*E*(1-M),ee.position.x=se*Ot(.043,.068,M),Y.rotation.x=-ee.rotation.x-B*(1-M)-1.109*M,Y.rotation.x=Ot(Y.rotation.x,(X?-.576:-.442)-.042*F,T),Y.rotation.y=-se*(.132+.12*T)}let N=Vn((v-.11)/.67);d.scale.set(1-.76*N,1-.57*N,1-.35*N),d.rotation.z=-.17*R,d.position.y=-.077*R,d.visible=v<.8}m(0,0);function _(g){return s.localToWorld(g.set(0,.044,-.029))}function p(){let g=s.getWorldQuaternion(new bn),x=dp(0,0,-1).applyQuaternion(g);return Math.atan2(x.x,-x.z)}return{root:e,update:m,portraitCenter:_,faceAngle:p}}var{sin:Bt,cos:Gn,abs:ow,PI:ki,max:pp,min:aw}=Math,dc=ki*2,ky=(...i)=>new k(...i),Un=2106161,eu=4805223,Js=16776689,pc=12963802;function Oy(){let i=[],e=[],t=[],n=[];function s(h,c,u,f=!1){let l=i.length/3,d=f?h:h+1;for(let m=0;m<=c;m++)for(let _=0;_<d;_++){let[p,g,x,S,y=0]=u(_/h,m/c,_,m),w=new ke(S);if(i.push(p,g,x),e.push(w.r,w.g,w.b),n.push(y),m<c&&_<h){let b=l+m*d+_,v=l+m*d+(_+1)%d;t.push(b,v,b+d,v,v+d,b+d)}}}function r(h,c=0,u=9){s(u,h.length-1,(f,l,d,m)=>{let[_,p,g,x,S,y=0]=h[m];return[c+y+g*Bt(dc*f),p+x*Gn(dc*f),_,S]},!0)}function o(h,c,u,f,l,d,m,_=8){s(_,5,(p,g)=>{let x=ki*(g-.5);return[h+f*Bt(p*dc)*Gn(x),c+l*Gn(p*dc)*Gn(x),u+d*Bt(x),m]},!0)}r([[-.344,.01,.015,.021,Un],[-.246,.008,.075,.086,pc],[-.12,0,.108,.124,Js],[.01,0,.127,.124,Js],[.191,.009,.088,.075,Js],[.322,.016,.042,.034,pc],[.43,.014,.014,.013,Un]],0,12),r([[-.913,.096,.004,.004,Un],[-.835,.102,.043,.049,Un],[-.742,.088,.028,.031,Un],[-.621,.089,.029,.03,Un],[-.491,.059,.031,.034,Un],[-.344,.014,.036,.044,Un],[-.243,.012,.047,.049,Js]]),r([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),o(0,.115,-.836,.044,.043,.073,Js),o(0,.148,-.845,.032,.015,.044,12657686);for(let h of[-1,1]){o(h*.041,.117,-.859,.009,.012,.013,Un,6),r([[.156,-.02,.024,.025,eu],[.323,-.038,.014,.013,Un],[.551,-.047,.009,.009,Un],[.597,-.044,.014,.014,eu],[.648,-.051,.009,.009,Un],[.941,-.063,.007,.008,Un],[1.031,-.068,.001,.001,eu,.022*h]],h*.034,5),s(7,12,(c,u)=>{let f=Bt(u*ki),l=.065+.979*u,d=-.18-.072*Bt(u*ki)+.149*u*u+c*(.312+.178*f-.148*u),m=.058+.041*f+.062*Bt(ki*c)-.036*c-.089*u*u;return[h*l,m,d,c>.91?pc:Js,.93]});for(let c=0;c<19;c++){let u=c/18,f=pp(0,(u-.56)/.44),l=.111+.88*u,d=.006+.33*f,m=.046+.022*u+.015*f,_=.272+.14*Bt(ki*u)-.151*f*f,p=-.025+.038*Gn(ki*u);s(3,6,(g,x)=>{let S=l+d*x+(g-.5)*m*1.58*(1-x**4),y=p+x*_-(g-.5)*d*.23,w=.059+.075*Bt(ki*u)-.084*u*u-.049*x+.028*Bt(ki*x)-.015*g+.009*Bt(4*c)*x;return[S*h,w,y,x<.25?pc:c%3?Un:3158852,1+.34*x]})}for(let c=0;c<4;c++)s(2,4,(u,f)=>[(.016+c*.024+.051*f+(u-.5)*.054*(1-f**4))*h,.075-.042*f+.024*Bt(ki*f),.15+f*(.335-.033*c),f<.34?Js:Un])}let a=new pt;return a.setAttribute("position",new je(i,3)),a.setAttribute("color",new je(e,3)),a.setAttribute("plume",new je(n,1)),a.setIndex(t),a.computeVertexNormals(),a}function By(i){let e=new Ao({vertexColors:!0,side:lt});return e.onBeforeCompile=t=>{t.uniforms.stamp=i,t.vertexShader=`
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
    `)},e}var tu=[[112,172,2487,86,59,1.46,13,8],[42,135,2285,129,131,2.01,-12,5],[241,83,2023,70,162,2.66,11,6],[-202,68,1308,150,115,1.18,14,7],[-540,129,1050,153,138,2.66,-13,5],[-18,20,310,246,178,1.17,15,9],[39,82,135,280,310,2.36,-13,7],[-2090,56,-1530,235,180,3.48,14,7],[2370,41,1840,248,354,4.72,-12,6],[-75,74,-745,89,120,1.76,12,5],[1487,1587,-2642,121,64,1.38,14,8],[1408,1581,-2510,162,88,2.21,-13,5]];function mp(i,e){let t=tu.reduce((u,f)=>u+f[7],0),n=Oy(),s={value:0},r=new vi(new Float32Array(t*3),3);r.setUsage(Ts),n.setAttribute("stroke",r);let o=new Ai(n,By(s),t);o.name="\u4E91\u4E2D\u9E64",o.instanceMatrix.setUsage(Ts),o.frustumCulled=!1,o.count=0,i.add(o);let a=new $t,h=ky();function c(u,f,l){let d=0;s.value=u;for(let m=0;m<tu.length;m++){let[_,p,g,x,S,y,w,b]=tu[m],v=y+u*w/((x+S)*.5),M=_+x*Gn(v),T=g+S*Bt(v);if(h.set(M,p,T).distanceToSquared(l.position)>530**2)continue;let E=Math.atan2(w*x*Bt(v),-w*S*Gn(v));for(let A=0;A<b;A++){let I=A+m*8,R=Math.ceil(A/2),C=(A%2?1:-1)*R*(4.65+.67*Gn(I*13))+.76*Bt(u*.93+I),D=R*(4.74+.95*Bt(1.25*I))+.38*Bt(u*.64+I),U=M+Gn(E)*C+Bt(E)*D,F=T-Bt(E)*C+Gn(E)*D,B=u*(8.88+.62*Gn(I*3.1))+I*2.16,N=.06+.94*wn.smoothstep(Bt(u*.84+I*.94),-.65,.09),V=pp(p,e.ground(U,F)+29)+2.4*Bt(u*.5+I*.93)+.058*N*Gn(B);a.position.set(U,V,F),a.rotation.set(.034*Gn(u*.5+I*.93),E+.035*Bt(u*.94+I*.91),-.008*w+.054*Bt(u*.71+I),"YXZ"),a.scale.setScalar(1.028+.089*Gn(I*5.7)),a.updateMatrix(),o.setMatrixAt(d,a.matrix),r.setXYZ(d,B,N,I),d++}}o.count=d,d&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}return{update:c}}var li=`
${yi}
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
`,Hn=`
${yi}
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
`;var ls=358.5,cs=1766,Hr=.996,Ks=Math.cos(Hr),Qs=Math.sin(Hr),Cs=(i,e)=>(i-ls)*Ks+(e-cs)*Qs,Rs=(i,e)=>(e-cs)*Ks-(i-ls)*Qs,Wr=(i,e)=>[ls+Ks*i-Qs*e,cs+Qs*i+Ks*e],ea=15.8,gc=10.7,vc=-.72,gp=i=>vc+gc*Math.sqrt(Math.max(0,1-(i/ea)**2)),Wn=i=>8.35+3.96*Math.cos(Math.PI*He(Math.abs(i)/32)),os=25.4,as=Wn(21),hs=(i,e)=>Math.abs(i-ls)+Math.abs(e-cs)<83;function ta(i,e,t=0){if(!hs(i,e))return!1;let n=Cs(i,e),s=Math.abs(Rs(i,e));return Math.abs(n)<35+t&&s<(n>18?5.6:3.64)+t}var mc=i=>gp(i+.6)-2.78,vp=(i,e)=>i<13.53&&e<=mc(i)+1.59;function xp(i,e,t,n){if(!hs(i,e))return n;let s=Cs(i,e),r=Math.abs(Rs(i,e)),o=Math.abs(s);if(r>20||o>42||vp(o,t))return n;let a=Math.max(r-4.35,o-33.35),h=Wn(s)+(o<22?2.52:1.62),c=Math.hypot(s-os,r),u=as+12.3-2.43*$(.5,4.1,c),f=Math.max(Math.abs(s-os),r);return Math.max(n,h*(1-$(0,9.4,a)),u*(1-$(6.5,16.8,f)))}function xc(i){if(!hs(i.x,i.z))return i.y;let e=Math.abs(Cs(i.x,i.z)),t=Math.abs(Rs(i.x,i.z));return t>=14.5||!vp(e,i.y)?i.y:Math.min(i.y,mc(e)+1.61*$(4.37,14.5,t))}function yp(i,e,t){if(!hs(i.x,i.z))return;let n=Math.abs(Rs(i.x,i.z));if(n>14.5)return;let s=Cs(i.x,i.z),r=Cs(t.x,t.z);if(!(Math.abs(Rs(t.x,t.z))<=4.37&&t.y<=mc(Math.abs(r))+.05)){let f=xc(i);i.y>f&&(i.y=f,e.y=Math.min(0,e.y));return}if(n>4.37)return;let a=(Math.max(1.05,Math.min(t.y,i.y))+2.78-vc)/gc,h=Math.max(Math.abs(r),ea*Math.sqrt(Math.max(0,1-a*a))-.6),c=He(s,-h,h)-s;if(c){i.x+=c*Ks,i.z+=c*Qs;let f=e.x*Ks+e.z*Qs;f*c<0&&(e.x-=f*Ks,e.z-=f*Qs)}let u=mc(Math.abs(s+c));i.y>u&&(i.y=u,e.y=Math.min(0,e.y))}function _p(i,e,t){if(!hs(i,t))return!1;let n=Cs(i,t),s=Math.abs(Rs(i,t));return Math.abs(n-os)<5.66&&s<5.66&&e>as+3.64&&e<as+9.7?!0:Math.abs(n)<32&&s<3.4&&e>gp(n)-.37&&e<Wn(n)+1.34}var yc=-23.02,bp=4.264,su=[...[-1,1].flatMap(i=>[-1,1].map(e=>[os+i*bp,as+5.226,e*bp,1.28])),...[-1,1].map(i=>[yc,Wn(yc)+4.57,i*4.089,1.226])],iu=su.map(([i,e,t,n])=>{let[s,r]=Wr(i,t);return[s,e-.915*n,r]}),Vy=iu.map(i=>"vec3("+i.map(e=>e.toFixed(4)).join(",")+")").join(","),nu=`vec2(${ls.toFixed(2)},${cs.toFixed(2)})`,qr=`
const vec3 coals[6]=vec3[6](${Vy});
float lampPower(float t){
  return (1.-smoothstep(-.193,.162,climate.x))*(.946+.031*cos(t*3.1)+.022*sin(t*7.17));
}
vec3 warmStone(vec3 pos,vec3 n,float t){
  float lit=lampPower(t);
  if(lit<.001||distance(pos.xz,${nu})>51.)return vec3(0.);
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
  if(lit<.001||distance(pos.xz,${nu})>55.)return vec3(0.);
  vec3 dir=reflect(-view,n);
  float value=.0;
  for(int i=0;i<6;i++){
    vec3 gap=coals[i]-pos;
    float d=dot(gap,gap);
    float k=max(.0,dot(normalize(gap),dir));
    value+=(.014+1.23*pow(k,232.)+4.15*pow(k,1576.))*178./(87.+d);
  }
  value*=1.-smoothstep(36.,54.,distance(pos.xz,${nu}));
  return vec3(1.,.331,.046)*lit*value;
}
`;function Mp(i,e){let t=new jt,n=new Mt(2,2);t.setAttribute("position",n.attributes.position),t.setIndex(n.index),t.setAttribute("wick",new vi(new Float32Array(iu.flat()),3)),t.instanceCount=iu.length;let s=new Xe({uniforms:{tm:e.tm,climate:e.climate},transparent:!0,depthWrite:!1,blending:Ri,vertexShader:`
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
    }`}),r=new qe(t,s);return r.frustumCulled=!1,r.renderOrder=9,r.name="\u6843\u6EAA\u706F\u706B",i.add(r),r}var Gy=`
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
}`,Hy=`
${li}
${Hn}
${Tn}
${qr}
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
  if(kind>2.5&&kind<3.5)finalColor+=c*(1.18+2.173*lampPower(tm));
  gl_FragColor=vec4(atmosphere(finalColor,wp),1.);
}`,Tp=Math.PI*2,na=(i,e,t)=>new k(i,e,t),Xn=(i,e=0,t=1)=>[...new ke(i).multiplyScalar(t).toArray(),e],ia=(i,e)=>i.map((t,n)=>n<3?t*e:t),_c=Xn(10065805,1),qn=Xn(7766406),us=Xn(14143150),ti=Xn(12500142),Oi=Xn(11487024,2),ru=Xn(13126445,2),er=Xn(5516840,2),Bi=Xn(2178117,2),Wy=Xn(4482413,2),wp=Xn(7117211,2),Ct=Xn(15250518,2),qy=Xn(15952934,3),sa=Xn(2397323,2),Xy=Xn(1195328,2);function Sp(){let i=[],e=[];function t(c,u,f,l){i.push(...c,...u,...f),e.push(...l,...l,...l)}function n(c,u,f,l,d){t(c,u,f,d),t(f,l,c,d)}function s(c,u,f,l,d,m,_){let p=c-l/2,g=c+l/2,x=f-m/2,S=f+m/2,y=u-d/2,w=u+d/2,b=[p,y,x],v=[g,y,x],M=[g,y,S],T=[p,y,S],E=[p,w,x],A=[g,w,x],I=[g,w,S],R=[p,w,S];n(b,v,M,T,_),n(E,A,I,R,_),n(b,E,A,v,_),n(v,A,I,M,_),n(M,I,R,T,_),n(T,R,E,b,_)}function r(c,u,f,l,d=f,m=8){let _=na(...u).sub(na(...c)).normalize(),p=_.clone().cross(Math.abs(_.z)<.913?na(0,0,1):na(1,0,0)).normalize(),g=p.clone().cross(_);function x(w,b,v){let M=(w+.5)/m*Tp;return na(...b).addScaledVector(p,v*Math.cos(M)).addScaledVector(g,v*Math.sin(M)).toArray()}let S=x(0,c,f),y=x(0,u,d);for(let w=1;w<=m;w++){let b=x(w,c,f),v=x(w,u,d);n(S,y,v,b,l),w>1&&w<m&&(t(x(0,c,f),S,b,l),t(x(0,u,d),y,v,l)),S=b,y=v}}let o=(c,u,f,l,d,m,_=d,p)=>r([c,u,f],[c,u+l,f],d,m,_,p);function a(){let c=new pt;return c.setAttribute("position",new je(i,3)),c.setAttribute("paint",new je(e,4)),c.computeVertexNormals(),c.computeBoundingSphere(),c}function h(c,u,f,l){for(let d of[c,u,f,f,l,c])i.push(...d.p),e.push(...d.col)}return{tri:t,square:n,block:s,rod:r,post:o,finish:a,banner:h}}function Yy(i,e){let{square:t,block:n,post:s,rod:r}=i,o=dt(20170318),a=(u,f,l)=>[Math.sin(u)*(ea+f),vc+Math.cos(u)*(gc+f),l],h=43,c=Math.PI/h;for(let u=0;u<h;u++){let f=-Math.PI/2+c*u,l=f+c,d=f+.00118,m=l-.00118,_=u===Math.floor(h/2),p=ia(ti,.77+.35*o()),g=_?1.54:.921;for(let x of[1,-1]){let S=x*2.72,y=x*(_?3.12:2.905+.047*o()),w=b=>{let[v]=a(b,0,S);return[v,Wn(v)-.15,S]};t(a(f,0,S),a(l,0,S),w(l),w(f),_c),t(a(d,-.035,y),a(m,-.035,y),a(m,g,y),a(d,g,y),_?us:p),t(a(d,g,S),a(m,g,S),a(m,g,y),a(d,g,y),ti),t(a(d,0,S),a(m,0,S),a(m,-.035,y),a(d,-.035,y),p);for(let b of[d,m])t(a(b,0,S),a(b,g,S),a(b,g,y),a(b,-.035,y),qn);e.rod(a(f,1.037,x*2.783),a(l,1.037,x*2.783),.109,us,.109,6)}t(a(f,.018,-2.725),a(l,.018,-2.725),a(l,.018,2.725),a(f,.018,2.725),qn);for(let x=-2;x<=2;x++){let S=x*1.09-.534,y=S+1.068;e.square(a(d,0,S),a(m,0,S),a(m,0,y),a(d,0,y),ia(p,.64+.15*o()))}}for(let u of[-1,1]){for(let f=ea;f<32-.001;){let l=Math.min(32,f+1.25);for(let d of[-2.72,2.72])t([f*u,-2.6,d],[l*u,-2.6,d],[l*u,Wn(l)-.14,d],[f*u,Wn(f)-.14,d],_c);f=l}n(u*23.9,-1.21,0,16.2,1.56,5.42,qn);for(let f of[-1,1]){let l=u*18.42,d=f*2.78;n(l,1.04,d,2.56,4.98,1.67,_c),n(l,3.68,d,2.8,.34,1.962,ti),n(l,3.97,d,2.42,.25,1.63,qn),n(l,4.176,d,2.11,.19,1.36,us);for(let m=0;m<5;m++)e.block(l,.05+.51*m,d,2.596,.464,1.704,ia(qn,.84+o()*.41))}}for(let u of[-1,1]){for(let[f,l,d,m]of[[.69,3.09,.19,qn],[.602,3.24,.08,us],[.501,3.31,.06,Xy],[.301,3.36,.11,Ct],[.21,3.465,.15,sa]])r([0,10.81,l*u],[0,10.81,(l+d)*u],f,m,f*.94,12);for(let f of[-1,1])for(let l=0;l<3;l++){let d=10.362+l*.281;r([f*.43,d,3.041*u],[f*(1.82+.45*l),d+.615,3.041*u],.151,us,.049,6)}}for(let u=-64;u<42;u++){let f=u*.5,l=f+.5,d=Wn(f+.25);n(f+.25,d-.245,0,.503,.441,5.86,ia(ti,.84+o()*.18));for(let m of[-1,1]){let _=2.93*m,p=(g,x,S)=>[g,Wn(g)+x,_+S*m];t(p(f,-.45,.115),p(l,-.45,.115),p(l,-.15,.115),p(f,-.15,.115),qn),t(p(f,-.15,.115),p(l,-.15,.115),p(l,-.15,-.31),p(f,-.15,-.31),ti),t(p(f,-.45,.115),p(l,-.45,.115),p(l,-.45,-.31),p(f,-.45,-.31),qn),t(p(f,-.19,-.09),p(l,-.19,-.09),p(l,.18,-.09),p(f,.18,-.09),ti),t(p(f,.18,-.09),p(l,.18,-.09),p(l,.18,-.71),p(f,.18,-.71),us),t(p(f,.18,-.71),p(l,.18,-.71),p(l,-.21,-.71),p(f,-.21,-.71),qn)}}for(let u of[-1,1]){let f=u*2.567;for(let l=0;l<=22;l++){let d=-31.5+52.5*l/22,m=Wn(d);if(n(d,m+.654,f,.362,1.371,.367,ti),n(d,m+1.364,f,.478,.132,.478,qn),s(d,m+1.431,f,.177,.205,us,.147),s(d,m+1.6,f,.21,.139,ti,.016),l===22)break;let _=d+52.5/22,p=Wn(_),g=(x,S,y)=>r([d,m+x,f],[_,p+x,f],S,y,S,4);g(1.146,.154,us),g(.421,.115,ti);for(let x=1;x<=4;x++){let S=x*.2,y=d+(_-d)*S,w=m+(p-m)*S;e.block(y,w+.77,f,.108,.689,.173,ti),e.block(y,w+.767,f,.213,.211,.202,qn)}}}}function Zy(i,e,t,n,s,r=1){let o=(a,h,c,u,f,l=8)=>i.post(t,n-h*r,s,(h-a)*r,c*r,f,u*r,l);o(0,.43,.019,.02,Ct),o(.39,.57,.311,.061,Bi),o(.54,.6,.264,.264,Ct),o(.6,.749,.311,.213,ru),o(.741,1.09,.314,.314,qy),o(1.08,1.238,.199,.314,ru),o(1.239,1.31,.223,.223,Ct),o(1.3,1.4,.026,.186,Bi);for(let a=0;a<8;a++){let h=(a+.5)*Tp/8,c=Math.sin(h)*r,u=Math.cos(h)*r,f=(l,d)=>[t+d*c,n-l*r,s+d*u];e.rod(f(.603,.221),f(.76,.316),.014,Ct,.015,4),e.rod(f(.76,.316),f(1.08,.316),.016,Ct,.016,4),e.rod(f(1.08,.316),f(1.216,.22),.016,Ct,.014,4)}for(let a of[-1,0,1]){let h=(m,_)=>[t+r*m,n-r*_,s+a*.036*r],c=(m,_,p)=>({p:h(m,_),col:[...ru.slice(0,3),4+p*r]}),u=c(-.047,1.38,0),f=c(.047,1.38,0),l=c(.069+a*.071,1.988-a*.061,.77),d=c(-.051+a*.071,1.991-a*.061,.77);e.banner(u,f,l,d)}}function $y(i,e){let{square:t,block:n,post:s,rod:r}=i,o=os,a=as,h=dt(6312);n(o,a*.5-1,0,8.75,a+1.6,8.39,_c),n(o,a-.56,0,9,.41,8.61,qn),n(o,a-.192,0,9.12,.361,8.821,ti);for(let u=0;u<5;u++)n(o+4.54+.46*u,a-.528-.183*u,0,.496,.754,5.436,ti);for(let u of[-1,1]){for(let m of[-1,1]){let _=o+u*3.039,p=m*3.039;n(_,a+.132,p,.932,.29,.93,ti),s(_,a+.21,p,.311,.486,qn,.342),s(_,a+.489,p,.158,.335,us,.41),s(_,a+.63,p,4.18,.269,Oi,.219,12);for(let[g,x]of[[.697,.14],[.919,.054],[3.46,.09],[3.937,.049],[4.071,.128]])s(_,a+g,p,x,.279,Ct,.278,12);for(let g=0;g<3;g++){let x=3.962+g*.241;n(_+u*g*.25,a+x,p+m*g*.25,.946+g*.4,.25,.4,er),n(_+u*g*.25,a+x+.052,p+m*g*.25,.47,.245,.9+g*.4,g===1?sa:Oi),e.block(_+u*g*.25,a+x+.122,p+m*g*.25,.959+g*.4,.063,.43,Ct)}for(let[g,x]of[[-u,0],[0,-m],[u,0],[0,m]]){let S=g*u+x*m<0?1.265:1.496,y=[_+g*S,a+4.358,p+x*S];r([_,a+3.396,p],y,.135,Oi,.181,6),e.rod([_,a+3.287,p],[y[0],a+4.24,y[2]],.041,Ct,.052,6)}for(let g=0;g<4;g++){let x=o+u*(2.91+.287*g),S=m*(2.919+.287*g);r([x,a+4.397+g*.061,S],[x+u*.831,a+4.895+g*.149,S+m*.831],.101,er,.076)}}for(let m=0;m<2;m++){let _=(p,g,x,S,y,w=3.04)=>{m?n(o+w*u,a+p,0,S,x,g,y):n(o,a+p,w*u,g,x,S,y)};_(4.339,8.6,.474,.34,er),_(4.178,7.81,.276,.378,sa),_(4.005,7.998,.061,.381,Ct),_(4.411,7.655,.062,.388,Ct),_(4.618,9.772,.228,.419,Oi,4.134);for(let p=-5;p<=5;p++){let g=o+(m?u*3.047:p*.437),x=m?p*.437:u*3.047;e.block(g,a+4.199,x,m?.399:.165,.163,m?.165:.399,Ct)}_(6.459,4.116,1.567,.209,Bi,1.956),_(6.832,4.62,.209,.314,Oi,1.956),_(6.155,4.213,.074,.243,Ct,1.956);for(let p=-6;p<=6;p++){let g=o+(m?u*2.06:p*.317),x=m?p*.317:u*2.06;e.block(g,a+6.449,x,m?.111:.054,.65,m?.051:.119,Ct)}}let f=3.172*u;n(o,a+.526,f,6.14,.176,.806,er),n(o,a+1.109,f+.168*u,6.11,.156,.223,Oi);for(let m=-6;m<=6;m++){let _=o+m*.436;n(_,a+.808,f+.168*u,.086,.532,.125,Oi),m%4===0&&n(_,a+.236,f,.397,.507,.48,Oi)}let l=yc,d=Wn(l);s(l,d,2.633*u,.811,.364,qn,.243),s(l,d+.731,2.633*u,4.239,.163,er,.108),s(l,d+4.872,2.633*u,.506,.192,Ct,.024),r([l,d+4.59,1.81*u],[l,d+4.59,4.531*u],.127,Oi,.119,4),r([l,d+3.669,2.633*u],[l,d+4.59,3.671*u],.083,er,.086,4)}function c(u,f,l,d,m,_){let p=(x,S,y,w=0)=>{let b=u*y,v=b*S,M=[b,v,-b,-v][x],T=[v,-b,-v,b][x],E=y**3*(S*S*.24+.76*S**4);return[o+M,a+f+l*(1-y)**2+d*E+w,T]},g=m?9:7;for(let x=0;x<4;x++){for(let b=0;b<g;b++){let v=m?.016:.299,M=v+(1-v)*b/g,T=v+(1-v)*(b+1)/g;for(let E=0;E<_;E++){let A=-1+E*2/_,I=A+2/_;t(p(x,A,M),p(x,I,M),p(x,I,T),p(x,A,T),ia(Wy,.866+.213*h())),e.square(p(x,A,M,-.247),p(x,I,M,-.247),p(x,I,T,-.247),p(x,A,T,-.247),er);for(let R of[-1,1]){let C=.247/_*R;e.square(p(x,A+C,M),p(x,A,M,.103*M),p(x,A,T,.103*T),p(x,A+C,T),wp)}b===g-1&&(t(p(x,A,1,-.247),p(x,I,1,-.247),p(x,I,1),p(x,A,1),Bi),e.rod(p(x,A,1,-.111),p(x,A,1.013,-.111),.102,wp,.088),e.rod(p(x,A,1.013,-.111),p(x,A,1.016,-.111),.044,Ct,.044),r(p(x,A,1,-.238),p(x,I,1,-.238),.047,Ct,.047,4))}r(p(x,1,M,.071),p(x,1,T,.071),.174,Bi,.175),e.rod(p(x,1,M,.235),p(x,1,T,.235),.06,Ct,.06,6)}for(let b=0;b<=6;b++){let v=b/3-1;for(let M=0;M<3;M++){let T=.54+.153*M;r(p(x,v,T,-.291),p(x,v,T+.153,-.291),.098,Oi,.085,4)}}let S=p(x,1,1,.071),y=p(x,1,1.059,.212),w=p(x,1,1.097,.678);if(r(S,y,.177,Bi,.17),r(y,w,.164,Bi,.019),e.rod(p(x,1,1,.257),p(x,1,1.061,.36),.068,Ct,.051),e.rod(p(x,1,1.061,.36),w,.049,Ct,.033),!m){let[b,v,M]=p(x,1,.987,-.24);e.post(b,v-.37,M,.38,.019,Ct),e.post(b,v-.72,M,.39,.193,Ct,.067),e.post(b,v-.719,M,.093,.235,Bi,.176),e.post(b,v-.891,M,.22,.032,Ct),e.post(b,v-1.252,M,.36,.015,sa,.075,6)}}}c(5.365,4.986,3.08,1.173,!1,31),c(3.648,7.353,2.237,.862,!0,23);for(let[u,f,l,d,m]of[[9.196,.264,.611,.421,Bi],[9.46,.191,.421,.371,Ct],[9.651,.273,.41,.48,sa],[9.924,.361,.48,.121,Ct],[10.261,.322,.124,.205,Bi],[10.577,.86,.159,.018,Ct]])s(o,a+u,0,f,l,m,d,12)}function jy(){let i=Sp(),e=Sp();Yy(i,e),$y(i,e);for(let t of su)Zy(i,e,...t);return[i.finish(),e.finish()]}function Ap(i,e){let t=new Xe({uniforms:e,vertexShader:Gy,fragmentShader:Hy,side:lt}),[n,s]=jy().map(o=>{let a=Es(new qe(o,t));return a.rotation.y=-Hr,a.name="\u6843\u6EAA\u6E21",a.position.set(ls,0,cs),i.add(a),a}),r=Mp(i,e);return o=>{let a=o.position,h=(a.x-ls)**2+(a.z-cs)**2+a.y**2;r.visible=h<534**2&&e.climate.value.x<.16,s.visible=h<320**2,n.visible=h<3180**2}}var ou=new WeakMap;function Jy(i){if(ou.has(i))return ou.get(i);let e=new Set,t=new Ei,n=new et,s=i.onBeforeRender;return i.onBeforeRender=function(r,o,a,h){s.call(this,r,o,a,h),t.setFromProjectionMatrix(n.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(let c of e)c(a,t)},ou.set(i,e),e}function Is(i,e,t){let n=Jy(i),s=[],r=!0;function o(a,h){if(!a.layers.test(e.layers))return;for(let u of s){let f=h.intersectsBox(u.box);f!==u.shown&&(u.shown=f,r=!0)}if(!r)return;r=!1;let c=0;for(let u of s)u.shown&&(t.array.set(u.points,c),c+=u.points.length);e.geometry.instanceCount=c/t.stride,e.visible=c>0,c&&(t.clearUpdateRanges(),t.addUpdateRange(0,c),t.needsUpdate=!0)}return n.add(o),{reset(){return r=!0,s.length=0,s},dispose(){n.delete(o),s.length=0}}}var ra=[{x:252,z:-1656,inward:1,width:9.2,origin:1.4,steps:[[0,12,43],[20,32,84],[40,52,127]],rise:6.4},{x:-2616,z:-1616,inward:-1,width:13.9,origin:-1.3,steps:[[0,16,96],[24,40,159],[52,68,218]],rise:12.6}];var{sin:Vi,cos:oa}=Math,Ps=(i,e)=>i.z+i.width*(.27*Vi(e*.088+i.origin)+.14*Vi(e*.168+i.origin)),bc=(i,e)=>i.width*(.902+.119*oa(e*.203-i.origin)+.077*Vi(e*.42));function Xr(i,e,t=1){for(let n of ra){if(Math.abs(e-n.z)>40+t)continue;let s=(i-n.x)*n.inward;if(!(s<-9-t||s>n.steps.at(-1)[1]+36+t)&&Math.abs(e-Ps(n,s))<bc(n,s)+t)return!0}return!1}function Qy(){let e=new Uint8Array(65536),t=dt(32881),n=[4,8,16,32,64,128].map(r=>{let o=Float32Array.from({length:r*r},()=>t()-.5),a=(h,c)=>o[h%r+r*(c%r)];return(h,c)=>{let u=h*r/256,f=c*r/256,l=Math.floor(u),d=Math.floor(f),m=$(0,1,u-l),_=$(0,1,f-d);return(a(l,d)*(1-m)+a(l+1,d)*m)*(1-_)+(a(l,d+1)*(1-m)+a(l+1,d+1)*m)*_}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=.5;for(let h=0;h<6;h++)a+=n[h](o,r)*.723*.793**h;e[o+r*256]=Math.min(255,Math.max(0,a*255))}let s=new Dt(e,256,256,pn);return s.wrapS=s.wrapT=Vt,s.generateMipmaps=!0,s.minFilter=Gt,s.magFilter=ot,s.needsUpdate=!0,s}var Ep=(i,e)=>.68*Vi(i*8+e)+.43*oa(i*18.6-e)+1.05*Vi(e*.4+3.4*i);function e2(i){let e=[],t=[],n=[],s=[],r=(a,h,c)=>{let u=e.length/3;for(let f=0;f<=h;f++)for(let l=0;l<=a;l++){let d=l/a*2-1,m=f/h,[_,p,g,x,S,y,w,b]=c(d,m);if(e.push(i.x+_*i.inward,p,g),t.push(d,m,x,S),n.push(y,w,b,i.inward),l<a&&f<h){let v=u+l+(a+1)*f,M=v+a+1;s.push(v,M,v+1,v+1,M,M+1)}}};for(let a=0;a<i.steps.length;a++){let[h,c,u]=i.steps[a],f=a?i.steps[a-1][2]+.94:0,l=a===i.steps.length-1,d=l?c+38:i.steps[a+1][0],m=u-f,_=a*.43+i.origin*.86;r(60,30,(p,g)=>{let x=d+(c-d-.47)*g+Ep(p,_)*g,S=Ps(i,x)+p*bc(i,x)*1.16,y=u+(l?i.rise:1)*(1-g)+.272*Vi(7*p+g*11)+.197*oa(p*13.4-g*8);return[x,y,S,1,(d-c)*.23,l?0:1,_,0]});for(let p=0;p<3;p++)r(95,53,(g,x)=>{let S=g*11+_+.35*p,y=.44*Vi(S*2.15)+.55*oa(S*1.454)+.33*Vi(S*4.419),w=(1+.021*p)*(1+.03*x+.124*x*x),b=c+Ep(g,_)*(1-.43*x)-x*(c-h+1.53+p*1.67+y*1.083),v=Ps(i,c)+(Ps(i,h)-Ps(i,c))*x+bc(i,c)*g*w+.53*Vi(x*6.8+S)*x,M=u-(m+1.2)*x*x+.278*Vi(7*g+(1-x)*11)+.192*oa(g*13.4-8);return[b,M,v,p===0?0:2,Math.sqrt(2*m/9.81),1-p*.224,_+p*.193,y]});a===0&&r(69,33,(p,g)=>[h+4-g*36,.021,Ps(i,h)+p*i.width*1.86,3,1,1,_,0])}let o=new pt;return o.setAttribute("position",new je(e,3)),o.setAttribute("channel",new je(t,4)),o.setAttribute("flow",new je(n,4)),o.setIndex(s),o.computeBoundingSphere(),o}var t2=`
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
`,n2=`
${li}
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
`;function Cp(i,e){let t=new Xe({uniforms:{...i.userData.weather,tm:e.tm,weather:e.weather,foamMap:{value:Qy()}},vertexShader:t2,fragmentShader:n2,side:lt,transparent:!0,depthWrite:!1,forceSinglePass:!0});for(let n of ra){let s=new qe(e2(n),t);s.name="\u98DE\u7011",s.renderOrder=5,i.add(s),i2(i,n,t.uniforms)}}function Rp(i,e,t,n,s){for(let r of ra){if(Math.abs(t-r.z)>n+40||Math.abs(e-r.x)>n+101)continue;let o=dt(442905);for(let a=0;a<r.steps.length;a++){let[h,c,u]=r.steps[a],f=a?r.steps[a-1][2]+.9:0;for(let l=0;l<175;l++){let d=o(),m=o()<.5?1:-1,_,p,g,x=.67+o()**1.45*2.93;d<.345?(g=(.735+.729*o())*m,_=c-2.8+o()*6.1,p=u-x*(.24+.66*o())):d<.81?(g=(.881+.614*o())*m,_=h+(c-h)*o(),p=f+(u-f)*((_-h)/(c-h))**1.15):(g=(.23+1.25*o())*m,_=h-2-7*o(),p=f-x*(.51+.45*o()));let S=r.x+_*r.inward,y=Ps(r,_)+g*bc(r,_),w=.92+.876*o(),b=.64+.775*o(),v=.5+.42*o(),M=o(),T=o()*.81;if(S<e||y<t||S>=e+n||y>=t+n)continue;let E=i.height(S,y);if(p-E>x*.48)continue;let A=d<.81?x*1.01:0,I=Math.min(p-.382*x,E-.13*x);s.push(S+A*r.inward,I,y,M,w*x*1.19,b*x,v*x*1.41,T*.63),d<.81&&x>1.6&&s.push(S+(A+x*.24)*r.inward,I-b*x,y,T,w*x*1.075,b*x*1.56,v*x*1.62,M*.26)}}}}function i2(i,e,t){let n=new jt,s=new Mt(1,1);n.setAttribute("position",s.attributes.position),n.setIndex(s.index);let r=[],o=dt(7331);for(let c=0;c<e.steps.length;c++){let u=e.steps[c][0],f=c?e.steps[c-1][2]+1.15:.35;for(let l=0;l<62;l++)r.push(e.x+e.inward*(u-2-o()*2),f,Ps(e,u)+(o()-.5)*e.width*1.98,o())}n.setAttribute("base",new vi(new Float32Array(r),4)),n.instanceCount=r.length/4;let a=new Xe({uniforms:t,side:lt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
     }`}),h=new qe(n,a);n.boundingSphere=new Kn(new k(e.x,98,e.z),195),h.renderOrder=6,i.add(h)}function Ip(i){let e=0;for(let t of ra){let n=Math.hypot(i.x-t.x-t.inward*22,i.z-t.z,.76*(i.y-55));e=Math.max(e,1-$(8,198,n))}return e}var s2=`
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
`,r2=`
${li}
${Hn}
${Tn}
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
`,au=[[224,12,1224,2,18200],[80,12,389,1,17300],[32,14,152,1,14300],[12,16,52,1,18600]];function o2(i,e,t,n){let[s,r]=au[e],o=dt(Math.imul(t,1748741)^Math.imul(n,531149)^Math.imul(71372,e+1)),a=[],{height:h}=i;for(let c=0;c<r*r;c++){let u=(t+(c%r+o())/r)*s,f=(n+(Math.floor(c/r)+o())/r)*s,l=h(u,f);if(l<-1.08||l>794)continue;let d=i.slope(u,f),m=1-$(.6,4.8,l),_=.5+.26*Math.sin(u*.117+f*.158)+.24*Math.sin(f*.051-u*.037),p=$(.373,1.09,d),g=$(.119,.674,d),x=e===0,S=$(.65,1.68,d),y=x?p*(.39+.731*_):e===1?(.327*g+.34*m)*(.38+.71*_)*(1-.97*p):e===2?(.21*g+.5*m+.012)*(1-.91*p)*(.38+1.04*_):(.1+.65*m+.15*g)*(.2+1.17*_)*(1-.9*p);if(o()>y)continue;let w=x?(5.7+9.89*o())*(.58+.51*p+.215*S):e===1?(.63+2.449*o())*(.52+.53*g+.291*S):e===2?.12+.54*o()**1.6:.021+.133*o()**1.5,b=Math.atan2(h(u,f+3)-h(u,f-3),h(u+3,f)-h(u-3,f)),v=1+Math.floor(3.1*o());for(let M=0;M<v;M++){let T=w*1.46*M,E=b+1.574+(o()-.5)*1.47,A=u+T*Math.cos(E),I=f+T*Math.sin(E),R=h(A,I),C=w*(M===0?1:.311+.62*o())*(x?.39+.61*$(3,45,R):1),D=C*(x?.367+.349*o():.4+.392*o()+p*.14),U=C*(x?.61+.34*o():.537+.486*o()),F=C*(x?.871+1.11*o():.823+.673*o());!x&&e>0&&i.slope(A,I)>.95+o()*.16||Xr(A,I,C*.29)||ta(A,I,C*.58)||a.push(A,R-D*(x?.41+.29*o():.26+.43*o()),I,o(),U,D,F,b+(o()-.5)*(x?.63:1.3))}}return e===1&&Rp(i,t*s,n*s,s,a),new Float32Array(a)}function a2(i,e){let t=[];for(let n=0;n<i.length;n+=256){let s=i.subarray(n,n+256),r=new on,{min:o,max:a}=r;for(let h=0;h<s.length;h+=8){let c=s[h],u=s[h+1],f=s[h+2],l=1.94*Math.max(s[h+4],s[h+6])+.14,d=3.21*s[h+5]+(e===0?3.8*l:.05);o.x=Math.min(o.x,c-l),a.x=Math.max(a.x,c+l),o.y=Math.min(o.y,u-d),a.y=Math.max(a.y,u+d),o.z=Math.min(o.z,f-l),a.z=Math.max(a.z,f+l)}t.push({box:r,points:s,shown:!1})}return t}function l2(i,e,t,n,s){let[r,,o,a,h]=au[n],c=new So(1,a),u=c.attributes.position;for(let w=0;w<u.count;w++){let b=u.getX(w),v=u.getY(w),M=u.getZ(w),T=n===0?5.9:4,A=1+(1/Math.pow(Math.abs(b)**T+Math.abs(v)**T+Math.abs(M)**T,1/T)-1)*(n===3?.44:n===0?.882:.698);u.setXYZ(w,b*A,v*A,M*A)}c.computeVertexNormals();let f=new jt;f.setAttribute("position",u),f.setAttribute("normal",c.attributes.normal);let l=new In(new Float32Array(h*8),8);l.setUsage(ns),f.setAttribute("site",new Xt(l,4,0)),f.setAttribute("axis",new Xt(l,4,4));let d={value:1},m=new Xe({defines:n===0?{OUTCROP:1}:{},uniforms:{...t,reach:d},vertexShader:s2,fragmentShader:n===0?s:r2}),_=Es(new qe(f,m));_.name="\u5CA9\u5C42"+n,_.frustumCulled=!1,_.visible=!1,i.add(_);let p=new Map,g=-1,x=Is(i,_,l),S=new k(2e6,2e6,2e6);function y(w,b){let v=w.position,M=Math.min(r*.46,o*.061);if(g===b&&v.distanceToSquared(S)<M**2)return;let{x:T,y:E,z:A}=S.copy(v);g=b;let I=d.value=o*[.53,.87,1.147][b],R=Math.ceil(I/r)+1,C=Math.floor(T/r),D=Math.floor(A/r),U=[];for(let N=D-R;N<=D+R;N++)for(let V=C-R;V<=C+R;V++){let W=(V+.5)*r,ee=(N+.5)*r;if((W-T)**2+(ee-A)**2>(I+r*.87)**2)continue;let ae=e.height(W,ee),Y=(W-T)**2+(ee-A)**2+(ae-E)**2;if(Y>(I+r*2.31)**2)continue;let se=V+":"+N,X=p.get(se);if(!X){let Q=o2(e,n,V,N);X={i:V,j:N,array:Q,rows:a2(Q,n)},p.set(se,X)}U.push({batch:X,d2:Y})}U.sort((N,V)=>N.d2-V.d2);let F=x.reset(),B=0;for(let{batch:N}of U){if(B+N.array.length>l.array.length)break;F.push(...N.rows),B+=N.array.length}for(let[N,V]of p)(Math.abs(V.i-C)>R+1||Math.abs(V.j-D)>R+1)&&p.delete(N)}return y}function Pp(i,e,t,n){let s=au.map((r,o)=>l2(i,e,t,o,n));i.userData.strata=(r,o)=>s.forEach(a=>a(r,o))}var Mc=`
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
`;var Ls=`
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
`,Yr=`
uniform vec4 uWake[7],escortWake[7];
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
  return a;
}
`;function lu(i,e,t,n,s,r){let o=i.height(e,n),a=Math.max(0,-o),h=i.flower(e,n),c=t-Math.max(0,o),f=$(6,68,s)*(.65+r*.35)*(1-$(2.31+1.48*r,7.16+6.12*r,c)),l=$(.028,.81,a),d=$(.32,1.39,o)*$(.024,.43,h);return{bed:o,above:c,force:f,wet:l,petal:d}}function cu(i,e,t=920156){let n=Array.from({length:7},()=>new Ze(0,-100,0,0)),s=new Ze(0,-100,0,-1),r=new k,o=new k,a=new k,h=dt(t),c=-1,u=-1,f=-10,l=-1,d=-1,m=[0,0],_=1/16;function p(x,S,y,w,b,v=!1){let{bed:M,force:T,wet:E,petal:A,above:I}=lu(i,x.x,x.y,x.z,S,y);if(T<.003||I<-.1)return;let R=E>.025;if(!R&&M<.36)return;let C=+R,D=R?E*(22.73+25.61*y):A*(12.65+12.62*y)+.867;m[C]+=b*T*D;let U=Math.floor(m[C]);m[C]-=U;let F=i.flowerHue(x.x,x.z),B=i.shade(x.x,x.z);for(let N=0;N<U;N++){let V=h()<.5?1:-1,W=V*(.115+h()**1.36*(v?5.48:R?1.67:2.44)),ee=a.x,ae=a.z;if(v){let O=h()*Math.PI*2;ee=Math.cos(O),ae=Math.sin(O)}let Y=v?.63+h()*3.12:h()-.5,se=x.x+ee*Y-ae*W,X=x.z+ae*Y+ee*W,Q=i.height(se,X);if(R?Q>-.04:Q<.19)continue;let ne=R?.047+h()*.14:Q+.18+h()*.394,he=A<.058||h()>.73+.263*A,ge=He(x.y-ne,0,5.4);e(R,se,ne,X,w,ee,ae,v?29:S,T,V,h(),v?-1:ge,he?-1:F,B)}}function g(x,S,y,w,b){let v=x-c,M=r.distanceTo(S),T=b?.transit??0,E=T!==d||v<0||v>.195||!isFinite(M)||M>4.3+v*367,A=Math.hypot(y.x,y.z),I=$(1.3,41,A)*(.67+.33*w);if(E){r.copy(S),d=T;for(let R of n)R.set(S.x,S.y,S.z,0);s.set(0,-100,0,-1),f=-10,l=b?.launches??0,u=x,m.fill(0)}else if(v>0){if(a.set(S.x-r.x,0,S.z-r.z).normalize(),a.lengthSq()<.01&&a.set(1,0,0),b&&b.launches!==l&&b.burst<.18){f=x-b.burst,l=b.launches;let C=b.launchPoint;s.set(C.x,C.y,C.z,x-f),p(C,107,1,f,14.6,!0)}let R=Math.ceil(M/.81);if(A>6)for(let C=0;C<R;C++){let D=(C+.5)/R;o.lerpVectors(r,S,D),p(o,A,w,c+D*v,M/R)}for(;x-u>=_;){u+=_;for(let D=n.length-1;D>=2;D--)n[D].copy(n[D-1]);let C=He((u-c)/v);o.lerpVectors(r,S,C),n[1].set(o.x,o.y,o.z,n[0].w+(I-n[0].w)*C)}}return s.w=x-f,n[0].set(S.x,S.y,S.z,I),c=x,r.copy(S),E}return{advance:g,path:n,surge:s}}var c2=`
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
`,h2=`
${yi}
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
`;function u2(){let i=[],e=[];for(let n=0;n<=6;n++){let s=n/6;for(let r=-2;r<=2;r++){let o=r*.5,a=o*(.019+.301*Math.sin(Math.PI*s*.838)**.73),h=-.5+s-.124*s**8*o**4-.067*s**12*(1-Math.abs(o))**4;i.push(h,.179*o*o*(.38+.62*s)+.059*Math.sin(s*5.92+o)-.092*Math.sin(s*3.14),a);let c=i.length/3-1;n&&r>-2&&e.push(c-6,c-1,c,c-6,c,c-5)}}let t=new pt;return t.setAttribute("position",new je(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function Lp(i,e,t,n){let s=t?new Mt(2,2):u2(),r=new jt;r.setIndex(s.index);for(let d of["position","normal"])r.setAttribute(d,s.attributes[d]);let o=t?4:3,a=new In(new Float32Array(n*16),16,o);a.setUsage(ns);for(let[d,m]of["root","travel","info","dye"].entries())r.setAttribute(m,new Xt(a,4,d*4));let h=new Xe({uniforms:e,defines:t?{SPRAY:1,FAN:o}:{FAN:o},vertexShader:c2,fragmentShader:h2,side:t?Ci:lt,transparent:t,depthWrite:!t,forceSinglePass:!0}),c=new qe(r,h);c.name=t?"\u5377\u6D6A \xB7 \u98DE\u6CAB":"\u5377\u82B1 \xB7 \u82B1\u74E3",c.frustumCulled=!1,c.visible=!1,t&&(c.renderOrder=9),i.add(c);let u=0,f=-1,l=!1;return{mesh:c,put(d,m){f=Math.max(f,d+m),l=!0;let _=u++%n;return a.array.subarray(16*_,16*_+16)},upload(d){if(d>f){u=0,c.visible=!1,r.instanceCount=0;return}c.visible=u>0,r.instanceCount=Math.min(u,n)*o,l&&(a.needsUpdate=!0),l=!1},reset(){f=-1,u=0,c.visible=!1,r.instanceCount=0},dispose(){i.remove(c),h.dispose(),r.dispose()}}}function Dp(i,e){let t=Lp(i,e,!1,11264),n=Lp(i,e,!0,16384),s=dt(412350),r=[16773343,16735628,16267369,16757276,11105535,16776189,16750521,8827213,11979347].map(a=>new ke(a));function o(a,h,c,u,f,l,d,m,_,p,g,x,S,y){let w=a?.413+.347*s():.924+.622*s(),b=(a?n:t).put(f,w),v=S<0?7+(s()>.5):s()<.416?Math.floor(7*s()):S<.28?4:S<.59?1:S<.75?5:3,M=r[v],T=(.71+.721*s())*(.46+.54*y);b.set([h,c,u,f,l,d,m,_,p,g,s(),x,M.r*T,M.g*T,M.b*T,w])}return{petals:t,drops:n,emit:o,reset(){n.reset(),t.reset()},update(a){t.upload(a),n.upload(a)},dispose(){t.dispose(),n.dispose()}}}var f2=`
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
`,d2=`
${yi}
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
`;function p2(){let i=[],e=[],t=[];for(let o of[-1,1])for(let a=0;a<=188;a++)for(let h=0;h<=19;h++){let c=i.length/3;i.push(0,0,o),e.push(a/188,h/19),a*h&&t.push(c-1,c-19-2,c-19-1,c,c-1,c-19-1)}let r=new pt;return r.setAttribute("position",new je(i,3)),r.setAttribute("uv",new je(e,2)),r.setIndex(t),r}function hu(i,e,t){let n=Array.from({length:33},()=>new Ze),s=new Xe({uniforms:{...t,sprayPath:{value:n}},vertexShader:f2,fragmentShader:d2,side:lt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),r=new qe(p2(),s);r.name="\u5377\u6D6A \xB7 \u6D6A\u950B",r.visible=!1,r.frustumCulled=!1,r.renderOrder=8,i.add(r);let o=Array.from({length:56},()=>new Ze),a=-1,h=0,c=f=>o[(h+f)%o.length];function u(f,l,d,m,_){let p=Math.hypot(d.x,d.z),g=wn.smoothstep,x=(1-g(l.y,1.36,8.2+m*3.3))*g(p,16,143)*(.59+.47*m),S=1-g(e.height(l.x,l.z),-.79,.061);if(_)for(let b of o)b.set(l.x,l.z,0,f);if(a!==f&&(h=(h+o.length-1)%o.length,a=f),c(0).set(l.x,l.z,S*x,f),p<12||x<.014||!S){r.visible=!1;return}let y=1,w=Math.min(.312,27/p);for(let b=0;b<n.length;b++){let v=w*b/(n.length-1),M=f-v;for(;y<o.length-1&&c(y).w>M;)y++;let T=c(y-1),E=c(y),A=wn.clamp((T.w-M)/Math.max(1e-5,T.w-E.w),0,1),I=n[b].lerpVectors(T,E,A);I.w=v,(M<E.w-.001||e.height(I.x,I.y)>.08)&&(I.z=0)}r.visible=!0}return{mesh:r,update:u,dispose(){i.remove(r),r.geometry.dispose(),s.dispose()}}}function Np(i,e,t){let n={...i.userData.weather,farmland:t.farmland,windTime:{value:0}},s=Dp(i,n),r=hu(i,e,n),o=hu(i,e,n),a=cu(e,s.emit),h=cu(e,s.emit,613572);t.surgeOrigin={value:a.surge},t.escortOrigin={value:h.surge};let c={uWake:{value:a.path},escortWake:{value:h.path},escortGust:{value:0},surgeOrigin:t.surgeOrigin,escortOrigin:t.escortOrigin},u=!1,f=0;return{update:(d,m,_,p,g)=>{n.windTime.value=d;let x=a.advance(d,m,_,p,g);x&&s.reset(),r.update(d,m,_,p,x);let S=g?.escort;if(S?.active){let y=h.advance(d,S.p,S.v,p,S);o.update(d,S.p,S.v,p,y),c.escortGust.value=1}else if(u||x||c.escortGust.value>0||h.surge.w<1.3){let y=Math.max(0,d-f);o.mesh.visible=!1,h.surge.w=x?9:h.surge.w+y;let w=0;for(let b of h.path)b.w=x?0:b.w*Math.exp(-10.3*y),w=Math.max(w,b.w);c.escortGust.value=w<.001?0:w}u=!!S?.active,f=d,s.update(d)},clouds:s,plants:c,effects:[s.petals.mesh,s.drops.mesh,r.mesh,o.mesh],path:a.path,surge:t.surgeOrigin,dispose(){s.dispose(),r.dispose(),o.dispose()}}}function Fp(){let t=new Uint8Array(4194304),n=dt(812553),{cos:s,sin:r,PI:o}=Math;for(let h=0;h<t.length;h+=4)t[h+1]=37+n()*52,t[h+2]=n()*116,t[h+3]=146;for(let h=0;h<1860;h++){let c=n()*1024,u=n()*1024,f=.71*r(2*o*(c+u*2)/1024)+.56*s(2*o*(u*5-c*3)/1024),l=n()**2,d=.44+.48*n();for(let m=0;m<21;m++){let _=2.39996*m+n(),p=(n()-.5)*1.53,g=11+n()*24,x=s(_),S=r(_),y=n()*13,w=c+x*y,b=u+S*y,v=.84+1.52*n(),M=.48+.52*n(),T=188*l+66*n(),E=.86+.24*n(),A=s(f),I=r(f);for(let R=0;R<=1;R+=.74/g){let C=R*R*.82,D=120*M*(1.91*R-.73*R*R)+26,U=w+g*(x*R*.76+(d*A-p*S)*C),F=b+g*(S*R*.76+(d*I+p*x)*C),B=v*(.67+.51*r(R*3.8))*(1-R**8),N=Math.ceil(B);for(let V=(F|0)-N;V<=(F|0)+N;V++)for(let W=(U|0)-N;W<=(U|0)+N;W++){let ee=W-U,ae=V-F;if(ee*ee+ae*ae>B*B)continue;let Y=4*((W&1023)+(V&1023)*1024);if(t[Y]>D)continue;let se=ee*S-ae*x>0?.9:1.07;t[Y]=D,t[Y+1]=Math.min(255,(69+115*R+24*M)*E*se),t[Y+2]=T,t[Y+3]=158+70*R}}}}for(let h=0;h<1024;h++)for(let c=0;c<1024;c++){let u=4*(c+h*1024),f=t[u],l=t[((c-3&1023)+(h-3&1023)*1024)*4];t[u+3]=Math.max(40,t[u+3]-Math.max(0,l-f)*1.23)}let a=new Dt(t,1024,1024,dn);return a.generateMipmaps=!0,a.wrapS=a.wrapT=Vt,a.minFilter=Gt,a.magFilter=ot,a.anisotropy=8,a.needsUpdate=!0,a}var Up=`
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
`;function zp(){let t=new Uint8Array(1048576),n=dt(82365),s=Math.PI*2,{sqrt:r,cos:o,sin:a}=Math;for(let u=0;u<512*512;u++)t[4*u+3]=74+109*n();function h(u,f,l,d,m,_,p){let g=a(d),x=o(d),S=m>0,y=S?.72+n()*.26:.18+n()*.234,w=S?.827:.7,b=Math.ceil(l+.5);for(let v=(f|0)-b;v<=(f|0)+b;v++)for(let M=(u|0)-b;M<=(u|0)+b;M++){let T=(M-u)/l,E=(v-f)/l,A=T*x+E*g,I=(E*x-T*g)/y,R=A*A+I*I;if(R>1)continue;let C=4*((M&511)+(v&511)*512);if(S){if(R>.462&&R>w+.17*o(m*Math.atan2(A,I)))continue;t[C]=255,t[C+1]=Math.min(255,_*(.887+.113*R+.049*A)),t[C+2]=R<.042?147:p}else t[C+3]=_*(1-.31*R+.092*A)}}for(let u=0;u<18823;u++)h(n()*512,n()*512,2.7+5*n(),s*n(),0,105+144*n(),0);for(let u=0;u<617;u++){let f=n()*512,l=n()*512,d=2.5+15*n(),m=4+Math.floor(21*n()),_=n()<.088;for(let p=0;p<m;p++){let g=d*r(n()),x=s*n();h(f+g*o(x),l+g*a(x),1.39+1.83*n(),x,6+(n()*5|0),186+68*n(),_||n()<.043?255:0)}}let c=new Dt(t,512,512,dn);return c.generateMipmaps=!0,c.wrapS=c.wrapT=Vt,c.magFilter=ot,c.minFilter=Gt,c.anisotropy=4,c.needsUpdate=!0,c}function m2(i=256){let e=new Float32Array(i*i*4),t=new Uint8Array(e.length),n=2*Math.PI,s=61,r=11735468,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s;h++){let c=1.25+.69*(o()+o()-1),u=3+Math.floor(27*o()**1.62),f=Math.round(Math.cos(c)*u),l=Math.round(Math.sin(c)*u),d=o()*n,m=(.6+o()*.62)/Math.hypot(f,l),_=Math.cos(n*f/i),p=Math.sin(n*f/i),g=f*m,x=l*m;for(let S=0;S<i;S++){let y=Math.cos(n*S*l/i+d),w=Math.sin(n*S*l/i+d);for(let b=4*S*i,v=b+i*4;b<v;b+=4){e[b]+=g*y,e[b+1]+=x*y,e[b+2]+=g*w,e[b+3]+=x*w;let M=y*_-w*p;w=y*p+w*_,y=M}}}for(let h=0;h<t.length;h++)t[h]=Math.max(0,Math.min(255,Math.round(e[h]*7.02+127.5)));let a=new Dt(t,i,i,dn);return a.wrapS=a.wrapT=Vt,a.generateMipmaps=!0,a.magFilter=ot,a.minFilter=Gt,a.anisotropy=4,a.needsUpdate=!0,a}var Zr=16;function kp(){let i=Array.from({length:Zr},()=>new Ze(0,0,0,-4)),e=1/12,t={value:0};return{line:{value:i},live:t,update(n,s,r,o=0,a=!1){let h=i[0],c=r?Math.hypot(r.x,r.z):0,u=(1-$(1.61,7.15+o*4.17,s.y))*$(.34,27,c)*(1+.73*o),f=n-h.w,l=s.x-h.x,d=s.z-h.y;if(a||f<0||f>.195||l*l+d*d>(3.52+f*372)**2)for(let p of i)p.set(s.x,s.z,0,n);else{let p=i[1].w;for(;n>=p+e;){p+=e;let g=Math.min(1,Math.max(0,(p-h.w)/Math.max(1e-6,f)));for(let x=Zr-1;x>1;x--)i[x].copy(i[x-1]);i[1].set(h.x+l*g,h.y+d*g,h.z+(u-h.z)*g,p)}}h.set(s.x,s.z,u,n);let _=0;for(let p of i)_=Math.max(_,p.z);t.value=_}}}function g2(){let i=[0];for(let o=1;o<=112;o++)i.push(o/8);for(let o=1;o<=58;o++)i.push(14+o/8+.0034*o*o);i.push(37,42,51,65,82,121,210,490,1050,2400,5600,11400,18e3);let e=[...i.slice(1).reverse().map(o=>-o),...i],t=e.length,n=new Float32Array(t*t*3),s=new Uint32Array((t-1)*(t-1)*6);for(let o=0,a=0;o<t;o++)for(let h=0;h<t;h++){let c=h+o*t;n[3*c]=e[h],n[3*c+2]=e[o],!(h===t-1||o===t-1)&&(s[a++]=c,s[a++]=c+t,s[a++]=c+1,s[a++]=c+1,s[a++]=c+t,s[a++]=c+t+1)}let r=new pt;return r.setIndex(new Zt(s,1)),r.setAttribute("position",new Zt(n,3)),r}function Op(i,e,t){let n=e.geometry,s,r=kp(),o=kp();t.wakeLine=r.line,t.waterEnergy=r.live,t.escortLine=o.line,t.escortEnergy=o.live,t.movingSurface={value:0};let a=new un,h=new k,c=new et,u=new bt(1,1,{depthTexture:new fn(1,1)});u.texture.name="Lake \xB7 planar reflection",Object.assign(t,{ripples:{value:m2()},surfaceImage:{value:u.texture},surfaceMatrix:{value:c},reflectionAmount:{value:0}}),i.userData.lake=(_,p,g,x,S)=>{let y=(r.live.value>.014||o.live.value>.014)&&S>0&&p.position.y<103,w=S>0&&!s;w&&(s=g2()),e.geometry=y||w?s:n,t.movingSurface.value=+y,p.getWorldDirection(h);let b=p.matrixWorld.elements,M=h.y-(Math.abs(b[1])*p.aspect+Math.abs(b[5]))*Math.tan(p.fov*Math.PI/360)/p.zoom>.003?0:1-$(S===0?280:534,S===0?810:1306,p.position.y);if(t.reflectionAmount.value=M,!M)return;u.texture.type!==g.texture.type&&(u.dispose(),u.texture.type=g.texture.type);let T=Math.min([.39,.576,.735][S],Math.sqrt([218e3,99e4,227e4][S]/(g.width*g.height)));u.setSize(Math.ceil(g.width*T),Math.ceil(g.height*T)),a.position.copy(p.position),a.position.y*=-1,h.y*=-1,a.up.set(0,1,0).applyQuaternion(p.quaternion),a.up.y*=-1,a.lookAt(h.add(a.position)),a.aspect=p.aspect,a.fov=p.fov,a.near=p.near,a.far=p.far,a.zoom=.893,a.updateProjectionMatrix(),a.updateMatrixWorld(),c.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),e.visible=!1,_.autoClear=!0,_.setRenderTarget(u),_.render(i,a),x.composite(_,a,u,!0),e.visible=!0};let f=!1,l=-1,d=-1,m=new k;return(_,p,g,x,S)=>{let y=S?.escort,w=l!==S?.transit;r.update(_,p,g,x,w),y?.active?(o.update(_,y.p,y.v,x,!f||d!==y.transit||w),m.copy(y.p),d=y.transit):o.live.value>0&&o.update(_,m,null,0,w),l=S?.transit,f=!!y?.active}}var Bp=`
${Ls}
uniform vec4 wakeLine[${Zr}],escortLine[${Zr}];
uniform float waterEnergy,escortEnergy;
vec4 imprint(vec2 p,vec4 path[${Zr}]){
  float nearest=1.e6;
  vec4 result=vec4(0.);
  for(int i=1;i<${Zr};i++){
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
`,Vp=Bp+`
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
}`,Gp=Bp+qr+`
${Tn}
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
`;var v2=["oak","fir","peach","pine","poplar"],ci=3,Zn=v2.length*ci,Ds=6,jr=3,fu=1.4,{sin:An,cos:mn,PI:$r,sqrt:aS,pow:Hp,max:x2,min:uu}=Math,en=(...i)=>new k(...i),y2=en(0,1,0),Yn=(i,e,t,n)=>i.clone().add(en(mn(e)*t,n,An(e)*t));function _2(i){let e=Math.floor(i/ci),t=i%ci,n=dt(8353+i*149),s=e===1,r=e===2,o=e===3,a=e===4,h=[],c=[],u=(n()-.5)*(s?.052:o?.37:a?.131:.21),f=n()*2*$r,l=(y,w,b,v,M)=>h.push({a:y,b:w,s:b,e:v,order:M}),d=(y,w,b,v,M,T)=>c.push({o:y,w,h:b,az:v,tilt:M,density:T,f:n()}),m=s?.012:o?.021:a?.014:.021;for(let y=0;y<7;y++){let w=y*.898+n()*.4,b=Yn(en(),w,m*(1.74+n()),.011);l(en(0,.072,0),b,m*.64,m*.31,1),l(b,Yn(b,w+.13,m*(2.32+n()),-.025),m*.31,.001,2)}if(s){let y=en(0,-.16,0),w=10+t,b=.152+.047*t;for(let v=0;v<=w;v++){let M=v/w,T=b+M*(.961-b)+.009*An(v*3.72),E=f+v*2.14,A=Yn(en(),f,T*T*u,T),I=m*(1-.94*M);l(y,A,I*(v?1.1:1.6),I,0),y=A;let R=5+v%3;for(let C=0;C<R;C++){let D=E+(C+.32*n())*$r*2/R,U=(.015+(.197+.034*t)*Hp(1-M,.747))*(.61+.514*n())*(.93+.199*mn(2.27*v+t)),F=(.172+.353*n())*U,B=Yn(A,D,U*.54,-F*.78),N=Yn(B,D+.13*n(),U*.594,-F*.09+.022);if(l(A,B,I*.41,.0018,1),l(B,N,.002,4e-4,2),d(B,.067+U*.838,.044+U*.173,D,-.33,.84),d(N,.042+U*.566,.028+U*.147,D,.267,1.11),v<w*.81)for(let V of[-1,1]){let W=D+V*(.63+.32*n()),ee=Yn(B,W,U*.326,-F*.44);d(ee,U*.67,.029+U*.29,W,-.57,1.01)}}}return d(en(y.x,.977,y.z),.125,.067,0,1.42,1.16),{wood:h,crown:c}}let _=a?16:o?10:12,p=a?.154:o?.247+t*.064:r?.148:.147+t*.064,g=en(0,-.16,0),x=Yn(en(),f,-u*.128,p*.57);l(g,x,1.64*m,m,0),g=x;let S=2*$r*n();for(let y=0;y<=_;y++){let w=y/_,b=p+((o||a?.938:.873)-p)*w,v=S+.89*w,M=An(2.5*w+1.3)*(o?.089:.024)+w*u,T=Yn(en(),v,M,b);T.x+=(n()-.5)*(o?.085:a?.012:.029),T.z+=(n()-.5)*(o?.071:.028);let E=m*(1-.91*w);l(g,T,E*(y===0?1.08:1.16),E,0),g=T;let A=a?3:o?1+(n()>.48):y%3===0?2:1;for(let I=0;I<A;I++){let R=2.39996*y+I*2.93+n()*.61,C=.99-b,D=o?.329:r?.362:a?.104:.332,U=Hp(An((.19+.805*w)*$r),.59);D*=b2(t)*(.646+.517*n())*(.198+.802*U),!a&&!o&&(D*=1.096+.192*mn(6.2*w+.6*t)),o&&(D*=.964+.18*An(3*R));let F=(.143+.311*n())*C+.028;a&&(F=uu(.247,C*.8)),o&&(F=-.033+n()*.113),r&&(F*=.75);let B=Yn(T,R,D*.334,F*.49),N=Yn(B,R+(n()-.5)*.73,D*.347,F*.23+(n()-.51)*.066),V=Yn(N,R+(n()-.5)*.49,D*.31,F*.27),W=uu(E*.79,m*.59);l(T,B,W,W*.74,1),l(B,N,W*.74,W*.418,1),l(N,V,W*.418,W*.153,2);let ee=a?3:o?6:5+y%3;for(let ae=0;ae<ee;ae++){let Y=ae%2?1:-1,se=R+Y*(.53+.926*n()),X=ae===0?V:ae<3?N:B,Q=D*(.127+.28*n()),ne=Yn(X,se,Q,o?-.006+.056*n():x2(.014,(.981-X.y)*(.071+.245*n())));a&&(ne.y=uu(ne.y,1.01)),l(X,ne,W*.38,W*.097,2);let he=(.081+n()*.094)*(o?1.07:a?.811:r?1.16:1.23)*(.77+U*.23),ge=o?.757:a?1.28:r?.93:1.01;d(ne,he,he*ge,se,a?.98:o?.102:r?-.068:.37,.98);for(let O=0;O<2;O++){let Z=O?1:-1,ue=se+Z*(.81+.56*n()),de=Yn(ne,ue,he*(.203+.31*n()),he*(o?.123:r?-.268:-.054+.338*n()));l(ne,de,W*.131,19e-5,3),d(de,he*.705,he*ge*.678,ue,o?.08:r?-.51:.22,1.07)}}(r||!a&&!o)&&d(Yn(B,R+.67,.078,.071),.197,.181,R,.428,.75)}}return{wood:h,crown:c}}function b2(i){return[.96,1.097,.871][i]}function M2(i){let t=new Float32Array(4913),n=(r,o,a)=>r+17*(o+a*17),s=(r,o,a)=>n(Math.round(8+r*10),Math.round(1+o*11),Math.round(8+a*10));for(let{o:r,w:o,h:a}of i)t[s(r.x,r.y,r.z)]+=o*a*2.7;for(let r=15;r>=0;r--)for(let o=1;o<16;o++)for(let a=1;a<16;a++){let h=n(a,r+1,o);t[h-17]+=.32*t[h]+.141*(t[h-289]+t[h+289]+t[h+1]+t[h-1])}return r=>.54+.46*Math.exp(-1.37*(t[s(r.x,r.y,r.z)+17]||0))}function Wp(i,e=!1){let{wood:t,crown:n}=_2(i),s=dt(88191+i*501),r=M2(n),o=Math.floor(i/ci),a=o===3,h=o===1,c=[],u=[],f=[],l=[],d=[];function m(g,x,S,y,w,b,v,M){c.push(g.x,g.y,g.z),u.push(x.x,x.y,x.z),f.push(w,b,v,M),l.push(S,y)}for(let{a:g,b:x,s:S,e:y,order:w}of t){if(e&&(w>1||S<.0019))continue;let b=x.clone().sub(g).normalize(),v=b.clone().cross(en(.43,.1,.83)).normalize(),M=v.clone().cross(b).normalize(),T=e?w?3:5:w===0?10:w===1?6:4,E=r(g);for(let A=0;A<=T;A++){let I=c.length/3,R=A/T,C=R*2*$r,D=v.clone().multiplyScalar(mn(C)).addScaledVector(M,An(C)),U=.98+.07*An(C*3)+.036*mn(C*5+g.y*2);m(g.clone().addScaledVector(D,U*S),D,R,g.y,-1,E,0,0),m(x.clone().addScaledVector(D,U*y),D,R,x.y,-1,E,0,0),A<T&&d.push(I,I+1,I+2,I+2,I+1,I+3)}}let _=0;for(let{o:g,w:x,h:S,az:y,tilt:w,density:b,f:v}of n){let M=_++%3;if(e&&M===2)continue;let T=r(g),A=(h?2:a?4:o===2?6:0)+(v<.5?0:1),I=en(g.x*1.49,(g.y-(a?.62:.71))*1.13+.095,g.z*1.49).normalize(),R=e?2:M===0?4:3,C=.84+.31*v,D=s()*6.283;for(let U=0;U<R;U++){let F=y+(U===0?0:U===1?1.5:U===2?3.32:4.78)+(s()-.5)*.46,B=U===1?(h?.862:a?.54:1.35)+.23*s():U===2?-.44:w+(s()-.5)*.25,N=(e?1.23:1.03)*(.934+.201*s()),V=en(mn(F)*mn(B),An(B),An(F)*mn(B)),W=en(-An(F),0,mn(F)).applyAxisAngle(V,.78*(s()-.5)),ee=V.clone().cross(W).normalize();ee.y<0&&ee.negate();let ae=c.length/3;for(let[Y,se]of[[0,0],[1,0],[1,1],[0,1]]){let X=(se-.49)*N,Q=(Y-.5)*N,ne=g.clone().addScaledVector(V,X*(h?x:S)).addScaledVector(W,Q*(h?S*1.32:x)),he=I.clone().multiplyScalar(.59).addScaledVector(ee,.54).addScaledVector(W,.79*Q).addScaledVector(V,.89*X).addScaledVector(y2,.12).normalize();m(ne,he,Y,se,A,T*C*b,v,D)}d.push(ae,ae+1,ae+2,ae+2,ae+3,ae)}}if(!e){let g=dt(867193+i*589),x=o===2;for(let S=0;S<n.length;S++){let{o:y,w,h:b,az:v,tilt:M,f:T}=n[S];if(S%3===2||y.y<.12)continue;let E=r(y),A=v+g()*.92-.46,I=en(mn(A)*mn(M),An(M),An(A)*mn(M)),R=en(-An(A),0,mn(A)),C=c.length/3;for(let B=0;B<4;B++){let N=y.clone().addScaledVector(I,(B>>1)*w*.53).addScaledVector(R,(B%2-.5)*.00119);m(N,en(0,1,0),B%2,B>>1,-1,E,0,0)}d.push(C,C+1,C+2,C+1,C+2,C+3);let D=h||a,U=D?7:5,F=g()*2*$r;for(let B=0;B<U;B++){let N=A+(B/(U-1)-.5)*(D?1.27:3.2)+.39*g(),V=M*.45+(g()-.49)*(D?.61:1.32),W=(D?.026:.0156)*(.54+.78*g()),ee=W*(D?.062:x?.335:.233)*(.76+.52*g()),ae=en(mn(N)*mn(V),An(V),An(N)*mn(V)),Y=en(-An(N),0,mn(N)).applyAxisAngle(ae,(g()-.5)*1.7),se=ae.clone().cross(Y).normalize();se.y<0&&se.negate();let X=E*(.726+g()*.55),Q=c.length/3,ne=y.clone().addScaledVector(I,(.23+.3*g())*w),he=(ge,O,Z,ue)=>{let de=ne.clone().addScaledVector(ae,ge*W).addScaledVector(Y,ee*O).addScaledVector(se,Z*W),Le=se.clone().addScaledVector(Y,O*.62).addScaledVector(ae,(ge-.53)*.82).normalize();m(de,Le,O*.49+.5,ge,-2,X*ue,T,F)};he(0,0,0,.58),he(.43,-1,.047,.95),he(.54,0,.089,1.13),he(.49,1,.046,.87),he(1,0,-.041,1.07),d.push(Q,Q+1,Q+2,Q,Q+2,Q+3,Q+1,Q+4,Q+2,Q+2,Q+4,Q+3)}}}let p=new pt;for(let[g,x,S]of[["position",c,3],["normal",u,3],["uv",l,2],["detail",f,4]])p.setAttribute(g,new je(x,S));return p.setIndex(d),p}var du=new WeakMap;function aa(i){if(du.has(i))return du.get(i);let e=i.heights,t=new Uint8Array(2304*2304),n=new Dt(t,2304,2304,pn);n.wrapS=n.wrapT=ji,n.minFilter=n.magFilter=ot,n.needsUpdate=!0;let s=new Set,r=!1;function o(c,u,f){let l=c+":"+u;if(!s.has(l)){s.add(l);for(let d=0;d<f.length;d+=8){let m=f[d+6]>=Zn,_=f[d+6]/ci|0,p=f[d+3]*.25,g=f[d]*.25+2304*.5,x=f[d+2]*.25+2304*.5,S=f[d+1],y=1/p,w=_===1,b=_===4,v=m?.5:w?.263:b?.235:_===3?.339:.434,M=m?.164:w?.495:b?.649:_===3?.72:.76,T=m?.485:w?.592:b?.544:_===3?.491:.612,E=.092*y+.031,A=1/(v+E),I=1/(T+E),R=(m?116:161+91*f[d+5])*Math.min(1,p*.72),C=Math.ceil(p*.49),D=Math.ceil(p*(m?.74:1.28)),U=Math.max(0,Math.floor(g)-C),F=Math.min(2303,Math.ceil(g)+D),B=Math.max(0,Math.floor(x)-C),N=Math.min(2303,Math.ceil(x)+D);for(let V=B;V<=N;V++){let W=(V-x)*y,ee=2304*V;for(let ae=U;ae<=F;ae++){let Y=(ae-g)*y,se=.707107*(Y-W)*A;if(Math.abs(se)>1.17)continue;let X=(e[ee+ae]-S)*.25*y,Q=(.707107*(Y+W)+1.11423*X-M)*I,ne=1-(w?.31:b?.11:.044)*Math.min(.94,Math.max(-1,Q)),he=1-Q*Q-se*se/(ne*ne),ge=1-(Y*Y+W*W)*6.4,O=Math.max(he,ge*.537);if(O<=0)continue;let Z=R*O*(2-O);t[ee+ae]<Z&&(t[ee+ae]=Z)}}}f.length&&(r=!0)}}function a(){r&&(n.needsUpdate=!0,r=!1)}let h={texture:n,paint:o,upload:a,rider:new k(0,-100,0)};return du.set(i,h),h}var wc=`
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
${li}
${Hn}
vec3 air(vec3 c,vec3 rd,float d){
  vec4 fog=airPath(rd,d,wp.y);
  return mix(c,fog.rgb,fog.a);
}
float shadow(){
  vec3 q=wp-rider;
  vec2 u=(q.xz-q.y*uSun.xz/uSun.y)*vec2(1.5,1.);
  return 1.-.55*exp(-dot(u,u)/(1.+abs(q.y)*.24)-abs(q.y)*.23);
}
`,w2=wc+`
${Mc}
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
`,qp=wc+Tn+ip+Up+qr+`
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
  vec3 col=c*c*light*shadow()*mix(vec3(1.),vec3(.22,.31,.47),farTrees);
  col*=mix(mix(vec3(.234,.29,.45),vec3(.464,.526,.68),face*.87),vec3(1.),local);
  col*=mix(vec3(.427,.515,.663),vec3(1.),grassLight(wp));
  col+=surfaceLight*vec3(.014,.016,.006)*diff*(1.-face)*sh;
  float spec=pow(max(.0,dot(normalize(sun-normalize(ray)),n)),43.);
  col+=keyLight*vec3(.143,.166,.179)*washed*spec*sh*local*beach;
  col+=c*c*warmStone(wp,n,tm);
  gl_FragColor=vec4(air(col,normalize(ray),dist),1.);
}
`,S2=wc+Gp;function T2(){let i=[],e=[],n=[];for(let r of[.25,128,64,32,16,8,4,2,1,.5]){let o=i.length/3;for(let a=-128;a<=128;a++)for(let h=-128;h<=128;h++){let c=i.length/3;if(i.push(h*r,r,a*r),a===128||h===128||r!==.25&&h>=-128/2&&h<128/2&&a>=-128/2&&a<128/2)continue;let u=c+256+1;e.push(c,u,c+1,c+1,u,u+1)}r<=8&&r>.25&&n.unshift(e.length)}let s=new pt;return s.userData.indices=n,s.setAttribute("position",new je(i,3)),s.setIndex(e),s}function Xp(i,e){let t=(f,l=!1)=>{let d=new qt(e.assets[f+".webp"]);return d.flipY=!1,d.wrapS=d.wrapT=l?ji:Vt,d.anisotropy=8,d.needsUpdate=!0,d},n=new Dt(e.heights,2304,2304,pn,On);n.magFilter=n.minFilter=ot,n.wrapS=n.wrapT=ji,n.needsUpdate=!0,i.userData.relief=n;let s={baseScale:1,uTreeRange:1,petalMap:zp(),turfLayer:Fp(),relief:n,treeCover:aa(e).texture,weather:t("sun",!0),biome:t("biomes",!0),basin:t("basin",!0),cliff:t("rock_face_04diff"),stone:t("rock_face_04nor_gl"),farmland:t("aerial_grass_rockdiff"),pebble:t("aerial_grass_rocknor_gl"),meadow:t("leafy_grassdiff"),grass:t("leafy_grassnor_gl"),rider:aa(e).rider,tm:0,power:0},r=Object.fromEntries(Object.entries(s).map(([f,l])=>[f,{value:l}]));Object.assign(r,Br(i).uniforms,np(i),i.userData.weather);let o=i.userData.wind=Np(i,e,r),a=new qe(T2(),new Xe({uniforms:r,vertexShader:w2,fragmentShader:qp}));a.frustumCulled=!1;let h=Ap(i,r);i.userData.clipmap=(f,l)=>{h(f);let d=Math.abs(f.position.y),m=Math.max(l===0?2:0,d>143?4:d>72?3:d>36?2:d>16?1:0);r.uTreeRange.value=[2440,3920,4820][l],r.baseScale.value=1<<m,a.geometry.setDrawRange(0,a.geometry.userData.indices[m])};let c=new qe(new Mt(35e3,35e3,20,20).rotateX(-Math.PI/2),new Xe({uniforms:r,vertexShader:wc+Vp,fragmentShader:S2}));c.frustumCulled=!1,i.add(a,c);let u=Op(i,c,r);return Cp(i,r),Pp(i,e,r,qp),(f,l,d,m,_)=>{o.update(f,l,m,d,_),u(f,l,m,d,_),r.tm.value=f,r.rider.value.copy(l),r.power.value=d}}var A2=`
${li}
${Hn}
attribute vec4 root,variant;
uniform float uTime,uFar,uNear,uSolid,uCaster;
uniform vec4 uShadowRegion;
varying vec2 st;
varying vec4 tree,part,atmos;
varying vec3 pos,N;
varying vec4 habitat;
#ifdef CARD
  uniform sampler2D relief;
  ${Mc}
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
  float bush=step(${Zn}.,variant.z);
  float id=mod(variant.z,${Zn}.);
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
    pos=center+(side*position.x*mix(1.,1.32,bush)+upper*position.y*mix(1.,.638+.63*abs(dir.y),bush))*h*${fu.toFixed(3)};
    float heading=mod((atan(dir.x,dir.z)+phase)*(${Ds}./6.2831853),${Ds}.);
    float pitch=asin(clamp(dir.y,0.,1.))*(${jr-1}./1.57079633);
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
`,E2=`
${Tn}
${yi}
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
    float theta=pitch*(1.57079633/${jr-1}.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/${Ds}.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/${fu.toFixed(3)})*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,${Ds}.)+pitch*${Ds}.;
    vec2 at=vec2(atlas.z,${Ds*jr-1}.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(${Zn}.,${Ds*jr}.),-.77);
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
    float slope=min(${jr-1}.,atlas.y);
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
`,ln=384,pu=i=>((i+12)%48+48)%48,Yp=i=>11.5-Math.abs(pu(i)-23.5);function C2(i,e,t,n){let s=Yp(e),r=Yp(t),o=dt(Math.imul(s,2654435769)^Math.imul(r,1884655161)),a=dt(Math.imul(s,50467)^Math.imul(r,870561)),h=[],c=1e9,u=-1e9;for(let d=0;d<3136;d++){let m=(s+(d%56+o())/56)*ln,_=(r+((d/56|0)+o())/56)*ln,p=i.height(m,_);if(p<.37||p>955)continue;let g=i.forest(m,_),x=i.flower(m,_),S=x>.38&&Math.sin(m*.022+_*.008)*.53+Math.sin(_*.031)*.47>.39,y=.5+.29*Math.cos(.028*m+1.4*Math.sin(.039*_))+.21*Math.sin(.061*_+.017*m),w=1-$(3,17,p),b=$(.04,.97,y),v=.5+.29*Math.sin(.23*m+.09*_)+.21*Math.cos(.186*_-.157*m),M=g*(.65+.36*b+.13*v),T=w*(.15+.33*y)*$(.29,.77,v)*$(.54,2.18,p);if(o()>Math.max(M,S?.073:0,T))continue;let E=i.slope(m,_);if(E>1.26+.29*o()||o()<$(.48,1.42,E)*.68)continue;let A=$(.16,.68,E),I=$(69,344,p),R=$(272,665,p),C=.5+.28*Math.sin(.018*m+.004*_)+.22*Math.sin(.019*_+.013*m),D=0;S||x>.28&&o()<.49?D=2:o()<w*(.31+.56*C)?D=4:o()<.045+I*(.19+.52*C)+.31*R?D=1:o()<.054+A*(.49+.43*b)+.32*I?D=3:o()<.115*C&&(D=4);let U=D*ci+Math.floor(o()*ci),F=o()<.178?.42+.27*o():.755+.586*o(),B=[13.9,17.8,9.6,12.3,14.6][D]*F*(.823+.334*v)*(.85+.253*g)*(1-.395*A)*(1-.32*w)*(1-.263*R),N=i.height(m+3,_)-i.height(m-3,_),V=i.height(m,_+3)-i.height(m,_-3),W=He((.86+.087*(N+V))/Math.sqrt(1+E*E),.235,1),ee=i.shade(m,_)*(.48+.52*W),ae=He(.343*o()+.272*b+.194*C+.186*v+.017+(D===2?.32*(o()-.37):0));if(Xr(m,_,1.18))continue;let Y=o();ta(m,_,.25*B)||h.push(m,p-.116-E*.48,_,B,Y,ee,U,ae),c=Math.min(c,p-B*.21),u=Math.max(u,p+B*1.23);let se=Math.floor((.96+1.33*A+.76*b+.34*w)*a()*1.42);for(let X=0;X<se;X++){let Q=a()*Math.PI*2,ne=B*(.17+a()*.29),he=m+Math.sin(Q)*ne,ge=_+Math.cos(Q)*ne,O=i.height(he,ge);if(O<.15||i.slope(he,ge)>1.29)continue;let Z=Math.min(6.6,B*(.144+.287*a()));ta(he,ge,.9)||h.push(he,O-.21*Z-.12,ge,Z,a(),ee*(.56+.37*a()),Zn+Math.floor(a()*3),.18+.42*a())}}let f=dt(Math.imul(s,265298999)^Math.imul(r,112587234)^12733);for(let d=0;d<729;d++){let m=(s+(d%27+f())/27)*ln,_=(r+((d/27|0)+f())/27)*ln,p=i.height(m,_);if(p<49||p>849)continue;let g=i.forest(m,_),x=i.slope(m,_),S=$(.29,.86,x)*(1-$(1.17,1.83,x)),y=.53+.28*Math.sin(m*.032+_*.067)+.19*Math.sin(m*.153-_*.049),w=$(49,131,p)*(1-$(544,849,p))*(1-.84*g);if(f()>y*w*S*.817||Xr(m,_,2))continue;let b=i.height(m-4,_)-i.height(m+4,_),v=i.height(m,_-4)-i.height(m,_+4),M=Math.atan2(v,b),T=f()<.7?1:2;for(let E=0;E<T;E++){let A=3.1+6.4*f(),I=m-Math.sin(M)*A*E,R=_+Math.cos(M)*A*E,C=i.height(I,R),D=(6.4+5.7*f())*(1-.23*E)*(.81+y*.23),U=f()<.13+$(301,650,C)*.27?1:3;if(E>0&&(i.slope(I,R)>1.46||Xr(I,R,1)))continue;let F=U*ci+Math.floor(f()*ci),B=i.shade(I,R)*(.83+.156*f());h.push(I,C-.214-.38*x,R,D,f(),B,F,.14+.43*f()),c=Math.min(c,C-D*.22),u=Math.max(u,C+D*1.23)}}let l=new Float32Array(h);if(n.paint(s,r,l),s!==e||r!==t){let d=pu(e)<24?1:-1,m=pu(t)<24?1:-1;for(let _=0;_<l.length;_+=8)l[_]=(e+.5)*ln+d*(l[_]-(s+.5)*ln),l[_+2]=(t+.5)*ln+m*(l[_+2]-(r+.5)*ln)}return{data:l,lo:c,hi:u}}function Zp(i,e,t,n,s){let r=new jt;for(let[u,f]of Object.entries(t.attributes))r.setAttribute(u,f);r.setIndex(t.index);let o=new In(s||new Float32Array(n*8),8);s||o.setUsage(Ts),r.setAttribute("root",new Xt(o,4,0)),r.setAttribute("variant",new Xt(o,4,4)),r.instanceCount=s?n:0;let a=Es(new qe(r,e)),h=[],c=s?null:Is(i,a,o);return a.frustumCulled=!1,a.name=s?"\u6797\u51A0":"\u4E54\u6728",i.add(a),{mesh:a,n:0,push(u,f){if(this.n>=n)return;let l=this.n++,d=h[l]??={points:new Float32Array(8),box:new on,shown:!1},m=u[f],_=u[f+1],p=u[f+2],g=u[f+3],x=g*.862+.47;d.box.min.set(m-x,_-g*.17,p-x),d.box.max.set(m+x,_+g*1.27,p+x);for(let S=0;S<8;S++)d.points[S]=u[f+S];d.shown=!1},publish(){let u=c.reset();for(let f=0;f<this.n;f++)u.push(h[f])},dispose(){c?.dispose(),i.remove(a),r.dispose()}}}function $p(i,e,t){let n=M=>{let T=new qt(e.assets[M+".webp"]);return T.premultiplyAlpha=!0,T.needsUpdate=!0,T.anisotropy=M==="sprigs"?8:4,T},s=n("canopy"),r=n("sprigs"),o={relief:{value:i.userData.relief},...Br(i).uniforms,...i.userData.weather,uTime:{value:0},uFar:{value:0},uNear:{value:0},uSolid:{value:0},rider:{value:t.rider}};function a(M,T){return new Xe({defines:{[M]:1},uniforms:{...o,uAtlas:{value:T}},side:lt,vertexShader:A2,fragmentShader:E2})}let h=[a("DETAIL",r),a("COARSE",r),a("CARD",s)],c=[new Map,new Map],u=[new Map,new Map];function f(M,T){let E=u[T];return M%=Zn,E.has(M)||E.set(M,Wp(M,T===1)),E.get(M)}let l=new Map,d=[],m=new k(1e8,1e8,1e8),_=new Be(1e8,1e8),p=-1,g=0,x=new k,S=new Be,y=new Mt(1,1);function w(M,T){let E=o.uFar.value;d.length=0,_.set(M,T),S.set(x.x,x.z);let A=Math.ceil(E/ln)+1,I=Math.floor(M/ln),R=Math.floor(T/ln);for(let C=I-A;C<=I+A;C++)for(let D=R-A;D<=R+A;D++){let U=(C+.5)*ln,F=(D+.5)*ln,B=Math.hypot(U-M,F-T),N=C+":"+D;if(B<E+ln*.98&&!l.has(N)){let V=((U-M)*x.x+(F-T)*x.z)/Math.max(1,B),W=B+Math.max(0,B-658)*(1-$(-.42,.78,V))*1.86;d.push({i:C,j:D,d:B,priority:W,key:N,cx:U,cz:F})}}d.sort((C,D)=>D.priority-C.priority);for(let[C,D]of l)Math.hypot(D.cx-M,D.cz-T)>E+ln*1.42&&(D.draw?.dispose(),l.delete(C))}function b(){let M=performance.now(),T=!1;for(;d.length;){let{i:E,j:A,d:I,key:R,cx:C,cz:D}=d.at(-1);if(I>652&&performance.now()-M>(p===0?1.5:2.34))break;I<=652&&(T=!0),d.pop();let{data:U,lo:F,hi:B}=C2(e,E,A,t),N={data:U,cx:C,cz:D};if(U.length){N.draw=Zp(i,h[2],y,U.length/8,U);let V=N.draw.mesh;V.geometry.boundingSphere=new Kn(new k(C,(F+B)/2,D),Math.hypot(ln*.708+27,(B-F)*.5)),V.frustumCulled=!0}l.set(R,N)}(T||!d.length||++g>=5)&&(t.upload(),g=0)}function v(M){let{x:T,y:E,z:A}=M.position;for(let R of c)for(let C of R.values())C.n=0;let I=o.uNear.value*2.04+8;for(let{data:R,cx:C,cz:D}of l.values())if(!(Math.abs(C-T)>ln*.5+I||Math.abs(D-A)>ln*.5+I))for(let U=0;U<R.length;U+=8){let F=(R[U]-T)**2+(R[U+1]-E)**2+(R[U+2]-A)**2;if(F>I*I)continue;let B=R[U+3],N=R[U+6],V=N>=Zn,W=V?0:o.uSolid.value*He(.68+B*.024,.86,1.22),ee=V?o.uSolid.value*.95:o.uNear.value*He(.42+B*.084,.87,2.04);for(let ae=0;ae<2;ae++){if(ae===0?V||F>(W+8)**2:F>(ee+8)**2||!V&&F<(W*.73-8)**2)continue;let Y=c[ae].get(N);Y||(Y=Zp(i,h[ae],f(N,ae),ae===0?412:1900),c[ae].set(N,Y)),Y.push(R,U)}}for(let R of c)for(let C of R.values())C.publish();m.copy(M.position)}return{async prepare(M,T,E,A){this.update(M,T,E);let I=d.length,R=I+Zn*2,C=0;do{let D=performance.now();do if(C<Zn*2)f(C%Zn,Math.floor(C/Zn)),C++;else if(d.length)b();else break;while(performance.now()-D<13);A((I-d.length+C)/R),await new Promise(U=>requestAnimationFrame(U))}while(C<Zn*2||d.length);v(T)},update(M,T,E){let{x:A,z:I}=T.position;o.uTime.value=M,o.uFar.value=[2440,3920,4820][E],o.uNear.value=[77,149,191][E],o.uSolid.value=[23,47,63][E];let R=p!==E;p=E,T.getWorldDirection(x),(d.length&&Math.abs(S.x-x.x)+Math.abs(S.y-x.z)>.71||Math.hypot(A-_.x,I-_.y)>104||R)&&w(A,I),b(),(R||m.distanceToSquared(T.position)>36)&&v(T)},dispose(){for(let M of l.values())M.draw?.dispose();for(let M of c)for(let T of M.values())T.dispose();y.dispose(),s.dispose(),r.dispose();for(let M of h)M.dispose();for(let M of u){for(let T of M.values())T.dispose();M.clear()}l.clear(),d.length=0}}}var mu=[34,59,73];function R2(){let i=[],e=[],t=[],n=dt(25798053);for(let r=0;r<7;r++){let o=r*2.39996,a=.68*Math.sqrt((r+.11)/7),h=a*Math.cos(o),c=a*Math.sin(o),u=.17+.17*n();for(let f=0;f<6;f++){let v=function(M,T,E,A){i.push(y+d*M*_+m*p*T,E,w+m*M*_-d*p*T),e.push(A*x,.19+.62*r/7)},l=f*2.39996+n()+o,d=Math.cos(l),m=Math.sin(l),_=.146+.234*n(),p=.014+.023*n(),g=u*(.58+.77*n()),x=.71+.49*n(),S=.012+.087*n(),y=h+d*S,w=c+m*S,b=i.length/3;v(0,-.65,-.056,.261),v(0,.65,-.056,.245),v(.37,-1,g*.77,.747),v(.37,1,g*.765,.914),v(1,0,g*(.78+.39*n()),1.16),t.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4)}}let s=new jt;return s.setAttribute("position",new je(i,3)),s.setAttribute("tint",new je(e,2)),s.setIndex(t),s}var I2=`
${Hn}
${Tn}
${Ls}
attribute vec4 root,field;
attribute vec2 tint;
${Yr}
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
  if(dist<43.&&(uWake[0].w>.01||escortGust>.0||surgeOrigin.w<1.28)){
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
`,P2="varying vec3 pigment; void main(){gl_FragColor=vec4(pigment,1.);}",_i=10;function L2(i,e,t){let n=dt(Math.imul(e,1746932769)^Math.imul(t,3257412099)),s=[],r=1/0,o=-1/0;for(let h=0;h<121;h++){let c=_i*(e+(h%11+n())/11),u=_i*(t+(Math.floor(h/11)+n())/11),f=i.height(c,u);if(f<.32||f>717)continue;let l=i.forest(c,u),d=i.slope(c,u);if(d>.75||n()<l*.67)continue;let m=He(.53+.203*Math.sin(c*.764+u*.15)+.137*Math.cos(u*1.181-c*.71)+.091*Math.cos(c*.227+u*.31)),_=(.62+.34*m+.372*n())*(1-$(.43,.88,d))*(.54+.46*$(.25,1.38,f));s.push(c,f,u,_,n(),i.shade(c,u)*(1-.37*l),m,n()),r=Math.min(r,f),o=Math.max(o,f)}let a=new on(new k(e*_i-2,r-1,t*_i-2),new k((e+1)*_i+2,o+1.62,(t+1)*_i+2));return{i:e,j:t,box:a,points:new Float32Array(s),shown:!1}}function jp(i,e,t){let n={value:mu[1]},s=new Xe({uniforms:{...t,pastureEnd:n},side:lt,vertexShader:I2,fragmentShader:P2}),r=R2(),o=21,a=new In(new Float32Array(o**2*121*8),8);a.setUsage(ns),r.setAttribute("root",new Xt(a,4,0)),r.setAttribute("field",new Xt(a,4,4)),r.instanceCount=0;let h=new qe(r,s);h.frustumCulled=!1,h.visible=!1,h.name="\u8349\u5761",i.add(h);let c=Is(i,h,a),u=new k(1e8,1e8,1e8),f=new Map;function l(d,m){if(n.value===mu[m]&&u.distanceToSquared(d.position)<22)return;let _=n.value=mu[m],{x:p,y:g,z:x}=u.copy(d.position),S=Math.floor(p/_i),y=Math.floor(x/_i),w=_+16.8,b=Math.ceil(w/_i),v=c.reset();if(g<838)for(let M=S-b;M<=S+b;M++)for(let T=y-b;T<=y+b;T++){let E=(M+.5)*_i,A=(T+.5)*_i;if((p-E)**2+(x-A)**2+(e.height(E,A)-g)**2>w*w)continue;let R=M+","+T,C=f.get(R);C||(C=L2(e,M,T),f.set(R,C)),C.shown=!1,C.points.length&&v.push(C)}for(let[M,T]of f)(g>=838||Math.abs(S-T.i)>b+1||Math.abs(y-T.j)>b+1)&&f.delete(M)}return{update:l,dispose(){f.clear(),c.dispose(),i.remove(h),r.dispose(),s.dispose()}}}var gu=[10,18,22],Jr=Math.PI*2,{sin:Yt,cos:cn}=Math;function D2(i){let e=[],t=[],n=[],s=dt(5337+i*776),r=(u,f,l,d,m)=>(e.push(u,f,l),t.push(d,m),e.length/3-1);function o(u,f){for(let l=0;l<=u;l++){let d=f(l/u);l>0&&n.push(d-3,d-2,d-1,d-1,d-2,d)}}function a(u,f,l,d,m,_,p,g,x,S=3){return o(S,y=>{let w=Yt(m),b=cn(m),v=p*(y*.42+.58*y*y),M=_*(.52+.49*Yt(y*3.71))*(1-.98*y**4),T=f+y*d+g*Yt(y*Math.PI),E=x*(.38+.74*y);return r(u+b*v+w*M,T,l+w*v-b*M,0,E*1.16),r(u+b*v-w*M,T,l+w*v+b*M,0,E)})}function h(u,f,l,d,m=1){for(let _=0;_<2;_++)o(3,p=>{let g=_?d:0,x=_?0:d,S=m*(.59+p*.34),y=-.049+(f+.049)*p;return r(u*p*p-g,y,l*p*p-x,0,S),r(u*p*p+g,y,l*p*p+x,0,S)})}if(i===0||i===4){let u=i===4;for(let f=0;f<(u?21:19);f++){let l=s()*Jr,d=.08+s()*.14,m=s(),_=u?.47+.78*m:.158+.253*m;a(d*cn(l),-.031,d*Yt(l),_,l+.71*s(),u?.015:.011+.009*s(),.113+_*(.27+s()*.57),.04+.076*s(),.91+s()*.31,u?5:3)}if(u)for(let f=0;f<4;f++){let l=2.39*f,d=.32*cn(l),m=.32*Yt(l),_=.72+s()*.64;h(d,_,m,.006);let p=.17+.15*s();for(let g=0;g<6;g++){let x=Jr*g/6,S=Jr*(g+1)/6;o(4,y=>{let w=.021*(.14+Yt(y*Math.PI)**.49),b=d+y*.041,v=_+p*y,M=m+y*.023;return r(b+cn(x)*w,v,M+Yt(x)*w,3,.81+.24*cn(x)),r(b+cn(S)*w,v,M+Yt(S)*w,3,.81+.24*cn(S))})}}}else{let u=i===3,f=u?.815:.537,l=.075+(s()-.5)*.2,d=.101-s()*.237;h(l,f,d,.0038,.89);for(let m=0;m<6;m++){let _=.15+m*.097,p=m*2.39;a(_*_*l,f*_,_*_*d,.044+.091*s(),p,.012+.015*s(),.069+s()*.104,.044,.87+.19*s())}if(u)for(let m=0;m<46;m++){let _=m/45,p=m*2.4+.39*s(),g=.58+.41*(1-_),x=(.019+.013*s())*g,S=f-.294+_*.298,y=l*(S/f)**2,w=d*(S/f)**2,b=r(y,S,w,1,.48);for(let v=0;v<6;v++){let M=Jr*v/5,T=x*(1.12+.48*cn(M)),E=r(y+cn(p)*T+Yt(p)*x*cn(M)*.88,S+.7*x+x*Yt(M)*.88,w+Yt(p)*T-cn(p)*x*cn(M)*.88,1,.76+.4*_+.12*Yt(M));v&&n.push(b,E-1,E)}}else{let m=i===1,_=m?.059:.046,p=m?8:12,g=(S,y,w,b,v)=>r(l+S,f+y+.31*S+.29*w,d+w,b,v),x=g(0,.014,0,2,1.16);for(let S=0;S<p;S++){let y=Jr*S/p,w=_*(.83+.28*s()),b=(m?.22:.11)+.4*s(),v=.88+.22*s(),M=(N,V,W)=>{let ee=w*N,ae=w*V*(m?.53:.346);return g(cn(y)*ee-Yt(y)*ae,w*b*N**1.76+.008*V*V,Yt(y)*ee+cn(y)*ae,1,v*W)},T=M(0,0,.43),E=M(.52,-.71,.9),A=M(.62,0,.97),I=M(.54,.66,.92),R=M(.924,-.48,1.09),C=M(1.01,0,1.12),D=M(.91,.47,1.09);n.push(T,E,A,A,I,T,A,E,R,A,R,C,A,C,D,A,D,I);let U=g(.014*cn(y),.006,.014*Yt(y),2,.81),F=y+Jr/p,B=g(.014*cn(F),.006,.014*Yt(F),2,.83);n.push(x,U,B)}}}let c=new jt;return c.setAttribute("position",new je(e,3)),c.setAttribute("petal",new je(t,2)),c.setIndex(n),c.computeVertexNormals(),c}var N2=`
${Tn}
${Hn}
${Ls}
attribute vec4 root,variant;
attribute vec2 petal;
uniform float uTime;
${Yr}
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
`,F2=`varying vec3 pigment;
void main(){gl_FragColor=vec4(pigment,1.);}`,ui=6;function U2(i,e,t){let n=dt(Math.imul(e,2269958457)^Math.imul(t,2851823201)),s=Array.from({length:5},()=>[]);for(let r=0;r<416;r++){let o=ui*(e+n()),a=ui*(t+n()),h=i.height(o,a);if(h<-.38||h>714)continue;let c=.46+.21*Yt(o*.67+a*.41)+.12*Yt(a*.94+o*.13),u=.51+.253*Yt(o*1.21+a*.51)+.224*cn(a*1.67-o*.36),f=i.slope(o,a);if(f>.85||n()<i.forest(o,a)*.58)continue;let l=i.forest(o,a),d=i.shade(o,a)*(1-.38*l);if(h<c+.26){let x=.58+.23*cn(o*.813+a*.338)+.12*Yt(a*.53);h>.142&&n()<$(.12,.71,h)*.37&&s[0].push(o,h,a,.46+.43*n(),n(),d,0),x>.62&&n()<.028+.14*u&&s[4].push(o,h-.06,a,.55+.46*n()+.236*u,n(),d,0);continue}let m=i.flower(o,a),_=(.57+.54*n()+.31*u)*(1-.47*$(.2,.89,f));if(n()<.85&&s[0].push(o,h,a,_,n(),d,0),n()>.79*m+.027)continue;let p=n()<.13?n():i.flowerHue(o,a),g=p<.28&&n()<.67?3:n()<.53?1:2;s[g].push(o,h,a,_,n(),d,p)}return s.map(r=>new Float32Array(r))}function Jp(i,e,t){let n=t.observer={value:new k},s=new Xe({uniforms:t,side:lt,vertexShader:N2,fragmentShader:F2}),r=[0,1,2,3,4].map(u=>{let f=D2(u),l=[24600,7200,7200,7200,4200][u],d=new In(new Float32Array(8*l),8);d.setUsage(ns),f.setAttribute("root",new Xt(d,4,0)),f.setAttribute("variant",new Xt(d,4,4)),f.instanceCount=0;let m=new qe(f,s);return m.layers.enable(5),m.name=["\u8349\u53F6","\u79CB\u82F1","\u96CF\u83CA","\u7FE0\u96C0","\u9999\u84B2"][u],m.frustumCulled=!1,m.visible=!1,i.add(m),{m,geo:f,staging:new Float32Array(8*l),capacity:l,id:u,visibility:Is(i,m,d)}}),o=new Map,a=new k(1e8,1e8,1e8),h=-1;function c(u,f){if(n.value.copy(u.position),a.distanceToSquared(u.position)<7.5&&h===f)return;a.copy(u.position),h=f;let l=gu[f],{x:d,y:m,z:_}=a,p=Math.floor(d/ui),g=Math.floor(_/ui),x=[];if(m<775){let S=l+ui+3,y=Math.ceil(S/ui);for(let w=p-y;w<=p+y;w++)for(let b=g-y;b<=g+y;b++){let v=(w+.5)*ui,M=(b+.5)*ui,T=(v-d)**2+(e.height(v,M)-m)**2+(M-_)**2;if(T>S**2)continue;let E=w*1e5+b,A=o.get(E);A||(A={i:w,j:b,patch:U2(e,w,b)},o.set(E,A)),x.push([T,A])}}x.sort((S,y)=>S[0]-y[0]),i.userData.inGrass=!1;for(let{staging:S,visibility:y,id:w,capacity:b}of r){let v=y.reset(),M=l*(w===4?1.07:w===3?.58:w===0?1:.709),T=0;for(let[E,A]of x){if(E>(M+7.3)**2)break;let I=A.patch[w],R=T,C=1/0,D=-1/0;for(let U=0;U<I.length&&T<b;U+=7){if((d-I[U])**2+(m-I[U+1])**2+(_-I[U+2])**2>(M+3.2)**2)continue;let F=8*T++;for(let B=0;B<7;B++)S[F+B]=I[U+B];S[F+7]=M,C=Math.min(C,I[U+1]),D=Math.max(D,I[U+1])}if(T>R){let U=A.i*ui,F=A.j*ui,B=w===4?2.73:1.83,N=new on(new k(U-B,C-.54,F-B),new k(U+ui+B,D+B,F+ui+B));v.push({box:N,points:S.subarray(R*8,T*8),shown:!1})}}T&&(i.userData.inGrass=!0)}for(let[S,{i:y,j:w}]of o)(Math.abs(p-y)>5||Math.abs(g-w)>5||!x.length)&&o.delete(S)}return{update:c,dispose(){o.clear();for(let{m:u,geo:f,visibility:l}of r)l.dispose(),i.remove(u),f.dispose();s.dispose()}}}var z2=`
${li}
${Hn}
${Ls}
${Tn}
uniform float uTime, uField, uBlades;
uniform sampler2D treeCover,relief;
${Yr}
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
`,k2=`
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
`;function O2(i,e,t){let n=new Mt,s=new jt;s.setIndex(n.getIndex());for(let a in n.attributes)s.setAttribute(a,n.attributes[a]);let r=new In(new Float32Array(t*8),8);r.setUsage(Ts),s.setAttribute("root",new Xt(r,4,0)),s.setAttribute("variant",new Xt(r,4,4)),s.instanceCount=0;let o=new qe(s,e);return o.name="\u8349\u7538",o.frustumCulled=!1,i.add(o),{mesh:o,buffer:r,publish(a){s.instanceCount=a,o.visible=a>0,a&&(r.clearUpdateRanges(),r.addUpdateRange(0,a*8),r.needsUpdate=!0)},dispose(){i.remove(o),s.dispose()}}}var Sc=[[12,30,33,0],[12,25,42,1],[24,14,103,3],[24,18,202,4],[48,19,350,5]];function B2(i,e,t,n){let[s,r,,o]=Sc[e],a=dt(Math.imul(t,3272800465)^Math.imul(n,2602814467)^Math.imul(o,998201)),h=[],c=o===0||o===3,u=[.76,.75,0,1.14,1.31,3.68][o],f=o===1?.029:o===4?.009:0;for(let l=0;l<r*r;l++){let d=(t+(l%r+a())/r)*s,m=(n+((l/r|0)+a())/r)*s,_=i.height(d,m);if(_<.27+a()*.53||_>725)continue;let p=i.flower(d,m,_);if(!c&&a()>p*.97+f)continue;let g=i.forest(d,m,_);if(a()<g*.69||i.slope(d,m)>(o>=3?.52:.72))continue;let x=.85+.1*Math.sin(d*.41+m*.648)+.06*Math.cos(m*.143-d*.6),S=u*(.66+a()*.86)*x*(_<2.1?.31+.69*Math.min(1,_/1.72):1),y=i.shade(d,m)*(1-.48*g),w=c?p:a()<(o>=4?.091:.146)?a():i.flowerHue(d,m)+.146*(o>=4?1:.62)*(a()-.5)+.057*Math.cos(.18*d+.394*m+Math.sin(m*.119)*1.76);h.push(d,_,m,S,a(),y,o,w)}return new Float32Array(h)}function Kp(i,e){let t=aa(e),n=i.userData.wind,s=new qt(e.assets["flora.webp"]);s.anisotropy=4,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r={...Br(i).uniforms,...i.userData.weather,uTime:{value:0},uAtlas:{value:s},uField:{value:1},uBlades:{value:0},treeCover:{value:t.texture},relief:{value:i.userData.relief},...n.plants},o=$p(i,e,t),a=Jp(i,e,r),h=jp(i,e,r),c=new Xe({uniforms:r,defines:{HERBS:1},vertexShader:z2,fragmentShader:k2,side:lt}),u=O2(i,c,25e4),f=Sc.map(()=>new Map),l=1e8,d=1e8,m=1e8,_=-1;function p(S,y,w){let b=0,v=u.buffer.array;for(let M=0;M<Sc.length;M++){let[T,,E]=Sc[M],A=E*r.uField.value,I=Math.ceil(A/T)+1,R=f[M],C=Math.floor(S/T),D=Math.floor(w/T),U=A+T*.8+10;for(let F=C-I;F<=C+I;F++)for(let B=D-I;B<=D+I;B++){let N=(F+.5)*T,V=(B+.5)*T;if((N-S)**2+(V-w)**2+(e.height(N,V)-y)**2>U**2)continue;let W=F*1e5+B,ee=R.get(W);if(ee||(ee={i:F,j:B,data:B2(e,M,F,B)},R.set(W,ee)),b+ee.data.length>v.length)break;v.set(ee.data,b),b+=ee.data.length}for(let[F,B]of R)(Math.abs(C-B.i)>I+1||Math.abs(D-B.j)>I+1)&&R.delete(F)}u.publish(b/8)}function g(S,y,w,b=2){r.uTime.value=S,o.update(S,w,b),a.update(w,b),r.uBlades.value=gu[b],r.uField.value=[.69,.94,1.11][b],h.update(w,b);let{x:v,y:M,z:T}=w.position;((v-l)**2+(T-d)**2+(M-m)**2>64||b!==_)&&(p(v,M,T),l=v,m=M,d=T,_=b)}function x(){o.dispose(),a.dispose(),h.dispose(),u.dispose(),n.dispose(),c.dispose(),s.dispose(),f.forEach(S=>S.clear())}return{update:g,dispose:x,prepare:o.prepare.bind(o)}}var nr=[0,187,324,513,598,719,831,862,1082,1163,1412,1572,1625,1800].map(i=>i/30),Qp=[24.62,30.68];var tr=()=>new k;function em(i){let e=0;for(;e<nr.length-2&&nr[e+1]<=i+1e-6;)e++;return e}function tm(i,e,t,n){let s=i.film,r=em(s),o=$(nr[r],nr[r+1],s),a=2.7+.36*Math.cos(s),h=.16+.34*Math.sin(s*1.13),c=-1.8-1.1*Math.cos(s*.74);switch(r){case 0:a=1.55+o*3.8,h=.12-.8*o,c=-.9-2.1*o;break;case 1:a=4.23+.55*o,h=-.513-.36*o,c=-1.87-1.74*o;break;case 2:a=2.78+2*o,h=-.8,c=-3-1.4*o;break;case 3:a=2.32,h=-.135,c=-3.49;break;case 4:a=1.8,h=-1.49,c=-5.44;break;case 5:a=2+1.7*o,h=.13-.63*o,c=-1-.2*o;break;case 6:a=3.48,h=-.26,c=-1.28;break;case 7:a=2.3+7*o,h=-1-3.8*o,c=-2-7.3*o;break;case 8:a=3.11,h=-2.8,c=-10;break;case 9:a=1.03,h=-.35-.53*o,c=-1.99-.66*o;break;case 10:a=3.4+o*1.2,h=-.56-o,c=-3.6-o*6.3;break;case 11:a=2.17-.08*o,h=-.19-o*.09,c=-1.22;break;case 12:a=1.75+o*.17,h=-.61-.42*o,c=-2.49-1.84*o;break}e.copy(i.p).addScaledVector(t,a).addScaledVector(n,c*Math.cos(i.glide)),e.y+=h+c*Math.sin(i.glide)}function nm(i,e,t,n,s,r,o){let a=tr(),h=tr(),c=tr(),u=tr(),f=tr(),l=tr(),d=tr().set(0,0,-1),m=new bn;function _(p,g){return p.portraitCenter?p.portraitCenter(g):p.root.localToWorld(g.set(0,1.1,-.72))}return function(g){let x=g.film,S=g.p,y=em(x),w=x-nr[y],b=He(w/(nr[y+1]-nr[y])),v=b*b*(3-2*b);h.copy(o).multiplyScalar(Math.cos(g.glide)),h.y=Math.sin(g.glide),a.crossVectors(r,h),_(i,c),_(e,u);let M=0,T=0,E=0,A=42,I=0,R=0,C=(N,V,W,ee,ae=0,Y=0)=>{n.copy(N).addScaledVector(r,V).addScaledVector(a,W).addScaledVector(h,ee),s.copy(N),M=ae,T=Y},D=(N,V,W,ee=0,ae=0)=>{f.copy(S),f.y+=1,C(f,N,V,W,ee,ae)};switch(y){case 0:{let N=$(.04,1.956,w),V=$(1.3,6.62,w);D(1.41+2.8*V,1.16+5.3*(1-N)+7.1*V,-2.57-33*V,-.24+.39*V,-2.8*(1-N)+.26*N-.32*V),A=51+5*N-12*V,E=.029-.111*V;break}case 1:C(u,1.01+.08*v,-.049-.04*v,.027-.396*$(2.545,4.63,w),-.28-.076*v,-.09+.034*v),E=-.034+.062*v,A=25.8,I=.51;break;case 2:D(.74-5.9*v,2.319+7.92*v,-5.964-54*v,-.24+.13*v,.43-.42*v),A=47-6*v,E=-.381+.221*v;break;case 3:{let N=$(.22,1.2,w),V=$(1.47,2.77,w);f.lerpVectors(c,u,N),C(f,-.195+.125*N,.09-.11*N-.24*V,1.12+1.98*N-2.36*V,.46-.59*N-.26*V,-.04+.18*N+1.24*V),A=28+6*N,E=.134-.26*v,I=.78-.3*N;break}case 4:{n.set(232-b*1,1.27+.14*v,542-228*b),s.copy(S),M=-.565+1.736*b,T=.416+.076*v,A=23.1;break}case 5:{let N=$(.05,1.55,w);D(.52+v*2.26,1.41+.44*N+1.7*v,-2.21-2.11*N-5.88*v,-.32+.113*v,-.88*(1-N)+.21*N+.59*Math.sin(N*3.14)),A=54+3.4*Math.sin(v*Math.PI),E=-.12+.22*v,R=.72;break}case 6:C(u,-.975,-.058,.27+.07*v,.213,-.21+.1*v),A=26,E=-.038,I=.72;break;case 7:{let N=$(1.25,7.79,w),V=$(.6,3.9,w);D(3.4-15*N,6.45-5.33*V+19*N,-9-101*N,-.23+.21*V,-.024+.23*V-.2*N),A=52-12*N,E=.29-.38*v,R=.86;break}case 8:D(113+31*v,49+18*v,-39+24*v,-.89+1.78*b,-.74+1.21*b),A=31,E=.096;break;case 9:{let N=$(0,2.17,w),V=$(.17,2.71,w),W=$(.3,4.67,w),ee=-.42+2.22*V+.17*Math.sin(v*6.28),ae=.91+2.55*N+2.52*W;C(c,Math.sin(ee)*ae,.017+.21*N-.31*v,Math.cos(ee)*ae,-.06+.49*N-.21*v,.064+.25*N+.076*v),A=27.5+11.6*N,E=.17-.27*N+.095*v,I=.77-.57*N-.2*W;break}case 10:D(6.51-3.29*v,-1.43+.62*v,-2.04+2.28*v,.35-.2*v,.24-.18*v),A=36-4.4*v,E=.166-.11*v;break;case 11:C(c,-.336+.033*v,-.026-.017*v,.692-.041*v,.307+.07*v,.053-.121*v),A=27.3,E=-.134+.079*v,I=.8;break;case 12:D(-.61+15.4*v,-2.08+7.31*$(.47,5.59,w),4.7+8.7*v-9.51*$(1.64,6.1,w),.2-.194*v,.106+.11*v),A=45+4*v,E=.015-.152*v;break}let U=t.aspect,F=Math.tan(A*Math.PI/360),B=Math.min(1.14,F*Math.max(1,2.238/U));return l.set(M*Math.min(2.238*F,B*U),T*F,-1).normalize(),m.setFromUnitVectors(l,d),g.focusDistance=n.distanceTo(s),g.aperture=I,g.impact=R,g.shot=y,[Math.atan(B)*360/Math.PI,E,m]}}var vu=Object.freeze({capacity:100,drain:6,recovery:11,quiet:.43,resume:22,launch:2.4});function im(i,e,t){let n=vu;if(t<=0)return!!i.takeoff;e||(i.resting=!1),i.resting&&i.spirit>=n.resume&&(i.resting=!1);let s=e&&i.spirit>1e-6&&!i.resting;if(s)!i.pressing&&i.takeoff===0&&(i.burst=0,i.impulse=He(i.spirit/n.launch),i.spirit=Math.max(0,i.spirit-n.launch),i.launches++,i.launchPoint.copy(i.p)),i.rest=0,i.spirit=Math.max(0,i.spirit-t*n.drain),i.spirit<1e-6&&(i.spirit=0,i.resting=!0);else{let r=Math.min(t,Math.max(0,i.rest+t-n.quiet));i.rest+=t,i.spirit=Math.min(n.capacity,i.spirit+r*n.recovery),e&&i.spirit<1e-6&&(i.resting=!0)}return i.pressing=e,i.takeoff=+s,s}function xu(i){return 1-$(.064,.434,i)}function sm(i,e,t,n){return 36+24*i+(116+21*i)*e+(114+33*i)*xu(t)*n}var ni=[["\u5F52\u4E91\u5DDD",125,2600,170,-.343,-.092,"\u4E24\u6C34\u5206\u6D41\uFF0C\u6CB3\u8C37\u5411\u5317\u5EF6\u4F38"],["\u7167\u82B1\u539F",-350,1020,-1.85,2.581,-.126,"\u63A0\u8FC7\u7E41\u82B1\uFF0C\u6CBF\u5761\u98DE\u5411\u6EAA\u6E7E"],["\u660E\u955C\u6E56",138,390,2.4,-.38,-.038,"\u8D34\u6C34\u800C\u884C\uFF0C\u671B\u89C1\u96EA\u5C71\u5012\u5F71"],["\u70DF\u841D\u6DA7",113,-1457,138,.258,-.236,"\u4E09\u6298\u98DE\u7011\uFF0C\u677E\u5F71\u5165\u9752\u6F6D"],["\u4E07\u4EDE\u96EA",-3050,-3e3,1530,-.09,-.15,"\u6CBF\u7740\u96EA\u810A\u98DE\u5411\u5317\u65B9"],["\u5929\u5916\u5929",1500,-2550,1825,-.575,-.107,"\u4E91\u6D77\u4E4B\u4E0A\uFF0C\u7FA4\u5CF0\u5982\u5C9B"],["\u6843\u6EAA\u6E21",...Wr(0,73),2.3,Hr,-.151,"\u6CBF\u6EAA\u5411\u524D\uFF0C\u7A7F\u8FC7\u77F3\u62F1\u4E0E\u6843\u82B1"],["\u9752\u5C9A\u6CFD",2260,1900,74,.25,-.12,"\u7FA4\u5C71\u73AF\u6E56\uFF0C\u4E00\u6C34\u78A7\u4E8E\u5929"]],gn=(...i)=>new k(...i),ir=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),rm=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function yu(i,e,t,n){let s=t*n,r=Math.exp(-s),o=i[0]-e,a=i[1]-e,h=i[2]-e;return i[0]=e+o*r,i[1]=e+(a+s*o)*r,i[2]=e+(h+s*a+.5*s*s*o)*r,$(.018,.98,i[2])}var V2=[[95,133,2650],[-124,168,2260],[-188,221,1920],[-18,212,1540],[61,116,1030],[182,21,610],[161,21.5,235],[-102,116,-60],[-214,148,-376],[-166,185,-642],[-67,249,-926],[-72,315,-1210],[91,352,-1552],[327,467,-1830],[470,617,-2080],[700,849,-2360]],om=new Ki(V2.map(i=>gn(...i)),!1,"catmullrom",.46),_u=i=>om.getPoint(He(i/60));function am(i,e,t,n){let s=gn(),r=gn(),o=gn(),a=gn(),h=gn(),c=gn(),u=gn(),f=nm(e,t,n,u,o,a,h),l={p:s,v:r,heading:0,pitch:0,look:0,roll:0,boost:0,flight:0,dive:0,hover:0,light:!1,auto:!1,paired:!1,distanceZoom:1.32,rear:0,speed:0,clock:0,hour:Or,timeFlow:!0,timeRate:1,film:null,burst:10,pulse:0,zoom:1.32,takeoff:0,fp:!1,photo:null,shake:!0,gold:!1,spirit:vu.capacity,resting:!1,rest:0,pressing:!1,launches:0,impulse:0,launchPoint:gn(),skim:0,mark:-1,found:new Set,spin:0,glide:0,orbitX:0,orbitY:0,watch:!1,recenter:!1},d=gn(),m=[0,0,0],_=[0,0,0],p=[0,0,0],g=gn(),x=gn(),S=1,y=0,w=l.escort={p:t.root.position,v:gn(),launchPoint:gn(),active:!1,transit:0,launches:0,burst:10};l.cloud=i.cloudMotion?.state;let b=gn(),v=!1,M=0,T=0,E=0,A=(X,Q,ne=s.y)=>{let he=i.height?i.height(X,Q):i.ground(X,Q),ge=Math.max(0,he),O=(i.slope&&he>-.47?$(.14,.91,i.slope(X,Q)):0)*(.66+11.04*$(-.47,27,he));return xp(X,Q,ne,ge+1.05+Math.max(O,i.forest(X,Q)*13.2))};function I(){m.fill(0),p.fill(0),l.rear=0,l.dive=0,l.hover=l.flight,v=!1,M=0,T=E=0}let R=()=>2.7+15.3*$(510,910,s.y)*$(50,275,s.y-i.ground(s.x,s.z));function C(X,Q=null){let[,ne,he,ge,O,Z]=Q||ni[X];l.heading=l.look=O,l.pitch=Z,l.auto=!1,l.film=l.photo=null,l.speed=l.boost=l.roll=l.spin=l.glide=l.takeoff=l.dive=l.pulse=0,l.flight=l.hover=+l.light,_.fill(l.flight),I(),w.active=!1,l.burst=10,l.fp=!1,l.skim=0,l.transit=(l.transit||0)+1,l.impulse=0,l.resting=!1,l.pressing=!1,l.orbitX=l.orbitY=0,l.watch=l.recenter=!1,S=1,y=0,g.setScalar(0),s.set(ne,ge<0?i.ground(ne,he)-ge:ge,he),s.y=Math.max(s.y,A(ne,he)),s.y=xc(s),l.distanceZoom=l.zoom=Math.min(l.zoom,R()),r.set(0,0,0)}function D(){C(0),l.light=!0,l.flight=l.dive=1,l.hover=0,l.film=0,l.burst=10,_.fill(1),m.fill(1)}function U(X){if(X==="rise"){let Q=xi(l.hour);Q.y<0&&Q.negate();let ne=Math.atan2(Q.x,-Q.z)-.086;C(-2,["\u4E91\u4E0B\u8D77\u70B9",2e3,-2425,618,ne,Math.asin(Q.y)-.179])}else C(-2,["\u63A0\u4E91\u8D77\u70B9",2450,-3250,1208,-.7854,-.158])}function F(){l.film=null,l.auto=!1,l.takeoff=0,l.look=l.heading,l.pitch=-.155,r.copy(h).multiplyScalar(26)}function B(X,Q){T=0,l.orbitX=rm(0,l.orbitX+X),l.orbitY=He(l.orbitY+Q,-1.41-l.pitch,1.26-l.pitch)}function N(X,Q){l.photo?(l.photo.yaw+=X,l.photo.pitch=He(l.photo.pitch+Q,-1.48,1.48)):((X||Q)&&!l.watch&&!l.recenter&&l.speed<1.2&&(l.orbitX||l.orbitY)&&(x.copy(g),S=0,y=0,l.look+=l.orbitX,l.pitch=He(l.pitch+l.orbitY,-1.43,1.26),l.orbitX=l.orbitY=0),(X||Q)&&(l.recenter=!0),l.look+=X,l.pitch=He(l.pitch+Q,-1.43,1.26))}function V(X){let Q=l.film=Math.min(60,l.film+X),ne=om.getTangent(Q/60);s.copy(_u(Q)),s.y=Math.max(s.y,A(s.x,s.z)),r.copy(ne).multiplyScalar(_u(Q+.05).distanceTo(_u(Q-.05))*10),l.heading=l.look=Math.atan2(ne.x,-ne.z),l.glide=Math.asin(ne.y),l.roll=.53*Math.sin(Q*.74)*Math.cos(Q*.24),l.speed=r.length(),l.boost=.045+.91*$(24.18,24.91,Q)*(1-$(26.7,27.7,Q))+.95*$(30.1,31,Q)*(1-$(34,36.06,Q));for(let he of Qp)Q>=he&&Q-X<he+1e-7&&(l.burst=Q-he);l.pulse=Math.max(0,1-l.burst/.425)**1.85}function W(X,Q,ne,he){let ge=Ue=>+Q.has(Ue),O=ge("ArrowRight")-ge("ArrowLeft");N(O*X*1.68,(ge("ArrowUp")-ge("ArrowDown"))*X*1.14);let Z=ge("Space")-Math.max(ge("KeyC"),ge("ControlLeft")),ue=!!(ge("ShiftLeft")||ge("ShiftRight")||ge("Boost")),de=im(l,ue,X),Le=He(ge("KeyD")-ge("KeyA")+ne.x,-1,1),Re=He(ge("KeyW")-ge("KeyS")+ne.y,-1,1);if(!Re&&(l.auto||ue&&!Z&&!Le)&&(Re=1),v=Re>.01||Math.abs(Le)>.035,!l.watch&&(l.speed>1.2||Re||Le||Z||l.recenter||l.fp)){l.recenter=!0,T+=X;let z=Math.min(1-Math.exp(-X*8.7),X*he/Math.max(1e-4,Math.hypot(l.orbitX,l.orbitY)))*$(0,.037,T);l.orbitX*=1-z,l.orbitY*=1-z,Math.abs(l.orbitX)+Math.abs(l.orbitY)<7e-4&&(l.orbitX=l.orbitY=0,l.recenter=!1)}else T=0;let Ie=de?xu(l.burst)*l.impulse:0;l.boost=ir(Math.max(l.boost,Ie*.93),+de,de?13:6.3,X),l.pulse=Math.max(0,1-l.burst/.411)**1.82;let ve=rm(l.heading,l.look),St=ve*(1-Math.exp(-X*10));if(S===0&&!l.fp&&!Re&&!Le&&!Z&&l.speed<1.2){y+=X;let Ue=5.78*X;l.heading+=Ue*Math.tanh(St/Math.max(Ue,1e-8))*$(0,.146,y)}else l.heading+=St;let ct=He(-ve*2.36-Le*.56,-1,1)*$(1.2,13,l.speed);l.roll=ir(l.roll,ct,7.9,X);let st=l.heading,mt=s.y-i.ground(s.x,s.z),zt=Math.abs(l.pitch+.158);Z||Re<=.01||zt>.187||mt>26?l.skim=0:!l.skim&&zt<.149&&mt<3.85&&(l.skim=He(mt,1.59,3.81));let q=(l.skim?1:1-$(3.68,6.25,mt))*(1-$(.126,.187,zt)),En=He(l.pitch+.158,-1.31,1.26)*(1-q),Rt=Z||Math.sin(En)*Re,Tt=Re*Math.cos(En);o.set(Math.sin(st)*Tt+Math.cos(st)*Le,Rt,-Math.cos(st)*Tt+Math.sin(st)*Le),o.lengthSq()>1&&o.normalize();let Me=sm(l.flight,l.boost,l.burst,de?l.impulse:0);o.multiplyScalar(Me*(.53+.47*Math.max(l.boost,$(1,18,mt),Math.abs(Z)))),r.lerp(o,1-Math.exp(-X*(de?13.8+51*Ie:6.3))),d.copy(s),s.addScaledVector(r,X);let Pt=A(s.x,s.z),Ve=Me>209?19:11;for(let Ue=1;Ue<=Ve;Ue++){let z=Ue*.336/Ve;Pt=Math.max(Pt,A(s.x+r.x*z,s.z+r.z*z)-z*(6+z*Me*.59))}if(s.y<Pt&&(s.y=Pt,r.y=Math.max(r.y,0)),l.skim&&r.y<.31&&X>0){let Ue=i.ground(s.x,s.z)+l.skim,z=(7+.38*Math.hypot(r.x,r.z))*X;s.y=Math.max(Pt,s.y+q*He(ir(s.y,Ue,15.2,X)-s.y,-z,z))}yp(s,r,d),s.y=Math.min(3690,s.y),s.y===3690&&(r.y=Math.min(0,r.y)),l.speed=r.length(),l.glide=ir(l.glide,He(Math.atan2(r.y,Math.hypot(r.x,r.z)+7),-.8,.8),6,X)}function ee(){let X=l.photo;if(X){if(X.close){l.photo=X.wide;return}l.photo={wide:X,close:!0,yaw:e.faceAngle()+Math.PI+.33,pitch:-.055,dist:1.56,fov:25.5,hide:!1}}}function ae(X,Q,ne,he=0,ge=0){o.copy(s),o.y+=1;let O=gn(Math.sin(X)*Math.cos(Q),Math.sin(Q),-Math.cos(X)*Math.cos(Q));l.photo||(g.copy(a).multiplyScalar(he),g.y=ge,S<1&&g.lerp(x,1-$(0,1,S)),o.add(g)),u.copy(o).addScaledVector(O,-ne)}function Y(X,Q){let ne=l.heading;h.set(Math.sin(ne),0,-Math.cos(ne)),a.set(Math.cos(ne),0,Math.sin(ne));let he=He(l.speed/96)**.65;M=l.film!==null?he:ir(M,he,he>M?13:4.3,Q),e.root.position.copy(s);let ge=l.hover;e.root.position.y+=.048*Math.sin(X*2.7)*(1-ge)+ge*(.105+.087*Math.sin(X*1.93));let O=$(.14,1,ge);e.root.rotation.set(l.glide*(.45+.55*l.dive)*(1-.77*ge),-ne+(1-M)*.245*(1-l.flight)+O*(.5+.037*Math.sin(X*1.1)),l.roll*.52-.047*O,"YXZ"),e.root.visible=!l.fp&&!l.photo?.hide,e.update(X,Q,l.flight,M,l.roll,l.dive);let Z=l.paired||l.film!==null;if(t.root.visible=Z&&!l.photo?.hide,Z){let ve=t.root.position;if(b.copy(ve),l.film!==null)tm(l,ve,a,h);else{let St=4+.82*Math.sin(X*.78)+.74*M,ct=(4.1+.54*Math.sin(X*.46)+1.48*M)*(.74+.26*$(.49,1.2,n.aspect));if(ve.copy(s).addScaledVector(a,ct).addScaledVector(h,St),ve.y+=.45+.64*Math.sin(X*1.17)+St*Math.sin(l.glide),w.active&&Q<=0)ve.y=b.y;else if(w.active&&l.speed>2){for(let st=1;st<=9;st++){let mt=st*.029;ve.y=Math.max(ve.y,A(ve.x+r.x*mt,ve.z+r.z*mt,ve.y)-mt*(5+mt*l.speed*.76))}ve.y=Math.max(ve.y,b.y-(4+.18*l.speed)*Q)}}ve.y=Math.max(A(ve.x,ve.z,ve.y),ve.y),ve.y=xc(ve),w.active?Q>0&&(w.v.subVectors(ve,b).multiplyScalar(1/Q).clampLength(0,360),w.launches!==l.launches&&(w.launches=l.launches,w.launchPoint.copy(b))):(w.transit++,w.launches=l.launches,w.launchPoint.copy(ve),w.v.copy(r)),w.burst=l.burst,t.root.rotation.copy(e.root.rotation),t.update(X+.4,Q,l.flight,M,l.roll*.86,l.dive)}w.active=Z;let ue=l.cloud?l.cloud.near*$(67,161,Math.hypot(r.x,r.z))*(1-$(.33,.81,Math.abs(l.glide))):0;E=ir(E,ue,ue>.22?3.61:2.31,Q);let de=l.shake?Math.sin(Math.PI*$(.08,.47,l.burst)):0,Le=53+4*he+11*l.boost+8*l.pulse+7*de,Re=l.roll*.084,Ie=null;if(l.impact=1,l.aperture=0,l.shot=-1,l.photo)ae(l.photo.yaw,l.photo.pitch,l.photo.dist),l.photo.close&&(u.sub(o),e.portraitCenter(o),u.add(o),l.focusDistance=l.photo.dist,l.aperture=.91),Le=l.photo.fov,Re=0;else if(l.film!==null)[Le,Re,Ie]=f(l);else if(l.fp){u.copy(s),u.y+=1.14;let ve=l.pitch+.125;o.copy(u).add(gn(Math.sin(ne)*Math.cos(ve),Math.sin(ve),-Math.cos(ne)*Math.cos(ve))),Le+=12}else{S<1&&(S>0||l.speed>1.2||l.watch||l.rear>0)&&(S=Math.min(1,S+Q/.48)),l.zoom>2.7&&(l.zoom=Math.min(l.zoom,R())),l.distanceZoom=Math.exp(ir(Math.log(l.distanceZoom),Math.log(l.zoom),14,Q));let ve=l.distanceZoom*(6.34-.88*l.dive-.39*ge+.47*he+1.02*l.boost+.64*de+3.66*E),St=(1-$(.027,1,Math.abs(l.orbitX)+Math.abs(l.orbitY)*.78))*(1-l.rear),ct=l.rear?$(2.7,18,R())*(1-$(.32,.754,Math.abs(l.glide))):0,st=l.look+l.orbitX+l.rear*(2.38+.283*ct),mt=He(l.pitch+l.orbitY-.088*l.dive*St,-1.49,1.39),zt=mt+(-.297-.481*ct-mt)*l.rear,q=ve+l.rear*Math.max(0,14.7+134*ct-ve);ae(st,zt,q,(.075+.66*l.dive)*St,(.5+.05*he+.018*ge+.17*l.dive)*(.29+.71*St)),l.rear>0&&(o.addScaledVector(h,-l.rear*(1.68+21*ct)),Re*=1-.87*l.rear),l.viewYaw=st,l.viewAngle=zt,l.viewDistance=q}if(u.y=Math.max(u.y,i.ground(u.x,u.z)+.67),!l.photo&&!l.fp&&l.film===null)for(let ve=.1;ve<1;ve+=.1)c.lerpVectors(o,u,ve),u.y+=Math.max(0,(i.ground(c.x,c.z)+.47-c.y)/ve);if(hs(s.x,s.z)&&l.film===null&&!l.fp){for(let ve=.045;ve<=1;ve+=.035)if(c.lerpVectors(o,u,ve),_p(c.x,c.y,c.z)){u.lerpVectors(o,u,Math.max(.03,ve-.046));break}}if(l.shake&&!l.photo&&l.impact>0){let ve=.026*l.pulse+.006*l.boost+.048*de*de;u.y+=ve*Math.sin(X*87),u.x+=ve*Math.sin(X*77),l.cloud&&l.film===null&&(Le+=5.3*l.cloud.edge+2.7*l.cloud.light)}n.position.copy(u),n.lookAt(o),n.rotateZ(Re),Ie&&n.quaternion.multiply(Ie),n.fov=Le+(!Ie&&n.aspect<1?12:0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function se(X,Q,ne){if(!l.photo){if(l.clock+=X,l.timeFlow&&l.film===null&&X>0&&(l.hour=Di(l.hour+X*Wd*l.timeRate)),l.flight=yu(_,+l.light,8.36,X),l.rear=yu(p,+(!l.fp&&l.film===null&&Q.has("KeyX")),6.71,X),l.film!==null)l.burst+=X,V(X);else{let ue=Q.has("ShiftLeft")||Q.has("ShiftRight")||Q.has("Boost")||l.speed>125,de=Math.max(1,Math.ceil(X*(ue?120:60)-1e-7));for(let Le=0;Le<de;Le++)l.burst+=X/de,W(X/de,Q,ne,Math.min(7.59,.181/Math.max(.001,X)))}let he=Math.hypot(r.x,r.z),ge=Math.sin(l.heading)*r.x-Math.cos(l.heading)*r.z,O=l.film!==null?1:$(2,16,he)*$(-.83,.07,ge/Math.max(.01,he)),Z=v||l.film!==null?O:O*$(7,143,he);l.dive=l.flight*yu(m,Z,Z>m[0]?14.45:4.53,X),l.hover=He(l.flight-l.dive)}i.cloudMotion?.advance(l),Y(l.clock,l.photo?0:X)}return C(0),Object.assign(l,{step:se,jump:C,begin:D,stop:F,aim:N,swivel:B,safe:A,portrait:ee,airway:U,restPose:I,zoomLimit:R})}var lm=new k(0,0,1),G2=`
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
}`,H2=`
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
}`;function W2(i,e,t){if(t>1)return[0,0,0,0];let n=i-t*.113,s=He(n/.36),r=-1.26+t*.48+1.51*s+Math.max(0,n-.197)**2*145,o=.71+$(.02,.238,n)*(3.34-t*.81),a=.22+$(.012,.218,n)*1.92+$(.19,.405,n)*3.65,h=$(0,.029,n)*(1-$(.19,.415,n))*(t?.613:.946);return[r,o,a*(1-.13*t),h]}function q2(){let i=new Uint8Array(65536),e=9327181;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new Dt(i,256,256,pn);return t.wrapS=t.wrapT=Vt,t.magFilter=ot,t.generateMipmaps=!0,t.minFilter=Gt,t.needsUpdate=!0,t}function X2(i){let e=new Ai(new Mt(1,1,39,2),new Xe({uniforms:i,side:lt,transparent:!0,forceSinglePass:!0,blending:Ri,depthWrite:!1,vertexShader:`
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
    }`}),24);return e.frustumCulled=!1,e.renderOrder=-1,e}function Y2(){let i=new Xe({uniforms:{phase:{value:0}},transparent:!0,depthWrite:!1,side:lt,blending:Ri,forceSinglePass:!0,vertexShader:`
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
     }`}),e=new qe(new Mt(2,2,29,29),i);return e.frustumCulled=!1,e.renderOrder=1,e}function bu(i){let e=new ri,t=new k,n=new Mt(1,1,176,42),s={value:null},r={value:q2()},o={value:new k},a=Y2();e.add(a);let h=Array.from({length:2},(c,u)=>{let f=new Xe({uniforms:{plume:{value:new Ze},flow:{value:0},layer:{value:u},sceneColor:s,turbulence:r,tint:o},vertexShader:G2,fragmentShader:H2,transparent:!0,depthWrite:!1,side:lt,forceSinglePass:!0}),l=new qe(n,f);return l.frustumCulled=!1,l.renderOrder=-5+u,u!==1&&l.add(X2(f.uniforms)),e.add(l),l});return i.add(e),i.userData.condensation={group:e,texture:s},function(u,f,l,d){let m=d?.speed||0,_=(d?.boost||0)*$(76,151,m);if(e.visible=l>=0&&l<.529&&!d?.fp&&!d?.photo?.hide,!!e.visible){o.value.set(.055,.591,1.83),a.visible=l<.412,a.visible&&(a.material.uniforms.phase.value=l/.412,a.position.z=-.63+l*6.45+Math.max(0,l-.135)**2*128,a.scale.setScalar(.831+l*22.4)),m>1?t.copy(d.v).normalize().negate():t.copy(lm).applyQuaternion(f),e.quaternion.setFromUnitVectors(lm,t),e.position.copy(u),e.position.y+=.9;for(let p=0;p<h.length;p++){let g=h[p],x=g.material.uniforms,S=W2(l,_,p);g.visible=S[3]>.001,x.plume.value.set(...S),x.flow.value=d.clock+p*.716}}}}var Gi=()=>new k,la={transparent:!0,depthTest:!0,depthWrite:!1,blending:Ri,side:lt,forceSinglePass:!0};function Z2(i,e){let t=new Mt(1,1,90,8),n=new Xe({...la,uniforms:e,vertexShader:`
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
    }`}),s=new Ai(t,n,5);return s.frustumCulled=!1,i.add(s),s}function $2(i,e){let t=new Mt(1,1,72,4),n=new Xe({...la,uniforms:e,vertexShader:`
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
   }`}),s=new Ai(t,n,33);return s.visible=!1,s.frustumCulled=!1,i.add(s),s}function Mu(i,e=!1){let n=e?12:14,s=121*n*2,r=new pt,o=new Zt(new Float32Array(3*s),3),a=[],h=[];for(let D=0;D<n;D++)for(let U=0;U<121;U++){let F=(D*121+U)*2;a.push(-1,U/120,D,1,U/120,D),U>0&&h.push(F-2,F-1,F,F,F-1,F+1)}r.setAttribute("position",o),r.setAttribute("strip",new je(a,3)),r.setIndex(h);let c={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new k(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},u=Z2(i,c),f=$2(i,c),l=new qe(r,new Xe({...la,uniforms:c,...e?{defines:{CELADON:1},blending:ws,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));l.frustumCulled=!1,i.add(l);let d=new qe(new Mt(1,1),new Xe({...la,uniforms:c,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));d.frustumCulled=!1,i.add(d);let m=new pt,_=e?23:64,p=new Zt(new Float32Array(_*3),3),g=new Zt(new Float32Array(_),1);m.setAttribute("position",p),m.setAttribute("size",g);let x=new _o(m,new Xe({...la,uniforms:c,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));x.frustumCulled=!1,i.add(x);let S=[],y=Gi(),w=Gi(),b=Gi(),v=Gi(),M=Gi(),T=Gi(),E=Gi(),A=Gi(),I=Gi(),R=Array.from({length:_},(D,U)=>[U*.61803%1,Math.sin(U*124.25),Math.sin(U*85.2+.7),Math.sin(U*87.48)]),C=Array.from({length:121},Gi);return function(D,U,F,B,N,V,W,ee=!0,ae=!1,Y=null){let se=Y?.hover||0,X=Y?.dive??N;if(c.form.value=N,f.visible=ee&&N>.007&&N<.993,f.visible&&(f.position.copy(F.position),f.quaternion.copy(F.quaternion)),u.visible=ee&&se>.015,l.visible=ee&&(V>.008||X>.06||N<.96),x.visible=ee&&V>.32,d.visible=!1,u.visible&&(u.position.copy(F.position),c.still.value=se),c.clock.value=D,c.speed.value=.55*W+.45*V,!ee){S.length=0;return}if(e||c.tint.value.set(...ae?[1.35,.58,.08]:[.018,.41,1.65]),!l.visible){S.length=0;return}let Q=F.quaternion;y.set(1,0,0).applyQuaternion(Q),w.set(0,1,0).applyQuaternion(Q),b.set(0,0,1).applyQuaternion(Q),v.copy(F.position).addScaledVector(b,.677-.371*X).addScaledVector(w,-.037+1.054*X);let ne=.22*(1-N)+.72*V+.19*W+.23*X,he=B.position.distanceTo(F.position),ge=Y?.film,O=$(17,63,he);for(ge!=null&&(ne*=.52+.29*W,(Y.shot===7||Y.shot===8)&&(O=Math.max(O,$(30.8,31.49,ge))),[1,3,4,6,9,10,11,12].includes(Y.shot)&&(ne*=Y.shot===4?.26:.43)),c.strength.value=ne,c.amp.value=e?.861:1,X>.58&&O>.02&&ne>.005&&(d.visible=!0,d.position.copy(F.position).addScaledVector(w,1).addScaledVector(b,-.4),d.scale.setScalar((1.4+Math.min(8,he*.097))*O),d.quaternion.copy(B.quaternion)),S.length&&S[0].p.distanceToSquared(v)>850&&(S.length=0),!S.length||S[0].t<D-1e-5?S.unshift({t:D,p:v.clone()}):S[0].p.copy(v);S.length>2&&S[S.length-2].t<D-.725;)S.pop();let Z=0;for(let ue=0;ue<121;ue++){let de=ue/120,Le=de*(.372+.628*de),Re=D-Le*(.207+.125*X+.182*W);for(;Z+2<S.length&&S[Z+1].t>Re;)Z++;let Ie=S[Z],ve=S[Z+1]||Ie;C[ue].lerpVectors(Ie.p,ve.p,He((Ie.t-Re)/Math.max(Ie.t-ve.t,.001))).addScaledVector(b,de*(1.96+1.35*X)),C[ue].addScaledVector(y,.088*de*Math.sin(D*4.41-9*de)),C[ue].y+=.124*de*Math.sin(D*4.7-11*de)}for(let ue=0;ue<121;ue++){let de=ue/120;I.subVectors(C[Math.min(120,ue+1)],C[Math.max(0,ue-1)]).normalize(),T.subVectors(B.position,C[ue]),A.crossVectors(I,T).normalize(),ue===0&&A.lengthSq()<.3&&A.copy(y),ue!==0&&A.dot(E)<0&&A.negate(),E.copy(A);let Le=c.speed.value*$(0,.051,de),Re=(.078+.174*X+.072*V+.065*W)*(1+de*.96+O*1.43)*(1+.109*Le*Math.sin(52*de-10*D));for(let Ie=0;Ie<n;Ie++){let ve=(Ie*121+ue)*2,St=Ie*2.39996-D*(1.9+Ie*.088)+de*(6.88+Ie*.913)+Math.sin(de*12-D*4+Ie)*.34,ct=.73*Math.sin(21*de-D*6+Ie*1.321)+.26*Math.sin(15*de-D*3.1+Ie*7),st=Ie<2?0:Re*(.64+.118*Ie)*(.24+.53*Math.sin(de*6.1+Ie)*Math.sin(de*6.1+Ie))*(.56+.74*$(.025,.4,de)+Le*$(.02,.094,de)*(.71+.49*ct)),mt=Ie===0?Re*2.29:Ie===1?Re*(.508-.187*Le):Ie<4?Re*(.612-.19*Le):(Ie>9?Re*(.067+.114*Le):.008+.0135*V+.014*Le)*(1-de*.61),zt=St+Le*(1.54*ct+.053*Ie+3.76*de);M.copy(C[ue]).addScaledVector(y,st*Math.sin(zt)).addScaledVector(w,st*Math.cos(zt)),o.setXYZ(ve,M.x-mt*A.x,M.y-mt*A.y,M.z-mt*A.z),o.setXYZ(ve+1,M.x+mt*A.x,M.y+mt*A.y,M.z+mt*A.z)}}if(x.visible)for(let ue=0;ue<_;ue++){let[de,Le,Re,Ie]=R[ue],ve=(de+D*(.7+V*.39+Ie*.21))%1,St=ve*120,ct=St|0;M.lerpVectors(C[ct],C[ct+1],St-ct);let st=(.44+.58*V+.46*W)*(.15+ve*1.85);M.addScaledVector(y,Le*st).addScaledVector(w,Re*st+.33*ve),p.setXYZ(ue,M.x,M.y,M.z),g.setX(ue,(.108+.078*Ie+.136*V)*Math.sin(ve*Math.PI)*(.76+.48*Math.sin(ue+D*11)))}o.needsUpdate=p.needsUpdate=g.needsUpdate=!0}}var sr=(i,e)=>Math.hypot(i.x-ni[e][1],i.z-ni[e][2]),Tc=[["\u5F52\u4E91\u5DDD","\u957F\u6CB3\u51FA\u5CAB\u3000\u767D\u9E64\u76F8\u968F"],["\u7167\u82B1\u539F","\u8349\u8272\u8FDE\u5929\u3000\u82B1\u5F00\u5982\u7EC7"],["\u660E\u955C\u6E56","\u4E00\u6E56\u6674\u96EA\u3000\u5012\u6620\u5343\u5CF0"],["\u70DF\u841D\u6DA7","\u98DE\u7011\u4E09\u6298\u3000\u843D\u5165\u677E\u95F4"],["\u4E07\u4EDE\u96EA","\u4E91\u5F00\u96EA\u810A\u3000\u5C71\u63A5\u5929\u5149"],["\u5929\u5916\u5929","\u4E91\u6D77\u65E0\u57A0\u3000\u7FA4\u5CF0\u6D6E\u7389"],["\u6843\u6EAA\u6E21","\u77F3\u6865\u6A2A\u6C34\u3000\u82B1\u843D\u6E05\u6EAA"],["\u9752\u5C9A\u6CFD","\u5C71\u5C9A\u5165\u6C34\u3000\u78A7\u6CE2\u5343\u9877"],["\u6D41\u4E91\u95F4","\u7A7F\u4E91\u800C\u8FC7\u3000\u98CE\u8D77\u8863\u895F"],["\u65E0\u6DAF\u5883","\u5929\u5730\u8FBD\u8FDC\u3000\u968F\u5FC3\u800C\u5F80"]];function cm(){let i=-1,e=-1,t=0,n=-1,s={id:0,site:0,arrival:!1};function r(o,a,h){let c=h!==n,u=0,f=1/0,l=0,d=1/0;for(let y=0;y<ni.length;y++){let w=sr(o,y);w<f&&(f=w,u=y),y!==5&&w<d&&(d=w,l=y)}let m=c?0:22;!c&&i>=0&&i<ni.length&&i!==5&&sr(o,i)<d+m&&(l=i);let _=sr(o,4)<850+(i===4?m:0)&&o.y>1100-(i===4?m:0),p=o.y>1340+(i===5?-m:m),g=o.y>835+(i===8||i===5?-m:m),x=d>1950+(i===9?-m:m),S=_?4:p?5:g?8:x?9:l;return S!==e&&(e=S,t=0),t+=a,s.arrival=!1,(c||S!==i&&t>=.158)&&(s.arrival=i!==-1,i=S),n=h,s.id=i,s.site=i<ni.length?i:u,s}return r}function hm(i,e,t,n,s=()=>{}){let r=!1,o=!1,a=!1,h=!1,c=()=>document.pointerLockElement===i,u=()=>matchMedia("(pointer:fine)").matches;function f(){o=!0,r=!1,a=!1,n()}function l(g=!1){if(g&&(o=!1),!(!g&&(!e.autoLock||o))&&!(!t()||!u()||!i.requestPointerLock||c()||r)){r=!0;try{i.requestPointerLock()?.then(()=>{r=!1},f)}catch{f()}}}function d(){c()&&(h=!1,s(!1),document.exitPointerLock())}function m(){a=a||c()||r,d()}function _(){t()&&(a&&l(!0),a=!1)}function p(){c()?(o=!0,a=!1,d()):l(!0)}return document.addEventListener("pointerlockchange",()=>{let g=c();if(g===h){n();return}h=g,s(g),g?(r=!1,o=!1,t()||m()):(o=!0,a=!1),n()}),document.addEventListener("pointerlockerror",f),{locked:c,toggle:p,suspend:m,restore:_,key:()=>l(),click(){e.autoLock&&l(!0)},preference(){o=!1,a=e.autoLock},get hint(){return c()?"\u9F20\u6807\u8F6C\u5411\u3000Esc \u91CA\u653E":e.autoLock&&i.requestPointerLock?"\u70B9\u51FB\u9501\u5B9A\u9F20\u6807":"\u5DE6\u952E\u62D6\u52A8\u8F6C\u5411"}}}function um(i){let e=0,t=0,n="",s=0,r=0,o=0,a=()=>{e=t=s=r=o=0,n=""};function h(f,l,d=!1){if(!Number.isFinite(f+l)||!f&&!l)return;let m=i.photo?"photo":d?"orbit":"aim";n!==m&&(e=t=0,n=m),e+=f,t+=l;let _=Math.hypot(e,t);_>1.04&&(e*=1.04/_,t*=1.04/_)}function c(f,l,d,m,_){if(!Number.isFinite(f+l)||!f&&!l)return;let p=Math.hypot(f,l),g=d-s,x=g<40?Math.hypot(r,o):0;p>Math.max(183,x*5+67)&&(!s||g>93||p>317||Math.abs(f)>m*.29||Math.abs(l)>_*.31)||p>Math.max(812,m*.9)||(r=f,o=l,s=d,h(f*(i.watch?.0048:.0026),-l*(i.watch?.0039:.0021),i.watch))}function u(f){if(f<=0||!n)return;if(n==="photo"!=!!i.photo||i.film!==null){a();return}let l=Math.hypot(e,t);if(l<7e-6){e=t=0;return}let d=Math.min(.233,f*(n==="orbit"?8.25:7.16)),m=Math.min(1-Math.exp(-f*37),d/l),_=e*m,p=t*m;e-=_,t-=p,n==="orbit"?i.swivel(_,p):i.aim(_,p)}return{move:h,locked:c,tick:u,clear:a}}var j2={sun:'<circle cx="12" cy="12" r="4.8"/><path d="M12 1.6v2.7M12 19.7v2.7M1.6 12h2.7m15.4 0h2.7M4.65 4.65l1.9 1.9m10.9 10.9 1.9 1.9M4.65 19.35l1.9-1.9m10.9-10.9 1.9-1.9"/>',moon:'<path d="M11 2.6A9.47 9.47 0 1 0 21.4 14.1 8.2 8.2 0 0 1 11 2.6zM17.3 3.1v5m-2.5-2.5h5M21 9.8v.2"/>',dawn:'<path d="M2 16h20M5 19h8m2 0h4M6 16a6 6 0 0 1 12 0M12 3v3M4 7l1.9 1.9M20 7l-1.9 1.9"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.75 2.8 2.5 1.45 2.8-.75 2 3.5-2 2v2l2 2-2 3.5-2.8-.75-2.5 1.45L14 22h-4l-.75-2.8-2.5-1.45-2.8.75-2-3.5 2-2v-2l-2-2 2-3.5 2.8.75 2.5-1.45z"/>',alt:'<path d="M2 19L12 4l10 15H2zm6-9 4 3 4-3"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',play:'<path d="M5 3v18l15-9z" fill="currentColor" stroke-width=".7"/>',blade:'<g stroke-width=".65"><path fill="currentColor" d="M21.7 2.3 19 8 9.1 16.9l-2-2L16 5z"/><path stroke="#23768a" d="m8.4 15.6 11.5-11.5"/><path d="M3 21 8 16M5 12q2 5 7 7M3 11q-.2 3 3 5l2 2q2 3 5 3M4 19l1 1m2-2-1-1" stroke-width=".94"/><path d="M2 15Q5 3 15 3M9 23q10 .4 13-13"/></g>',light:'<path fill="currentColor" stroke-width=".5" d="M2 18Q9 4 19 5L11 13l9-5Q10 18 2 18M3 22l16-10Q12 20 3 22M2 14Q6 4 16 2Q9 5 2 14"/><path d="m18 4h5m-2.5-2.5v5" stroke-width=".8"/>'},Ns=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+j2[i]+"</svg>";var zn=i=>document.getElementById(i),Ac=[1,3,10,30],fm=i=>Math.round(Di(i)*60)%1440;function dm(i,e,t){i.timeFlow=e.timeFlow!==!1,i.timeRate=Ac.includes(e.timeRate)?e.timeRate:1,!i.timeFlow&&Number.isFinite(e.hour)&&(i.hour=Di(e.hour));let n=-1,s="",r=zn("scrub");zn("moments").innerHTML=kr.map(([l,d],m)=>'<button data-act="moment" data-moment="'+m+'" aria-label="'+d+" "+Yo(l)+'">'+d+"</button>").join("");let o=[...zn("moments").children];function a(l=!1){let d=fm(i.hour);if(d===n&&!l)return;n=d;let m=rc(d/60),_=Yo(i.hour);zn("shichen").textContent=m,zn("hour").textContent=_;let p=xi(i.hour).y,g=p<-.052?"moon":p<.19?"dawn":"sun";g!==s&&(s=g,zn("skyIcon").innerHTML=zn("disk").innerHTML=Ns(g)),l&&(zn("dial").textContent=_,zn("timeOfDay").textContent=m,zn("setHours").textContent=m+"  "+_+"  \u203A",zn("look").textContent=p<0?"\u671B\u6708":"\u671B\u65E5",zn("passTime").textContent=i.timeFlow?"\u663C\u591C\u6D41\u8F6C":"\u5B9A\u683C\u5929\u65F6",zn("flow").setAttribute("aria-pressed",String(i.timeFlow)),zn("rate").textContent="\u4E00\u663C\u591C "+30/i.timeRate+" \u5206\u949F",zn("rate").disabled=!i.timeFlow,r.value=d,r.setAttribute("aria-valuetext",m+" "+_),o.forEach((x,S)=>x.setAttribute("aria-pressed",String(d===fm(kr[S][0])))))}function h(l){i.hour=e.hour=Di(l),a(!0)}function c(){let l=xi(i.hour);l.y<0&&l.negate(),i.heading=i.look=Math.atan2(l.x,-l.z)-.087,i.orbitX=i.orbitY=0,i.watch=!1,i.pitch=Math.asin(l.y)-.153-(i.fp?.125:0),i.auto=!1,i.speed=i.takeoff=i.boost=i.pulse=i.spin=i.roll=i.glide=0,i.v.set(0,0,0),i.burst=10,i.skim=0,i.restPose()}function u(){e.timeFlow=i.timeFlow=!i.timeFlow,e.hour=i.hour}function f(){e.timeRate=i.timeRate=Ac[(Ac.indexOf(i.timeRate)+1)%Ac.length]}return r.oninput=()=>h(+r.value/60),r.onchange=t,{update:a,toggle:u,rate:f,look:c,advance:()=>h(qd(i.hour)),moment:l=>h(kr[l][0])}}var[pm,mm]=Wr(os,0);function gm(i,e){let t,n,s,r,o,a,h,c,u,f,l,d,m,_=xi(12),p;function g(A,I,R=n){let C=t.createBufferSource(),D=t.createBiquadFilter(),U=t.createGain();return C.buffer=s,C.loop=!0,D.type=A,D.frequency.value=I,U.gain.value=0,C.connect(D).connect(U).connect(R),C.start(0,Math.random()*2),[C,D,U]}function x(){t&&(n.gain.setTargetAtTime(i.muted?0:i.volume*.01,t.currentTime,.04),c.gain.setTargetAtTime(i.music?.78:0,t.currentTime,.2))}function S(){if(t){t.state==="suspended"&&t.resume();return}t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination),s=t.createBuffer(2,t.sampleRate*4,t.sampleRate);for(let A=0;A<2;A++){let I=s.getChannelData(A);for(let R=0;R<I.length;R++)I[R]=Math.random()*2-1}[r,a,o]=g("lowpass",500),u=g("bandpass",918)[2],f=g("bandpass",2270)[2],d=g("bandpass",247)[2],l=g("bandpass",1450)[2],m=t.createStereoPanner(),m.connect(n),c=t.createGain(),c.connect(n),x(),fetch(window.JIANYOU.assets["flight.mp3"]).then(A=>A.arrayBuffer()).then(A=>t.decodeAudioData(A)).then(A=>{h=t.createBufferSource(),h.buffer=A,h.loop=!0,h.connect(c),h.start()}).catch(()=>{})}function y(A,I,R,C,D=0,U=n){let F=t.currentTime+D,B=t.createOscillator(),N=t.createGain();B.frequency.setValueAtTime(A,F),B.frequency.exponentialRampToValueAtTime(I,F+R),B.connect(N).connect(U),N.gain.setValueAtTime(0,F),N.gain.linearRampToValueAtTime(C,F+.017),N.gain.exponentialRampToValueAtTime(1e-4,F+R),B.start(F),B.stop(F+R)}function w(A,I){let R=t.currentTime+A,[C,D,U]=g("lowpass",6400);D.frequency.setValueAtTime(6400,R),D.frequency.exponentialRampToValueAtTime(390,R+.165),D.frequency.exponentialRampToValueAtTime(85,R+.88),U.gain.setValueAtTime(0,R),U.gain.linearRampToValueAtTime(.45*I,R+.004),U.gain.exponentialRampToValueAtTime(.095*I,R+.094),U.gain.exponentialRampToValueAtTime(.001,R+.9),C.stop(R+.91),y(117,36,.46,.31*I,A),y(65,32,.95,.14*I,A+.05)}function b(A,I=!1){if(!(!t||i.muted))if(A==="change"){let R=t.currentTime;p?.gain.setTargetAtTime(0,R,.046),p=t.createGain(),p.connect(n);let[C,D,U]=g("bandpass",740,p);D.frequency.setValueAtTime(I?390:4130,R),D.frequency.exponentialRampToValueAtTime(I?4190:477,R+.49),U.gain.linearRampToValueAtTime(.226,R+.227),U.gain.exponentialRampToValueAtTime(1e-4,R+.827),C.stop(R+.85),(I?[523.25,783.99,1174.66,1567.98]:[1567.98,1174.66,783.99,523.25]).forEach((B,N)=>y(B,B*.998,1.17+N*.19,.033+N*.002,.087+N*.081,p)),I||y(3135.96,3131,1.23,.018,.423,p)}else if(A==="dash"){let R=t.currentTime,[C,D,U]=g("lowpass",1800);D.frequency.setValueAtTime(4700,R),D.frequency.exponentialRampToValueAtTime(90,R+.73),U.gain.setValueAtTime(0,R),U.gain.linearRampToValueAtTime(.49,R+.051),U.gain.exponentialRampToValueAtTime(.001,R+.81),C.stop(R+.86),y(157,63,.31,.18),w(.186,1),w(.347,.58)}else A==="visit"?[523,784,1174,1568].forEach((R,C)=>y(R,R*.998,2.1,.062-C*.011,.14*C)):y(659,660,.59,.032)}let v=4,M=0,T=0;function E(A,I,R){if(!t)return;let C=A.clock,{x:D,y:U,z:F}=A.p,B=R?0:Math.hypot(A.v.x,A.v.z),N=B>6?lu(e,D,U,F,B,A.boost):null,V=N?N.wet*N.force:0,W=N?N.force*(1-N.wet)*(.27+.73*N.petal):0,ee=.83+.12*Math.sin(C*37)+.05*Math.sin(C*76);l.gain.setTargetAtTime(W*ee*.078,t.currentTime,.074),f.gain.setTargetAtTime(V*(.11+.087*A.boost),t.currentTime,.102);let ae=0;if(!R&&hs(D,F)){let X=Math.hypot(pm-D,mm-F,as+5-U),Q=A.look+A.orbitX,ne=((pm-D)*Math.cos(Q)+(mm-F)*Math.sin(Q))/Math.max(1,X);m.pan.setTargetAtTime(.87*ne,t.currentTime,.093);let he=.032*(1-$(8,53,X));if(he>.004&&C>M&&!i.muted){M=C+5.3+5.2*Math.random();let ge=Math.random()<.45?1174.65:1567.98;y(ge,ge*.997,2.4,he,0,m),y(ge*2.617,ge*2.61,.8,he*.135,.015,m),y(ge*1.333,ge*1.329,1.68,he*.48,.29,m)}ae=(1-$(3,12,Math.abs(Rs(D,F))))*(1-$(9,16,Math.abs(Cs(D,F))))*(1-$(7,12,U))}d.gain.setTargetAtTime(ae*$(.5,33,A.speed)*(.23+.24*A.boost),t.currentTime,.062),u.gain.setTargetAtTime(R?0:.204*Ip(A.p),t.currentTime,.23);let Y=A.cloud,se=Y?.wind||0;if(Y&&T!==Y.crossings&&(T=Y.crossings,!R&&!i.muted&&Y.age<.24)){let X=Y.strength,[Q,ne,he]=g("bandpass",670),ge=t.currentTime;ne.frequency.setValueAtTime(590,ge),ne.frequency.exponentialRampToValueAtTime(5230,ge+.39),he.gain.setValueAtTime(0,ge),he.gain.linearRampToValueAtTime(.266*X,ge+.079),he.gain.exponentialRampToValueAtTime(1e-4,ge+1.59),Q.stop(ge+1.6),y(128,42,.49,.15*X);for(let[O,Z]of[659.26,987.77,1318.51,1975.53].entries())y(Z,Z*1.001,2.3,.029*X,.058+O*.077)}if(o.gain.setTargetAtTime(R?.003:.037+.012*Math.sin(C*.85)+Math.min(.13,A.speed*.002)+.239*A.boost+.236*se,t.currentTime,.12),a.frequency.setTargetAtTime((390+Math.min(977,A.speed*6)+Math.sin(C*3)*88)*(1-.63*se)+781*(Y?.light||0),t.currentTime,.108),!R&&!i.muted&&C>v&&A.p.y<500&&A.speed<42)if(xi(A.hour,_).y<-.063){if(v=C+5+7*Math.random(),U-e.ground(D,F)<22&&A.speed<11){let Q=2140+Math.random()*540;for(let ne=0;ne<4;ne++)y(Q,Q*.965,.069,.0037,ne*.088)}}else v=C+6+13*Math.random(),y(2100,3700,.179,.011),y(3200,1700,.228,.008,.13),y(2330,3e3,.18,.006,.46)}return{start:S,sync:x,cue:b,update:E,suspend:()=>t?.suspend(),resume:()=>t?.resume()}}var Ye=i=>document.getElementById(i),vm="jianyou-sky-1",kn=(i,e)=>Ye(i).hidden=e,Ut=(i,e)=>{Ye(i).textContent!==String(e)&&(Ye(i).textContent=e)},J2=[["\u79FB\u52A8","\u5DE6\u4FA7\u6447\u6746"],["\u8F6C\u5411\u4FEF\u4EF0","\u5355\u6307\u62D6\u52A8\u7A7A\u767D\u5904"],["\u4FDD\u6301\u822A\u5411\u73AF\u89C6","\u53CC\u6307\u540C\u5411\u62D6\u52A8"],["\u955C\u5934\u8FDC\u8FD1","\u53CC\u6307\u634F\u5408\u6216\u5F20\u5F00"],["\u4E0A\u5347 / \u4E0B\u964D","\u6309\u4F4F\u5347 / \u964D"],["\u51B2\u523A","\u6309\u4F4F\u51B2"],["\u5FA1\u5251 / \u9041\u5149","\u8F7B\u70B9\u5F62\u6001\u56FE\u6807"],["\u76F4\u8EAB\u60AC\u6D6E","\u9041\u5149\u65F6\u677E\u5F00\u6447\u6746"],["\u5929\u65F6","\u8F7B\u70B9\u65F6\u8FB0"],["\u5C71\u6CB3\u56FE","\u8F7B\u70B9\u5730\u540D"],["\u7559\u5F71 / \u4EBA\u50CF","\u8F7B\u70B9\u76F8\u673A\u540E\u9009\u4EBA\u50CF"]],K2=[["\u524D\u540E\u5DE6\u53F3","W A S D"],["\u8F6C\u5411\u4FEF\u4EF0","\u79FB\u52A8\u9F20\u6807 / \u65B9\u5411\u952E"],["\u73AF\u89C6 / \u56DE\u671B","\u53F3\u952E\u62D6\u52A8 / \u6309\u4F4F X"],["\u4E0A\u5347 / \u4E0B\u964D","\u7A7A\u683C / C"],["\u51B2\u523A","\u6309\u4F4F Shift"],["\u5FA1\u5251 / \u9041\u5149","Q"],["\u81EA\u52A8\u524D\u884C / \u540C\u884C","R / E"],["\u5C71\u6CB3\u56FE / \u4F34\u98DE","M / T"],["\u955C\u5934\u8FDC\u8FD1 / \u89C6\u89D2","\u6EDA\u8F6E / V"],["\u7559\u5F71 / \u9690\u85CF\u754C\u9762","P / H"],["\u7559\u5F71\u65F6\u5207\u6362\u4EBA\u50CF","Q"],["\u58F0\u97F3 / \u5168\u5C4F","K / F"],["\u5929\u65F6 / \u5FEB\u5207","Y / G"],["\u9501\u5B9A / \u91CA\u653E\u9F20\u6807","\u5355\u51FB / Esc\u3000\u5207\u6362 L"]];function xm(i,e,t,n){let s={autoLock:!0,music:!0,shake:!0,volume:63,muted:!1,quality:matchMedia("(pointer:coarse)").matches?0:1,visits:[0],paired:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(vm)))}catch{}e.found=new Set(s.visits),e.gold=!!s.gold,e.paired=s.paired,e.shake=s.shake;let r=new Set,o={x:0,y:0},a=gm(s,i),h=new Map,c=0;function u(O){e.photo?e.photo.fov=He(e.photo.fov*O,e.photo.close?13:18,94):e.zoom=He(e.zoom*O,.59,e.zoomLimit())}function f(){let[O,Z]=h.values();return O&&Z?Math.hypot(O.x-Z.x,O.y-Z.y):0}let l=null,d="",m=!1,_=!1,p=!1,g=0,x=performance.now(),S,y=null,w=null,b=()=>{s.visits=[...e.found];try{localStorage.setItem(vm,JSON.stringify(s))}catch{}},v=cm(),M=dm(e,s,b),T=()=>!d&&!e.photo&&e.film===null,E=um(e),A=hm(t,s,T,I,O=>{E.clear(),O||(y=null,e.watch=!1)});function I(){Ye("tips").lastElementChild.innerHTML="<i>"+Ns("mouse")+"</i> "+A.hint+"\u3000\u53F3\u952E\u73AF\u89C6\u3000<kbd>Q</kbd> "+(e.light?"\u5FA1\u5251":"\u9041\u5149")+"\u3000<kbd>M</kbd> \u5C71\u6CB3\u56FE",t.style.cursor=s.autoLock&&!e.photo?"crosshair":"grab"}function R(O){if(m||!T())return;let Z=Ye("arrival");Ut("zoneName",Tc[O][0]),Ut("verse",Tc[O][1]),Z.hidden=!0,Z.offsetWidth,Z.hidden=!1}Ye("arrival").onanimationend=O=>{O.target===Ye("arrival")&&kn("arrival",!0)};function C(O,Z=1860){m||(Ut("message",O),Ye("message").classList.add("on"),clearTimeout(S),S=setTimeout(()=>Ye("message").classList.remove("on"),Z))}function D(){E.clear(),r.clear(),y=null,w=null,e.watch=!1,h.clear(),c=0,o.x=o.y=0,Ye("joy").firstElementChild.style.transform=""}function U(){Ye("portrait").textContent=e.photo?.close?"\u5168\u666F":"\u4EBA\u50CF",kn("hud",!!d||m||e.film!==null||!!e.photo),kn("panel",!d),kn("menu",d!=="menu"),kn("map",d!=="map"),kn("hours",d!=="hours"),Ye("panel").classList.toggle("preview",d==="hours"),T()||(kn("arrival",!0),A.suspend()),m&&kn("arrival",!0),M.update(!0),kn("cinema",e.film===null||!!d||m),kn("photo",!e.photo||m||!!d),kn("auto",!e.auto),Ye("sound").innerHTML=Ns(s.muted?"mute":"sound"),Ye("form").innerHTML=Ns(e.light?"light":"blade"),Ut("styleName",e.light?"\u9041\u5149":"\u5FA1\u5251"),Ut("quality",["\u6D41\u7545","\u7CBE\u7EC6","\u6781\u81F4"][s.quality]+"  \u203A"),Ut("shake",s.shake?"\u5F00":"\u5173"),Ut("music",s.music?"\u5F00":"\u5173"),Ut("friend",e.paired?"\u7ED3\u4F34":"\u72EC\u884C"),Ut("fp",e.fp?"\u7B2C\u4E00\u4EBA\u79F0":"\u8DDF\u968F"),Ut("gold",e.found.size<8?"\u516B\u666F\u89E3\u9501\u91D1\u8272":e.gold?"\u91D1\u8272":"\u51B0\u84DD"),Ut("pause",_?"\u7EE7\u7EED":"\u6682\u505C"),Ut("lock",s.autoLock?"\u5F00":"\u5173"),I(),Ye("volume").value=s.volume,(m||d||e.film!==null||e.photo)&&Ye("message").classList.remove("on"),Ye("filmbar").classList.remove("hide"),a.sync()}function F(){if(!p){let O=Ye("scroll").getContext("2d"),Z=O.createImageData(768,768),ue=[86,131,116],de=[235,227,199];for(let Le=0;Le<768**2;Le++){let Re=(Le%768-384)*12,Ie=(Math.floor(Le/768)-384)*12,ve=i.height(Re,Ie),St=He((Math.max(0,ve)/1480)**.6),ct=He((i.height(Re+12,Ie+12)-i.height(Re-12,Ie-12))/61,-.59,.49);for(let st=0;st<3;st++)Z.data[4*Le+st]=ve<0?[22,66,81][st]+ve*.22:(ue[st]*(1-St)+de[st]*St)*(1+ct-i.forest(Re,Ie)*.33)+i.flower(Re,Ie)*[78,14,12][st]+(ve/113%1<.04?17:0);Z.data[4*Le+3]=255}O.putImageData(Z,0,0),p=!0}Ye("player").style.cssText="left:"+He(50+e.p.x/92.16,1,99)+"%;top:"+He(50+e.p.z/92.16,1,99)+"%;transform:rotate("+e.heading+"rad)",Ye("pins").innerHTML=ni.map((O,Z)=>'<button style="left:'+(50+O[1]/92.16)+"%;top:"+(50+O[2]/92.16)+'%" data-index="'+Z+'" title="'+O[0]+'">'+(Z+1)+"</button>").join(""),Ye("list").innerHTML=ni.map((O,Z)=>'<button data-index="'+Z+'"><span>'+(e.found.has(Z)?"\u2713":"0"+(Z+1))+"</span>"+O[0]+"</button>").join(""),Ut("count","\u5DF2\u6E38\u5386 "+e.found.size+" / 8\u3000"+(e.found.size<8?"\u96C6\u9F50\u516B\u666F\u89E3\u9501\u91D1\u8272\u5C3E\u8FF9":"\u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501")),B(g)}function B(O){if(g=O,kn("airways",O!==5),kn("maptip",O===5),O!==-2&&(l=null,Ye("customPin")?.remove()),document.querySelectorAll("[data-index]").forEach(Z=>Z.classList.toggle("active",+Z.dataset.index===O)),O===-2){Ut("desc","\u81EA\u9009\u843D\u70B9\u3000"+Math.round(Math.hypot(l[1]-e.p.x,l[2]-e.p.z))+" m"),Ut("mark","\u6E05\u9664\u9009\u70B9");return}Ut("desc",ni[O][6]+"\u3000"+Math.round(sr(e.p,O))+" m"),Ut("mark",e.mark===O?"\u53D6\u6D88\u6307\u5F15":"\u6307\u5F15")}Ye("pins").addEventListener("click",O=>{if(O.target!==Ye("pins"))return;let Z=Ye("chart").getBoundingClientRect(),ue=He((O.clientX-Z.left)/Z.width),de=He((O.clientY-Z.top)/Z.height);l=["\u968F\u5FC3\u6E38",9216*(ue-.5),9216*(de-.5),-58,e.look,-.2],Ye("customPin")?.remove();let Le=document.createElement("span");Le.id="customPin",Le.style.cssText="left:"+ue*100+"%;top:"+de*100+"%",Ye("pins").appendChild(Le),B(-2)});function N(){e.film!==null&&e.stop(),_=!1,d="",m=!1,U(),A.restore()}function V(O,Z){switch(x=performance.now(),a.start(),O!=="mode"&&a.cue("select"),O){case"hours":e.film!==null&&N(),e.photo=null,m=!1,D(),d=d==="hours"?"":"hours";break;case"flow":M.toggle();break;case"rate":M.rate();break;case"moment":M.moment(+Z.dataset.moment);break;case"look":M.look();break;case"next":if(e.film!==null)return;M.advance(),d||C(rc(e.hour)+"\u3000"+Yo(e.hour),1260);break;case"lock":s.autoLock=!s.autoLock,A.preference();break;case"menu":case"map":O==="map"&&e.film!==null&&N(),O==="map"&&(e.photo=null),d=d===O?"":O,m=!1,D(),d==="map"&&(g=e.mark>=0?e.mark:Q,l=null,F());break;case"back":d?d="":e.photo?e.photo=null:m?m=!1:e.film!==null?N():d="menu",D();break;case"mark":if(g===-2){B(Q);break}e.mark=e.mark===g?-1:g,d="";break;case"go":e.jump(g,l),d="",D(),e.mark=-1;break;case"skim":case"rise":{e.airway(O),d="",D(),e.mark=-1;let ue=matchMedia("(pointer:coarse)").matches;C(O==="skim"?ue?"\u6309\u4F4F\u300C\u51B2\u300D\u63A0\u8FC7\u4E91\u6D77":"\u6309\u4F4F Shift \u63A0\u4E91\u3000\u6309\u4F4F X \u56DE\u671B":ue?"\u6309\u4F4F\u300C\u5347\u300D\u548C\u300C\u51B2\u300D\u7A7F\u4E91":"\u6309\u4F4F\u7A7A\u683C\u548C Shift \u7A7F\u4E91",2560);break}case"tour":if(e.film!==null&&!d){N();return}d="",m=!1,_=!1,D(),e.begin();break;case"pause":e.film!==null&&(_=!_);break;case"take":N();break;case"mode":e.film!==null&&N(),e.light=!e.light,a.cue("change",e.light);break;case"photo":if(e.film!==null&&N(),e.photo)e.photo=null;else{let ue=e.rear>.001&&!e.fp;e.fp=!1,m=!1,e.photo={yaw:ue?e.viewYaw:e.look+e.orbitX,pitch:ue?e.viewAngle:e.pitch+e.orbitY,dist:ue?e.viewDistance:6*e.zoom,fov:49,hide:!1}}D();break;case"portrait":e.portrait();break;case"model":e.photo&&(e.photo.hide=!e.photo.hide);break;case"save":{let ue=document.createElement("a");ue.download="\u5251\u6E38-"+Ye("loc").textContent+"-"+Date.now()+".png",ue.href=t.toDataURL("image/png"),ue.click(),C("\u5DF2\u4FDD\u5B58\u7559\u5F71");break}case"audio":s.muted=!s.muted;break;case"auto":e.auto=!e.auto;break;case"quality":s.quality=(s.quality+1)%3,n(s.quality);break;case"shake":e.shake=s.shake=!s.shake;break;case"friend":e.paired=s.paired=!e.paired;break;case"fp":e.fp=!e.fp;break;case"music":s.music=!s.music;break;case"gold":e.found.size===8&&(e.gold=s.gold=!e.gold);break;case"hide":m=!m;break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>C("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break}U(),b(),A.restore(),["go","mode","auto","fp","take","rise","skim"].includes(O)&&!y&&!e.watch&&A.key()}document.querySelectorAll("[data-icon]").forEach(O=>O.innerHTML=Ns(O.dataset.icon)),Ye("controls").innerHTML=(matchMedia("(pointer:coarse)").matches?J2:K2).map(([O,Z])=>"<div><span>"+O+"</span><b>"+Z+"</b></div>").join(""),Ye("volume").oninput=O=>{s.volume=+O.target.value,s.muted=!1,Ye("sound").innerHTML=Ns("sound"),a.sync(),b()};let W=new WeakMap,ee=new Map;document.addEventListener("pointerdown",O=>{if(O.pointerType!=="touch")return;let Z=O.target.closest("button[data-act],button[data-index]");Z&&ee.set(O.pointerId,{el:Z,x:O.clientX,y:O.clientY,time:O.timeStamp,id:O.pointerId})}),document.addEventListener("pointercancel",O=>ee.delete(O.pointerId)),document.addEventListener("pointermove",O=>{let Z=ee.get(O.pointerId);Z&&Math.hypot(Z.x-O.clientX,Z.y-O.clientY)>12&&ee.delete(Z.id)}),document.addEventListener("pointerup",O=>{let Z=ee.get(O.pointerId);if(ee.delete(O.pointerId),!Z||O.timeStamp-Z.time>610||Math.hypot(Z.x-O.clientX,Z.y-O.clientY)>12)return;let ue=Z.el;W.set(ue,Z),setTimeout(()=>{Z.delivered||W.get(ue)!==Z||!ue.contains(document.elementFromPoint(Z.x,Z.y))||(Z.replayed=!0,ue.click())},96)}),document.addEventListener("click",O=>{let Z=O.target.closest("button"),ue=Z&&W.get(Z);if(ue&&O.isTrusted&&O.detail&&O.timeStamp-ue.time<1100&&O.pointerType!=="mouse"&&(!O.pointerId||O.pointerId===ue.id)){if(ue.replayed)return;ue.delivered=!0}Z&&(Z.blur(),Z.dataset.act&&V(Z.dataset.act,Z),Z.dataset.index!==void 0&&B(+Z.dataset.index)),O.target===Ye("panel")&&V("back")});let ae={KeyY:"hours",KeyG:"next",KeyT:"tour",KeyM:"map",Escape:"back",KeyP:"photo",KeyF:"full",KeyK:"audio",KeyR:"auto",KeyE:"friend",KeyQ:"mode",KeyV:"fp",KeyH:"hide",KeyB:"pause"},Y="KeyW KeyS KeyA KeyD Space ShiftLeft ShiftRight ControlLeft KeyC KeyX ArrowUp ArrowDown ArrowLeft ArrowRight".split(" ");window.addEventListener("keydown",O=>{let Z=O.code;if(!(O.altKey||O.metaKey||O.ctrlKey&&Z!=="ControlLeft")&&!(O.target.type==="range"&&(Z.startsWith("Arrow")||Z==="Home"||Z==="End"))){if(Z==="KeyL"&&T()){O.preventDefault(),O.repeat||A.toggle();return}if(!(!Y.includes(Z)&&!ae[Z]&&Z!=="Enter")&&(O.preventDefault(),!O.repeat&&(a.start(),!(d&&!["Escape","KeyM","KeyK","KeyY"].includes(Z)&&!(d==="hours"&&Z==="KeyG"))))){if(e.photo){Z==="Enter"&&V("save"),["KeyP","KeyH","KeyK","Escape","KeyF","KeyM"].includes(Z)&&V(ae[Z]),Z==="KeyV"&&V("model"),Z==="KeyQ"&&V("portrait");return}Y.includes(Z)?(e.film!==null&&N(),!y&&!e.watch&&A.key(),Z==="KeyS"&&(e.auto=!1,kn("auto",!0)),r.add(Z)):ae[Z]&&V(ae[Z])}}}),window.addEventListener("keyup",O=>r.delete(O.code)),window.addEventListener("blur",()=>{D(),A.suspend()}),document.addEventListener("visibilitychange",()=>{D(),document.hidden?a.suspend():a.resume()}),t.addEventListener("pointerdown",O=>{if(a.start(),x=performance.now(),e.film!==null){Ye("filmbar").classList.remove("hide");return}O.pointerType==="mouse"&&O.button===0&&!e.photo&&A.click(),O.pointerType!=="mouse"&&t.setPointerCapture(O.pointerId);let Z=!e.photo&&!e.fp&&O.button===2;e.watch=Z,Z&&(E.clear(),e.recenter=!1),y={id:O.pointerId,x:O.clientX,y:O.clientY,side:Z},O.pointerType==="touch"&&(h.set(O.pointerId,y),c=f(),h.size>1&&!e.photo&&!e.fp&&(e.watch=!0,e.recenter=!1))}),window.addEventListener("pointermove",O=>{if(e.film!==null&&(x=performance.now(),Ye("filmbar").classList.remove("hide")),A.locked()){if(!T())return;E.locked(O.movementX,O.movementY,O.timeStamp,innerWidth,innerHeight);return}if(h.size>=2&&h.has(O.pointerId)){let Z=h.get(O.pointerId);e.watch&&E.move((O.clientX-Z.x)*.00421,(Z.y-O.clientY)*.00348,!0),Z.x=O.clientX,Z.y=O.clientY;let ue=f();ue>6&&c>6&&u(c/ue),c=ue;return}if(y&&y.id===O.pointerId){let Z=O.pointerType==="touch"?.0056:.0038;y.side?E.move((O.clientX-y.x)*.00625,(y.y-O.clientY)*.00481,!0):E.move((O.clientX-y.x)*Z,(y.y-O.clientY)*Z*.82),y.x=O.clientX,y.y=O.clientY}if(w&&w.id===O.pointerId){let Z=O.clientX-w.x,ue=O.clientY-w.y,de=Math.max(37,Math.hypot(Z,ue));o.x=Z/de,o.y=-ue/de,Ye("joy").firstElementChild.style.transform="translate("+o.x*37+"px,"+-o.y*37+"px)"}});for(let O of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(O,Z=>{h.delete(Z.pointerId)&&h.size<2&&(e.watch=!1,c=0),y?.id===Z.pointerId&&(y=h.values().next().value||null,e.watch=!1),w?.id===Z.pointerId&&(w=null,o.x=o.y=0,Ye("joy").firstElementChild.style.transform=""),Z.target.dataset?.hold&&r.delete(Z.target.dataset.hold)});Ye("joy").onpointerdown=O=>{Ye("joy").setPointerCapture(O.pointerId),w={id:O.pointerId,x:O.clientX,y:O.clientY},a.start()},document.querySelectorAll("[data-hold]").forEach(O=>O.onpointerdown=Z=>{a.start(),O.setPointerCapture(Z.pointerId),r.add(O.dataset.hold)}),t.onwheel=O=>{u(Math.exp(He(O.deltaY,-333,333)*92e-5))},t.oncontextmenu=O=>O.preventDefault(),t.ondblclick=O=>{O.button===0&&!s.autoLock&&T()&&!A.locked()&&A.toggle()};let se=0,X="",Q=0,ne=0,he=10;for(let O=-72;O<144;O++){let Z=O*20;X+='<i style="left:'+Z+"px;height:"+(O%3===0?9:4)+'px"></i>',O%9===0&&(X+='<b style="left:'+Z+'px">'+["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][(O/9+8)%8]+"</b>")}Ye("ticks").innerHTML=X,Ye("ticks").style.width="4320px";function ge(O){let Z=performance.now();if(a.update(e,O,!!d||_||!!e.photo),d||e.photo)return;if(e.burst<he&&e.burst<.08&&!_&&a.cue("dash"),he=e.burst,e.film!==null){let Re=Math.floor(e.film);Ut("time","00:"+String(Math.min(59,Re)).padStart(2,"0")+" / 01:00"),Ye("filmbar").firstElementChild.style.width=e.film/60*100+"%",Ye("filmbar").classList.toggle("hide",!_&&Z-x>3100),e.film>=60&&(N(),C("\u81EA\u5728\u98DE\u884C"));return}M.update();let ue=v(e.p,O,e.transit);Q=ue.site,Ut("loc",Tc[ue.id][0]),ue.arrival&&R(ue.id);let de=Math.ceil(e.spirit);Ye("mana").textContent!==String(de)&&(Ut("mana",de),Ye("spirit").setAttribute("aria-valuenow",de));let Le=Ye("spirit");if(Le.style.setProperty("--power",e.spirit.toFixed(2)+"%"),Le.classList.toggle("recover",!e.takeoff&&e.spirit<99.99&&e.rest>.43),Le.classList.toggle("low",e.spirit<15||e.resting),ni.forEach((Re,Ie)=>{sr(e.p,Ie)<(Ie===5?470:215)&&Math.abs(e.p.y-(Re[3]>0?Re[3]:i.ground(Re[1],Re[2])-Re[3]))<(Ie===5?410:270)&&(e.found.has(Ie)||(e.found.add(Ie),b(),a.cue("visit"),e.found.size===8?C("\u516B\u666F\u5DF2\u9F50 \xB7 \u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501",3600):ue.arrival||C("\u5C71\u6CB3\u7559\u5370 \xB7 "+Re[0])),e.mark===Ie&&(e.mark=-1))}),Ut("score",e.found.size+" / 8"),Ut("velocity",Math.round(e.speed)),Ut("elevation",Math.round(e.p.y)),Ye("meter").setAttribute("stroke-dasharray",15+85*He(e.speed/196)+" 100"),se=(e.heading*180/Math.PI%360+360)%360,Ye("ticks").style.transform="translateX("+-4*se+"px)",e.speed>6&&(ne=Z),Ye("hud").classList.toggle("flying",e.speed>6||ne>0&&Z-ne<1450),kn("guide",e.mark<0),e.mark>=0){let Re=ni[e.mark],Ie=Math.atan2(Re[1]-e.p.x,e.p.z-Re[2])-e.look,ve=Math.atan2(Math.sin(Ie),Math.cos(Ie));Ye("guide").style.left=He(50+ve*44,10,90)+"%",Ye("guide").lastElementChild.textContent=Re[0]+" \xB7 "+Math.round(sr(e.p,e.mark))+" m"+(Re[3]>e.p.y+270?" \u2191":e.p.y>Math.max(0,Re[3])+380?" \u2193":"")}}return addEventListener("resize",()=>n(s.quality)),U(),n(s.quality),{keys:r,joy:o,ui:ge,pref:s,pan:E,get halt(){return _||!!d},get preview(){return d==="hours"},get photo(){return!!e.photo}}}var rr=document.querySelector("#sky"),or=document.querySelector("#load");async function Q2(){let{scene:i,fx:e,camera:t,resize:n,render:s,prepare:r}=Bd(rr),o=await Hd(v=>or.textContent="\u6B63\u5728\u94FA\u5C55\u5C71\u6CB3\u3000"+Math.round(60*v)+"%");or.textContent="\u7ED8\u5236\u82B1\u8349\u4E0E\u4E91\u5C42\u300062%",await new Promise(requestAnimationFrame);let a=ep(i,o),h=Qh(),c=Qh(!0);i.add(h.root,c.root);let u=Xp(i,o),f=Kp(i,o),l=mp(i,o),d=am(o,h,c,t),m=Mu(e),_=Mu(e,!0),p=bu(e),g=xm(o,d,rr,n);d.step(0,new Set,{x:0,y:0}),await f.prepare(0,t,g.pref.quality,v=>{or.textContent="\u94FA\u5C55\u8FDC\u5C71\u4E0E\u6797\u6D77\u3000"+Math.round(65+30*v)+"%"}),or.textContent="\u6C47\u805A\u5929\u5149\u300096%",await r(),await new Promise(requestAnimationFrame);let x=performance.now(),S=!0,y=0,w=0;function b(v){let M=Math.min(.064,Math.max(0,(v-x)*.001));x=v;let T=g.pref.quality;if(!g.halt||g.preview||rr.width!==y||rr.height!==w){(g.halt||S)&&(M=0),g.pan.tick(M),d.step(M,g.keys,g.joy);let E=d.clock,A=Math.min(1,d.speed/96);if(u(E,d.p,d.boost,d.v,d),f.update(E,M,t,T),l.update(E,M,t),a.update(E,M,t,T),m(E,M,h.root,t,d.flight,A,d.boost,h.root.visible,d.gold,d),_(E,M,c.root,t,d.flight,A,d.boost,c.root.visible,!1,d),p(d.p,h.root.quaternion,h.root.visible?d.burst:2,d,t),s(a,E,d.p,d.photo?0:d.boost,d.photo?0:d.pulse,d),S)for(let I=0;I<(T?5:2);I++)s(a,E,d.p,0,0,d);y=rr.width,w=rr.height}g.ui(M),S&&(S=!1,or.textContent="\u98CE\u8D77",document.getElementById("splash").style.opacity="0",setTimeout(()=>document.getElementById("splash").hidden=!0,770)),requestAnimationFrame(b)}requestAnimationFrame(b)}rr.addEventListener("webglcontextlost",i=>{i.preventDefault(),or.textContent="\u56FE\u5F62\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";let e=document.getElementById("splash");e.hidden=!1,e.style.opacity=1});Q2().catch(i=>{console.error(i),or.textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5"});})();
