(()=>{var _d=0,nu=1,bd=2;var ya=1,wd=2,uo=3,Yi=0,Hn=1,gt=2,yr=0,Js=1,Zi=2,iu=3,su=4,fo=5;var _r=100,Md=101,Sd=102,Td=103,Ad=104,Ks=200,po=201,Ed=202,Cd=203,ru=204,ou=205,tc=206,nc=207,Rd=208,Id=209,Pd=210,Ld=211,Dd=212,Fd=213,zd=214,Tl=0,Al=1,El=2,Ys=3,to=4,Cl=5,Rl=6,Il=7,_a=0,Nd=1,kd=2,$i=0,au=1,lu=2,cu=3,hu=4,uu=5,fu=6,du=7;var pu=300,br=301,mo=302,ic=303,sc=304,Bt=1e3,Gi=1001,ys=1002,pn=1003,Ud=1004;var ba=1005;var pt=1006,rc=1007;var Yt=1008;var Fn=1009,mu=1010,gu=1011,go=1012,oc=1013,li=1014,zn=1015,Tn=1016,ac=1017,lc=1018,wr=1020,vu=35902,xu=35899,yu=1021,_u=1022,Zt=1023,_s=1026,Ms=1027,on=1028,cc=1029,ji=1030,hc=1031;var uc=1033,wa=33776,Ma=33777,Sa=33778,Ta=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,vc=37492,xc=37496,yc=37488,_c=37489,Aa=37490,bc=37491,wc=37808,Mc=37809,Sc=37810,Tc=37811,Ac=37812,Ec=37813,Cc=37814,Rc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Fc=37820,zc=37821,Nc=36492,kc=36494,Uc=36495,Oc=36283,Bc=36284,Ea=36285,Vc=36286;var $o=2300,Pl=2301,Ml=2302,Zh=2303,$h=2400,jh=2401,Jh=2402;var Od=3200;var Ca=0,Bd=1,Ss="",si="srgb",jo="srgb-linear",Jo="linear",At="srgb";var Sl=7680;var Vd=519,Gd=512,Hd=513,Wd=514,Ra=515,qd=516,Xd=517,bu=518,wu=519,Mu=35044,vo=35048,Pi=35040;var Su="300 es",di=2e3,no=2001;function e1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function t1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=Ko("canvas");return i.style.display="block",i}var Hf={},io=null;function Qo(...i){let e="THREE."+i.shift();io?io("log",e,...i):console.log(e,...i)}function Zd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Zd(i);let e="THREE."+i.shift();if(io)io("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Zd(i);let e="THREE."+i.shift();if(io)io("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xo(...i){let e=i.join(" ");e in Hf||(Hf[e]=!0,it(...i))}function $d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jd={[Tl]:Tl,[El]:Rl,[to]:to,[Ys]:Cl,[Al]:Al,[Rl]:El,[Il]:Il,[Cl]:Ys},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=1234567,Yo=Math.PI/180,so=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Tu(i,e){return(i%e+e)%e}function n1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function i1(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function s1(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function r1(i,e=1){return e-Math.abs(Tu(i,e*2)-e)}function o1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function a1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function l1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function c1(i,e){return i+Math.random()*(e-i)}function h1(i){return i*(.5-Math.random())}function u1(i){i!==void 0&&(Wf=i);let e=Wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f1(i){return i*Yo}function d1(i){return i*so}function p1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function m1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function g1(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),h=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),a=o((e-n)/2),p=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(l*u,h*f,h*a,l*c);break;case"YZY":i.set(h*a,l*u,h*f,l*c);break;case"ZXZ":i.set(h*f,h*a,l*u,l*c);break;case"XZX":i.set(l*u,h*v,h*p,l*c);break;case"YXY":i.set(h*p,l*u,h*v,l*c);break;case"ZYZ":i.set(h*v,h*p,l*u,l*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eu(i,e){if(e.constructor===Float32Array)return i;let t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cu(i,e){if(e.constructor===Float32Array)return i;let t=Gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gn={DEG2RAD:Yo,RAD2DEG:so,generateUUID:Qs,clamp:dt,euclideanModulo:Tu,mapLinear:n1,inverseLerp:i1,lerp:Zo,damp:s1,pingpong:r1,smoothstep:o1,smootherstep:a1,randInt:l1,randFloat:c1,randFloatSpread:h1,seededRandom:u1,degToRad:f1,radToDeg:d1,isPowerOfTwo:p1,ceilPowerOfTwo:m1,floorPowerOfTwo:Au,setQuaternionFromProperEuler:g1,normalize:Cu,denormalize:Eu},tt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let h=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],a=r[o+0],p=r[o+1],v=r[o+2],y=r[o+3];if(f!==y||h!==a||c!==p||u!==v){let d=h*a+c*p+u*v+f*y;d<0&&(a=-a,p=-p,v=-v,y=-y,d=-d);let m=1-l;if(d<.9995){let x=Math.acos(d),b=Math.sin(x);m=Math.sin(m*x)/b,l=Math.sin(l*x)/b,h=h*m+a*l,c=c*m+p*l,u=u*m+v*l,f=f*m+y*l}else{h=h*m+a*l,c=c*m+p*l,u=u*m+v*l,f=f*m+y*l;let x=1/Math.sqrt(h*h+c*c+u*u+f*f);h*=x,c*=x,u*=x,f*=x}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o],a=r[o+1],p=r[o+2],v=r[o+3];return e[t]=l*v+u*f+h*p-c*a,e[t+1]=h*v+u*a+c*f-l*p,e[t+2]=c*v+u*p+l*a-h*f,e[t+3]=u*v-l*f-h*a-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,h=Math.sin,c=l(n/2),u=l(s/2),f=l(r/2),a=h(n/2),p=h(s/2),v=h(r/2);switch(o){case"XYZ":this._x=a*u*f+c*p*v,this._y=c*p*f-a*u*v,this._z=c*u*v+a*p*f,this._w=c*u*f-a*p*v;break;case"YXZ":this._x=a*u*f+c*p*v,this._y=c*p*f-a*u*v,this._z=c*u*v-a*p*f,this._w=c*u*f+a*p*v;break;case"ZXY":this._x=a*u*f-c*p*v,this._y=c*p*f+a*u*v,this._z=c*u*v+a*p*f,this._w=c*u*f-a*p*v;break;case"ZYX":this._x=a*u*f-c*p*v,this._y=c*p*f+a*u*v,this._z=c*u*v-a*p*f,this._w=c*u*f+a*p*v;break;case"YZX":this._x=a*u*f+c*p*v,this._y=c*p*f+a*u*v,this._z=c*u*v-a*p*f,this._w=c*u*f-a*p*v;break;case"XZY":this._x=a*u*f-c*p*v,this._y=c*p*f-a*u*v,this._z=c*u*v+a*p*f,this._w=c*u*f+a*p*v;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],h=t[9],c=t[2],u=t[6],f=t[10],a=n+l+f;if(a>0){let p=.5/Math.sqrt(a+1);this._w=.25/p,this._x=(u-h)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(u-h)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(h+u)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+s*c-r*h,this._y=s*u+o*h+r*l-n*c,this._z=r*u+o*c+n*h-s*l,this._w=o*u-n*l-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let h=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);h=Math.sin(h*c)/u,t=Math.sin(t*c)/u,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,h=e.w,c=2*(o*s-l*n),u=2*(l*t-r*s),f=2*(r*n-o*t);return this.x=t+h*c+o*f-l*u,this.y=n+h*u+l*c-r*f,this.z=s+h*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*o-n*h,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new V,qf=new mn,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,h,c)}set(e,t,n,s,r,o,l,h,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],h=n[6],c=n[1],u=n[4],f=n[7],a=n[2],p=n[5],v=n[8],y=s[0],d=s[3],m=s[6],x=s[1],b=s[4],_=s[7],w=s[2],M=s[5],g=s[8];return r[0]=o*y+l*x+h*w,r[3]=o*d+l*b+h*M,r[6]=o*m+l*_+h*g,r[1]=c*y+u*x+f*w,r[4]=c*d+u*b+f*M,r[7]=c*m+u*_+f*g,r[2]=a*y+p*x+v*w,r[5]=a*d+p*b+v*M,r[8]=a*m+p*_+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8],f=u*o-l*c,a=l*h-u*r,p=c*r-o*h,v=t*f+n*a+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(l*n-s*o)*y,e[3]=a*y,e[4]=(u*t-s*h)*y,e[5]=(s*r-l*t)*y,e[6]=p*y,e[7]=(n*h-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*l)+o+e,-s*c,s*h,-s*(-c*o+h*l)+l+t,0,0,1),this}scale(e,t){return Xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return Xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return Xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new ot,Xf=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v1(){let i={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jo]:{primaries:e,whitePoint:n,transfer:Jo,toXYZ:Xf,fromXYZ:Yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Xf,fromXYZ:Yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),i}var _t=v1();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Br,Ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Br===void 0&&(Br=Ko("canvas")),Br.width=e.width,Br.height=e.height;let s=Br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xs(t[n]/255)*255):t[n]=xs(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x1=0,ro=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Eh(s[o].image)):r.push(Eh(s[o]))}else r=Eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var y1=0,Ch=new V,en=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=pt,o=Yt,l=Zt,h=Fn,c=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Qs(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bt:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bt:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=pu;en.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],u=h[4],f=h[8],a=h[1],p=h[5],v=h[9],y=h[2],d=h[6],m=h[10];if(Math.abs(u-a)<.01&&Math.abs(f-y)<.01&&Math.abs(v-d)<.01){if(Math.abs(u+a)<.1&&Math.abs(f+y)<.1&&Math.abs(v+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(p+1)/2,w=(m+1)/2,M=(u+a)/4,g=(f+y)/4,S=(v+d)/4;return b>_&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=g/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-v)*(d-v)+(f-y)*(f-y)+(a-u)*(a-u));return Math.abs(x)<.001&&(x=1),this.x=(d-v)/x,this.y=(f-y)/x,this.z=(a-u)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,h,c,u,f,a,p,v,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,h,c,u,f,a,p,v,y,d)}set(e,t,n,s,r,o,l,h,c,u,f,a,p,v,y,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=h,m[2]=c,m[6]=u,m[10]=f,m[14]=a,m[3]=p,m[7]=v,m[11]=y,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let a=o*u,p=o*f,v=l*u,y=l*f;t[0]=h*u,t[4]=-h*f,t[8]=c,t[1]=p+v*c,t[5]=a-y*c,t[9]=-l*h,t[2]=y-a*c,t[6]=v+p*c,t[10]=o*h}else if(e.order==="YXZ"){let a=h*u,p=h*f,v=c*u,y=c*f;t[0]=a+y*l,t[4]=v*l-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-l,t[2]=p*l-v,t[6]=y+a*l,t[10]=o*h}else if(e.order==="ZXY"){let a=h*u,p=h*f,v=c*u,y=c*f;t[0]=a-y*l,t[4]=-o*f,t[8]=v+p*l,t[1]=p+v*l,t[5]=o*u,t[9]=y-a*l,t[2]=-o*c,t[6]=l,t[10]=o*h}else if(e.order==="ZYX"){let a=o*u,p=o*f,v=l*u,y=l*f;t[0]=h*u,t[4]=v*c-p,t[8]=a*c+y,t[1]=h*f,t[5]=y*c+a,t[9]=p*c-v,t[2]=-c,t[6]=l*h,t[10]=o*h}else if(e.order==="YZX"){let a=o*h,p=o*c,v=l*h,y=l*c;t[0]=h*u,t[4]=y-a*f,t[8]=v*f+p,t[1]=f,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*f+v,t[10]=a-y*f}else if(e.order==="XZY"){let a=o*h,p=o*c,v=l*h,y=l*c;t[0]=h*u,t[4]=-f,t[8]=c*u,t[1]=a*f+y,t[5]=o*u,t[9]=p*f-v,t[2]=v*f-p,t[6]=l*u,t[10]=y*f+a}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_1,e,b1)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Vs.crossVectors(n,ni),Vs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Vs.crossVectors(n,ni)),Vs.normalize(),el.crossVectors(ni,Vs),s[0]=Vs.x,s[4]=el.x,s[8]=ni.x,s[1]=Vs.y,s[5]=el.y,s[9]=ni.y,s[2]=Vs.z,s[6]=el.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],h=n[8],c=n[12],u=n[1],f=n[5],a=n[9],p=n[13],v=n[2],y=n[6],d=n[10],m=n[14],x=n[3],b=n[7],_=n[11],w=n[15],M=s[0],g=s[4],S=s[8],T=s[12],A=s[1],E=s[5],I=s[9],R=s[13],C=s[2],P=s[6],F=s[10],N=s[14],O=s[3],D=s[7],B=s[11],q=s[15];return r[0]=o*M+l*A+h*C+c*O,r[4]=o*g+l*E+h*P+c*D,r[8]=o*S+l*I+h*F+c*B,r[12]=o*T+l*R+h*N+c*q,r[1]=u*M+f*A+a*C+p*O,r[5]=u*g+f*E+a*P+p*D,r[9]=u*S+f*I+a*F+p*B,r[13]=u*T+f*R+a*N+p*q,r[2]=v*M+y*A+d*C+m*O,r[6]=v*g+y*E+d*P+m*D,r[10]=v*S+y*I+d*F+m*B,r[14]=v*T+y*R+d*N+m*q,r[3]=x*M+b*A+_*C+w*O,r[7]=x*g+b*E+_*P+w*D,r[11]=x*S+b*I+_*F+w*B,r[15]=x*T+b*R+_*N+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],h=e[9],c=e[13],u=e[2],f=e[6],a=e[10],p=e[14],v=e[3],y=e[7],d=e[11],m=e[15],x=h*p-c*a,b=l*p-c*f,_=l*a-h*f,w=o*p-c*u,M=o*a-h*u,g=o*f-l*u;return t*(y*x-d*b+m*_)-n*(v*x-d*w+m*M)+s*(v*b-y*w+m*g)-r*(v*_-y*M+d*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(r*u-l*h)+s*(r*c-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8],f=e[9],a=e[10],p=e[11],v=e[12],y=e[13],d=e[14],m=e[15],x=t*l-n*o,b=t*h-s*o,_=t*c-r*o,w=n*h-s*l,M=n*c-r*l,g=s*c-r*h,S=u*y-f*v,T=u*d-a*v,A=u*m-p*v,E=f*d-a*y,I=f*m-p*y,R=a*m-p*d,C=x*R-b*I+_*E+w*A-M*T+g*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=(l*R-h*I+c*E)*P,e[1]=(s*I-n*R-r*E)*P,e[2]=(y*g-d*M+m*w)*P,e[3]=(a*M-f*g-p*w)*P,e[4]=(h*A-o*R-c*T)*P,e[5]=(t*R-s*A+r*T)*P,e[6]=(d*_-v*g-m*b)*P,e[7]=(u*g-a*_+p*b)*P,e[8]=(o*I-l*A+c*S)*P,e[9]=(n*A-t*I-r*S)*P,e[10]=(v*M-y*_+m*x)*P,e[11]=(f*_-u*M-p*x)*P,e[12]=(l*T-o*E-h*S)*P,e[13]=(t*E-n*T+s*S)*P,e[14]=(y*b-v*w-d*x)*P,e[15]=(u*w-f*b+a*x)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,h=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*h,c*h+s*l,0,c*l+s*h,u*l+n,u*h-s*o,0,c*h-s*l,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,h=t._w,c=r+r,u=o+o,f=l+l,a=r*c,p=r*u,v=r*f,y=o*u,d=o*f,m=l*f,x=h*c,b=h*u,_=h*f,w=n.x,M=n.y,g=n.z;return s[0]=(1-(y+m))*w,s[1]=(p+_)*w,s[2]=(v-b)*w,s[3]=0,s[4]=(p-_)*M,s[5]=(1-(a+m))*M,s[6]=(d+x)*M,s[7]=0,s[8]=(v+b)*g,s[9]=(d-x)*g,s[10]=(1-(a+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),l=Vr.set(s[4],s[5],s[6]).length(),h=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,u=1/l,f=1/h;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=f,Ei.elements[9]*=f,Ei.elements[10]*=f,t.setFromRotationMatrix(Ei),n.x=o,n.y=l,n.z=h,this}makePerspective(e,t,n,s,r,o,l=di,h=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),a=(t+e)/(t-e),p=(n+s)/(n-s),v,y;if(h)v=r/(o-r),y=o*r/(o-r);else if(l===di)v=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===no)v=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=a,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=di,h=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),a=-(t+e)/(t-e),p=-(n+s)/(n-s),v,y;if(h)v=1/(o-r),y=o/(o-r);else if(l===di)v=-2/(o-r),y=-(o+r)/(o-r);else if(l===no)v=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=a,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new V,Ei=new at,_1=new V(0,0,0),b1=new V(1,1,1),Vs=new V,el=new V,ni=new V,Zf=new at,$f=new mn,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],h=s[1],c=s[5],u=s[9],f=s[2],a=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(a,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(a,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(a,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w1=0,jf=new V,Gr=new mn,fs=new at,tl=new V,Bo=new V,M1=new V,S1=new mn,Jf=new V(1,0,0),Kf=new V(0,1,0),Qf=new V(0,0,1),ed={type:"added"},T1={type:"removed"},Hr={type:"childadded",child:null},Rh={type:"childremoved",child:null},rn=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new mi,n=new mn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new ot}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tl.copy(e):tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Bo,tl,this.up):fs.lookAt(tl,Bo,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(fs),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T1),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,M1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,S1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let f=h[c];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){let l=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),a=o(e.skeletons),p=o(e.animations),v=o(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),a.length>0&&(n.skeletons=a),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(l){let h=[];for(let c in l){let u=l[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new V(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},A1={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,n),m=this._getHandJoint(c,y);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],a=u.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&a>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&a<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},nl={h:0,s:0,l:0};function Ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Tu(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ih(o,r,e+1/3),this.g=Ih(o,r,e),this.b=Ih(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=si){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return _t.workingToColorSpace(Dn.copy(this),e),Math.round(dt(Dn.r*255,0,255))*65536+Math.round(dt(Dn.g*255,0,255))*256+Math.round(dt(Dn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),h,c,u=(l+o)/2;if(l===o)h=0,c=0;else{let f=o-l;switch(c=u<=.5?f/(o+l):f/(2-o-l),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=si){_t.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gs),this.setHSL(Gs.h+e,Gs.s+t,Gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gs),e.getHSL(nl);let n=Zo(Gs.h,nl.h,t),s=Zo(Gs.s,nl.s,t),r=Zo(Gs.l,nl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new je;je.NAMES=Jd;var na=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var lo=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new V,ds=new V,Ph=new V,ps=new V,Wr=new V,qr=new V,td=new V,Lh=new V,Dh=new V,Fh=new V,zh=new Ze,Nh=new Ze,kh=new Ze,Xs=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),ds.subVectors(n,t),Ph.subVectors(e,t);let o=Ci.dot(Ci),l=Ci.dot(ds),h=Ci.dot(Ph),c=ds.dot(ds),u=ds.dot(Ph),f=o*c-l*l;if(f===0)return r.set(0,0,0),null;let a=1/f,p=(c*h-l*u)*a,v=(o*u-l*h)*a;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,o,l,h){return this.getBarycoord(e,t,n,s,ps)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ps.x),h.addScaledVector(o,ps.y),h.addScaledVector(l,ps.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return zh.setScalar(0),Nh.setScalar(0),kh.setScalar(0),zh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,n),kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zh,r.x),o.addScaledVector(Nh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),ds.subVectors(e,t),Ci.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ci.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Wr.subVectors(s,n),qr.subVectors(r,n),Lh.subVectors(e,n);let h=Wr.dot(Lh),c=qr.dot(Lh);if(h<=0&&c<=0)return t.copy(n);Dh.subVectors(e,s);let u=Wr.dot(Dh),f=qr.dot(Dh);if(u>=0&&f<=u)return t.copy(s);let a=h*f-u*c;if(a<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),t.copy(n).addScaledVector(Wr,o);Fh.subVectors(e,r);let p=Wr.dot(Fh),v=qr.dot(Fh);if(v>=0&&p<=v)return t.copy(r);let y=p*c-h*v;if(y<=0&&c>=0&&v<=0)return l=c/(c-v),t.copy(n).addScaledVector(qr,l);let d=u*v-p*f;if(d<=0&&f-u>=0&&p-v>=0)return td.subVectors(r,s),l=(f-u)/(f-u+(p-v)),t.copy(s).addScaledVector(td,l);let m=1/(d+y+a);return o=y*m,l=a*m,t.copy(n).addScaledVector(Wr,o).addScaledVector(qr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),sl.subVectors(this.max,Vo),Xr.subVectors(e.a,Vo),Yr.subVectors(e.b,Vo),Zr.subVectors(e.c,Vo),Hs.subVectors(Yr,Xr),Ws.subVectors(Zr,Yr),mr.subVectors(Xr,Zr);let t=[0,-Hs.z,Hs.y,0,-Ws.z,Ws.y,0,-mr.z,mr.y,Hs.z,0,-Hs.x,Ws.z,0,-Ws.x,mr.z,0,-mr.x,-Hs.y,Hs.x,0,-Ws.y,Ws.x,0,-mr.y,mr.x,0];return!Uh(t,Xr,Yr,Zr,sl)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,Xr,Yr,Zr,sl))?!1:(rl.crossVectors(Hs,Ws),t=[rl.x,rl.y,rl.z],Uh(t,Xr,Yr,Zr,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new V,new V,new V,new V,new V,new V,new V,new V],Ri=new V,il=new tn,Xr=new V,Yr=new V,Zr=new V,Hs=new V,Ws=new V,mr=new V,Vo=new V,sl=new V,rl=new V,gr=new V;function Uh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gr.fromArray(i,r);let l=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),h=e.dot(gr),c=t.dot(gr),u=n.dot(gr);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>l)return!1}return!0}var vs=E1();function E1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let h=0;h<256;++h){let c=h-127;c<-27?(n[h]=0,n[h|256]=32768,s[h]=24,s[h|256]=24):c<-14?(n[h]=1024>>-c-14,n[h|256]=1024>>-c-14|32768,s[h]=-c-1,s[h|256]=-c-1):c<=15?(n[h]=c+15<<10,n[h|256]=c+15<<10|32768,s[h]=13,s[h|256]=13):c<128?(n[h]=31744,n[h|256]=64512,s[h]=24,s[h|256]=24):(n[h]=31744,n[h|256]=64512,s[h]=13,s[h|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let h=1;h<1024;++h){let c=h<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[h]=c|u}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(l[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function C1(i){Math.abs(i)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),vs.floatView[0]=i;let e=vs.uint32View[0],t=e>>23&511;return vs.baseTable[t]+((e&8388607)>>vs.shiftTable[t])}function R1(i){let e=i>>10;return vs.uint32View[0]=vs.mantissaTable[vs.offsetTable[e]+(i&1023)]+vs.exponentTable[e],vs.floatView[0]}var ia=class{static toHalfFloat(e){return C1(e)}static fromHalfFloat(e){return R1(e)}},Qt=new V,ol=new tt,I1=0,Gt=class extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?Gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cu(e,this.array)}};var sa=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},P1=new tn,Go=new V,Oh=new V,ri=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):P1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Oh)),this.expandByPoint(Go.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},L1=0,fi=new at,Bh=new rn,$r=new V,ii=new tn,Ho=new tn,dn=new V,bt=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(e1(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Ho.setFromBufferAttribute(l),this.morphTargetsRelative?(dn.addVectors(ii.min,Ho.min),ii.expandByPoint(dn),dn.addVectors(ii.max,Ho.max),ii.expandByPoint(dn)):(ii.expandByPoint(Ho.min),ii.expandByPoint(Ho.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],h=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)dn.fromBufferAttribute(l,c),h&&($r.fromBufferAttribute(e,c),dn.add($r)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],h=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new V,h[T]=new V;let u=new V,f=new V,a=new V,p=new tt,v=new tt,y=new tt,d=new V,m=new V;function x(T,A,E){c[T]=c[A]=c[E]=1,u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),a.fromBufferAttribute(n,E),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,A),y.fromBufferAttribute(r,E),f.sub(u),a.sub(u),v.sub(p),y.sub(p);let I=1/(v.x*y.y-y.x*v.y);isFinite(I)&&(d.copy(f).multiplyScalar(y.y).addScaledVector(a,-v.y).multiplyScalar(I),m.copy(a).multiplyScalar(v.x).addScaledVector(f,-y.x).multiplyScalar(I),l[T].add(d),l[A].add(d),l[E].add(d),h[T].add(m),h[A].add(m),h[E].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,A=b.length;T<A;++T){let E=b[T],I=E.start,R=E.count;for(let C=I,P=I+R;C<P;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new V,w=new V,M=new V,g=new V;function S(T){M.fromBufferAttribute(s,T),g.copy(M);let A=l[T];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),w.crossVectors(g,A);let I=w.dot(h[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,I)}for(let T=0,A=n.count;T<A;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let a=0,p=n.count;a<p;a++)n.setXYZ(a,0,0,0);let s=new V,r=new V,o=new V,l=new V,h=new V,c=new V,u=new V,f=new V;if(e)for(let a=0,p=e.count;a<p;a+=3){let v=e.getX(a+0),y=e.getX(a+1),d=e.getX(a+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),c.fromBufferAttribute(n,d),l.add(u),h.add(u),c.add(u),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let a=0,p=t.count;a<p;a+=3)s.fromBufferAttribute(t,a+0),r.fromBufferAttribute(t,a+1),o.fromBufferAttribute(t,a+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(a+0,u.x,u.y,u.z),n.setXYZ(a+1,u.x,u.y,u.z),n.setXYZ(a+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(l,h){let c=l.array,u=l.itemSize,f=l.normalized,a=new c.constructor(h.length*u),p=0,v=0;for(let y=0,d=h.length;y<d;y++){l.isInterleavedBufferAttribute?p=h[y]*l.data.stride+l.offset:p=h[y]*u;for(let m=0;m<u;m++)a[v++]=c[p++]}return new Gt(a,u,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],c=e(h,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let h=[],c=r[l];for(let u=0,f=c.length;u<f;u++){let a=c[u],p=e(a,n);h.push(p)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,h=o.length;l<h;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let f=0,a=c.length;f<a;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let a=0,p=f.length;a<p;a++)u.push(f[a].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mu,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new V,Xt=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cu(e,this.data.array)}},Vh=new V,D1=new V,F1=new ot,Ii=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vh.subVectors(n,t).cross(D1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||F1.getNormalMatrix(e),s=this.coplanarPoint(Vh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},z1=0,Wi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Js,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let h=r[l];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new V,Gh=new V,al=new V,ll=new V,oa=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gh.copy(e).add(t).multiplyScalar(.5),al.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(Gh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(al),l=ll.dot(this.direction),h=-ll.dot(al),c=ll.lengthSq(),u=Math.abs(1-o*o),f,a,p,v;if(u>0)if(f=o*h-l,a=o*l-h,v=r*u,f>=0)if(a>=-v)if(a<=v){let y=1/u;f*=y,a*=y,p=f*(f+o*a+2*l)+a*(o*f+a+2*h)+c}else a=r,f=Math.max(0,-(o*a+l)),p=-f*f+a*(a+2*h)+c;else a=-r,f=Math.max(0,-(o*a+l)),p=-f*f+a*(a+2*h)+c;else a<=-v?(f=Math.max(0,-(-o*r+l)),a=f>0?-r:Math.min(Math.max(-r,-h),r),p=-f*f+a*(a+2*h)+c):a<=v?(f=0,a=Math.min(Math.max(-r,-h),r),p=a*(a+2*h)+c):(f=Math.max(0,-(o*r+l)),a=f>0?r:Math.min(Math.max(-r,-h),r),p=-f*f+a*(a+2*h)+c);else a=o>0?-r:r,f=Math.max(0,-(o*a+l)),p=-f*f+a*(a+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gh).addScaledVector(al,a),p}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,h=n+o;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,h,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,a=this.origin;return c>=0?(n=(e.min.x-a.x)*c,s=(e.max.x-a.x)*c):(n=(e.max.x-a.x)*c,s=(e.min.x-a.x)*c),u>=0?(r=(e.min.y-a.y)*u,o=(e.max.y-a.y)*u):(r=(e.max.y-a.y)*u,o=(e.min.y-a.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(e.min.z-a.z)*f,h=(e.max.z-a.z)*f):(l=(e.max.z-a.z)*f,h=(e.min.z-a.z)*f),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,h=l.x,c=l.y,u=l.z,f=e.x-o.x,a=e.y-o.y,p=e.z-o.z,v=t.x-o.x,y=t.y-o.y,d=t.z-o.z,m=n.x-o.x,x=n.y-o.y,b=n.z-o.z,_=Math.abs(h),w=Math.abs(c),M=Math.abs(u),g,S,T,A,E,I,R,C,P,F,N,O;if(_>=w&&_>=M?(T=h,I=f,P=v,O=m,h>=0?(g=c,S=u,A=a,E=p,R=y,C=d,F=x,N=b):(g=u,S=c,A=p,E=a,R=d,C=y,F=b,N=x)):w>=M?(T=c,I=a,P=y,O=x,c>=0?(g=u,S=h,A=p,E=f,R=d,C=v,F=b,N=m):(g=h,S=u,A=f,E=p,R=v,C=d,F=m,N=b)):(T=u,I=p,P=d,O=b,u>=0?(g=h,S=c,A=f,E=a,R=v,C=y,F=m,N=x):(g=c,S=h,A=a,E=f,R=y,C=v,F=x,N=m)),T===0)return null;let D=g/T,B=S/T,q=1/T,G=A-D*I,j=E-B*I,k=R-D*P,K=C-B*P,te=F-D*O,oe=N-B*O,se=te*K-oe*k,ge=G*oe-j*te,ne=k*j-K*G;if(s){if(se<0||ge<0||ne<0)return null}else if((se<0||ge<0||ne<0)&&(se>0||ge>0||ne>0))return null;let Q=se+ge+ne;if(Q===0)return null;let me=q*(se*I+ge*P+ne*O);return(Q>0?me<0:me>0)?null:this.at(me/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zl=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},id=new at,vr=new oa,cl=new ri,sd=new V,hl=new V,ul=new V,fl=new V,Hh=new V,dl=new V,rd=new V,pl=new V,Je=class extends rn{constructor(e=new bt,t=new zl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){dl.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=l[h],f=r[h];u!==0&&(Hh.fromBufferAttribute(f,e),o?dl.addScaledVector(Hh,u):dl.addScaledVector(Hh.sub(t),u))}t.add(dl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),vr.copy(e.ray).recast(e.near),!(cl.containsPoint(vr.origin)===!1&&(vr.intersectSphere(cl,sd)===null||vr.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(id.copy(r).invert(),vr.copy(e.ray).applyMatrix4(id),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,a=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,y=a.length;v<y;v++){let d=a[v],m=o[d.materialIndex],x=Math.max(d.start,p.start),b=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let _=x,w=b;_<w;_+=3){let M=l.getX(_),g=l.getX(_+1),S=l.getX(_+2);s=ml(this,m,e,n,c,u,f,M,g,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let d=v,m=y;d<m;d+=3){let x=l.getX(d),b=l.getX(d+1),_=l.getX(d+2);s=ml(this,o,e,n,c,u,f,x,b,_),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let v=0,y=a.length;v<y;v++){let d=a[v],m=o[d.materialIndex],x=Math.max(d.start,p.start),b=Math.min(h.count,Math.min(d.start+d.count,p.start+p.count));for(let _=x,w=b;_<w;_+=3){let M=_,g=_+1,S=_+2;s=ml(this,m,e,n,c,u,f,M,g,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(h.count,p.start+p.count);for(let d=v,m=y;d<m;d+=3){let x=d,b=d+1,_=d+2;s=ml(this,o,e,n,c,u,f,x,b,_),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function N1(i,e,t,n,s,r,o,l){let h;if(e.side===Hn?h=n.intersectTriangle(o,r,s,!0,l):h=n.intersectTriangle(s,r,o,e.side===Yi,l),h===null)return null;pl.copy(l),pl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pl);return c<t.near||c>t.far?null:{distance:c,point:pl.clone(),object:i}}function ml(i,e,t,n,s,r,o,l,h,c){i.getVertexPosition(l,hl),i.getVertexPosition(h,ul),i.getVertexPosition(c,fl);let u=N1(i,e,t,n,hl,ul,fl,rd);if(u){let f=new V;Xs.getBarycoord(rd,hl,ul,fl,f),s&&(u.uv=Xs.getInterpolatedAttribute(s,l,h,c,f,new tt)),r&&(u.uv1=Xs.getInterpolatedAttribute(r,l,h,c,f,new tt)),o&&(u.normal=Xs.getInterpolatedAttribute(o,l,h,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let a={a:l,b:h,c,normal:new V,materialIndex:0};Xs.getNormal(hl,ul,fl,a.normal),u.face=a,u.barycoord=f}return u}var Pt=class extends en{constructor(e=null,t=1,n=1,s,r,o,l,h,c=pn,u=pn,f,a){super(null,o,l,h,c,u,s,r,f,a),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new at,od=new at,gl=[],ad=new tn,k1=new at,Wo=new Je,qo=new ri,qi=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),ad.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),qo.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(n),e.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),od.multiplyMatrices(n,jr),Wo.matrixWorld=od,Wo.raycast(e,gl);for(let o=0,l=gl.length;o<l;o++){let h=gl[o];h.instanceId=r,h.object=this,t.push(h)}gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pt(new Float32Array(s*this.count),s,this.count,on,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xr=new ri,U1=new tt(.5,.5),vl=new V,Xi=class{constructor(e=new Ii,t=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],h=r[2],c=r[3],u=r[4],f=r[5],a=r[6],p=r[7],v=r[8],y=r[9],d=r[10],m=r[11],x=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,p-u,m-v,w-x).normalize(),s[1].setComponents(c+o,p+u,m+v,w+x).normalize(),s[2].setComponents(c+l,p+f,m+y,w+b).normalize(),s[3].setComponents(c-l,p-f,m-y,w-b).normalize(),n)s[4].setComponents(h,a,d,_).normalize(),s[5].setComponents(c-h,p-a,m-d,w-_).normalize();else if(s[4].setComponents(c-h,p-a,m-d,w-_).normalize(),t===di)s[5].setComponents(c+h,p+a,m+d,w+_).normalize();else if(t===no)s[5].setComponents(h,a,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=U1.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vl.x=s.normal.x>0?e.max.x:e.min.x,vl.y=s.normal.y>0?e.max.y:e.min.y,vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new at,Nl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var kl=class extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cd=new at,Kh=new oa,xl=new ri,yl=new V,aa=class extends rn{constructor(e=new bt,t=new kl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,e.ray.intersectsSphere(xl)===!1)return;cd.copy(s).invert(),Kh.copy(e.ray).applyMatrix4(cd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=n.index,f=n.attributes.position;if(c!==null){let a=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=a,y=p;v<y;v++){let d=c.getX(v);yl.fromBufferAttribute(f,d),hd(yl,d,h,s,e,t,this)}}else{let a=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=a,y=p;v<y;v++)yl.fromBufferAttribute(f,v),hd(yl,v,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function hd(i,e,t,n,s,r,o){let l=Kh.distanceSqToPoint(i);if(l<t){let h=new V;Kh.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var la=class extends en{constructor(e=[],t=br,n,s,r,o,l,h,c,u){super(e,t,n,s,r,o,l,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gn=class extends en{constructor(e,t,n=li,s,r,o,l=pn,h=pn,c,u=_s,f=1){if(u!==_s&&u!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let a={width:e,height:t,depth:f};super(a,s,r,o,l,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends Gn{constructor(e,t=li,n=br,s,r,o=pn,l=pn,h,c=_s){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,h,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},co=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],f=[],a=0,p=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2));function v(y,d,m,x,b,_,w,M,g,S,T){let A=_/g,E=w/S,I=_/2,R=w/2,C=M/2,P=g+1,F=S+1,N=0,O=0,D=new V;for(let B=0;B<F;B++){let q=B*E-R;for(let G=0;G<P;G++){let j=G*A-I;D[y]=j*x,D[d]=q*b,D[m]=C,c.push(D.x,D.y,D.z),D[y]=0,D[d]=0,D[m]=M>0?1:-1,u.push(D.x,D.y,D.z),f.push(G/g),f.push(1-B/S),N+=1}}for(let B=0;B<S;B++)for(let q=0;q<g;q++){let G=a+q+P*B,j=a+q+P*(B+1),k=a+(q+1)+P*(B+1),K=a+(q+1)+P*B;h.push(G,j,K),h.push(j,k,K),O+=6}l.addGroup(p,O,T),p+=O,a+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ul=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let b=new V,_=new V,w=new V;for(let M=0;M<t.length;M+=3)p(t[M+0],b),p(t[M+1],_),p(t[M+2],w),h(b,_,w,x)}function h(x,b,_,w){let M=w+1,g=[];for(let S=0;S<=M;S++){g[S]=[];let T=x.clone().lerp(_,S/M),A=b.clone().lerp(_,S/M),E=M-S;for(let I=0;I<=E;I++)I===0&&S===M?g[S][I]=T:g[S][I]=T.clone().lerp(A,I/E)}for(let S=0;S<M;S++)for(let T=0;T<2*(M-S)-1;T++){let A=Math.floor(T/2);T%2===0?(a(g[S][A+1]),a(g[S+1][A]),a(g[S][A])):(a(g[S][A+1]),a(g[S+1][A+1]),a(g[S+1][A]))}}function c(x){let b=new V;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(x),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let x=new V;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let _=d(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(_,1-w)}v(),f()}function f(){for(let x=0;x<o.length;x+=6){let b=o[x+0],_=o[x+2],w=o[x+4],M=Math.max(b,_,w),g=Math.min(b,_,w);M>.9&&g<.1&&(b<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function a(x){r.push(x.x,x.y,x.z)}function p(x,b){let _=x*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function v(){let x=new V,b=new V,_=new V,w=new V,M=new tt,g=new tt,S=new tt;for(let T=0,A=0;T<r.length;T+=9,A+=6){x.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),M.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(x).add(b).add(_).divideScalar(3);let E=d(w);y(M,A+0,x,E),y(g,A+2,b,E),y(S,A+4,_,E)}}function y(x,b,_,w){w<0&&x.x===1&&(o[b]=x.x-1),_.x===0&&_.z===0&&(o[b]=w/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ol=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,h=r-1,c;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],a=n[s+1]-u,p=(o-u)/a;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),h=t||(o.isVector2?new tt:new V);return h.copy(l).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],l=new V,h=new at;for(let p=0;p<=e;p++){let v=p/e;s[p]=this.getTangentAt(v,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),a=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),a<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let v=Math.acos(dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(l,v))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(h.makeRotationAxis(s[v],p*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Ru(){let i=0,e=0,t=0,n=0;function s(r,o,l,h){i=r,e=l,t=-3*r+3*o-2*l-h,n=2*r-2*o+l+h}return{initCatmullRom:function(r,o,l,h,c){s(o,l,c*(l-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,l,h,c,u,f){let a=(o-r)/c-(l-r)/(c+u)+(l-o)/u,p=(l-o)/u-(h-o)/(u+f)+(h-l)/f;a*=u,p*=u,s(o,l,a,p)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var ud=new V,fd=new V,Wh=new Ru,qh=new Ru,Xh=new Ru,bs=class extends Ol{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),h=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(fd.subVectors(s[0],s[1]).add(s[0]),c=fd);let f=s[l%r],a=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(a),p),d=Math.pow(a.distanceToSquared(u),p);y<1e-4&&(y=1),v<1e-4&&(v=y),d<1e-4&&(d=y),Wh.initNonuniformCatmullRom(c.x,f.x,a.x,u.x,v,y,d),qh.initNonuniformCatmullRom(c.y,f.y,a.y,u.y,v,y,d),Xh.initNonuniformCatmullRom(c.z,f.z,a.z,u.z,v,y,d)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,f.x,a.x,u.x,this.tension),qh.initCatmullRom(c.y,f.y,a.y,u.y,this.tension),Xh.initCatmullRom(c.z,f.z,a.z,u.z,this.tension));return n.set(Wh.calc(h),qh.calc(h),Xh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var ua=class i extends Ul{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Mt=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),h=Math.floor(s),c=l+1,u=h+1,f=e/l,a=t/h,p=[],v=[],y=[],d=[];for(let m=0;m<u;m++){let x=m*a-o;for(let b=0;b<c;b++){let _=b*f-r;v.push(_,-x,0),y.push(0,0,1),d.push(b/l),d.push(1-m/h)}}for(let m=0;m<h;m++)for(let x=0;x<l;x++){let b=x+c*m,_=x+c*(m+1),w=x+1+c*(m+1),M=x+1+c*m;p.push(b,_,M),p.push(_,w,M)}this.setIndex(p),this.setAttribute("position",new rt(v,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dd(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nn(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Kd={clone:Mr,merge:Nn},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=V1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=O1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bl=class extends Ke{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fa=class extends Wi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new je(16777215),this.specular=new je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var da=class extends Wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vl=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gl=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _l(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends Zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],h=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case jh:r=e,l=2*t-n;break;case Jh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case jh:o=e,h=2*n-t;break;case Jh:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=this._offsetPrev,f=this._offsetNext,a=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),y=v*v,d=y*v,m=-a*d+2*a*y-a*v,x=(1+a)*d+(-1.5-2*a)*y+(-.5+a)*v+1,b=(-1-p)*d+(1.5+p)*y+.5*v,_=p*d-p*y;for(let w=0;w!==l;++w)r[w]=m*o[u+w]+x*o[c+w]+b*o[h+w]+_*o[f+w];return r}},Wl=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=(n-t)/(s-t),f=1-u;for(let a=0;a!==l;++a)r[a]=o[c+a]*f+o[h+a]*u;return r}},ql=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xl=class extends Zs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(s-t),y=1-v;for(let d=0;d!==l;++d)r[d]=o[c+d]*y+o[h+d]*v;return r}let a=l*2,p=e-1;for(let v=0;v!==l;++v){let y=o[c+v],d=o[h+v],m=p*a+v*2,x=f[m],b=f[m+1],_=e*a+v*2,w=u[_],M=u[_+1],g=H1(n,t,x,w,s);r[v]=Qd(g,y,b,M,d)}return r}};function Qd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function G1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function H1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=Qd(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let h=G1(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_l(e.settings)&&(n.settings={inTangents:Jr(e.settings.inTangents,Array),outTangents:Jr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $o:t=this.InterpolantFactoryMethodDiscrete;break;case Pl:t=this.InterpolantFactoryMethodLinear;break;case Ml:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_l(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_l(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){st("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(o!==null&&o>h){st("KeyframeTrack: Out of order keys.",this,l,h,o),e=!1;break}o=h}if(s!==void 0&&t1(s))for(let l=0,h=s.length;l!==h;++l){let c=s[l];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=e.length-1,o=1;for(let l=1;l<r;++l){let h=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)h=!0;else{let f=l*n,a=f-n,p=f+n;for(let v=0;v!==n;++v){let y=t[f+v];if(y!==t[a+v]||y!==t[p+v]){h=!0;break}}}if(h){if(l!==o){e[o]=e[l];let f=l*n,a=o*n;for(let p=0;p!==n;++p)t[a+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Pl;var $s=class extends ai{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=$o;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Zl.prototype.ValueTypeName="number";var $l=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)mn.slerpFlat(r,0,o,c-l,o,c,h);return r}},pa=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends ai{constructor(e,t,n){super(e,t,n)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=$o;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};jl.prototype.ValueTypeName="vector";var Jl=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,a=c.length;f<a;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new Jl,Kl=class{constructor(e){this.manager=e!==void 0?e:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ga=class extends ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yh=new at,gd=new V,vd=new V,Ql=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===no||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bl=new V,wl=new mn,Vi=new V,va=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bl,wl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,wl,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bl,wl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,wl,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qs=new V,xd=new tt,yd=new tt,Mn=class extends va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,xd,yd),t.subVectors(yd,xd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ws=class extends va{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,h=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qh=class extends Ql{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var kt=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Kr=-90,Qr=1,ho=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Kr,Qr,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Kr,Qr,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Kr,Qr,e,t);o.layers=this.layers,this.add(o);let l=new Mn(Kr,Qr,e,t);l.layers=this.layers,this.add(l);let h=new Mn(Kr,Qr,e,t);h.layers=this.layers,this.add(h);let c=new Mn(Kr,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,h]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,h,c,u]=this.children,f=e.getRenderTarget(),a=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,a,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ec=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",W1=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",q1="[^"+Pu.replace("\\.","")+"]",X1=/((?:WC+[\/:])*)/.source.replace("WC",Lu),Y1=/(WCOD+)?/.source.replace("WCOD",q1),Z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),$1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),j1=new RegExp("^"+X1+Y1+Z1+$1+"$"),J1=["material","materials","bones","map"],eu=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W1,"")}static parseTrackName(e){let t=j1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=eu;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var Sn=class extends Fl{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var tu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Du(i,e,t,n){let s=K1(n);switch(t){case yu:return i*e;case on:return i*e/s.components*s.byteLength;case cc:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case hc:return i*e*2/s.components*s.byteLength;case _u:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case uc:return i*e*4/s.components*s.byteLength;case wa:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:case mc:return Math.max(i,16)*Math.max(e,8)/4;case fc:case pc:return Math.max(i,8)*Math.max(e,8)/2;case gc:case vc:case yc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xc:case Aa:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nc:case kc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ea:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K1(i){switch(i){case Fn:case mu:return{byteLength:1,components:1};case go:case gu:case Tn:return{byteLength:2,components:1};case ac:case lc:return{byteLength:2,components:4};case li:case oc:case zn:return{byteLength:4,components:1};case vu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function eg(i){let e=new WeakMap;function t(l,h){let c=l.array,u=l.usage,f=c.byteLength,a=i.createBuffer();i.bindBuffer(h,a),i.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:a,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,v)=>p.start-v.start);let a=0;for(let p=1;p<f.length;p++){let v=f[a],y=f[p];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++a,f[a]=y)}f.length=a+1;for(let p=0,v=f.length;p<v;p++){let y=f[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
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
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pg=`#ifdef USE_IRIDESCENCE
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
#endif`,mg=`#ifdef USE_BUMPMAP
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sg=`#define PI 3.141592653589793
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
} // validated`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,Qg=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hv=`#if defined( USE_POINTS_UV )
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
#endif`,uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pv=`#if defined( USE_MORPHCOLORS )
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
#endif`,mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`#ifdef USE_MORPHTARGETS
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
#endif`,vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mv=`#ifdef USE_NORMALMAP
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
#endif`,Sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ov=`float getShadowMask() {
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
}`,Bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform float backgroundBlurriness;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,lx=`#define DISTANCE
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
}`,cx=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,_x=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:tg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:og,aomap_fragment:ag,aomap_pars_fragment:lg,batching_pars_vertex:cg,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:fg,bsdfs:dg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:yg,color_fragment:_g,color_pars_fragment:bg,color_pars_vertex:wg,color_vertex:Mg,common:Sg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Eg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Rg,colorspace_fragment:Ig,colorspace_pars_fragment:Pg,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Fg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Xg,envmap_vertex:Ng,fog_vertex:kg,fog_pars_vertex:Ug,fog_fragment:Og,fog_pars_fragment:Bg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Gg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Wg,lights_pars_begin:qg,lights_toon_fragment:Yg,lights_toon_pars_fragment:Zg,lights_phong_fragment:$g,lights_phong_pars_fragment:jg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Qg,lights_fragment_maps:ev,lights_fragment_end:tv,lightprobes_pars_fragment:nv,logdepthbuf_fragment:iv,logdepthbuf_pars_fragment:sv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:ov,map_fragment:av,map_pars_fragment:lv,map_particle_fragment:cv,map_particle_pars_fragment:hv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:fv,morphinstance_vertex:dv,morphcolor_vertex:pv,morphnormal_vertex:mv,morphtarget_pars_vertex:gv,morphtarget_vertex:vv,normal_fragment_begin:xv,normal_fragment_maps:yv,normal_pars_fragment:_v,normal_pars_vertex:bv,normal_vertex:wv,normalmap_pars_fragment:Mv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:Ev,opaque_fragment:Cv,packing:Rv,premultiplied_alpha_fragment:Iv,project_vertex:Pv,dithering_fragment:Lv,dithering_pars_fragment:Dv,roughnessmap_fragment:Fv,roughnessmap_pars_fragment:zv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:kv,shadowmap_vertex:Uv,shadowmask_pars_fragment:Ov,skinbase_vertex:Bv,skinning_pars_vertex:Vv,skinning_vertex:Gv,skinnormal_vertex:Hv,specularmap_fragment:Wv,specularmap_pars_fragment:qv,tonemapping_fragment:Xv,tonemapping_pars_fragment:Yv,transmission_fragment:Zv,transmission_pars_fragment:$v,uv_pars_fragment:jv,uv_pars_vertex:Jv,uv_vertex:Kv,worldpos_vertex:Qv,background_vert:ex,background_frag:tx,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ox,depth_frag:ax,distance_vert:lx,distance_frag:cx,equirect_vert:hx,equirect_frag:ux,linedashed_vert:fx,linedashed_frag:dx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:vx,meshmatcap_vert:xx,meshmatcap_frag:yx,meshnormal_vert:_x,meshnormal_frag:bx,meshphong_vert:wx,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Ex,points_vert:Cx,points_frag:Rx,shadow_vert:Ix,shadow_frag:Px,sprite_vert:Lx,sprite_frag:Dx},Oe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ki={basic:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Nn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Nn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Nn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Nn([Oe.points,Oe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Nn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Nn([Oe.common,Oe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Nn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Nn([Oe.sprite,Oe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Nn([Oe.common,Oe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Nn([Oe.lights,Oe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ki.physical={uniforms:Nn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Hc={r:0,b:0,g:0},Fx=new at,Mp=new ot;Mp.set(-1,0,0,0,1,0,0,0,1);function zx(i,e,t,n,s,r){let o=new je(0),l=s===!0?0:1,h,c,u=null,f=0,a=null;function p(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let _=x.backgroundBlurriness>0;b=e.get(b,_)}return b}function v(x){let b=!1,_=p(x);_===null?d(o,l):_&&_.isColor&&(d(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,b){let _=p(b);_&&_.isCubeTexture?(c===void 0&&(c=new Je(new co(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Mr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==At,(u!==_||f!==_.version||a!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,a=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Je(new Mt(2,2),new Ke({name:"BackgroundMaterial",uniforms:Mr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=_t.getTransfer(_.colorSpace)!==At,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||a!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,a=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function d(x,b){x.getRGB(Hc,Iu(i)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:v,addToRenderList:y,dispose:m}}function Nx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=a(null),r=s,o=!1;function l(E,I,R,C,P){let F=!1,N=f(E,C,R,I);r!==N&&(r=N,c(r.object)),F=p(E,C,R,P),F&&v(E,C,R,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(E,I,R,C),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function h(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,I,R,C){let P=C.wireframe===!0,F=n[I.id];F===void 0&&(F={},n[I.id]=F);let N=E.isInstancedMesh===!0?E.id:0,O=F[N];O===void 0&&(O={},F[N]=O);let D=O[R.id];D===void 0&&(D={},O[R.id]=D);let B=D[P];return B===void 0&&(B=a(h()),D[P]=B),B}function a(E){let I=[],R=[],C=[];for(let P=0;P<t;P++)I[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:C,object:E,attributes:{},index:null}}function p(E,I,R,C){let P=r.attributes,F=I.attributes,N=0,O=R.getAttributes();for(let D in O)if(O[D].location>=0){let q=P[D],G=F[D];if(G===void 0&&(D==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),D==="instanceColor"&&E.instanceColor&&(G=E.instanceColor)),q===void 0||q.attribute!==G||G&&q.data!==G.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function v(E,I,R,C){let P={},F=I.attributes,N=0,O=R.getAttributes();for(let D in O)if(O[D].location>=0){let q=F[D];q===void 0&&(D==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),D==="instanceColor"&&E.instanceColor&&(q=E.instanceColor));let G={};G.attribute=q,q&&q.data&&(G.data=q.data),P[D]=G,N++}r.attributes=P,r.attributesNum=N,r.index=C}function y(){let E=r.newAttributes;for(let I=0,R=E.length;I<R;I++)E[I]=0}function d(E){m(E,0)}function m(E,I){let R=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;R[E]=1,C[E]===0&&(i.enableVertexAttribArray(E),C[E]=1),P[E]!==I&&(i.vertexAttribDivisor(E,I),P[E]=I)}function x(){let E=r.newAttributes,I=r.enabledAttributes;for(let R=0,C=I.length;R<C;R++)I[R]!==E[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function b(E,I,R,C,P,F,N){N===!0?i.vertexAttribIPointer(E,I,R,P,F):i.vertexAttribPointer(E,I,R,C,P,F)}function _(E,I,R,C){y();let P=C.attributes,F=R.getAttributes(),N=I.defaultAttributeValues;for(let O in F){let D=F[O];if(D.location>=0){let B=P[O];if(B===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(B=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(B=E.instanceColor)),B!==void 0){let q=B.normalized,G=B.itemSize,j=e.get(B);if(j===void 0)continue;let k=j.buffer,K=j.type,te=j.bytesPerElement,oe=K===i.INT||K===i.UNSIGNED_INT||B.gpuType===oc;if(B.isInterleavedBufferAttribute){let se=B.data,ge=se.isInterleavedBuffer===!0?se.stride:se.itemSize,ne=B.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q,se.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Q=0;Q<D.locationSize;Q++)d(D.location+Q);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Q=0;Q<D.locationSize;Q++)b(D.location+Q,G/D.locationSize,K,q,ge*te,(ne+G/D.locationSize*Q)*te,oe)}else{if(B.isInstancedBufferAttribute){for(let se=0;se<D.locationSize;se++)m(D.location+se,B.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let se=0;se<D.locationSize;se++)d(D.location+se);i.bindBuffer(i.ARRAY_BUFFER,k);for(let se=0;se<D.locationSize;se++)b(D.location+se,G/D.locationSize,K,q,G*te,G/D.locationSize*se*te,oe)}}else if(N!==void 0){let q=N[O];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(D.location,q);break;case 3:i.vertexAttrib3fv(D.location,q);break;case 4:i.vertexAttrib4fv(D.location,q);break;default:i.vertexAttrib1fv(D.location,q)}}}}x()}function w(){T();for(let E in n){let I=n[E];for(let R in I){let C=I[R];for(let P in C){let F=C[P];for(let N in F)u(F[N].object),delete F[N];delete C[P]}}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let R in I){let C=I[R];for(let P in C){let F=C[P];for(let N in F)u(F[N].object),delete F[N];delete C[P]}}delete n[E.id]}function g(E){for(let I in n){let R=n[I];for(let C in R){let P=R[C];if(P[E.id]===void 0)continue;let F=P[E.id];for(let N in F)u(F[N].object),delete F[N];delete P[E.id]}}}function S(E){for(let I in n){let R=n[I],C=E.isInstancedMesh===!0?E.id:0,P=R[C];if(P!==void 0){for(let F in P){let N=P[F];for(let O in N)u(N[O].object),delete N[O];delete P[F]}delete R[C],Object.keys(R).length===0&&delete n[I]}}}function T(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:d,disableUnusedAttributes:x}}function kx(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function l(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let a=0;for(let p=0;p<u;p++)a+=c[p];t.update(a,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Ux(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Zt&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let S=g===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Fn&&g!==zn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=h(c);u!==c&&(it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),a=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:a,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:M}}function Ox(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ii,l=new ot,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,a){let p=f.length!==0||a||n!==0||s;return s=a,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,a){t=u(f,a,0)},this.setState=function(f,a,p){let v=f.clippingPlanes,y=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||v===null||v.length===0||r&&!d)r?u(null):c();else{let x=r?0:n,b=x*4,_=m.clippingState||null;h.value=_,_=u(v,a,b,p);for(let w=0;w!==b;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,a,p,v){let y=f!==null?f.length:0,d=null;if(y!==0){if(d=h.value,v!==!0||d===null){let m=p+y*4,x=a.matrixWorldInverse;l.getNormalMatrix(x),(d===null||d.length<m)&&(d=new Float32Array(m));for(let b=0,_=p;b!==y;++b,_+=4)o.copy(f[b]).applyMatrix4(x,l),o.normal.toArray(d,_),d[_+3]=o.constant}h.value=d,h.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var La=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new co(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:yr});r.uniforms.tEquirect.value=t;let o=new Je(s,r),l=t.minFilter;return t.minFilter===Yt&&(t.minFilter=pt),new ho(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},tp=256,Bx=3,Vx=20,Sp=256,Tp=16,Gx=3,Hx=new V,Wx=new je,qc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ho(1,10,null),this._boxMesh=new Je(new co(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=Hx}=r,h=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,a=h.autoClearColor,p=h.autoClearDepth,v=h.autoClearStencil,y=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,y===null&&(e.background=h.getClearColor(Wx));let d=new ho(n,s,u);return d.position.copy(l),d.update(h,e),h.autoClear=f,h.autoClearColor=a,h.autoClearDepth=p,h.autoClearStencil=v,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tp,Au(e))}_fromTexture(e,t){e.mapping===br||e.mapping===mo?this._setSize(e.image.length===0?tp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=np(e,!1,!1),n=Math.log2(e)-Bx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=np(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===br||e.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qx(),this._integrationMaterial=Xx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Gx)r.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{let h=l>0?Math.log2(t)+.5*Math.log2(6/(Sp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function np(i,e,t){return new La(i,{minFilter:Yt,generateMipmaps:e,type:Tn,colorSpace:jo,depthBuffer:t})}function Da(i,e,t){return new Ke({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Hn,blending:yr,depthTest:!1,depthWrite:!1})}function qx(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function Xx(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function Yx(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function ip(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,p=!1){return a==null?null:p?o(a):r(a)}function r(a){if(a&&a.isTexture){let p=a.mapping;if(p===ic||p===sc)if(e.has(a)){let v=e.get(a).texture;return l(v,a.mapping)}else{let v=a.image;if(v&&v.height>0){let y=new La(v.height);return y.fromEquirectangularTexture(i,a),e.set(a,y),a.addEventListener("dispose",c),l(y.texture,a.mapping)}else return null}}return a}function o(a){if(a&&a.isTexture&&a.isPMREMTexture!==!0){let p=a.mapping,v=p===ic||p===sc,y=p===br||p===mo;if(v||y){let d=t.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return n===null&&(n=new qc(i)),d=v?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let x=a.image;return v&&x&&x.height>0||y&&x&&h(x)?(n===null&&(n=new qc(i)),d=v?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",u),d.texture):null}}}return a}function l(a,p){return p===ic?a.mapping=br:p===sc&&(a.mapping=mo),a}function h(a){let p=0,v=6;for(let y=0;y<v;y++)a[y]!==void 0&&p++;return p===v}function c(a){let p=a.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(a){let p=a.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function $x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xo("WebGLRenderer: "+n+" extension not supported."),s}}}function jx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function l(v){h(v.target)}function h(v){v.index!==null&&e.remove(v.index);for(let d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",l),delete s[v.id],o.unregister(v);let y=r.get(v);y&&(e.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(v){let y=v.attributes;for(let d in y)e.update(y[d],i.ARRAY_BUFFER)}function f(v){let y=v.index,d=v.attributes.position,m=0;if(d===void 0)return;let x=y!==null?y.array.length:d.array.length/3-1,b=d.count>=65535?ra:sa,_=new b(Math.ceil(x/3)*6,1),w=_.array;if(y!==null){let g=y.array;m=y.version;for(let S=0,T=0;S<x;S+=3){let A=g[S+0],E=g[S+1],I=g[S+2];w[T++]=A,w[T++]=E,w[T++]=E,w[T++]=I,w[T++]=I,w[T++]=A}}else{m=d.version;for(let g=0,S=0;g<x;g+=3){let T=g+0,A=g+1,E=g+2;w[S++]=T,w[S++]=A,w[S++]=A,w[S++]=E,w[S++]=E,w[S++]=T}}_.version=m;let M=r.get(v);M&&e.remove(M),r.set(v,_)}function a(v){let y=r.get(v);if(y){let d=v.index;d!==null&&y.version<d.version&&f(v)}else f(v);return r.get(v)}function p(){for(let v in s){let y=s[v].deref();y!==void 0&&h(y)}}return{get:c,update:u,getWireframeAttribute:a,dispose:p}}function Jx(i,e,t){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function h(f,a){i.drawElements(n,a,r,f*o),t.update(a,n,1)}function c(f,a,p){p!==0&&(i.drawElementsInstanced(n,a,r,f*o,p),t.update(a,n,p))}function u(f,a,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,r,f,0,p);let y=0;for(let d=0;d<p;d++)y+=a[d];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=u}function Kx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qx(i,e,t){let n=new WeakMap,s=new Ze;function r(o,l,h){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,a=n.get(l);if(a===void 0||a.count!==f){let T=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",T)};a!==void 0&&a.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],b=0;p===!0&&(b=1),v===!0&&(b=2),y===!0&&(b=3);let _=l.attributes.position.count*b,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*w*4*f),g=new ea(M,_,w,f);g.type=zn,g.needsUpdate=!0;let S=b*4;for(let A=0;A<f;A++){let E=d[A],I=m[A],R=x[A],C=_*w*4*A;for(let P=0;P<E.count;P++){let F=P*S;p===!0&&(s.fromBufferAttribute(E,P),M[C+F+0]=s.x,M[C+F+1]=s.y,M[C+F+2]=s.z,M[C+F+3]=0),v===!0&&(s.fromBufferAttribute(I,P),M[C+F+4]=s.x,M[C+F+5]=s.y,M[C+F+6]=s.z,M[C+F+7]=0),y===!0&&(s.fromBufferAttribute(R,P),M[C+F+8]=s.x,M[C+F+9]=s.y,M[C+F+10]=s.z,M[C+F+11]=R.itemSize===4?s.w:1)}}a={count:f,texture:g,size:new tt(_,w)},n.set(l,a),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let v=l.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",v),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",a.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",a.size)}return{update:r}}function ey(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,a=e.get(c,f);if(r.get(a)!==u&&(e.update(a),r.set(a,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return a}function l(){r=new WeakMap}function h(c){let u=c.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var ty={[au]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function ny(i,e,t,n,s,r){let o=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,c=null,u=new bt;u.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rt([0,2,0,0,2,0],2));let f=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),a=new Je(u,f),p=new ws(-1,1,1,-1,0,1),v=null,y=null,d=!1,m,x=null,b=[],_=!1;this.setSize=function(w,M){o.setSize(w,M),l!==null&&l.setSize(w,M),h!==null&&h.setSize(w,M);for(let g=0;g<b.length;g++){let S=b[g];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;let M=o.width,g=o.height;b.length>0&&l===null&&(l=new zt(M,g,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),h=new zt(M,g,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(T=>T.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Gn(M,g),r===!0&&(c.format=Ms,c.type=wr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let T=0;T<b.length;T++){let A=b[T];A.setSize&&A.setSize(M,g),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,M){if(d||w.toneMapping===$i&&b.length===0)return!1;if(x=M,M!==null){let g=M.width,S=M.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return _===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=$i,!0},this.hasRenderPass=function(){return _},this.end=function(w,M){w.toneMapping=m,d=!0;let g=o,S=l;for(let T=0;T<b.length;T++){let A=b[T];A.enabled!==!1&&(A.render(w,S,g,M),A.needsSwap!==!1&&(g=S,S=S===l?h:l))}if(v!==w.outputColorSpace||y!==w.toneMapping){v=w.outputColorSpace,y=w.toneMapping,f.defines={},_t.getTransfer(v)===At&&(f.defines.SRGB_TRANSFER="");let T=ty[y];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(x),w.render(a,p),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var Ap=new en,Ep=new Gn(1,1),Cp=new ca(1),Rp=new ea,Ip=new oo,Pp=new la,rp=[],op=[],ap=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function yo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yc(i,e){let t=op[e];t===void 0&&(t=new Int32Array(e),op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;cp.set(n),i.uniformMatrix2fv(this.addr,!1,cp),ln(t,n)}}function ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),ln(t,n)}}function cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;ap.set(n),i.uniformMatrix4fv(this.addr,!1,ap),ln(t,n)}}function hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Zc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zc(Ep):r=Ap,t.setTexture2D(e||r,s)}function yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ip,s)}function _y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zc(Cp):r=Pp,t.setTextureCube(e||r,s)}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rp,s)}function wy(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return fy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return by}}function My(i,e){i.uniform1fv(this.addr,e)}function Sy(i,e){let t=yo(e,this.size,2);i.uniform2fv(this.addr,t)}function Ty(i,e){let t=yo(e,this.size,3);i.uniform3fv(this.addr,t)}function Ay(i,e){let t=yo(e,this.size,4);i.uniform4fv(this.addr,t)}function Ey(i,e){let t=yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cy(i,e){let t=yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ry(i,e){let t=yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Iy(i,e){i.uniform1iv(this.addr,e)}function Py(i,e){i.uniform2iv(this.addr,e)}function Ly(i,e){i.uniform3iv(this.addr,e)}function Dy(i,e){i.uniform4iv(this.addr,e)}function Fy(i,e){i.uniform1uiv(this.addr,e)}function zy(i,e){i.uniform2uiv(this.addr,e)}function Ny(i,e){i.uniform3uiv(this.addr,e)}function ky(i,e){i.uniform4uiv(this.addr,e)}function Uy(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zc(Ep):o=Ap;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function Oy(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ip,r[o])}function By(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zc(Cp):o=Pp;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function Vy(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rp,r[o])}function Gy(i){switch(i){case 5126:return My;case 35664:return Sy;case 35665:return Ty;case 35666:return Ay;case 35674:return Ey;case 35675:return Cy;case 35676:return Ry;case 5124:case 35670:return Iy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Fy;case 36294:return zy;case 36295:return Ny;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Vy}}var Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gy(t.type)}},Uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function hp(i,e){i.seq.push(e),i.map[e.id]=e}function Hy(i,e,t){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h&&(l=l|0),c===void 0||c==="["&&o+2===s){hp(t,c===void 0?new Nu(l,i,e):new ku(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new Uu(l),hp(t,f)),t=f}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),h=e.getUniformLocation(t,l.name);Hy(l,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function up(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wy=37297,qy=0;function Xy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var fp=new ot;function Yy(i){_t._getMatrix(fp,_t.workingColorSpace,i);let e=`mat3( ${fp.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Jo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xy(i.getShaderSource(e),l)}else return r}function Zy(i,e){let t=Yy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $y={[au]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[hu]:"ACESFilmic",[fu]:"AgX",[du]:"Neutral",[uu]:"Custom"};function jy(i,e){let t=$y[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wc=new V;function Jy(){_t.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),e=Wc.y.toFixed(4),t=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function Qy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Pa(i){return i!==""}function pp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(t2,n2)}function n2(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ou(t)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace(i2,s2)}function s2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var r2={[ya]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function o2(i){return r2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a2={[mo]:"ENVMAP_MODE_REFRACTION"};function l2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c2={[_a]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function h2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c2[i.combine]||"ENVMAP_BLENDING_NONE"}function u2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,h=o2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=l2(t),f=h2(t),a=Ky(t),p=Qy(r),v=s.createProgram(),y,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pa).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pa).join(`
`),d.length>0&&(d+=`
`)):(y=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),d=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?ft.tonemapping_pars_fragment:"",t.toneMapping!==$i?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Zy("linearToOutputTexel",t.outputColorSpace),Jy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),o=Ou(o),o=pp(o,t),o=mp(o,t),l=Ou(l),l=pp(l,t),l=mp(l,t),o=gp(o),l=gp(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[a,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=m+y+o,b=m+d+l,_=up(s,s.VERTEX_SHADER,x),w=up(s,s.FRAGMENT_SHADER,b);s.attachShader(v,_),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(A){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(_)||"",R=s.getShaderInfoLog(w)||"",C=E.trim(),P=I.trim(),F=R.trim(),N=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,w);else{let D=dp(s,_,"vertex"),B=dp(s,w,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+D+`
`+B)}else C!==""?it("WebGLProgram: Program Info Log:",C):(P===""||F==="")&&(O=!1);O&&(A.diagnostics={runnable:N,programLog:C,vertexShader:{log:P,prefix:y},fragmentShader:{log:F,prefix:d}})}s.deleteShader(_),s.deleteShader(w),g=new xo(s,v),S=e2(s,v)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,Wy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=w,this}var f2=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vu(e),t.set(e,n)),n}},Vu=class{constructor(e){this.id=f2++,this.code=e,this.usedTimes=0}};function d2(i){return i===ji||i===Aa||i===Ea}function p2(i,e,t,n,s,r){let o=new ta,l=new Bu,h=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,a={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return h.add(g),g===0?"uv":`uv${g}`}function v(g,S,T,A,E,I){let R=A.fog,C=E.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||P,F),O=a[g.type],D=n.precision;g.precision!==null&&(D=n.getMaxPrecision(g.precision),D!==g.precision&&it("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=B!==void 0?B.length:0,G=0;C.morphAttributes.position!==void 0&&(G=1),C.morphAttributes.normal!==void 0&&(G=2),C.morphAttributes.color!==void 0&&(G=3);let j,k,K,te;if(O){let Ue=Ki[O];j=Ue.vertexShader,k=Ue.fragmentShader}else{j=g.vertexShader,k=g.fragmentShader;let Ue=l.getVertexShaderStage(g),Ct=l.getFragmentShaderStage(g);l.update(g,Ue,Ct),K=Ue.id,te=Ct.id}let oe=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ge=E.isInstancedMesh===!0,ne=E.isBatchedMesh===!0,Q=!!g.map,me=!!g.matcap,xe=!!N,pe=xe&&N.isPMREMTexture===!0,Te=!!g.aoMap,ce=!!g.lightMap,Re=!!g.bumpMap&&g.wireframe===!1,Me=!!g.normalMap,be=!!g.displacementMap,_e=!!g.emissiveMap,ye=!!g.metalnessMap,Se=!!g.roughnessMap,Ae=g.anisotropy>0,H=g.clearcoat>0,et=g.diffuseRoughness>0,W=g.dispersion>0,Z=g.retroreflectivity>0,ee=g.iridescence>0,Xe=g.sheen>0,Le=g.transmission>0,Be=Ae&&!!g.anisotropyMap,U=H&&!!g.clearcoatMap,L=H&&!!g.clearcoatNormalMap,J=H&&!!g.clearcoatRoughnessMap,ve=et&&!!g.diffuseRoughnessMap,le=ee&&!!g.iridescenceMap,we=ee&&!!g.iridescenceThicknessMap,Ie=Xe&&!!g.sheenColorMap,ue=Xe&&!!g.sheenRoughnessMap,fe=!!g.specularMap,Ce=!!g.specularColorMap,Y=!!g.specularIntensityMap,de=Le&&!!g.transmissionMap,he=Le&&!!g.thicknessMap,Fe=!!g.gradientMap,Pe=!!g.alphaMap,De=g.alphaTest>0,$e=!!g.alphaHash,ut=!!g.extensions,Ee=$i;g.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let nt=pe?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ht={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:j,fragmentShader:k,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:te,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:ne,batchingColor:ne&&E._colorsTexture!==null,instancing:ge,instancingColor:ge&&E.instanceColor!==null,instancingMorph:ge&&E.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Q,matcap:me,envMap:xe,envMapMode:xe&&N.mapping,envMapPMREM:pe,envMapMaxLod:pe?nt.length-1:null,envMapSize:pe?nt[0].width:null,aoMap:Te,lightMap:ce,bumpMap:Re,normalMap:Me,displacementMap:be,emissiveMap:_e,normalMapObjectSpace:Me&&g.normalMapType===Bd,normalMapTangentSpace:Me&&g.normalMapType===Ca,packedNormalMap:Me&&g.normalMapType===Ca&&d2(g.normalMap.format),metalnessMap:ye,roughnessMap:Se,anisotropy:Ae,anisotropyMap:Be,clearcoat:H,clearcoatMap:U,clearcoatNormalMap:L,clearcoatRoughnessMap:J,diffuseRoughness:et,diffuseRoughnessMap:ve,dispersion:W,retroreflection:Z,iridescence:ee,iridescenceMap:le,iridescenceThicknessMap:we,sheen:Xe,sheenColorMap:Ie,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:Ce,specularIntensityMap:Y,transmission:Le,transmissionMap:de,thicknessMap:he,gradientMap:Fe,opaque:g.transparent===!1&&g.blending===Js&&g.alphaToCoverage===!1,alphaMap:Pe,alphaTest:De,alphaHash:$e,combine:g.combine,mapUv:Q&&p(g.map.channel),aoMapUv:Te&&p(g.aoMap.channel),lightMapUv:ce&&p(g.lightMap.channel),bumpMapUv:Re&&p(g.bumpMap.channel),normalMapUv:Me&&p(g.normalMap.channel),displacementMapUv:be&&p(g.displacementMap.channel),emissiveMapUv:_e&&p(g.emissiveMap.channel),metalnessMapUv:ye&&p(g.metalnessMap.channel),roughnessMapUv:Se&&p(g.roughnessMap.channel),anisotropyMapUv:Be&&p(g.anisotropyMap.channel),clearcoatMapUv:U&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:L&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(g.sheenRoughnessMap.channel),specularMapUv:fe&&p(g.specularMap.channel),specularColorMapUv:Ce&&p(g.specularColorMap.channel),specularIntensityMapUv:Y&&p(g.specularIntensityMap.channel),transmissionMapUv:de&&p(g.transmissionMap.channel),thicknessMapUv:he&&p(g.thicknessMap.channel),alphaMapUv:Pe&&p(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Me||Ae),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(Q||Pe),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&Me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:G,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Q&&g.map.isVideoTexture===!0&&_t.getTransfer(g.map.colorSpace)===At,decodeVideoTextureEmissive:_e&&g.emissiveMap.isVideoTexture===!0&&_t.getTransfer(g.emissiveMap.colorSpace)===At,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gt,flipSided:g.side===Hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ut&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&g.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ht.vertexUv1s=h.has(1),ht.vertexUv2s=h.has(2),ht.vertexUv3s=h.has(3),h.clear(),ht}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)S.push(T),S.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(d(S,g),m(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function d(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function x(g){let S=a[g.type],T;if(S){let A=Ki[S];T=Kd.clone(A.uniforms)}else T=g.uniforms;return T}function b(g,S){let T=u.get(S);return T!==void 0?++T.usedTimes:(T=new u2(i,S,g,s),c.push(T),u.set(S,T)),T}function _(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){l.remove(g)}function M(){l.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:x,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:M}}function m2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,h){i.get(o)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(a){let p=0;return a.isInstancedMesh&&(p+=2),a.isSkinnedMesh&&(p+=1),p}function l(a,p,v,y,d,m){let x=i[e];return x===void 0?(x={id:a.id,object:a,geometry:p,material:v,materialVariant:o(a),groupOrder:y,renderOrder:a.renderOrder,z:d,group:m},i[e]=x):(x.id=a.id,x.object=a,x.geometry=p,x.material=v,x.materialVariant=o(a),x.groupOrder=y,x.renderOrder=a.renderOrder,x.z=d,x.group=m),e++,x}function h(a,p,v,y,d,m,x){x.reversedDepth===!0&&(d=-d);let b=l(a,p,v,y,d,m);v.transmission>0?n.push(b):v.transparent===!0?s.push(b):t.push(b)}function c(a,p,v,y,d,m){let x=l(a,p,v,y,d,m);v.transmission>0?n.unshift(x):v.transparent===!0?s.unshift(x):t.unshift(x)}function u(a,p){t.length>1&&t.sort(a||g2),n.length>1&&n.sort(p||xp),s.length>1&&s.sort(p||xp)}function f(){for(let a=e,p=i.length;a<p;a++){let v=i[a];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:f,sort:u}}function v2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yp,i.set(n,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function x2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new je};break;case"SpotLight":t={position:new V,direction:new V,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function y2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _2=0;function b2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w2(i){let e=new x2,t=y2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new at,o=new at;function l(c){let u=0,f=0,a=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,v=0,y=0,d=0,m=0,x=0,b=0,_=0,w=0,M=0,g=0,S=0,T=0,A=0;c.sort(b2);for(let I=0,R=c.length;I<R;I++){let C=c[I],P=C.color,F=C.intensity,N=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ji?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=P.r*F,f+=P.g*F,a+=P.b*F;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],F);A++}else if(C.isSunLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[v]=q,n.sunShadowMap[v]=O;let G=B.getViewportCount();for(let j=0;j<G;j++)n.sunShadowMatrix[y+j]=B.getMatrix(j),n.sunShadowCascade[y+j]=B._cascadeData[j];y+=G,v++}n.sun[p]=D,p++}else if(C.isDirectionalLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,w++}n.directional[d]=D,d++}else if(C.isSpotLight){let D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(P).multiplyScalar(F),D.distance=N,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[x]=D;let B=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,B.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=B.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=O,g++}x++}else if(C.isRectAreaLight){let D=e.get(C);D.color.copy(P).multiplyScalar(F),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=D,b++}else if(C.isPointLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=D,m++}else if(C.isHemisphereLight){let D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(F),D.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[_]=D,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=a;let E=n.hash;(E.sunLength!==p||E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==b||E.hemiLength!==_||E.numSunShadows!==v||E.numDirectionalShadows!==w||E.numPointShadows!==M||E.numSpotShadows!==g||E.numSpotMaps!==S||E.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=d,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,E.sunLength=p,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=b,E.hemiLength=_,E.numSunShadows=v,E.numDirectionalShadows=w,E.numPointShadows=M,E.numSpotShadows=g,E.numSpotMaps=S,E.numLightProbes=A,n.version=_2++)}function h(c,u){let f=0,a=0,p=0,v=0,y=0,d=0,m=u.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let _=c[x];if(_.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let w=n.directional[a];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),a++}else if(_.isSpotLight){let w=n.spot[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),v++}else if(_.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:l,setupView:h,state:n}}function _p(i){let e=new w2(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function h(){e.setup(t),s.sort((f,a)=>f.priority-a.priority||f.id-a.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:l}}function M2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new _p(i),e.set(s,[l])):r>=o.length?(l=new _p(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var S2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T2=`uniform sampler2D shadow_pass;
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
}`,A2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],E2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],bp=new at,Ia=new V,zu=new V;function C2(i,e,t){let n=new Xi,s=new tt,r=new tt,o=new Ze,l=new Vl,h=new Gl,c={},u=t.maxTextureSize,f={[Yi]:Hn,[Hn]:Yi,[gt]:gt},a=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:S2,fragmentShader:T2}),p=a.clone();p.defines.HORIZONTAL_PASS=1;let v=new bt;v.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Je(v,a),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let m=this.type;this.render=function(M,g,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===wd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let T=i.getRenderTarget(),A=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(yr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=m!==this.type;R&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=M.length;C<P;C++){let F=M[C],N=F.shadow;if(N===void 0){it("WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=D,N.map===null||R===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===uo){if(F.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new zt(s.x,s.y,{format:ji,type:Tn,minFilter:pt,magFilter:pt,generateMipmaps:!1}),N.map.texture.name=F.name+".shadowMap",N.map.depthTexture=new Gn(s.x,s.y,zn),N.map.depthTexture.name=F.name+".shadowMapDepth",N.map.depthTexture.format=_s,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn}else F.isPointLight?(N.map=new La(s.x),N.map.depthTexture=new ca(s.x,li)):(N.map=new zt(s.x,s.y),N.map.depthTexture=new Gn(s.x,s.y,li)),N.map.depthTexture.name=F.name+".shadowMap",N.map.depthTexture.format=_s,this.type===ya?(N.map.depthTexture.compareFunction=D?bu:Ra,N.map.depthTexture.minFilter=pt,N.map.depthTexture.magFilter=pt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let B=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();F.isPointLight!==!0&&N.updateMatrices(F,S);let q=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let G=0;G<B;G++){let j=N.getCamera(G);if(F.isPointLight){let k=N.camera,K=N.matrix,te=F.distance||k.far;te!==k.far&&(k.far=te,k.updateProjectionMatrix()),Ia.setFromMatrixPosition(F.matrixWorld),k.position.copy(Ia),zu.copy(k.position),zu.add(A2[G]),k.up.copy(E2[G]),k.lookAt(zu),k.updateMatrixWorld(),K.makeTranslation(-Ia.x,-Ia.y,-Ia.z),bp.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N._frustum.setFromProjectionMatrix(bp,k.coordinateSystem,k.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,G),i.clear();else{G===0&&(i.setRenderTarget(N.map),i.clear());let k=N.getViewport(G);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),I.viewport(o)}n=N.getFrustum(G),_(g,S,j,F,q,this.type)}N.isPointLightShadow!==!0&&this.type===uo&&x(N,S),N.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(T,A,E)};function x(M,g){let S=e.update(y);a.defines.VSM_SAMPLES!==M.blurSamples&&(a.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,a.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new zt(s.x,s.y,{format:ji,type:Tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),a.uniforms.shadow_pass.value=M.map.depthTexture,a.uniforms.resolution.value.set(M.map.width,M.map.height),a.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,S,a,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,S,p,y,null)}function b(M,g,S,T){let A=null,E=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)A=E;else if(A=S.isPointLight===!0?h:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let I=A.uuid,R=g.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let P=C[R];P===void 0&&(P=A.clone(),C[R]=P,g.addEventListener("dispose",w)),A=P}if(A.visible=g.visible,A.wireframe=g.wireframe,T===uo?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:f[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=S}return A}function _(M,g,S,T,A,E){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===uo)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let C=e.update(M),P=M.material;if(Array.isArray(P)){let F=C.groups;for(let N=0,O=F.length;N<O;N++){let D=F[N],B=P[D.materialIndex];if(B&&B.visible){let q=b(M,B,T,E);M.onBeforeShadow(i,M,g,S,C,q,D),i.renderBufferDirect(S,null,C,q,M,D),M.onAfterShadow(i,M,g,S,C,q,D)}}}else if(P.visible){let F=b(M,P,T,E);M.onBeforeShadow(i,M,g,S,C,F,null),i.renderBufferDirect(S,null,C,F,M,null),M.onAfterShadow(i,M,g,S,C,F,null)}}let R=M.children;for(let C=0,P=R.length;C<P;C++)_(R[C],g,S,T,A,E)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let T=c[S],A=M.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function R2(i,e){function t(){let Y=!1,de=new Ze,he=null,Fe=new Ze(0,0,0,0);return{setMask:function(Pe){he!==Pe&&!Y&&(i.colorMask(Pe,Pe,Pe,Pe),he=Pe)},setLocked:function(Pe){Y=Pe},setClear:function(Pe,De,$e,ut,Ee){Ee===!0&&(Pe*=ut,De*=ut,$e*=ut),de.set(Pe,De,$e,ut),Fe.equals(de)===!1&&(i.clearColor(Pe,De,$e,ut),Fe.copy(de))},reset:function(){Y=!1,he=null,Fe.set(-1,0,0,0)}}}function n(){let Y=!1,de=!1,he=null,Fe=null,Pe=null;return{setReversed:function(De){if(de!==De){let $e=e.get("EXT_clip_control");De?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),de=De;let ut=Pe;Pe=null,this.setClear(ut)}},getReversed:function(){return de},setTest:function(De){De?se(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(De){he!==De&&!Y&&(i.depthMask(De),he=De)},setFunc:function(De){if(de&&(De=jd[De]),Fe!==De){switch(De){case Tl:i.depthFunc(i.NEVER);break;case Al:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case Cl:i.depthFunc(i.GEQUAL);break;case Rl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=De}},setLocked:function(De){Y=De},setClear:function(De){Pe!==De&&(Pe=De,de&&(De=1-De),i.clearDepth(De))},reset:function(){Y=!1,he=null,Fe=null,Pe=null,de=!1}}}function s(){let Y=!1,de=null,he=null,Fe=null,Pe=null,De=null,$e=null,ut=null,Ee=null;return{setTest:function(nt){Y||(nt?se(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(nt){de!==nt&&!Y&&(i.stencilMask(nt),de=nt)},setFunc:function(nt,ht,Ue){(he!==nt||Fe!==ht||Pe!==Ue)&&(i.stencilFunc(nt,ht,Ue),he=nt,Fe=ht,Pe=Ue)},setOp:function(nt,ht,Ue){(De!==nt||$e!==ht||ut!==Ue)&&(i.stencilOp(nt,ht,Ue),De=nt,$e=ht,ut=Ue)},setLocked:function(nt){Y=nt},setClear:function(nt){Ee!==nt&&(i.clearStencil(nt),Ee=nt)},reset:function(){Y=!1,de=null,he=null,Fe=null,Pe=null,De=null,$e=null,ut=null,Ee=null}}}let r=new t,o=new n,l=new s,h={},c=new WeakMap,u={},f={},a={},p=new WeakMap,v=[],y=null,d=!1,m=null,x=null,b=null,_=null,w=null,M=null,g=null,S=new je(0,0,0),T=0,A=!1,E=null,I=null,R=null,C=null,P=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(D)[1]),N=O>=1):D.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),N=O>=2);let B=null,q={},G=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),k=new Ze().fromArray(G),K=new Ze().fromArray(j);function te(Y,de,he,Fe){let Pe=new Uint8Array(4),De=i.createTexture();i.bindTexture(Y,De),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<he;$e++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(de+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return De}let oe={};oe[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),se(i.DEPTH_TEST),o.setFunc(Ys),Re(!1),Me(nu),se(i.CULL_FACE),Te(yr);function se(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function ge(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function ne(Y,de){return a[Y]!==de?(i.bindFramebuffer(Y,de),a[Y]=de,Y===i.DRAW_FRAMEBUFFER&&(a[i.FRAMEBUFFER]=de),Y===i.FRAMEBUFFER&&(a[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Q(Y,de){let he=v,Fe=!1;if(Y){he=p.get(de),he===void 0&&(he=[],p.set(de,he));let Pe=Y.textures;if(he.length!==Pe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let De=0,$e=Pe.length;De<$e;De++)he[De]=i.COLOR_ATTACHMENT0+De;he.length=Pe.length,Fe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(he)}function me(Y){return y!==Y?(i.useProgram(Y),y=Y,!0):!1}let xe={[_r]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};xe[Td]=i.MIN,xe[Ad]=i.MAX;let pe={[Ks]:i.ZERO,[po]:i.ONE,[Ed]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[tc]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[Id]:i.ONE_MINUS_DST_COLOR,[nc]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(Y,de,he,Fe,Pe,De,$e,ut,Ee,nt){if(Y===yr){d===!0&&(ge(i.BLEND),d=!1);return}if(d===!1&&(se(i.BLEND),d=!0),Y!==fo){if(Y!==m||nt!==A){if((x!==_r||w!==_r)&&(i.blendEquation(i.FUNC_ADD),x=_r,w=_r),nt)switch(Y){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",Y);break}b=null,_=null,M=null,g=null,S.set(0,0,0),T=0,m=Y,A=nt}return}Pe=Pe||de,De=De||he,$e=$e||Fe,(de!==x||Pe!==w)&&(i.blendEquationSeparate(xe[de],xe[Pe]),x=de,w=Pe),(he!==b||Fe!==_||De!==M||$e!==g)&&(i.blendFuncSeparate(pe[he],pe[Fe],pe[De],pe[$e]),b=he,_=Fe,M=De,g=$e),(ut.equals(S)===!1||Ee!==T)&&(i.blendColor(ut.r,ut.g,ut.b,Ee),S.copy(ut),T=Ee),m=Y,A=!1}function ce(Y,de){Y.side===gt?ge(i.CULL_FACE):se(i.CULL_FACE);let he=Y.side===Hn;de&&(he=!he),Re(he),Y.blending===Js&&Y.transparent===!1?Te(yr):Te(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Fe=Y.stencilWrite;l.setTest(Fe),Fe&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),_e(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(Y){E!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),E=Y)}function Me(Y){Y!==_d?(se(i.CULL_FACE),Y!==I&&(Y===nu?i.cullFace(i.BACK):Y===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),I=Y}function be(Y){Y!==R&&(N&&i.lineWidth(Y),R=Y)}function _e(Y,de,he){Y?(se(i.POLYGON_OFFSET_FILL),(C!==de||P!==he)&&(C=de,P=he,o.getReversed()&&(de=-de,he=-he),i.polygonOffset(de,he))):ge(i.POLYGON_OFFSET_FILL)}function ye(Y){Y?se(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function Se(Y){Y===void 0&&(Y=i.TEXTURE0+F-1),B!==Y&&(i.activeTexture(Y),B=Y)}function Ae(Y,de,he){he===void 0&&(B===null?he=i.TEXTURE0+F-1:he=B);let Fe=q[he];Fe===void 0&&(Fe={type:void 0,texture:void 0},q[he]=Fe),(Fe.type!==Y||Fe.texture!==de)&&(B!==he&&(i.activeTexture(he),B=he),i.bindTexture(Y,de||oe[Y]),Fe.type=Y,Fe.texture=de)}function H(){let Y=q[B];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(Y){st("WebGLState:",Y)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(Y){st("WebGLState:",Y)}}function Z(){try{i.texSubImage2D(...arguments)}catch(Y){st("WebGLState:",Y)}}function ee(){try{i.texSubImage3D(...arguments)}catch(Y){st("WebGLState:",Y)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){st("WebGLState:",Y)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){st("WebGLState:",Y)}}function Be(){try{i.texStorage2D(...arguments)}catch(Y){st("WebGLState:",Y)}}function U(){try{i.texStorage3D(...arguments)}catch(Y){st("WebGLState:",Y)}}function L(){try{i.texImage2D(...arguments)}catch(Y){st("WebGLState:",Y)}}function J(){try{i.texImage3D(...arguments)}catch(Y){st("WebGLState:",Y)}}function ve(Y){return f[Y]!==void 0?f[Y]:i.getParameter(Y)}function le(Y,de){f[Y]!==de&&(i.pixelStorei(Y,de),f[Y]=de)}function we(Y){k.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),k.copy(Y))}function Ie(Y){K.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),K.copy(Y))}function ue(Y,de){let he=c.get(de);he===void 0&&(he=new WeakMap,c.set(de,he));let Fe=he.get(Y);Fe===void 0&&(Fe=i.getUniformBlockIndex(de,Y.name),i.uniformBlockBinding(de,Fe,Fe),he.set(Y,Fe))}function fe(Y,de,he){let Pe=c.get(de).get(Y);h[Pe]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,he),h[Pe]=he)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},B=null,q={},a={},h={},p=new WeakMap,v=[],y=null,d=!1,m=null,x=null,b=null,_=null,w=null,M=null,g=null,S=new je(0,0,0),T=0,A=!1,E=null,I=null,R=null,C=null,P=null,k.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:se,disable:ge,bindFramebuffer:ne,drawBuffers:Q,useProgram:me,setBlending:Te,setMaterial:ce,setFlipSided:Re,setCullFace:Me,setLineWidth:be,setPolygonOffset:_e,setScissorTest:ye,activeTexture:Se,bindTexture:Ae,unbindTexture:H,compressedTexImage2D:et,compressedTexImage3D:W,texImage2D:L,texImage3D:J,pixelStorei:le,getParameter:ve,updateUBOMapping:ue,uniformBlockBinding:fe,texStorage2D:Be,texStorage3D:U,texSubImage2D:Z,texSubImage3D:ee,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Le,scissor:we,viewport:Ie,reset:Ce}}function I2(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,u=new WeakMap,f=new Set,a,p=new WeakMap,v=new Set,y=new FinalizationRegistry(U=>v.delete(U)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,L){return d?new OffscreenCanvas(U,L):Ko("canvas")}function x(U,L,J){let ve=1,le=Be(U);if((le.width>J||le.height>J)&&(ve=J/Math.max(le.width,le.height)),ve<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let we=Math.floor(ve*le.width),Ie=Math.floor(ve*le.height);a===void 0&&(a=m(we,Ie));let ue=L?m(we,Ie):a;return ue.width=we,ue.height=Ie,ue.getContext("2d").drawImage(U,0,0,we,Ie),it("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+we+"x"+Ie+")."),ue}else return"data"in U&&it("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),U;return U}function b(U){return U.generateMipmaps}function _(U){i.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(U,L,J,ve,le,we=!1){if(U!==null){if(i[U]!==void 0)return i[U];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ie;ve&&(Ie=e.get("EXT_texture_norm16"),Ie||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=L;if(L===i.RED&&(J===i.FLOAT&&(ue=i.R32F),J===i.HALF_FLOAT&&(ue=i.R16F),J===i.UNSIGNED_BYTE&&(ue=i.R8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.R16_EXT),J===i.SHORT&&Ie&&(ue=Ie.R16_SNORM_EXT)),L===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.R8UI),J===i.UNSIGNED_SHORT&&(ue=i.R16UI),J===i.UNSIGNED_INT&&(ue=i.R32UI),J===i.BYTE&&(ue=i.R8I),J===i.SHORT&&(ue=i.R16I),J===i.INT&&(ue=i.R32I)),L===i.RG&&(J===i.FLOAT&&(ue=i.RG32F),J===i.HALF_FLOAT&&(ue=i.RG16F),J===i.UNSIGNED_BYTE&&(ue=i.RG8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RG16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RG8UI),J===i.UNSIGNED_SHORT&&(ue=i.RG16UI),J===i.UNSIGNED_INT&&(ue=i.RG32UI),J===i.BYTE&&(ue=i.RG8I),J===i.SHORT&&(ue=i.RG16I),J===i.INT&&(ue=i.RG32I)),L===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),J===i.UNSIGNED_INT&&(ue=i.RGB32UI),J===i.BYTE&&(ue=i.RGB8I),J===i.SHORT&&(ue=i.RGB16I),J===i.INT&&(ue=i.RGB32I)),L===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),J===i.UNSIGNED_INT&&(ue=i.RGBA32UI),J===i.BYTE&&(ue=i.RGBA8I),J===i.SHORT&&(ue=i.RGBA16I),J===i.INT&&(ue=i.RGBA32I)),L===i.RGB&&(J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGB16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),L===i.RGBA){let fe=we?Jo:_t.getTransfer(le);J===i.FLOAT&&(ue=i.RGBA32F),J===i.HALF_FLOAT&&(ue=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ue=fe===At?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGBA16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function g(U,L){let J;return U?L===null||L===li||L===wr?J=i.DEPTH24_STENCIL8:L===zn?J=i.DEPTH32F_STENCIL8:L===go&&(J=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===li||L===wr?J=i.DEPTH_COMPONENT24:L===zn?J=i.DEPTH_COMPONENT32F:L===go&&(J=i.DEPTH_COMPONENT16),J}function S(U,L){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==pn&&U.minFilter!==pt?Math.log2(Math.max(L.width,L.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?L.mipmaps.length:1}function T(U){let L=new WeakRef(U);n.get(U).__ref=L,v.add(L),y.register(U,L,L)}function A(U){let L=n.get(U).__ref;L!==void 0&&(v.delete(L),y.unregister(L))}function E(U){R(U.target)}function I(U){C(U.target)}function R(U){U.removeEventListener("dispose",E),A(U),F(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function C(U){U.removeEventListener("dispose",I),A(U),O(U)}function P(){for(let U of v){let L=U.deref();L!==void 0&&(L.isRenderTarget===!0?C(L):R(L))}v.clear(),f.clear()}function F(U){let L=n.get(U);if(L.__webglInit===void 0)return;let J=U.source,ve=p.get(J);if(ve){let le=ve[L.__cacheKey];le.usedTimes--,le.usedTimes===0&&N(U),Object.keys(ve).length===0&&p.delete(J)}n.remove(U)}function N(U){let L=n.get(U);i.deleteTexture(L.__webglTexture);let J=U.source,ve=p.get(J);delete ve[L.__cacheKey],o.memory.textures--}function O(U){let L=n.get(U);L.__depthDisposeCallback&&L.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&R(J),U.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(L.__webglFramebuffer[le]))for(let we=0;we<L.__webglFramebuffer[le].length;we++)i.deleteFramebuffer(L.__webglFramebuffer[le][we]);else i.deleteFramebuffer(L.__webglFramebuffer[le]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[le])}else{if(Array.isArray(L.__webglFramebuffer))for(let le=0;le<L.__webglFramebuffer.length;le++)i.deleteFramebuffer(L.__webglFramebuffer[le]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let le=0;le<L.__webglColorRenderbuffer.length;le++)L.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[le]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ve=U.textures;for(let le=0,we=ve.length;le<we;le++){let Ie=n.get(ve[le]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(ve[le])}n.remove(U)}let D=0;function B(){D=0}function q(){return D}function G(U){D=U}function j(){let U=D;return U>=s.maxTextures&&it("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,U}function k(U){let L=[];return L.push(U.wrapS),L.push(U.wrapT),L.push(U.wrapR||0),L.push(U.magFilter),L.push(U.minFilter),L.push(U.anisotropy),L.push(U.internalFormat),L.push(U.format),L.push(U.type),L.push(U.generateMipmaps),L.push(U.mipmapsAutoUpdate),L.push(U.premultiplyAlpha),L.push(U.flipY),L.push(U.unpackAlignment),L.push(U.colorSpace),L.join()}function K(U,L){let J=n.get(U);if(U.isVideoTexture&&Xe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let ve=U.image;if(ve===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(J,U,L);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+L)}function te(U,L){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){ce(J,U,L);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+L)}function oe(U,L){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){ce(J,U,L);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+L)}function se(U,L){let J=n.get(U);if(U.version>0&&J.__version!==U.version){Re(J,U,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+L)}let ge={[Bt]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[ys]:i.MIRRORED_REPEAT},ne={[pn]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[pt]:i.LINEAR,[rc]:i.LINEAR_MIPMAP_NEAREST,[Yt]:i.LINEAR_MIPMAP_LINEAR},Q={[Gd]:i.NEVER,[wu]:i.ALWAYS,[Hd]:i.LESS,[Ra]:i.LEQUAL,[Wd]:i.EQUAL,[bu]:i.GEQUAL,[qd]:i.GREATER,[Xd]:i.NOTEQUAL};function me(U,L){if(L.type===zn&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===pt||L.magFilter===rc||L.magFilter===ba||L.magFilter===Yt||L.minFilter===pt||L.minFilter===rc||L.minFilter===ba||L.minFilter===Yt)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ge[L.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ge[L.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ge[L.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ne[L.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ne[L.minFilter]),L.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Q[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===pn||L.minFilter!==ba&&L.minFilter!==Yt||L.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function xe(U,L){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,L.addEventListener("dispose",E),T(L));let ve=L.source,le=p.get(ve);le===void 0&&(le={},p.set(ve,le));let we=k(L);if(we!==U.__cacheKey){le[we]===void 0&&(le[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),le[we].usedTimes++;let Ie=le[U.__cacheKey];Ie!==void 0&&(le[U.__cacheKey].usedTimes--,Ie.usedTimes===0&&N(L)),U.__cacheKey=we,U.__webglTexture=le[we].texture}return J}function pe(U,L,J){return Math.floor(Math.floor(U/J)/L)}function Te(U,L,J,ve){let we=U.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,J,ve,L.data);else{we.sort((Y,de)=>Y.start-de.start);let Ie=0;for(let Y=1;Y<we.length;Y++){let de=we[Ie],he=we[Y],Fe=de.start+de.count,Pe=pe(he.start,L.width,4),De=pe(de.start,L.width,4);he.start<=Fe+1&&Pe===De&&pe(he.start+he.count-1,L.width,4)===Pe?de.count=Math.max(de.count,he.start+he.count-de.start):(++Ie,we[Ie]=he)}we.length=Ie+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let Y=0,de=we.length;Y<de;Y++){let he=we[Y],Fe=Math.floor(he.start/4),Pe=Math.ceil(he.count/4),De=Fe%L.width,$e=Math.floor(Fe/L.width),ut=Pe,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,De,$e,ut,Ee,J,ve,L.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function ce(U,L,J){let ve=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ve=i.TEXTURE_3D);let le=xe(U,L),we=L.source;t.bindTexture(ve,U.__webglTexture,i.TEXTURE0+J);let Ie=n.get(we);if(we.version!==Ie.__version||le===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Ee=_t.getPrimaries(_t.workingColorSpace),nt=L.colorSpace===Ss?null:_t.getPrimaries(L.colorSpace),ht=L.colorSpace===Ss||Ee===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let fe=x(L.image,!1,s.maxTextureSize);fe=Le(L,fe);let Ce=r.convert(L.format,L.colorSpace),Y=r.convert(L.type),de=M(L.internalFormat,Ce,Y,L.normalized,L.colorSpace,L.isVideoTexture);me(ve,L);let he,Fe=L.mipmaps,Pe=L.isVideoTexture!==!0,De=Ie.__version===void 0||le===!0,$e=we.dataReady,ut=S(L,fe);if(L.isDepthTexture)de=g(L.format===Ms,L.type),De&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,de,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,de,fe.width,fe.height,0,Ce,Y,null));else if(L.isDataTexture)if(Fe.length>0){Pe&&De&&t.texStorage2D(i.TEXTURE_2D,ut,de,Fe[0].width,Fe[0].height);for(let Ee=0,nt=Fe.length;Ee<nt;Ee++)he=Fe[Ee],Pe?$e&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,he.width,he.height,Ce,Y,he.data):t.texImage2D(i.TEXTURE_2D,Ee,de,he.width,he.height,0,Ce,Y,he.data);L.generateMipmaps=!1}else Pe?(De&&t.texStorage2D(i.TEXTURE_2D,ut,de,fe.width,fe.height),$e&&Te(L,fe,Ce,Y)):t.texImage2D(i.TEXTURE_2D,0,de,fe.width,fe.height,0,Ce,Y,fe.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Pe&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,de,Fe[0].width,Fe[0].height,fe.depth);for(let Ee=0,nt=Fe.length;Ee<nt;Ee++)if(he=Fe[Ee],L.format!==Zt)if(Ce!==null)if(Pe){if($e)if(L.layerUpdates.size>0){let ht=Du(he.width,he.height,L.format,L.type);for(let Ue of L.layerUpdates){let Ct=he.data.subarray(Ue*ht/he.data.BYTES_PER_ELEMENT,(Ue+1)*ht/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Ue,he.width,he.height,1,Ce,Ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,he.width,he.height,fe.depth,Ce,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,de,he.width,he.height,fe.depth,0,he.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,he.width,he.height,fe.depth,Ce,Y,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,de,he.width,he.height,fe.depth,0,Ce,Y,he.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Pe&&De&&t.texStorage2D(i.TEXTURE_2D,ut,de,Fe[0].width,Fe[0].height);for(let Ee=0,nt=Fe.length;Ee<nt;Ee++)he=Fe[Ee],L.format!==Zt?Ce!==null?Pe?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,de,he.width,he.height,0,he.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?$e&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,he.width,he.height,Ce,Y,he.data):t.texImage2D(i.TEXTURE_2D,Ee,de,he.width,he.height,0,Ce,Y,he.data)}else if(L.isDataArrayTexture)if(Pe){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,de,fe.width,fe.height,fe.depth),$e)if(L.layerUpdates.size>0){let Ee=Du(fe.width,fe.height,L.format,L.type);for(let nt of L.layerUpdates){let ht=fe.data.subarray(nt*Ee/fe.data.BYTES_PER_ELEMENT,(nt+1)*Ee/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,fe.width,fe.height,1,Ce,Y,ht)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Y,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,fe.width,fe.height,fe.depth,0,Ce,Y,fe.data);else if(L.isData3DTexture)Pe?(De&&t.texStorage3D(i.TEXTURE_3D,ut,de,fe.width,fe.height,fe.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Y,fe.data)):t.texImage3D(i.TEXTURE_3D,0,de,fe.width,fe.height,fe.depth,0,Ce,Y,fe.data);else if(L.isFramebufferTexture){if(De)if(Pe)t.texStorage2D(i.TEXTURE_2D,ut,de,fe.width,fe.height);else{let Ee=fe.width,nt=fe.height;for(let ht=0;ht<ut;ht++)t.texImage2D(i.TEXTURE_2D,ht,de,Ee,nt,0,Ce,Y,null),Ee>>=1,nt>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){let Ee=i.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),fe.parentNode!==Ee){Ee.appendChild(fe),f.add(L),Ee.onpaint=nt=>{let ht=nt.changedElements;for(let Ue of f)ht.includes(Ue.image)&&(Ue.needsUpdate=!0)},Ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let ht=i.RGBA,Ue=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ht,Ue,Ct,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Pe&&De){let Ee=Be(Fe[0]);t.texStorage2D(i.TEXTURE_2D,ut,de,Ee.width,Ee.height)}for(let Ee=0,nt=Fe.length;Ee<nt;Ee++)he=Fe[Ee],Pe?$e&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ce,Y,he):t.texImage2D(i.TEXTURE_2D,Ee,de,Ce,Y,he);L.generateMipmaps=!1}else if(Pe){if(De){let Ee=Be(fe);t.texStorage2D(i.TEXTURE_2D,ut,de,Ee.width,Ee.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Y,fe)}else t.texImage2D(i.TEXTURE_2D,0,de,Ce,Y,fe);b(L)&&L.mipmapsAutoUpdate===!0&&_(ve),Ie.__version=we.version,L.onUpdate&&L.onUpdate(L)}U.__version=L.version}function Re(U,L,J){if(L.image.length!==6)return;let ve=xe(U,L),le=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+J);let we=n.get(le);if(le.version!==we.__version||ve===!0){t.activeTexture(i.TEXTURE0+J);let Ie=_t.getPrimaries(_t.workingColorSpace),ue=L.colorSpace===Ss?null:_t.getPrimaries(L.colorSpace),fe=L.colorSpace===Ss||Ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=L.isCompressedTexture||L.image[0].isCompressedTexture,Y=L.image[0]&&L.image[0].isDataTexture,de=[];for(let Ue=0;Ue<6;Ue++)!Ce&&!Y?de[Ue]=x(L.image[Ue],!0,s.maxCubemapSize):de[Ue]=Y?L.image[Ue].image:L.image[Ue],de[Ue]=Le(L,de[Ue]);let he=de[0],Fe=r.convert(L.format,L.colorSpace),Pe=r.convert(L.type),De=M(L.internalFormat,Fe,Pe,L.normalized,L.colorSpace),$e=L.isVideoTexture!==!0,ut=we.__version===void 0||ve===!0,Ee=le.dataReady,nt=S(L,he);me(i.TEXTURE_CUBE_MAP,L);let ht;if(L.isDepthTexture){if(De=g(L.format===Ms,L.type),ut)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,he.width,he.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,he.width,he.height,0,Fe,Pe,null)}else if(Ce){$e&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,De,he.width,he.height);for(let Ue=0;Ue<6;Ue++){ht=de[Ue].mipmaps;for(let Ct=0;Ct<ht.length;Ct++){let un=ht[Ct];L.format!==Zt?Fe!==null?$e?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ct,0,0,un.width,un.height,Fe,un.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ct,De,un.width,un.height,0,un.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ct,0,0,un.width,un.height,Fe,Pe,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ct,De,un.width,un.height,0,Fe,Pe,un.data)}}}else{if(ht=L.mipmaps,$e&&ut){ht.length>0&&nt++;let Ue=Be(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,De,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(Y){$e?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,de[Ue].width,de[Ue].height,Fe,Pe,de[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,de[Ue].width,de[Ue].height,0,Fe,Pe,de[Ue].data);for(let Ct=0;Ct<ht.length;Ct++){let Os=ht[Ct].image[Ue].image;$e?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ct+1,0,0,Os.width,Os.height,Fe,Pe,Os.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ct+1,De,Os.width,Os.height,0,Fe,Pe,Os.data)}}else{$e?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Fe,Pe,de[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,Fe,Pe,de[Ue]);for(let Ct=0;Ct<ht.length;Ct++){let un=ht[Ct];$e?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ct+1,0,0,Fe,Pe,un.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ct+1,De,Fe,Pe,un.image[Ue])}}}b(L)&&L.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),we.__version=le.version,L.onUpdate&&L.onUpdate(L)}U.__version=L.version}function Me(U,L,J,ve,le,we){let Ie=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),fe=M(J.internalFormat,Ie,ue,J.normalized,J.colorSpace),Ce=n.get(L),Y=n.get(J);if(Y.__renderTarget=L,!Ce.__hasExternalTextures){let de=Math.max(1,L.width>>we),he=Math.max(1,L.height>>we);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,we,fe,de,he,L.depth,0,Ie,ue,null):t.texImage2D(le,we,fe,de,he,0,Ie,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ee(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,le,Y.__webglTexture,0,Z(L)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,le,Y.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(U,L,J){if(i.bindRenderbuffer(i.RENDERBUFFER,U),L.depthBuffer){let ve=L.depthTexture,le=ve&&ve.isDepthTexture?ve.type:null,we=g(L.stencilBuffer,le),Ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(L),we,L.width,L.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(L),we,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,we,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,U)}else{let ve=L.textures;for(let le=0;le<ve.length;le++){let we=ve[le],Ie=r.convert(we.format,we.colorSpace),ue=r.convert(we.type),fe=M(we.internalFormat,Ie,ue,we.normalized,we.colorSpace);ee(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(L),fe,L.width,L.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(L),fe,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,fe,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(U,L,J){let ve=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(L.depthTexture);le.__renderTarget=L;let we=ve?L.depthTexture.image[0]:L.depthTexture.image;(!le.__webglTexture||we.width!==L.width||we.height!==L.height)&&(we.width=L.width,we.height=L.height,L.depthTexture.needsUpdate=!0),ve?se(L.depthTexture,0):K(L.depthTexture,0);let Ie=le.__webglTexture,ue=Z(L),fe=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ce=L.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===_s)ee(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,fe,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,fe,Ie,0);else if(L.depthTexture.format===Ms)ee(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,fe,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,fe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(U){let L=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==U.depthTexture){let ve=U.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ve){let le=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ve.removeEventListener("dispose",le)};ve.addEventListener("dispose",le),L.__depthDisposeCallback=le}L.__boundDepthTexture=ve}if(U.depthTexture&&!L.__autoAllocateDepthBuffer)if(J)for(let ve=0;ve<6;ve++)_e(L.__webglFramebuffer[ve],U,ve);else U.texture.mipmaps.length>0?_e(L.__webglFramebuffer[0],U,0):_e(L.__webglFramebuffer,U,0);else if(J){L.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[ve]),L.__webglDepthbuffer[ve]===void 0)L.__webglDepthbuffer[ve]=i.createRenderbuffer(),be(L.__webglDepthbuffer[ve],U,!1);else{let le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=L.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,we)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),be(L.__webglDepthbuffer,U,!1);else{let le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(U,L,J){let ve=n.get(U);L!==void 0&&Me(ve.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ye(U)}function Ae(U){let L=U.texture,J=n.get(U),ve=n.get(L);U.addEventListener("dispose",I),T(U);let le=U.textures,we=U.isWebGLCubeRenderTarget===!0,Ie=le.length>1;if(Ie||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=L.version,o.memory.textures++),we){J.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(L.mipmaps.length>0){J.__webglFramebuffer[ue]=[];for(let fe=0;fe<L.mipmaps.length;fe++)J.__webglFramebuffer[ue][fe]=i.createFramebuffer()}else J.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(L.mipmaps.length>0){J.__webglFramebuffer=[];for(let ue=0;ue<L.mipmaps.length;ue++)J.__webglFramebuffer[ue]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ue=0,fe=le.length;ue<fe;ue++){let Ce=n.get(le[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&ee(U)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ue=0;ue<le.length;ue++){let fe=le[ue];J.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ue]);let Ce=r.convert(fe.format,fe.colorSpace),Y=r.convert(fe.type),de=M(fe.internalFormat,Ce,Y,fe.normalized,fe.colorSpace,U.isXRRenderTarget===!0),he=Z(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,de,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,J.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),be(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),me(i.TEXTURE_CUBE_MAP,L);for(let ue=0;ue<6;ue++)if(L.mipmaps.length>0)for(let fe=0;fe<L.mipmaps.length;fe++)Me(J.__webglFramebuffer[ue][fe],U,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else Me(J.__webglFramebuffer[ue],U,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);b(L)?_(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ue=0,fe=le.length;ue<fe;ue++){let Ce=le[ue],Y=n.get(Ce),de=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Y.__webglTexture),me(de,Ce),Me(J.__webglFramebuffer,U,Ce,i.COLOR_ATTACHMENT0+ue,de,0),b(Ce)&&_(de)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ue=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ve.__webglTexture),me(ue,L),L.mipmaps.length>0)for(let fe=0;fe<L.mipmaps.length;fe++)Me(J.__webglFramebuffer[fe],U,L,i.COLOR_ATTACHMENT0,ue,fe);else Me(J.__webglFramebuffer,U,L,i.COLOR_ATTACHMENT0,ue,0);b(L)?_(ue):L.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&ye(U)}function H(U){let L=U.textures;for(let J=0,ve=L.length;J<ve;J++){let le=L[J];if(b(le)&&le.mipmapsAutoUpdate===!0){let we=w(U),Ie=n.get(le).__webglTexture;t.bindTexture(we,Ie),_(we),t.unbindTexture()}}}let et=[];function W(U){if(U.samples>0){if(ee(U)===!1){let L=U.textures,J=U.width,ve=U.height,le=i.COLOR_BUFFER_BIT,we=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(U),ue=L.length>1;if(ue)for(let Ce=0;Ce<L.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<L.length;Ce++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let Y=n.get(L[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,J,ve,0,0,J,ve,le,i.NEAREST),h===!0&&(et.length=0,et.push(i.COLOR_ATTACHMENT0+Ce),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&et.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<L.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let Y=n.get(L[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&h){let L=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Z(U){return Math.min(s.maxSamples,U.samples)}function ee(U){let L=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Xe(U){let L=o.render.frame;u.get(U)!==L&&(u.set(U,L),U.update())}function Le(U,L){let J=U.colorSpace,ve=U.format,le=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==jo&&J!==Ss&&(_t.getTransfer(J)===At?(ve!==Zt||le!==Fn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",J)),L}function Be(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=te,this.setTexture3D=oe,this.setTextureCube=se,this.rebindTextures=Se,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ee,this.dispose=P}function P2(i,e){function t(n,s=Ss){let r,o=_t.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===_u)return i.RGB;if(n===Zt)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===on)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===wa||n===Ma||n===Sa||n===Ta)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===vc||n===xc||n===yc||n===_c||n===Aa||n===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===vc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Mc||n===Sc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Fc||n===zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===kc||n===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===Ea||n===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D2=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ke({vertexShader:L2,fragmentShader:D2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",h=1,c=null,u=null,f=null,a=null,p=null,v=null,y=typeof XRWebGLBinding<"u",d=new Gu,m={},x=t.getContextAttributes(),b=null,_=null,w=[],M=[],g=new tt,S=null,T=null,A=new Mn;A.viewport=new Ze;let E=new Mn;E.viewport=new Ze;let I=[A,E],R=new ec,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=w[k];return K===void 0&&(K=new ao,w[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=w[k];return K===void 0&&(K=new ao,w[k]=K),K.getGripSpace()},this.getHand=function(k){let K=w[k];return K===void 0&&(K=new ao,w[k]=K),K.getHandSpace()};function F(k){let K=M.indexOf(k.inputSource);if(K===-1)return;let te=w[K];te!==void 0&&(te.update(k.inputSource,k.frame,c||o),te.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let k=0;k<w.length;k++){let K=M[k];K!==null&&(M[k]=null,w[k].disconnect(K))}C=null,P=null,d.reset();for(let k in m)delete m[k];if(e.setRenderTarget(b),p=null,a=null,f=null,s=null,_=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),T!==null){let k=T.camera;k.fov=T.fov,k.zoom=T.zoom,k.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return a!==null?a:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,oe=null,se=null;x.depth&&(se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=x.stencil?Ms:_s,oe=x.stencil?wr:li);let ge={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),a=f.createProjectionLayer(ge),s.updateRenderState({layers:[a]}),e.setPixelRatio(1),e.setSize(a.textureWidth,a.textureHeight,!1),_=new zt(a.textureWidth,a.textureHeight,{format:Zt,type:Fn,depthTexture:new Gn(a.textureWidth,a.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1,storeMultisampledDepthBuffer:a.ignoreDepthValues===!1,storeMultisampledStencilBuffer:a.ignoreDepthValues===!1})}else{let te={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new zt(p.framebufferWidth,p.framebufferHeight,{format:Zt,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(l),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function O(k){for(let K=0;K<k.removed.length;K++){let te=k.removed[K],oe=M.indexOf(te);oe>=0&&(M[oe]=null,w[oe].disconnect(te))}for(let K=0;K<k.added.length;K++){let te=k.added[K],oe=M.indexOf(te);if(oe===-1){for(let ge=0;ge<w.length;ge++)if(ge>=M.length){M.push(te),oe=ge;break}else if(M[ge]===null){M[ge]=te,oe=ge;break}if(oe===-1)break}let se=w[oe];se&&se.connect(te)}}function D(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let K=k.near,te=k.far;d.texture!==null&&(d.depthNear>0&&(K=d.depthNear),d.depthFar>0&&(te=d.depthFar)),R.near=E.near=A.near=K,R.far=E.far=A.far=te,(C!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=k.layers.mask|6,A.layers.mask=R.layers.mask&-5,E.layers.mask=R.layers.mask&-3;let oe=k.parent,se=R.cameras;D(R,oe);for(let ge=0;ge<se.length;ge++)D(se[ge],oe);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&k.isPerspectiveCamera&&(T={camera:k,fov:k.fov,zoom:k.zoom}),B(k,R,oe)};function B(k,K,te){te===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(te.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=so*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(a===null&&p===null))return h},this.setFoveation=function(k){h=k,a!==null&&(a.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(R)},this.getCameraTexture=function(k){return m[k]};let q=null;function G(k,K){if(u=K.getViewerPose(c||o),v=K,u!==null){let te=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let oe=!1;te.length!==R.cameras.length&&(R.cameras.length=0,oe=!0);for(let Q=0;Q<te.length;Q++){let me=te[Q],xe=null;if(p!==null)xe=p.getViewport(me);else{let Te=f.getViewSubImage(a,me);xe=Te.viewport,Q===0&&(e.setRenderTargetTextures(_,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(_))}let pe=I[Q];pe===void 0&&(pe=new Mn,pe.layers.enable(Q),pe.viewport=new Ze,I[Q]=pe),pe.matrix.fromArray(me.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(me.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(xe.x,xe.y,xe.width,xe.height),Q===0&&(R.matrix.copy(pe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),oe===!0&&R.cameras.push(pe)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Q=f.getDepthInformation(te[0]);Q&&Q.isValid&&Q.texture&&d.init(Q,s.renderState)}if(se&&se.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Q=0;Q<te.length;Q++){let me=te[Q].camera;if(me){let xe=m[me];xe||(xe=new ha,m[me]=xe);let pe=f.getCameraImage(me);xe.sourceTexture=pe}}}}for(let te=0;te<w.length;te++){let oe=M[te],se=w[te];oe!==null&&se!==void 0&&se.update(oe,K,c||o)}q&&q(k,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let j=new wp;j.setAnimationLoop(G),this.setAnimationLoop=function(k){q=k},this.dispose=function(){}}},F2=new at,Lp=new ot;Lp.set(-1,0,0,0,1,0,0,0,1);function z2(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Iu(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,x,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),a(d,m),m.isMeshPhysicalMaterial&&p(d,m,_)):m.isMeshMatcapMaterial?(r(d,m),v(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),y(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?h(d,m,x,b):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Hn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Hn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let x=e.get(m),b=x.envMap,_=x.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(F2.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Lp),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function h(d,m,x,b){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=b*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function a(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,x){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Hn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,m){m.matcap&&(d.matcap.value=m.matcap)}function y(d,m){let x=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N2(i,e,t,n){let s={},r={};function o(x,b){let _=b.program;n.uniformBlockBinding(x,_,s[x.id])}function l(x,b){let _=s[x.id];_===void 0&&(v(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",d));let w=b.program;n.updateUBOMapping(x,w);let M=e.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function h(x){let b=i.createBuffer(),_=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],_=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,g=_.length;M<g;M++){let S=_[M];if(Array.isArray(S))for(let T=0,A=S.length;T<A;T++)u(S[T],M,T,w);else u(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,b,_,w){if(a(x,b,_,w)===!0){let M=x.__offset,g=x.value;if(Array.isArray(g)){let S=0;for(let T=0;T<g.length;T++){let A=g[T],E=y(A,!0);f(A,x.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function f(x,b,_){typeof x=="number"||typeof x=="boolean"?b[_]=x:x.isMatrix3?(b[_]=x.elements[0],b[_+1]=x.elements[1],b[_+2]=x.elements[2],b[_+3]=0,b[_+4]=x.elements[3],b[_+5]=x.elements[4],b[_+6]=x.elements[5],b[_+7]=0,b[_+8]=x.elements[6],b[_+9]=x.elements[7],b[_+10]=x.elements[8],b[_+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-_),_):x.toArray(b,_)}function a(x,b,_,w){let M=x.value,g=b+"_"+_;if(Array.isArray(M)){w[g]===void 0&&(w[g]=[]);let S=w[g],T=!1;for(let A=0;A<M.length;A++)p(M[A],S,A)===!0&&(T=!0);return T}return p(M,w,g)}function p(x,b,_){if(b[_]===void 0)return typeof x=="number"||typeof x=="boolean"?b[_]=x:ArrayBuffer.isView(x)?b[_]=x.slice():b[_]=x.clone(),!0;{let w=b[_];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return b[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function v(x){let b=x.uniforms,_=0,w=16;for(let g=0,S=b.length;g<S;g++){let T=Array.isArray(b[g])?b[g]:[b[g]];for(let A=0,E=T.length;A<E;A++){let I=T[A],R=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(b[g])||Array.isArray(I.value),P=_;for(let N=0,O=R.length;N<O;N++){let D=R[N],B=y(D,C),q=_%w,G=q%B.boundary,j=q+G;_+=G,j!==0&&w-j<B.storage&&(_+=w-j),N===0&&(P=_),_+=B.storage}let F=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new F((_-P)/Float32Array.BYTES_PER_ELEMENT),I.__offset=P}}let M=_%w;return M>0&&(_+=w-M),x.__size=_,x.__cache={},this}function y(x,b){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):it("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function d(x){let b=x.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:l,dispose:m}}var k2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function U2(){return Ji===null&&(Ji=new Pt(k2,16,16,ji,Tn),Ji.name="DFG_LUT",Ji.minFilter=pt,Ji.magFilter=pt,Ji.wrapS=Gi,Ji.wrapT=Gi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Xc=class{constructor(e={}){let{canvas:t=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:a=!1,outputBufferType:p=Fn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let y=p,d=new Set([uc,hc,cc]),m=new Set([Fn,li,go,wr,ac,lc]),x=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,M=null,g=[],S=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,I=null,R=null,C=null,P=null;this._outputColorSpace=si;let F=0,N=0,O=null,D=-1,B=null,q=new Ze,G=new Ze,j=null,k=new je(0),K=0,te=t.width,oe=t.height,se=1,ge=null,ne=null,Q=new Ze(0,0,te,oe),me=new Ze(0,0,te,oe),xe=!1,pe=new Xi,Te=new Nl,ce=!1,Re=!1,Me=new at,be=new V,_e=new Ze,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ae(){return O===null?se:1}let H=n;function et(z,$){return t.getContext(z,$)}let W,Z,ee,Xe,Le,Be,U,L,J,ve,le,we,Ie,ue,fe,Ce,Y,de,he,Fe,Pe,De,$e;try{let z={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),H===null){let $="webgl2";if(H=et($,z),H===null)throw et($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(z){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),st("WebGLRenderer: "+z.message),z}function ut(){W=new $x(H),W.init(),Pe=new P2(H,W),Z=new Ux(H,W,e,Pe),ee=new R2(H,W),Z.reversedDepthBuffer&&a&&ee.buffers.depth.setReversed(!0),R=H.createFramebuffer(),C=H.createFramebuffer(),P=H.createFramebuffer(),Xe=new Kx(H),Le=new m2,Be=new I2(H,W,ee,Le,Z,Pe,Xe),U=new Zx(A),L=new eg(H),De=new Nx(H,L),J=new jx(H,L,Xe,De),ve=new ey(H,J,L,De,Xe),de=new Qx(H,Z,Be),fe=new Ox(Le),le=new p2(A,U,W,Z,De,fe),we=new z2(A,Le),Ie=new v2,ue=new M2(W),Y=new zx(A,U,ee,ve,v,h),Ce=new C2(A,ve,Z),$e=new N2(H,Xe,Z,ee),he=new kx(H,W,Xe),Fe=new Jx(H,W,Xe),Xe.programs=le.programs,A.capabilities=Z,A.extensions=W,A.properties=Le,A.renderLists=Ie,A.shadowMap=Ce,A.state=ee,A.info=Xe}y!==Fn&&(T=new ny(y,t.width,t.height,l,s,r));let Ee=new Hu(A,H);this.xr=Ee,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let z=W.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=W.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(z){z!==void 0&&(se=z,this.setSize(te,oe,!1))},this.getSize=function(z){return z.set(te,oe)},this.setSize=function(z,$,ae=!0){if(Ee.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}te=z,oe=$,t.width=Math.floor(z*se),t.height=Math.floor($*se),ae===!0&&(t.style.width=z+"px",t.style.height=$+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,z,$)},this.getDrawingBufferSize=function(z){return z.set(te*se,oe*se).floor()},this.setDrawingBufferSize=function(z,$,ae){te=z,oe=$,se=ae,t.width=Math.floor(z*ae),t.height=Math.floor($*ae),this.setViewport(0,0,z,$)},this.setEffects=function(z){if(y===Fn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let $=0;$<z.length;$++)if(z[$].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(q)},this.getViewport=function(z){return z.copy(Q)},this.setViewport=function(z,$,ae,ie){z.isVector4?Q.set(z.x,z.y,z.z,z.w):Q.set(z,$,ae,ie),ee.viewport(q.copy(Q).multiplyScalar(Ae()).round())},this.getScissor=function(z){return z.copy(me)},this.setScissor=function(z,$,ae,ie){z.isVector4?me.set(z.x,z.y,z.z,z.w):me.set(z,$,ae,ie),ee.scissor(G.copy(me).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(z){ee.setScissorTest(xe=z)},this.setOpaqueSort=function(z){ge=z},this.setTransparentSort=function(z){ne=z},this.getClearColor=function(z){return z.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(z=!0,$=!0,ae=!0){let ie=0;if(z){let re=!1;if(O!==null){let ke=O.texture.format;re=d.has(ke)}if(re){let ke=O.texture.type,Ge=m.has(ke),Ne=Y.getClearColor(),Ve=Y.getClearAlpha(),Ye=Ne.r,lt=Ne.g,xt=Ne.b;Ge?(x[0]=Ye,x[1]=lt,x[2]=xt,x[3]=Ve,H.clearBufferuiv(H.COLOR,0,x)):(b[0]=Ye,b[1]=lt,b[2]=xt,b[3]=Ve,H.clearBufferiv(H.COLOR,0,b))}else ie|=H.COLOR_BUFFER_BIT}$&&(ie|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ie|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&H.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),I=z},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Y.dispose(),Ie.dispose(),ue.dispose(),Be.dispose(),Le.dispose(),U.dispose(),ve.dispose(),J.dispose(),De.dispose(),$e.dispose(),le.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Df),Ee.removeEventListener("sessionend",Ff),fr.stop()};function nt(z){z.preventDefault(),Qo("WebGLRenderer: Context Lost."),E=!0}function ht(){Qo("WebGLRenderer: Context Restored."),E=!1;let z=Xe.autoReset,$=Ce.enabled,ae=Ce.autoUpdate,ie=Ce.needsUpdate,re=Ce.type;ut(),Xe.autoReset=z,Ce.enabled=$,Ce.autoUpdate=ae,Ce.needsUpdate=ie,Ce.type=re}function Ue(z){st("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Ct(z){let $=z.target;$.removeEventListener("dispose",Ct),un($)}function un(z){Os(z),Le.remove(z)}function Os(z){let $=Le.get(z).programs;$!==void 0&&($.forEach(function(ae){le.releaseProgram(ae)}),z.isShaderMaterial&&le.releaseShaderCache(z))}this.renderBufferDirect=function(z,$,ae,ie,re,ke){$===null&&($=ye);let Ge=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ne=J0(z,$,ae,ie,re);ee.setMaterial(ie,Ge);let Ve=ae.index,Ye=1;if(ie.wireframe===!0){if(Ve=J.getWireframeAttribute(ae),Ve===void 0)return;Ye=2}let lt=ae.drawRange,xt=ae.attributes.position,He=lt.start*Ye,yt=(lt.start+lt.count)*Ye;ke!==null&&(He=Math.max(He,ke.start*Ye),yt=Math.min(yt,(ke.start+ke.count)*Ye)),Ve!==null?(He=Math.max(He,0),yt=Math.min(yt,Ve.count)):xt!=null&&(He=Math.max(He,0),yt=Math.min(yt,xt.count));let Kt=yt-He;if(Kt<0||Kt===1/0)return;De.setup(re,ie,Ne,ae,Ve);let Ft,Lt=he;if(Ve!==null&&(Ft=L.get(Ve),Lt=Fe,Lt.setIndex(Ft)),re.isMesh)ie.wireframe===!0?(ee.setLineWidth(ie.wireframeLinewidth*Ae()),Lt.setMode(H.LINES)):Lt.setMode(H.TRIANGLES);else if(re.isLine){let In=ie.linewidth;In===void 0&&(In=1),ee.setLineWidth(In*Ae()),re.isLineSegments?Lt.setMode(H.LINES):re.isLineLoop?Lt.setMode(H.LINE_LOOP):Lt.setMode(H.LINE_STRIP)}else re.isPoints?Lt.setMode(H.POINTS):re.isSprite&&Lt.setMode(H.TRIANGLES);if(re.isBatchedMesh)if(W.get("WEBGL_multi_draw"))Lt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let In=re._multiDrawStarts,We=re._multiDrawCounts,Bn=re._multiDrawCount,Tt=Ve?L.get(Ve).bytesPerElement:1,dr=Le.get(ie).currentProgram.getUniforms();for(let Pn=0;Pn<Bn;Pn++)dr.setValue(H,"_gl_DrawID",Pn),Lt.render(In[Pn]/Tt,We[Pn])}else if(re.isInstancedMesh)Lt.renderInstances(He,Kt,re.count);else if(ae.isInstancedBufferGeometry){let In=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,We=Math.min(ae.instanceCount,In);Lt.renderInstances(He,Kt,We)}else Lt.render(He,Kt)};function Lf(z,$,ae,ie){I!==null&&z.isNodeMaterial&&I.setObject(ie,z),ce===!0&&fe.setState(z,ae,!1),z.transparent===!0&&z.side===gt&&z.forceSinglePass===!1?(z.side=Hn,z.needsUpdate=!0,Oo(z,$,ie),z.side=Yi,z.needsUpdate=!0,Oo(z,$,ie),z.side=gt):Oo(z,$,ie)}this.compile=function(z,$,ae=null){ae===null&&(ae=z),I!==null&&I.renderStart(z,$,ae),M=ue.get(ae),M.init($),S.push(M),ae.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),z!==ae&&z.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Re=this.localClippingEnabled,ce=fe.init(this.clippingPlanes,Re),ce===!0&&fe.setGlobalState(this.clippingPlanes,$),I!==null&&Ce.render(M.state.shadowsArray,ae,$);let ie=new Set;return z.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let ke=re.material;if(ke)if(Array.isArray(ke))for(let Ge=0;Ge<ke.length;Ge++){let Ne=ke[Ge];Lf(Ne,ae,$,re),ie.add(Ne)}else Lf(ke,ae,$,re),ie.add(ke)}),M=S.pop(),I!==null&&I.renderEnd(),ie},this.compileAsync=function(z,$,ae=null){let ie=this.compile(z,$,ae);return new Promise(re=>{function ke(){if(ie.forEach(function(Ge){let Ve=Le.get(Ge).currentProgram;(Ve===void 0||Ve.isReady())&&ie.delete(Ge)}),ie.size===0){re(z);return}setTimeout(ke,10)}W.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Mh=null;function $0(z){Mh&&Mh(z)}function Df(){fr.stop()}function Ff(){fr.start()}let fr=new wp;fr.setAnimationLoop($0),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(z){Mh=z,Ee.setAnimationLoop(z),z===null?fr.stop():fr.start()},Ee.addEventListener("sessionstart",Df),Ee.addEventListener("sessionend",Ff),this.render=function(z,$){if($!==void 0&&$.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(z,$);let ae=Ee.enabled===!0&&Ee.isPresenting===!0,ie=T!==null&&(O===null||ae)&&T.begin(A,O);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera($),$=Ee.getCamera()),z.isScene===!0&&z.onBeforeRender(A,z,$,O),M=ue.get(z,S.length),M.init($),M.state.textureUnits=Be.getTextureUnits(),S.push(M),Me.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Te.setFromArrayCamera($):pe.setFromProjectionMatrix(Me,di,$.reversedDepth),Re=this.localClippingEnabled,ce=fe.init(this.clippingPlanes,Re),w=Ie.get(z,g.length),w.init(),g.push(w),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Ge=A.xr.getDepthSensingMesh();Ge!==null&&Sh(Ge,$,-1/0,A.sortObjects)}Sh(z,$,0,A.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(ge,ne),Se=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Se&&Y.addToRenderList(w,z),this.info.autoReset===!0&&this.info.reset(),ce===!0&&fe.beginShadows();let re=M.state.shadowsArray;if(Ce.render(re,z,$),ce===!0&&fe.endShadows(),(ie&&T.hasRenderPass())===!1){let Ge=w.opaque,Ne=w.transmissive;if(M.setupLights(),$.isArrayCamera){let Ve=$.cameras;if(Ne.length>0)for(let Ye=0,lt=Ve.length;Ye<lt;Ye++){let xt=Ve[Ye];Nf(Ge,Ne,z,xt)}Se&&Y.render(z);for(let Ye=0,lt=Ve.length;Ye<lt;Ye++){let xt=Ve[Ye];zf(w,z,xt,xt.viewport)}}else Ne.length>0&&Nf(Ge,Ne,z,$),Se&&Y.render(z),zf(w,z,$)}O!==null&&N===0&&(Be.updateMultisampleRenderTarget(O),Be.updateRenderTargetMipmap(O)),ie&&T.end(A),z.isScene===!0&&z.onAfterRender(A,z,$),De.resetDefaultState(),D=-1,B=null,S.pop(),S.length>0?(M=S[S.length-1],Be.setTextureUnits(M.state.textureUnits),ce===!0&&fe.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,I!==null&&I.renderEnd()};function Sh(z,$,ae,ie){if(z.visible===!1)return;if(z.layers.test($.layers)){if(z.isGroup)ae=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update($);else if(z.isLight)M.pushLight(z),z.castShadow&&M.pushShadow(z);else if(z.isSprite){let Ge=$.isArrayCamera?Te:pe;if(!z.frustumCulled||z.intersectsFrustum(Ge)){ie&&_e.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Me);let Ne=ve.update(z),Ve=z.material;Ve.visible&&w.push(z,Ne,Ve,ae,_e.z,null,$)}}else if(z.isMesh||z.isLine||z.isPoints){let Ge=$.isArrayCamera?Te:pe;if(!z.frustumCulled||z.intersectsFrustum(Ge)){let Ne=ve.update(z),Ve=z.material;if(ie&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),_e.copy(z.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),_e.copy(Ne.boundingSphere.center)),_e.applyMatrix4(z.matrixWorld).applyMatrix4(Me)),Array.isArray(Ve)){let Ye=Ne.groups;for(let lt=0,xt=Ye.length;lt<xt;lt++){let He=Ye[lt],yt=Ve[He.materialIndex];yt&&yt.visible&&w.push(z,Ne,yt,ae,_e.z,He,$)}}else Ve.visible&&w.push(z,Ne,Ve,ae,_e.z,null,$)}}}let ke=z.children;for(let Ge=0,Ne=ke.length;Ge<Ne;Ge++)Sh(ke[Ge],$,ae,ie)}function zf(z,$,ae,ie){let{opaque:re,transmissive:ke,transparent:Ge}=z;M.setupLightsView(ae),ce===!0&&fe.setGlobalState(A.clippingPlanes,ae),ie&&ee.viewport(q.copy(ie)),re.length>0&&Ka(re,$,ae),ke.length>0&&Ka(ke,$,ae),Ge.length>0&&Ka(Ge,$,ae),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Nf(z,$,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let He=W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new zt(1,1,{generateMipmaps:!0,type:He?Tn:Fn,minFilter:Yt,samples:Math.max(4,Z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let ke=M.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||q;ke.setSize(Ge.z*A.transmissionResolutionScale,Ge.w*A.transmissionResolutionScale);let Ne=A.getRenderTarget(),Ve=A.getActiveCubeFace(),Ye=A.getActiveMipmapLevel();A.setRenderTarget(ke),A.getClearColor(k),K=A.getClearAlpha(),K<1&&A.setClearColor(16777215,.5),A.clear(),Se&&Y.render(ae);let lt=A.toneMapping;A.toneMapping=$i;let xt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),ce===!0&&fe.setGlobalState(A.clippingPlanes,ie),Ka(z,ae,ie),Be.updateMultisampleRenderTarget(ke),Be.updateRenderTargetMipmap(ke),W.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let yt=0,Kt=$.length;yt<Kt;yt++){let Ft=$[yt],{object:Lt,geometry:In,material:We,group:Bn}=Ft;if(We.side===gt&&Lt.layers.test(ie.layers)){let Tt=We.side;We.side=Hn,We.needsUpdate=!0,kf(Lt,ae,ie,In,We,Bn),We.side=Tt,We.needsUpdate=!0,He=!0}}He===!0&&(Be.updateMultisampleRenderTarget(ke),Be.updateRenderTargetMipmap(ke))}A.setRenderTarget(Ne,Ve,Ye),A.setClearColor(k,K),xt!==void 0&&(ie.viewport=xt),A.toneMapping=lt}function Ka(z,$,ae){let ie=$.isScene===!0?$.overrideMaterial:null;for(let re=0,ke=z.length;re<ke;re++){let Ge=z[re],{object:Ne,geometry:Ve,group:Ye}=Ge,lt=Ge.material;lt.allowOverride===!0&&ie!==null&&(lt=ie),Ne.layers.test(ae.layers)&&kf(Ne,$,ae,Ve,lt,Ye)}}function kf(z,$,ae,ie,re,ke){I!==null&&re.isNodeMaterial&&I.setObject(z,re),z.onBeforeRender(A,$,ae,ie,re,ke),z.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),re.onBeforeRender(A,$,ae,ie,z,ke),re.transparent===!0&&re.side===gt&&re.forceSinglePass===!1?(re.side=Hn,re.needsUpdate=!0,A.renderBufferDirect(ae,$,ie,re,z,ke),re.side=Yi,re.needsUpdate=!0,A.renderBufferDirect(ae,$,ie,re,z,ke),re.side=gt):A.renderBufferDirect(ae,$,ie,re,z,ke),z.onAfterRender(A,$,ae,ie,re,ke)}function Uf(z){let $=0;for(let ae of z)ae.texture!==null&&$++;return $}function Oo(z,$,ae){$.isScene!==!0&&($=ye);let ie=Le.get(z),re=M.state.lights,ke=M.state.shadowsArray,Ge=re.state.version,Ne=le.getParameters(z,re.state,ke,$,ae,M.state.lightProbeGridArray),Ve=le.getProgramCacheKey(Ne),Ye=ie.programs;ie.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?$.environment:null,ie.fog=$.fog;let lt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;ie.envMap=U.get(z.envMap||ie.environment,lt),ie.envMapRotation=ie.environment!==null&&z.envMap===null?$.environmentRotation:z.envMapRotation,Ye===void 0&&(z.addEventListener("dispose",Ct),Ye=new Map,ie.programs=Ye,ie.programVariants=new Map);let xt=Ye.get(Ve);if(xt!==void 0){if(ie.currentProgram===xt&&ie.lightsStateVersion===Ge)return Bf(z,Ne),xt}else Ne.uniforms=le.getUniforms(z),I!==null&&z.isNodeMaterial&&I.build(z,ae,Ne),z.onBeforeCompile(Ne,A),xt=le.acquireProgram(Ne,Ve),Ye.set(Ve,xt),ie.uniforms=Ne.uniforms;let He=ie.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(He.clippingPlanes=fe.uniform),Bf(z,Ne),ie.needsLights=Q0(z),ie.lightsStateVersion=Ge,ie.needsLights&&(He.ambientLightColor.value=re.state.ambient,He.lightProbe.value=re.state.probe,He.sunLights.value=re.state.sun,He.sunLightShadows.value=re.state.sunShadow,He.directionalLights.value=re.state.directional,He.directionalLightShadows.value=re.state.directionalShadow,He.spotLights.value=re.state.spot,He.spotLightShadows.value=re.state.spotShadow,He.rectAreaLights.value=re.state.rectArea,He.ltc_1.value=re.state.rectAreaLTC1,He.ltc_2.value=re.state.rectAreaLTC2,He.pointLights.value=re.state.point,He.pointLightShadows.value=re.state.pointShadow,He.hemisphereLights.value=re.state.hemi,He.sunShadowMatrix.value=re.state.sunShadowMatrix,He.sunShadowCascade.value=re.state.sunShadowCascade,He.directionalShadowMatrix.value=re.state.directionalShadowMatrix,He.spotLightMatrix.value=re.state.spotLightMatrix,He.spotLightMap.value=re.state.spotLightMap,He.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=Uf(M.state.lightProbeGridArray),ie.currentProgram=xt,ie.uniformsList=null,xt}function j0(z,$,ae,ie,re){let ke=Le.get(z),Ge=ke.currentProgram.id+","+ie+","+re,Ne=ke.programVariants.get(Ge);return Ne===void 0?(Ne=Oo(z,$,ae),ke.programVariants.set(Ge,Ne)):(ke.currentProgram=Ne,ke.uniformsList=null,ke.outputColorSpace=ie,ke.toneMapping=re),Ne}function Of(z){if(z.uniformsList===null){let $=z.currentProgram.getUniforms();z.uniformsList=xo.seqWithValue($.seq,z.uniforms)}return z.uniformsList}function Bf(z,$){let ae=Le.get(z);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function J0(z,$,ae,ie,re){$.isScene!==!0&&($=ye),Be.resetTextureUnits();let ke=$.fog,Ge=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?$.environment:null,Ne=O===null?A.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:_t.workingColorSpace,Ve=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ye=U.get(ie.envMap||Ge,Ve),lt=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,xt=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),He=!!ae.morphAttributes.position,yt=!!ae.morphAttributes.normal,Kt=!!ae.morphAttributes.color,Ft=$i;ie.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ft=A.toneMapping);let Lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,In=Lt!==void 0?Lt.length:0,We=Le.get(ie),Bn=M.state.lights;if(ce===!0&&(Re===!0||z!==B)){let Ot=z===B&&ie.id===D;fe.setState(ie,z,Ot)}let Tt=!1,dr=!1;ie.version===We.__version?We.needsLights&&We.lightsStateVersion!==Bn.state.version||re.isBatchedMesh&&We.batching===!1||!re.isBatchedMesh&&We.batching===!0||re.isBatchedMesh&&We.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&We.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&We.instancing===!1||!re.isInstancedMesh&&We.instancing===!0||re.isSkinnedMesh&&We.skinning===!1||!re.isSkinnedMesh&&We.skinning===!0||re.isInstancedMesh&&We.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&We.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&We.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&We.instancingMorph===!1&&re.morphTexture!==null||We.envMap!==Ye||ie.fog===!0&&We.fog!==ke||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==fe.numPlanes||We.numIntersection!==fe.numIntersection)||We.vertexAlphas!==lt||We.vertexTangents!==xt||We.morphTargets!==He||We.morphNormals!==yt||We.morphColors!==Kt||We.morphTargetsCount!==In||We.numLightProbeGrids!==Uf(M.state.lightProbeGridArray)?Tt=!0:(We.outputColorSpace!==Ne||We.toneMapping!==Ft)&&(dr=!0):(Tt=!0,We.__version=ie.version);let Pn=We.currentProgram;(Tt===!0||dr===!0)&&(Pn=dr===!0?j0(ie,$,re,Ne,Ft):Oo(ie,$,re),I&&ie.isNodeMaterial&&I.onUpdateProgram(ie,Pn,We));let Qa=!1,Bs=!1,pr=!1,wt=Pn.getUniforms(),wn=We.uniforms;if(ee.useProgram(Pn.program)&&(Qa=!0,Bs=!0,pr=!0),ie.id!==D&&(D=ie.id,Bs=!0),Qa||B!==z){ee.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),wt.setValue(H,"projectionMatrix",z.projectionMatrix),wt.setValue(H,"viewMatrix",z.matrixWorldInverse);let fn=wt.map.cameraPosition;fn!==void 0&&fn.setValue(H,be.setFromMatrixPosition(z.matrixWorld)),Z.logarithmicDepthBuffer&&wt.setValue(H,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&wt.setValue(H,"isOrthographic",z.isOrthographicCamera===!0),B!==z&&(B=z,Bs=!0,pr=!0)}if(We.needsLights&&(Bn.state.sunShadowMap.length>0&&wt.setValue(H,"sunShadowMap",Bn.state.sunShadowMap,Be),Bn.state.directionalShadowMap.length>0&&wt.setValue(H,"directionalShadowMap",Bn.state.directionalShadowMap,Be),Bn.state.spotShadowMap.length>0&&wt.setValue(H,"spotShadowMap",Bn.state.spotShadowMap,Be),Bn.state.pointShadowMap.length>0&&wt.setValue(H,"pointShadowMap",Bn.state.pointShadowMap,Be)),re.isSkinnedMesh){wt.setOptional(H,re,"bindMatrix"),wt.setOptional(H,re,"bindMatrixInverse");let Ot=re.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),wt.setValue(H,"boneTexture",Ot.boneTexture,Be))}re.isBatchedMesh&&(wt.setOptional(H,re,"batchingTexture"),wt.setValue(H,"batchingTexture",re._matricesTexture,Be),wt.setOptional(H,re,"batchingIdTexture"),wt.setValue(H,"batchingIdTexture",re._indirectTexture,Be),wt.setOptional(H,re,"batchingColorTexture"),re._colorsTexture!==null&&wt.setValue(H,"batchingColorTexture",re._colorsTexture,Be));let Ai=ae.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&de.update(re,ae,Pn),(Bs||We.receiveShadow!==re.receiveShadow)&&(We.receiveShadow=re.receiveShadow,wt.setValue(H,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&$.environment!==null&&(wn.envMapIntensity.value=$.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=U2()),Bs){if(wt.setValue(H,"toneMappingExposure",A.toneMappingExposure),We.needsLights&&K0(wn,pr),ke&&ie.fog===!0&&we.refreshFogUniforms(wn,ke),we.refreshMaterialUniforms(wn,ie,se,oe,M.state.transmissionRenderTarget[z.id]),We.needsLights&&We.numLightProbeGrids>0){let Ot=_,fn=0;for(let us of M.state.lightProbeGridArray)us.texture!==null&&(Ot.textures[fn]=us.texture,Ot.min[fn]=us.boundingBox.min,Ot.max[fn]=us.boundingBox.max,Ot.resolution[fn]=us.resolution,fn++);for(let us in Ot)Ot[us].length=fn;wn.probesSH.value=Ot.textures,wn.probesMin.value=Ot.min,wn.probesMax.value=Ot.max,wn.probesResolution.value=Ot.resolution}xo.upload(H,Of(We),wn,Be)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(xo.upload(H,Of(We),wn,Be),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&wt.setValue(H,"center",re.center),wt.setValue(H,"modelViewMatrix",re.modelViewMatrix),wt.setValue(H,"normalMatrix",re.normalMatrix),wt.setValue(H,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let Ot=ie.uniformsGroups;for(let fn=0,us=Ot.length;fn<us;fn++){let Gf=Ot[fn];$e.update(Gf,Pn),$e.bind(Gf,Pn)}}return Pn}function K0(z,$){z.ambientLightColor.needsUpdate=$,z.lightProbe.needsUpdate=$,z.sunLights.needsUpdate=$,z.sunLightShadows.needsUpdate=$,z.directionalLights.needsUpdate=$,z.directionalLightShadows.needsUpdate=$,z.pointLights.needsUpdate=$,z.pointLightShadows.needsUpdate=$,z.spotLights.needsUpdate=$,z.spotLightShadows.needsUpdate=$,z.rectAreaLights.needsUpdate=$,z.hemisphereLights.needsUpdate=$}function Q0(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(z,$,ae){let ie=Le.get(z);ie.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Le.get(z.texture).__webglTexture=$,Le.get(z.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ae,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,$){let ae=Le.get(z);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(z,$=0,ae=0){O=z,F=$,N=ae;let ie=null,re=!1,ke=!1;if(z){let Ne=Le.get(z);if(Ne.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(H.FRAMEBUFFER,Ne.__webglFramebuffer),q.copy(z.viewport),G.copy(z.scissor),j=z.scissorTest,ee.viewport(q),ee.scissor(G),ee.setScissorTest(j),D=-1;return}else if(Ne.__webglFramebuffer===void 0)Be.setupRenderTarget(z);else if(Ne.__hasExternalTextures)Be.rebindTextures(z,Le.get(z.texture).__webglTexture,Le.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let lt=z.depthTexture;if(Ne.__boundDepthTexture!==lt){if(lt!==null&&Le.has(lt)&&(z.width!==lt.image.width||z.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(z)}}let Ve=z.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ke=!0);let Ye=Le.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Ye[$])?ie=Ye[$][ae]:ie=Ye[$],re=!0):z.samples>0&&Be.useMultisampledRTT(z)===!1?ie=Le.get(z).__webglMultisampledFramebuffer:Array.isArray(Ye)?ie=Ye[ae]:ie=Ye,q.copy(z.viewport),G.copy(z.scissor),j=z.scissorTest}else q.copy(Q).multiplyScalar(se).floor(),G.copy(me).multiplyScalar(se).floor(),j=xe;if(ae!==0&&(ie=R),ee.bindFramebuffer(H.FRAMEBUFFER,ie)&&ee.drawBuffers(z,ie),ee.viewport(q),ee.scissor(G),ee.setScissorTest(j),re){let Ne=Le.get(z.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ne.__webglTexture,ae)}else if(ke){let Ne=$;for(let Ve=0;Ve<z.textures.length;Ve++){let Ye=Le.get(z.textures[Ve]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ve,Ye.__webglTexture,ae,Ne)}}else if(z!==null&&ae!==0){let Ne=Le.get(z.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,ae)}D=-1};function Vf(z){let $=Le.get(z);return($.__readFormat!==z.format||$.__readType!==z.type)&&($.__readFormat=z.format,$.__readType=z.type,$.__formatReadable=Z.textureFormatReadable(z.format),$.__typeReadable=Z.textureTypeReadable(z.type)),$}this.readRenderTargetPixels=function(z,$,ae,ie,re,ke,Ge,Ne=0){if(!(z&&z.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Le.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ve=Ve[Ge],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){ee.bindFramebuffer(H.FRAMEBUFFER,Ve);try{let Ye=z.textures[Ne],lt=Ye.format,xt=Ye.type;z.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let He=Vf(Ye);if(He.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=z.width-ie&&ae>=0&&ae<=z.height-re&&H.readPixels($,ae,ie,re,Pe.convert(lt),Pe.convert(xt),ke)}finally{let Ye=O!==null?Le.get(O).__webglFramebuffer:null;ee.bindFramebuffer(H.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(z,$,ae,ie,re,ke,Ge,Ne=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Le.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ve=Ve[Ge],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if($>=0&&$<=z.width-ie&&ae>=0&&ae<=z.height-re){ee.bindFramebuffer(H.FRAMEBUFFER,Ve);let Ye=z.textures[Ne],lt=Ye.format,xt=Ye.type;z.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let He=Vf(Ye);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,yt),H.bufferData(H.PIXEL_PACK_BUFFER,ke.byteLength,H.STREAM_READ),H.readPixels($,ae,ie,re,Pe.convert(lt),Pe.convert(xt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Kt=O!==null?Le.get(O).__webglFramebuffer:null;ee.bindFramebuffer(H.FRAMEBUFFER,Kt);let Ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await $d(H,Ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,yt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ke),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(yt),H.deleteSync(Ft),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,$=null,ae=0){let ie=Math.pow(2,-ae),re=Math.floor(z.image.width*ie),ke=Math.floor(z.image.height*ie),Ge=$!==null?$.x:0,Ne=$!==null?$.y:0;Be.setTexture2D(z,0),H.copyTexSubImage2D(H.TEXTURE_2D,ae,0,0,Ge,Ne,re,ke),ee.unbindTexture()},this.copyTextureToTexture=function(z,$,ae=null,ie=null,re=0,ke=0){let Ge,Ne,Ve,Ye,lt,xt,He,yt,Kt,Ft=z.isCompressedTexture?z.mipmaps[ke]:z.image;if(ae!==null)Ge=ae.max.x-ae.min.x,Ne=ae.max.y-ae.min.y,Ve=ae.isBox3?ae.max.z-ae.min.z:1,Ye=ae.min.x,lt=ae.min.y,xt=ae.isBox3?ae.min.z:0;else{let wt=Math.pow(2,-re);Ge=Math.floor(Ft.width*wt),Ne=Math.floor(Ft.height*wt),z.isDataArrayTexture?Ve=Ft.depth:z.isData3DTexture?Ve=Math.floor(Ft.depth*wt):Ve=1,Ye=0,lt=0,xt=0}ie!==null?(He=ie.x,yt=ie.y,Kt=ie.z):(He=0,yt=0,Kt=0);let Lt=Pe.convert($.format),In=Pe.convert($.type),We;$.isData3DTexture?(Be.setTexture3D($,0),We=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Be.setTexture2DArray($,0),We=H.TEXTURE_2D_ARRAY):(Be.setTexture2D($,0),We=H.TEXTURE_2D),ee.activeTexture(H.TEXTURE0),ee.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),ee.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),ee.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);let Bn=ee.getParameter(H.UNPACK_ROW_LENGTH),Tt=ee.getParameter(H.UNPACK_IMAGE_HEIGHT),dr=ee.getParameter(H.UNPACK_SKIP_PIXELS),Pn=ee.getParameter(H.UNPACK_SKIP_ROWS),Qa=ee.getParameter(H.UNPACK_SKIP_IMAGES);ee.pixelStorei(H.UNPACK_ROW_LENGTH,Ft.width),ee.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft.height),ee.pixelStorei(H.UNPACK_SKIP_PIXELS,Ye),ee.pixelStorei(H.UNPACK_SKIP_ROWS,lt),ee.pixelStorei(H.UNPACK_SKIP_IMAGES,xt);let Bs=z.isDataArrayTexture||z.isData3DTexture,pr=$.isDataArrayTexture||$.isData3DTexture;if(z.isDepthTexture){let wt=Le.get(z),wn=Le.get($),Ai=Le.get(wt.__renderTarget),Ot=Le.get(wn.__renderTarget);ee.bindFramebuffer(H.READ_FRAMEBUFFER,Ai.__webglFramebuffer),ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let fn=0;fn<Ve;fn++)Bs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(z).__webglTexture,re,xt+fn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get($).__webglTexture,ke,Kt+fn)),H.blitFramebuffer(Ye,lt,Ye+Ge,lt+Ne,He,yt,He+Ge,yt+Ne,H.DEPTH_BUFFER_BIT,H.NEAREST);ee.bindFramebuffer(H.READ_FRAMEBUFFER,null),ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(re!==0||z.isRenderTargetTexture||Le.has(z)){let wt=Le.get(z),wn=Le.get($);ee.bindFramebuffer(H.READ_FRAMEBUFFER,C),ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let Ai=0;Ai<Ve;Ai++)Bs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wt.__webglTexture,re,xt+Ai):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wt.__webglTexture,re),pr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,ke,Kt+Ai):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,ke),re!==0?H.blitFramebuffer(Ye,lt,Ye+Ge,lt+Ne,He,yt,He+Ge,yt+Ne,H.COLOR_BUFFER_BIT,H.NEAREST):pr?H.copyTexSubImage3D(We,ke,He,yt,Kt+Ai,Ye,lt,Ge,Ne):H.copyTexSubImage2D(We,ke,He,yt,Ye,lt,Ge,Ne);ee.bindFramebuffer(H.READ_FRAMEBUFFER,null),ee.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else pr?z.isDataTexture||z.isData3DTexture?H.texSubImage3D(We,ke,He,yt,Kt,Ge,Ne,Ve,Lt,In,Ft.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(We,ke,He,yt,Kt,Ge,Ne,Ve,Lt,Ft.data):H.texSubImage3D(We,ke,He,yt,Kt,Ge,Ne,Ve,Lt,In,Ft):z.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ke,He,yt,Ge,Ne,Lt,In,Ft.data):z.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ke,He,yt,Ft.width,Ft.height,Lt,Ft.data):H.texSubImage2D(H.TEXTURE_2D,ke,He,yt,Ge,Ne,Lt,In,Ft);ee.pixelStorei(H.UNPACK_ROW_LENGTH,Bn),ee.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt),ee.pixelStorei(H.UNPACK_SKIP_PIXELS,dr),ee.pixelStorei(H.UNPACK_SKIP_ROWS,Pn),ee.pixelStorei(H.UNPACK_SKIP_IMAGES,Qa),ke===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&H.generateMipmap(We),ee.unbindTexture()},this.initRenderTarget=function(z){Le.get(z).__webglFramebuffer===void 0&&Be.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Be.setTextureCube(z,0):z.isData3DTexture?Be.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Be.setTexture2DArray(z,0):Be.setTexture2D(z,0),ee.unbindTexture()},this.resetState=function(){F=0,N=0,O=null,ee.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};function vt(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,i|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function O2(i=1024){let e=new Uint8Array(i*i),t=vt(929225),n=(o,l,h)=>{let c=(o+i)%i+(l+i)%i*i;e[c]=Math.min(255,e[c]+h)};function s(o,l,h,c,u,f){let a=Math.ceil(1.5*h),p=Math.cos(f),v=Math.sin(f),y=h>2.9;for(let d=-a;d<=a;d++)for(let m=-a;m<=a;m++){let x=o+m-Math.floor(o),b=l+d-Math.floor(l),_=(x*p+b*v)/h,w=(x*v-b*p)/(u*h),M=_*_+w*w;if(M>1.64)continue;let g=Math.exp(-2.14*M);y&&(g=.37*g+.446*Math.exp(-18*(M-.62)**2)),n(Math.floor(o)-m,Math.floor(l)-d,g*c)}}for(let o=0;o<16500;o++){let l=t()*i,h=t()*i,c=t()**6;s(l,h,.68+2.02*c,38+t()**3*187,.61+.39*t(),6.283*t())}for(let o=0;o<653;o++){let l=t()*i,h=t()*i,c=1.83+6.1*t()**3;s(l,h,c,43+92*t(),.71+.29*t(),6.283*t());for(let u=0;u<6;u++)s(l+(t()-.5)*c*5,h+(t()-.5)*c*5,1.07,51+t()*111,.781,1)}let r=new Pt(e,i,i,on);return r.generateMipmaps=!0,r.minFilter=Yt,r.magFilter=pt,r.wrapS=r.wrapT=Bt,r.needsUpdate=!0,r}var Dp=`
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
`,Fp=`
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
`;function zp(){return{solarDisc:{value:new Ze},warmth:{value:0},lensDepth:{value:null},cloudMask:{value:null},lensTexture:{value:O2()}}}var _o=new V;function Np(i,e,t,n,s){let r=i.solarDisc.value,o=e.sunward.value;_o.copy(o).transformDirection(t.matrixWorldInverse);let l=Math.max(0,Math.min(1,(o.y+.012)/.069));if(r.set(.5,.5,0,0),i.lensDepth.value=n,i.cloudMask.value=s,i.warmth.value=e.climate.value.z,_o.z>=-.05||l<=0)return;let h=-.5*t.projectionMatrix.elements[5]/_o.z,c=_o.x*h/t.aspect,u=_o.y*h,f=1-gn.smoothstep(Math.max(Math.abs(c),Math.abs(u)),.38,.519),a=gn.smoothstep(-_o.z,.68,.969);r.set(c+.5,u+.5,l*f*a*(1-gn.smoothstep(e.weatherFront?.value.y||0,.22,.96)),(.014+.005*e.climate.value.z)*h)}var ze=(i,e=0,t=1)=>i<e?e:i>t?t:i;function X(i,e,t){return t=ze((t-i)/(e-i)),t*t*(3-2*t)}function kp(i,e){let t=document.createElement("canvas");t.width=t.height=2304;let n=t.getContext("2d");n.drawImage(i,0,0);let s=n.getImageData(0,0,2304,2304).data,r=new Uint8Array(2304*2304*e);for(let o=0,l=0;o<s.length;o+=4)r[l++]=s[o],r[l++]=s[o+1],e===3&&(r[l++]=s[o+2]);return t.width=t.height=1,r}function B2(i){let e=new Float32Array(5308416);for(let t=0;t<e.length;){let n=0;for(let s=0;s<2304;s++,t++){let r=i[t]+256*i[t+e.length];n=n+(r>>1^-(r&1))&65535,e[t]=n*.05-80}}return e}function Up({"relief.bin":i,...e}){let t=B2(i),n=kp(e["biomes.webp"],3),s=kp(e["sun.webp"],2),r=p=>{let v=Math.abs(p*.25+1152);return 2304-Math.abs((v<2304*2?v:v%(2304*2))-2304)};function o(p,v){return l(r(p),r(v))}function l(p,v){let y=Math.min(p|0,2302),d=Math.min(v|0,2302),m=p-y,x=v-d,b=y+d*2304;return(t[b]*(1-m)+t[b+1]*m)*(1-x)+(t[b+2304]*(1-m)+t[b+2304+1]*m)*x}let h,c,u;function f(p,v){return(p!==h||v!==c)&&(h=p,c=v,u=Math.min(2303,Math.round(r(p)))+2304*Math.min(2303,Math.round(r(v)))),u}function a(p,v,y){let d=r(p),m=r(v),x=l(r(p+3),m)-l(r(p-3),m),b=l(d,r(v+3))-l(d,r(v-3));return y&&(y.x=x,y.z=b),Math.sqrt(x*x+b*b)/6}return{assets:e,heights:t,height:o,slope:a,forest:(p,v)=>n[3*f(p,v)]/255,flower:(p,v)=>n[3*f(p,v)+1]/255,flowerHue:(p,v)=>n[3*f(p,v)+2]/255,shade:(p,v)=>{let y=2*f(p,v);return s[y]*(.43+.57*s[y+1]/255)/255},ground:(p,v)=>Math.max(0,o(p,v))}}var gi=358.5,vi=1766,vn=.996,Sr=Math.cos(vn),Tr=Math.sin(vn),$t=(i,e)=>(i-gi)*Sr+(e-vi)*Tr,An=(i,e)=>(e-vi)*Sr-(i-gi)*Tr,Ts=(i,e)=>[gi+Sr*i-Tr*e,vi+Tr*i+Sr*e],tr=15.8,bo=10.7,wo=-.72,er=i=>wo+bo*Math.sqrt(Math.max(0,1-(i/tr)**2)),En=i=>8.35+3.96*Math.cos(Math.PI*ze(Math.abs(i)/32)),jt=25.4,nn=En(21),xn=(i,e)=>Math.abs(i-gi)+Math.abs(e-vi)<83;function Fa(i,e,t=0){if(!xn(i,e))return!1;let n=$t(i,e),s=Math.abs(An(i,e));return Math.abs(n)<35+t&&s<(n>18?5.6:3.64)+t}var $c=i=>er(i+.6)-2.78,Op=(i,e)=>i<13.53&&e<=$c(i)+1.59;function Bp(i,e,t,n){if(!xn(i,e))return n;let s=$t(i,e),r=Math.abs(An(i,e)),o=Math.abs(s);if(r>20||o>42||Op(o,t))return n;let l=Math.max(r-4.35,o-33.35),h=En(s)+(o<22?2.52:1.62),c=Math.hypot(s-jt,r),u=nn+12.3-2.43*X(.5,4.1,c),f=Math.max(Math.abs(s-jt),r);return Math.max(n,h*(1-X(0,9.4,l)),u*(1-X(6.5,16.8,f)))}function jc(i){if(!xn(i.x,i.z))return i.y;let e=Math.abs($t(i.x,i.z)),t=Math.abs(An(i.x,i.z));return t>=14.5||!Op(e,i.y)?i.y:Math.min(i.y,$c(e)+1.61*X(4.37,14.5,t))}function Vp(i,e,t){if(!xn(i.x,i.z))return;let n=Math.abs(An(i.x,i.z));if(n>14.5)return;let s=$t(i.x,i.z),r=$t(t.x,t.z);if(!(Math.abs(An(t.x,t.z))<=4.37&&t.y<=$c(Math.abs(r))+.05)){let f=jc(i);i.y>f&&(i.y=f,e.y=Math.min(0,e.y));return}if(n>4.37)return;let l=(Math.max(1.05,Math.min(t.y,i.y))+2.78-wo)/bo,h=Math.max(Math.abs(r),tr*Math.sqrt(Math.max(0,1-l*l))-.6),c=ze(s,-h,h)-s;if(c){i.x+=c*Sr,i.z+=c*Tr;let f=e.x*Sr+e.z*Tr;f*c<0&&(e.x-=f*Sr,e.z-=f*Tr)}let u=$c(Math.abs(s+c));i.y>u&&(i.y=u,e.y=Math.min(0,e.y))}function Gp(i,e,t,n=0){if(!xn(i,t))return!1;let s=$t(i,t),r=Math.abs(An(i,t));return Math.abs(s-jt)<5.66&&r<5.66&&e>nn+3.64&&e<nn+9.7?!0:n>.01?s>21&&s<30&&r<4.63?e<nn-.143:Math.abs(s)<32&&r<3.4&&e>er(s)-.37&&e<En(s)-.119:Math.abs(s)<32&&r<3.4&&e>er(s)-.37&&e<En(s)+1.34}var Wu=`
float exposedToSky(vec3 p){
  vec2 offset=p.xz-vec2(${gi},${vi});
  if(dot(offset,offset)>1200.)return 1.;
  vec2 across=vec2(${Math.cos(vn)},${Math.sin(vn)});
  float u=dot(offset,across),v=abs(dot(offset,vec2(-across.y,across.x)));
  float arch=${wo}+${bo}*sqrt(max(0.,1.-u*u/${tr*tr}));
  float shade=(1.-smoothstep(3.04,3.52,v))*(1.-smoothstep(arch,arch+.19,p.y));
  float roof=1.-smoothstep(4.13,4.73,max(abs(u-${jt}),v));
  return 1.-max(shade,roof*(1.-smoothstep(${nn+6.79},${nn+7.13},p.y)));
}`,Hp=`
${Wu}
vec3 scramble(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.xxy+p.yzz)*p.zyx);
}
vec4 impactSite(vec2 tile,float t){
  vec3 seed=scramble(vec3(tile,6.27));
  float phase=t*(.81+.64*seed.y)+seed.x;
  vec3 hit=scramble(vec3(tile,floor(phase)+.731));
  return vec4(tile+.5+(hit.xy-.5)*.61,fract(phase),hit.z);
}
`,Wp=`
${Hp}
vec3 rainRing(vec2 p,float time){
  vec4 strike=impactSite(floor(p),time);
  vec2 gap=p-strike.xy;
  float age=strike.z,energy=strike.w;
  float r=length(gap);
  float radius=(.048+.146*energy)*age*(1.47-.47*age);
  float fade=smoothstep(.0,.052,age)*(1.-smoothstep(.073,.95,age))*(.13+.87*energy);
  // Opposing slopes refract different parts of the reflected scene.
  float x=(r-radius)*(67.-26.*age);
  float slope=x*exp(-x*x)*2.18-(x+1.81)*exp(-(x+1.81)*(x+1.81))*.89;
  vec2 dir=gap/max(.012,r);
  float spark=max(0.,slope*dot(dir,vec2(.358,-.85)));
  return vec3(dir*slope,spark)*fade;
}`,V2=`
${Hp}
uniform float tick,viewportHeight,intensity;
uniform sampler2D heights;
varying float brightness;
varying vec2 uvBead;
void main(){
  int cell=gl_InstanceID/3;
  vec2 tile=floor(cameraPosition.xz*1.63)+vec2(float(cell%60),float(cell/60))-30.;
  vec4 hit=impactSite(tile,tick*1.42);
  float piece=float(gl_InstanceID%3);
  float age=hit.z*(3.06+.73*piece);
  vec2 center=hit.xy/1.63;
  if(age>=1.||hit.w<.23||textureLod(heights,(center+4610.)/9216.,0.).r>-.06){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  float a=hit.w*79.82+2.094*piece;
  vec2 spread=vec2(cos(a),sin(a))*(.015+.042*piece)*age;
  vec3 site=vec3(center.x,.0,center.y);
  float open=exposedToSky(site);
  site.xz+=spread+vec2(.017,.008)*age;
  site.y+=.002+4.*age*(1.-age)*(.039+.115*hit.w)*(1.-.218*piece);
  vec4 eye=viewMatrix*vec4(site,1.);
  if(eye.z>=-.1){gl_Position=vec4(2.,2.,2.,1.);return;}
  float pixel=-2.*eye.z/(viewportHeight*projectionMatrix[1][1]);
  float size=.004+.005*hit.w;
  float radius=max(size,pixel*.97);
  eye.xy+=position.xy*vec2(radius,radius+.008*abs(2.*age-1.));
  gl_Position=projectionMatrix*eye;
  uvBead=position.xy;
  brightness=intensity*open*hit.w*(1.-age*age)*min(1.,size/radius)*(1.-smoothstep(8.,17.,-eye.z));
}
`;function qp(i){let e=new Mt(2,2),t=new kt;t.setAttribute("position",e.attributes.position),t.setIndex(e.index),t.instanceCount=3600*3;let n={intensity:{value:0},heights:{value:null},tick:{value:0},tint:{value:new V},viewportHeight:{value:1}},s=new Je(t,new Ke({uniforms:n,vertexShader:V2,depthWrite:!1,transparent:!0,fragmentShader:`
   varying float brightness;
   varying vec2 uvBead;
   uniform vec3 tint;
   void main(){
     float r=dot(uvBead,uvBead);
     gl_FragColor=vec4(tint,brightness*(1.-smoothstep(.03,1.,r)));
   }`}));return s.name="\u96E8\u843D\u6E05\u5DDD",s.frustumCulled=!1,s.visible=!1,s.renderOrder=259,i.add(s),(r,o,l,h,c)=>{s.visible=!!c&&r?.rain>.001&&o<20,s.visible&&(n.heights.value=c,n.tick.value=r.time,n.intensity.value=r.rain*Math.min(1,(20-o)*.25),n.viewportHeight.value=l,n.tint.value.copy(h.skyFill.value).multiplyScalar(.84).addScaledVector(h.keyLight.value,.33))}}var Qi=`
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
`,Mo=`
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
`;function qu(i,e,t,n,s,r){let o=i.height(e,n),l=Math.max(0,-o),h=i.flower(e,n),c=t-Math.max(0,o),f=X(6,68,s)*(.65+r*.35)*(1-X(2.31+1.48*r,7.16+6.12*r,c)),a=X(.028,.81,l),p=X(.32,1.39,o)*X(.024,.43,h);return{bed:o,above:c,force:f,wet:a,petal:p}}function Xu(i,e,t=920156){let n=Array.from({length:7},()=>new Ze(0,-100,0,0)),s=new Ze(0,-100,0,-1),r=new V,o=new V,l=new V,h=vt(t),c=-1,u=-1,f=-10,a=-1,p=-1,v=[0,0],y=1/16;function d(x,b,_,w,M,g=!1){let{bed:S,force:T,wet:A,petal:E,above:I}=qu(i,x.x,x.y,x.z,b,_);if(T<.003||I<-.1)return;let R=A>.025;if(!R&&S<.36)return;let C=+R,P=R?A*(22.73+25.61*_):E*(12.65+12.62*_)+.867;v[C]+=M*T*P;let F=Math.floor(v[C]);v[C]-=F;let N=i.flowerHue(x.x,x.z),O=i.shade(x.x,x.z);for(let D=0;D<F;D++){let B=h()<.5?1:-1,q=B*(.115+h()**1.36*(g?5.48:R?1.67:2.44)),G=l.x,j=l.z;if(g){let Q=h()*Math.PI*2;G=Math.cos(Q),j=Math.sin(Q)}let k=g?.63+h()*3.12:h()-.5,K=x.x+G*k-j*q,te=x.z+j*k+G*q,oe=i.height(K,te);if(R?oe>-.04:oe<.19)continue;let se=R?.047+h()*.14:oe+.18+h()*.394,ge=E<.058||h()>.73+.263*E,ne=ze(x.y-se,0,5.4);e(R,K,se,te,w,G,j,g?29:b,T,B,h(),g?-1:ne,ge?-1:N,O)}}function m(x,b,_,w,M){let g=x-c,S=r.distanceTo(b),T=M?.transit??0,A=T!==p||g<0||g>.195||!isFinite(S)||S>4.3+g*367,E=M?.gait?.weight?0:Math.hypot(_.x,_.z),I=X(1.3,41,E)*(.67+.33*w);if(A){r.copy(b),p=T;for(let R of n)R.set(b.x,b.y,b.z,0);s.set(0,-100,0,-1),f=-10,a=M?.launches??0,u=x,v.fill(0)}else if(g>0){if(l.set(b.x-r.x,0,b.z-r.z).normalize(),l.lengthSq()<.01&&l.set(1,0,0),M&&M.launches!==a&&M.burst<.18){f=x-M.burst,a=M.launches;let C=M.launchPoint;s.set(C.x,C.y,C.z,x-f),d(C,107,1,f,14.6,!0)}let R=Math.ceil(S/.81);if(E>6)for(let C=0;C<R;C++){let P=(C+.5)/R;o.lerpVectors(r,b,P),d(o,E,w,c+P*g,S/R)}for(;x-u>=y;){u+=y;for(let P=n.length-1;P>=2;P--)n[P].copy(n[P-1]);let C=ze((u-c)/g);o.lerpVectors(r,b,C),n[1].set(o.x,o.y,o.z,n[0].w+(I-n[0].w)*C)}}return s.w=x-f,n[0].set(b.x,b.y,b.z,I),c=x,r.copy(b),A}return{advance:m,path:n,surge:s}}var G2=`
${Wu}
${Qi}
attribute vec4 scatter;
uniform float intensity,flakes,tick,viewportHeight;
uniform vec3 velocity,escortSpeed,leader,wing;
varying vec2 stroke;
varying float alpha,kind;
// Curl falling particles around each rider's slipstream. The field
// opens at the shoulder, reaches full width behind the sword, then fades.
vec3 eddy(vec3 p,vec3 rider,vec3 v){
  float speed=length(v);
  if(speed<8.)return vec3(0.);
  vec3 axis=v/speed;
  vec3 gap=p-rider;
  float aft=-dot(axis,gap);
  vec3 radial=gap+aft*axis;
  float r=length(radial);
  float force=smoothstep(8.,76.,speed)*smoothstep(-2.4,1.91,aft);
  force*=(1.-smoothstep(5.75,17.,aft))*(1.-smoothstep(1.,4.8,r));
  float roll=.64*sin(aft*.51+tick*4.73);
  return (radial+cross(axis,radial)*roll)*force*(.95+flakes*.78)/max(.34,r);
}
void main(){
  float id=scatter.w,phase=id*876.16;
  vec3 volume=vec3(48.);
  vec3 wind=mix(vec3(2.45+.91*id,-14.-9.4*id,.81),vec3(.74+.42*id,-.81-1.55*id,.31),flakes);
  vec3 p=scatter.xyz*volume+tick*wind;
  float drift=sin(tick*(.93+.74*id)+phase);
  p.xz+=vec2(drift,cos(tick*1.39+phase))*(.093+.53*flakes);
  float wave=.83*tick+.44*p.y;
  vec2 lean=vec2(.84,.39)*(.11+.89*flakes);
  p.xz+=lean*sin(wave);
  wind.xz+=lean*cos(wave)*(.83+.44*wind.y);
  vec3 offset=mod(p-cameraPosition+volume*.5,volume)-volume*.5;
  vec3 site=offset+cameraPosition;
  vec3 air=eddy(site,leader,velocity)+eddy(site,wing,escortSpeed);
  if(surgeOrigin.w<1.27||escortOrigin.w<1.27){
    vec3 pulse=surge(site);
    air+=vec3(pulse.x,.38*pulse.z,pulse.y)*1.86;
  }
  float dist=length(offset);
  air*=1.-smoothstep(18.,22.8,dist);
  offset+=air;
  vec3 eye=mat3(viewMatrix)*offset;
  if(eye.z>=-.15||dist>22.9||intensity<.00001){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  float openSky=exposedToSky(site+air);
  float widthPx=2.*(-eye.z)/(viewportHeight*projectionMatrix[1][1]);
  float bead=.65+.35*sin(phase*1.87);
  vec3 rel=mat3(viewMatrix)*(wind-velocity+air*4.23);
  vec2 sweep=rel.xy+eye.xy*rel.z/(-eye.z);
  float motion=length(sweep);
  vec2 axis=motion>.001?sweep/motion:vec2(0.,1.);
  float full=mix(.0043+.0041*bead,.012+.031*bead,flakes);
  float radius=max(full,widthPx*mix(.97,1.04,flakes));
  float stretch=min(mix(.64,.31,flakes),motion*mix(.0077,.0029,flakes));
  float extent=radius+stretch;
  stroke=position.xy;
  eye.xy+=axis*stroke.y*extent+vec2(axis.y,-axis.x)*stroke.x*radius;
  gl_Position=projectionMatrix*vec4(eye,1.);
  float fade=smoothstep(.62,2.,dist)*(1.-smoothstep(13.8,22.9,dist));
  kind=flakes;
  float light=mix(.339+.197*bead,.69+.31*bead,flakes);
  alpha=fade*openSky*intensity*light*(.68+.32*min(1.,full/radius))*(1.+.25*flakes*drift);
}
`,H2=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`;function Xp(i){let e=vt(320781),t=31552,n=new Float32Array(t*4);for(let y=0;y<n.length;y++)n[y]=e();let s=new Mt(2,2),r=new V,o=new V,l=new V,h=new V,c=new Ze(0,0,0,10),u=c.clone();function f(y){let d=new kt;d.setAttribute("position",s.attributes.position),d.setAttribute("scatter",new oi(n,4)),d.setIndex(s.index),d.instanceCount=1;let m={intensity:{value:0},flakes:{value:y},tick:{value:0},velocity:{value:r},leader:{value:l},wing:{value:h},escortSpeed:{value:o},surgeOrigin:{value:c},escortOrigin:{value:u},viewportHeight:{value:1},tint:{value:new V}},x=new Je(d,new Ke({vertexShader:G2,fragmentShader:H2,uniforms:m,depthWrite:!1,transparent:!0}));return x.name=y?"\u98DE\u96EA":"\u5C71\u96E8",x.visible=!1,x.frustumCulled=!1,x.renderOrder=260+y,i.add(x),(b,_,w,M,g)=>{if(x.visible=b>1e-4,!x.visible)return;d.instanceCount=y?[10752,16128,19200][_]:[17664,27008,t][_],m.intensity.value=b,m.tick.value=w,m.viewportHeight.value=M;let S=m.tint.value;y?S.set(1.18,1.34,1.51):S.set(.73,.929,1.155),S.multiply(g.skyFill.value).addScaledVector(g.keyLight.value,.21)}}let a=f(0),p=f(1),v=qp(i);return(y,d,m,x,b,{wind:_,relief:w})=>{let M=y?.weather;if(M&&(M.rain>0||M.snow>0)){let g=y.escort;l.copy(y.p),l.y+=.94,y.photo?r.setScalar(0):r.copy(y.v).clampLength(0,155),g?.active&&!y.photo?(h.copy(g.p),h.y+=.94,o.copy(g.v).clampLength(0,155)):o.setScalar(0),_?.plants&&(c.copy(_.plants.surgeOrigin.value),u.copy(_.plants.escortOrigin.value))}v(M,b.position.y,m,x,w),a(M?.rain||0,d,M?.time,m,x),p(M?.snow||0,d,M?.time,m,x)}}var W2=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,q2=`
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
}`;function Yp(i,e){let t=1,n=0;for(;i>0;i=Math.floor(i/e))t/=e,n+=t*(i%e);return n}function Zp(i){let e=new at,t=new at,n=new at,s=new V,r=new V,o=new mn,l=new V,h=new V,c=Array.from({length:2},()=>new zt(1,1,{...i,depthBuffer:!1})),u=Object.fromEntries(Object.entries({currentImage:null,previousImage:null,sceneDepth:null,reprojection:new at,subject:new at,cameraRange:new tt,focus:new Ze,enable:0,moving:0,boost:0}).map(([x,b])=>[x,{value:b}])),f=new Je(new Mt(2,2),new Ke({vertexShader:W2,fragmentShader:q2,uniforms:u,depthTest:!1,depthWrite:!1}));f.frustumCulled=!1;let a=0,p=-1,v=0;function y(x,b,_){let w=a%12+1,M=x.projectionMatrix,g=b.height<930?1.86:1.59;M.elements[8]=(Yp(w,2)-.5)*g/b.width,M.elements[9]=(Yp(w,3)-.5)*g/b.height,x.projectionMatrixInverse.copy(M).invert(),_.jitter?.(a)}function d(x){let b=c[a&1];return b.setSize(x.width,x.height),b}function m(x,b,_,w,M,g){let S=d(_),T=c[1-(a&1)],A=T.width!==_.width||T.height!==_.height,E=b.position,I=o.angleTo(b.quaternion),R=r.distanceTo(E);e.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),u.enable.value=+(a>0&&!A&&Math.abs(p-w)<.124&&Math.abs(v-b.fov)<5&&R<22&&I<.27),u.moving.value=Math.min(1,R*3.3+I*86);let C=b.matrixWorld,P=b.projectionMatrixInverse;u.reprojection.value.copy(t).multiply(C).multiply(P),h.subVectors(s,M),n.makeTranslation(h),u.subject.value.copy(t).multiply(n).multiply(C).multiply(P),u.currentImage.value=_.texture,u.previousImage.value=T.texture,u.sceneDepth.value=_.depthTexture,u.cameraRange.value.set(b.near,b.far),u.boost.value=g,l.copy(M),l.y+=1,l.applyMatrix4(b.matrixWorldInverse);let F=-l.z;return l.applyMatrix4(b.projectionMatrix),u.focus.value.set(l.x*.5+.5,l.y*.5+.5,F,F>.1?1.05*b.projectionMatrix.elements[5]/F:0),x.setRenderTarget(S),x.render(f,b),r.copy(E),o.copy(b.quaternion),v=b.fov,p=w,t.copy(e),s.copy(M),a++,b.updateProjectionMatrix(),S}return{begin:y,filter:m,resolve:f,scratch:d}}var $p=`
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
`,za=new V;function jp(){return{emergence:{value:new Ze},lightFan:{value:new V}}}function Jp(i,e,t,n){let s=e?.cloud,r=i.emergence.value;if(!s||e.film!=null){r.set(0,0,0,0);return}let o=t.sunward.value,l=gn.smoothstep(o.y,-.007,.096),h=Math.min(1,l*1.45)*(1-gn.smoothstep(t.weatherFront?.value.y||0,.54,.99));if(r.set(s.inside*(.63+.37*l),s.light*h,s.edge*h,s.age),r.y<.001)return;za.copy(o).transformDirection(n.matrixWorldInverse);let c=.5*n.projectionMatrix.elements[5]/Math.max(.3,-za.z),u=za.x*c/n.aspect,f=za.y*c,a=Math.max(1,Math.abs(u)/.78,Math.abs(f)/.749);u/=a,f/=a;let p=gn.smoothstep(-za.z,-.12,.97);i.lightFan.value.set(.5+u,.5+f*p+.764*(1-p),p)}var X2="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Y2=`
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
}`,Z2=`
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
}`,Kp=`
${Fp}
${$p}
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
}`;function Qp(i){let e=new Xc({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearAlpha(0);let t=new lo,n=new lo;t.matrixAutoUpdate=n.matrixAutoUpdate=!1;let s=Xp(n),r=new Mn(56,1,.12,24e3);t.fog=new na(11589358,46e-5);let o=new xa(16773075,2.4);o.position.set(-.52,.63,-.52);let l=new ga(16775666,10070698,2);t.add(l,o);let h={type:e.extensions.has("EXT_color_buffer_float")?Tn:Fn},c=Zp(h),u=new zt(2,2,{...h,depthTexture:new Gn(2,2)}),f=new zt(1,1,{...h,depthBuffer:!1}),[a,p,v,y]=Array.from({length:4},()=>new zt(2,2,{...h,depthBuffer:!1})),d=Object.fromEntries(Object.entries({original:u.texture,inputTex:null,blurred:p.texture,wide:y.texture,backplate:f.texture,boost:0,pulse:0,at:0,aspect:1,lens:new tt,slip:new V(0,0,1),stepSize:new tt,first:0,focus:new tt,delta:new tt}).map(([R,C])=>[R,{value:C}]));Object.assign(d,zp(),jp());let m=new Mt(2,2),x=R=>{let C=new Je(m,new Ke({uniforms:d,vertexShader:R===Kp?Dp:X2,fragmentShader:R,depthTest:!1,depthWrite:!1}));return C.frustumCulled=!1,C},b=x(Y2),_=x(Z2),w=x(Kp),M=1;function g(R){M=R;let C=innerWidth/innerHeight,P=Math.min(Math.max(innerWidth*innerHeight<55e4?1.14:.8,devicePixelRatio*[.82,1.21,1.5][R]),Math.sqrt([144e4,8294400,10485760][R]/(innerWidth*innerHeight))),F=Math.round(innerWidth*P),N=Math.round(innerHeight*P);e.setSize(F,N,!1),u.setSize(F,N);for(let O of[a,p,v,y])O.setSize(Math.ceil(F/(O===a||O===p?3:9)),Math.ceil(N/(O===a||O===p?3:9)));d.aspect.value=C,d.delta.value.set(1/F,1/N),r.aspect=C,r.updateProjectionMatrix()}function S(R,C,P,F,N=0){d.inputTex.value=R.texture,d.stepSize.value.set(P/C.width,F/C.height),d.first.value=N,e.setRenderTarget(C),e.render(b,r)}let T=new V,A=new je;function E(R,C,P,F,N,O){R.setHour(O?.hour,u.height,O?.weather);let D=R.light.uniforms;s(O,M,u.height,D,r,t.userData),o.position.copy(D.uSun.value),o.color.set(16773075).multiply(A.setFromVector3(D.keyLight.value)),l.color.set(16775666).multiply(A.setFromVector3(D.skyFill.value)),l.groundColor.set(10070698).multiply(A.setFromVector3(D.skyFill.value)),F*=(O?.impact??1)*(.197+.803*(1-gn.smoothstep(O?.burst??5,.137,.52))),N*=O?.impact??1;for(let j of t.children)j.userData.prepareShadow?.(e,r,M,C,D);t.userData.clipmap?.(r,M),t.userData.cloudShadows?.(e,r,M,C),t.userData.strata?.(r,M),t.userData.sunDepth?.draw(e,r,M,C),t.userData.grassShadow?.(e,r,M,C),t.userData.lake?.(e,r,u,R,M),c.begin(r,u,R),e.autoClear=!0,e.setRenderTarget(u),e.render(t,r),R.composite(e,r,u);let B=n.userData.condensation;if(B?.group.visible){let j=c.scratch(u);e.initRenderTarget(j),e.copyTextureToTexture(u.texture,j.texture),B.texture.value=j.texture}e.autoClear=!1,e.setRenderTarget(u),e.render(n,r);let q=c.filter(e,r,u,C,P,F);d.original.value=q.texture,Np(d,D,r,u.depthTexture,R.coverage),Jp(d,O,D,r),S(q,a,1,0,1),S(a,p,0,1),S(p,v,1.7,0),S(v,y,0,1.7),T.copy(P),T.y+=.87,T.project(r),(!Number.isFinite(T.x)||Math.abs(T.x)+Math.abs(T.y)>1.3)&&T.set(0,0,0),d.focus.value.set(.5+T.x*.5,.5+T.y*.5),d.lens.value.set(O?.focusDistance||1,O?.aperture||0),d.lens.value.y>0&&(f.setSize(Math.ceil(u.width/4),Math.ceil(u.height/4)),e.setRenderTarget(f),e.render(_,r));let G=d.slip.value.set(0,0,1);O?.speed>6&&F>.04&&(G.copy(O.v).transformDirection(r.matrixWorldInverse),G.z=-G.z),d.at.value=C,d.boost.value=F,d.pulse.value=N,e.setRenderTarget(null),e.render(w,r)}async function I(R){let C=e.getRenderTarget(),P=c.scratch(u),F;try{e.setRenderTarget(u);let B=[t,n,b,_,c.resolve,...R?.passes||[]].map(G=>e.compileAsync(G,r));e.setRenderTarget(null),B.push(e.compileAsync(w,r)),F=Promise.all(B);let q=new Set;t.traverse(G=>{let j=G.material?.uniforms;if(j)for(let{value:k}of Object.values(j))k?.isTexture&&k.version&&!k.isRenderTargetTexture&&!k.isDepthTexture&&q.add(k)});for(let G of q)e.initTexture(G);e.initRenderTarget(P)}finally{e.setRenderTarget(C)}await F;let N=[];function O(D){D.visible||(N.push(D),D.visible=!0)}try{e.setRenderTarget(u),n.traverse(O),n.userData.condensation.texture.value=P.texture,e.render(n,r);for(let D of t.userData.wind.effects)O(D),e.render(D,r)}finally{for(let D of N)D.visible=!1;e.setRenderTarget(C)}}return{scene:t,fx:n,camera:r,resize:g,render:E,renderer:e,prepare:I}}async function em(i){let e=window.JIANYOU.assets,t={},n=Object.keys(e).filter(r=>/\.(webp|bin|avif|png)$/.test(r)),s=0;return await Promise.all(n.map(async r=>{let o=e[r];if(r.endsWith(".bin")){let l=await fetch(o);t[r]=new Uint8Array(await new Response(l.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}else{let l=new Image;l.src=o,await l.decode(),t[r]=l}i(++s/n.length)})),Up(t)}var So=14+10/60,tm=1/75,As=[[5.57,"\u7834\u6653"],[6.42,"\u671D\u971E"],[7.45,"\u6E05\u6668"],[12,"\u6B63\u5348"],[So,"\u6674\u663C"],[17.63,"\u843D\u65E5"],[18.37,"\u66AE\u8272"],[22.5,"\u661F\u591C"]],xi=i=>(i%24+24)%24;function To(i){let e=Math.round(xi(i)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}var nm=i=>["\u5B50","\u4E11","\u5BC5","\u536F","\u8FB0","\u5DF3","\u5348","\u672A","\u7533","\u9149","\u620C","\u4EA5"][Math.floor(xi(i+1)/2)]+"\u65F6";function Jc(i){let e=Math.round(xi(i)*60);return(As.find(([t])=>Math.round(t*60)>e)||As[0])[0]}function Li(i,e=new V){let t=(xi(i)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function im(){let i=new V,e=new V,t=new V,n=new V,s=new V,r=new V,o=new Ze,l=new Ze,h=new Ze,c=new V,u=Object.fromEntries(Object.entries({sunward:i,moonward:e,keyLight:n,skyFill:s,surfaceLight:r,uSun:t,climate:h,meridian:c,weatherFront:l,weatherSurface:o}).map(([y,d])=>[y,{value:d}])),f=new V,a=new V,p=NaN;function v(y,d){let m=d?.cover||0,x=d?.shade||0,b=d?.rain||0,_=d?.snow||0;if(o.set(d?.wet||0,d?.frost||0,d?.wind||0,d?.time||0),y===p&&m===l.x&&x===l.y&&b===l.z&&_===l.w)return;l.set(m,x,b,_),p=y,Li(y,i);let w=i.y;e.copy(i).negate();let M=1-X(-.129,-.053,w),g=M*Math.PI,S=i.x,T=i.z,A=Math.cos(g),E=Math.sin(g);t.set(A*S-E*T,0,E*S+A*T),t.y=Math.sqrt(w*w+.0159),t.normalize();let I=X(-.23,.346,w),R=X(.021,.457,w),C=X(-.267,-.012,w)*(1-X(.001,.39,w)),P=1-X(-.31,-.054,w);h.set(w,I,C,P);let F=y*Math.PI/12;c.set(Math.sin(F),Math.cos(F),X(-.044,.003,w));let N=X(-.54,.54,-i.x);n.set(1.18,.473,.235).lerp(f.set(1.077,.833,.581),X(-.043,.177,w)).lerp(a.set(1,1,1),R),n.addScaledVector(f.set(.159,.043,-.037),C*N),n.multiplyScalar(X(-.109,.097,w)*(.91+.09*R)),n.addScaledVector(f.set(.095,.186,.341),P),n.multiplyScalar(.062+.938*Math.abs(2*M-1)),s.set(.095,.158,.282).lerp(f.set(.415,.41,.527),X(-.255,-.045,w)),s.lerp(a.set(.863,.744,.736),X(-.091,.13,w)).lerp(f.set(1,1,1),R),s.addScaledVector(f.set(.058,.033,-.023),C*N),s.addScaledVector(f.set(-.036,.032,.079),C*(1-N)),x&&(n.multiplyScalar((1-.93*x)*(1-.46*b)),s.multiply(f.set(1-.175*x-.135*b,1-.105*x-.09*b,1-.044*x-.046*b)),s.addScaledVector(a.set(.105,.133,.161),_*I)),r.copy(s).multiplyScalar(.57).addScaledVector(n,.43)}return v(So),{uniforms:u,update:v,get hour(){return p}}}var Di=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`;var sm=`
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
  if(weatherFront.y>0.){
    // A cool ceiling catches a broad diffused patch around the sun.
    // The view above this layer retains the original deep blue sky.
    float front=weatherFront.y;
    float bank=textureLod(uNoise,vec3(rd.xz*.27+vec2(uTime*.00074,-uTime*.00021),h*.21),0.).r;
    vec3 mist=mix(vec3(.458,.568,.695),vec3(.211,.307,.436),smoothstep(.0,.78,h));
    mist*=skyFill*(.84+.43*bank);
    mist+=skyFill*(.025+.16*pow(mu,9.))*day;
    mist+=vec3(.218,.086,.045)*nearSun*sunset;
    mist*=1.-.22*weatherFront.z;
    // Match the low sky to aerial extinction through gaps in the ridges.
    // Keep the zenith dark, with a soft glow just above the distant rain.
    vec3 rim=vec3(.453,.583,.712)*skyFill+vec3(.135,.049,.024)*sunset*pow(mu,4.);
    mist=mix(rim,mist,smoothstep(.006,.29,h));
    sky=mix(sky,mist,smoothstep(.0,.995,front));
  }
  return sky;
}
`;var rm=`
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
`;function om(i){let{data:e,width:t}=i.image,n=new Float64Array(4);function s(l,h,c){l=l*t-.5,h=h*t-.5,c=c*t-.5;let u=Math.floor(l),f=Math.floor(h),a=Math.floor(c);l-=u,h-=f,c-=a,u=(u%t+t)%t,f=(f%t+t)%t,a=(a%t+t)%t;let p=u===t-1?4-4*t:4,v=f===t-1?(1-t)*4*t:4*t,y=a===t-1?(1-t)*4*t*t:4*t*t,d=4*(u+t*(f+t*a));for(let m=0;m<4;m++){let x=d+m,b=(e[x]*(1-l)+e[x+p]*l)*(1-h)+(e[x+v]*(1-l)+e[x+p+v]*l)*h,_=(e[x+y]*(1-l)+e[x+p+y]*l)*(1-h)+(e[x+v+y]*(1-l)+e[x+p+v+y]*l)*h;n[m]=(b*(1-c)+_*c)/255}return n}function r(l,h,c,u,f,a){let p=(h-674)/889;if(p<-.11||p>1)return 0;let v=l-1500,y=c+2550,d=l-1.65*u,m=c+.482*u,[x,b,_,w]=s((d-1060)*138e-6,h*206e-6,(m-500)*138e-6),M=c+1147*(_-.493)-436*X(-70,1441,l),g=(1-X(1480**2,3890**2,v*v+y*y))*(1-X(-2940,-1009,M)),S=(1-X(-4420,-2910,c))*(1-X(.2,.71,p)),T=p+(w-.47)*.27+(.5-x)*.115;if(T<=0)return 0;let A=1-X(840,2200,Math.hypot(l-380,c+420)),E=X(-.03,.308,T+.191*_+.151*w-.182),I=g*(1-X(.213,.68,p))*(.25+.75*E),R=A*.157+.361*(1-X(0,.222,T))+.359*p*p+.152*X(-3390,-1480,c)*(1-E)+.064*X(-3130,-1420,c)*(1-X(-710,406,c)),C=x+.131*(_-.5)+.331*g+.411*S+.316*I-R-.657-.043*X(-1570,821,c),P=((l-112)/571)**2+((c-2617)/467)**2,F=(p-.49+.171*(w-.5))/.195;C=Math.max(C,.459+.411*(_-.5)+.255*(b-.54)-.536*P-.51*F*F);let N=-.707107*(l-2450+c+3250),O=.707107*(l-2450-c-3250),D=X(32,234,N)*(1-X(1310,2080,N))*(1-X(109,564,Math.abs(O)+148*(_-.48))),B=.17+.21*(b-.48)+.11*(w-.47)+.0049*(1208-h);C+=(Math.max(B-.045,Math.min(B+.147,C))-C)*D*X(824,1039,h);let q=((N+84)/242)**2+(O/320)**2;if(C=Math.min(C,.0062*(1066-h)+.584*q+.513*(b-.47)),a>0){let k=.384+.83*(x-.5)+.27*(b-.43)-2.54*(T-.411)**2;C+=Math.max(0,k-C)*a}if(C<-.27)return 0;let[G,j]=s(d*69e-5+w*.057,h*69e-5+w*.057,m*69e-5+w*.057);if(C+=.338*(j-.486)+.182*(G-.5),C<.22){let[k,K]=s(d*.00236+.1+G*.11,h*.00236+u*72e-5+G*.11,m*.00236+.4+G*.11);if(C+=.124*(K-.527)+.072*(k-.5),f){let[,te,,oe]=s(d*.00671+k*.09,h*.00671+k*.09+u*.001,m*.00671+k*.09+.1);C+=.044*(te-.528)+.031*(oe-.5)}}return X(.008,.149,C)*X(0,.13,T)*(1-X(.83,1,p))}function o(l,h,c,u,f){let a=(h-1530)/1450;if(a<=0||a>=1)return 0;let p=l-2.13*u,v=c+.659*u,y=X(1630,2870,Math.hypot(l-1500,c+2550)),[d,,m,x]=s(93e-6*p+.017,146e-6*h+.17,101e-6*v+.51),b=d+.22*x+.085*m-.824+.128*(y-1)+.022-.144*X(-2850,-860,c);if(b-=.36*(1-X(0,.231,a))+.257*a*a,b<-.231)return 0;let[_,w]=s(p*49e-5+d*.079,h*49e-5+d*.079,v*49e-5+d*.079);b+=.346*(w-.417)+.163*(_-.5);let M=.17*_+u*4e-4,[g,S,,T]=s(p*.00152+M,h*.00152+M,v*.00152+M);return b+=.114*(S-.52)+.071*(T-.5),f&&Math.abs(b)<.177&&(b+=.048*(s(p*.004731+g*.117,h*.004731+g*.117,v*.004731+g*.117)[1]-.57)),X(.024,.159,b)*X(0,.19,a)*(1-X(.666,1,a))}return(l,h,c,u=0,f=1,a=0)=>Math.max(r(l,h,c,u,f,a),o(l,h,c,u,f))}var ka=6.35,Ar=22,Yu=.052,Kc=()=>({p:new V,t:0,power:0,vapor:0});function Na(i,e,t,n,s){return i.p.copy(e),i.t=t,i.power=n,i.vapor=s,i}function $2(){let i=Array.from({length:Math.ceil(ka/Yu)+3},Kc),e=Kc(),t=Kc(),n=Kc(),s=new V,r=new V,o=Array.from({length:Ar*4},()=>new Ze),l=new V,h=new V,c=Array.from({length:Ar*2},()=>new V),u={vortexTail:{value:c},vortexData:{value:o},vortexTotal:{value:0},vortexMin:{value:l},vortexMax:{value:h}},f=0,a=0,p=0,v=g=>i[(f+g)%i.length],y=(g,S,T,A)=>{f=(f+i.length-1)%i.length,a=Math.min(a+1,i.length),Na(v(0),g,S,T,A)},d=g=>g<0?t:g===0?e:v(g-1);function m(g,S,T){if(Math.max(g.power,S.power)<.007||T-S.t>ka+.23)return;let A=u.vortexTotal.value*4;s.subVectors(S.p,g.p);let E=s.lengthSq();E<5e-4||(o[A].set(g.p.x,g.p.y,g.p.z,T-g.t),o[A+1].set(s.x,s.y,s.z,g.t-S.t),o[A+2].set(1/E,g.power,S.power,Math.sqrt(E)),o[A+3].set(g.vapor,S.vapor,0,0),l.min(g.p).min(S.p),h.max(g.p).max(S.p),u.vortexTotal.value++)}let x=new Uint16Array(i.length+1),b=new Uint16Array(x.length),_=new Float64Array(x.length);function w(g,S,T){if(x[g]=S,_[g]=0,S<=g+1)return;let A=d(g),E=d(S);s.subVectors(E.p,A.p);let I=Math.max(1e-5,A.t-E.t),R=I/1.9,C=g+S>>1;for(let P=g+1;P<S;P++){let F=d(P),N=(A.t-F.t)/I;r.subVectors(F.p,A.p).addScaledVector(s,-N);let O=.27+(T-F.t)*.53,D=F.power-A.power-(E.power-A.power)*N,B=F.vapor-A.vapor-(E.vapor-A.vapor)*N,q=Math.max(F.power,A.power,E.power),G=Math.max(r.lengthSq()*Math.min(1,q*10)/(O*O),D*D*219,B*B*43*q);G>R&&(R=G,C=P)}b[g]=C,_[g]=R}function M(g,S,T,A,E,I,R=1){let C=g-n.t,P=T.length(),N=X(445,600,S.y)*(1-X(2970,3120,S.y))*X(13,81,P)*(.62+.38*A)*(E?1.093:1)*X(0,.16,R);if((I||C<0||C>.2)&&(a=0,f=0,p=g,Na(n,S,g,N,R),y(S,g,N,R)),C>0&&!I)for(;p+Yu<=g;){p+=Yu;let D=ze((p-n.t)/C);r.lerpVectors(n.p,S,D),y(r,p,n.power+(N-n.power)*D,n.vapor+(R-n.vapor)*D)}for(Na(e,S,g,N,R),Na(n,S,g,N,R);a>0&&g-v(a-1).t>ka+.17;)a--;if(u.vortexTotal.value=0,l.setScalar(1e8),h.setScalar(-1e8),!N&&!v(0).power){let D=!1;for(let B=1;B<a;B++)if(v(B).power>.007){D=!0;break}if(!D)return}if(N>.01){let D=19+N*(57+P*.202);Na(t,S,g+D/Math.max(52,P),.001,R),t.p.addScaledVector(T,D/P),m(t,e,g)}if(a){w(0,a,g);for(let D=1+u.vortexTotal.value;D<Ar;D++){let B=1,q=-1;for(let k=0;k<a;k=x[k])_[k]>B&&(B=_[k],q=k);if(q<0)break;let G=b[q],j=x[q];w(q,G,g),w(G,j,g)}for(let D=0;D<a;D=x[D])m(d(D),d(x[D]),g)}let O=.25+Math.max(l.length(),h.length())*2e-6;for(let D=u.vortexTotal.value-1;D>=0;D--){let B=o[D*4],q=o[D*4+1],G=c[2*D],j=c[2*D+1];G.set(B.x+q.x,B.y+q.y,B.z+q.z),j.copy(G),G.min(B).addScalar(-O),j.max(B).addScalar(O),D+1<u.vortexTotal.value&&(G.min(c[2*D+2]),j.max(c[2*D+3]))}l.addScalar(-92),h.addScalar(92)}return{advance:M,uniforms:u}}function am(i){let e=$2(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},n=new V,s=new V,r=-1,o=-1,l=0,h=!1,c=0,u=0,f=0;function a(p){let{p:v,v:y,clock:d}=p,m=d-r,x=p.transit!==o||m<0||m>.218||s.distanceToSquared(v)>(4+m*383)**2;if(!x&&m<=0)return;s.copy(v),o=p.transit,r=d,x?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,l=0,h=!1,u=0,c=v.y):t.age+=m;let{x:b,y:_,z:w}=v,M=_>540&&_<3050,g=(I,R,C)=>i(b+I,_+R,w+C,d,1,p.weather?.cover||0),S=0,T=0;if(M){S=g(0,0,0)*.38+(g(6,3,-3)+g(-6,-3,3))*.21+(g(-2,7,-4)+g(2,-7,4))*.1;let I=.5*(g(-7,-32,4)+g(7,-32,-4)),R=.49*g(0,-58,0)+.27*(g(9,-52,-7)+g(-9,-51,7));T=X(.01,.68,Math.max(S,g(0,16,0)*.73,I,g(0,-17,0),.61*R))}t.near+=(T-t.near)*(x?1:1-Math.exp(-m*(T>t.near?21:9.4))),e.advance(d,v,y,p.boost,p.paired||p.film!==null,x,t.near),t.density=S,t.inside+=(X(.016,.69,S)-t.inside)*(x?1:1-Math.exp(-m*(S>t.inside?7.7:13.4)));let A=y.y>7&&v.y>=f-.001;if(f=_,t.wind=Math.max(t.inside,.61*t.near)*X(10,150,p.speed),x)return;if(A&&S>.18?(l<.01&&(c=_),l+=m*(.17+.83*S)*Math.min(292,y.y),u=Math.max(u,y.y),l>23&&_-c>31&&(h=!0)):!A||!M?(l=u=0,h=!1):h||(l=Math.max(0,l-m*31)),h&&S<.28&&.25*g(0,13,0)+.26*g(2,29,1)+.24*g(-2,55,0)+.16*g(3,90,0)+.09*g(0,135,0)<.091&&S<.173){let R=X(-.007,.118,Li(p.hour,n).y);R>.005&&t.age>2.6&&p.film===null&&!p.photo&&(t.age=0,t.strength=R*(.39+.61*X(8,131,u))*(.72+.28*X(23,121,l)),t.crossings++),l=u=0,h=!1}let E=t.age;t.light=t.strength*X(0,.079,E)*(1-X(.096,1.52,E))*Math.exp(-1.17*Math.max(0,E-.112)),t.edge=t.strength*X(0,.065,E)*(1-X(.074,.453,E))}return{state:t,advance:a,uniforms:e.uniforms,sample:i}}var lm=`
uniform vec4 vortexData[${4*Ar}];
uniform int vortexTotal;
uniform vec3 vortexTail[${Ar*2}];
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
  for(int i=0;i<${Ar};i++){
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
  float heal=1.-smoothstep(1.22,${ka},t);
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
`;function j2(){let t=231,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=new Uint8Array(884736*4);function r(a){let p=new Float32Array(884736),v=Float32Array.from({length:a*a*a},n),y=new Int32Array(96),d=new Int32Array(96),m=new Float32Array(96);for(let b=0;b<96;b++){let _=b*a/96;y[b]=Math.floor(_),d[b]=(y[b]+1)%a;let w=_-y[b];m[b]=w*w*(3-2*w)}let x=0;for(let b=0;b<96;b++)for(let _=0;_<96;_++){let w=(y[b]*a+y[_])*a,M=(y[b]*a+d[_])*a,g=(d[b]*a+y[_])*a,S=(d[b]*a+d[_])*a,T=m[b],A=m[_];for(let E=0;E<96;E++){let I=y[E],R=d[E],C=m[E];p[x++]=((v[w+I]*(1-C)+v[w+R]*C)*(1-A)+(v[M+I]*(1-C)+v[M+R]*C)*A)*(1-T)+((v[g+I]*(1-C)+v[g+R]*C)*(1-A)+(v[S+I]*(1-C)+v[S+R]*C)*A)*T}}return p}let o=r(6),l=r(12),h=r(24),c=r(48),u=new Float32Array(884736);for(let a=0;a<950;a++){let p=n()*96,v=n()*96,y=n()*96,d=6+n()*6,m=1/(d*d);for(let x=Math.ceil(y-d);x<=y+d;x++){let b=(x-y)**2;for(let _=Math.ceil(v-d);_<=v+d;_++){let w=b+(_-v)**2;if(w>d*d)continue;let M=((x+96)%96*96+(_+96)%96)*96;for(let g=Math.ceil(p-d);g<=p+d;g++){let S=1-(w+(g-p)**2)*m,T=M+(g+96)%96;S>u[T]&&(u[T]=S)}}}}for(let a=0;a<884736;a++)s[a*4]=255*(.58*o[a]+.25*l[a]+.12*h[a]+.05*c[a]),s[a*4+1]=255*(.64*u[a]+.22*h[a]+.14*c[a]),s[a*4+2]=255*o[a],s[a*4+3]=255*(.55*l[a]+.3*h[a]+.15*c[a]);let f=new oo(s,96,96,96);return f.minFilter=f.magFilter=pt,f.wrapS=f.wrapT=f.wrapR=Bt,f.needsUpdate=!0,f}function J2(i){let t=new Float32Array(589824),n=new Uint8Array(768*768);if(i?.heights)for(let r=0;r<768;r++)for(let o=0;o<768;o++){let l=r*768+o,h=i.heights[r*3*(768*3)+o*3],c=o&&r?t[l-768-1]-12*.63/.52:0;t[l]=Math.max(h,c),n[l]=Math.max(0,Math.min(255,Math.round(t[l]/8)))}let s=new Pt(n,768,768,on);return s.minFilter=s.magFilter=pt,s.needsUpdate=!0,s}function K2(){let t=new Uint8Array(1024),n=new Float32Array(1024),s=[];for(let l=-5;l<=5;l++)for(let h=-5;h<=5;h++)s.push([l,h,Math.exp(-(l*l+h*h)/3.5)]);let r=427;for(let l=0;l<1024;l++)n[l]=.007*((r=Math.imul(196314165,r)+907633515>>>0)/4294967296);for(let l=0;l<1024;l++){let h=0;for(let f=1;f<1024;f++)n[f]<n[h]&&(h=f);let c=h%32,u=h>>5;t[h]=l>>2,n[h]=1e3;for(let[f,a,p]of s)n[(u+a&31)*32+(c+f&31)]+=p}let o=new Pt(t,32,32,on);return o.wrapS=o.wrapT=Bt,o.needsUpdate=!0,o}var cm=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${Di}
uniform float uHeight;
varying vec2 vUv;
varying vec3 vRay;
`,Q2=`
${cm}
${sm}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,hm=`
${cm}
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
  // Grow a low, broken shelf into a continuous rain deck. Match the
  // density probe in cloudprofile.js so the wake finds the new cloud.
  if(weatherFront.x>0.){
    float sheet=.384+.83*(n.r-.5)+.27*(n.g-.43)-2.54*(h0-.411)*(h0-.411);
    f=mix(f,max(f,sheet),weatherFront.x);
  }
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
`,e3=`
${hm}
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
`,t3=`
${hm}
${lm}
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
  if(weatherFront.y>0.){
    float grey=dot(lit,vec3(.22,.61,.17));
    lit=mix(lit,grey*vec3(.83,.952,1.093),weatherFront.y*.44);
    lit*=1.-weatherFront.z*(.10+.24*(1.-top));
    horizon=mix(horizon,vec3(.455,.592,.718)*skyFill,weatherFront.y);
  }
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
${rm}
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
      float farFog=1.-exp(-d*(.000088+weatherFront.y*(.000035+.000182*weatherFront.z+.000137*weatherFront.w)));
      vec3 color=cloudRim(illuminate(p,den,mu,farFog),wake,den);
      float coverage=1.-exp(-den*stepSize*(.042+.181*wake.z));
      coverage *= mix(smoothstep(0.,85.,d),smoothstep(1.14,4.61,d),smoothstep(.0,.51,wake.z))*(1.-smoothstep(8200.,13800.,d));
      sum+=vec4(color,1.)*(coverage*(1.-sum.a));
    }
    distanceAlong+=stepSize;
  }
  return sum;
}
// Distant slanting rain drifts in and out between the ridges. In broken
// cloud, instead sample the actual projected gaps for shafts of sunlight.
// Restrict this to the lower air beyond the playable foreground.
uniform sampler2D cloudShade;
uniform vec3 cloudOrigin;
vec4 valleyWeather(vec3 ro,vec3 rd,float endT,float xi){
  float exposure=weatherFront.y;
  if(exposure<.001||endT<120.)return vec4(0.);
  vec2 span=slab(ro.y,rd.y,8.,809.,min(endT,3480.));
  span.x=max(span.x,120.);
  if(span.y<=span.x)return vec4(0.);
  float curtain=weatherFront.z+.53*weatherFront.w;
  float rays=smoothstep(.045,.24,exposure)*(1.-smoothstep(.26,.58,exposure));
  rays*=smoothstep(.008,.136,climate.x)*step(.000001,cloudOrigin.z);
  if(curtain+rays<.001)return vec4(0.);
  float stride=(span.y-span.x)/12.;
  vec2 offset=uSun.xz/max(.09,uSun.y);
  float drops=0.,beams=0.;
  for(int j=0;j<12;j++){
    float travel=span.x+stride*(float(j)+mix(.5,xi,.59));
    vec3 p=ro+rd*travel;
    float edge=smoothstep(120.,498.,travel)*(1.-smoothstep(2330.,3480.,travel));
    edge*=smoothstep(8.,106.,p.y)*(1.-smoothstep(581.,809.,p.y));
    if(curtain>.001){
      vec2 drift=p.xz+vec2(.18,.068)*p.y-vec2(6.33,2.16)*weatherSurface.w;
      vec3 cell=vec3(drift*.000269,p.y*.000032);
      vec4 pattern=textureLod(uNoise,cell,0.);
      float veil=textureLod(uNoise,cell*3.71+pattern.g*.041,0.).r;
      drops+=edge*smoothstep(.475,.683,pattern.r*.78+veil*.22);
    }
    if(rays>.001){
      vec2 uv=(p.xz-p.y*offset-cloudOrigin.xy)*cloudOrigin.z+.5;
      float cloud=textureLod(cloudShade,uv,0.).r;
      float gap=1.-smoothstep(.064,.43,cloud);
      float wall=textureLod(uCeiling,p.xz/9216.+.50065,0.).r*2040.;
      beams+=edge*gap*smoothstep(-4.,38.,p.y-wall);
    }
  }
  float alpha=1.-exp(-drops*stride*curtain*.000209);
  float forward=max(0.,dot(rd,uSun));
  float lit=beams*rays*stride*(.000017+.000087*forward*forward);
  return vec4(skyFill*vec3(.433,.501,.578)*alpha+keyLight*vec3(1.,.921,.772)*lit,alpha);
}
// Sunlight returned by droplets after a passing shower. Evaluate the
// primary bow around the antisolar direction on the same rays (including
// reflections) as the cloud layer. A short path through rain cannot light
// the foreground, and a ridge in shadow dims its section of the arc.
uniform float uBow;
vec3 afterRain(vec3 ro,vec3 rd,float endT){
  float axis=-dot(rd,sunward);
  if(axis<.704||axis>.799||endT<121.)return vec3(0.);
  vec2 span=slab(ro.y,rd.y,0.,1080.,min(1990.,endT));
  float path=span.y-span.x;
  if(path<120.)return vec3(0.);
  vec3 site=ro+rd*mix(span.x,span.y,.48);
  float wall=textureLod(uCeiling,site.xz/9216.+.50065,0.).r*2040.;
  float lit=mix(.35,1.,smoothstep(-75.,81.,site.y-wall));
  vec3 cell=site*.00034-vec3(.0019,.0,.00071)*weatherSurface.w;
  float veil=textureLod(uNoise,cell,0.).r;
  float light=smoothstep(.009,.154,sunward.y)*smoothstep(120.,1240.,path)*lit;
  // Disperse the outer red caustic through the inner blue-violet edge.
  vec3 band=(axis-vec3(.7419,.7523,.7634))*vec3(102.,94.,95.);
  vec3 spectrum=exp(-band*band)+.16*exp(-.2*band*band);
  return spectrum*(.137+.123*veil)*light*uBow;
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
  if(weatherFront.y>0.){
    vec4 air=valleyWeather(cameraPosition,rd,farPoint,xi);
    mist+=air*(1.-mist.a);
  }
  if(uBow>.0001&&sunward.y>.009)mist.rgb+=afterRain(cameraPosition,rd,farPoint);
  gl_FragColor=rd.y>0.?mist+cloud*(1.-mist.a):cloud+mist*(1.-cloud.a);
}
`,n3=`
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
`;function Qc(i,e,t=1,n=!1){let s=new bt;s.setAttribute("position",new rt([-1,-1,0,3,-1,0,-1,3,0],3));let r=new Ke({uniforms:i,depthWrite:!1,depthTest:!0,transparent:n,premultipliedAlpha:n,vertexShader:`
      varying vec2 vUv;
      varying vec3 vRay;
      void main(){
        vUv=position.xy*.5+.5;
        vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],(position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.) *mat3(viewMatrix);
        gl_Position=vec4(position.xy,${t===1?"1.":"-projectionMatrix[2][2]+projectionMatrix[3][2]/15."},1.);
      }
    `,fragmentShader:e}),o=new Je(s,r);return o.frustumCulled=!1,o.renderOrder=9998,o}function um(i,e){let t=Array.from({length:2},()=>new zt(2,2,{depthBuffer:!1,type:Tn}));for(let m of t)m.texture.name="Cloud radiance and coverage";let n=im(),s={...n.uniforms,uHeight:{value:1080},uJitter:{value:K2()},uShift:{value:0},uCeiling:{value:J2(e)},uNoise:{value:j2()},uTime:{value:0},uBow:{value:0},uQuality:{value:1},uClip:{value:new tt},uDepth:{value:null},uTexel:{value:new tt},uLayer:{value:t[0].texture}},r=new zt(512,512,{depthBuffer:!1,format:ji}),o=am(om(s.uNoise.value));e&&(e.cloudMotion=o),Object.assign(s,o.uniforms);let l=new V,h=i.userData.weather={...n.uniforms,billows:s.uNoise,cloudShade:{value:r.texture},cloudOrigin:{value:l}},c=Qc({...s,...h,groundHeight:{value:null}},e3);c.material.depthTest=!1;let u=new V(1e6,1e6,0),f=new V,a=-1e6,p=-1e6;i.userData.cloudShadows=(m,x,b,_)=>{if(!b){l.z=0,a=-1e6;return}let{x:w,z:M}=x.position;(Math.hypot(w-u.x,M-u.y)>1760||Math.abs(_-a)>4.6||Math.abs(s.weatherFront.value.x-p)>.037||f.distanceToSquared(s.uSun.value)>72e-6)&&(f.copy(s.uSun.value),c.material.uniforms.groundHeight.value=i.userData.relief,u.set(24*Math.round(w/24),24*Math.round(M/24),1/12288),l.copy(u),m.autoClear=!0,m.setRenderTarget(r),m.render(c,x),a=_,p=s.weatherFront.value.x),l.set(u.x+1.65*(_-a),u.y-.482*(_-a),u.z)};let v=Qc(s,Q2);i.add(v);let y=Qc({...s,cloudShade:h.cloudShade,cloudOrigin:h.cloudOrigin},t3),d=Qc(s,n3,15,!0);return y.material.depthTest=!1,{light:n,flow:o,passes:[c,y,d],coverage:t[0].texture,setHour(m=So,x=1080,b){n.update(m,b),s.uHeight.value=x,s.uBow.value=b?.bow||0},jitter(m){s.uShift.value=m*.61803398875%1},update(m,x,b,_=1){s.uTime.value=m,s.uQuality.value=_},composite(m,x,b,_=!1){let w=t[+_];if(s.uLayer.value=w.texture,!b.depthTexture)return;let M=Math.min(2,Math.max(0,Math.round(s.uQuality.value))),g=Math.min([.39,.652,.793][M],Math.sqrt([218e3,107e4,189e4][M]/(b.width*b.height))),S=Math.max(1,Math.ceil(b.width*g)),T=Math.max(1,Math.ceil(b.height*g));w.texture.type!==b.texture.type&&(w.dispose(),w.texture.type=b.texture.type),w.setSize(S,T),s.uDepth.value=b.depthTexture,s.uClip.value.set(x.near,x.far),s.uTexel.value.set(1/S,1/T);let A=m.getRenderTarget(),E=m.autoClear;m.autoClear=!1,m.setRenderTarget(w),m.render(y,x),m.setRenderTarget(b),m.render(d,x),m.setRenderTarget(A),m.autoClear=E}}}var{cos:Es,sin:Fi,PI:i3,sqrt:fm,min:Zu,max:dm}=Math,zi=(i,e,t)=>i+(e-i)*t,Ni=()=>new V,nr=()=>new mn,Ao=.445,Ua=.441,s3=.077,pm=Ao+Ua-.002;function mm(i,e,t,n,s,r,o){let l=new at,h=new mi,c=nr(),u=nr(),f=nr(),a=nr(),p=nr(),v=nr(),y=nr(),d=Ni(),m=Ni(),x=Ni(),b=Ni(),_=Ni(),w=Ni(),M=Ni(),g=Ni(),S=[0,1].map(()=>({hip:Ni(),ankle:Ni(),boot:nr(),offset:Ni()})),T=.948;function A(I,R,C,P){let F=R.x-C.x,N=R.z-C.z,O=F*Es(P)+N*Fi(P),D=-F*Fi(P)+N*Es(P);p.setFromEuler(h.set(R.pitch,P-R.yaw,R.roll,"YXZ")),v.setFromAxisAngle(m.set(1,0,0),R.rollOff),I.boot.copy(p).multiply(v);let B=R.rollOff>0?.064:-.171;I.ankle.set(O,R.y-C.y,D).add(g.set(0,0,B).applyQuaternion(p)).add(g.set(0,s3,-B).applyQuaternion(I.boot))}function E(I,R,C,P){_.subVectors(I.ankle,I.hip);let F=ze(_.length(),.174,Ao+Ua-1e-4);_.normalize(),w.set(.097*R.sign,0,-1),w.addScaledVector(_,-w.dot(_)).normalize();let N=(Ao**2-Ua**2+F*F)/(2*F),O=fm(dm(1e-5,Ao**2-N*N));M.copy(_).multiplyScalar(N).addScaledVector(w,O),o.value[P].copy(M).add(I.hip).sub(d).applyQuaternion(y).y+=1,o.value[P+2].copy(I.ankle).sub(d).applyQuaternion(y).y+=1,x.copy(M).normalize().negate(),m.crossVectors(_,M).normalize(),b.crossVectors(m,x),l.makeBasis(m,x,b),f.setFromRotationMatrix(l);let D=-Math.acos(ze((F*F-Ao**2-Ua**2)/(2*Ao*Ua),-1,1));R.thigh.position.lerp(I.offset,C),R.thigh.quaternion.slerp(u.copy(c).invert().multiply(f),C),R.knee.rotation.x=zi(R.knee.rotation.x,D,C),a.setFromAxisAngle(m.set(1,0,0),D),R.foot.quaternion.slerp(u.copy(f).multiply(a).invert().multiply(I.boot),C)}return(I,R,C)=>{let P=I?.weight||0;if(r.value.x=P,!P){T=.948;return}let F=I.walk,N=I.run*F,O=i3*I.beat,D=Es(O),B=Fi(O),q=-i.rotation.y,G=-.028*F*Fi(O-.18)+.008*(1-F)*Fi(R*1.26),j=-.014-.018*F-.109*N-.79*I.bow,k=(.108*F+.033*N)*Es(O-.23)-.082*I.turn,K=(.038*F-.013*N)*Fi(O-.28)-.067*I.turn;c.setFromEuler(h.set(j,k,K,"YXZ"));let te=.917-.029*Es(O*2-.24),oe=.89-.044*Es(O*2-1.38),se=.85-.053*Es(O*2+.86),ge=zi(zi(te,oe,I.run),se,I.descent),ne=zi(.947+.0038*Fi(R*1.81),ge,F)-I.bow,Q=1.1;for(let me=0;me<2;me++){let xe=S[me],pe=s[me].sign;A(xe,I.feet[me],I,q),xe.offset.set(.081*pe,.977+.012*pe*F*B,pe*.055*F*D),xe.hip.copy(xe.offset),xe.hip.y-=1,xe.hip.applyQuaternion(c),xe.hip.x+=G,xe.hip.y+=.023;let Te=xe.ankle.x-xe.hip.x,ce=xe.ankle.z-xe.hip.z;Q=Zu(Q,xe.ankle.y-xe.hip.y+fm(dm(.29,pm*pm-Te*Te-ce*ce)))}ne=Zu(ne,Q),C>0&&(T+=ze(ne-T,-2.5*C,1.45*C)*(1-Math.exp(-C*59))),T=ze(Zu(T,Q+.002),.661,.975),e.position.x=G*P,e.position.y=zi(e.position.y,T+.023,P),e.position.z*=1-P,e.quaternion.slerp(c,P),t.rotation.x=zi(t.rotation.x,-.046-j*.86+.009*F*Es(O*2+.32)+.015*Fi(R*1.43),P),t.rotation.y=zi(t.rotation.y,-k*.81-.159*I.turn+.058*Fi(R*.71)*(1-F),P),t.rotation.z=zi(t.rotation.z,-K*.81,P),r.value.set(P,F,N,O),y.copy(c).invert(),d.set(G,T+.023,0);for(let me=0;me<2;me++){let xe=n[me],pe=s[me].sign,Te=pe*Es(O-.18);xe.rotation.x=zi(xe.rotation.x,-.207-.193*N+(.341*F+.253*N)*Te+.032*Fi(2.01*R+pe)*(1-F),P),xe.rotation.y=zi(xe.rotation.y,pe*(.061+.087*F+.173*N),P),xe.rotation.z=zi(xe.rotation.z,pe*(.185+.021*Te*F+.077*N+.021*Fi(1.61*R+pe)),P),S[me].hip.y+=T,E(S[me],s[me],P,me)}}}var eh=`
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
`,kn=`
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
`;function $u(){let i=new Gn(2,2,li);return i.compareFunction=Ra,i.minFilter=i.magFilter=pt,new zt(2,2,{format:on,depthTexture:i})}var ir=i=>(i.layers.enable(3),i);function Eo(i){if(i.userData.sunDepth)return i.userData.sunDepth;let e=new V(-.52,.66,-.52).normalize(),t=new ws(-1,1,1,-1,.1,1200);t.position.copy(e).multiplyScalar(520),t.lookAt(0,0,0),t.layers.set(3);let n=$u(),s=n.depthTexture,r=new V,o=new at,l=new Ze(0,0,0,0),h={uSolar:{value:o},uShadowRegion:{value:l},uShade:{value:null},uCaster:{value:0}},c=-9;function u(f,a,p,v){if(p===0){l.w=0,c=-9;return}let y=p===1?148:224,d=p===1?2560:3584,m=2*y/d,x=a.position,b=i.userData.weather.uSun.value,_=b.distanceToSquared(e)>3e-6;e.copy(b),!(!_&&v-c<1/40&&v>=c&&r.distanceToSquared(x)<.54&&n.width===d)&&(c=v,n.setSize(d,d),r.copy(x).divideScalar(m).round().multiplyScalar(m),t.position.copy(r).addScaledVector(e,520),t.lookAt(r),t.left=t.bottom=-y,t.top=t.right=y,t.updateProjectionMatrix(),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),l.set(r.x,r.y,r.z,1/y),h.uCaster.value=1,h.uShade.value=null,f.autoClear=!0,f.setRenderTarget(n),f.render(i,t),h.uCaster.value=0,h.uShade.value=s)}return i.userData.sunDepth={uniforms:h,draw:u}}function gm(i){let e=new V(-.52,.63,-.52).normalize(),t=new ws(-1.42,1.42,1.42,-1.42,.1,6.1),n=$u(),s=n.depthTexture,r=new V,o=new at,l={figLight:{value:e},figNight:{value:0},figMap:{value:null},figVP:{value:o},figShadow:{value:0}},h=-10,c=0;return i.userData.prepareShadow=(u,f,a,p,v)=>{let y=e.distanceToSquared(v.uSun.value)>1e-6;e.copy(v.uSun.value),l.figNight.value=1-v.climate.value.y;let d=f.position.distanceTo(i.position);if(l.figShadow.value=a&&i.visible?1-gn.smoothstep(d,6.3,13):0,!l.figShadow.value)return;let m=d<3.9&&a>0?1536:a===2?1024:640;if(!y&&p===h&&c===m&&r.distanceToSquared(i.position)<1e-5)return;n.setSize(m,m),c=m,h=p,r.copy(i.position),t.position.copy(r).addScaledVector(e,3.1),t.position.y+=1,t.lookAt(r.x,r.y+1,r.z),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let x=l.figShadow.value;l.figMap.value=null,l.figShadow.value=0,u.autoClear=!0,u.setRenderTarget(n),u.render(i,t),l.figMap.value=s,l.figShadow.value=x},l}function vm(i){let e=new ws(-1,1,1,-1,.1,95),t=new V(-.52,.66,-.52).normalize(),n=new V;e.position.copy(t),e.lookAt(0,0,0),e.layers.set(5);let s=$u(),r=s.depthTexture,o=new at,l=new Ze,h={herbMap:{value:null},herbVP:{value:o},herbArea:{value:l}},c=-10;return i.userData.grassShadow=(u,f,a,p)=>{if(!a||!i.userData.inGrass){l.w=0,c=-10;return}let v=a===1?12:16,y=a===1?1280:2048,d=i.userData.weather.uSun.value,m=d.distanceToSquared(t)>3e-6;if(t.copy(d),!m&&p>=c&&p-c<1/48&&s.width===y&&n.distanceToSquared(f.position)<.13)return;c=p;let x=2*v/y;s.setSize(y,y),n.copy(f.position).divideScalar(x).round().multiplyScalar(x),l.set(n.x,n.y,n.z,1/v),e.position.copy(n).addScaledVector(t,48),e.lookAt(n),e.left=e.bottom=-v,e.right=e.top=v,e.updateProjectionMatrix(),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u.autoClear=!0,u.setRenderTarget(s),u.render(i,e),h.herbMap.value=r},h}var xm=`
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
`;var{sin:ct,cos:yi,pow:es,PI:Ht,abs:Er,max:ts,min:ih,sqrt:r3,exp:Ju}=Math,nh=Ht*2,ci=(i,e,t)=>i+t*(e-i),sh=i=>ts(0,ih(i,1)),cn=(i,e,t)=>{let n=sh((t-i)/(e-i));return n*n*(3-2*n)},Co=i=>Ju(-i*i),St=(i,e)=>Ju(-i*i-e*e),th=(...i)=>new V(...i),_i=i=>new je(i),Ba=(i,e,t)=>[i*.001,e*.001,t*.001],Oa=[-1,1],ym=[[-1,.12,-69,-68.9,0],[0,7,-75,-58,0],[4,18.3,-82,-42,0],[9,26.5,-86.1,-29,1],[17,34.3,-88.1,-16,3],[24,40.3,-86.2,2,5],[34,47.3,-87.24,21,9],[45,53.4,-89.6,45,12],[55,58.5,-88.3,63,13],[69,63.6,-87,80,9],[80,68,-87.6,94,5],[92,71.6,-87.5,102,2],[105,72,-87.3,106,0],[117,71.1,-88.8,108,0],[130,71.5,-89,108,0],[151,72.2,-86.7,104,0],[170,69,-82.5,97,0],[190,60,-70,85,0],[205,51,-56,66,0],[219,32,-32,43,0],[226,.12,8.9,9,0]];function _m(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=i[ts(0,t-2)],o=i[ih(i.length-1,t+1)],l=s[0]-n[0],h=sh((e-n[0])/l),c=1-h,u=[];for(let f=1;f<n.length;f++)u.push(c*c*h*l*(s[f]-r[f])/(s[0]-r[0])+h*h*c*l*(n[f]-o[f])/(o[0]-n[0])+c*c*(1+2*h)*n[f]+h*h*(1+2*c)*s[f]);return u}function bm(i,e,t,n,s){let r=(s-n)*.5,o=Er(i),l=ih(.9999999,o/t),h=1-r3(1-l*l),c=.38*cn(10,39,e)*(1-.41*cn(113,178,e)),u=n+r*h*(1-c*(1-h)),f=(o-31)/20,a=e-105-.14*(o-31);u+=5.88*St(f,a/12.18)+1.41*St((o-19)/7.7,(e-111)/12),u-=3.34*St((o-29)/24,(e-122-.155*(o-24))/8.96),u-=4.36*St((o-40)/24,(e-86-.143*(o-41))/16.1),u+=1.76*St((o-43)/12,(e-57)/15),u-=1.29*St((o-29)/14,(e-95-.11*(o-32))/4.7);let p=cn(59,73.84,e)*(1-cn(91,139,e)),v=15.6-7.16*cn(67,109,e);return u-=v*p*Co(i/(10.65+2.82*cn(79,116,e))),u-=5.38*St(i/8.48,(e-71.8)/6.32)+2.89*St(i/12.8,(e-78)/17),u-=5.37*St(i/4.86,(e-65.2)/4.95),u-=7.27*St((o-11.33)/5.08,(e-68.9)/5.69),u+=2.8*St((o-8.67)/3.97,(e-65.1-.29*(o-9))/1.94),u+=1.76*St((o-16.7)/2.47,(e-69)/5.3),u+=.97*St((o-11.64+.67*(e-72))/2.41,(e-73)/4.65),u+=1.35*St(i/3.19,(e-56.8)/6.92),u-=3.49*St(i/20,(e-48.7)/11.8),u+=1.5*St((o-23.2)/4.14,(e-42.7)/4.11)+1.16*St(i/14,(e-31)/3.95),u-=1.49*St(i/18,(e-18)/9.8),u}function Ro(i,e,t=0){return Ba(i,e,bm(i,e,..._m(ym,e))-t)}var o3=_i(16044477),a3=_i(15046547),l3=_i(7875886),ju=_i(12353646);function wm(i,e){let t=Er(i),n=e-105-.135*(t-31),s=St((t-31)/20.4,n/11.9),r=St((t-16)/10,(e-110)/14),o=St((t-10)/4.7,(e-86)/17),l=1-cn(0,32,e),h=o3.clone();h.lerp(ju,.31*cn(39,76,t)+.16*St((t-45)/12,(e-55)/13)+.09*l),h.lerp(a3,.214*St((t-40)/23,(e-83)/15)+.43*St(i/18,(e-70)/9)+.29*St(i/20,(e-43)/10)),h.lerp(l3,sh(.31*r+.25*o+.72*s+.29*St((t-32)/19,(n-7.5)/6.2)+.37*St((t-22)/4.2,(e-44)/3.7)+.284*St(i/16,(e-63.3)/3.55)+.32*St(i/13,(e-33)/4.3)+.125*St((t-16.67+.13*(e-69))/2.4,(e-69)/6.9)+.133*St(i/4.13,(e-57)/6.6))),h.lerp(_i(5516075),.65*St((t-8.4)/4.1,(e-64.74-.26*(t-9))/1.64));let c=119+43*cn(3,27,-i)-.105*ts(0,i-29)-.22*ts(0,-i-31)+4*ct(i*.14);return h.multiplyScalar(1-.507*cn(c-21,c+22,e)-.25*cn(41,74,t)-.17*l),h}function c3({surface:i}){i(204,159,(e,t)=>{let n=nh*e,s=yi(n),r=ci(-1,226,t),[o,l,h,c]=_m(ym,r),u=o*ct(n),f=s>=0?bm(u,r,o,l,h):ci(l,h,.5-.5*s),a=r+c*(1-s)*.81+3.83*(1-cn(1,35,r)),p=s>-.1?wm(u,r).lerp(ju,1-cn(-.1,.23,s)):ju;return[...Ba(u,a,f),p,0,u,r]},!0,0,.125,5)}function h3({surface:i,eyelids:e,line:t},n){let s=l=>{let h=sh(l),c=14.8+36.1*l,u=es(ts(0,ct(h*Ht)),.75),f=102.97+4.42*l+.17*ct(l*Ht),a=f+4.72*u*(1.021-.098*h)+.562*ct(2*Ht*h),p=f-4.46*u*(.906+.197*h)-.14*ct(2*Ht*h);return[c,a,p,u]},r=(l,h,c=0,u=0)=>{let[f,a,p,v]=s(l),y=ci(p,a,h)+u;return[...Ro(f*n,y,c+.86+v*(3.53+1.48*ct(Ht*h)))]};e(!0),i(38,12,(l,h)=>{let c=r(l,h);return[...c,16777215,0,(Er(c[0])*1e3-31.58)/7.63,(c[1]*1e3-105.32)/7.59]},!1,0,.006,6);for(let l of[0,1])i(40,6,(h,c)=>{let[,u,f,a]=s(h),p=l?1:-1,v=r(h,l,.19,p*(l?-.32:.03)),y=Ro(n*(14.8+36.1*h),(l?u:f)+p*(l?5.3:3.65)*a,.07),d=v.map((x,b)=>ci(x,y[b],c));d[2]-=.00127*a*ct(c*Ht);let m=l?_i(4134685).lerp(_i(9854289),c):_i(8732224).lerp(_i(15643802),c);return[...d,m]},!1,0,.06,7),i(46,4,(h,c)=>{let u=h*(l?1.068:1),f=es(ts(0,ct(h*Ht)),.54),a=l?ci(-.92,1.46,c):ci(-.58,.13,c);return[...r(u,l,.51,a*f*(.78+.62*h)),l?1313808:4858662]},!1,0,.01,7);e(!1),t(Array.from({length:11},(l,h)=>{let c=5.4+h*.68,u=63.68+.21*h+.16*ct(h*.57);return Ro(c*n,u,.27)}),l=>61e-5*ct(l*Ht),7027249,11,5,.01),t(Array.from({length:17},(l,h)=>r(.066+.784*h/16,0,.562,-.31)),l=>245e-6*es(ct(l*Ht),.52),15183259,23,5,.81);for(let l=0;l<7;l++){let h=.712+.038*l,c=r(h,1,.637,.27),u=.001+.00135*l/7;t([c,[c[0]+n*.0012,c[1]+58e-5,c[2]-.00167],[c[0]+n*u*1.87,c[1]+.00136+l%3*34e-5,c[2]-.0021]],f=>27e-5*(1-f*f),2758166,5,3,.04)}let o=Array.from({length:18},(l,h)=>{let c=.07+.9*h/17,[u,f,,a]=s(c);return Ro(n*u,f+4.25*a,.54+a*1.55)});t(o,l=>52e-5*ct(Ht*l),7881784,20,5,.04),i(42,9,(l,h)=>{let c=10.75+49.6*l,u=ct(Ht*l),f=115.18+11.37*l+1.49*u-2.82*cn(.695,1,l),a=(3.13+4.66*es(ts(1e-5,u),.53))*(1-.58*l)*(1-cn(.615,1,l)),p=f+(h-.5)*a;return[...Ro(n*c,p,.95+.64*u),2627864,0,l,h]},!1,0,.014,8)}function u3({surface:i,line:e}){let t=(n,s)=>{let r=49.7*(n-.5),o=Er(r),l=43.24+2.12*es(o/25.8,2.03)+.37*Co((o-8.52)/4.69)-.224*Co(o/3.91)+.31*Co((r-20)/5),h=es(ts(0,ct(n*Ht)),.86),c=s>0?5.68+1.16*Co((o-6.4)/3.62):7.52,u=(s>0?.93:1.38)*ct(Er(s)*Ht)+1.53*(1-s*s);return Ro(r,l+c*s*h,.23+h*u)};i(58,20,(n,s)=>{let r=2*s-1,o=Er(r),l=Er(n-.5),h=_i(r>=0?10377045:13401456);return h.lerp(_i(5905190),.49*Co(r/.28)+.21*cn(.24,.5,l)),h.lerp(wm(l*49.1,42+r*6),.98*cn(.33,1,o)),[...t(n,r),h,0,n,s]},!1,0,.146,10),e(Array.from({length:25},(n,s)=>t(s/24,0)),n=>55e-5*es(ct(Ht*n),.51),4529440,34,6,.03)}function f3({surface:i,oval:e,line:t},n){let s=[[62,108,-8],[72,116,-10],[80,112,-6],[81,99,-5],[77,83,-10],[74,74,-10],[69,72,-11]],r=o=>o.map(([l,h,c])=>Ba(l*n,h,c));e(n*.071,.095,-.001,.0108,.0238,.0123,15183759,24,14,.09),e(n*.072,.094,-.011,.0062,.0152,.003,11693145,16,10,.07),t(r(s),o=>.0037*(1-.58*o),15841433,24,9,.1),t(r([[70,104,-14],[75,107,-14],[76,99,-15],[71,93,-14],[70,84,-11]]),o=>.0023*ct(o*Ht),15642250,18,7,.11),e(n*.069,.078,-.008,.0064,.008,.006,15644060,16,11,.11),n>0&&(t(r([[68,77,-14],[70,71,-16],[71,69,-13],[72,72,-6],[71,77,-5]]),.00134,13737569,17,8,.75),e(.071,.069,-.012,.0021,.0033,.0023,10018018,10,7,.55))}function Mm(i,e){c3(i);for(let t of Oa)h3(i,t),f3(i,t);u3(i)}function Sm(i,e){let{surface:t}=i,n=_i(e?1579299:1972253),s=47,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=c=>n.clone().multiplyScalar(c);function l(c,u,f,a,p=1,v=0,y=27){let d=new bs(c.map(S=>th(...S))),m=u<2.6,x=m?18:y,b=d.getSpacedPoints(x),_=th(...a).normalize(),w=b.map((S,T)=>{let A=b[ih(x,T+1)].clone().sub(b[ts(0,T-1)]).normalize(),E=th().crossVectors(A,_).normalize();return _=th().crossVectors(E,A).normalize(),[E,_]}),M=r()*23,g=.94+.28*r();t(m?5:12,x,(S,T,A,E)=>{let I=Math.round(x*T),[R,C]=w[I],P=S*nh,F=ct(P),N=yi(P),D=((.36+.67*ct(Ht*es(T,.76))+.16*(1-T))*(1-es(T,4.87))*cn(0,.172,T)+.002)*(1+.065*ct(T*13+M)),B=(.6+.4*ct(Ht*T))*(1-T*T*T)*cn(0,.152,T)+.003,q=b[I].clone().addScaledVector(R,F*u*D).addScaledVector(C,N*f*B*(1+.1*yi(F*11+T*6+M))),G=p*g*(.74+.29*ts(-.79,N))*(.71+.28*ct(T*Ht));return[...Ba(q.x,q.y,q.z),o(G),T,M+F*u*.29,T]},!0,v,.11,9,!1)}t(97,34,(c,u)=>{let f=c*nh,a=yi(f),p=1.826-.612*a-.037*yi(3*f+.3)-.073*ct(f)**2-.087*Ju(-((6.1*ct(f)+1.8)**2))+.009*ct(f*31)+.007*yi(f*13),v=(1-u)*p,y=.91*ct(27*f+v*4)+.87*ct(43*f+6*v),d=(82+y)*ct(f)*ct(v),m=10-(109+y)*a*ct(v),x=134+105*yi(v);return[...Ba(d,x,m),o(.79+.14*ct(23*f-3*v)),u,c*148,u]},!0,0,.11,9);for(let c of Oa){for(let u=0;u<11;u++){let f=u/10,a=ct(f*Ht)*16,p=r(),v=-58+f*82;l([[c*(51-10*f),179-94*f,v-14],[c*(78-17*f),151+17*p-65*f,v+2],[c*(83-14*f),138-35*f+15*p,4+62*f],[c*(66-27*f),148-42*f+14*p,73+28*f],[c*(39-21*f),191-27*f+10*p,109+9*f],[c*12,236,95]],13.1+a*.17,5.73,[c,0,.69-f],.71+.36*p)}for(let u=0;u<8;u++){let f=u/7,a=r(),p=u%3*3.3,v=[[c*13,222-13*f,-57-14*f],[c*(45+f*13),232-23*f,-68-14*f],[c*(74+8*f),205-35*f,-45-10*f],[c*(83+7*f),186-45*f+p,-7+5*f],[c*(73+5*f),182-47*f,45+8*f+p],[c*(47+8*f),193-48*f,93+7*a],[c*(13+6*f),219+a*9,98+11*f]];l(v,12.6-1.74*f,4.4+2*a,[.6*c,.6,-.43],.91+.39*a),e||l(v.map(([y,d,m],x)=>[y+c*4.8,d+6*ct(1.52*x+f*2.6),m-2]),1.28+1.38*a,1.07+.7*a,[c,.45,-.31],1.2)}for(let u=0;u<5;u++){let f=u/4;l([[c*(22+37*f),97+f*11,34-21*f],[c*(38+26*f),77+24*f,52-14*f],[c*(43+19*f),85+18*f,78-14*f],[c*34,123+4*f,109],[c*19,199,119]],17-5*f,9.6,[c,.3,.68],.7+.15*f)}for(let u=0;u<8;u++){let f=u/7;l([[c*53,204,-61],[c*77,165,-56+24*f],[c*77,136,-42+27*f],[c*73,106,-37+f*21],[c*(65+13*r()),78-22*r(),-32+21*f]],u<3?7.4:1.1,u<3?4.2:.97,[c,.13,-.3],.86)}}let h=e?5:-17;for(let c of Oa){let u=c>0;for(let f=0;f<11;f++){let a=f/10,p=r(),v=f%2,y=u?ci(9,85,a):ci(24,84,a),d=h+c*ci(4,32,a),m=[[h+c*(1+4*p),235+9*p,-19+19*a],[d,248+8*p-13*a,-53+19*a],[ci(d,c*y,.55),217+8*p-20*a,-89+29*a-7*v],[c*(y*.64+(u?1:14)),177+6*p-21*a,-111+49*a*a-3*v],[c*(y*.87+(u?-2:9)),142-26*a+11*p+(u?0:18),-109+68*a*a],[c*(y-4+9*p),u?109+20*p-36*a:137+17*p-54*a,-105+96*a*a+7*p]];u?(m[1][0]-=11*a,m[2][0]+=25*a,m[2][1]+=7*v,m[3][0]+=11+7*ct(Ht*a),m[4][0]+=14,m[3][1]+=8+14*v,m[4][1]+=4+12*v+13*ct(a*Ht),m[5][0]+=7*a-4+22*v*a,m[5][1]+=3+ct(5*a)*9+10*v+5*p,m[5][2]+=35*a*v+8*a,m[4][2]+=18*a*v):(m[3]=[ci(h-9,-81,a),197-39*a,-108+45*a*a],m[4]=[ci(-57,-92,a),157-50*a+16*p,-83+63*a*a],m[5]=[ci(-85,-71,a),134-55*a-13*p,-8+69*a*a]),l(m,(u?15.6:14.1)-2.4*p,6.71+2.7*p,[0,.73,-.72],1.01+.32*p);for(let x=0;x<(e?1:3);x++){let b=r()-.5;l(m.map(([_,w,M],g)=>[_+(g<2?4:18)*b,w+11*r()-5+v*4,M-4-6*r()+8*a]),.73+1.46*r(),.48+.94*r(),[0,1,-.73],.87+.58*r())}}}for(let c of Oa)for(let u=0;u<(e?4:10);u++){let f=r(),a=r(),p=u/10;l([[c*27,224,-51],[c*66,204,-76+f*9],[c*(81+13*p),161,-62+13*f],[c*(76+7*a),109,-39-11*p],[c*(72-4*a),86,-41-16*p],[c*(70+8*a),68-17*f,-39-16*p]],u<2?1.66:.49+.76*a,u<2?1.14:.32+.53*a,[c,.4,-.58],.85+r()*.42)}for(let c=0;c<(e?12:21);c++){let u=2.4*c,f=r(),a=(c<9?33:52)*ct(u),p=(c<9?41:71)*yi(u),v=820-129*f+98*ct(2.35*u),y=[[.24*p,232+.13*a,98],[.39*p,253+a*.55,154],[.76*p,205+a*.89,236],[p+36,117+a,364],[p+11,76+a*.88,489],[p-14,65+a*.75,v*.786],[p+13,92+a,v]];l(y,24-9*f,19-6*f,[yi(u),ct(u),.1],.76+.33*f,2,28),e||l(y.map(([d,m,x],b)=>[d+24*r()-9,m+22*r()-11,x+(b===6?24:0)]),1.42,.96,[yi(u),ct(u),.1],1+f*.28,2,21)}for(let c=0;c<6;c++){let u=c/5;l([[h-8,225,-24],[h-3,225+14*u,-81],[h-8,189,-102-9*u],[-36-12*u,165-12*u,-97],[-61-6*u,135-11*u,-67],[-73,109-19*u,-36]],c<3?5.9:1.48,c<3?3:1.41,[0,.63,-.73],.9+.14*u)}for(let c=0;c<13;c++){let u=c/12,f=r();l([[h,227,-43],[h+5,210,-88],[h+14+11*u,176,-111-f*8],[h+15+16*u,145+10*f,-115],[h+4+u*13,114+f*18,-101+3*f]],c%3===0?4.7:1.55,.94+2*f,[0,1,-.46],1+.35*f)}for(let c=0;c<(e?13:31);c++){let u=r(),f=r(),a=r(),p=r(),v=r(),y=r(),d=13+u*54,m=d-16+8*f+4*u,x=108+a*17+7*ct(6*u)-7*es(u,5);l([[h+3,231,-65],[d*.42-4,223+v*18,-96+13*u],[d*.69+3,188+11*f,-115+17*u*u],[d+2,151+v*19,-117+24*u*u],[d-1+4*p,136+9*f,-112+28*u*u],[m,x,-97+18*u*u-8*v]],c%6===0?3.8:.24+.81*y,c%6===0?2.46:.24+.48*f,[.13,.56,-.92],.78+.46*v,0,23)}for(let c=0;c<14;c++){let u=c/14,f=r();l([[h+4,226,-85],[h+4+12*u,191+9*f,-101-4*f],[h-2+18*u,165+9*f,-105-3*f],[h+2+17*u,152+6*f,-102-5*f],[h-5+19*u,132+9*u+14*f,-93-7*f]],c%4===0?5:.54+1.4*f,1.4+1.2*f,[0,.52,-.85],.76+.39*u)}for(let c=0;c<(e?9:19);c++){let u=r(),f=r(),a=r(),p=r();l([[h+7,233,-62],[h-6,214+11*f,-97+7*u],[-29-17*u,185+21*a,-106+11*u],[-43-13*u,164+22*a,-96+3*u],[-68+11*p,148+23*f,-73+13*a],[-76-8*a,117+34*f,-37-12*f]],.42+.77*p,.62+.41*a,[0,.43,-.89],.93+.27*f)}for(let c=0;c<20;c++){let u=c/20*nh,f=e?35:0,a=r(),p=(y,d,m)=>[yi(y)*m,d+f,85-13*e+m*ct(y)],v=[p(u,222,39),p(u+.19,246,45),p(u+.52,259,38+3*a),p(u+1.07,271+4*a,21),p(u+1.94,273+2*a,9),p(u+2.49,258,6)];l(v,7.4+2*a,4.94,[yi(u),0,ct(u)],.92+.17*a,0,15)}for(let c of Oa)for(let u=0;u<(e?7:15);u++){let f=u/15,a=r(),p=r(),v=[[c*(26-5*a),211,-48],[c*(53+7*a),224-35*f,-69+17*f],[c*(80+8*p),189-31*f,-41-11*a],[c*(87+6*p),171-46*f,3+7*p],[c*(77+6*p),165-38*f,59+15*f],[c*(46+8*f),193-56*f,106+14*f],[c*20,214+8*a,103+7*f]];l(v,u%4===0?3.38:.94+.698*a,u%4===0?1.88:.66,[c,.36,-.38],.911+.33*a)}}var{sin:Qe,cos:mt,max:Cr,min:Va,abs:Em,sqrt:d3,exp:p3,pow:Tm,PI:Ut}=Math,yn=2*Ut,Cm=(...i)=>new V(...i),Vt=(i,e,t)=>i+(e-i)*t,Rs=i=>Va(1,Cr(0,i)),$n=i=>p3(-i*i),Xn=i=>(i=Rs(i),i*i*(3-2*i)),m3=(i,e)=>new je(i).multiplyScalar(e),Wn=(i,e,t)=>new je(i).lerp(new je(e),Rs(t)),Is=(i,e=0,t=0,n=0)=>{let s=new pi;return i.add(s),s.position.set(e,t,n),s};function Qu(i,e){for(let t=1;t<i.length;t++){let n=i[t],s=i[t-1];if(e<=n[0]||t===i.length-1){let r=Rs((e-s[0])/(n[0]-s[0]));return[Vt(s[1],n[1],r),Vt(s[2],n[2],r),Vt(s[3]||0,n[3]||0,r),Vt(s[4]||0,n[4]||0,r)]}}}function Rr(i,e,t=0){let n=[],s=[],r=[],o=[],l=[],h=e.userData.companion,c=!1;function u(y,d,m,x=!1,b=0,_=.25,w=0,M=!0){h&&M&&(y>=12&&(y=Math.round(.69*y)),d>=8&&(d=Math.round(.7*d)));let g=n.length/3,S=x?y:y+1;for(let T=0;T<=d;T++)for(let A=0;A<S;A++){let E=A/y,I=T/d,[R,C,P,F,N=0,O=E,D=I]=m(E,I,A,T),B=F?.isColor?F:new je(F);if(n.push(R,C,P),s.push(B.r,B.g,B.b),o.push(c?6:b+t,N,_,w),l.push(O,D),T<d&&A<y){let q=g+T*S+A,G=g+T*S+(A+1)%S;r.push(q,q+S,G,G,q+S,G+S)}}}function f(y,d,m=24,x=.25,b=0){u(h?Math.max(8,Math.round(m*.6)):m,y.length-1,(_,w,M,g)=>{let[S,T,A,E=0,I=0,R=d]=y[g];return[I+T*Qe(yn*_),S,E-A*mt(yn*_),R]},!0,b,x,0,!1)}function a(y,d,m,x,b,_,w,M=16,g=9,S=.25){u(M,g,(T,A)=>{let E=Ut*(A-.5);return[y+x*mt(E)*Qe(T*yn),d+b*Qe(E),m-_*mt(E)*mt(T*yn),w]},!0,0,S,w===Cs?14:0)}function p(y,d,m,x=16,b=6,_=.52,w=0){h?(x=Math.max(3,Math.round(x*.65)),b=Math.max(3,Math.round(b*.7))):typeof d=="number"&&d<.008&&(x=Math.max(5,Math.round(x*.86)),b=4);let M=new bs(y.map(T=>Cm(...T))),g=M.computeFrenetFrames(x,!1),S=M.getSpacedPoints(x);u(b,x,(T,A,E,I)=>{let R=S[I],C=g.normals[I],P=g.binormals[I],F=typeof d=="function"?d(A):d,N=typeof m=="function"?m(A,T):m,O=mt(yn*T)*F,D=Qe(yn*T)*F;return[R.x+C.x*O+P.x*D,R.y+C.y*O+P.y*D,R.z+C.z*O+P.z*D,N,A]},!0,w,_,0,!1)}function v(){let y=new bt;for(let[m,x,b]of[["position",n,3],["color",s,3],["heroData",o,4],["uv",l,2]])y.setAttribute(m,new rt(x,b));y.setIndex(r),y.computeVertexNormals(),y.computeBoundingSphere(),y.boundingSphere.radius+=.55;let d=ir(new Je(y,e));return i.add(d),d}return{surface:u,shape:f,oval:a,line:p,finish:v,eyelids:y=>{c=y}}}function g3(i,e,t,n,s,r,o){let l=new fa({blending:fo,blendSrc:po,blendDst:Ks,blendSrcAlpha:Ks,blendDstAlpha:Ks,vertexColors:!0,side:gt,specular:6449016,shininess:32});return l.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.uniforms.heroMotion=i,h.uniforms.heroBlink=e,h.uniforms.heroHover=t,h.uniforms.formChange=s,h.uniforms.groundPose=r,h.uniforms.walkDrape=o,h.vertexShader=`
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
    `)},l}var ns=1120299,Am=1578534,It=15849109,qn=10910275,Cs=4577243,rh=15137279,Ku=15381138,is=[-1,1];function v3(i,e,t){let{surface:n,shape:s,line:r,oval:o,finish:l}=Rr(i,e),{light:h,blue:c,deep:u,edge:f,base:a}=t,p=[[.97,.14,.102],[1.075,.15,.11],[1.15,.139,.103],[1.2,.149,.106],[1.28,.17,.117],[1.39,.205,.128,-.004],[1.46,.222,.116],[1.5,.229,.103],[1.54,.207,.087],[1.571,.12,.071],[1.585,.063,.057]],v=(_,w,M=0)=>{let[g,S,T]=Qu(p,w),A=(.0045*mt(12*_+5*w)+.0035*Qe(20*_-4*w)+.0035*Qe(w*68+_*6)*$n((w-1.18)/.09))*(1-.86*Xn((w-1.488)/.079));return[(g+M+A)*Qe(_),w,T-(S+M+A)*mt(_)]};n(56,32,(_,w)=>{let M=yn*_,g=.974+w*.61,S=Wn(c,h,Xn(w*.86));return[...v(M,g),S.multiplyScalar(.89+.1*Qe(17*M+5*w))]},!0,0,.142,4);let y=_=>.046+Xn((_-1.125)/.43)*.68;n(32,42,(_,w)=>{let M=1.129+.45*w;return[...v((2*_-1)*y(M),M,.008),ns,0,_,w]},!1,0,.11,12);for(let _ of is){let w=(M,g)=>{let S=1.116+.455*g;return v(_*(y(S)+M*.256-.033),S,(.013+.007*Qe(Ut*M))*(1-.95*Xn((S-1.519)/.049)))};n(8,32,(M,g)=>[...w(M,g),Wn(u,c,g),0,M,g],!1,0,.16,11);for(let M of[0,.12,.94])r(Array.from({length:13},(g,S)=>w(M,S/12)),M===0?.0038:.0017,M===0?It:f,32,5);for(let M=0;M<6;M++){let g=1.295+M*.032,S=y(g);r([v(_*.08,g,.012),v(_*S*.48,g+.01,.012),v(_*S*.75,g+.035,.012),v(_*S*.57,g+.04,.012)],.0019,M===5?It:qn,10,5)}for(let M=0;M<3;M++){let g=Ut+_*(.28+M*.085);r([v(g,1.55,.009),v(g+_*.32,1.49,.009),v(g+_*.32,1.425,.009),v(Ut+_*.16,1.308+M*.037,.009),v(Ut,1.28+M*.038,.009)],.0026,M===0?f:h,24,5)}for(let M=0;M<6;M++){let g=(T,A)=>v(Ut+_*T,A,.012),S=1.319+.021*M;r([g(.019,S),g(.15,S+.03),g(.21+.04*M,S+.058),g(.28+.078*M,S+.063),g(.33+.087*M,S+.074)],T=>.0041*Qe(Ut*T),M%3?f:It,14,4,.53)}r([v(Ut,1.187,.012),v(Ut+_*.1,1.25,.012),v(Ut+_*.121,1.335,.012),v(Ut,1.394,.012)],.0024,It,18,4,.63)}o(0,1.384,.128,.021,.033,.009,It),o(0,1.384,.134,.015,.027,.012,u),o(0,1.384,.141,.009,.022,.009,Cs);let d=(_,w)=>{let M=yn*_,g=Cr(0,mt(M)),S=1.57-.022*Tm(g,3),T=Vt(S,1.59,w),A=.0139+.004*$n((g-.79)/.18),[E,,I]=v(M,S,A),R=w*(1.27-.27*w);return[Vt(E,.083*Qe(M),R),T,Vt(I,-.078*mt(M),R)]};n(112,10,(_,w)=>[...d(_,w),ns],!0,0,.134),n(112,2,(_,w)=>{let[M,g,S]=d(_,0),T=1-w*.31;return[M*T,g-.005*w,S*T,725024]},!0,0,.082),n(112,2,(_,w)=>{let[M,g,S]=d(_,.042+w*.058);return[M*1.01,g,S*1.01,qn]},!0,0,.62),s([[1.59,.083,.078],[1.617,.079,.075],[1.622,.071,.068]],ns,60);for(let _ of[1.586,1.598,1.614])s([[_,.084,.078],[_+.003,.084,.078]],_===1.614?It:qn,44,.55);for(let _ of is){for(let M=0;M<7;M++){let g=_*(M+1)*.175,S=(T,A,E)=>[Qe(T)*(.085+E),A,-mt(T)*(.079+E)];r([S(g-.08,1.59,0),S(g,1.597,4e-4),S(g+.08,1.599,0),S(g,1.606,0),S(g-.08,1.607,0)],83e-5,qn,12,4,.47)}let w=(M,g)=>v(_*(y(g)+M*.256-.033),g,.016+.007*Qe(Ut*M));for(let M=0;M<6;M++){let g=1.353+.029*M;r([w(.25,g),w(.39,g+.011),w(.77,g+.014),w(.82,g+.024),w(.58,g+.029),w(.49,g+.022),w(.66,g+.022)],S=>.00145*Qe(S*Ut),rh,19,5,.46)}}r([[0,1.59,-.085],[.018,1.578,-.091],[.024,1.559,-.098],[0,1.526,-.109],[-.024,1.559,-.098],[-.018,1.578,-.091],[0,1.59,-.085]],.0029,It,37,8,.75),o(0,1.559,-.098,.014,.021,.01,qn,31,17,.76),o(0,1.559,-.106,.01,.016,.007,Cs,31,17,.86),n(64,21,(_,w)=>{let M=_*yn,g=1.568+.166*w,S=$n((mt(M)-.59+.5*w)/.214)*Qe(Ut*w),T=$n((mt(M)-1)/.055)*$n((w-.465)/.143),A=.053+.011*$n((w-.07)/.21)+.0054*S+.009*Xn((w-.65)/.31),E=.052+.007*$n(w/.122)+.004*S+.005*T,I=.21+.58*Xn((.69*mt(M)+.89)*.89*w)+.11*$n((w-.256)/.062),R=Wn(15385259,8075566,I).multiplyScalar(.91+.067*S+.043*T);return[A*Qe(M),g,.006*w-E*mt(M),R]},!0,7,.072,13);let x=(_,w)=>{let M=_*yn,g=.066+.012*(1-w)**2;return[g*Qe(M),1.601+w*(.036-.012*mt(M)),-.001-(g-.004)*mt(M)]};n(80,6,(_,w)=>[...x(_,w),Wn(1776948,593434,w)],!0,7,.094),n(80,1,(_,w)=>{let[M,g,S]=x(_,.889+.067*w);return[M*1.012,g,S*1.014,11701345]},!0,7,.49),n(80,6,(_,w)=>{let[M,g,S]=x(_,1);return[M*(1-.43*w),g-.022*w*w,S*(1-.43*w),593432]},!0,7,.054);function b(_,w,M){let g=_*yn,T=(.007+(M?.044:.018)*w)*(.79*mt(11*g+.52*Qe(7*w))+.31*Qe(18*g-3*w)),A=M?.267+.21*Tm(Em(Qe(g*1.5)),2)+.099*mt(g):.19+.026*mt(g*6),E=.146+.128*w+.013*Qe(w*Ut)+T+(M?.018:0),I=.104+.213*w+T+(M?.02:0),R=Vt(1.095,A,w);return[Qe(g+.085*Qe(w*3))*E,R,-mt(g+.085*Qe(w*3))*I]}n(78,29,(_,w)=>{let M=Wn(a,ns,w).multiplyScalar(.91+.13*Qe(_*yn*11+w*1.5));return w>.947&&(M=Wn(u,ns,.37)),[...b(_,w,!1),M,w,_*13,w]},!0,1,.22,1);for(let _ of is){let w=function(M,g){return b(.5+_*Vt(.012*g*g,.482-.13*g*g,M),g,!0)};n(55,35,(M,g)=>{let S=w(M,g),T=Wn(c,h,g*.79+.12*Qe(23*M+3*g));return(M>.947||M<.035||g>.945)&&(T=Wn(u,c,.26)),[...S,T,g,M*6,g]},!1,1,.24,1);for(let M of[0,.035,.942,.993])n(1,46,(g,S)=>{let[T,A,E]=w(M+g*.007,S);return[T*1.028,A,E*1.028,M===.035||M===.942?It:f,S]},!1,1,.51);for(let M of[.929,.952,.987])n(60,1,(g,S)=>{let[T,A,E]=w(g,M+S*.013);return[T*1.024,A-.004,E*1.024,M===.952?It:f,M+S*.013]},!1,1,.51);for(let M=0;M<2;M++)n(10,42,(g,S)=>{let T=S*6+_*1.2+M*.76,A=(M?.015:.038)*(.94+.14*Qe(9*S)),E=S*(M?.75:.99),I=Va(g,1-g),R=_*(.113+.24*S+.089*S*mt(T))+A*(g*2-1)*mt(T*.68),C=1.129-E+.04*S*S*(1-g)+.07*S*Qe(T),P=.099+.86*S+.06*S*Qe(T)+A*(g*2-1)*Qe(T*.68),F=M?Wn(rh,Cs,.61):Wn(u,c,S);return[R,C,P,I<.1?M?rh:It:F,S]},!1,3,.49)}s([[1.041,.192,.163],[1.074,.186,.152],[1.13,.169,.138],[1.165,.161,.13]],ns,50);for(let _=0;_<9;_++){let w=1.038+.015*_,M=.196-_*.004,g=.167-_*.004;s([[w,M,g],[w+(_%4===0?.007:.003),M,g]],_%4===0?It:u,48,.52)}for(let _ of is){for(let w of is)r([[0,1.06,w*.16],[.076*_,1.093,w*.14],[.135*_,1.132,w*.09]],.0045,qn,12,6),o(_*.083,1.104,w*.133,.014,.025,.011,It),o(_*.083,1.104,w*.138,.009,.018,.01,Cs);o(0,1.102,_*.152,.054,.059,.02,qn),o(0,1.102,_*.161,.047,.055,.02,It),o(0,1.102,_*.175,.035,.043,.014,u),o(0,1.102,_*.18,.015,.035,.018,Cs)}l()}function x3(i,e,t){let n=Rr(i,e),{surface:s,shape:r,line:o,oval:l,finish:h}=n;Mm(n,t),Sm(n,t),l(0,.218,.087,.055,.055,.055,Am,38,21,.09),t&&l(0,.254,.073,.047,.055,.05,Am,40,24,.09),r([[.205,.051,.051,.088],[.216,.055,.053,.088],[.241,.048,.048,.088],[.248,.051,.05,.088]],qn,28,.72);for(let c of[.208,.221,.238,.248])r([[c,.056,.055,.088],[c+.003,.057,.055,.088]],It,44,.68);o([[-.127,.233,.083],[0,.233,.085],[.096,.233,.087]],c=>.0046*(1.25-c),It,12,8,.9);for(let c of is){o([[0,.221,.126],[c*.051,.246,.109],[c*.056,.265,.081],[c*.064,.281,.093]],u=>.007*(1-u),It,15,7);for(let u=-2;u<=2;u++){let f=u*.43,a=(p,v,y)=>[c*(.056+y)*mt(p),v,.088+(.055+y)*Qe(p)];o([a(f-.187,.215,0),a(f-.093,.226,.002),a(f+.046,.228,.001),a(f+.152,.237,0),a(f+.125,.243,0),a(f,.244,0),a(f-.031,.239,0)],p=>.00158*(.78+.22*Qe(Ut*p)),It,19,6,.617)}l(.056*c,.232,.086,.009,.013,.011,Cs,22,14,.61)}l(-.108,.233,.083,.012,.009,.009,Cs,22,14,.63),l(-.12,.233,.083,.003,.006,.006,It,18,12,.76),l(-.096,.233,.083,.0025,.0076,.0076,It,17,12,.76),h()}function y3(i,e,t,n){let s=Is(i,e*.189,1.471,.007),{shape:r,line:o,oval:l,surface:h,finish:c}=Rr(s,t,e>0?10:20),{blue:u,light:f,deep:a,edge:p}=n,v=(_,w)=>{let M=yn*_,g=Qe(7*M+3*w)*Qe(Ut*w)*.009+.021*w*w*mt(M*6+Qe(5*w)),S=Xn(w*5)**.26,T=(.076+.012*Qe(w*Ut)+.027*w*w+g)*S,A=(.092+.012*Qe(w*Ut)+.065*w*w+g)*S,E=.079-w*(.601-.071*mt(M)+.022*Qe(4*M)*w),I=.092*w*w+.034*Qe(Ut*w)-A*mt(M);return[T*Qe(M)+e*.029*Qe(w*Ut),E,I]};h(64,48,(_,w)=>{let M=Wn(f,u,.12+w*.7).multiplyScalar((.89+.115*mt(7*yn*_+3*w))*(1-.56*Cr(0,-Qe(_*yn)*e)*$n((w-.3)/.3)));return[...v(_,w),w>.927?a:M,w,_,w]},!0,4,.169,2),h(42,8,(_,w)=>{let[M,g,S]=v(_,1);return[M*(1-w*.83),g+.074*w,Vt(S,.035,.8*w),ns,1]},!0,4,.13);for(let _ of[.886,.926,.952,.978])h(42,1,(w,M)=>{let g=_+M*.014,[S,T,A]=v(w,g);return[S*1.025,T,(A-.095)*1.03+.095,_===.952?It:p,g]},!0,4,.45);for(let[_,w,M]of[[1,.00214,It],[.938,.00142,p],[.901,73e-5,qn]])h(96,7,(g,S)=>{let T=yn*g,A=yn*S,E=_+w/.078*mt(A),I=.25*e+.184*E*Qe(T),R=.19+.135*E*mt(T),[C,P,F]=v(I,R),N=.00112+w*Qe(A);return[C+N*e,P,F,M,R]},!0,4,.62);let y=[[-.593,.034,.04,.024],[-.546,.047,.055,.032],[-.449,.052,.057,.048],[-.365,.048,.046,.049],[-.271,.032,.034,.044]];r(y,a);for(let _ of[-.589,-.569,-.556,-.465]){let[w,M,g]=Qu(y,_);r([[_,w+.003,M+.003,g],[_+.007,w+.005,M+.005,g]],_===-.569?p:It,20,.52)}let d=15381399,m=14194042,x=13075056,b=[[-.681,.007,.025,.006,-.003*e,13142128],[-.67,.012,.034,.006,0,14195842],[-.655,.017,.038,.009],[-.638,.02,.04,.013],[-.615,.022,.038,.017],[-.592,.021,.033,.021],[-.569,.024,.033,.026,0,11235424]];h(41,24,(_,w)=>{let M=Vt(-.681,-.569,w),[g,S,T,A]=Qu(b,M),E=yn*_,I=T-S*mt(E),R=mt((I+.016-.009*w)*389)*$n((w-.31)/.36)*Cr(0,e*Qe(E)),C=$n((w-.23)/.076)*(.85+.19*mt((I+.013)*396)),P=Wn(m,Ku,Xn((w+.05)*2.91)-C*.45).multiplyScalar(.96+.043*R+.031*Qe(E));return[A+g*Qe(E)+(78e-5*R+.0019*C)*e,M,I,P]},!0,0,.072);for(let _=0;_<4;_++){let w=[.073,.079,.072,.054][_],M=.016*_-.016,g=e>0&&_>1,S=g?[-.031,-.645,M-.009]:[-.012*e,-.673-w,M-.011+.001*_],T=g?[[-.002,-.671,M],[-.015,-.689,M-.002],[-.034,-.684,M-.005],[-.04,-.666,M-.008]]:[[.001*e,-.67,M-.002],[-.001*e,-.674-w*.43,M-.005],[-.007*e,-.674-w*.79,M-.009]],A=R=>.64*$n((R-.18)/.063)+.54*$n((R-.547)/.067)+.48*$n((R-.797)/.073),E=g?[-.028,-.639,M-.0095]:[S[0]-4e-4*e,S[1]-.0066,S[2]-17e-5],I=R=>d3(Cr(6e-5,1-Rs((R-.926)/.074)**2));o([[0,-.647,M],...T,S,E],R=>(_===3?.00827:.00907)*(1-.303*R+.11*A(R))*I(R),(R,C)=>m3(Wn(Ku,m,A(R)*.65+.24*R),.94+.084*R+.036*mt(C*6.28)),39,12,.094),g||h(10,9,(R,C)=>{let P=(R-.5)*2,F=(C-.5)*2,N=Wn(15052702,C<.22?16571081:x,Rs(.86*(1-Xn(C*5))+.59*Xn((C-.84)*6)+.28*P*P));return[S[0]+e*(.00719+.0014*F-.00165*P*P),S[1]+.0038+F*.0058*(1-.27*P*P),S[2]+.00487*P,N]},!1,0,.31)}return o([[-.012*e,-.614,0],[-.021*e,-.64,-.023],[-.026*e,-.662,-.033],[-.03*e,-.681,-.035]],_=>.015-.007*_+7e-4*mt(14*_),_=>Wn(Ku,m,_*.55),15,10,.093),l(-.03*e,-.681,-.035,.008,.008,.008,d),c(),s}function _3(i,e,t){let n=Is(i,.074*e,.989,0),s=Rr(n,t);s.shape([[-.509,.057,.056],[-.458,.072,.081],[-.362,.071,.085],[-.14,.085,.104],[0,.084,.098]],ns),s.finish();let r=Is(n,0,-.445,0),o=Is(r,0,.445,0),l=Rr(o,t);l.shape([[-.883,.04,.054],[-.757,.045,.056],[-.625,.058,.067],[-.553,.062,.079],[-.465,.07,.076],[-.41,.064,.061]],ns),l.shape([[-.902,.053,.067],[-.839,.047,.056],[-.696,.064,.079],[-.567,.067,.083]],1778231,21,.19);for(let f of[-.578,-.603,-.814]){let a=f<-.72?.053:.068;l.shape([[f,a,a+.017],[f+.009,a+.003,a+.019]],qn)}l.finish();let h=Is(o,0,-.886,0),c=e<0?"L":"R";n.name="thigh."+c,r.name="knee."+c,h.name="ankle."+c;let u=Rr(h,t);return u.shape([[-.071,.043,.121,-.051],[-.06,.053,.127,-.058],[-.039,.054,.128,-.058],[-.022,.052,.119,-.056],[-.01,.048,.094,-.029],[.016,.048,.067,-.005],[.07,.049,.058]],1579561),u.shape([[-.077,.05,.121,-.054],[-.071,.054,.124,-.054],[-.06,.054,.131,-.056]],1053993),u.shape([[-.06,.055,.131,-.055],[-.055,.055,.132,-.056]],qn),u.line([[-.048,.036,.003],[0,.011,-.071],[.048,.036,.003]],.0042,It),u.finish(),{thigh:n,knee:r,foot:h,sign:e}}function b3(i,e){let t=Is(i),n=!!e.userData.companion,s=n?5503403:Cs,r=n?14548974:rh,{surface:o,line:l,oval:h,finish:c}=Rr(t,e),u=a=>.117*(1-.19*a)*Va(1,4.5*a+.005);for(let a of is){for(let p of is){let v=(y,d)=>{let m=u(d);return[a*m*y,p*m*(.247-.238*y),-1.827+2.63*d]};for(let[y,d,m,x]of[[0,.102,n?13303775:13303807,s],[.102,.213,n?741941:734290,n?3571809:3498880],[.213,.27,It,qn],[.27,.811,n?7925175:8903148,n?14221292:16317183],[.811,.92,n?3452790:4495538,n?8645307:8637673],[.92,1,n?11927515:13236991,r]])o(1,21,(b,_)=>[...v(Vt(y,d,b),_),b?x:m],!1,0,.82,y===0?3:0);for(let y=0;y<4;y++){let d=.93-y*.063;l([v(.19,d-.102),v(.59,d),v(.27,d-.019),v(.22,d+.009)],.003,It,10,5)}for(let y=0;y<3;y++){let d=.248-y*.048,m=.554-y*.072,x=[[0,.02*p,.838],[a*.104,.029*p,.774],[a*d,.034*p,.724],[a*(d+.044),p*.048,m]];l(x,b=>.029*(1-b*b),y===1?4234410:It,15,7,.75)}}h(a*.127,.017,.768,.035,.03,.072,qn),h(a*.127,.044,.768,.021,.015,.045,s)}l([[0,0,.68],[0,0,1.249]],.038,ns,4,12,.46);for(let a=0;a<11;a++){let p=.763+a*.046;l([[0,0,p],[0,0,p+.012]],a%5===0?.048:.041,a%5===0?It:qn,2,12,.8)}h(0,0,.743,.089,.066,.135,qn),h(0,.046,.747,.054,.036,.099,It),h(0,.067,.737,.041,.028,.07,s),h(0,0,1.254,.071,.049,.077,It),h(0,.041,1.252,.036,.022,.045,s);for(let a=0;a<8;a++){let p=.023*Qe(2.4*a),v=1.79+.14*mt(4*a);l([[0,0,1.3],[p,-.04,1.424],[p*2,-.076,1.53],[p*4,-.114,v]],y=>.007*(1-.86*y),a%3?s:r,12,5,.32,5)}let f=c().geometry.getAttribute("heroData");for(let a=0;a<f.count;a++)f.getW(a)!==3&&f.setW(a,15);return t}function ef(i=!1){let e=new pi;e.name=i?"\u540C\u6E38":"\u5FA1\u5251";let t=Is(e,0,1,0),n=Is(t,0,-1,0),s=Is(n,0,1.642,0),r={value:new Ze},o={value:0},l={value:0},h={value:new tt(0,+i)},c={value:new Ze},u={value:Array.from({length:4},()=>new V)},f=g3(r,o,l,gm(e),h,c,u);f.userData.companion=i;let a=i?{light:16777215,blue:12371669,deep:3755632,edge:16055039,base:4739951}:{light:8904186,blue:2327985,deep:1198706,edge:14087935,base:1390935};v3(n,f,a),x3(s,f,i);let p=is.map(_=>y3(n,_,f,a)),v=is.map(_=>_3(n,_,f)),y=b3(e,f),d=mm(e,t,s,p,v,c,u);function m(_,w,M=0,g=0,S=0,T=M,A){let E=Rs(M),I=Rs(T),R=l.value=Rs(E-I),C=Rs(g),P=Cr(-1,Va(1,S)),F=_+(i?7:0),N=A?.weight||0;h.value.x=E+(1-E)*Xn(N*1.24),l.value*=1-N,t.position.x=t.rotation.y=0;let O=Qe(Ut*E),D=Qe(Ut*R),B=Xn((R-.054)/.946),q=Xn((R-.168)/.832);r.value.set(F*(4+1.2*i),I,Vt(C,.071*(A?.walk||0)+.206*(A?.run||0),N),P),o.value=w===0?0:Xn((Qe(F*1.47+.32*mt(F*.83))-.992)*125);let G=Qe(1.87*F),j=Vt(-.105*C,-1.49,I)+R*(.036+.011*G);t.rotation.x=j,t.position.z=-(1-E)*.105*C,t.position.y=Vt(1,1.03,I)+R*.011*G+.171*O+.073*D,t.rotation.z=.048*O-.059*D,s.rotation.x=-j*.903-.041+.021*Qe(1.81*F)-.16*I*Cr(-.42,Va(.53,e.rotation.x)),s.rotation.y=.16*P+.085*Qe(.7*F)*(1-C),s.rotation.x+=R*.045,s.rotation.y-=R*(.434+.068*Qe(F*.71)),s.rotation.z=-R*.039,s.position.y=1.642+.012*I,s.position.z=-.074*I;for(let K=0;K<2;K++){let te=p[K],{thigh:oe,knee:se,foot:ge,sign:ne}=v[K],Q=ne>0;oe.rotation.y=ge.rotation.z=0,te.rotation.z=ne*(Vt(.273,.148,I)+.045*Qe(2*F+ne)+.08*Em(P))+.048*P,te.rotation.x=Vt(-.15-.14*C+ne*.22,-.102,I)+.039*mt(1.3*F+ne),te.rotation.y=ne>0?.28*(1-I):0,te.rotation.x=Vt(te.rotation.x,(Q?.273:-.779)+.033*G,B)-O*(Q?.156:.042),te.rotation.y=Vt(te.rotation.y,Q?.443:-.43,B),te.rotation.z=Vt(te.rotation.z,(Q?.281:-.309)+.042*mt(F*1.58),B)+ne*(.236*D+.138*O),oe.rotation.x=Vt(ne*.193,ne*.038,I)+q*(Q?.418:.127)+R*.025*G+O*(Q?.237:.072),oe.rotation.z=R*ne*.048,se.rotation.x=q*(Q?-.899:-.155)-O*(Q?.463:.172)-.11*D,oe.position.y=.977-.019*ne*C*(1-I),oe.position.x=ne*Vt(.043,.068,I),oe.position.z=0,ge.rotation.x=-oe.rotation.x-j*(1-I)-1.109*I,ge.rotation.x=Vt(ge.rotation.x,(Q?-.576:-.442)-.042*G,R),ge.rotation.y=-ne*(.132+.12*R)}d(A,F,w);let k=Xn((h.value.x-.11)/.67);y.scale.set(1-.76*k,1-.57*k,1-.35*k),y.rotation.z=-.17*O,y.position.y=-.077*O,y.visible=h.value.x<.8}m(0,0);function x(_){return s.localToWorld(_.set(0,.044,-.029))}function b(){let _=s.getWorldQuaternion(new mn),w=Cm(0,0,-1).applyQuaternion(_);return Math.atan2(w.x,-w.z)}return{root:e,update:m,portraitCenter:x,faceAngle:b}}var{sin:Wt,cos:jn,abs:v4,PI:ss,max:Rm,min:x4}=Math,oh=ss*2,w3=(...i)=>new V(...i),Yn=2106161,tf=4805223,Ir=16776689,ah=12963802;function M3(){let i=[],e=[],t=[],n=[];function s(h,c,u,f=!1){let a=i.length/3,p=f?h:h+1;for(let v=0;v<=c;v++)for(let y=0;y<p;y++){let[d,m,x,b,_=0]=u(y/h,v/c,y,v),w=new je(b);if(i.push(d,m,x),e.push(w.r,w.g,w.b),n.push(_),v<c&&y<h){let M=a+v*p+y,g=a+v*p+(y+1)%p;t.push(M,g,M+p,g,g+p,M+p)}}}function r(h,c=0,u=9){s(u,h.length-1,(f,a,p,v)=>{let[y,d,m,x,b,_=0]=h[v];return[c+_+m*Wt(oh*f),d+x*jn(oh*f),y,b]},!0)}function o(h,c,u,f,a,p,v,y=8){s(y,5,(d,m)=>{let x=ss*(m-.5);return[h+f*Wt(d*oh)*jn(x),c+a*jn(d*oh)*jn(x),u+p*Wt(x),v]},!0)}r([[-.344,.01,.015,.021,Yn],[-.246,.008,.075,.086,ah],[-.12,0,.108,.124,Ir],[.01,0,.127,.124,Ir],[.191,.009,.088,.075,Ir],[.322,.016,.042,.034,ah],[.43,.014,.014,.013,Yn]],0,12),r([[-.913,.096,.004,.004,Yn],[-.835,.102,.043,.049,Yn],[-.742,.088,.028,.031,Yn],[-.621,.089,.029,.03,Yn],[-.491,.059,.031,.034,Yn],[-.344,.014,.036,.044,Yn],[-.243,.012,.047,.049,Ir]]),r([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),o(0,.115,-.836,.044,.043,.073,Ir),o(0,.148,-.845,.032,.015,.044,12657686);for(let h of[-1,1]){o(h*.041,.117,-.859,.009,.012,.013,Yn,6),r([[.156,-.02,.024,.025,tf],[.323,-.038,.014,.013,Yn],[.551,-.047,.009,.009,Yn],[.597,-.044,.014,.014,tf],[.648,-.051,.009,.009,Yn],[.941,-.063,.007,.008,Yn],[1.031,-.068,.001,.001,tf,.022*h]],h*.034,5),s(7,12,(c,u)=>{let f=Wt(u*ss),a=.065+.979*u,p=-.18-.072*Wt(u*ss)+.149*u*u+c*(.312+.178*f-.148*u),v=.058+.041*f+.062*Wt(ss*c)-.036*c-.089*u*u;return[h*a,v,p,c>.91?ah:Ir,.93]});for(let c=0;c<19;c++){let u=c/18,f=Rm(0,(u-.56)/.44),a=.111+.88*u,p=.006+.33*f,v=.046+.022*u+.015*f,y=.272+.14*Wt(ss*u)-.151*f*f,d=-.025+.038*jn(ss*u);s(3,6,(m,x)=>{let b=a+p*x+(m-.5)*v*1.58*(1-x**4),_=d+x*y-(m-.5)*p*.23,w=.059+.075*Wt(ss*u)-.084*u*u-.049*x+.028*Wt(ss*x)-.015*m+.009*Wt(4*c)*x;return[b*h,w,_,x<.25?ah:c%3?Yn:3158852,1+.34*x]})}for(let c=0;c<4;c++)s(2,4,(u,f)=>[(.016+c*.024+.051*f+(u-.5)*.054*(1-f**4))*h,.075-.042*f+.024*Wt(ss*f),.15+f*(.335-.033*c),f<.34?Ir:Yn])}let l=new bt;return l.setAttribute("position",new rt(i,3)),l.setAttribute("color",new rt(e,3)),l.setAttribute("plume",new rt(n,1)),l.setIndex(t),l.computeVertexNormals(),l}function S3(i){let e=new da({vertexColors:!0,side:gt});return e.onBeforeCompile=t=>{t.uniforms.stamp=i,t.vertexShader=`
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
    `)},e}var nf=[[112,172,2487,86,59,1.46,13,8],[42,135,2285,129,131,2.01,-12,5],[241,83,2023,70,162,2.66,11,6],[-202,68,1308,150,115,1.18,14,7],[-540,129,1050,153,138,2.66,-13,5],[-18,20,310,246,178,1.17,15,9],[39,82,135,280,310,2.36,-13,7],[-2090,56,-1530,235,180,3.48,14,7],[2370,41,1840,248,354,4.72,-12,6],[-75,74,-745,89,120,1.76,12,5],[1487,1587,-2642,121,64,1.38,14,8],[1408,1581,-2510,162,88,2.21,-13,5]];function Im(i,e){let t=nf.reduce((u,f)=>u+f[7],0),n=M3(),s={value:0},r=new oi(new Float32Array(t*3),3);r.setUsage(vo),n.setAttribute("stroke",r);let o=new qi(n,S3(s),t);o.name="\u4E91\u4E2D\u9E64",o.instanceMatrix.setUsage(vo),o.frustumCulled=!1,o.count=0,i.add(o);let l=new rn,h=w3();function c(u,f,a){let p=0;s.value=u;for(let v=0;v<nf.length;v++){let[y,d,m,x,b,_,w,M]=nf[v],g=_+u*w/((x+b)*.5),S=y+x*jn(g),T=m+b*Wt(g);if(h.set(S,d,T).distanceToSquared(a.position)>530**2)continue;let A=Math.atan2(w*x*Wt(g),-w*b*jn(g));for(let E=0;E<M;E++){let I=E+v*8,R=Math.ceil(E/2),C=(E%2?1:-1)*R*(4.65+.67*jn(I*13))+.76*Wt(u*.93+I),P=R*(4.74+.95*Wt(1.25*I))+.38*Wt(u*.64+I),F=S+jn(A)*C+Wt(A)*P,N=T-Wt(A)*C+jn(A)*P,O=u*(8.88+.62*jn(I*3.1))+I*2.16,D=.06+.94*gn.smoothstep(Wt(u*.84+I*.94),-.65,.09),B=Rm(d,e.ground(F,N)+29)+2.4*Wt(u*.5+I*.93)+.058*D*jn(O);l.position.set(F,B,N),l.rotation.set(.034*jn(u*.5+I*.93),A+.035*Wt(u*.94+I*.91),-.008*w+.054*Wt(u*.71+I),"YXZ"),l.scale.setScalar(1.028+.089*jn(I*5.7)),l.updateMatrix(),o.setMatrixAt(p,l.matrix),r.setXYZ(p,O,D,I),p++}}o.count=p,p&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}return{update:c}}var bi=`
${Di}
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
  if(weatherFront.y>0.){
    vec3 mist=vec3(.443,.556,.667)*skyFill;
    mist+=vec3(.135,.049,.024)*climate.z*haze;
    color=mix(color,mist,weatherFront.y*.81);
    float rain=weatherFront.z,snow=weatherFront.w;
    float veil=(.000071*weatherFront.y+.000266*rain+.000219*snow)*max(0.,range-36.);
    amount=1.-(1.-amount)*exp(-veil);
  }
  return vec4(color,max(amount,smoothstep(6900.,13200.,range)));
}
vec3 atmosphere(vec3 base,vec3 point){
  vec3 ray=point-cameraPosition;
  vec4 fog=airPath(normalize(ray),length(ray),point.y);
  return mix(base,fog.rgb,fog.a);
}
`,Jn=`
${Di}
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
`;var Io=20;function Pm(i){let e=Array.from({length:Io},()=>new Ze),t=Array.from({length:4},()=>new Ze),n=new Float64Array(Io).fill(-100),s=[0,0];i.solePoints={value:t},i.footprints={value:e},i.tracks={value:0};let r=0,o=-1;function l(h,c,u,f){let a=h?.weight>.94&&t[c*2].w<=.94;for(let p=0;p<2;p++){let v=t[c*2+p];if(!h?.weight){v.w=0;continue}let y=h.feet[p],d=Math.sin(y.yaw),m=Math.cos(y.yaw);v.set(y.x+.045*d,y.y,y.z-.045*m,h.weight),!(y.stone||y.free||y.y>4&&y.y<698&&!(f>.13)||h.phase!=="walk")&&(!a&&(h.steps===s[c]||h.stepSide!==y.sign)||(e[r].set(y.x,y.z,m,d),n[r]=u,r=(r+1)%Io))}s[c]=h?.steps||0}return(h,c)=>{if(o!==c?.transit){o=c?.transit,n.fill(-100),r=0;for(let f of t)f.w=0}l(c?.gait,0,h,c?.weather?.frost),l(c?.escort?.active?c.escort.gait:null,1,h,c?.weather?.frost);let u=0;for(let f=0;f<Io;f++){let a=1-X(8,14,h-n[f]);if(!a){e[f].z=e[f].w=0;continue}u=f+1;let p=e[f],v=a/Math.max(1e-5,Math.hypot(p.z,p.w));p.z*=v,p.w*=v}i.tracks.value=u}}var Lm=`
uniform vec4 footprints[${Io}];
uniform int tracks;
float impression(vec2 p){
  float strength=0.;
  for(int i=0;i<${Io};i++){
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
`;var T3="varying vec3 wp; void main(){if(cameraPosition.y<0. && wp.y<0.)discard;gl_FragColor=vec4(1.);}",A3="void main(){gl_FragColor=vec4(1.);}";function Pr(i,e,t,n=T3){let{material:s}=e,{uniforms:r,defines:o,vertexShader:l,side:h}=s,c=new Je(e.geometry,new Ke({uniforms:r,defines:o,vertexShader:l,side:h,colorWrite:!1,fragmentShader:n??A3}));c.name=e.name+" \xB7 \u6DF1\u5EA6",c.renderOrder=t,c.frustumCulled=e.frustumCulled,e.add(c),e.renderOrder=2,s.blending=fo,s.blendSrc=nc,s.blendDst=tc,s.blendSrcAlpha=Ks,s.blendDstAlpha=po,Dm(i).add(u=>{u.layers.test(e.layers)&&(s.depthFunc=u.isOrthographicCamera?Ys:to,s.depthWrite=!!u.isOrthographicCamera,c.geometry=e.geometry)})}var sf=new WeakMap;function Dm(i){if(sf.has(i))return sf.get(i);let e=new Set,t=new Xi,n=new at,s=i.onBeforeRender;return i.onBeforeRender=function(r,o,l,h){s.call(this,r,o,l,h),t.setFromProjectionMatrix(n.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse));for(let c of e)c(l,t)},sf.set(i,e),e}function E3(i,e){let t=new kt,n=new Sn(new Float32Array(e.array.length),e.stride,e.meshPerAttribute);n.setUsage(e.usage),t.setIndex(i.index);for(let[s,r]of Object.entries(i.attributes))t.setAttribute(s,r.data===e?new Xt(n,r.itemSize,r.offset,r.normalized):r);return{geometry:t,data:n}}function rs(i,e,t){let n=Dm(i),s=e.geometry,r=[],o=[],l=0;function h(c,u){if(!c.layers.test(e.layers))return;let f=c.isOrthographicCamera?2:c.userData.reflection?1:0,a=o[f]??={rows:[],revision:-1},p=a.rows,v=0,y=a.revision!==l;for(let b of r)u.intersectsBox(b.box)&&(b!==p[v]&&(p[v]=b,y=!0),v++);if(v!==p.length&&(p.length=v,y=!0),a.revision=l,e.visible=v>0,!v||(a.geometry||Object.assign(a,f?E3(s,t):{geometry:s,data:t}),e.geometry=a.geometry,!y))return;let{geometry:d,data:m}=a,x=0;for(let b of p)m.array.set(b.points,x),x+=b.points.length;d.instanceCount=x/m.stride*m.meshPerAttribute,m.clearUpdateRanges(),m.addUpdateRange(0,x),m.needsUpdate=!0}return n.add(h),{reset(){return l++,r.length=0,r},dispose(){n.delete(h),e.geometry=s;for(let c=1;c<o.length;c++)o[c]?.geometry?.dispose();o.length=r.length=0}}}var lh=-23.02,Fm=4.264,af=[...[-1,1].flatMap(i=>[-1,1].map(e=>[jt+i*Fm,nn+5.226,e*Fm,1.28])),...[-1,1].map(i=>[lh,En(lh)+4.57,i*4.089,1.226])],of=af.map(([i,e,t,n])=>{let[s,r]=Ts(i,t);return[s,e-.915*n,r]}),C3=of.map(i=>"vec3("+i.map(e=>e.toFixed(4)).join(",")+")").join(","),rf=`vec2(${gi.toFixed(2)},${vi.toFixed(2)})`,Po=`
const vec3 coals[6]=vec3[6](${C3});
float lampPower(float t){
  return (1.-smoothstep(-.193,.162,climate.x))*(.946+.031*cos(t*3.1)+.022*sin(t*7.17));
}
vec3 warmStone(vec3 pos,vec3 n,float t){
  float lit=lampPower(t);
  if(lit<.001||distance(pos.xz,${rf})>51.)return vec3(0.);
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
  if(lit<.001||distance(pos.xz,${rf})>55.)return vec3(0.);
  vec3 dir=reflect(-view,n);
  float value=.0;
  for(int i=0;i<6;i++){
    vec3 gap=coals[i]-pos;
    float d=dot(gap,gap);
    float k=max(.0,dot(normalize(gap),dir));
    value+=(.014+1.23*pow(k,232.)+4.15*pow(k,1576.))*178./(87.+d);
  }
  value*=1.-smoothstep(36.,54.,distance(pos.xz,${rf}));
  return vec3(1.,.331,.046)*lit*value;
}
`;function zm(i,e){let t=new kt,n=new Mt(2,2);t.setAttribute("position",n.attributes.position),t.setIndex(n.index),t.setAttribute("wick",new oi(new Float32Array(of.flat()),3)),t.instanceCount=of.length;let s=new Ke({uniforms:{tm:e.tm,climate:e.climate},transparent:!0,depthWrite:!1,blending:Zi,vertexShader:`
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
    }`}),r=new Je(t,s);return r.frustumCulled=!1,r.renderOrder=9,r.name="\u6843\u6EAA\u706F\u706B",i.add(r),r}var R3=`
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
}`,Um=`
  if(cameraPosition.y<0.&&wp.y<-.01)discard;
  // A low, sideways orbit often runs exactly through a baluster.
  // Open the foreground rail on that side only. Preserve the sill,
  // opposite row and the full geometry in the shadow and reflection passes.
  if(solePoints[0].w>.28&&abs(p.z)>2.05&&cameraPosition.y>.0){
    vec3 arm=cameraPosition-rider-vec3(0.,1.,0.);
    vec3 rel=wp-rider-vec3(0.,1.,0.);
    float zEye=dot(cameraPosition.xz-vec2(${gi},${vi}.),vec2(${-Math.sin(vn)},${Math.cos(vn)}));
    float deckY=p.x<21.?8.35+3.96*cos(.09817477*min(32.,abs(p.x))):${nn};
    if(p.y>deckY+.184&&zEye*sign(p.z)>2.12&&dot(rel,arm)>0.&&
        length(rel-arm*clamp(dot(rel,arm)/max(.001,dot(arm,arm)),.0,1.))<2.91)discard;
  }
`,I3=`
uniform vec3 rider;
uniform vec4 solePoints[4];
varying vec3 wp,p;
void main(){
  ${Um}
  gl_FragColor=vec4(1.);
}
`,P3=`
${bi}
${Jn}
${kn}
${eh}
${Po}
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
  ${Um}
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
  if(weatherSurface.y>0.&&kind<2.5){
    float powder=smoothstep(.36,.93,n.y)*smoothstep(.6,3.62,wp.y);
    c=mix(c,vec3(.745,.846,.937),weatherSurface.y*powder*.81);
  }
  float bounce=.41+.59*smoothstep(-.9,.38,n.y);
  vec3 ambient=vec3(.321,.435,.606)*bounce+vec3(.106,.122,.13);
  vec3 diffuse=max(0.,dot(sun,n))*vec3(1.265,1.12,.937)*key;
  float shine=pow(max(dot(n,normalize(view+sun)),0.),31.)*key;
  vec3 finalColor=c*(ambient*skyFill+diffuse*keyLight)+keyLight*shine*mix(vec3(.17),vec3(.046),stone);
  if(weatherSurface.x>0.){
    float wet=weatherSurface.x*max(0.,n.y);
    float rim=1.-clamp(dot(n,view),.0,1.);
    finalColor*=1.-.217*wet;
    finalColor+=skyFill*wet*(.014+.139*rim*rim*rim);
  }
  finalColor+=c*warmStone(wp,n,tm);
  finalColor*=bootShade(wp);
  if(kind>2.5&&kind<3.5)finalColor+=c*(1.18+2.173*lampPower(tm));
  gl_FragColor=vec4(atmosphere(finalColor,wp),1.);
}`,Om=Math.PI*2,Ga=(i,e,t)=>new V(i,e,t),Qn=(i,e=0,t=1)=>[...new je(i).multiplyScalar(t).toArray(),e],Ha=(i,e)=>i.map((t,n)=>n<3?t*e:t),ch=Qn(10065805,1),Kn=Qn(7766406),Ps=Qn(14143150),hi=Qn(12500142),os=Qn(11487024,2),lf=Qn(13126445,2),Lr=Qn(5516840,2),as=Qn(2178117,2),L3=Qn(4482413,2),Nm=Qn(7117211,2),Dt=Qn(15250518,2),D3=Qn(15952934,3),Wa=Qn(2397323,2),F3=Qn(1195328,2);function km(){let i=[],e=[];function t(c,u,f,a){i.push(...c,...u,...f),e.push(...a,...a,...a)}function n(c,u,f,a,p){t(c,u,f,p),t(f,a,c,p)}function s(c,u,f,a,p,v,y){let d=c-a/2,m=c+a/2,x=f-v/2,b=f+v/2,_=u-p/2,w=u+p/2,M=[d,_,x],g=[m,_,x],S=[m,_,b],T=[d,_,b],A=[d,w,x],E=[m,w,x],I=[m,w,b],R=[d,w,b];n(M,g,S,T,y),n(A,E,I,R,y),n(M,A,E,g,y),n(g,E,I,S,y),n(S,I,R,T,y),n(T,R,A,M,y)}function r(c,u,f,a,p=f,v=8){let y=Ga(...u).sub(Ga(...c)).normalize(),d=y.clone().cross(Math.abs(y.z)<.913?Ga(0,0,1):Ga(1,0,0)).normalize(),m=d.clone().cross(y);function x(w,M,g){let S=(w+.5)/v*Om;return Ga(...M).addScaledVector(d,g*Math.cos(S)).addScaledVector(m,g*Math.sin(S)).toArray()}let b=x(0,c,f),_=x(0,u,p);for(let w=1;w<=v;w++){let M=x(w,c,f),g=x(w,u,p);n(b,_,g,M,a),w>1&&w<v&&(t(x(0,c,f),b,M,a),t(x(0,u,p),_,g,a)),b=M,_=g}}let o=(c,u,f,a,p,v,y=p,d)=>r([c,u,f],[c,u+a,f],p,v,y,d);function l(){let c=new bt;return c.setAttribute("position",new rt(i,3)),c.setAttribute("paint",new rt(e,4)),c.computeVertexNormals(),c.computeBoundingSphere(),c}function h(c,u,f,a){for(let p of[c,u,f,f,a,c])i.push(...p.p),e.push(...p.col)}return{tri:t,square:n,block:s,rod:r,post:o,finish:l,banner:h}}function z3(i,e){let{square:t,block:n,post:s,rod:r}=i,o=vt(20170318),l=(u,f,a)=>[Math.sin(u)*(tr+f),wo+Math.cos(u)*(bo+f),a],h=43,c=Math.PI/h;for(let u=0;u<h;u++){let f=-Math.PI/2+c*u,a=f+c,p=f+.00118,v=a-.00118,y=u===Math.floor(h/2),d=Ha(hi,.77+.35*o()),m=y?1.54:.921;for(let x of[1,-1]){let b=x*2.72,_=x*(y?3.12:2.905+.047*o()),w=M=>{let[g]=l(M,0,b);return[g,En(g)-.15,b]};t(l(f,0,b),l(a,0,b),w(a),w(f),ch),t(l(p,-.035,_),l(v,-.035,_),l(v,m,_),l(p,m,_),y?Ps:d),t(l(p,m,b),l(v,m,b),l(v,m,_),l(p,m,_),hi),t(l(p,0,b),l(v,0,b),l(v,-.035,_),l(p,-.035,_),d);for(let M of[p,v])t(l(M,0,b),l(M,m,b),l(M,m,_),l(M,-.035,_),Kn);e.rod(l(f,1.037,x*2.783),l(a,1.037,x*2.783),.109,Ps,.109,6)}t(l(f,.018,-2.725),l(a,.018,-2.725),l(a,.018,2.725),l(f,.018,2.725),Kn);for(let x=-2;x<=2;x++){let b=x*1.09-.534,_=b+1.068;e.square(l(p,0,b),l(v,0,b),l(v,0,_),l(p,0,_),Ha(d,.64+.15*o()))}}for(let u of[-1,1]){for(let f=tr;f<32-.001;){let a=Math.min(32,f+1.25);for(let p of[-2.72,2.72])t([f*u,-2.6,p],[a*u,-2.6,p],[a*u,En(a)-.14,p],[f*u,En(f)-.14,p],ch);f=a}n(u*23.9,-1.21,0,16.2,1.56,5.42,Kn);for(let f of[-1,1]){let a=u*18.42,p=f*2.78;n(a,1.04,p,2.56,4.98,1.67,ch),n(a,3.68,p,2.8,.34,1.962,hi),n(a,3.97,p,2.42,.25,1.63,Kn),n(a,4.176,p,2.11,.19,1.36,Ps);for(let v=0;v<5;v++)e.block(a,.05+.51*v,p,2.596,.464,1.704,Ha(Kn,.84+o()*.41))}}for(let u of[-1,1]){for(let[f,a,p,v]of[[.69,3.09,.19,Kn],[.602,3.24,.08,Ps],[.501,3.31,.06,F3],[.301,3.36,.11,Dt],[.21,3.465,.15,Wa]])r([0,10.81,a*u],[0,10.81,(a+p)*u],f,v,f*.94,12);for(let f of[-1,1])for(let a=0;a<3;a++){let p=10.362+a*.281;r([f*.43,p,3.041*u],[f*(1.82+.45*a),p+.615,3.041*u],.151,Ps,.049,6)}}for(let u=-64;u<42;u++){let f=u*.5,a=f+.5,p=En(f+.25);n(f+.25,p-.245,0,.503,.441,5.86,Ha(hi,.84+o()*.18));for(let v of[-1,1]){let y=2.93*v,d=(m,x,b)=>[m,En(m)+x,y+b*v];t(d(f,-.45,.115),d(a,-.45,.115),d(a,-.15,.115),d(f,-.15,.115),Kn),t(d(f,-.15,.115),d(a,-.15,.115),d(a,-.15,-.31),d(f,-.15,-.31),hi),t(d(f,-.45,.115),d(a,-.45,.115),d(a,-.45,-.31),d(f,-.45,-.31),Kn),t(d(f,-.19,-.09),d(a,-.19,-.09),d(a,.18,-.09),d(f,.18,-.09),hi),t(d(f,.18,-.09),d(a,.18,-.09),d(a,.18,-.71),d(f,.18,-.71),Ps),t(d(f,.18,-.71),d(a,.18,-.71),d(a,-.21,-.71),d(f,-.21,-.71),Kn)}}for(let u of[-1,1]){let f=u*2.567;for(let a=0;a<=22;a++){let p=-31.5+52.5*a/22,v=En(p);if(n(p,v+.654,f,.362,1.371,.367,hi),n(p,v+1.364,f,.478,.132,.478,Kn),s(p,v+1.431,f,.177,.205,Ps,.147),s(p,v+1.6,f,.21,.139,hi,.016),a===22)break;let y=p+52.5/22,d=En(y),m=(x,b,_)=>r([p,v+x,f],[y,d+x,f],b,_,b,4);m(1.146,.154,Ps),m(.421,.115,hi);for(let x=1;x<=4;x++){let b=x*.2,_=p+(y-p)*b,w=v+(d-v)*b;e.block(_,w+.77,f,.108,.689,.173,hi),e.block(_,w+.767,f,.213,.211,.202,Kn)}}}}function N3(i,e,t,n,s,r=1){let o=(l,h,c,u,f,a=8)=>i.post(t,n-h*r,s,(h-l)*r,c*r,f,u*r,a);o(0,.43,.019,.02,Dt),o(.39,.57,.311,.061,as),o(.54,.6,.264,.264,Dt),o(.6,.749,.311,.213,lf),o(.741,1.09,.314,.314,D3),o(1.08,1.238,.199,.314,lf),o(1.239,1.31,.223,.223,Dt),o(1.3,1.4,.026,.186,as);for(let l=0;l<8;l++){let h=(l+.5)*Om/8,c=Math.sin(h)*r,u=Math.cos(h)*r,f=(a,p)=>[t+p*c,n-a*r,s+p*u];e.rod(f(.603,.221),f(.76,.316),.014,Dt,.015,4),e.rod(f(.76,.316),f(1.08,.316),.016,Dt,.016,4),e.rod(f(1.08,.316),f(1.216,.22),.016,Dt,.014,4)}for(let l of[-1,0,1]){let h=(v,y)=>[t+r*v,n-r*y,s+l*.036*r],c=(v,y,d)=>({p:h(v,y),col:[...lf.slice(0,3),4+d*r]}),u=c(-.047,1.38,0),f=c(.047,1.38,0),a=c(.069+l*.071,1.988-l*.061,.77),p=c(-.051+l*.071,1.991-l*.061,.77);e.banner(u,f,a,p)}}function k3(i,e){let{square:t,block:n,post:s,rod:r}=i,o=jt,l=nn,h=vt(6312);n(o,l*.5-1,0,8.75,l+1.6,8.39,ch),n(o,l-.56,0,9,.41,8.61,Kn),n(o,l-.192,0,9.12,.361,8.821,hi);for(let u=0;u<7;u++)n(o+4.54+.46*u,l-.528-.183*u,0,.496,.754,5.436,hi);for(let u of[-1,1]){for(let v of[-1,1]){let y=o+u*3.039,d=v*3.039;n(y,l+.132,d,.932,.29,.93,hi),s(y,l+.21,d,.311,.486,Kn,.342),s(y,l+.489,d,.158,.335,Ps,.41),s(y,l+.63,d,4.18,.269,os,.219,12);for(let[m,x]of[[.697,.14],[.919,.054],[3.46,.09],[3.937,.049],[4.071,.128]])s(y,l+m,d,x,.279,Dt,.278,12);for(let m=0;m<3;m++){let x=3.962+m*.241;n(y+u*m*.25,l+x,d+v*m*.25,.946+m*.4,.25,.4,Lr),n(y+u*m*.25,l+x+.052,d+v*m*.25,.47,.245,.9+m*.4,m===1?Wa:os),e.block(y+u*m*.25,l+x+.122,d+v*m*.25,.959+m*.4,.063,.43,Dt)}for(let[m,x]of[[-u,0],[0,-v],[u,0],[0,v]]){let b=m*u+x*v<0?1.265:1.496,_=[y+m*b,l+4.358,d+x*b];r([y,l+3.396,d],_,.135,os,.181,6),e.rod([y,l+3.287,d],[_[0],l+4.24,_[2]],.041,Dt,.052,6)}for(let m=0;m<4;m++){let x=o+u*(2.91+.287*m),b=v*(2.919+.287*m);r([x,l+4.397+m*.061,b],[x+u*.831,l+4.895+m*.149,b+v*.831],.101,Lr,.076)}}for(let v=0;v<2;v++){let y=(d,m,x,b,_,w=3.04)=>{v?n(o+w*u,l+d,0,b,x,m,_):n(o,l+d,w*u,m,x,b,_)};y(4.339,8.6,.474,.34,Lr),y(4.178,7.81,.276,.378,Wa),y(4.005,7.998,.061,.381,Dt),y(4.411,7.655,.062,.388,Dt),y(4.618,9.772,.228,.419,os,4.134);for(let d=-5;d<=5;d++){let m=o+(v?u*3.047:d*.437),x=v?d*.437:u*3.047;e.block(m,l+4.199,x,v?.399:.165,.163,v?.165:.399,Dt)}y(6.459,4.116,1.567,.209,as,1.956),y(6.832,4.62,.209,.314,os,1.956),y(6.155,4.213,.074,.243,Dt,1.956);for(let d=-6;d<=6;d++){let m=o+(v?u*2.06:d*.317),x=v?d*.317:u*2.06;e.block(m,l+6.449,x,v?.111:.054,.65,v?.051:.119,Dt)}}let f=3.172*u;n(o,l+.526,f,6.14,.176,.806,Lr),n(o,l+1.109,f+.168*u,6.11,.156,.223,os);for(let v=-6;v<=6;v++){let y=o+v*.436;n(y,l+.808,f+.168*u,.086,.532,.125,os),v%4===0&&n(y,l+.236,f,.397,.507,.48,os)}let a=lh,p=En(a);s(a,p,2.633*u,.811,.364,Kn,.243),s(a,p+.731,2.633*u,4.239,.163,Lr,.108),s(a,p+4.872,2.633*u,.506,.192,Dt,.024),r([a,p+4.59,1.81*u],[a,p+4.59,4.531*u],.127,os,.119,4),r([a,p+3.669,2.633*u],[a,p+4.59,3.671*u],.083,Lr,.086,4)}function c(u,f,a,p,v,y){let d=(x,b,_,w=0)=>{let M=u*_,g=M*b,S=[M,g,-M,-g][x],T=[g,-M,-g,M][x],A=_**3*(b*b*.24+.76*b**4);return[o+S,l+f+a*(1-_)**2+p*A+w,T]},m=v?9:7;for(let x=0;x<4;x++){for(let M=0;M<m;M++){let g=v?.016:.299,S=g+(1-g)*M/m,T=g+(1-g)*(M+1)/m;for(let A=0;A<y;A++){let E=-1+A*2/y,I=E+2/y;t(d(x,E,S),d(x,I,S),d(x,I,T),d(x,E,T),Ha(L3,.866+.213*h())),e.square(d(x,E,S,-.247),d(x,I,S,-.247),d(x,I,T,-.247),d(x,E,T,-.247),Lr);for(let R of[-1,1]){let C=.247/y*R;e.square(d(x,E+C,S),d(x,E,S,.103*S),d(x,E,T,.103*T),d(x,E+C,T),Nm)}M===m-1&&(t(d(x,E,1,-.247),d(x,I,1,-.247),d(x,I,1),d(x,E,1),as),e.rod(d(x,E,1,-.111),d(x,E,1.013,-.111),.102,Nm,.088),e.rod(d(x,E,1.013,-.111),d(x,E,1.016,-.111),.044,Dt,.044),r(d(x,E,1,-.238),d(x,I,1,-.238),.047,Dt,.047,4))}r(d(x,1,S,.071),d(x,1,T,.071),.174,as,.175),e.rod(d(x,1,S,.235),d(x,1,T,.235),.06,Dt,.06,6)}for(let M=0;M<=6;M++){let g=M/3-1;for(let S=0;S<3;S++){let T=.54+.153*S;r(d(x,g,T,-.291),d(x,g,T+.153,-.291),.098,os,.085,4)}}let b=d(x,1,1,.071),_=d(x,1,1.059,.212),w=d(x,1,1.097,.678);if(r(b,_,.177,as,.17),r(_,w,.164,as,.019),e.rod(d(x,1,1,.257),d(x,1,1.061,.36),.068,Dt,.051),e.rod(d(x,1,1.061,.36),w,.049,Dt,.033),!v){let[M,g,S]=d(x,1,.987,-.24);e.post(M,g-.37,S,.38,.019,Dt),e.post(M,g-.72,S,.39,.193,Dt,.067),e.post(M,g-.719,S,.093,.235,as,.176),e.post(M,g-.891,S,.22,.032,Dt),e.post(M,g-1.252,S,.36,.015,Wa,.075,6)}}}c(5.365,4.986,3.08,1.173,!1,31),c(3.648,7.353,2.237,.862,!0,23);for(let[u,f,a,p,v]of[[9.196,.264,.611,.421,as],[9.46,.191,.421,.371,Dt],[9.651,.273,.41,.48,Wa],[9.924,.361,.48,.121,Dt],[10.261,.322,.124,.205,as],[10.577,.86,.159,.018,Dt]])s(o,l+u,0,f,a,v,p,12)}function U3(){let i=km(),e=km();z3(i,e),k3(i,e);for(let t of af)N3(i,e,...t);return[i.finish(),e.finish()]}function Bm(i,e){let t=new Ke({uniforms:e,vertexShader:R3,fragmentShader:P3,side:gt}),[n,s]=U3().map(o=>{let l=ir(new Je(o,t));return l.rotation.y=-vn,l.name="\u6843\u6EAA\u6E21",Pr(i,l,-3,I3),l.position.set(gi,0,vi),i.add(l),l}),r=zm(i,e);return o=>{let l=o.position,h=(l.x-gi)**2+(l.z-vi)**2+l.y**2;r.visible=h<534**2&&e.climate.value.x<.16,s.visible=h<320**2,n.visible=h<3180**2}}function Gm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,l=Object.keys(i.attributes),h=[],c=new Map,u=[],f=["getX","getY","getZ","getW"],a=e*.5,p=Math.log10(1/e),v=Math.pow(10,p),y=a*v;for(let m=0;m<r;m++){let x=n?n.getX(m):m,b="";for(let _=0,w=l.length;_<w;_++){let M=l[_],g=i.getAttribute(M),S=g.itemSize;for(let T=0;T<S;T++)b+=`${Math.trunc(g[f[T]](x)*v+y)},`}b in t?u.push(t[b]):(h.push(x),t[b]=o,u.push(o),o++)}let d=i.clone();for(let m in i.attributes)d.setAttribute(m,Vm(i.attributes[m],h,c));for(let m in i.morphAttributes)d.morphAttributes[m]=i.morphAttributes[m].map(x=>Vm(x,h,c));return d.setIndex(u),d}function Vm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let h=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)h[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(h,r,s.meshPerAttribute):new i.constructor(h,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let l=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var qa=[{x:252,z:-1656,inward:1,width:9.2,origin:1.4,steps:[[0,12,43],[20,32,84],[40,52,127]],rise:6.4},{x:-2616,z:-1616,inward:-1,width:13.9,origin:-1.3,steps:[[0,16,96],[24,40,159],[52,68,218]],rise:12.6}];var{sin:ls,cos:Xa}=Math,sr=(i,e)=>i.z+i.width*(.27*ls(e*.088+i.origin)+.14*ls(e*.168+i.origin)),hh=(i,e)=>i.width*(.902+.119*Xa(e*.203-i.origin)+.077*ls(e*.42));function Lo(i,e,t=1){for(let n of qa){if(Math.abs(e-n.z)>40+t)continue;let s=(i-n.x)*n.inward;if(!(s<-9-t||s>n.steps.at(-1)[1]+36+t)&&Math.abs(e-sr(n,s))<hh(n,s)+t)return!0}return!1}function B3(){let e=new Uint8Array(65536),t=vt(32881),n=[4,8,16,32,64,128].map(r=>{let o=Float32Array.from({length:r*r},()=>t()-.5),l=(h,c)=>o[h%r+r*(c%r)];return(h,c)=>{let u=h*r/256,f=c*r/256,a=Math.floor(u),p=Math.floor(f),v=X(0,1,u-a),y=X(0,1,f-p);return(l(a,p)*(1-v)+l(a+1,p)*v)*(1-y)+(l(a,p+1)*(1-v)+l(a+1,p+1)*v)*y}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){let l=.5;for(let h=0;h<6;h++)l+=n[h](o,r)*.723*.793**h;e[o+r*256]=Math.min(255,Math.max(0,l*255))}let s=new Pt(e,256,256,on);return s.wrapS=s.wrapT=Bt,s.generateMipmaps=!0,s.minFilter=Yt,s.magFilter=pt,s.needsUpdate=!0,s}var Hm=(i,e)=>.68*ls(i*8+e)+.43*Xa(i*18.6-e)+1.05*ls(e*.4+3.4*i);function V3(i){let e=[],t=[],n=[],s=[],r=(l,h,c)=>{let u=e.length/3;for(let f=0;f<=h;f++)for(let a=0;a<=l;a++){let p=a/l*2-1,v=f/h,[y,d,m,x,b,_,w,M]=c(p,v);if(e.push(i.x+y*i.inward,d,m),t.push(p,v,x,b),n.push(_,w,M,i.inward),a<l&&f<h){let g=u+a+(l+1)*f,S=g+l+1;s.push(g,S,g+1,g+1,S,S+1)}}};for(let l=0;l<i.steps.length;l++){let[h,c,u]=i.steps[l],f=l?i.steps[l-1][2]+.94:0,a=l===i.steps.length-1,p=a?c+38:i.steps[l+1][0],v=u-f,y=l*.43+i.origin*.86;r(60,30,(d,m)=>{let x=p+(c-p-.47)*m+Hm(d,y)*m,b=sr(i,x)+d*hh(i,x)*1.16,_=u+(a?i.rise:1)*(1-m)+.272*ls(7*d+m*11)+.197*Xa(d*13.4-m*8);return[x,_,b,1,(p-c)*.23,a?0:1,y,0]});for(let d=0;d<3;d++)r(95,53,(m,x)=>{let b=m*11+y+.35*d,_=.44*ls(b*2.15)+.55*Xa(b*1.454)+.33*ls(b*4.419),w=(1+.021*d)*(1+.03*x+.124*x*x),M=c+Hm(m,y)*(1-.43*x)-x*(c-h+1.53+d*1.67+_*1.083),g=sr(i,c)+(sr(i,h)-sr(i,c))*x+hh(i,c)*m*w+.53*ls(x*6.8+b)*x,S=u-(v+1.2)*x*x+.278*ls(7*m+(1-x)*11)+.192*Xa(m*13.4-8);return[M,S,g,d===0?0:2,Math.sqrt(2*v/9.81),1-d*.224,y+d*.193,_]});l===0&&r(69,33,(d,m)=>[h+4-m*36,.021,sr(i,h)+d*i.width*1.86,3,1,1,y,0])}let o=new bt;return o.setAttribute("position",new rt(e,3)),o.setAttribute("channel",new rt(t,4)),o.setAttribute("flow",new rt(n,4)),o.setIndex(s),o.computeBoundingSphere(),o}var G3=`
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
`,H3=`
${bi}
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
`;function Wm(i,e){let t=new Ke({uniforms:{...i.userData.weather,tm:e.tm,weather:e.weather,foamMap:{value:B3()}},vertexShader:G3,fragmentShader:H3,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0});for(let n of qa){let s=new Je(V3(n),t);s.name="\u98DE\u7011",s.renderOrder=5,i.add(s),W3(i,n,t.uniforms)}}function qm(i,e,t,n,s){for(let r of qa){if(Math.abs(t-r.z)>n+40||Math.abs(e-r.x)>n+101)continue;let o=vt(442905);for(let l=0;l<r.steps.length;l++){let[h,c,u]=r.steps[l],f=l?r.steps[l-1][2]+.9:0;for(let a=0;a<175;a++){let p=o(),v=o()<.5?1:-1,y,d,m,x=.67+o()**1.45*2.93;p<.345?(m=(.735+.729*o())*v,y=c-2.8+o()*6.1,d=u-x*(.24+.66*o())):p<.81?(m=(.881+.614*o())*v,y=h+(c-h)*o(),d=f+(u-f)*((y-h)/(c-h))**1.15):(m=(.23+1.25*o())*v,y=h-2-7*o(),d=f-x*(.51+.45*o()));let b=r.x+y*r.inward,_=sr(r,y)+m*hh(r,y),w=.92+.876*o(),M=.64+.775*o(),g=.5+.42*o(),S=o(),T=o()*.81;if(b<e||_<t||b>=e+n||_>=t+n)continue;let A=i.height(b,_);if(d-A>x*.48)continue;let E=p<.81?x*1.01:0,I=Math.min(d-.382*x,A-.13*x);s.push(b+E*r.inward,I,_,S,w*x*1.19,M*x,g*x*1.41,T*.63),p<.81&&x>1.6&&s.push(b+(E+x*.24)*r.inward,I-M*x,_,T,w*x*1.075,M*x*1.56,g*x*1.62,S*.26)}}}}function W3(i,e,t){let n=new kt,s=new Mt(1,1);n.setAttribute("position",s.attributes.position),n.setIndex(s.index);let r=[],o=vt(7331);for(let c=0;c<e.steps.length;c++){let u=e.steps[c][0],f=c?e.steps[c-1][2]+1.15:.35;for(let a=0;a<62;a++)r.push(e.x+e.inward*(u-2-o()*2),f,sr(e,u)+(o()-.5)*e.width*1.98,o())}n.setAttribute("base",new oi(new Float32Array(r),4)),n.instanceCount=r.length/4;let l=new Ke({uniforms:t,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
     }`}),h=new Je(n,l);n.boundingSphere=new ri(new V(e.x,98,e.z),195),h.renderOrder=6,i.add(h)}function Xm(i){let e=0;for(let t of qa){let n=Math.hypot(i.x-t.x-t.inward*22,i.z-t.z,.76*(i.y-55));e=Math.max(e,1-X(8,198,n))}return e}var q3=`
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
`,X3=`
${bi}
${Jn}
${kn}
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
  if(weatherSurface.y>0.)snow=max(snow,weatherSurface.y*smoothstep(.42,.93,n.y+.14*(det.r-.4))*.94);
  base=mix(base,vec3(.835,.918,1.),snow);
  base*=1.-.151*weatherSurface.x*(1.-snow);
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
`,cf=[[224,12,1224,2,18200],[80,12,389,1,17300],[32,14,152,1,14300],[12,16,52,1,18600]];function Y3(i,e,t,n){let[s,r]=cf[e],o=vt(Math.imul(t,1748741)^Math.imul(n,531149)^Math.imul(71372,e+1)),l=[],{height:h}=i,c={x:0,z:0};for(let u=0;u<r*r;u++){let f=(t+(u%r+o())/r)*s,a=(n+(Math.floor(u/r)+o())/r)*s,p=h(f,a);if(p<-1.08||p>794)continue;let v=i.slope(f,a,c),y=1-X(.6,4.8,p),d=.5+.26*Math.sin(f*.117+a*.158)+.24*Math.sin(a*.051-f*.037),m=X(.373,1.09,v),x=X(.119,.674,v),b=e===0,_=X(.65,1.68,v),w=b?m*(.39+.731*d):e===1?(.327*x+.34*y)*(.38+.71*d)*(1-.97*m):e===2?(.21*x+.5*y+.012)*(1-.91*m)*(.38+1.04*d):(.1+.65*y+.15*x)*(.2+1.17*d)*(1-.9*m);if(o()>w)continue;let M=b?(5.7+9.89*o())*(.58+.51*m+.215*_):e===1?(.63+2.449*o())*(.52+.53*x+.291*_):e===2?.12+.54*o()**1.6:.021+.133*o()**1.5,g=Math.atan2(c.z,c.x),S=1+Math.floor(3.1*o());for(let T=0;T<S;T++){let A=M*1.46*T,E=g+1.574+(o()-.5)*1.47,I=f+A*Math.cos(E),R=a+A*Math.sin(E),C=T===0?p:h(I,R),P=M*(T===0?1:.311+.62*o())*(b?.39+.61*X(3,45,C):1),F=P*(b?.367+.349*o():.4+.392*o()+m*.14),N=P*(b?.61+.34*o():.537+.486*o()),O=P*(b?.871+1.11*o():.823+.673*o());!b&&(T===0?v:i.slope(I,R))>.95+o()*.16||Lo(I,R,P*.29)||Fa(I,R,P*.58)||l.push(I,C-F*(b?.41+.29*o():.26+.43*o()),R,o(),N,F,O,g+(o()-.5)*(b?.63:1.3))}}return e===1&&qm(i,t*s,n*s,s,l),new Float32Array(l)}function Z3(i,e){let t=[];for(let n=0;n<i.length;n+=256){let s=i.subarray(n,n+256),r=new tn,{min:o,max:l}=r;for(let h=0;h<s.length;h+=8){let c=s[h],u=s[h+1],f=s[h+2],a=1.94*Math.max(s[h+4],s[h+6])+.14,p=3.21*s[h+5]+(e===0?3.8*a:.05);o.x=Math.min(o.x,c-a),l.x=Math.max(l.x,c+a),o.y=Math.min(o.y,u-p),l.y=Math.max(l.y,u+p),o.z=Math.min(o.z,f-a),l.z=Math.max(l.z,f+a)}t.push({box:r,points:s})}return t}function $3(i,e,t,n,s){let[r,,o,l,h]=cf[n],c=new ua(1,l),u=c.attributes.position;for(let w=0;w<u.count;w++){let M=u.getX(w),g=u.getY(w),S=u.getZ(w),T=n===0?5.9:4,E=1+(1/Math.pow(Math.abs(M)**T+Math.abs(g)**T+Math.abs(S)**T,1/T)-1)*(n===3?.44:n===0?.882:.698);u.setXYZ(w,M*E,g*E,S*E)}let f=new kt;if(n===0){let w=Gm(c.deleteAttribute("normal").deleteAttribute("uv"));f.setAttribute("position",w.attributes.position),f.setIndex(w.index)}else c.computeVertexNormals(),f.setAttribute("position",u),f.setAttribute("normal",c.attributes.normal);let a=new Sn(new Float32Array(h*8),8);a.setUsage(Pi),f.setAttribute("site",new Xt(a,4,0)),f.setAttribute("axis",new Xt(a,4,4));let p={value:1},v=new Ke({defines:n===0?{OUTCROP:1}:{},uniforms:{...t,reach:p},vertexShader:q3,fragmentShader:n===0?s:X3}),y=ir(new Je(f,v));y.name="\u5CA9\u5C42"+n,y.frustumCulled=!1,y.visible=!1,i.add(y);let d=new Map;if(n<3){let w=e.stones;e.stones=(M,g,S)=>{w?.(M,g,S);let T=[110,32,13][n];for(let A=Math.floor((M-T)/r);A<=Math.floor((M+T)/r);A++)for(let E=Math.floor((g-T)/r);E<=Math.floor((g+T)/r);E++){let I=d.get(A+":"+E)?.array;if(I)for(let R=0;R<I.length;R+=8){let C=I[R+1],P=I[R+5];if(P<.227)continue;let F=Math.max(I[R+4],I[R+6])*1.41+6,N=I[R],O=I[R+2];if(Math.abs(M-N)>F||Math.abs(g-O)>F||n===0&&e.height(N,O)<.78)continue;let D=n===0?.935:1.03;S(N,O,D*I[R+4],D*I[R+6],I[R+7],C-P,C+P*(n===0?1.08:1.1))}}}}let m=-1,x=rs(i,y,a);n===0&&Pr(i,y,-2);let b=new V(2e6,2e6,2e6);function _(w,M){let g=w.position,S=Math.min(r*.46,o*.061);if(m===M&&g.distanceToSquared(b)<S**2)return;let{x:T,y:A,z:E}=b.copy(g);m=M;let I=p.value=o*[.53,.87,1.147][M],R=Math.ceil(I/r)+1,C=Math.floor(T/r),P=Math.floor(E/r),F=[];for(let D=P-R;D<=P+R;D++)for(let B=C-R;B<=C+R;B++){let q=(B+.5)*r,G=(D+.5)*r;if((q-T)**2+(G-E)**2>(I+r*.87)**2)continue;let j=e.height(q,G),k=(q-T)**2+(G-E)**2+(j-A)**2;if(k>(I+r*2.31)**2)continue;let K=B+":"+D,te=d.get(K);if(!te){let oe=Y3(e,n,B,D);te={i:B,j:D,array:oe,rows:Z3(oe,n)},d.set(K,te),n<3&&k<r*r*6&&(e.solidRevision=(e.solidRevision||0)+1)}F.push({batch:te,d2:k})}F.sort((D,B)=>D.d2-B.d2);let N=x.reset(),O=0;for(let{batch:D}of F){if(O+D.array.length>a.array.length)break;N.push(...D.rows),O+=D.array.length}for(let[D,B]of d)(Math.abs(B.i-C)>R+1||Math.abs(B.j-P)>R+1)&&d.delete(D)}return _}function Ym(i,e,t,n){let s=cf.map((r,o)=>$3(i,e,t,o,n));i.userData.strata=(r,o)=>s.forEach(l=>l(r,o))}var uh=`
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
`;var cs=192,Ls=8,jm=cs/Ls,hf=jm*.5-.25,Zm=i=>i-cs*Math.floor(i/cs),fh=ia.toHalfFloat,j3=()=>({x:0,z:0,s:0,c:0,r:0,force:0,drive:0}),$m=()=>Array.from({length:6},j3);function Jm(){let i=new Uint16Array(4*cs*cs),e=new Pt(i,cs,cs,Zt,Tn);e.wrapS=e.wrapT=Bt,e.minFilter=e.magFilter=pt,e.needsUpdate=!0;let t=new Ze(0,0,1/jm,0),n=new Array(cs*cs),s=[],r=[],o=$m(),l=$m(),h=-1,c=-1,u=!1;function f(y,d){let m=y?.gait,x=l[d];if(x.force=l[d+1].force=l[d+2].force=0,!m?.weight||m.feet.every(_=>_.stone))return;let b=m.weight*(1-X(.051,.535,Math.abs(y.p.y-m.y)));if(b){x.s=Math.sin(m.yaw),x.c=-Math.cos(m.yaw),x.drive=.34*m.walk+.16*m.run,x.x=m.x+.39*x.drive*x.s,x.z=m.z+.39*x.drive*x.c,x.r=.61+.18*m.walk+.16*m.run,x.force=b*(.43+.23*m.walk+.16*m.run);for(let _=0;_<2;_++){let w=l[d+_+1],M=m.feet[_];M.stone||(w.s=Math.sin(M.yaw),w.c=-Math.cos(M.yaw),w.x=M.x+.063*w.s,w.z=M.z+.063*w.c,w.r=.403+.053*m.walk,w.force=b*.71*(1-X(.014,.202,M.lift)),w.drive=x.drive*.66)}}}function a(y,d,m){if(!d.force&&!y.force)return;let x=y.force+(d.force-y.force)*m;d.force?(!y.force||Math.abs(y.x-d.x)+Math.abs(y.z-d.z)>3)&&(y=d):d=y;let b=y.x+(d.x-y.x)*m,_=y.z+(d.z-y.z)*m,w=d.r;for(let M=Math.floor((_-w)*Ls);M<=(_+w)*Ls;M++){let g=(M+.5)/Ls-_;for(let S=Math.floor((b-w)*Ls);S<=(b+w)*Ls;S++){let T=(S+.5)/Ls-b,A=T*T+g*g,E=A/(w*w);if(E>=1)continue;let I=Zm(S)+Zm(M)*cs,R=n[I];R||(R=r.pop()||{},R.k=I,R.x=(S+.5)/Ls,R.z=(M+.5)/Ls,R.u=R.v=R.h=R.tip=R.vx=R.vz=R.vh=0,R.tx=R.tz=R.load=R.drive=0,s.push(R),n[I]=R);let C=x*(1-E)**2*(1+1.17*E),P=(d.s*T+d.c*g)*d.drive*1.63,F=.84/Math.sqrt(.031+A);R.tx+=C*((T-d.s*P)*F+d.s*d.drive),R.tz+=C*((g-d.c*P)*F+d.c*d.drive),R.load+=C,R.drive=Math.max(R.drive,d.drive)}}}function p(y,d){let m=1-Math.exp(-y*11);for(let x=s.length-1;x>=0;x--){let b=s[x],_=b.k*4,w=Math.min(1,b.load),M=w>b.h?11.4+6.2*b.drive:4.48,g=Math.exp(-y*M),S=Math.max(1,b.load),T=b.tx/S,A=b.tz/S,E=b.u-T,I=b.v-A,R=b.h-w,C=b.vx+M*E,P=b.vz+M*I,F=b.vh+M*R;if(b.u=T+(E+y*C)*g,b.v=A+(I+y*P)*g,b.h=w+(R+y*F)*g,b.vx=(b.vx-M*y*C)*g,b.vz=(b.vz-M*y*P)*g,b.vh=(b.vh-M*y*F)*g,b.tip+=(b.h-b.tip)*m,b.tx=b.tz=b.load=b.drive=0,w===0&&b.tip<8e-4&&b.h<8e-4||Math.abs(b.x-t.x)>hf||Math.abs(b.z-t.y)>hf)n[b.k]=null,s[x]=s[s.length-1],s.pop(),r.push(b),i.fill(0,_,_+4),u=!0;else if(d){let N=fh(b.u),O=fh(b.v),D=fh(b.h),B=fh(b.tip);(i[_]!==N||i[_+1]!==O||i[_+2]!==D||i[_+3]!==B)&&(i[_]=N,i[_+1]=O,i[_+2]=D,i[_+3]=B,u=!0)}}}function v(y,d){if(c!==d?.transit||y<h||y-h>.5){for(let _ of s)n[_.k]=null,r.push(_);s.length=0,i.fill(0),t.w=0;for(let _ of o)_.force=0;c=d?.transit,h=y,u=!0}let m=y-h;if(m<=0||(h=y,!s.length&&!d?.gait?.weight&&!d?.escort?.gait?.weight))return;f(d,0),f(d?.escort?.active?d.escort:null,3),d?.gait?.weight&&(t.x=d.gait.x,t.y=d.gait.z);let x=Math.max(1,Math.ceil(m*90-1e-7));for(let _=1;_<=x;_++){for(let w=0;w<l.length;w++)a(o[w],l[w],(_-.5)/x);p(m/x,_===x)}let b=o;o=l,l=b,t.w=s.length?hf:0,s.length&&u&&(e.needsUpdate=!0,u=!1)}return{update:v,uniforms:{meadowBend:{value:e},meadowArea:{value:t}},dispose:()=>e.dispose()}}var J3=`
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
`,K3=`
${Di}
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
`;function Q3(){let i=[],e=[];for(let n=0;n<=6;n++){let s=n/6;for(let r=-2;r<=2;r++){let o=r*.5,l=o*(.019+.301*Math.sin(Math.PI*s*.838)**.73),h=-.5+s-.124*s**8*o**4-.067*s**12*(1-Math.abs(o))**4;i.push(h,.179*o*o*(.38+.62*s)+.059*Math.sin(s*5.92+o)-.092*Math.sin(s*3.14),l);let c=i.length/3-1;n&&r>-2&&e.push(c-6,c-1,c,c-6,c,c-5)}}let t=new bt;return t.setAttribute("position",new rt(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function Km(i,e,t,n){let s=t?new Mt(2,2):Q3(),r=new kt;r.setIndex(s.index);for(let v of["position","normal"])r.setAttribute(v,s.attributes[v]);let o=t?4:3,l=new Sn(new Float32Array(n*16),16,o);l.setUsage(Pi);for(let[v,y]of["root","travel","info","dye"].entries())r.setAttribute(y,new Xt(l,4,v*4));let h=new Ke({uniforms:e,defines:t?{SPRAY:1,FAN:o}:{FAN:o},vertexShader:J3,fragmentShader:K3,side:t?Yi:gt,transparent:t,depthWrite:!t,forceSinglePass:!0}),c=new Je(r,h);c.name=t?"\u5377\u6D6A \xB7 \u98DE\u6CAB":"\u5377\u82B1 \xB7 \u82B1\u74E3",c.frustumCulled=!1,c.visible=!1,t&&(c.renderOrder=9),i.add(c);let u=0,f=-1,a=0;l.onUpload(()=>{a=u,l.clearUpdateRanges()});function p(){f=-1,u=a=0,l.clearUpdateRanges(),c.visible=!1,r.instanceCount=0}return{mesh:c,array:l.array,put(v,y){return f=Math.max(f,v+y),16*(u++%n)},upload(v){if(v>f)return p();if(c.visible=u>0,r.instanceCount=Math.min(u,n)*o,a===u)return;let y=a%n,d=u-a;if(l.clearUpdateRanges(),d<n){let m=Math.min(d,n-y);l.addUpdateRange(16*y,16*m),m<d&&l.addUpdateRange(0,16*(d-m))}l.needsUpdate=!0},reset:p,dispose(){i.remove(c),h.dispose(),r.dispose()}}}function Qm(i,e){let t=Km(i,e,!1,11264),n=Km(i,e,!0,16384),s=vt(412350),r=[16773343,16735628,16267369,16757276,11105535,16776189,16750521,8827213,11979347].map(l=>new je(l));function o(l,h,c,u,f,a,p,v,y,d,m,x,b,_){let w=l?.413+.347*s():.924+.622*s(),M=l?n:t,g=M.array,S=M.put(f,w),T=b<0?7+(s()>.5):s()<.416?Math.floor(7*s()):b<.28?4:b<.59?1:b<.75?5:3,A=r[T],E=(.71+.721*s())*(.46+.54*_);g[S]=h,g[S+1]=c,g[S+2]=u,g[S+3]=f,g[S+4]=a,g[S+5]=p,g[S+6]=v,g[S+7]=y,g[S+8]=d,g[S+9]=m,g[S+10]=s(),g[S+11]=x,g[S+12]=A.r*E,g[S+13]=A.g*E,g[S+14]=A.b*E,g[S+15]=w}return{petals:t,drops:n,emit:o,reset(){n.reset(),t.reset()},update(l){t.upload(l),n.upload(l)},dispose(){t.dispose(),n.dispose()}}}var e_=`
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
`,t_=`
${Di}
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
`;function n_(){let i=[],e=[],t=[];for(let o of[-1,1])for(let l=0;l<=188;l++)for(let h=0;h<=19;h++){let c=i.length/3;i.push(0,0,o),e.push(l/188,h/19),l*h&&t.push(c-1,c-19-2,c-19-1,c,c-1,c-19-1)}let r=new bt;return r.setAttribute("position",new rt(i,3)),r.setAttribute("uv",new rt(e,2)),r.setIndex(t),r}function uf(i,e,t){let n=Array.from({length:33},()=>new Ze),s=new Ke({uniforms:{...t,sprayPath:{value:n}},vertexShader:e_,fragmentShader:t_,side:gt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),r=new Je(n_(),s);r.name="\u5377\u6D6A \xB7 \u6D6A\u950B",r.visible=!1,r.frustumCulled=!1,r.renderOrder=8,i.add(r);let o=Array.from({length:56},()=>new Ze),l=-1,h=0,c=f=>o[(h+f)%o.length];function u(f,a,p,v,y){let d=Math.hypot(p.x,p.z),m=gn.smoothstep,x=(1-m(a.y,1.36,8.2+v*3.3))*m(d,16,143)*(.59+.47*v),b=1-m(e.height(a.x,a.z),-.79,.061);if(y)for(let M of o)M.set(a.x,a.z,0,f);if(l!==f&&(h=(h+o.length-1)%o.length,l=f),c(0).set(a.x,a.z,b*x,f),d<12||x<.014||!b){r.visible=!1;return}let _=1,w=Math.min(.312,27/d);for(let M=0;M<n.length;M++){let g=w*M/(n.length-1),S=f-g;for(;_<o.length-1&&c(_).w>S;)_++;let T=c(_-1),A=c(_),E=gn.clamp((T.w-S)/Math.max(1e-5,T.w-A.w),0,1),I=n[M].lerpVectors(T,A,E);I.w=g,(S<A.w-.001||e.height(I.x,I.y)>.08)&&(I.z=0)}r.visible=!0}return{mesh:r,update:u,dispose(){i.remove(r),r.geometry.dispose(),s.dispose()}}}function e0(i,e,t){let n={...i.userData.weather,farmland:t.farmland,windTime:{value:0}},s=Qm(i,n),r=uf(i,e,n),o=uf(i,e,n),l=Xu(e,s.emit),h=Xu(e,s.emit,613572);t.surgeOrigin={value:l.surge},t.escortOrigin={value:h.surge};let c=Pm(t),u=Jm(),f={...u.uniforms,uWake:{value:l.path},escortWake:{value:h.path},escortGust:{value:0},surgeOrigin:t.surgeOrigin,escortOrigin:t.escortOrigin},a=!1,p=0;return{update:(y,d,m,x,b)=>{n.windTime.value=y;let _=l.advance(y,d,m,x,b);_&&s.reset(),r.update(y,d,m,x,_);let w=b?.escort;if(c(y,b),u.update(y,b),w?.active){let M=h.advance(y,w.p,w.v,x,w);o.update(y,w.p,w.v,x,M),f.escortGust.value=1}else if(a||_||f.escortGust.value>0||h.surge.w<1.3){let M=Math.max(0,y-p);o.mesh.visible=!1,h.surge.w=_?9:h.surge.w+M;let g=0;for(let S of h.path)S.w=_?0:S.w*Math.exp(-10.3*M),g=Math.max(g,S.w);f.escortGust.value=g<.001?0:g}a=!!w?.active,p=y,s.update(y)},clouds:s,plants:f,effects:[s.petals.mesh,s.drops.mesh,r.mesh,o.mesh],path:l.path,surge:t.surgeOrigin,dispose(){u.dispose(),s.dispose(),r.dispose(),o.dispose()}}}function t0(){let t=new Uint8Array(4194304),n=vt(812553),{cos:s,sin:r,PI:o}=Math;for(let h=0;h<t.length;h+=4)t[h+1]=37+n()*52,t[h+2]=n()*116,t[h+3]=146;for(let h=0;h<1860;h++){let c=n()*1024,u=n()*1024,f=.71*r(2*o*(c+u*2)/1024)+.56*s(2*o*(u*5-c*3)/1024),a=n()**2,p=.44+.48*n();for(let v=0;v<21;v++){let y=2.39996*v+n(),d=(n()-.5)*1.53,m=11+n()*24,x=s(y),b=r(y),_=n()*13,w=c+x*_,M=u+b*_,g=.84+1.52*n(),S=.48+.52*n(),T=188*a+66*n(),A=.86+.24*n(),E=s(f),I=r(f);for(let R=0;R<=1;R+=.74/m){let C=R*R*.82,P=120*S*(1.91*R-.73*R*R)+26,F=w+m*(x*R*.76+(p*E-d*b)*C),N=M+m*(b*R*.76+(p*I+d*x)*C),O=g*(.67+.51*r(R*3.8))*(1-R**8),D=Math.ceil(O);for(let B=(N|0)-D;B<=(N|0)+D;B++)for(let q=(F|0)-D;q<=(F|0)+D;q++){let G=q-F,j=B-N;if(G*G+j*j>O*O)continue;let k=4*((q&1023)+(B&1023)*1024);if(t[k]>P)continue;let K=G*b-j*x>0?.9:1.07;t[k]=P,t[k+1]=Math.min(255,(69+115*R+24*S)*A*K),t[k+2]=T,t[k+3]=158+70*R}}}}for(let h=0;h<1024;h++)for(let c=0;c<1024;c++){let u=4*(c+h*1024),f=t[u],a=t[((c-3&1023)+(h-3&1023)*1024)*4];t[u+3]=Math.max(40,t[u+3]-Math.max(0,a-f)*1.23)}let l=new Pt(t,1024,1024,Zt);return l.generateMipmaps=!0,l.wrapS=l.wrapT=Bt,l.minFilter=Yt,l.magFilter=pt,l.anisotropy=8,l.needsUpdate=!0,l}var n0=`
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
`;function i0(){let t=new Uint8Array(1048576),n=vt(82365),s=Math.PI*2,{sqrt:r,cos:o,sin:l}=Math;for(let u=0;u<512*512;u++)t[4*u+3]=74+109*n();function h(u,f,a,p,v,y,d){let m=l(p),x=o(p),b=v>0,_=b?.72+n()*.26:.18+n()*.234,w=b?.827:.7,M=Math.ceil(a+.5);for(let g=(f|0)-M;g<=(f|0)+M;g++)for(let S=(u|0)-M;S<=(u|0)+M;S++){let T=(S-u)/a,A=(g-f)/a,E=T*x+A*m,I=(A*x-T*m)/_,R=E*E+I*I;if(R>1)continue;let C=4*((S&511)+(g&511)*512);if(b){if(R>.462&&R>w+.17*o(v*Math.atan2(E,I)))continue;t[C]=255,t[C+1]=Math.min(255,y*(.887+.113*R+.049*E)),t[C+2]=R<.042?147:d}else t[C+3]=y*(1-.31*R+.092*E)}}for(let u=0;u<18823;u++)h(n()*512,n()*512,2.7+5*n(),s*n(),0,105+144*n(),0);for(let u=0;u<617;u++){let f=n()*512,a=n()*512,p=2.5+15*n(),v=4+Math.floor(21*n()),y=n()<.088;for(let d=0;d<v;d++){let m=p*r(n()),x=s*n();h(f+m*o(x),a+m*l(x),1.39+1.83*n(),x,6+(n()*5|0),186+68*n(),y||n()<.043?255:0)}}let c=new Pt(t,512,512,Zt);return c.generateMipmaps=!0,c.wrapS=c.wrapT=Bt,c.magFilter=pt,c.minFilter=Yt,c.anisotropy=4,c.needsUpdate=!0,c}function i_(i=256){let e=new Float32Array(i*i*4),t=new Uint8Array(e.length),n=2*Math.PI,s=61,r=11735468,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s;h++){let c=1.25+.69*(o()+o()-1),u=3+Math.floor(27*o()**1.62),f=Math.round(Math.cos(c)*u),a=Math.round(Math.sin(c)*u),p=o()*n,v=(.6+o()*.62)/Math.hypot(f,a),y=Math.cos(n*f/i),d=Math.sin(n*f/i),m=f*v,x=a*v;for(let b=0;b<i;b++){let _=Math.cos(n*b*a/i+p),w=Math.sin(n*b*a/i+p);for(let M=4*b*i,g=M+i*4;M<g;M+=4){e[M]+=m*_,e[M+1]+=x*_,e[M+2]+=m*w,e[M+3]+=x*w;let S=_*y-w*d;w=_*d+w*y,_=S}}}for(let h=0;h<t.length;h++)t[h]=Math.max(0,Math.min(255,Math.round(e[h]*7.02+127.5)));let l=new Pt(t,i,i,Zt);return l.wrapS=l.wrapT=Bt,l.generateMipmaps=!0,l.magFilter=pt,l.minFilter=Yt,l.anisotropy=4,l.needsUpdate=!0,l}var Do=16;function s0(){let i=Array.from({length:Do},()=>new Ze(0,0,0,-4)),e=1/12,t={value:0};return{line:{value:i},live:t,update(n,s,r,o=0,l=!1){let h=i[0],c=r?Math.hypot(r.x,r.z):0,u=(1-X(1.61,7.15+o*4.17,s.y))*X(.34,27,c)*(1+.73*o),f=n-h.w,a=s.x-h.x,p=s.z-h.y;if(l||f<0||f>.195||a*a+p*p>(3.52+f*372)**2)for(let d of i)d.set(s.x,s.z,0,n);else{let d=i[1].w;for(;n>=d+e;){d+=e;let m=Math.min(1,Math.max(0,(d-h.w)/Math.max(1e-6,f)));for(let x=Do-1;x>1;x--)i[x].copy(i[x-1]);i[1].set(h.x+a*m,h.y+p*m,h.z+(u-h.z)*m,d)}}h.set(s.x,s.z,u,n);let y=0;for(let d of i)y=Math.max(y,d.z);t.value=y}}}function s_(){let i=[0];for(let o=1;o<=112;o++)i.push(o/8);for(let o=1;o<=58;o++)i.push(14+o/8+.0034*o*o);i.push(37,42,51,65,82,121,210,490,1050,2400,5600,11400,18e3);let e=[...i.slice(1).reverse().map(o=>-o),...i],t=e.length,n=new Float32Array(t*t*3),s=new Uint32Array((t-1)*(t-1)*6);for(let o=0,l=0;o<t;o++)for(let h=0;h<t;h++){let c=h+o*t;n[3*c]=e[h],n[3*c+2]=e[o],!(h===t-1||o===t-1)&&(s[l++]=c,s[l++]=c+t,s[l++]=c+1,s[l++]=c+1,s[l++]=c+t,s[l++]=c+t+1)}let r=new bt;return r.setIndex(new Gt(s,1)),r.setAttribute("position",new Gt(n,3)),r}function r0(i,e,t){let n=e.geometry,s,r=s0(),o=s0();t.wakeLine=r.line,t.waterEnergy=r.live,t.escortLine=o.line,t.escortEnergy=o.live,t.movingSurface={value:0};let l=new Mn,h=new V;l.userData.reflection=!0;let c=new at,u=new zt(1,1,{depthTexture:new Gn(1,1)});u.texture.name="Lake \xB7 planar reflection",Object.assign(t,{ripples:{value:i_()},surfaceImage:{value:u.texture},surfaceMatrix:{value:c},reflectionAmount:{value:0}}),i.userData.lake=(y,d,m,x,b)=>{let _=(r.live.value>.014||o.live.value>.014)&&b>0&&d.position.y<103,w=b>0&&!s;w&&(s=s_()),e.geometry=_||w?s:n,t.movingSurface.value=+_,d.getWorldDirection(h);let M=d.matrixWorld.elements,S=h.y-(Math.abs(M[1])*d.aspect+Math.abs(M[5]))*Math.tan(d.fov*Math.PI/360)/d.zoom>.003?0:1-X(b===0?280:534,b===0?810:1306,d.position.y);if(t.reflectionAmount.value=S,!S)return;u.texture.type!==m.texture.type&&(u.dispose(),u.texture.type=m.texture.type);let T=Math.min([.39,.576,.735][b],Math.sqrt([218e3,99e4,227e4][b]/(m.width*m.height)));u.setSize(Math.ceil(m.width*T),Math.ceil(m.height*T)),l.position.copy(d.position),l.position.y*=-1,h.y*=-1,l.up.set(0,1,0).applyQuaternion(d.quaternion),l.up.y*=-1,l.lookAt(h.add(l.position)),l.aspect=d.aspect,l.fov=d.fov,l.near=d.near,l.far=d.far,l.zoom=.893,l.updateProjectionMatrix(),l.updateMatrixWorld(),c.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),e.visible=!1,y.autoClear=!0,y.setRenderTarget(u),y.render(i,l),x.composite(y,l,u,!0),e.visible=!0};let f=!1,a=-1,p=-1,v=new V;return(y,d,m,x,b)=>{let _=b?.escort,w=a!==b?.transit;r.update(y,d,m,x,w),_?.active?(o.update(y,_.p,_.v,x,!f||p!==_.transit||w),v.copy(_.p),p=_.transit):o.live.value>0&&o.update(y,v,null,0,w),a=b?.transit,f=!!_?.active}}var o0=`
${Qi}
uniform vec4 wakeLine[${Do}],escortLine[${Do}];
uniform float waterEnergy,escortEnergy;
vec4 imprint(vec2 p,vec4 path[${Do}]){
  float nearest=1.e6;
  vec4 result=vec4(0.);
  for(int i=1;i<${Do};i++){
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
`,a0=o0+`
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
}`,l0=o0+Po+`
${kn}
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
${Wp}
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
  float rings=0.;
  if(weatherFront.z>0.&&d<52.){
    vec3 nearDrop=rainRing(p*1.63,weatherSurface.w*1.42);
    vec3 fineDrop=rainRing(rot*p*2.63+vec2(.81,.63),weatherSurface.w*1.86);
    vec3 drop=nearDrop+.73*vec3(fineDrop.xy*rot,fineDrop.z);
    drop*=weatherFront.z*exposedToSky(wp)*(1.-smoothstep(11.,36.,d));
    s+=drop.xy*.076;
    rings=drop.z;
  }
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
  color+=skyFill*vec3(.078,.099,.122)*rings;
  color+=lampReflection(wp,v,n,tm);
  // The reflected image already contains aerial perspective.
  gl_FragColor=vec4(mix(air(color,-v,d),color,.81*fresnel*reflectionAmount),1.);
}
`;var r_=["oak","fir","peach","pine","poplar"],ui=3,Zn=r_.length*ui,rr=6,zo=3,df=1.4,{sin:Un,cos:Cn,PI:Fo,sqrt:ST,pow:c0,max:o_,min:ff}=Math,hn=(...i)=>new V(...i),a_=hn(0,1,0),ei=(i,e,t,n)=>i.clone().add(hn(Cn(e)*t,n,Un(e)*t));function l_(i){let e=Math.floor(i/ui),t=i%ui,n=vt(8353+i*149),s=e===1,r=e===2,o=e===3,l=e===4,h=[],c=[],u=(n()-.5)*(s?.052:o?.37:l?.131:.21),f=n()*2*Fo,a=(_,w,M,g,S)=>h.push({a:_,b:w,s:M,e:g,order:S}),p=(_,w,M,g,S,T)=>c.push({o:_,w,h:M,az:g,tilt:S,density:T,f:n()}),v=s?.012:o?.021:l?.014:.021;for(let _=0;_<7;_++){let w=_*.898+n()*.4,M=ei(hn(),w,v*(1.74+n()),.011);a(hn(0,.072,0),M,v*.64,v*.31,1),a(M,ei(M,w+.13,v*(2.32+n()),-.025),v*.31,.001,2)}if(s){let _=hn(0,-.16,0),w=10+t,M=.152+.047*t;for(let g=0;g<=w;g++){let S=g/w,T=M+S*(.961-M)+.009*Un(g*3.72),A=f+g*2.14,E=ei(hn(),f,T*T*u,T),I=v*(1-.94*S);a(_,E,I*(g?1.1:1.6),I,0),_=E;let R=5+g%3;for(let C=0;C<R;C++){let P=A+(C+.32*n())*Fo*2/R,F=(.015+(.197+.034*t)*c0(1-S,.747))*(.61+.514*n())*(.93+.199*Cn(2.27*g+t)),N=(.172+.353*n())*F,O=ei(E,P,F*.54,-N*.78),D=ei(O,P+.13*n(),F*.594,-N*.09+.022);if(a(E,O,I*.41,.0018,1),a(O,D,.002,4e-4,2),p(O,.067+F*.838,.044+F*.173,P,-.33,.84),p(D,.042+F*.566,.028+F*.147,P,.267,1.11),g<w*.81)for(let B of[-1,1]){let q=P+B*(.63+.32*n()),G=ei(O,q,F*.326,-N*.44);p(G,F*.67,.029+F*.29,q,-.57,1.01)}}}return p(hn(_.x,.977,_.z),.125,.067,0,1.42,1.16),{wood:h,crown:c}}let y=l?16:o?10:12,d=l?.154:o?.247+t*.064:r?.148:.147+t*.064,m=hn(0,-.16,0),x=ei(hn(),f,-u*.128,d*.57);a(m,x,1.64*v,v,0),m=x;let b=2*Fo*n();for(let _=0;_<=y;_++){let w=_/y,M=d+((o||l?.938:.873)-d)*w,g=b+.89*w,S=Un(2.5*w+1.3)*(o?.089:.024)+w*u,T=ei(hn(),g,S,M);T.x+=(n()-.5)*(o?.085:l?.012:.029),T.z+=(n()-.5)*(o?.071:.028);let A=v*(1-.91*w);a(m,T,A*(_===0?1.08:1.16),A,0),m=T;let E=l?3:o?1+(n()>.48):_%3===0?2:1;for(let I=0;I<E;I++){let R=2.39996*_+I*2.93+n()*.61,C=.99-M,P=o?.329:r?.362:l?.104:.332,F=c0(Un((.19+.805*w)*Fo),.59);P*=c_(t)*(.646+.517*n())*(.198+.802*F),!l&&!o&&(P*=1.096+.192*Cn(6.2*w+.6*t)),o&&(P*=.964+.18*Un(3*R));let N=(.143+.311*n())*C+.028;l&&(N=ff(.247,C*.8)),o&&(N=-.033+n()*.113),r&&(N*=.75);let O=ei(T,R,P*.334,N*.49),D=ei(O,R+(n()-.5)*.73,P*.347,N*.23+(n()-.51)*.066),B=ei(D,R+(n()-.5)*.49,P*.31,N*.27),q=ff(A*.79,v*.59);a(T,O,q,q*.74,1),a(O,D,q*.74,q*.418,1),a(D,B,q*.418,q*.153,2);let G=l?3:o?6:5+_%3;for(let j=0;j<G;j++){let k=j%2?1:-1,K=R+k*(.53+.926*n()),te=j===0?B:j<3?D:O,oe=P*(.127+.28*n()),se=ei(te,K,oe,o?-.006+.056*n():o_(.014,(.981-te.y)*(.071+.245*n())));l&&(se.y=ff(se.y,1.01)),a(te,se,q*.38,q*.097,2);let ge=(.081+n()*.094)*(o?1.07:l?.811:r?1.16:1.23)*(.77+F*.23),ne=o?.757:l?1.28:r?.93:1.01;p(se,ge,ge*ne,K,l?.98:o?.102:r?-.068:.37,.98);for(let Q=0;Q<2;Q++){let me=Q?1:-1,xe=K+me*(.81+.56*n()),pe=ei(se,xe,ge*(.203+.31*n()),ge*(o?.123:r?-.268:-.054+.338*n()));a(se,pe,q*.131,19e-5,3),p(pe,ge*.705,ge*ne*.678,xe,o?.08:r?-.51:.22,1.07)}}(r||!l&&!o)&&p(ei(O,R+.67,.078,.071),.197,.181,R,.428,.75)}}return{wood:h,crown:c}}function c_(i){return[.96,1.097,.871][i]}function h_(i){let t=new Float32Array(4913),n=(r,o,l)=>r+17*(o+l*17),s=(r,o,l)=>n(Math.round(8+r*10),Math.round(1+o*11),Math.round(8+l*10));for(let{o:r,w:o,h:l}of i)t[s(r.x,r.y,r.z)]+=o*l*2.7;for(let r=15;r>=0;r--)for(let o=1;o<16;o++)for(let l=1;l<16;l++){let h=n(l,r+1,o);t[h-17]+=.32*t[h]+.141*(t[h-289]+t[h+289]+t[h+1]+t[h-1])}return r=>.54+.46*Math.exp(-1.37*(t[s(r.x,r.y,r.z)+17]||0))}function h0(i,e=!1){let{wood:t,crown:n}=l_(i),s=vt(88191+i*501),r=h_(n),o=Math.floor(i/ui),l=o===3,h=o===1,c=[],u=[],f=[],a=[],p=[];function v(m,x,b,_,w,M,g,S){c.push(m.x,m.y,m.z),u.push(x.x,x.y,x.z),f.push(w,M,g,S),a.push(b,_)}for(let{a:m,b:x,s:b,e:_,order:w}of t){if(e&&(w>1||b<.0019))continue;let M=x.clone().sub(m).normalize(),g=M.clone().cross(hn(.43,.1,.83)).normalize(),S=g.clone().cross(M).normalize(),T=e?w?3:5:w===0?10:w===1?6:4,A=r(m);for(let E=0;E<=T;E++){let I=c.length/3,R=E/T,C=R*2*Fo,P=g.clone().multiplyScalar(Cn(C)).addScaledVector(S,Un(C)),F=.98+.07*Un(C*3)+.036*Cn(C*5+m.y*2);v(m.clone().addScaledVector(P,F*b),P,R,m.y,-1,A,0,0),v(x.clone().addScaledVector(P,F*_),P,R,x.y,-1,A,0,0),E<T&&p.push(I,I+1,I+2,I+2,I+1,I+3)}}let y=0;for(let{o:m,w:x,h:b,az:_,tilt:w,density:M,f:g}of n){let S=y++%3;if(e&&S===2)continue;let T=r(m),E=(h?2:l?4:o===2?6:0)+(g<.5?0:1),I=hn(m.x*1.49,(m.y-(l?.62:.71))*1.13+.095,m.z*1.49).normalize(),R=e?2:S===0?4:3,C=.84+.31*g,P=s()*6.283;for(let F=0;F<R;F++){let N=_+(F===0?0:F===1?1.5:F===2?3.32:4.78)+(s()-.5)*.46,O=F===1?(h?.862:l?.54:1.35)+.23*s():F===2?-.44:w+(s()-.5)*.25,D=(e?1.23:1.03)*(.934+.201*s()),B=hn(Cn(N)*Cn(O),Un(O),Un(N)*Cn(O)),q=hn(-Un(N),0,Cn(N)).applyAxisAngle(B,.78*(s()-.5)),G=B.clone().cross(q).normalize();G.y<0&&G.negate();let j=c.length/3;for(let[k,K]of[[0,0],[1,0],[1,1],[0,1]]){let te=(K-.49)*D,oe=(k-.5)*D,se=m.clone().addScaledVector(B,te*(h?x:b)).addScaledVector(q,oe*(h?b*1.32:x)),ge=I.clone().multiplyScalar(.59).addScaledVector(G,.54).addScaledVector(q,.79*oe).addScaledVector(B,.89*te).addScaledVector(a_,.12).normalize();v(se,ge,k,K,E,T*C*M,g,P)}p.push(j,j+1,j+2,j+2,j+3,j)}}if(!e){let m=vt(867193+i*589),x=o===2;for(let b=0;b<n.length;b++){let{o:_,w,h:M,az:g,tilt:S,f:T}=n[b];if(b%3===2||_.y<.12)continue;let A=r(_),E=g+m()*.92-.46,I=hn(Cn(E)*Cn(S),Un(S),Un(E)*Cn(S)),R=hn(-Un(E),0,Cn(E)),C=c.length/3;for(let O=0;O<4;O++){let D=_.clone().addScaledVector(I,(O>>1)*w*.53).addScaledVector(R,(O%2-.5)*.00119);v(D,hn(0,1,0),O%2,O>>1,-1,A,0,0)}p.push(C,C+1,C+2,C+1,C+2,C+3);let P=h||l,F=P?7:5,N=m()*2*Fo;for(let O=0;O<F;O++){let D=E+(O/(F-1)-.5)*(P?1.27:3.2)+.39*m(),B=S*.45+(m()-.49)*(P?.61:1.32),q=(P?.026:.0156)*(.54+.78*m()),G=q*(P?.062:x?.335:.233)*(.76+.52*m()),j=hn(Cn(D)*Cn(B),Un(B),Un(D)*Cn(B)),k=hn(-Un(D),0,Cn(D)).applyAxisAngle(j,(m()-.5)*1.7),K=j.clone().cross(k).normalize();K.y<0&&K.negate();let te=A*(.726+m()*.55),oe=c.length/3,se=_.clone().addScaledVector(I,(.23+.3*m())*w),ge=(ne,Q,me,xe)=>{let pe=se.clone().addScaledVector(j,ne*q).addScaledVector(k,G*Q).addScaledVector(K,me*q),Te=K.clone().addScaledVector(k,Q*.62).addScaledVector(j,(ne-.53)*.82).normalize();v(pe,Te,Q*.49+.5,ne,-2,te*xe,T,N)};ge(0,0,0,.58),ge(.43,-1,.047,.95),ge(.54,0,.089,1.13),ge(.49,1,.046,.87),ge(1,0,-.041,1.07),p.push(oe,oe+1,oe+2,oe,oe+2,oe+3,oe+1,oe+4,oe+2,oe+2,oe+4,oe+3)}}}let d=new bt;for(let[m,x,b]of[["position",c,3],["normal",u,3],["uv",a,2],["detail",f,4]])d.setAttribute(m,new rt(x,b));return d.setIndex(p),d}var pf=new WeakMap;function Ya(i){if(pf.has(i))return pf.get(i);let e=i.heights,t=new Uint8Array(2304*2304),n=new Pt(t,2304,2304,on);n.wrapS=n.wrapT=ys,n.minFilter=n.magFilter=pt,n.needsUpdate=!0;let s=new Set,r=!1;function o(c,u,f){let a=c+":"+u;if(!s.has(a)){s.add(a);for(let p=0;p<f.length;p+=8){let v=f[p+6]>=Zn,y=f[p+6]/ui|0,d=f[p+3]*.25,m=f[p]*.25+2304*.5,x=f[p+2]*.25+2304*.5,b=f[p+1],_=1/d,w=y===1,M=y===4,g=v?.5:w?.263:M?.235:y===3?.339:.434,S=v?.164:w?.495:M?.649:y===3?.72:.76,T=v?.485:w?.592:M?.544:y===3?.491:.612,A=.092*_+.031,E=1/(g+A),I=1/(T+A),R=(v?116:161+91*f[p+5])*Math.min(1,d*.72),C=Math.ceil(d*.49),P=Math.ceil(d*(v?.74:1.28)),F=Math.max(0,Math.floor(m)-C),N=Math.min(2303,Math.ceil(m)+P),O=Math.max(0,Math.floor(x)-C),D=Math.min(2303,Math.ceil(x)+P);for(let B=O;B<=D;B++){let q=(B-x)*_,G=2304*B;for(let j=F;j<=N;j++){let k=(j-m)*_,K=.707107*(k-q)*E;if(Math.abs(K)>1.17)continue;let te=(e[G+j]-b)*.25*_,oe=(.707107*(k+q)+1.11423*te-S)*I,se=1-(w?.31:M?.11:.044)*Math.min(.94,Math.max(-1,oe)),ge=1-oe*oe-K*K/(se*se),ne=1-(k*k+q*q)*6.4,Q=Math.max(ge,ne*.537);if(Q<=0)continue;let me=R*Q*(2-Q);t[G+j]<me&&(t[G+j]=me)}}}f.length&&(r=!0)}}function l(){r&&(n.needsUpdate=!0,r=!1)}let h={texture:n,paint:o,upload:l,rider:new V(0,-100,0)};return pf.set(i,h),h}var dh=`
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
${bi}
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
`,u_=dh+`
${uh}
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
`,u0=dh+kn+eh+Lm+xm+n0+Po+`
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
  if(weatherSurface.y>0.){
    // Build up on ledges and in the meadow first. Preserve the existing
    // snow lighting, branch shadows and the walkers' compressed tracks.
    float fresh=smoothstep(.49,.953,n.y)*(.75+.34*rough.g+.116*(occ.b-.54));
    fresh*=smoothstep(.018,.39,tidemark)*(1.-.51*trees);
    snow=max(snow,weatherSurface.y*clamp(fresh,.0,.96));
  }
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
  if(weatherSurface.x>0.){
    float coat=weatherSurface.x*(1.-snow)*smoothstep(.23,.97,n.y);
    col*=1.-.151*coat;
    col+=skyFill*coat*(.024+.128*pow(1.-max(.0,dot(n,-normalize(ray))),4.))*(.43+.57*rough.g);
  }
  col+=c*c*warmStone(wp,n,tm);
  gl_FragColor=vec4(air(col,normalize(ray),dist),1.);
}
`,f_=dh+l0;function d_(){let i=[.25,128,64,32,16,8,4,2,1,.5],e=128,t=[],n=new Int16Array(i.length*(2*e+1)**2*3),s=new Uint32Array((4+3*(i.length-1))*e*e*6),r=0,o=0;for(let h of i){for(let c=-e;c<=e;c++)for(let u=-e;u<=e;u++){let f=r/3;if(n[r++]=u,n[r++]=h*4,n[r++]=c,c===e||u===e||h!==.25&&u>=-e/2&&u<e/2&&c>=-e/2&&c<e/2)continue;let a=f+2*e+1;s[o++]=f,s[o++]=a,s[o++]=f+1,s[o++]=f+1,s[o++]=a,s[o++]=a+1}h<=8&&h>.25&&t.unshift(o)}let l=new bt;return l.userData.indices=t,l.setAttribute("position",new Gt(n,3)),l.setIndex(new Gt(s,1)),l}function mf(){return{petalMap:i0(),turfLayer:t0()}}function f0(i,e,t=mf()){let n=(a,p=!1)=>{let v=new en(e.assets[a+".webp"]);return v.flipY=!1,v.wrapS=v.wrapT=p?ys:Bt,v.anisotropy=8,v.needsUpdate=!0,v},s=new Pt(e.heights,2304,2304,on,zn);s.magFilter=s.minFilter=pt,s.wrapS=s.wrapT=ys,s.needsUpdate=!0,i.userData.relief=s;let r={baseScale:1,uTreeRange:1,...t,relief:s,treeCover:Ya(e).texture,weather:n("sun",!0),biome:n("biomes",!0),basin:n("basin",!0),cliff:n("rock_face_04diff"),stone:n("rock_face_04nor_gl"),farmland:n("aerial_grass_rockdiff"),pebble:n("aerial_grass_rocknor_gl"),meadow:n("leafy_grassdiff"),grass:n("leafy_grassnor_gl"),rider:Ya(e).rider,tm:0,power:0},o=Object.fromEntries(Object.entries(r).map(([a,p])=>[a,{value:p}]));Object.assign(o,Eo(i).uniforms,vm(i),i.userData.weather);let l=i.userData.wind=e0(i,e,o),h=new Je(d_(),new Ke({uniforms:o,vertexShader:u_,fragmentShader:u0}));h.frustumCulled=!1,h.name="\u5C71\u5DDD",Pr(i,h,-3);let c=Bm(i,o);i.userData.clipmap=(a,p)=>{c(a);let v=a.position,y=Math.min(Math.abs(v.y),Math.abs(v.y-e.ground(v.x,v.z))),d=Math.max(p===0?2:0,y>143?4:y>72?3:y>36?2:y>16?1:0);o.uTreeRange.value=[2440,3920,4820][p],o.baseScale.value=1<<d,h.geometry.setDrawRange(0,h.geometry.userData.indices[d])};let u=new Je(new Mt(35e3,35e3,20,20).rotateX(-Math.PI/2),new Ke({uniforms:o,vertexShader:dh+a0,fragmentShader:f_}));u.frustumCulled=!1,u.name="\u6E56\u9762",Pr(i,u,-4,null),i.add(h,u);let f=r0(i,u,o);return Wm(i,o),Ym(i,e,o,u0),(a,p,v,y,d)=>{l.update(a,p,y,v,d),f(a,p,y,v,d),o.tm.value=a,o.rider.value.copy(p),o.power.value=v}}var ki=64,gf=2048,d0=gf/(2*ki);function p0(i,e){let t=Math.ceil((Math.ceil(i/ki)+e)/d0),n=t*d0,s=new Float32Array(gf*t*4),r=new Pt(s,gf,t,Zt,zn),o=Array.from({length:n},(u,f)=>n-1-f),l=new Uint8Array(n);r.onUpdate=()=>l.fill(0);let h=[];function c(u){for(let a of u)a.live=!0;for(let a of h){if(a.live)continue;let p=a.points;for(let v=p.length-2;v>=0;v-=2)o.push(p[v]);a.points=null}h.length=0;let f=!1;for(let a of u){if(a.live=!1,h.push(a),a.points)continue;let{plants:p}=a,v=a.points=new Float32Array(2*Math.ceil(p.length/(8*ki)));for(let y=0,d=0;y<v.length;y+=2,d+=8*ki){let m=o.pop(),x=m*8*ki,b=p.subarray(d,d+8*ki);v[y]=m,v[y+1]=b.length/8,s.set(b,x),l[m]||(r.addUpdateRange(x,8*ki),l[m]=1)}f=!0}f&&(r.needsUpdate=!0)}return{texture:r,pages:n,publish:c,dispose(){h.length=0,r.dispose()}}}var p_=`
${bi}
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
  ${uh}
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
  float d=length(delta),species=floor(id/${ui}.);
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
  breeze+=weatherSurface.z*(1.41+1.22*breeze);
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
    pos=center+(side*position.x*mix(1.,1.32,bush)+upper*position.y*mix(1.,.638+.63*abs(dir.y),bush))*h*${df.toFixed(3)};
    float heading=mod((atan(dir.x,dir.z)+phase)*(${rr}./6.2831853),${rr}.);
    float pitch=asin(clamp(dir.y,0.,1.))*(${zo-1}./1.57079633);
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
`,m_=`
${kn}
${Di}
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
    float theta=pitch*(1.57079633/${zo-1}.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/${rr}.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/${df.toFixed(3)})*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,${rr}.)+pitch*${rr}.;
    vec2 at=vec2(atlas.z,${rr*zo-1}.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(${Zn}.,${rr*zo}.),-.77);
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
    float slope=min(${zo-1}.,atlas.y);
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
  if(weatherSurface.y>0.){
    // Match the tint and falloff across the leaf mesh and distant atlas.
    // Snow catches on the tops of branches and leaves trunks exposed.
    float rim=smoothstep(.16,.86,n.y*.47+.43*height+.32*value);
    float dust=weatherSurface.y*rim*(.37+.62*height)*(.80+.17*variation);
    leaf=mix(leaf,vec3(.824,.916,1.)*(.41+.59*luminosity),dust);
  }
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
  if(weatherSurface.x>0.){
    float damp=weatherSurface.x*contact;
    color*=1.-damp*.139;
    color+=damp*vec3(.69,.829,.915)*skyFill*(.026*fresnel+.108*glossy)*max(.0,.289+.71*n.y);
  }
  gl_FragColor=vec4(mix(color,atmos.rgb,atmos.a),1.);
}
`,qt=384,vf=i=>((i+12)%48+48)%48,m0=i=>11.5-Math.abs(vf(i)-23.5);function g_(i,e,t,n){let s=m0(e),r=m0(t),o=vt(Math.imul(s,2654435769)^Math.imul(r,1884655161)),l=vt(Math.imul(s,50467)^Math.imul(r,870561)),h=[],c={x:0,z:0},u=1e9,f=-1e9;for(let v=0;v<3136;v++){let y=(s+(v%56+o())/56)*qt,d=(r+((v/56|0)+o())/56)*qt,m=i.height(y,d);if(m<.37||m>955)continue;let x=i.forest(y,d),b=i.flower(y,d),_=o();if(m>=17&&_>1.141*x&&_>(b>.38?.073:0))continue;let w=b>.38&&Math.sin(y*.022+d*.008)*.53+Math.sin(d*.031)*.47>.39,M=.5+.29*Math.cos(.028*y+1.4*Math.sin(.039*d))+.21*Math.sin(.061*d+.017*y),g=1-X(3,17,m),S=X(.04,.97,M),T=.5+.29*Math.sin(.23*y+.09*d)+.21*Math.cos(.186*d-.157*y),A=x*(.65+.36*S+.13*T),E=g*(.15+.33*M)*X(.29,.77,T)*X(.54,2.18,m);if(_>Math.max(A,w?.073:0,E))continue;let I=i.slope(y,d,c);if(I>1.26+.29*o()||o()<X(.48,1.42,I)*.68)continue;let R=X(.16,.68,I),C=X(69,344,m),P=X(272,665,m),F=.5+.28*Math.sin(.018*y+.004*d)+.22*Math.sin(.019*d+.013*y),N=0;w||b>.28&&o()<.49?N=2:o()<g*(.31+.56*F)?N=4:o()<.045+C*(.19+.52*F)+.31*P?N=1:o()<.054+R*(.49+.43*S)+.32*C?N=3:o()<.115*F&&(N=4);let O=N*ui+Math.floor(o()*ui),D=o()<.178?.42+.27*o():.755+.586*o(),B=[13.9,17.8,9.6,12.3,14.6][N]*D*(.823+.334*T)*(.85+.253*x)*(1-.395*R)*(1-.32*g)*(1-.263*P),q=c.x,G=c.z,j=ze((.86+.087*(q+G))/Math.sqrt(1+I*I),.235,1),k=i.shade(y,d)*(.48+.52*j),K=ze(.343*o()+.272*S+.194*F+.186*T+.017+(N===2?.32*(o()-.37):0));if(Lo(y,d,1.18))continue;let te=o();Fa(y,d,.25*B)||h.push(y,m-.116-I*.48,d,B,te,k,O,K),u=Math.min(u,m-B*.21),f=Math.max(f,m+B*1.23);let oe=Math.floor((.96+1.33*R+.76*S+.34*g)*l()*1.42);for(let se=0;se<oe;se++){let ge=l()*Math.PI*2,ne=B*(.17+l()*.29),Q=y+Math.sin(ge)*ne,me=d+Math.cos(ge)*ne,xe=i.height(Q,me);if(xe<.15||i.slope(Q,me)>1.29)continue;let pe=Math.min(6.6,B*(.144+.287*l()));Fa(Q,me,.9)||h.push(Q,xe-.21*pe-.12,me,pe,l(),k*(.56+.37*l()),Zn+Math.floor(l()*3),.18+.42*l())}}let a=vt(Math.imul(s,265298999)^Math.imul(r,112587234)^12733);for(let v=0;v<729;v++){let y=(s+(v%27+a())/27)*qt,d=(r+((v/27|0)+a())/27)*qt,m=i.height(y,d);if(m<49||m>849)continue;let x=i.forest(y,d),b=i.slope(y,d),_=X(.29,.86,b)*(1-X(1.17,1.83,b)),w=.53+.28*Math.sin(y*.032+d*.067)+.19*Math.sin(y*.153-d*.049),M=X(49,131,m)*(1-X(544,849,m))*(1-.84*x);if(a()>w*M*_*.817||Lo(y,d,2))continue;let g=i.height(y-4,d)-i.height(y+4,d),S=i.height(y,d-4)-i.height(y,d+4),T=Math.atan2(S,g),A=a()<.7?1:2;for(let E=0;E<A;E++){let I=3.1+6.4*a(),R=y-Math.sin(T)*I*E,C=d+Math.cos(T)*I*E,P=i.height(R,C),F=(6.4+5.7*a())*(1-.23*E)*(.81+w*.23),N=a()<.13+X(301,650,P)*.27?1:3;if(E>0&&(i.slope(R,C)>1.46||Lo(R,C,1)))continue;let O=N*ui+Math.floor(a()*ui),D=i.shade(R,C)*(.83+.156*a());h.push(R,P-.214-.38*b,C,F,a(),D,O,.14+.43*a()),u=Math.min(u,P-F*.22),f=Math.max(f,P+F*1.23)}}let p=new Float32Array(h);if(n.paint(s,r,p),s!==e||r!==t){let v=vf(e)<24?1:-1,y=vf(t)<24?1:-1;for(let d=0;d<p.length;d+=8)p[d]=(e+.5)*qt+v*(p[d]-(s+.5)*qt),p[d+2]=(t+.5)*qt+y*(p[d+2]-(r+.5)*qt)}return{data:p,lo:u,hi:f}}function g0(i,e,t,n,s){let r=new kt;for(let[u,f]of Object.entries(t.attributes))r.setAttribute(u,f);r.setIndex(t.index);let o=new Sn(s||new Float32Array(n*8),8);s||o.setUsage(vo),r.setAttribute("root",new Xt(o,4,0)),r.setAttribute("variant",new Xt(o,4,4)),r.instanceCount=s?n:0;let l=ir(new Je(r,e)),h=[],c=s?null:rs(i,l,o);return l.matrixAutoUpdate=!1,l.frustumCulled=!1,l.name=s?"\u6797\u51A0":"\u4E54\u6728",i.add(l),{mesh:l,n:0,push(u,f){if(this.n>=n)return;let a=this.n++,p=h[a]??={points:new Float32Array(8),box:new tn},v=u[f],y=u[f+1],d=u[f+2],m=u[f+3],x=m*.862+.47;p.box.min.set(v-x,y-m*.17,d-x),p.box.max.set(v+x,y+m*1.27,d+x);for(let b=0;b<8;b++)p.points[b]=u[f+b]},publish(){let u=c.reset();for(let f=0;f<this.n;f++)u.push(h[f])},dispose(){c?.dispose(),i.remove(l),r.dispose()}}}function v0(i,e,t){let n=S=>{let T=new en(e.assets[S+".webp"]);return T.premultiplyAlpha=!0,T.needsUpdate=!0,T.anisotropy=S==="sprigs"?8:4,T},s=n("canopy"),r=n("sprigs"),o={relief:{value:i.userData.relief},...Eo(i).uniforms,...i.userData.weather,uTime:{value:0},uFar:{value:0},uNear:{value:0},uSolid:{value:0},rider:{value:t.rider}};function l(S,T){return new Ke({defines:{[S]:1},uniforms:{...o,uAtlas:{value:T}},side:gt,vertexShader:p_,fragmentShader:m_})}let h=[l("DETAIL",r),l("COARSE",r),l("CARD",s)],c=[new Map,new Map],u=[new Map,new Map];function f(S,T){let A=u[T];return S%=Zn,A.has(S)||A.set(S,h0(S,T===1)),A.get(S)}let a=new Map,p=[];e.trunks=(S,T,A)=>{for(let E=Math.floor((S-8)/qt);E<=Math.floor((S+8)/qt);E++)for(let I=Math.floor((T-8)/qt);I<=Math.floor((T+8)/qt);I++){let R=a.get(E+":"+I)?.data;if(R)for(let C=0;C<R.length;C+=8){if(R[C+6]>=Zn||Math.abs(R[C]-S)>8||Math.abs(R[C+2]-T)>8)continue;let P=Math.floor(R[C+6]/ui),F=R[C+3]*(P===1?.016:P===4?.018:.024)+.046;A(R[C],R[C+2],F,F,0,R[C+1],R[C+1]+R[C+3]*.66)}}};let v=new V(1e8,1e8,1e8),y=new tt(1e8,1e8),d=-1,m=0,x=new V,b=new tt,_=new Mt(1,1);function w(S,T){let A=o.uFar.value;p.length=0,y.set(S,T),b.set(x.x,x.z);let E=Math.ceil(A/qt)+1,I=Math.floor(S/qt),R=Math.floor(T/qt);for(let C=I-E;C<=I+E;C++)for(let P=R-E;P<=R+E;P++){let F=(C+.5)*qt,N=(P+.5)*qt,O=Math.hypot(F-S,N-T),D=C+":"+P;if(O<A+qt*.98&&!a.has(D)){let B=((F-S)*x.x+(N-T)*x.z)/Math.max(1,O),q=O+Math.max(0,O-658)*(1-X(-.42,.78,B))*1.86;p.push({i:C,j:P,d:O,priority:q,key:D,cx:F,cz:N})}}p.sort((C,P)=>P.priority-C.priority);for(let[C,P]of a)Math.hypot(P.cx-S,P.cz-T)>A+qt*1.42&&(P.draw?.dispose(),a.delete(C))}function M(){let S=performance.now(),T=!1;for(;p.length;){let{i:A,j:E,d:I,key:R,cx:C,cz:P}=p.at(-1);if(I>652&&performance.now()-S>(d===0?1.5:2.34))break;I<=652&&(T=!0),p.pop();let{data:F,lo:N,hi:O}=g_(e,A,E,t),D={data:F,cx:C,cz:P};if(F.length){D.draw=g0(i,h[2],_,F.length/8,F);let B=D.draw.mesh;B.geometry.boundingSphere=new ri(new V(C,(N+O)/2,P),Math.hypot(qt*.708+27,(O-N)*.5)),B.frustumCulled=!0}a.set(R,D),I<662&&(e.solidRevision=(e.solidRevision||0)+1)}(T||!p.length||++m>=5)&&(t.upload(),m=0)}function g(S){let{x:T,y:A,z:E}=S.position;for(let R of c)for(let C of R.values())C.n=0;let I=o.uNear.value*2.04+8;for(let{data:R,cx:C,cz:P}of a.values())if(!(Math.abs(C-T)>qt*.5+I||Math.abs(P-E)>qt*.5+I))for(let F=0;F<R.length;F+=8){let N=(R[F]-T)**2+(R[F+1]-A)**2+(R[F+2]-E)**2;if(N>I*I)continue;let O=R[F+3],D=R[F+6],B=D>=Zn,q=B?0:o.uSolid.value*ze(.68+O*.024,.86,1.22),G=B?o.uSolid.value*.95:o.uNear.value*ze(.42+O*.084,.87,2.04);for(let j=0;j<2;j++){if(j===0?B||N>(q+8)**2:N>(G+8)**2||!B&&N<(q*.73-8)**2)continue;let k=c[j].get(D);k||(k=g0(i,h[j],f(D,j),j===0?412:1900),c[j].set(D,k)),k.push(R,F)}}for(let R of c)for(let C of R.values())C.publish();v.copy(S.position)}return{async prepare(S,T,A,E){this.update(S,T,A);let I=p.length,R=I+Zn*2,C=0;do{let P=performance.now();do if(C<Zn*2)f(C%Zn,Math.floor(C/Zn)),C++;else if(p.length)M();else break;while(performance.now()-P<13);E((I-p.length+C)/R),await new Promise(F=>requestAnimationFrame(F))}while(C<Zn*2||p.length);g(T)},update(S,T,A){let{x:E,z:I}=T.position;o.uTime.value=S,o.uFar.value=[2440,3920,4820][A],o.uNear.value=[77,149,191][A],o.uSolid.value=[23,47,63][A];let R=d!==A;d=A,T.getWorldDirection(x),(p.length&&Math.abs(b.x-x.x)+Math.abs(b.y-x.z)>.71||Math.hypot(E-y.x,I-y.y)>104||R)&&w(E,I),M(),(R||v.distanceToSquared(T.position)>36)&&g(T)},dispose(){for(let S of a.values())S.draw?.dispose();for(let S of c)for(let T of S.values())T.dispose();_.dispose(),s.dispose(),r.dispose();for(let S of h)S.dispose();for(let S of u){for(let T of S.values())T.dispose();S.clear()}a.clear(),p.length=0}}}var xf=[34,59,73];function v_(){let i=[],e=[],t=[],n=vt(25798053);for(let r=0;r<7;r++){let o=r*2.39996,l=.68*Math.sqrt((r+.11)/7),h=l*Math.cos(o),c=l*Math.sin(o),u=.17+.17*n();for(let f=0;f<6;f++){let g=function(S,T,A,E){i.push(_+p*S*y+v*d*T,A,w+v*S*y-p*d*T),e.push(E*x,.19+.62*r/7)},a=f*2.39996+n()+o,p=Math.cos(a),v=Math.sin(a),y=.146+.234*n(),d=.014+.023*n(),m=u*(.58+.77*n()),x=.71+.49*n(),b=.012+.087*n(),_=h+p*b,w=c+v*b,M=i.length/3;g(0,-.65,-.056,.261),g(0,.65,-.056,.245),g(.37,-1,m*.77,.747),g(.37,1,m*.765,.914),g(1,0,m*(.78+.39*n()),1.16),t.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4)}}let s=new kt;return s.setAttribute("position",new rt(i,3)),s.setAttribute("tint",new rt(e,2)),s.setIndex(t),s}var x_=`
${Jn}
${kn}
${Qi}
attribute vec4 root,field;
attribute vec2 tint;
${Mo}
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
  sway+=weatherSurface.z*(.22+.89*sway);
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
  leaf*=1.-.12*weatherSurface.x;
  if(weatherSurface.y>0.){
    float tip=smoothstep(.16,.93,tint.x+.19*field.w+.10*gold);
    leaf=mix(leaf,vec3(.761,.856,.941),weatherSurface.y*tip*(1.-.59*cover)*.92);
  }
  vec3 illum=skyFill*vec3(.32,.372,.444)+keyLight*light*vec3(.838,.761,.649);
  float edge=dot(vec2(cos(rotation),sin(rotation)),uSun.xz);
  float folded=smoothstep(.14,1.24,tint.x)*(.88+.18*edge+.18*tint.y);
  pigment=leaf*illum*(.237+.995*folded)*(.918+.17*field.w);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,y_="varying vec3 pigment; void main(){gl_FragColor=vec4(pigment,1.);}",Ui=10;function __(i,e,t,n){let s=vt(Math.imul(e,1746932769)^Math.imul(t,3257412099)),r=0,o=1/0,l=-1/0;for(let c=0;c<121;c++){let u=Ui*(e+(c%11+s())/11),f=Ui*(t+(Math.floor(c/11)+s())/11),a=i.height(u,f);if(a<.32||a>717)continue;let p=i.forest(u,f),v=i.slope(u,f);if(v>.75||s()<p*.67)continue;let y=ze(.53+.203*Math.sin(u*.764+f*.15)+.137*Math.cos(f*1.181-u*.71)+.091*Math.cos(u*.227+f*.31)),d=(.62+.34*y+.372*s())*(1-X(.43,.88,v))*(.54+.46*X(.25,1.38,a));n[r++]=u,n[r++]=a,n[r++]=f,n[r++]=d,n[r++]=s(),n[r++]=i.shade(u,f)*(1-.37*p),n[r++]=y,n[r++]=s(),o=Math.min(o,a),l=Math.max(l,a)}let h=new tn(new V(e*Ui-2,o-1,t*Ui-2),new V((e+1)*Ui+2,l+1.62,(t+1)*Ui+2));return{i:e,j:t,box:h,points:n.slice(0,r)}}function x0(i,e,t){let n={value:xf[1]},s=new Ke({uniforms:{...t,pastureEnd:n},side:gt,vertexShader:x_,fragmentShader:y_}),r=v_(),o=21,l=new Float32Array(968),h=new Sn(new Float32Array(o**2*121*8),8);h.setUsage(Pi),r.setAttribute("root",new Xt(h,4,0)),r.setAttribute("field",new Xt(h,4,4)),r.instanceCount=0;let c=new Je(r,s);c.frustumCulled=!1,c.visible=!1,c.name="\u8349\u5761",i.add(c);let u=rs(i,c,h),f=new V(1e8,1e8,1e8),a=new Map;function p(v,y){if(n.value===xf[y]&&f.distanceToSquared(v.position)<22)return;let d=n.value=xf[y],{x:m,y:x,z:b}=f.copy(v.position),_=Math.floor(m/Ui),w=Math.floor(b/Ui),M=d+16.8,g=Math.ceil(M/Ui),S=u.reset();if(x<838)for(let T=_-g;T<=_+g;T++)for(let A=w-g;A<=w+g;A++){let E=(T+.5)*Ui,I=(A+.5)*Ui;if((m-E)**2+(b-I)**2+(e.height(E,I)-x)**2>M*M)continue;let C=T+","+A,P=a.get(C);P||(P=__(e,T,A,l),a.set(C,P)),P.points.length&&S.push(P)}for(let[T,A]of a)(x>=838||Math.abs(_-A.i)>g+1||Math.abs(w-A.j)>g+1)&&a.delete(T)}return{update:p,dispose(){a.clear(),u.dispose(),i.remove(c),r.dispose(),s.dispose()}}}var yf=[10,18,22],No=Math.PI*2,{sin:sn,cos:_n}=Math;function b_(i){let e=[],t=[],n=[],s=[],r=vt(5337+i*776),o=0,l=0,h=0,c=0,u=(y,d,m,x,b)=>(e.push(y,d,m),t.push(x,b),x===1||x===2?n.push(y-h,m-c):n.push(o,l),e.length/3-1);function f(y,d){for(let m=0;m<=y;m++){let x=d(m/y);m>0&&s.push(x-3,x-2,x-1,x-1,x-2,x)}}function a(y,d,m,x,b,_,w,M,g,S=3){return(i===0||i===4)&&(o=y,l=m),f(S,T=>{let A=sn(b),E=_n(b),I=w*(T*.42+.58*T*T),R=_*(.52+.49*sn(T*3.71))*(1-.98*T**4),C=d+T*x+M*sn(T*Math.PI),P=g*(.38+.74*T);return u(y+E*I+A*R,C,m+A*I-E*R,0,P*1.16),u(y+E*I-A*R,C,m+A*I+E*R,0,P)})}function p(y,d,m,x,b=1){o=l=0;for(let _=0;_<2;_++)f(3,w=>{let M=_?x:0,g=_?0:x,S=b*(.59+w*.34),T=-.049+(d+.049)*w;return u(y*w*w-M,T,m*w*w-g,0,S),u(y*w*w+M,T,m*w*w+g,0,S)})}if(i===0||i===4){let y=i===4;for(let d=0;d<(y?21:19);d++){let m=r()*No,x=.08+r()*.14,b=r(),_=y?.47+.78*b:.158+.253*b;a(x*_n(m),-.031,x*sn(m),_,m+.71*r(),y?.015:.011+.009*r(),.113+_*(.27+r()*.57),.04+.076*r(),.91+r()*.31,y?5:3)}if(y)for(let d=0;d<4;d++){let m=2.39*d,x=.32*_n(m),b=.32*sn(m),_=.72+r()*.64;p(x,_,b,.006);let w=.17+.15*r();for(let M=0;M<6;M++){let g=No*M/6,S=No*(M+1)/6;f(4,T=>{let A=.021*(.14+sn(T*Math.PI)**.49),E=x+T*.041,I=_+w*T,R=b+T*.023;return u(E+_n(g)*A,I,R+sn(g)*A,3,.81+.24*_n(g)),u(E+_n(S)*A,I,R+sn(S)*A,3,.81+.24*_n(S))})}}}else{let y=i===3,d=y?.815:.537,m=.075+(r()-.5)*.2,x=.101-r()*.237;p(m,d,x,.0038,.89);for(let b=0;b<6;b++){let _=.15+b*.097,w=b*2.39;a(_*_*m,d*_,_*_*x,.044+.091*r(),w,.012+.015*r(),.069+r()*.104,.044,.87+.19*r())}if(y)for(let b=0;b<46;b++){let _=b/45,w=b*2.4+.39*r(),M=.58+.41*(1-_),g=(.019+.013*r())*M,S=d-.294+_*.298,T=m*(S/d)**2,A=x*(S/d)**2;h=T,c=A;let E=u(T,S,A,1,.48);for(let I=0;I<6;I++){let R=No*I/5,C=g*(1.12+.48*_n(R)),P=u(T+_n(w)*C+sn(w)*g*_n(R)*.88,S+.7*g+g*sn(R)*.88,A+sn(w)*C-_n(w)*g*_n(R)*.88,1,.76+.4*_+.12*sn(R));I&&s.push(E,P-1,P)}}else{let b=i===1,_=b?.059:.046,w=b?8:12;h=m,c=x;let M=(S,T,A,E,I)=>u(m+S,d+T+.31*S+.29*A,x+A,E,I),g=M(0,.014,0,2,1.16);for(let S=0;S<w;S++){let T=No*S/w,A=_*(.83+.28*r()),E=(b?.22:.11)+.4*r(),I=.88+.22*r(),R=(k,K,te)=>{let oe=A*k,se=A*K*(b?.53:.346);return M(_n(T)*oe-sn(T)*se,A*E*k**1.76+.008*K*K,sn(T)*oe+_n(T)*se,1,I*te)},C=R(0,0,.43),P=R(.52,-.71,.9),F=R(.62,0,.97),N=R(.54,.66,.92),O=R(.924,-.48,1.09),D=R(1.01,0,1.12),B=R(.91,.47,1.09);s.push(C,P,F,F,N,C,F,P,O,F,O,D,F,D,B,F,B,N);let q=M(.014*_n(T),.006,.014*sn(T),2,.81),G=T+No/w,j=M(.014*_n(G),.006,.014*sn(G),2,.83);s.push(g,q,j)}}}let v=new kt;return v.setAttribute("position",new rt(e,3)),v.setAttribute("petal",new rt(t,2)),v.setAttribute("hinge",new rt(n,2)),v.setIndex(s),v.computeVertexNormals(),v}var w_=`
${kn}
${Jn}
${Qi}
attribute vec4 root,variant;
attribute vec2 petal,hinge;
uniform float uTime;
${Mo}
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
  bend+=weatherSurface.z*(.283+.993*bend);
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
  albedo*=1.-.076*weatherSurface.x;
  if(weatherSurface.y>0.){
    float cap=smoothstep(.09,.77,abs(N.y))*(1.-.41*cover)*smoothstep(.019,.28,y);
    albedo=mix(albedo,vec3(.804,.903,1.),weatherSurface.y*cap*(flowerHead?.49:.92));
  }
  vec3 illum=skyFill*vec3(.256,.314,.464)+keyLight*light*glow*vec3(1.27,1.146,.816);
  pigment=albedo*petal.y*mix(petal.y,1.,.46*(1.-step(.5,petal.x)))*illum*(.91+.19*variant.x)*(1.-gust*.16)*(1.-.13*touch.z);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,M_=`varying vec3 pigment;
void main(){gl_FragColor=vec4(pigment,1.);}`,Mi=6,y0=416;function S_(){let i=new Float32Array(y0*7),e=0;return{push(t,n,s,r,o,l,h){i[e++]=t,i[e++]=n,i[e++]=s,i[e++]=r,i[e++]=o,i[e++]=l,i[e++]=h},finish(){let t=i.slice(0,e);return e=0,t}}}function T_(i,e,t,n){let s=vt(Math.imul(e,2269958457)^Math.imul(t,2851823201));for(let r=0;r<y0;r++){let o=Mi*(e+s()),l=Mi*(t+s()),h=i.height(o,l);if(h<-.38||h>714)continue;let c=i.slope(o,l);if(c>.85)continue;let u=i.forest(o,l);if(s()<u*.58)continue;let f=.51+.253*sn(o*1.21+l*.51)+.224*_n(l*1.67-o*.36),a=i.shade(o,l)*(1-.38*u);if(h<1.06&&h<.46+.21*sn(o*.67+l*.41)+.12*sn(l*.94+o*.13)+.26){let m=.58+.23*_n(o*.813+l*.338)+.12*sn(l*.53);h>.142&&s()<X(.12,.71,h)*.37&&n[0].push(o,h,l,.46+.43*s(),s(),a,0),m>.62&&s()<.028+.14*f&&n[4].push(o,h-.06,l,.55+.46*s()+.236*f,s(),a,0);continue}let p=i.flower(o,l),v=(.57+.54*s()+.31*f)*(1-.47*X(.2,.89,c));if(s()<.85&&n[0].push(o,h,l,v,s(),a,0),s()>.79*p+.027)continue;let y=s()<.13?s():i.flowerHue(o,l),d=y<.28&&s()<.67?3:s()<.53?1:2;n[d].push(o,h,l,v,s(),a,y)}return n.map(r=>r.finish())}function _0(i,e,t){let n=Array.from({length:5},S_),s=t.observer={value:new V},r=new Ke({uniforms:t,side:gt,vertexShader:w_,fragmentShader:M_}),o=[0,1,2,3,4].map(f=>{let a=b_(f),p=[24600,7200,7200,7200,4200][f],v=new Sn(new Float32Array(8*p),8);v.setUsage(Pi),a.setAttribute("root",new Xt(v,4,0)),a.setAttribute("variant",new Xt(v,4,4)),a.instanceCount=0;let y=new Je(a,r);return y.layers.enable(5),y.name=["\u8349\u53F6","\u79CB\u82F1","\u96CF\u83CA","\u7FE0\u96C0","\u9999\u84B2"][f],y.frustumCulled=!1,y.visible=!1,i.add(y),{m:y,geo:a,staging:new Float32Array(8*p),capacity:p,id:f,visibility:rs(i,y,v)}}),l=new Map,h=new V(1e8,1e8,1e8),c=-1;function u(f,a){if(s.value.copy(f.position),h.distanceToSquared(f.position)<7.5&&c===a)return;h.copy(f.position),c=a;let p=yf[a],{x:v,y,z:d}=h,m=Math.floor(v/Mi),x=Math.floor(d/Mi),b=[];if(y<775){let _=p+Mi+3,w=Math.ceil(_/Mi);for(let M=m-w;M<=m+w;M++)for(let g=x-w;g<=x+w;g++){let S=(M+.5)*Mi,T=(g+.5)*Mi,A=(S-v)**2+(e.height(S,T)-y)**2+(T-d)**2;if(A>_**2)continue;let E=M*1e5+g,I=l.get(E);I||(I={i:M,j:g,patch:T_(e,M,g,n)},l.set(E,I)),b.push([A,I])}}b.sort((_,w)=>_[0]-w[0]),i.userData.inGrass=!1;for(let{staging:_,visibility:w,id:M,capacity:g}of o){let S=w.reset(),T=p*(M===4?1.07:M===3?.58:M===0?1:.709),A=0;for(let[E,I]of b){if(E>(T+7.3)**2)break;let R=I.patch[M],C=A,P=1/0,F=-1/0;for(let N=0;N<R.length&&A<g;N+=7){if((v-R[N])**2+(y-R[N+1])**2+(d-R[N+2])**2>(T+3.2)**2)continue;let O=8*A++;for(let D=0;D<7;D++)_[O+D]=R[N+D];_[O+7]=T,P=Math.min(P,R[N+1]),F=Math.max(F,R[N+1])}if(A>C){let N=I.i*Mi,O=I.j*Mi,D=M===4?2.73:1.83,B=new tn(new V(N-D,P-.54,O-D),new V(N+Mi+D,F+D,O+Mi+D));S.push({box:B,points:_.subarray(C*8,A*8)})}}A&&(i.userData.inGrass=!0)}for(let[_,{i:w,j:M}]of l)(Math.abs(m-w)>5||Math.abs(x-M)>5||!b.length)&&l.delete(_)}return{update:u,dispose(){l.clear();for(let{m:f,geo:a,visibility:p}of o)p.dispose(),i.remove(f),a.dispose();r.dispose()}}}var A_=`
${bi}
${Jn}
${Qi}
${kn}
uniform float uTime, uField, uBlades;
uniform sampler2D treeCover,relief;
${Mo}
uniform highp sampler2D fieldPoints;
attribute vec2 page;
varying vec2 vUv;
varying vec3 vColor;
varying vec4 vFx;
varying float vDist;
varying vec3 vAtmosphere;
void main(){
  int index=gl_InstanceID % ${ki};
  if(index>=int(page.y)){gl_Position=vec4(2.,2.,2.,1.);return;}
  int at=2*(int(page.x)*${ki}+index),width=textureSize(fieldPoints,0).x;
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
    wind+=weatherSurface.z*(.84+.97*wind);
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
    if(weatherSurface.y>0.){
      float ambient=.58+.32*dot(vColor,vec3(.24,.54,.22));
      vColor=mix(vColor,ambient*vec3(.85,.914,.99),weatherSurface.y*.86);
    }
  #endif
  vec4 mv=viewMatrix*vec4(p,1.);
  vDist=max(0.,-mv.z);
  vec4 fog=airPath(-normalize(toward),dist,p.y);
  vAtmosphere=fog.rgb*fog.a;
  vColor*=pow(surfaceLight,vec3(.45455))*sqrt(1.-fog.a);
  gl_Position=projectionMatrix*mv;
}
`,E_=`
uniform vec4 weatherSurface;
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
      if(weatherSurface.y>0.){
        float dust=mix(.31+.69*smoothstep(.113,.76,vUv.y),.85,vFx.w);
        float green=smoothstep(-.094,.16,rgb.g-rgb.b);
        rgb=mix(rgb,vec3(.815,.929,1.)*(.70+.37*rgb.g),weatherSurface.y*dust*(.47+.46*green));
      }
      outColor=rgb*vColor*(1.-weatherSurface.x*.054);
    gl_FragColor=vec4(pow(max(vec3(.0),outColor),vec3(2.2))+vAtmosphere,1.);
  #include <colorspace_fragment>
}
`;function C_(i,e,t){let n=new Mt,s=new kt;s.setIndex(n.getIndex());for(let u in n.attributes)s.setAttribute(u,n.attributes[u]);let r=Ds.reduce((u,[f,,a])=>u+(2*Math.ceil(a*Math.max(..._f)/f)+3)**2,0),o=p0(t,r);e.uniforms.fieldPoints={value:o.texture};let l=new Sn(new Float32Array(o.pages*2),2,ki);l.setUsage(Pi),s.setAttribute("page",new Xt(l,2,0)),s.instanceCount=0;let h=new Je(s,e);h.name="\u8349\u7538",h.frustumCulled=!1,i.add(h);let c=rs(i,h,l);return{capacity:t*8,publish:o.publish,reset:c.reset,dispose(){o.dispose(),c.dispose(),i.remove(h),s.dispose()}}}var _f=[.69,.94,1.11],Ds=[[12,30,33,0],[12,25,42,1],[24,14,103,3],[24,18,202,4],[48,19,350,5]];function b0(i,e,t,n,s){let[r,o,,l]=Ds[e],h=vt(Math.imul(t,3272800465)^Math.imul(n,2602814467)^Math.imul(l,998201)),c=0,u=1/0,f=-1/0,a=0,p=l===0||l===3,v=[.76,.75,0,1.14,1.31,3.68][l],y=l===1?.029:l===4?.009:0;for(let x=0;x<o*o;x++){let b=(t+(x%o+h())/o)*r,_=(n+((x/o|0)+h())/o)*r,w=i.height(b,_);if(w<.27+h()*.53||w>725)continue;let M=i.flower(b,_,w);if(!p&&h()>M*.97+y)continue;let g=i.forest(b,_,w);if(h()<g*.69||i.slope(b,_)>(l>=3?.52:.72))continue;let S=.85+.1*Math.sin(b*.41+_*.648)+.06*Math.cos(_*.143-b*.6),T=v*(.66+h()*.86)*S*(w<2.1?.31+.69*Math.min(1,w/1.72):1),A=i.shade(b,_)*(1-.48*g),E=p?M:h()<(l>=4?.091:.146)?h():i.flowerHue(b,_)+.146*(l>=4?1:.62)*(h()-.5)+.057*Math.cos(.18*b+.394*_+Math.sin(_*.119)*1.76);u=Math.min(u,w),f=Math.max(f,w),a=Math.max(a,T),s[c++]=b,s[c++]=w,s[c++]=_,s[c++]=T,s[c++]=h(),s[c++]=A,s[c++]=l,s[c++]=E}let d=1.5+a*(l===5?1.55:6.8),m=new tn(new V(t*r-d,u-d,n*r-d),new V((t+1)*r+d,f+d,(n+1)*r+d));return{i:t,j:n,box:m,plants:s.slice(0,c),points:null,live:!1}}function w0(i,e){let t=Ya(e),n=i.userData.wind,s=new en(e.assets["flora.webp"]);s.anisotropy=4,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r={...Eo(i).uniforms,...i.userData.weather,uTime:{value:0},uAtlas:{value:s},uField:{value:1},uBlades:{value:0},treeCover:{value:t.texture},relief:{value:i.userData.relief},...n.plants},o=v0(i,e,t),l=_0(i,e,r),h=x0(i,e,r),c=new Ke({uniforms:r,defines:{HERBS:1},vertexShader:A_,fragmentShader:E_,side:gt}),u=C_(i,c,25e4),f=new Float32Array(8*Math.max(...Ds.map(([,g])=>g*g))),a=Ds.map(()=>new Map),p=1e8,v=1e8,y=1e8,d=-1,m=null;function*x([,g,S,T],A,E){let I=T<0?e.ground(g,S)-T:T,R=0;for(let C=0;C<Ds.length;C++){let[P,,F]=Ds[C],N=F*_f[A]+P*.8+28,O=Math.ceil(N/P),D=Math.floor(g/P),B=Math.floor(S/P);for(let q=D-O;q<=D+O;q++)for(let G=B-O;G<=B+O;G++){let j=q*1e5+G;if(a[C].has(j))continue;let k=(q+.5)*P,K=(G+.5)*P;if((k-g)**2+(K-S)**2+(e.height(k,K)-I)**2>N**2)continue;let te=b0(e,C,q,G,f);if(R+=te.plants.length,R>u.capacity)return;E[C].set(j,te),yield}}}function b(g,S){if(!g){m=null;return}if(g!==m?.point||S!==m.quality){let A=Ds.map(()=>new Map);m={point:g,quality:S,tiles:A,batch:x(g,S,A)}}let T=performance.now();for(;m.batch&&performance.now()-T<4;)m.batch.next().done&&(m.batch=null)}function _(g,S,T){let A=0,E=u.reset();for(let I=0;I<Ds.length;I++){let[R,,C]=Ds[I],P=C*r.uField.value,F=Math.ceil(P/R)+1,N=a[I],O=Math.floor(g/R),D=Math.floor(T/R),B=P+R*.8+10;for(let q=O-F;q<=O+F;q++)for(let G=D-F;G<=D+F;G++){let j=(q+.5)*R,k=(G+.5)*R;if((j-g)**2+(k-T)**2+(e.height(j,k)-S)**2>B**2)continue;let K=q*1e5+G,te=N.get(K);if(te||(te=m?.tiles[I].get(K)??b0(e,I,q,G,f),N.set(K,te)),A+te.plants.length>u.capacity)break;te.plants.length&&E.push(te),A+=te.plants.length}for(let[q,G]of N)(Math.abs(O-G.i)>F+1||Math.abs(D-G.j)>F+1)&&N.delete(q)}u.publish(E)}function w(g,S,T,A=2){r.uTime.value=g,o.update(g,T,A),l.update(T,A),r.uBlades.value=yf[A],r.uField.value=_f[A],h.update(T,A);let{x:E,y:I,z:R}=T.position;((E-p)**2+(R-v)**2+(I-y)**2>64||A!==d)&&(_(E,I,R),p=E,y=I,v=R,d=A)}function M(){m=null,o.dispose(),l.dispose(),h.dispose(),u.dispose(),n.dispose(),c.dispose(),s.dispose(),a.forEach(g=>g.clear())}return{update:w,dispose:M,preview:b,prepare:o.prepare.bind(o)}}var Fr=[0,187,324,513,598,719,831,862,1082,1163,1412,1572,1625,1800].map(i=>i/30),M0=[24.62,30.68];var Dr=()=>new V;function S0(i){let e=0;for(;e<Fr.length-2&&Fr[e+1]<=i+1e-6;)e++;return e}function T0(i,e,t,n){let s=i.film,r=S0(s),o=X(Fr[r],Fr[r+1],s),l=2.7+.36*Math.cos(s),h=.16+.34*Math.sin(s*1.13),c=-1.8-1.1*Math.cos(s*.74);switch(r){case 0:l=1.55+o*3.8,h=.12-.8*o,c=-.9-2.1*o;break;case 1:l=4.23+.55*o,h=-.513-.36*o,c=-1.87-1.74*o;break;case 2:l=2.78+2*o,h=-.8,c=-3-1.4*o;break;case 3:l=2.32,h=-.135,c=-3.49;break;case 4:l=1.8,h=-1.49,c=-5.44;break;case 5:l=2+1.7*o,h=.13-.63*o,c=-1-.2*o;break;case 6:l=3.48,h=-.26,c=-1.28;break;case 7:l=2.3+7*o,h=-1-3.8*o,c=-2-7.3*o;break;case 8:l=3.11,h=-2.8,c=-10;break;case 9:l=1.03,h=-.35-.53*o,c=-1.99-.66*o;break;case 10:l=3.4+o*1.2,h=-.56-o,c=-3.6-o*6.3;break;case 11:l=2.17-.08*o,h=-.19-o*.09,c=-1.22;break;case 12:l=1.75+o*.17,h=-.61-.42*o,c=-2.49-1.84*o;break}e.copy(i.p).addScaledVector(t,l).addScaledVector(n,c*Math.cos(i.glide)),e.y+=h+c*Math.sin(i.glide)}function A0(i,e,t,n,s,r,o){let l=Dr(),h=Dr(),c=Dr(),u=Dr(),f=Dr(),a=Dr(),p=Dr().set(0,0,-1),v=new mn;function y(d,m){return d.portraitCenter?d.portraitCenter(m):d.root.localToWorld(m.set(0,1.1,-.72))}return function(m){let x=m.film,b=m.p,_=S0(x),w=x-Fr[_],M=ze(w/(Fr[_+1]-Fr[_])),g=M*M*(3-2*M);h.copy(o).multiplyScalar(Math.cos(m.glide)),h.y=Math.sin(m.glide),l.crossVectors(r,h),y(i,c),y(e,u);let S=0,T=0,A=0,E=42,I=0,R=0,C=(D,B,q,G,j=0,k=0)=>{n.copy(D).addScaledVector(r,B).addScaledVector(l,q).addScaledVector(h,G),s.copy(D),S=j,T=k},P=(D,B,q,G=0,j=0)=>{f.copy(b),f.y+=1,C(f,D,B,q,G,j)};switch(_){case 0:{let D=X(.04,1.956,w),B=X(1.3,6.62,w);P(1.41+2.8*B,1.16+5.3*(1-D)+7.1*B,-2.57-33*B,-.24+.39*B,-2.8*(1-D)+.26*D-.32*B),E=51+5*D-12*B,A=.029-.111*B;break}case 1:C(u,1.01+.08*g,-.049-.04*g,.027-.396*X(2.545,4.63,w),-.28-.076*g,-.09+.034*g),A=-.034+.062*g,E=25.8,I=.51;break;case 2:P(.74-5.9*g,2.319+7.92*g,-5.964-54*g,-.24+.13*g,.43-.42*g),E=47-6*g,A=-.381+.221*g;break;case 3:{let D=X(.22,1.2,w),B=X(1.47,2.77,w);f.lerpVectors(c,u,D),C(f,-.195+.125*D,.09-.11*D-.24*B,1.12+1.98*D-2.36*B,.46-.59*D-.26*B,-.04+.18*D+1.24*B),E=28+6*D,A=.134-.26*g,I=.78-.3*D;break}case 4:{n.set(232-M*1,1.27+.14*g,542-228*M),s.copy(b),S=-.565+1.736*M,T=.416+.076*g,E=23.1;break}case 5:{let D=X(.05,1.55,w);P(.52+g*2.26,1.41+.44*D+1.7*g,-2.21-2.11*D-5.88*g,-.32+.113*g,-.88*(1-D)+.21*D+.59*Math.sin(D*3.14)),E=54+3.4*Math.sin(g*Math.PI),A=-.12+.22*g,R=.72;break}case 6:C(u,-.975,-.058,.27+.07*g,.213,-.21+.1*g),E=26,A=-.038,I=.72;break;case 7:{let D=X(1.25,7.79,w),B=X(.6,3.9,w);P(3.4-15*D,6.45-5.33*B+19*D,-9-101*D,-.23+.21*B,-.024+.23*B-.2*D),E=52-12*D,A=.29-.38*g,R=.86;break}case 8:P(113+31*g,49+18*g,-39+24*g,-.89+1.78*M,-.74+1.21*M),E=31,A=.096;break;case 9:{let D=X(0,2.17,w),B=X(.17,2.71,w),q=X(.3,4.67,w),G=-.42+2.22*B+.17*Math.sin(g*6.28),j=.91+2.55*D+2.52*q;C(c,Math.sin(G)*j,.017+.21*D-.31*g,Math.cos(G)*j,-.06+.49*D-.21*g,.064+.25*D+.076*g),E=27.5+11.6*D,A=.17-.27*D+.095*g,I=.77-.57*D-.2*q;break}case 10:P(6.51-3.29*g,-1.43+.62*g,-2.04+2.28*g,.35-.2*g,.24-.18*g),E=36-4.4*g,A=.166-.11*g;break;case 11:C(c,-.336+.033*g,-.026-.017*g,.692-.041*g,.307+.07*g,.053-.121*g),E=27.3,A=-.134+.079*g,I=.8;break;case 12:P(-.61+15.4*g,-2.08+7.31*X(.47,5.59,w),4.7+8.7*g-9.51*X(1.64,6.1,w),.2-.194*g,.106+.11*g),E=45+4*g,A=.015-.152*g;break}let F=t.aspect,N=Math.tan(E*Math.PI/360),O=Math.min(1.14,N*Math.max(1,2.238/F));return a.set(S*Math.min(2.238*N,O*F),T*N,-1).normalize(),v.setFromUnitVectors(a,p),m.focusDistance=n.distanceTo(s),m.aperture=I,m.impact=R,m.shot=_,[Math.atan(O)*360/Math.PI,A,v]}}var bf=Object.freeze({capacity:100,drain:6,recovery:11,quiet:.43,resume:22,launch:2.4});function E0(i,e,t){let n=bf;if(t<=0)return!!i.takeoff;e||(i.resting=!1),i.resting&&i.spirit>=n.resume&&(i.resting=!1);let s=e&&i.spirit>1e-6&&!i.resting;if(s)!i.pressing&&i.takeoff===0&&(i.burst=0,i.impulse=ze(i.spirit/n.launch),i.spirit=Math.max(0,i.spirit-n.launch),i.launches++,i.launchPoint.copy(i.p)),i.rest=0,i.spirit=Math.max(0,i.spirit-t*n.drain),i.spirit<1e-6&&(i.spirit=0,i.resting=!0);else{let r=Math.min(t,Math.max(0,i.rest+t-n.quiet));i.rest+=t,i.spirit=Math.min(n.capacity,i.spirit+r*n.recovery),e&&i.spirit<1e-6&&(i.resting=!0)}return i.pressing=e,i.takeoff=+s,s}function wf(i){return 1-X(.064,.434,i)}var Fs=.7;function ph(i,e,t,n){let s=36+24*i,r=152+45*i,o=.3*X(.137,.434,t);return Fs*(s+e*(r*(1-o)-s)+(114+33*i)*wf(t)*n)}function C0(){let i=0,e=0,t=0,n=0,s=0,r=0,o={target:null,progress:1,choose:c,next:h,scrub:l,advance:u};function l(f,a){f.hour=xi(a),o.target=null,o.progress=1,r=0}function h(f){return c(f,Jc(o.target??f.hour),!0)}function c(f,a,p=!1){if(o.target===a)return a;let v=o.target!==null;return i=f.hour,e=xi(a-i),!p&&e>12&&(e-=24),Math.abs(e)<1e-5?(l(f,a),a):(t=2.32+.96*Math.sqrt(Math.abs(e))+.116*Math.abs(e),s=v?r:0,n=0,o.target=a,o.progress=0,a)}function u(f,a,p){if(!(a<=0)){if(o.target!==null){if(n+=a,n<t){let v=o.progress=n/t,y=1-v;f.hour=xi(i+v*v*(3-2*v)*e+s*n*y*y),r=6*v*y*e/t+s*y*(1-3*v);return}a=n-t,l(f,o.target)}p&&f.timeFlow&&(f.hour=xi(f.hour+a*tm*f.timeRate))}}return o}var Oi=Object.freeze([{name:"\u6674\u5929",icon:"sun",cover:0},{name:"\u591A\u4E91",icon:"cloudy",cover:.264},{name:"\u5C71\u96E8",icon:"rain",cover:1},{name:"\u98DE\u96EA",icon:"snow",cover:.91}]),mh=5.6,R_=i=>i*i*i*(10+i*(6*i-15)),Mf=(i,e,t,n)=>Math.abs(i-e)<1e-4?e:i+(e-i)*-Math.expm1(-n/t);function R0(){let i=new Float64Array(Oi.length),e=[],t=0,n=0,s=0,r={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:i,restore:l,choose:h,advance:c};function o(u){return Number.isInteger(u)&&u>=0&&u<Oi.length}function l(u=0){e.length=0,n=r.time=s=0,t=r.index=o(u)?u:0,r.progress=1,i.fill(0),i[t]=1,c(0,0),r.frost=r.snow,s=r.wet=r.rain}function h(u=(r.index+1)%Oi.length){if(!o(u)||u===r.index)return!1;let f=e.at(-1);return f&&f.start===n?(f.to=u,f.from===u&&e.pop()):e.push({from:r.index,to:u,start:n}),r.index=u,r.progress=e.length?(n-e.at(-1).start)/mh:1,!0}function c(u,f,a=!0){if(a?r.time+=u:e.length||(u=0),e.length){for(n+=Math.max(0,u);e.length&&n-e[0].start>=mh-1e-9;)t=e.shift().to;i.fill(0),i[t]=1;for(let d of e){let m=R_((n-d.start)/mh);i[d.from]-=m,i[d.to]+=m}r.progress=e.length?(n-e.at(-1).start)/mh:1}let p=1-X(1320,1720,f);r.cover=i[1]*Oi[1].cover+i[2]+i[3]*Oi[3].cover,r.shade=r.cover*(1-X(1330,1940,f));let v=X(.12,.96,i[2]),y=X(.09,.95,i[3]);if(r.rain=p*v,r.snow=(1-X(1500,1810,f))*y,u>0){r.frost=Mf(r.frost,y,y>r.frost?2.45:2.57-1.7*v,u);let d=.46*Math.max(0,r.frost-y);r.wet=Mf(r.wet,Math.max(d,v),v>r.wet?.76:2.08,u),s=Mf(s,v,v>s?.93:10.5-9.1*y,u)}r.bow=X(.12,.81,s)*(1-X(.12,.73,r.cover))*(1-X(576,1220,f)),r.wind=(.32*i[1]+v+.47*y)*(.79+.14*Math.sin(.83*r.time)+.07*Math.sin(1.62*r.time))}return l(),r}function I0(i,e){if(i<21){let t=e?Math.floor(2*i)*.5+.25:i;return En(t)-.0245}if(i<32.99){let t=(i-jt-4.54)/.46;return e?t<-.45?nn-.0115:nn-.151-.183*ze(Math.round(t),0,6):nn-.0115-.183*ze(t+.76,0,6.76)}return 0}function Za(i,e){if(!xn(i,e))return!1;let t=$t(i,e),n=Math.abs(An(i,e));return t>=-32&&t<=32.99&&n<=(t<21?2.92:2.72)}function P0(i){let e=i.height||i.ground,t=new Map;function n(f,a){let p=Math.floor(f/6),v=Math.floor(a/6),y=p+":"+v,d=t.get(y),m=i.solidRevision||0;if(d&&d.version===m)return d.items;t.size>70&&t.clear();let x=[],b=6*p+3,_=6*v+3;function w(M,g,S,T,A,E,I){let R=Math.max(S,T)+5.9;Math.abs(M-b)>R||Math.abs(g-_)>R||x.push({x:M,z:g,rx:S,rz:T,c:Math.cos(A),s:Math.sin(A),base:E,top:I})}return i.trunks?.(b,_,w),i.stones?.(b,_,w),t.set(y,{version:m,items:x}),x}function s(f,a,p=!1){let v=e(f,a);return Za(f,a)?Math.max(v,I0($t(f,a),p)):v}function r(f,a,p=.27,v=.72){let y=s(f,a);if(y<.215)return!1;if(xn(f,a)){let d=$t(f,a),m=Math.abs(An(f,a));if(d>-32-p&&d<32.99+p){let x=d<21?2.15:2.4;if(m>x-p*.65&&m<3.36+p||Math.abs(d-jt)<4.61+p&&m>2.13-p*.65&&m<4.56+p||d>28&&m>2.2&&m<3.1)return!1}}if(!Za(f,a)){let d=e(f+.37,a)-e(f-.37,a),m=e(f,a+.37)-e(f,a-.37);if(d*d+m*m>(v*.74)**2)return!1}for(let d of n(f,a)){if(y>d.top-.127||y+1.89<d.base)continue;let m=f-d.x,x=a-d.z,b=(m*d.c+x*d.s)/(d.rx+p),_=(x*d.c-m*d.s)/(d.rz+p);if(b*b+_*_<1)return!1}return!0}function o(f,a,p=.43){if(!r(f,a,p,.615)||xn(f,a)&&Math.abs($t(f,a)-jt)<6.4&&Math.abs(An(f,a))<6.8)return!1;let v=s(f,a);for(let y=0;y<4;y++){let d=f+(y===0?p:y===2?-p:0),m=a+(y===1?p:y===3?-p:0);if(Math.abs(s(d,m)-v)>.33||s(d,m)<.24)return!1}return!0}function l(f,a,p,v=468,y=.45){if(o(f,a,y))return{x:f,z:a,y:s(f,a)};let d=null,m=1/0;for(let x=.86;x<=v&&x<m;x+=Math.max(.89,x*.116)){let b=Math.min(68,Math.ceil(7+x*2));for(let _=0;_<b;_++){let w=(_+x%1*.42)*Math.PI*2/b,M=f+x*Math.sin(p+w),g=a-x*Math.cos(p+w);if(!o(M,g,y))continue;let S=i.forest?.(M,g)||0,T=x*(1+.22*(1-Math.cos(w)))+S*Math.min(20,2+x*.33);T>=m||(m=T,d={x:M,y:s(M,g),z:g})}}return d}function h(f,a,p){let v=Math.hypot(a,p);if(v<1e-8)return!0;let y=(d,m)=>{let x=s(d,m);return Math.abs(x-f.y)>.034+v*.92||!r(d,m)?!1:(f.set(d,x,m),!0)};if(y(f.x+a,f.z+p))return!0;for(let d of[.51,-.51,.99,-.99,1.34,-1.34]){let m=Math.cos(d),x=Math.sin(d);if(y(f.x+m*(a*m-p*x),f.z+m*(a*x+p*m)))return!0}return!1}function c(f,a,p){if(Za(f,a)){let _=$t(f,a),w=Math.sin(p),M=Math.cos(p),g=S=>{let T=f+w*S,A=a-M*S;return I0($t(T,A),!0)>e(T,A)+.015};if((_<21.217||_>29.46)&&(g(0)||g(-.069)||g(.176))){let S=_<21.217?.5:.46,T=_<21.217?0:jt+4.31,A=_+.055*Math.sin(p-vn),E=(Math.floor((A-T)/S)+.5)*S+T,I=ze(A,E-.077,E+.077)-A;f+=Math.cos(vn)*I,a+=Math.sin(vn)*I}}let v=s(f,a,!0),y=Math.sin(p),d=Math.cos(p),m=Za(f,a)&&v>e(f,a)+.02,x=m?0:Math.atan2(e(f+.101*y,a-.101*d)-e(f-.101*y,a+.101*d),.202),b=m?0:Math.atan2((e(f+.09*d,a+.09*y)-e(f-.09*d,a-.09*y))*Math.cos(x),.18);return{x:f,y:v,z:a,yaw:p,pitch:ze(x,-.58,.58),roll:ze(b,-.56,.56),stone:m}}function u(f,a){if(!Za(f,a)||s(f,a)<e(f,a)+.025)return!1;let p=$t(f,a);return p<22.482||p>28.095}return{ground:s,find:l,room:o,contact:c,stride:h,valid:r,stairs:u}}var{sin:Bi,cos:ar,PI:gh,hypot:ko,abs:zs,max:Ns,min:or}=Math,On=(i,e,t)=>i+(e-i)*t,vh=(i,e)=>Math.atan2(Bi(e-i),ar(e-i)),Sf=i=>({sign:i,source:null,goal:null,free:!1,age:0,span:1,x:0,y:0,z:0,yaw:0,pitch:0,roll:0,rollOff:0,lift:0,stone:!1});function Tf(i,e=!1){let t=[Sf(-1),Sf(1)],n={feet:t,beat:0,walk:0,run:0,pace:0,weight:0,impact:0,bow:0,steps:0,stepSide:1,stone:!1,turn:0,descent:0,hurry:!1,slow:!1,phase:"air"},s=0,r=0,o=!1,l=!1,h=0,c=(d,m,x,b=x.sign*(e?-.047:.052),_=.1)=>{let w=_*x.sign,M=Bi(m),g=ar(m),S=i.contact(d.x+w*g+b*M,d.z+w*M-b*g,m+x.sign*.071);return zs(S.y-d.y)>.34&&zs(b)<.11?i.contact(d.x,d.z,m):S};function u(d,m){for(let x of t)Object.assign(x,Sf(x.sign),c(d,m,x));n.x=s=d.x,n.y=d.y,n.z=r=d.z,n.yaw=m,o=!0,l=!0,h=0,n.beat=n.walk=n.pace=n.run=n.turn=n.descent=0,n.hurry=!1}function f(d){let{x:m,y:x,z:b,yaw:_,pitch:w,roll:M,stone:g}=d;d.source={x:m,y:x,z:b,yaw:_,pitch:w,roll:M,stone:g,turn:0,push:d.rollOff},d.free=!0}function a(d,m,x,b){let _=d.source,w=X(0,1,m);d.goal=x;let M=!!(_.stone||x.stone||d.stone),g=Bi(gh*m);_.down??=M?X(.017,.14,_.y-x.y):0;let S=_.down,T=On(w-.052*n.run*g*g,X(0,.899,m),S);d.x=On(_.x,x.x,T),d.z=On(_.z,x.z,T);let A=M?X(.017,.17,x.y-_.y):0,E=X(.53-.39*X(.29,.79,_.y-x.y),1,m),I=On(_.y,x.y,On(On(w,X(0,.48,m),A),E,S)),R=i.ground(d.x,d.z,!0),C=Bi(gh*(1-(1-m)**(1.48+n.run*.43))),P=Bi(gh*ze((m-.354)/.646)),F=C*C*b+g*g*((M?.098:.21*zs(x.y-_.y))+.066*n.run)+.168*n.run*P*P;if(d.lift=F,d.y=Ns(or(I+F,n.y+.38),R+(M?.013:0)*g),M){let N=Bi(d.yaw),O=ar(d.yaw),D=On(_.pitch,x.pitch,w),B=q=>i.ground(d.x+N*q*ar(D),d.z-O*q*ar(D),!0)-q*Bi(D);d.y=Ns(d.y,B(.177),B(-.065))}_.turn+=vh(_.yaw+_.turn,x.yaw),d.roll=On(_.roll,x.roll,w),d.yaw=_.yaw+_.turn*w,d.pitch=On(_.pitch,x.pitch,w)}function p(d,m){let x=d.yaw+vh(d.yaw,d.goal.yaw);Object.assign(d,d.goal),d.yaw=x,d.free=!1,d.lift=0,m&&(n.steps++,n.stepSide=d.sign,n.stone=d.stone)}function v(d,m,x){if(!t.some(b=>b.free)){let b=null,_=.048;for(let w of t){let M=c(d,m,w),g=ko(w.x-M.x,w.z-M.z);(g>_||zs(vh(w.yaw,M.yaw))>.18)&&(b=w,_=g)}b&&(f(b),b.age=0,b.span=ze(.145+_*.16,.158,.254))}for(let b of t){if(b.rollOff*=Math.exp(-x*22),!b.free)continue;b.age+=x;let _=ze(b.age/b.span);a(b,_,c(d,m,b),b.source.y>d.y+.05?.012:.048),_>=1&&p(b,h<.44)}}function y(d,m,x,b=0){if(o||u(d,m),x<=0)return;let _=d.x-s,w=d.z-r,M=ko(_,w)/x;n.x=s=d.x,n.y=d.y,n.z=r=d.z,n.yaw=m;let g=(j,k,K)=>On(j,k,1-Math.exp(-x*K));n.turn=g(n.turn,ze(b,-1,1),9),n.pace=g(n.pace,M,M>n.pace?16:22);let S=.28*X(1.77,3.24,n.pace)+.72*X(3.24,7.42,n.pace);n.run=S;let T=M>.22||n.pace>.26||zs(b)>.315;if(n.walk=g(n.walk,X(.075,1.35,n.pace),T?14:10),!T){if(h+=x,!l){for(let j of t)j.free&&(f(j),j.age=0,j.span=.17);l=!0}(h<1.12||M>.005||t.some(j=>j.free))&&v(d,m,x);return}if(l||h>0){let j=Bi(m),k=ar(m),K=(t[0].x-t[1].x)*j-(t[0].z-t[1].z)*k,te=t[0].free?0:t[1].free||K>0?1:0;n.beat=te===0?1.475:.475;let oe=t[te],se=t[1-te];oe.free&&(f(oe),oe.leaving=1.475,oe.goal=null),se.free&&(se.goal=i.contact(se.x,se.z,se.yaw),p(se,!1))}h=0,l=!1;let A=Bi(m)*.47,E=ar(m)*.47,I=ze((i.ground(d.x+A,d.z-E)-i.ground(d.x-A,d.z+E))/.53,-1,1),R=zs(I),C=Ns(M,n.pace),P=i.stairs(d.x,d.z)||C>3.7&&i.stairs(d.x+_*.225/x,d.z+w*.225/x);n.descent=g(n.descent,P?X(.06,.61,-I):0,16);let F=X(1.7,3.24,C),N=X(3.24,7.72,C),O=zs(n.turn),D=1.463+.431*or(1.71,C)+.924*F+1.146*N+.51*R+.93*O,B=P?ze(C*(2-X(1.74,2.53,C)),1.97,4.42):D*(e?1.027:1),q=or(1.1,(.8-.218*R+.022*N)*B/Ns(.1,C)),G=.458+(.177+(P?.081*F:0))*I;n.beat=(n.beat+x*B)%2;for(let j=0;j<2;j++){let k=t[j],K=(n.beat+j)%2,te=(d.x-k.x)*Bi(m)-(d.z-k.z)*ar(m),oe=ko(d.x-k.x,d.z-k.z)>.5,se=(te>.451-.116*Ns(0,I)||oe)&&K>.09;if(!(se||K>=q||k.free&&K>.26)){k.free&&p(k,!0);let Se=vh(k.yaw,m+.071*k.sign),Ae=Ns(0,zs(Se)-.39);if(Ae>0&&(k.yaw+=Math.sign(Se)*or(x*8.85,Ae*(1-Math.exp(-x*21))),!k.stone)){let W=i.contact(k.x,k.z,k.yaw);k.pitch=W.pitch,k.roll=W.roll}let H=1-X(0,or(.204,q*.41),K),et=X(q-or(.246,q*.52),q,K);k.rollOff=n.walk*(.146*H-(.301+.215*S)*et);continue}k.free||(f(k),k.leaving=se?K-x*B:Ns(q,K-x*B),k.goal=null);let ne=ze((K-k.leaving)/(2-k.leaving)),Q=(2-K)/B*(1-.43*O),me=or(.62,Q+G*q/B*(1-.43*O)),xe={x:d.x+_/x*me,z:d.z+w/x*me},pe=m+n.turn*or(.24,me*1.12),Te=c(xe,pe,k,0,.088-.025*S),ce=Se=>zs(Se.y-d.y)>.397+.72*Ns(0,ko(Se.x-d.x,Se.z-d.z)-.42)||Se.y<.07;if(ce(Te)&&(Te=c(d,m,k,.11,.086),ce(Te)&&(Te=i.contact(d.x,d.z,m))),k.goal){let Se=k.goal,Ae=ko(Te.x-Se.x,Te.z-Se.z);if(ne>(Se.stone&&P?.6:.898)&&!ce(Se))Te=Se;else if(Ae>x*(4.77+3.78*S)&&ne>.39&&!(Te.stone&&Se.stone)){let H=x*(4.77+3.78*S-(2.87+1.77*S)*X(.49,.87,ne))/Ae;Te=i.contact(On(Se.x,Te.x,H),On(Se.z,Te.z,H),Te.yaw),ce(Te)&&(Te=ce(Se)?i.contact(d.x,d.z,m):Se)}}let Re=d.x+_/x*Q,Me=d.z+w/x*Q,be=ko(Te.x-Re,Te.z-Me),_e=.42-.16*Ns(0,-I)+.23*(1-ne);if(be>_e&&(!Te.stone||be>.506)){let Se=_e/be,Ae=i.contact(On(Re,Te.x,Se),On(Me,Te.z,Se),Te.yaw);ce(Ae)||(Te=Ae)}a(k,ne,Te,.065+.216*S);let ye=n.walk*On(-(.301+.215*S),.146,X(.25,.837,ne))-(.138+.228*S)*Bi(gh*X(.012,.562,ne));k.rollOff=On(k.source.push,ye,X(0,.193,ne))}}return Object.assign(n,{reset:u,tick:y})}var{sin:Us,cos:$a,hypot:lr,abs:cr,min:ks,max:Si,PI:Nr}=Math,xh=(i,e)=>1-Math.exp(-i*e),L0=(i,e)=>Math.atan2(Us(e-i),$a(e-i)),zr=()=>new V,Uo={slow:1.62,walk:3.24,run:7.72},I_={slow:1.334,walk:2.668,run:4.04},yh=[[-50,2420,-.535],[-350,1020,2.581],[348,450,.095],[106,-1449,.334],[-3466,-2408,2.2],null,[...Ts(-12,0),Nr*.5+vn],[2420,1840,-.535]];function D0(i,e,t){let n=P0(i),s=Tf(n),r=Tf(n,!0),{p:o,v:l}=e,h=zr(),c=zr(),u=zr(),f=zr(),a=zr(),p=zr(),v=zr(),y=!1,d=0,m=0,x=0,b=!1,_=0,w=0,M=0,g=0,S=0,T=0,A=0,E=0,I=0,R=0,C=!1,P=0,F="air";e.gait=s,e.escort.gait=r;let N=ce=>e.message?.(ce);function O(ce){s.phase=r.phase=F=ce,ce!=="walk"&&(s.slow=s.hurry=!1),w=0,g=0}function D(){O("air"),C=!1,E=T=0,S=0,s.weight=r.weight=s.impact=r.impact=s.bow=r.bow=0,s.walk=r.walk=s.run=r.run=0}function B(){e.auto=!1,e.skim=0,e.pressing=!1,e.burst=10,e.takeoff=e.pulse=0,e.roll=e.spin=0}function q(){s.reset(o,e.heading),s.weight=1,l.setScalar(0),e.speed=e.glide=e.boost=0,O("walk")}function G(ce,Re,Me,be=580){let _e=n.find(ce,Re,Me,be);return _e?(B(),e.heading=e.look=Me,e.pitch=-.159,e.orbitX=e.orbitY=0,e.recenter=!1,o.set(_e.x,_e.y,_e.z),C=!1,q(),s.impact=0,s.bow=0,!0):!1}function j(){O("touch"),h.copy(o),l.setScalar(0),e.speed=e.glide=0,s.reset(c,e.heading)}function k(ce){B(),h.copy(o),u.copy(l),c.set(ce.x,ce.y,ce.z);let Re=lr(c.x-o.x,c.z-o.z),Me=c.y+1.68-o.y;if(Re<.011&&Me>-.702&&e.speed<3){j();return}O("land"),_=.41+ks(1.1,Math.sqrt(cr(Me)*.008))+Si(cr(Me)/115,Re/44,ks(.61,Re*.061)),M=0;let be=ze(Math.ceil(Re/3),3,120);for(let _e=1;_e<be;_e++){let ye=_e/be,Se=o.x+(c.x-o.x)*ye,Ae=o.z+(c.z-o.z)*ye,H=n.ground(Se,Ae);M=Si(M,(H+1.12-o.y-Me*ye)/Us(Nr*ye))}M=ze(M,0,46+.42*Re)}function K(ce=!1){if(e.film!==null||e.photo||F!=="air")return!1;if(xn(o.x,o.z)&&cr(An(o.x,o.z))<5.5&&o.y<er($t(o.x,o.z)))return ce||N("\u6865\u4E0B\u6C34\u6DF1\u3000\u98DE\u51FA\u6865\u6D1E\u540E\u53EF\u843D\u5730"),!1;let Re=ce?0:.126,Me=n.find(o.x+l.x*Re,o.z+l.z*Re,e.look,ce?1.35:640);return Me?((lr(Me.x-o.x,Me.z-o.z)>7||o.y-Me.y>23)&&N("\u6B63\u5728\u5BFB\u627E\u843D\u811A\u5904\u3000\u518D\u6B21\u6309 Z \u53EF\u53D6\u6D88"),A=0,k(Me),!0):(ce||N("\u9644\u8FD1\u6CA1\u6709\u843D\u811A\u5904\u3000\u53EF\u5728\u5C71\u6CB3\u56FE\u9009\u62E9\u6B65\u884C\u8D77\u70B9"),!1)}function te(){if(F==="rise"||F==="air")return;if(F==="land"){O("air"),l.multiplyScalar(.17),e.speed=l.length(),e.skim=0,S=.53;return}if(h.copy(o),P=s.weight,y=xn(o.x,o.z)&&cr($t(o.x,o.z)-jt)<6.51&&cr(An(o.x,o.z))<5.2,c.copy(o),y){let Re=$t(o.x,o.z)-jt,Me=Us(e.heading-vn),be=cr(Me)>.45?Me:Re,[_e,ye]=Ts(jt+(be>0?8.2:-8.2),ze(An(o.x,o.z),-1.34,1.34));c.set(_e,o.y,ye)}else F==="walk"&&n.valid(o.x+.157*l.x,o.z+.157*l.z,.31)&&(c.x+=.157*l.x,c.z+=.157*l.z);let ce=Si(2.17,t(c.x,c.z,o.y+2)-o.y+.91);_=y?1.59:.71+.042*ks(18,ce),c.y=o.y+ce,B(),O("rise")}function oe(){return F==="air"?K():(te(),!0)}function se(){return F!=="walk"||e.photo||e.film!==null?!1:(s.slow=!s.slow,!0)}function ge(ce,Re){if(S=Si(0,S-ce),!Re||S>0||e.speed>3||o.y>t(o.x,o.z)+.31){g=0;return}n.ground(o.x,o.z)<.28||(g+=ce,g>=.18&&(g=0,K(!0)||(S=1.5)))}function ne(ce,Re,Me,be){let _e=ks(1,lr(Re,Me)),ye=_e>.018?L0(e.heading,e.look+Math.atan2(Re,Me)):0,Se=ze(ye*xh(14,ce),-ce*8.65,ce*8.65);e.heading+=Se;let Ae=Us(e.heading),H=$a(e.heading),et=(n.ground(o.x+Ae*.4,o.z-H*.4)-n.ground(o.x-Ae*.4,o.z+H*.4))/.8,W=n.stairs(o.x,o.z)||be&&n.stairs(o.x+Ae*1.05,o.z-H*1.05),Z=cr(et),ee=be?"run":s.slow?"slow":"walk",Xe=Uo[ee]*(1-.36*X(.105,.683,Z)),Le=W?I_[ee]:Xe;s.hurry=be&&_e>.12;let Be=ks(Xe,Le)*_e*(.16+.84*X(-.35,.93,$a(ye))),U=xh(_e?Be>e.speed?10.8:14.8:16.5,ce);l.x+=(Be*Ae-l.x)*U,l.z+=(-Be*H-l.z)*U,!_e&&lr(l.x,l.z)<.046&&(l.x=0,l.z=0),f.copy(o),n.stride(o,l.x*ce,l.z*ce);let L=lr(o.x-f.x,o.z-f.z);e.speed=ce>0?L/ce:0,l.subVectors(o,f).multiplyScalar(1/Math.max(1e-5,ce)),T=_e>.2&&e.speed<.075?T+ce:0,T>.48&&E<=0&&(e.auto=!1,E=5,N("\u524D\u65B9\u96BE\u4EE5\u901A\u884C\u3000\u6309\u7A7A\u683C\u8D77\u98DE")),s.tick(o,e.heading,ce,Se/(ce*6.1))}function Q(ce,Re,Me,be,_e){if(!(ce<=0)&&(_e&&F!=="rise"&&te(),F!=="air")){if(w+=ce,E=Si(0,E-ce),e.boost*=Math.exp(-ce*7.8),e.roll*=Math.exp(-ce*12),e.glide*=Math.exp(-ce*7.1),s.impact=Si(0,s.impact-ce),F==="walk"){if(!n.valid(o.x,o.z,.21,.9)&&w<.31){let ye=n.find(o.x,o.z,e.heading,9);ye&&e.speed<.06&&(o.set(ye.x,ye.y,ye.z),s.reset(o,e.heading))}ne(ce,Re,Me,be),s.bow=.093*Math.sin(Nr*X(.39,.63,s.impact))+.014*X(0,.48,s.impact);return}if(f.copy(o),F==="land"){let ye=ze(w/_),Se=X(0,1,ye);o.lerpVectors(h,c,Se),o.y+=Se*1.68+M*Us(Nr*Se);let Ae=w*Math.exp(-w*9.4)*(1-Se);if(o.addScaledVector(u,Ae),o.y=Si(o.y,n.ground(o.x,o.z)+1.03),ye===1){if(!n.room(o.x,o.z,.315)&&A++<3){let H=n.find(o.x,o.z,e.look,41,.38);if(H){k(H);return}}if(!n.valid(o.x,o.z,.23,.79)){O("air"),N("\u8FD9\u91CC\u96BE\u4EE5\u843D\u811A\u3000\u8BF7\u6362\u4E2A\u4F4D\u7F6E");return}j();return}}else if(F==="touch"){let ye=ze(w/.778);if(s.weight=X(.025,.86,ye),o.lerpVectors(h,c,X(0,1,ye*ye*.53+ye*.47)),s.bow=.033*Us(Nr*X(.42,1,ye))+.023*X(.78,1,ye),ye===1){q(),s.impact=.63,s.bow=.023,s.steps++,s.stone=s.feet.some(Se=>Se.stone);return}}else if(F==="rise"){let ye=ze(w/_),Se=X(.081,y?.39:.787,ye);if(s.weight=P*(1-Se),s.bow=.106*Us(Nr*X(0,y?.276:.438,ye)),o.lerpVectors(h,c,y?X(.149,.815,ye):1-(1-ye)**4),y){let Ae=n.ground(o.x,o.z)+1.21*X(.085,.433,ye);o.y=Ae+(c.y-Ae)*X(.704,1,ye)}else o.y=h.y+(c.y-h.y)*X(.135,1,ye),P>.998&&ye<.257&&s.tick(o,e.heading,ce);if(ye===1){O("air"),s.weight=s.bow=0,S=.54,l.setScalar(0),e.speed=0,e.skim=0;return}}l.subVectors(o,f).multiplyScalar(1/ce),e.speed=l.length()}}function me(ce,Re,Me,be){function _e(Se,Ae){let H=ce.x+be*Se+Me*Ae,et=ce.z+Me*Se-be*Ae;if(!n.valid(H,et,.281))return!1;let W=n.ground(H,et);return cr(W-ce.y)>.96?!1:(a.set(H,W,et),!0)}if(_e(1.31,.76)||_e(.91,.96)||_e(.21,1.24)||_e(.12,-1.21)||_e(-.91,.58))return;let ye=n.find(ce.x,ce.z,Re,3,.28);ye?a.set(ye.x,ye.y,ye.z):a.copy(p)}function xe(ce){let Re=ze((d+=ce)/m),Me=X(.012,.285,Re)*(1-X(.689,1,Re));r.weight=1-Me,p.lerpVectors(v,a,X(.096,.986,Re));let be=n.ground(p.x,p.z);p.y=Si(p.y,be)+Us(Nr*Re)**2*ks(2.7,1.06+m),Re>.52&&!b&&(r.reset(a,I),b=!0),Re===1&&(m=x=R=0,p.copy(a),r.reset(p,I))}function pe(ce,Re){let Me=a.x-p.x,be=a.z-p.z,_e=lr(Me,be),ye=L0(I,_e>.2?Math.atan2(Me,-be):Re);if(I+=ze(ye*xh(9,ce),-ce*6.74,ce*6.74),!m&&(_e>5.36||x>.64&&_e>1.45)&&(v.copy(p),m=ze(.65+_e*.106,.77,1.56),d=0,b=!1),m){xe(ce);return}let Se=3.48+2.96*X(Uo.slow,Uo.run,e.speed),Ae=ks(_e*Se,Uo.run*1.18)*X(.07,.39,_e)*(.19+.81*X(-.62,.92,$a(ye)));R+=(Ae-R)*xh(12,ce);let H=ks(.95,R*ce/Si(1e-4,_e)),et=p.x-o.x,W=p.z-o.z,Z=lr(et,W),ee=ze((.828-Z)*11,0,4.12)*ce/Si(.01,Z),Xe=p.x,Le=p.z;n.stride(p,Me*H+et*ee,be*H+W*ee);let Be=lr(p.x-Xe,p.z-Le);x=_e>1.41&&Be<ce*.36?x+ce:Si(0,x-ce*3),r.tick(p,I,ce,ye*.58)}function Te(ce,Re,Me){r.weight=Me?s.weight:0;let be=F==="rise"&&y&&C;if(!Me||!s.weight&&!be)return C=!1,e.heading;let _e=e.heading;return(F!=="rise"||!C)&&me(F==="touch"?c:o,_e,Us(_e),$a(_e)),C||(p.copy(a),I=_e,R=x=m=0,r.reset(p,I),C=!0),Re>0&&F==="walk"?pe(Re,_e):m&&(r.weight=1-X(.012,.285,d/m)*(1-X(.689,1,d/m))),F==="rise"&&(r.weight=ks(r.weight,s.weight)),be?(f.copy(o).add(p).sub(h),f.y=Si(f.y,n.ground(f.x,f.z)+.73*(1-s.weight)),ce.lerp(f,1-X(.713,1,w/_))):ce.lerp(p,s.weight),r.impact=s.impact,r.bow=s.bow,I}return{reset:D,toggle:oe,toggleSlow:se,place:G,step:Q,partner:Te,followDown:ge,surface:n}}var ti=[["\u5F52\u4E91\u5DDD",125,2600,170,-.343,-.092,"\u4E24\u6C34\u5206\u6D41\uFF0C\u6CB3\u8C37\u5411\u5317\u5EF6\u4F38"],["\u7167\u82B1\u539F",-350,1020,-1.85,2.581,-.126,"\u63A0\u8FC7\u7E41\u82B1\uFF0C\u6CBF\u5761\u98DE\u5411\u6EAA\u6E7E"],["\u660E\u955C\u6E56",138,390,2.4,-.38,-.038,"\u8D34\u6C34\u800C\u884C\uFF0C\u671B\u89C1\u96EA\u5C71\u5012\u5F71"],["\u70DF\u841D\u6DA7",113,-1457,138,.258,-.236,"\u4E09\u6298\u98DE\u7011\uFF0C\u677E\u5F71\u5165\u9752\u6F6D"],["\u4E07\u4EDE\u96EA",-3050,-3e3,1530,-.09,-.15,"\u6CBF\u7740\u96EA\u810A\u98DE\u5411\u5317\u65B9"],["\u5929\u5916\u5929",1500,-2550,1825,-.575,-.107,"\u4E91\u6D77\u4E4B\u4E0A\uFF0C\u7FA4\u5CF0\u5982\u5C9B"],["\u6843\u6EAA\u6E21",...Ts(0,73),2.3,vn,-.151,"\u6CBF\u6EAA\u5411\u524D\uFF0C\u7A7F\u8FC7\u77F3\u62F1\u4E0E\u6843\u82B1"],["\u9752\u5C9A\u6CFD",2260,1900,74,.25,-.12,"\u7FA4\u5C71\u73AF\u6E56\uFF0C\u4E00\u6C34\u78A7\u4E8E\u5929"]],Rn=(...i)=>new V(...i),hr=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),_h=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function Af(i,e,t,n){let s=t*n,r=Math.exp(-s),o=i[0]-e,l=i[1]-e,h=i[2]-e;return i[0]=e+o*r,i[1]=e+(l+s*o)*r,i[2]=e+(h+s*l+.5*s*s*o)*r,X(.018,.98,i[2])}var P_=[[95,133,2650],[-124,168,2260],[-188,221,1920],[-18,212,1540],[61,116,1030],[182,21,610],[161,21.5,235],[-102,116,-60],[-214,148,-376],[-166,185,-642],[-67,249,-926],[-72,315,-1210],[91,352,-1552],[327,467,-1830],[470,617,-2080],[700,849,-2360]],F0=new bs(P_.map(i=>Rn(...i)),!1,"catmullrom",.46),Ef=i=>F0.getPoint(ze(i/60));function z0(i,e,t,n){let s=Rn(),r=Rn(),o=Rn(),l=Rn(),h=Rn(),c=Rn(),u=Rn(),f=A0(e,t,n,u,o,l,h),a={p:s,v:r,weather:R0(),timeShift:C0(),heading:0,pitch:0,look:0,roll:0,boost:0,flight:0,dive:0,hover:0,light:!1,auto:!1,paired:!1,distanceZoom:1.32,runView:0,rear:0,speed:0,clock:0,hour:So,timeFlow:!0,timeRate:1,film:null,burst:10,pulse:0,zoom:1.32,takeoff:0,fp:!1,photo:null,shake:!0,gold:!1,spirit:bf.capacity,resting:!1,rest:0,pressing:!1,launches:0,impulse:0,launchPoint:Rn(),skim:0,mark:-1,found:new Set,spin:0,glide:0,orbitX:0,orbitY:0,watch:!1,recenter:!1},p=Rn(),v=[0,0,0],y=[0,0,0],d=[0,0,0],m=Rn(),x=Rn(),b=1,_=0,w=a.escort={p:t.root.position,v:Rn(),launchPoint:Rn(),active:!1,transit:0,launches:0,burst:10};a.cloud=i.cloudMotion?.state;let M=Rn(),g=!1,S=0,T=0,A=0,E=10,I=(ne,Q,me=s.y)=>{let xe=i.height?i.height(ne,Q):i.ground(ne,Q),pe=Math.max(0,xe),Te=(i.slope&&xe>-.47?X(.14,.91,i.slope(ne,Q)):0)*(.66+11.04*X(-.47,27,xe));return Bp(ne,Q,me,pe+1.05+Math.max(Te,i.forest(ne,Q)*13.2))},R=D0(i,a,I),C=()=>R.toggle();function P(ne,Q){let me=Q?[Q[1],Q[2],a.look]:yh[ne];if(!me)return!1;let[xe,pe,Te]=me,ce=R.surface.find(xe,pe,Te,Q?88:645);return ce?(O(-2,["",ce.x,ce.z,ce.y,Te,-.159]),R.place(ce.x,ce.z,Te)):!1}function F(){v.fill(0),d.fill(0),a.rear=0,a.dive=0,a.hover=a.flight,g=!1,S=0,T=A=0}let N=()=>2.7+15.3*X(510,910,s.y)*X(50,275,s.y-i.ground(s.x,s.z));function O(ne,Q=null){R.reset();let[,me,xe,pe,Te,ce]=Q||ti[ne];a.heading=a.look=Te,a.pitch=ce,a.auto=!1,a.film=a.photo=null,a.speed=a.boost=a.roll=a.spin=a.glide=a.takeoff=a.dive=a.pulse=a.runView=0,a.flight=a.hover=+a.light,y.fill(a.flight),F(),w.active=!1,E=a.burst=10,a.fp=!1,a.skim=0,a.transit=(a.transit||0)+1,a.impulse=0,a.resting=!1,a.pressing=!1,a.orbitX=a.orbitY=0,a.watch=a.recenter=!1,b=1,_=0,m.setScalar(0),s.set(me,pe<0?i.ground(me,xe)-pe:pe,xe),s.y=Math.max(s.y,I(me,xe)),s.y=jc(s),a.distanceZoom=a.zoom=Math.min(a.zoom,N()),r.set(0,0,0)}function D(){O(0),a.light=!0,a.flight=a.dive=1,a.hover=0,a.film=0,a.burst=10,y.fill(1),v.fill(1)}function B(ne){if(ne==="rise"){let Q=Li(a.hour);Q.y<0&&Q.negate();let me=Math.atan2(Q.x,-Q.z)-.086;O(-2,["\u4E91\u4E0B\u8D77\u70B9",2e3,-2425,618,me,Math.asin(Q.y)-.179])}else O(-2,["\u63A0\u4E91\u8D77\u70B9",2450,-3250,1208,-.7854,-.158])}function q(){a.film=null,a.auto=!1,a.takeoff=0,a.look=a.heading,a.pitch=-.155,r.copy(h).multiplyScalar(26*Fs)}function G(ne,Q){T=0,a.orbitX=_h(0,a.orbitX+ne),a.orbitY=ze(a.orbitY+Q,-1.41-a.pitch,1.26-a.pitch)}function j(ne,Q){a.photo?(a.photo.yaw+=ne,a.photo.pitch=ze(a.photo.pitch+Q,-1.48,1.48)):((ne||Q)&&!a.watch&&!a.recenter&&(a.speed<1.2||a.gait.phase==="walk")&&(a.orbitX||a.orbitY)&&(x.copy(m),b=0,_=0,a.look+=a.orbitX,a.pitch=ze(a.pitch+a.orbitY,-1.43,1.26),a.orbitX=a.orbitY=0),(ne||Q)&&(a.recenter=!0),a.look+=ne,a.pitch=ze(a.pitch+Q,-1.43,1.26))}function k(ne){let Q=a.film=Math.min(60,a.film+ne),me=F0.getTangent(Q/60);s.copy(Ef(Q)),s.y=Math.max(s.y,I(s.x,s.z)),r.copy(me).multiplyScalar(Ef(Q+.05).distanceTo(Ef(Q-.05))*10),a.heading=a.look=Math.atan2(me.x,-me.z),a.glide=Math.asin(me.y),a.roll=.53*Math.sin(Q*.74)*Math.cos(Q*.24),a.speed=r.length(),a.boost=.045+.91*X(24.18,24.91,Q)*(1-X(26.7,27.7,Q))+.95*X(30.1,31,Q)*(1-X(34,36.06,Q));for(let xe of M0)Q>=xe&&Q-ne<xe+1e-7&&(a.burst=Q-xe);a.pulse=Math.max(0,1-a.burst/.425)**1.85}function K(ne,Q,me,xe){let pe=le=>+Q.has(le),Te=pe("ArrowRight")-pe("ArrowLeft");j(Te*ne*1.68,(pe("ArrowUp")-pe("ArrowDown"))*ne*1.14);let ce=pe("Space")-Math.max(pe("KeyC"),pe("ControlLeft"),pe("ControlRight")),Re=!!(pe("ShiftLeft")||pe("ShiftRight")||pe("Boost")),Me=a.gait.phase==="air",be=E0(a,Re&&Me,ne),_e=ze(pe("KeyD")-pe("KeyA")+me.x,-1,1),ye=ze(pe("KeyW")-pe("KeyS")+me.y,-1,1);if(!ye&&(a.auto||Me&&Re&&!ce&&!_e)&&(ye=1),g=ye>.01||Math.abs(_e)>.035,!a.watch&&(a.speed>1.2||ye||_e||ce||a.recenter||a.fp)){a.recenter=!0,T+=ne;let we=Math.min(1-Math.exp(-ne*8.7),ne*xe/Math.max(1e-4,Math.hypot(a.orbitX,a.orbitY)))*X(0,.037,T);a.orbitX*=1-we,a.orbitY*=1-we,Math.abs(a.orbitX)+Math.abs(a.orbitY)<7e-4&&(a.orbitX=a.orbitY=0,a.recenter=!1)}else T=0;if(!Me){g=!1,R.step(ne,_e,ye,Re,ce>0);return}let Se=be?wf(a.burst)*a.impulse:0;a.boost=hr(Math.max(a.boost,Se*.93),+be,be?13:6.3,ne),a.pulse=Math.max(0,1-a.burst/.411)**1.82;let Ae=_h(a.heading,a.look),H=Ae*(1-Math.exp(-ne*10));if(b===0&&!a.fp&&!ye&&!_e&&!ce&&a.speed<1.2){_+=ne;let le=5.78*ne;a.heading+=le*Math.tanh(H/Math.max(le,1e-8))*X(0,.146,_)}else a.heading+=H;let et=ze(-Ae*2.36-_e*.56,-1,1)*X(1.2,13,a.speed);a.roll=hr(a.roll,et,7.9,ne);let W=a.heading,Z=s.y-i.ground(s.x,s.z),ee=Math.abs(a.pitch+.158);ce||ye<=.01||ee>.187||Z>26?a.skim=0:!a.skim&&ee<.149&&Z<3.85&&(a.skim=ze(Z,1.59,3.81));let Xe=(a.skim?1:1-X(3.68,6.25,Z))*(1-X(.126,.187,ee)),Le=ze(a.pitch+.158,-1.31,1.26)*(1-Xe),Be=ce||Math.sin(Le)*ye,U=ye*Math.cos(Le);o.set(Math.sin(W)*U+Math.cos(W)*_e,Be,-Math.cos(W)*U+Math.sin(W)*_e),o.lengthSq()>1&&o.normalize(),be&&(E=a.burst);let L=ph(a.flight,a.boost,E,be?a.impulse:0);o.multiplyScalar(L*(.53+.47*Math.max(a.boost,X(1,18,Z),Math.abs(ce)))),r.lerp(o,1-Math.exp(-ne*(be?13.8+51*Se:6.3))),p.copy(s),s.addScaledVector(r,ne);let J=I(s.x,s.z),ve=L>209?19:11;for(let le=1;le<=ve;le++){let we=le*.336/ve;J=Math.max(J,I(s.x+r.x*we,s.z+r.z*we)-we*(6+we*L*.59))}if(s.y<J&&(s.y=J,r.y=Math.max(r.y,0)),a.skim&&r.y<.31&&ne>0){let le=i.ground(s.x,s.z)+a.skim,we=(7+.38*Math.hypot(r.x,r.z))*ne;s.y=Math.max(J,s.y+Xe*ze(hr(s.y,le,15.2,ne)-s.y,-we,we))}Vp(s,r,p),s.y=Math.min(3690,s.y),s.y===3690&&(r.y=Math.min(0,r.y)),a.speed=r.length(),a.glide=hr(a.glide,ze(Math.atan2(r.y,Math.hypot(r.x,r.z)+7),-.8,.8),6,ne),R.followDown(ne,ce<0&&!Re&&!ye&&!_e)}function te(){let ne=a.photo;if(ne){if(ne.close){a.photo=ne.wide;return}a.photo={wide:ne,close:!0,yaw:e.faceAngle()+Math.PI+.33,pitch:-.055,dist:1.56,fov:25.5,hide:!1}}}function oe(ne,Q,me,xe=0,pe=0){o.copy(s),o.y+=1+(a.photo?.footOffset||0);let Te=Rn(Math.sin(ne)*Math.cos(Q),Math.sin(Q),-Math.cos(ne)*Math.cos(Q));a.photo||(m.copy(l).multiplyScalar(xe),m.y=pe,b<1&&m.lerp(x,1-X(0,1,b)),o.add(m)),u.copy(o).addScaledVector(Te,-me)}function se(ne,Q){let me=a.heading;h.set(Math.sin(me),0,-Math.cos(me)),l.set(Math.cos(me),0,Math.sin(me));let xe=a.gait.weight,pe=1-xe;a.runView=xe?hr(a.runView,a.gait.run,6.3,Q):0;let Te=ze(a.speed/(96*(a.film!==null?1:Fs)))**.65*pe;S=a.film!==null?Te:hr(S,Te,Te>S?13:4.3,Q),e.root.position.copy(s);let ce=a.hover;e.root.position.y+=pe*(.048*Math.sin(ne*2.7)*(1-ce)+ce*(.105+.087*Math.sin(ne*1.93)));let Re=X(.14,1,ce);e.root.rotation.set(a.glide*(.45+.55*a.dive)*(1-.77*ce)*pe,-me+((1-S)*.245*(1-a.flight)+Re*(.5+.037*Math.sin(ne*1.1)))*pe,(a.roll*.52-.047*Re)*pe,"YXZ"),e.root.visible=!a.fp&&!a.photo?.hide,e.update(ne,Q,a.flight,S,a.roll,a.dive,a.gait);let Me=a.paired||a.film!==null;if(t.root.visible=Me&&!a.photo?.hide,Me||R.partner(null,Q,!1),Me){let Z=t.root.position;if(M.copy(Z),a.film!==null)T0(a,Z,l,h);else{let Xe=4+.82*Math.sin(ne*.78)+.74*S,Le=(4.1+.54*Math.sin(ne*.46)+1.48*S)*(.74+.26*X(.49,1.2,n.aspect));if(Z.copy(s).addScaledVector(l,Le).addScaledVector(h,Xe),Z.y+=.45+.64*Math.sin(ne*1.17)+Xe*Math.sin(a.glide),w.active&&Q<=0)Z.y=M.y;else if(w.active&&a.speed>2){for(let Be=1;Be<=9;Be++){let U=Be*.029;Z.y=Math.max(Z.y,I(Z.x+r.x*U,Z.z+r.z*U,Z.y)-U*(5+U*a.speed*.76))}Z.y=Math.max(Z.y,M.y-(4+.18*a.speed)*Q)}}Z.y=Math.max(I(Z.x,Z.z,Z.y),Z.y),Z.y=jc(Z);let ee=R.partner(Z,Q,!0);w.active?Q>0&&(w.v.subVectors(Z,M).multiplyScalar(1/Q).clampLength(0,360),w.launches!==a.launches&&(w.launches=a.launches,w.launchPoint.copy(M))):(w.transit++,w.launches=a.launches,w.launchPoint.copy(Z),w.v.copy(r)),w.burst=a.burst,t.root.rotation.copy(e.root.rotation),t.root.rotation.y-=xe*_h(me,ee),t.update(ne+.4,Q,a.flight,S,a.roll*.86,a.dive,w.gait)}w.active=Me;let be=a.cloud?a.cloud.near*X(67,161,Math.hypot(r.x,r.z))*(1-X(.33,.81,Math.abs(a.glide))):0;A=hr(A,be,be>.22?3.61:2.31,Q);let _e=a.shake?Math.sin(Math.PI*X(.08,.47,a.burst)):0,ye=53+4*Te+11*a.boost+8*a.pulse+7*_e,Se=a.roll*.084,Ae=null;if(a.impact=1,a.aperture=0,a.shot=-1,a.photo)oe(a.photo.yaw,a.photo.pitch,a.photo.dist),a.photo.close&&(u.sub(o),e.portraitCenter(o),u.add(o),a.focusDistance=a.photo.dist,a.aperture=.91),ye=a.photo.fov,Se=0;else if(a.film!==null)[ye,Se,Ae]=f(a);else if(a.fp){u.copy(s),u.y+=1.14+.505*xe;let Z=a.pitch+.125,ee=me+_h(me,a.look)*xe;o.copy(u).add(Rn(Math.sin(ee)*Math.cos(Z),Math.sin(Z),-Math.cos(ee)*Math.cos(Z))),ye+=12}else{b<1&&(b>0||a.speed>1.2||a.watch||a.rear>0)&&(b=Math.min(1,b+Q/.48)),a.zoom>2.7&&(a.zoom=Math.min(a.zoom,N())),a.distanceZoom=Math.exp(hr(Math.log(a.distanceZoom),Math.log(a.zoom),14,Q));let Z=6.34-.88*a.dive-.39*ce+.47*Te+1.02*a.boost+.64*_e+3.66*A,ee=a.distanceZoom*(Z*pe+(3.57+.33*a.runView)*xe);ye+=xe*(1.5+2.6*a.runView);let Xe=(1-X(.027,1,Math.abs(a.orbitX)+Math.abs(a.orbitY)*.78))*(1-a.rear),Le=a.rear?X(2.7,18,N())*(1-X(.32,.754,Math.abs(a.glide))):0,Be=a.look+a.orbitX+a.rear*(2.38+.283*Le),U=ze(a.pitch+a.orbitY-.088*a.dive*Xe,-1.49,1.39),L=U+(-.297-.481*Le-U)*a.rear,J=ee+a.rear*Math.max(0,(14.7+134*Le-ee)*pe+xe*1.05),ve=(.5+.05*Te+.018*ce+.17*a.dive)*(.29+.71*Xe);oe(Be,L,J,(.075+.66*a.dive)*Xe*pe,ve*pe+.202*xe),a.rear>0&&(o.addScaledVector(h,-a.rear*(1.68+21*Le)*pe),Se*=1-.87*a.rear),a.viewYaw=Be,a.viewAngle=L,a.viewDistance=J}let H=u.y,W=xe>0&&xn(s.x,s.z)&&!a.fp&&!a.photo?.close?R.surface.ground:i.ground;if(u.y=Math.max(u.y,Math.max(0,W(u.x,u.z))+.67),!a.photo&&!a.fp&&a.film===null)for(let Z=.1;Z<1;Z+=.1)c.lerpVectors(o,u,Z),u.y+=Math.max(0,(Math.max(0,W(c.x,c.z))+.47-c.y)/Z);if(xe>0&&!a.fp&&!a.photo?.close){let Z=X(.124,.49,a.photo?.pitch??a.viewAngle);o.y+=(u.y-H)*Z*xe}if(xn(s.x,s.z)&&a.film===null&&!a.fp){for(let Z=.045;Z<=1;Z+=.035)if(c.lerpVectors(o,u,Z),Gp(c.x,c.y,c.z,xe)){u.lerpVectors(o,u,Math.max(.03,Z-.046));break}}if(a.shake&&!a.photo&&a.impact>0){let Z=.026*a.pulse+.006*a.boost+.048*_e*_e;u.y+=Z*Math.sin(ne*87),u.x+=Z*Math.sin(ne*77),a.cloud&&a.film===null&&(ye+=5.3*a.cloud.edge+2.7*a.cloud.light)}n.position.copy(u),n.lookAt(o),n.rotateZ(Se),Ae&&n.quaternion.multiply(Ae),n.fov=ye+(!Ae&&n.aspect<1?12:0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function ge(ne,Q,me){if(a.timeShift.advance(a,ne,!a.photo&&a.film===null),!a.photo){if(a.clock+=ne,a.flight=Af(y,+a.light,8.36,ne),a.rear=Af(d,+(!a.fp&&a.film===null&&Q.has("KeyX")),6.71,ne),a.film!==null)a.burst+=ne,k(ne);else{let Re=Q.has("ShiftLeft")||Q.has("ShiftRight")||Q.has("Boost")||a.speed>125*Fs,Me=Math.max(1,Math.ceil(ne*(Re?120:60)-1e-7));for(let be=0;be<Me;be++)a.burst+=ne/Me,K(ne/Me,Q,me,Math.min(7.59,.181/Math.max(.001,ne)))}let xe=Math.hypot(r.x,r.z),pe=Math.sin(a.heading)*r.x-Math.cos(a.heading)*r.z,Te=a.film!==null?1:X(2,16,xe)*X(-.83,.07,pe/Math.max(.01,xe)),ce=a.gait.phase!=="air"?0:g||a.film!==null?Te:Te*X(7*Fs,126*Fs,xe);a.dive=a.flight*Af(v,ce,ce>v[0]?14.45:4.53,ne),a.hover=ze(a.flight-a.dive)}a.weather.advance(a.photo?0:ne,s.y),i.cloudMotion?.advance(a),se(a.clock,a.photo?0:ne)}return O(0),Object.assign(a,{step:ge,jump:O,begin:D,stop:q,aim:j,swivel:G,safe:I,portrait:te,airway:B,restPose:F,zoomLimit:N,land:C,stroll:P,toggleSlow:R.toggleSlow})}var N0=new V(0,0,1),L_=`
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
}`,D_=`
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
}`;function F_(i,e,t){if(t>1)return[0,0,0,0];let n=i-t*.113,s=ze(n/.36),r=-1.26+t*.48+1.51*s+Math.max(0,n-.197)**2*145,o=.71+X(.02,.238,n)*(3.34-t*.81),l=.22+X(.012,.218,n)*1.92+X(.19,.405,n)*3.65,h=X(0,.029,n)*(1-X(.19,.415,n))*(t?.613:.946);return[r,o,l*(1-.13*t),h]}function z_(){let i=new Uint8Array(65536),e=9327181;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new Pt(i,256,256,on);return t.wrapS=t.wrapT=Bt,t.magFilter=pt,t.generateMipmaps=!0,t.minFilter=Yt,t.needsUpdate=!0,t}function N_(i){let e=new qi(new Mt(1,1,39,2),new Ke({uniforms:i,side:gt,transparent:!0,forceSinglePass:!0,blending:Zi,depthWrite:!1,vertexShader:`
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
    }`}),24);return e.frustumCulled=!1,e.renderOrder=-1,e}function k_(){let i=new Ke({uniforms:{phase:{value:0}},transparent:!0,depthWrite:!1,side:gt,blending:Zi,forceSinglePass:!0,vertexShader:`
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
     }`}),e=new Je(new Mt(2,2,29,29),i);return e.frustumCulled=!1,e.renderOrder=1,e}function Cf(i){let e=new pi,t=new V,n=new Mt(1,1,176,42),s={value:null},r={value:z_()},o={value:new V},l=k_();e.add(l);let h=Array.from({length:2},(c,u)=>{let f=new Ke({uniforms:{plume:{value:new Ze},flow:{value:0},layer:{value:u},sceneColor:s,turbulence:r,tint:o},vertexShader:L_,fragmentShader:D_,transparent:!0,depthWrite:!1,side:gt,forceSinglePass:!0}),a=new Je(n,f);return a.frustumCulled=!1,a.renderOrder=-5+u,u!==1&&a.add(N_(f.uniforms)),e.add(a),a});return i.add(e),i.userData.condensation={group:e,texture:s},function(u,f,a,p){let v=p?.speed||0,y=(p?.boost||0)*X(76,151,v);if(e.visible=a>=0&&a<.529&&!p?.fp&&!p?.photo?.hide,!!e.visible){o.value.set(.055,.591,1.83),l.visible=a<.412,l.visible&&(l.material.uniforms.phase.value=a/.412,l.position.z=-.63+a*6.45+Math.max(0,a-.135)**2*128,l.scale.setScalar(.831+a*22.4)),v>1?t.copy(p.v).normalize().negate():t.copy(N0).applyQuaternion(f),e.quaternion.setFromUnitVectors(N0,t),e.position.copy(u),e.position.y+=.9;for(let d=0;d<h.length;d++){let m=h[d],x=m.material.uniforms,b=F_(a,y,d);m.visible=b[3]>.001,x.plume.value.set(...b),x.flow.value=p.clock+d*.716}}}}var hs=()=>new V,ja={transparent:!0,depthTest:!0,depthWrite:!1,blending:Zi,side:gt,forceSinglePass:!0};function U_(i,e){let t=new Mt(1,1,90,8),n=new Ke({...ja,uniforms:e,vertexShader:`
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
    }`}),s=new qi(t,n,5);return s.frustumCulled=!1,i.add(s),s}function O_(i,e){let t=new Mt(1,1,72,4),n=new Ke({...ja,uniforms:e,vertexShader:`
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
   }`}),s=new qi(t,n,33);return s.visible=!1,s.frustumCulled=!1,i.add(s),s}function Rf(i,e=!1){let n=e?12:14,s=121*n*2,r=new bt,o=new Gt(new Float32Array(3*s),3),l=[],h=[],c=new Float64Array(121*n),u=new Float64Array(121),f=new Float64Array(121),a=new Float64Array(n);for(let D=0;D<121;D++){let B=D/120;u[D]=.56+.74*X(.025,.4,B),f[D]=X(.02,.094,B)}for(let D=0;D<n;D++)for(let B=0;B<121;B++){let q=Math.sin(B/120*6.1+D);c[D*121+B]=.24+.53*q*q;let G=(D*121+B)*2;l.push(-1,B/120,D,1,B/120,D),B>0&&h.push(G-2,G-1,G,G,G-1,G+1)}r.setAttribute("position",o),r.setAttribute("strip",new rt(l,3)),r.setIndex(h);let p={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new V(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},v=U_(i,p),y=O_(i,p),d=new Je(r,new Ke({...ja,uniforms:p,...e?{defines:{CELADON:1},blending:Js,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));d.frustumCulled=!1,i.add(d);let m=new Je(new Mt(1,1),new Ke({...ja,uniforms:p,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));m.frustumCulled=!1,i.add(m);let x=new bt,b=e?23:64,_=new Gt(new Float32Array(b*3),3),w=new Gt(new Float32Array(b),1);x.setAttribute("position",_),x.setAttribute("size",w);let M=new aa(x,new Ke({...ja,uniforms:p,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));M.frustumCulled=!1,i.add(M);let g=[],S=hs(),T=hs(),A=hs(),E=hs(),I=hs(),R=hs(),C=hs(),P=hs(),F=hs(),N=Array.from({length:b},(D,B)=>[B*.61803%1,Math.sin(B*124.25),Math.sin(B*85.2+.7),Math.sin(B*87.48)]),O=Array.from({length:121},hs);return function(D,B,q,G,j,k,K,te=!0,oe=!1,se=null){let ge=se?.gait?.weight||0;ge>=.999&&(te=!1);let ne=1-ge,Q=(se?.hover||0)*ne,me=(se?.dive??j)*ne;if(p.form.value=j+(1-j)*X(0,.83,ge),y.visible=te&&p.form.value>.007&&p.form.value<.993,y.visible&&(y.position.copy(q.position),y.quaternion.copy(q.quaternion)),v.visible=te&&Q>.015,d.visible=te&&(k>.008||me>.06||j<.96),M.visible=te&&k>.32,m.visible=!1,v.visible&&(v.position.copy(q.position),p.still.value=Q),p.clock.value=D,p.speed.value=.55*K+.45*k,!te){g.length=0;return}if(e||p.tint.value.set(...oe?[1.35,.58,.08]:[.018,.41,1.65]),!d.visible){g.length=0;return}let xe=q.quaternion;S.set(1,0,0).applyQuaternion(xe),T.set(0,1,0).applyQuaternion(xe),A.set(0,0,1).applyQuaternion(xe),E.copy(q.position).addScaledVector(A,.677-.371*me).addScaledVector(T,-.037+1.054*me);let pe=.22*(1-j)+.72*k+.19*K+.23*me,Te=G.position.distanceTo(q.position),ce=se?.film,Re=X(17,63,Te);for(ce!=null&&(pe*=.52+.29*K,(se.shot===7||se.shot===8)&&(Re=Math.max(Re,X(30.8,31.49,ce))),[1,3,4,6,9,10,11,12].includes(se.shot)&&(pe*=se.shot===4?.26:.43)),p.strength.value=pe*ne,p.amp.value=e?.861:1,me>.58&&Re>.02&&pe>.005&&(m.visible=!0,m.position.copy(q.position).addScaledVector(T,1).addScaledVector(A,-.4),m.scale.setScalar((1.4+Math.min(8,Te*.097))*Re),m.quaternion.copy(G.quaternion)),g.length&&g[0].p.distanceToSquared(E)>850&&(g.length=0),!g.length||g[0].t<D-1e-5?g.unshift({t:D,p:E.clone()}):g[0].p.copy(E);g.length>2&&g[g.length-2].t<D-.725;)g.pop();let Me=0;for(let be=2;be<n;be++)a[be]=be*2.39996-D*(1.9+be*.088);for(let be=0;be<121;be++){let _e=be/120,ye=_e*(.372+.628*_e),Se=D-ye*(.207+.125*me+.182*K);for(;Me+2<g.length&&g[Me+1].t>Se;)Me++;let Ae=g[Me],H=g[Me+1]||Ae;O[be].lerpVectors(Ae.p,H.p,ze((Ae.t-Se)/Math.max(Ae.t-H.t,.001))).addScaledVector(A,_e*(1.96+1.35*me)),O[be].addScaledVector(S,.088*_e*Math.sin(D*4.41-9*_e)),O[be].y+=.124*_e*Math.sin(D*4.7-11*_e)}for(let be=0;be<121;be++){let _e=be/120;F.subVectors(O[Math.min(120,be+1)],O[Math.max(0,be-1)]).normalize(),R.subVectors(G.position,O[be]),P.crossVectors(F,R).normalize(),be===0&&P.lengthSq()<.3&&P.copy(S),be!==0&&P.dot(C)<0&&P.negate(),C.copy(P);let ye=p.speed.value*X(0,.051,_e),Se=(.078+.174*me+.072*k+.065*K)*(1+_e*.96+Re*1.43)*(1+.109*ye*Math.sin(52*_e-10*D));for(let Ae=0;Ae<n;Ae++){let H=Ae*121+be,et=H*2;if(I.copy(O[be]),Ae>=2){let Z=a[Ae]+_e*(6.88+Ae*.913)+Math.sin(_e*12-D*4+Ae)*.34,ee=.73*Math.sin(21*_e-D*6+Ae*1.321)+.26*Math.sin(15*_e-D*3.1+Ae*7),Xe=Se*(.64+.118*Ae)*c[H]*(u[be]+ye*f[be]*(.71+.49*ee)),Le=Z+ye*(1.54*ee+.053*Ae+3.76*_e);I.addScaledVector(S,Xe*Math.sin(Le)).addScaledVector(T,Xe*Math.cos(Le))}let W=Ae===0?Se*2.29:Ae===1?Se*(.508-.187*ye):Ae<4?Se*(.612-.19*ye):(Ae>9?Se*(.067+.114*ye):.008+.0135*k+.014*ye)*(1-_e*.61);o.setXYZ(et,I.x-W*P.x,I.y-W*P.y,I.z-W*P.z),o.setXYZ(et+1,I.x+W*P.x,I.y+W*P.y,I.z+W*P.z)}}if(M.visible)for(let be=0;be<b;be++){let[_e,ye,Se,Ae]=N[be],H=(_e+D*(.7+k*.39+Ae*.21))%1,et=H*120,W=et|0;I.lerpVectors(O[W],O[W+1],et-W);let Z=(.44+.58*k+.46*K)*(.15+H*1.85);I.addScaledVector(S,ye*Z).addScaledVector(T,Se*Z+.33*H),_.setXYZ(be,I.x,I.y,I.z),w.setX(be,(.108+.078*Ae+.136*k)*Math.sin(H*Math.PI)*(.76+.48*Math.sin(be+D*11)))}o.needsUpdate=_.needsUpdate=w.needsUpdate=!0}}var kr=(i,e)=>Math.hypot(i.x-ti[e][1],i.z-ti[e][2]),bh=[["\u5F52\u4E91\u5DDD","\u957F\u6CB3\u51FA\u5CAB\u3000\u767D\u9E64\u76F8\u968F"],["\u7167\u82B1\u539F","\u8349\u8272\u8FDE\u5929\u3000\u82B1\u5F00\u5982\u7EC7"],["\u660E\u955C\u6E56","\u4E00\u6E56\u6674\u96EA\u3000\u5012\u6620\u5343\u5CF0"],["\u70DF\u841D\u6DA7","\u98DE\u7011\u4E09\u6298\u3000\u843D\u5165\u677E\u95F4"],["\u4E07\u4EDE\u96EA","\u4E91\u5F00\u96EA\u810A\u3000\u5C71\u63A5\u5929\u5149"],["\u5929\u5916\u5929","\u4E91\u6D77\u65E0\u57A0\u3000\u7FA4\u5CF0\u6D6E\u7389"],["\u6843\u6EAA\u6E21","\u77F3\u6865\u6A2A\u6C34\u3000\u82B1\u843D\u6E05\u6EAA"],["\u9752\u5C9A\u6CFD","\u5C71\u5C9A\u5165\u6C34\u3000\u78A7\u6CE2\u5343\u9877"],["\u6D41\u4E91\u95F4","\u7A7F\u4E91\u800C\u8FC7\u3000\u98CE\u8D77\u8863\u895F"],["\u65E0\u6DAF\u5883","\u5929\u5730\u8FBD\u8FDC\u3000\u968F\u5FC3\u800C\u5F80"]];function k0(){let i=-1,e=-1,t=0,n=-1,s={id:0,site:0,arrival:!1};function r(o,l,h){let c=h!==n,u=0,f=1/0,a=0,p=1/0;for(let _=0;_<ti.length;_++){let w=kr(o,_);w<f&&(f=w,u=_),_!==5&&w<p&&(p=w,a=_)}let v=c?0:22;!c&&i>=0&&i<ti.length&&i!==5&&kr(o,i)<p+v&&(a=i);let y=kr(o,4)<850+(i===4?v:0)&&o.y>1100-(i===4?v:0),d=o.y>1340+(i===5?-v:v),m=o.y>835+(i===8||i===5?-v:v),x=p>1950+(i===9?-v:v),b=y?4:d?5:m?8:x?9:a;return b!==e&&(e=b,t=0),t+=l,s.arrival=!1,(c||b!==i&&t>=.158)&&(s.arrival=i!==-1,i=b),n=h,s.id=i,s.site=i<ti.length?i:u,s}return r}function U0(i,e,t,n,s=()=>{}){let r=!1,o=!1,l=!1,h=!1,c=()=>document.pointerLockElement===i,u=()=>matchMedia("(pointer:fine)").matches;function f(){o=!0,r=!1,l=!1,n()}function a(m=!1){if(m&&(o=!1),!(!m&&(!e.autoLock||o))&&!(!t()||!u()||!i.requestPointerLock||c()||r)){r=!0;try{i.requestPointerLock()?.then(()=>{r=!1},f)}catch{f()}}}function p(){c()&&(h=!1,s(!1),document.exitPointerLock())}function v(){l=l||c()||r,p()}function y(){t()&&(l&&a(!0),l=!1)}function d(){c()?(o=!0,l=!1,p()):a(!0)}return document.addEventListener("pointerlockchange",()=>{let m=c();if(m===h){n();return}h=m,s(m),m?(r=!1,o=!1,t()||v()):(o=!0,l=!1),n()}),document.addEventListener("pointerlockerror",f),{locked:c,toggle:d,suspend:v,restore:y,key:()=>a(),click(){e.autoLock&&a(!0)},preference(){o=!1,l=e.autoLock},get hint(){return c()?"\u9F20\u6807\u8F6C\u5411\u3000Esc \u91CA\u653E":e.autoLock&&i.requestPointerLock?"\u70B9\u51FB\u9501\u5B9A\u9F20\u6807":"\u5DE6\u952E\u62D6\u52A8\u8F6C\u5411"}}}function O0(i){let e=0,t=0,n="",s=0,r=0,o=0,l=()=>{e=t=s=r=o=0,n=""};function h(f,a,p=!1){if(!Number.isFinite(f+a)||!f&&!a)return;let v=i.photo?"photo":p?"orbit":"aim";n!==v&&(e=t=0,n=v),e+=f,t+=a;let y=Math.hypot(e,t);y>1.04&&(e*=1.04/y,t*=1.04/y)}function c(f,a,p,v,y){if(!Number.isFinite(f+a)||!f&&!a)return;let d=Math.hypot(f,a),m=p-s,x=m<40?Math.hypot(r,o):0;d>Math.max(183,x*5+67)&&(!s||m>93||d>317||Math.abs(f)>v*.29||Math.abs(a)>y*.31)||d>Math.max(812,v*.9)||(r=f,o=a,s=p,h(f*(i.watch?.0048:.0026),-a*(i.watch?.0039:.0021),i.watch))}function u(f){if(f<=0||!n)return;if(n==="photo"!=!!i.photo||i.film!==null){l();return}let a=Math.hypot(e,t);if(a<7e-6){e=t=0;return}let p=Math.min(.233,f*(n==="orbit"?8.25:7.16)),v=Math.min(1-Math.exp(-f*37),p/a),y=e*v,d=t*v;e-=y,t-=d,n==="orbit"?i.swivel(y,d):i.aim(y,d)}return{move:h,locked:c,tick:u,clear:l}}var B_={sun:'<circle cx="12" cy="12" r="4.8"/><path d="M12 1.6v2.7M12 19.7v2.7M1.6 12h2.7m15.4 0h2.7M4.65 4.65l1.9 1.9m10.9 10.9 1.9 1.9M4.65 19.35l1.9-1.9m10.9-10.9 1.9-1.9"/>',moon:'<path d="M11 2.6A9.47 9.47 0 1 0 21.4 14.1 8.2 8.2 0 0 1 11 2.6zM17.3 3.1v5m-2.5-2.5h5M21 9.8v.2"/>',dawn:'<path d="M2 16h20M5 19h8m2 0h4M6 16a6 6 0 0 1 12 0M12 3v3M4 7l1.9 1.9M20 7l-1.9 1.9"/>',cloudy:'<path d="M6 19a4.8 4.8 0 0 1-.7-9.54 6.9 6.9 0 0 1 13.17 1.79A3.91 3.91 0 0 1 18 19zM5.4 9.6q1.9-.36 3.04.63"/>',rain:'<path d="M6 14a4.12 4.12 0 0 1-.48-8.2 6.72 6.72 0 0 1 12.56 1.43A3.42 3.42 0 0 1 18 14zM8 16.6l-1.9 4M13 16.6l-2.42 5.1M18 16.6l-1.6 3.3"/>',snow:'<path d="M12 1.8v20.4M3.16 6.9l17.68 10.2M3.16 17.1 20.84 6.9M9 3.7l3 2.9 3-2.9m-6 16.6 3-2.9 3 2.9M3.6 10.4l3.75-1.1-1-3.8m14.05 8.1-3.75 1.1 1 3.8m-14.05-4.9 3.75 1.1-1 3.8M20.4 10.4l-3.75-1.1 1-3.8"/>',video:'<rect x="2.3" y="5.2" width="13.2" height="13.6" rx="2.7"/><path d="M15.5 9.9l6-3.5v11.2l-6-3.5z"/><circle cx="6.6" cy="9.5" r="1.3" stroke="none" fill="currentColor"/>',stop:'<rect x="5.7" y="5.7" width="12.6" height="12.6" rx="2" stroke="none" fill="currentColor"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.75 2.8 2.5 1.45 2.8-.75 2 3.5-2 2v2l2 2-2 3.5-2.8-.75-2.5 1.45L14 22h-4l-.75-2.8-2.5-1.45-2.8.75-2-3.5 2-2v-2l-2-2 2-3.5 2.8.75 2.5-1.45z"/>',alt:'<path d="M2 19L12 4l10 15H2zm6-9 4 3 4-3"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',play:'<path d="M5 3v18l15-9z" fill="currentColor" stroke-width=".7"/>',blade:'<g stroke-width=".65"><path fill="currentColor" d="M21.7 2.3 19 8 9.1 16.9l-2-2L16 5z"/><path stroke="#23768a" d="m8.4 15.6 11.5-11.5"/><path d="M3 21 8 16M5 12q2 5 7 7M3 11q-.2 3 3 5l2 2q2 3 5 3M4 19l1 1m2-2-1-1" stroke-width=".94"/><path d="M2 15Q5 3 15 3M9 23q10 .4 13-13"/></g>',light:'<path fill="currentColor" stroke-width=".5" d="M2 18Q9 4 19 5L11 13l9-5Q10 18 2 18M3 22l16-10Q12 20 3 22M2 14Q6 4 16 2Q9 5 2 14"/><path d="m18 4h5m-2.5-2.5v5" stroke-width=".8"/>'},Ti=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+B_[i]+"</svg>";var Jt=i=>document.getElementById(i),wh=[1,3,10,30],If=i=>Math.round(xi(i)*60)%1440;function B0(i,e,t){i.timeFlow=e.timeFlow!==!1,i.timeRate=wh.includes(e.timeRate)?e.timeRate:1,!i.timeFlow&&Number.isFinite(e.hour)&&(i.hour=xi(e.hour));let n=i.timeShift,s=-1,r="",o=-1,l=null,h=Jt("scrub"),c=Jt("rainbow"),u=null,f=0;Jt("moments").innerHTML=As.map(([b,_],w)=>'<button data-act="moment" data-moment="'+w+'" aria-label="'+_+" "+To(b)+'">'+_+"</button>").join("");let a=[...Jt("moments").children];function p(b=!1,_=!1){let w=Math.round(n.progress*100);(w!==o||n.target!==l)&&(o=w,Jt("clock").style.setProperty("--turn",w+"%"),Jt("clock").classList.toggle("changing",n.target!==null),Jt("clock").setAttribute("aria-busy",String(n.target!==null)));let M=If(i.hour);if((M!==s||b)&&(f=Li(i.hour).y),b||_){let C=i.weather.bow>.066&&f>.043&&f<.615;c.hidden===C&&(c.hidden=!C)}if(M===s&&n.target===l&&!b)return;s=M,l=n.target;let g=nm(M/60),S=To(i.hour);Jt("shichen").textContent=g,Jt("hour").textContent=S;let T=Jc(n.target??i.hour),A=As.find(([C])=>C===T)[1]+" "+To(T);Jt("clock").title="\u4E0B\u4E00\u65F6\u8FB0 \xB7 "+A+"  Y / G",Jt("clock").setAttribute("aria-label",g+" "+S+"\uFF0C\u5207\u6362\u5230"+A);let E=f,I=E<-.052?"moon":E<.19?"dawn":"sun";if(I!==r&&(r=I,Jt("skyIcon").innerHTML=Jt("disk").innerHTML=Ti(I)),!b&&!_)return;Jt("dial").textContent=S,Jt("timeOfDay").textContent=g,Jt("setHours").textContent=g+"  "+S+"  \u203A",Jt("look").textContent=E<0?"\u671B\u6708":"\u671B\u65E5",Jt("passTime").textContent=i.timeFlow?"\u663C\u591C\u6D41\u8F6C":"\u5B9A\u683C\u5929\u65F6",Jt("flow").setAttribute("aria-pressed",String(i.timeFlow)),Jt("rate").textContent="\u4E00\u663C\u591C "+30/i.timeRate+" \u5206\u949F",Jt("rate").disabled=!i.timeFlow,h.value=M,h.setAttribute("aria-valuetext",g+" "+S);let R=n.target===null?M:If(n.target);a.forEach((C,P)=>{let F=R===If(As[P][0]);C.getAttribute("aria-pressed")!==String(F)&&C.setAttribute("aria-pressed",String(F))})}function v(b){return e.hour=b===void 0?n.next(i):n.choose(i,As[b][0]),p(!0),e.hour}function y(b){if(!u)return;if(i.look!==u.yaw||i.pitch!==u.pitch||i.speed>1||i.watch||i.film!==null||i.photo){u=null;return}let _=Math.min(1,u.time+=b/u.duration),w=_*_*(3-2*_);i.look=u.yaw=u.fromX+u.dx*w,i.pitch=u.pitch=u.fromY+u.dy*w,i.gait.phase==="air"&&(i.heading=i.look),_===1&&(u=null)}function d(b=!1){let _=Li(b?i.hour:n.target??i.hour);_.y<0&&_.negate();let w=b?Math.atan2(-_.x,_.z):Math.atan2(_.x,-_.z)-.087,M=(b?(.717-Math.asin(_.y))*.574:Math.asin(_.y)-.153)-(i.fp?.125:0),g=i.look+i.orbitX,S=Math.min(1.26,Math.max(-1.43,i.pitch+i.orbitY)),T=Math.atan2(Math.sin(w-g),Math.cos(w-g)),A=M-S;u={fromX:g,fromY:S,yaw:i.look,pitch:i.pitch,dx:T,dy:A,time:0,duration:.37+.226*Math.hypot(T,A)},i.orbitX=i.orbitY=0,i.watch=!1,i.auto=!1,i.speed=i.takeoff=i.boost=i.pulse=i.spin=i.roll=i.glide=0,i.v.set(0,0,0),i.burst=10,i.skim=0,i.restPose()}function m(){e.timeFlow=i.timeFlow=!i.timeFlow,e.hour=n.target??i.hour}function x(){e.timeRate=i.timeRate=wh[(wh.indexOf(i.timeRate)+1)%wh.length]}return h.oninput=()=>{n.scrub(i,+h.value/60),e.hour=i.hour,p(!0)},h.onchange=t,{update:p,toggle:m,rate:x,look:d,focus:y,choose:v}}var[V0,G0]=Ts(jt,0);function H0(i,e){let t,n,s,r,o,l,h,c,u,f,a,p,v,y=Li(12),d,m,x,b,_,w=!1;function M(){if(!t?.createMediaStreamDestination)return null;let G=t.createMediaStreamDestination(),j=G.stream.getAudioTracks()[0];return j?(n.connect(G),w=!0,{track:j,release(){n.disconnect(G),w=!1,j.stop(),document.hidden&&t.suspend()}}):null}function g(G,j,k=n){let K=t.createBufferSource(),te=t.createBiquadFilter(),oe=t.createGain();return K.buffer=s,K.loop=!0,te.type=G,te.frequency.value=j,oe.gain.value=0,K.connect(te).connect(oe).connect(k),K.start(0,Math.random()*2),[K,te,oe]}function S(G){let j=t.sampleRate,k=Math.ceil((G?7.76:8.83)*j),K=t.createBuffer(2,k,j),te=t.createBufferSource(),oe=t.createGain();oe.gain.value=0;let se=0,ge=G?223:432;function ne(){let Q=performance.now()+.71;for(;se<2*ge;){let me=K.getChannelData(se++%2),xe=Math.floor(Math.random()*k),pe=(G?660:1320)*(1+2.1*Math.random())*Math.PI*2/j,Te=.14+.73*Math.random()**3,ce=Math.exp(-1/(j*(.004+Math.random()*.013))),Re=Te,Me=0,be=0;for(let _e=0;Re>.0017;_e++){let ye=Math.min(1,_e/(j*.0014));Re*=ce;let Se=Math.random()*2-1;be+=.31*(Se-be),Me+=pe*(1+(G?9:-4)*_e/j);let Ae=G?.48*Math.sin(Me)+.37*be:.74*(Se-be)+.14*Math.sin(Me);me[(xe+_e)%k]+=Ae*ye*Re}if(performance.now()>=Q){requestAnimationFrame(ne);return}}te.buffer=K,te.loop=!0,te.connect(oe).connect(n),te.start()}return requestAnimationFrame(ne),oe.gain}function T(){t&&(n.gain.setTargetAtTime(i.muted?0:i.volume*.01,t.currentTime,.04),c.gain.setTargetAtTime(i.music?.78:0,t.currentTime,.2))}function A(){if(t){t.state==="suspended"&&t.resume();return}t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination),s=t.createBuffer(2,t.sampleRate*4,t.sampleRate);for(let G=0;G<2;G++){let j=s.getChannelData(G);for(let k=0;k<j.length;k++)j[k]=Math.random()*2-1}[r,l,o]=g("lowpass",500),u=g("bandpass",918)[2],f=g("bandpass",2270)[2],p=g("bandpass",247)[2],a=g("bandpass",1450)[2],v=t.createStereoPanner(),v.connect(n),c=t.createGain(),c.connect(n),T(),fetch(window.JIANYOU.assets["flight.mp3"]).then(G=>G.arrayBuffer()).then(G=>t.decodeAudioData(G)).then(G=>{h=t.createBufferSource(),h.buffer=G,h.loop=!0,h.connect(c),h.start()}).catch(()=>{})}function E(G,j,k,K,te=0,oe=n){let se=t.currentTime+te,ge=t.createOscillator(),ne=t.createGain();ge.frequency.setValueAtTime(G,se),ge.frequency.exponentialRampToValueAtTime(j,se+k),ge.connect(ne).connect(oe),ne.gain.setValueAtTime(0,se),ne.gain.linearRampToValueAtTime(K,se+.017),ne.gain.exponentialRampToValueAtTime(1e-4,se+k),ge.start(se),ge.stop(se+k)}function I(G,j){let k=t.currentTime+G,[K,te,oe]=g("lowpass",6400);te.frequency.setValueAtTime(6400,k),te.frequency.exponentialRampToValueAtTime(390,k+.165),te.frequency.exponentialRampToValueAtTime(85,k+.88),oe.gain.setValueAtTime(0,k),oe.gain.linearRampToValueAtTime(.45*j,k+.004),oe.gain.exponentialRampToValueAtTime(.095*j,k+.094),oe.gain.exponentialRampToValueAtTime(.001,k+.9),K.stop(k+.91),E(117,36,.46,.31*j,G),E(65,32,.95,.14*j,G+.05)}function R(G,j=!1){if(!(!t||i.muted))if(G==="change"){let k=t.currentTime;d?.gain.setTargetAtTime(0,k,.046),d=t.createGain(),d.connect(n);let[K,te,oe]=g("bandpass",740,d);te.frequency.setValueAtTime(j?390:4130,k),te.frequency.exponentialRampToValueAtTime(j?4190:477,k+.49),oe.gain.linearRampToValueAtTime(.226,k+.227),oe.gain.exponentialRampToValueAtTime(1e-4,k+.827),K.stop(k+.85),(j?[523.25,783.99,1174.66,1567.98]:[1567.98,1174.66,783.99,523.25]).forEach((ge,ne)=>E(ge,ge*.998,1.17+ne*.19,.033+ne*.002,.087+ne*.081,d)),j||E(3135.96,3131,1.23,.018,.423,d)}else if(G==="dash"){let k=t.currentTime,[K,te,oe]=g("lowpass",1800);te.frequency.setValueAtTime(4700,k),te.frequency.exponentialRampToValueAtTime(90,k+.73),oe.gain.setValueAtTime(0,k),oe.gain.linearRampToValueAtTime(.49,k+.051),oe.gain.exponentialRampToValueAtTime(.001,k+.81),K.stop(k+.86),E(157,63,.31,.18),I(.186,1),I(.347,.58)}else G==="visit"?[523,784,1174,1568].forEach((k,K)=>E(k,k*.998,2.1,.062-K*.011,.14*K)):E(659,660,.59,.032)}let C=[0,0];function P(G,j,k,K){if(!G||G.steps===C[j]||(C[j]=G.steps,K||G.weight<.85||G.phase!=="walk"))return;let te=t.currentTime,oe=t.createStereoPanner(),se=k.look+k.orbitX,ge=(G.x-k.p.x)*Math.cos(se)+(G.z-k.p.z)*Math.sin(se);oe.pan.value=Math.tanh(.42*ge+.062*G.stepSide),oe.connect(n);let ne=G.impact>.56,Q=G.stone,me=G.y>884||k.weather?.frost>.51,xe=(j?.39:1)*(ne?1.47:.86+.33*G.run)*(.92+.16*Math.random()),pe=.91+.147*Math.random()+.034*G.stepSide;function Te(ce,Re,Me,be,_e,ye="bandpass"){let[Se,Ae,H]=g(ye,Re*pe,oe),et=te+ce,W=et+be;Ae.Q.value=.71,Ae.frequency.exponentialRampToValueAtTime(Re*pe*.57,W),H.gain.setValueAtTime(0,et),H.gain.linearRampToValueAtTime(xe*Me,et+_e),H.gain.exponentialRampToValueAtTime(1e-4,W),Se.stop(W+.008)}Te(0,Q?751:417,Q?.29:.25,.132,.008,"lowpass"),Te(.021,Q?2680:me?1550:3110,Q?.071:me?.114:.057,me?.242:.143,.013),Te(.062-.022*G.run,Q?1205:me?1910:2340,Q?.043:.061,Q?.083:.189,Q?.006:.026),Q?E(154*pe,63,.113,.044*xe,.002,oe):ne&&E(101,42,.196,.049*xe,.003,oe)}let F=4,N=0,O=0;function D(G,j,k,K=!1){if(!t)return;let te=G.clock,{x:oe,y:se,z:ge}=G.p,ne=k||i.muted;P(G.gait,0,G,ne),P(G.escort?.gait,1,G,ne||!G.escort.active);let Q=k?0:Math.hypot(G.v.x,G.v.z),me=Q>6&&!G.gait.weight?qu(e,oe,se,ge,Q,G.boost):null,xe=me?me.wet*me.force:0,pe=me?me.force*(1-me.wet)*(.27+.73*me.petal):0,Te=.83+.12*Math.sin(te*37)+.05*Math.sin(te*76);a.gain.setTargetAtTime(pe*Te*.078,t.currentTime,.074),f.gain.setTargetAtTime(xe*(.11+.087*G.boost),t.currentTime,.102);let ce=0;if(!k&&xn(oe,ge)){let ye=Math.hypot(V0-oe,G0-ge,nn+5-se),Se=G.look+G.orbitX,Ae=((V0-oe)*Math.cos(Se)+(G0-ge)*Math.sin(Se))/Math.max(1,ye);v.pan.setTargetAtTime(.87*Ae,t.currentTime,.093);let H=.032*(1-X(8,53,ye));if(H>.004&&te>N&&!i.muted){N=te+5.3+5.2*Math.random();let et=Math.random()<.45?1174.65:1567.98;E(et,et*.997,2.4,H,0,v),E(et*2.617,et*2.61,.8,H*.135,.015,v),E(et*1.333,et*1.329,1.68,H*.48,.29,v)}ce=(1-X(3,12,Math.abs(An(oe,ge))))*(1-X(9,16,Math.abs($t(oe,ge))))*(1-X(7,12,se))}p.gain.setTargetAtTime(ce*X(.5,33,G.speed)*(.23+.24*G.boost),t.currentTime,.062),u.gain.setTargetAtTime(k?0:.204*Xm(G.p),t.currentTime,.23);let Re=G.cloud,Me=Re?.wind||0;if(Re&&O!==Re.crossings&&(O=Re.crossings,!k&&!i.muted&&Re.age<.24)){let ye=Re.strength,[Se,Ae,H]=g("bandpass",670),et=t.currentTime;Ae.frequency.setValueAtTime(590,et),Ae.frequency.exponentialRampToValueAtTime(5230,et+.39),H.gain.setValueAtTime(0,et),H.gain.linearRampToValueAtTime(.266*ye,et+.079),H.gain.exponentialRampToValueAtTime(1e-4,et+1.59),Se.stop(et+1.6),E(128,42,.49,.15*ye);for(let[W,Z]of[659.26,987.77,1318.51,1975.53].entries())E(Z,Z*1.001,2.3,.029*ye,.058+W*.077)}let be=k&&!K?0:G.weather?.rain||0,_e=G.weather?.snow||0;if(be&&xn(oe,ge)){let ye=$t(oe,ge),Se=Math.abs(An(oe,ge)),Ae=(1-X(2.87,4.66,Se))*(1-X(er(ye),er(ye)+1.46,se)),H=(1-X(3.49,5.19,Math.max(Math.abs(ye-jt),Se)))*(1-X(nn+6,nn+7.2,se));be*=1-.76*Math.max(Ae,H)}if((be||G.weather?.index===2)&&!m&&(m=g("bandpass",1370)[2],x=g("highpass",4300)[2],b=S(!1),_=S(!0)),m){let ye=be?e.height(oe,ge):0,Se=be*(1-X(3,39,se-Math.max(0,ye))),Ae=be?e.forest(oe,ge):0,H=1-X(-.14,.21,ye),et=G.weather.time;_.setTargetAtTime(.172*Se*H,t.currentTime,.21),b.setTargetAtTime((.061+.067*Ae)*Se*(1-H),t.currentTime,.16),m.gain.setTargetAtTime(be*(.054+.009*Math.sin(.95*et)),t.currentTime,.19),x.gain.setTargetAtTime(be*(.012+.002*Math.sin(1.6*et+.4)),t.currentTime,.17)}if(o.gain.setTargetAtTime(k?.003:.037+.023*be+.035*_e+.012*Math.sin(te*.85)+Math.min(.13,G.speed*.002)+.239*G.boost+.236*Me,t.currentTime,.12),l.frequency.setTargetAtTime((390+98*be-67*_e+Math.min(977,G.speed*6)+Math.sin(te*3)*88)*(1-.63*Me)+781*(Re?.light||0),t.currentTime,.108),!k&&!i.muted&&be+_e<.3&&te>F&&G.p.y<500&&G.speed<42)if(Li(G.hour,y).y<-.063){if(F=te+5+7*Math.random(),se-e.ground(oe,ge)<22&&G.speed<11){let Se=2140+Math.random()*540;for(let Ae=0;Ae<4;Ae++)E(Se,Se*.965,.069,.0037,Ae*.088)}}else F=te+6+13*Math.random(),E(2100,3700,.179,.011),E(3200,1700,.228,.008,.13),E(2330,3e3,.18,.006,.46)}function B(){w?n.gain.setTargetAtTime(0,t.currentTime,.015):t?.suspend()}function q(){t?.resume(),T()}return{start:A,sync:T,cue:R,update:D,capture:M,suspend:B,resume:q}}var Ja=[{name:"1080p \xB7 60",long:1920,short:1080,fps:60},{name:"4K \xB7 30",long:3840,short:2160,fps:30},{name:"1080p \xB7 30",long:1920,short:1080,fps:30}];function V_(i,e,t){let n=Math.min(1,t.long/Math.max(i,e),t.short/Math.min(i,e)),s=r=>Math.max(2,2*Math.min(Math.floor(r/2),Math.round(r*n/2)));return[s(i),s(e)]}function Pf(i){let e=Math.floor(i/1e3),t=n=>String(n).padStart(2,"0");return(e>=3600?t(Math.floor(e/3600))+":":"")+t(Math.floor(e/60)%60)+":"+t(e%60)}function G_(i,e){let t=i?",mp4a.40.2":"",n=i?",opus":"";return["video/mp4;codecs=avc1."+(e?"640033":"64002a")+t,"video/mp4;codecs=avc1"+t,"video/mp4","video/webm;codecs=vp9"+n,"video/webm;codecs=vp8"+n,"video/webm",""]}function W0(i,e,t,n){let s=document.createElement("canvas"),[r,o]=V_(i.width,i.height,t),l=1e3/t.fps;s.width=r,s.height=o;let h=s.getContext("2d",{alpha:!1});if(!h||!s.captureStream||!globalThis.MediaRecorder)throw Error("unsupported");let c,u,f,a,p,v,y,d,m,x=0,b=0,_=0,w=null,M=!1,g=!1,S=[];function T(){c?.stop(),u?.release(),s.width=s.height=1}function A(P){if(!(!i.width||!i.height)){if(a!==i.width||p!==i.height){a=i.width,p=i.height;let F=Math.min(r/a,o/p);d=Math.round(a*F),m=Math.round(p*F),r-d<=1&&(d=r),o-m<=1&&(m=o),v=Math.floor((r-d)/2),y=Math.floor((o-m)/2),(d<r||m<o)&&h.fillRect(0,0,r,o)}h.drawImage(i,v,y,d,m),c.requestFrame?.(),x+=l*Math.max(1,Math.floor((P-x+1)/l)+1)}}function E(P){return Math.max(0,(_||w||P)-b)}function I(P,F){M||f.state==="inactive"||P===(w!==null)||(P?(w=F,f.pause()):(b+=F-w,w=null,x=F,f.resume()))}function R(P,F){if(!M)try{I(F,P),!F&&P+1>=x&&f.state==="recording"&&A(P)}catch{g=!0,C()}}function C(){M||(M=!0,_=w||performance.now(),f.state!=="inactive"&&f.stop())}try{let D=function(){for(;O.length;){let B=O.shift();if(B&&MediaRecorder.isTypeSupported&&!MediaRecorder.isTypeSupported(B))continue;let q=!1;try{f=new MediaRecorder(P,B?{...N,mimeType:B}:N),f.ondataavailable=G=>{G.data.size&&S.push(G.data)},f.onerror=()=>{q=!0},f.onstop=()=>{if(q&&!S.length&&!M){let k=w!==null;if(D()){k&&I(!0,performance.now());return}}let G=f.mimeType||S[0]?.type||"",j=S.length?new Blob(S,{type:G.split(";")[0]}):null;T(),n(j,q||!M||g)},f.start(1e3)}catch{continue}return b=x=performance.now(),w=null,A(b),!0}return!1},P=s.captureStream(t.fps);if(c=P.getVideoTracks()[0],!c)throw Error("video");try{u=e.capture(),u&&P.addTrack(u.track)}catch{u?.release(),u=null}let F=r*o>1920*1080,N={audioBitsPerSecond:192e3,videoBitsPerSecond:Math.round(Math.max(4e6,r*o*(t.fps===60?10:6.6)))},O=G_(!!u,F);if(!D())throw Error("unsupported");return{frame:R,pause:I,elapsed:E,stop:C,w:r,h:o,audio:!!u}}catch(P){throw T(),P}}async function q0(i,e){if(i.type!=="video/webm"||!(e>0))return i;try{let t=new Uint8Array(await i.slice(0,256).arrayBuffer()),n=(c,u)=>u.every((f,a)=>t[c+a]===f);if(!n(0,[26,69,223,163])||!(t[4]&128))return i;let s=5+(t[4]&127);if(!n(s,[24,83,128,103,1,255,255,255,255,255,255,255]))return i;let r=s+12;if(!n(r,[21,73,169,102])||!n(r+5,[42,215,177,131,15,66,64]))return i;let o=t[r+4]-128;if(o<7||o+11>=127)return i;let l=r+5+o;if(!n(l,[22,84,174,107]))return i;for(let c=r+12;c<l;c++)if(n(c,[68,137]))return i;let h=new Uint8Array(11);return h.set([68,137,136]),new DataView(h.buffer).setFloat64(3,e),t[r+4]+=h.length,new Blob([t.subarray(0,l),h,i.slice(l)],{type:i.type})}catch{return i}}var ur=i=>document.getElementById(i);function H_(i){let e=new Date,t=n=>String(n).padStart(2,"0");return"\u5251\u6E38-"+e.getFullYear()+t(e.getMonth()+1)+t(e.getDate())+"-"+t(e.getHours())+t(e.getMinutes())+t(e.getSeconds())+"."+i}function X0(i,e,t,n,s){let r=ur("recordTimer"),o=r.querySelector("b"),l=ur("captureQuality"),h=ur("clipNote"),c=h.querySelector("a"),u=ur("downloadClip"),f=null,a=!1,p="",v,y=-1,d=!1,m=!0;if(globalThis.VideoEncoder?.isConfigSupported&&globalThis.MediaRecorder){m=!1;let A=async()=>VideoEncoder.isConfigSupported({codec:"avc1.64002a",width:1920,height:1080,framerate:60,bitrate:2e7}),E=()=>{m||(m=!0,clearTimeout(I),d&&(d=!1,h.hidden=!0,!s()&&!document.hidden&&T()))},I=setTimeout(E,5e3);A().then(E,E)}(!Number.isInteger(t.captureQuality)||!Ja[t.captureQuality])&&(t.captureQuality=matchMedia("(pointer:coarse)").matches?2:0);function x(A,E=!1){h.firstElementChild.textContent=A,c.hidden=!E,h.hidden=!1,clearTimeout(v),v=setTimeout(()=>h.hidden=!0,E?6200:4100)}function b(){l.disabled=!!f,l.textContent=Ja[t.captureQuality].name+" \u5E27"+(l.disabled?"":"  \u203A");for(let A of[ur("record"),ur("filmRecord")]){let E=a?"\u6B63\u5728\u4FDD\u5B58":f?"\u7ED3\u675F\u5F55\u5C4F\u5E76\u4FDD\u5B58":"\u5F00\u59CB\u5F55\u5C4F";A.title=E+"  F9",A.setAttribute("aria-label",E),A.setAttribute("aria-pressed",String(!!f)),A.disabled=a,A.firstElementChild.innerHTML=Ti(f?"stop":"video")}r.hidden=!f||a}function _(){f||(t.captureQuality=(t.captureQuality+1)%Ja.length,n(),b())}async function w(A,E){let I=f.elapsed(performance.now()),R=Pf(I);if(A?.type==="video/webm"&&(a=!0,b(),A=await q0(A,I)),f=null,a=!1,window.removeEventListener("beforeunload",M),b(),!A){x("\u5F55\u5C4F\u672A\u751F\u6210\uFF0C\u8BF7\u964D\u4F4E\u5F55\u5C4F\u4E0A\u9650\u6216\u66F4\u6362\u6D4F\u89C8\u5668");return}p&&URL.revokeObjectURL(p),p=URL.createObjectURL(A);let C=A.type.includes("mp4")?"mp4":"webm";u.download=c.download=H_(C),u.href=c.href=p,ur("lastClip").hidden=!1,x((E?"\u5F55\u5C4F\u4E2D\u65AD\uFF0C\u5DF2\u4FDD\u7559\u7247\u6BB5":"\u5F55\u5C4F\u5B8C\u6210")+"\u3000"+R+" \xB7 "+C.toUpperCase(),!0),c.click()}function M(A){A.preventDefault(),A.returnValue=!0}function g(){!f||a||(a=!0,f.stop(),b())}function S(A){if(!f||a)return;let E=document.hidden||s();f.frame(A,E);let I=Math.floor(f.elapsed(A)/1e3);I===y&&r.classList.contains("paused")===E||(y=I,r.classList.toggle("paused",E),r.classList.toggle("inMenu",E),o.textContent=(E?"\u6682\u505C\u3000":"")+Pf(I*1e3))}function T(){if(f){g();return}if(ur("splash").hidden){if(s()){x("\u8BF7\u5148\u8FD4\u56DE\u6E38\u620F\u518D\u5F00\u59CB\u5F55\u5C4F");return}if(!m){d=!d,d?x("\u6B63\u5728\u51C6\u5907\u5F55\u5C4F\uFF0C\u6309 F9 \u53D6\u6D88"):h.hidden=!0;return}try{f=W0(i,e,Ja[t.captureQuality],w)}catch{x("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5F55\u5C4F\uFF0C\u8BF7\u5C1D\u8BD5\u65B0\u7248 Chrome \u6216 Edge");return}window.addEventListener("beforeunload",M),y=-1,h.hidden=!0,r.title=f.w+" \xD7 "+f.h+(f.audio?" \xB7 \u6E38\u620F\u58F0\u97F3":" \xB7 \u65E0\u58F0\u97F3")+"\u3000\u7ED3\u675F\u5F55\u5C4F\u5E76\u4FDD\u5B58 F9",r.lastElementChild.textContent=f.audio?"\u505C\u6B62":"\u65E0\u58F0 \xB7 \u505C\u6B62",b(),S(performance.now())}}return i.addEventListener("webglcontextlost",g),document.addEventListener("visibilitychange",()=>{f&&S(performance.now())}),b(),{toggle:T,cycle:_,frame:S}}var W_=ph(1,1,1,0),qe=i=>document.getElementById(i),Y0="jianyou-sky-1",bn=(i,e)=>{let t=qe(i);t.hidden!==e&&(t.hidden=e)},Et=(i,e)=>{qe(i).textContent!==String(e)&&(qe(i).textContent=e)},q_=[["\u79FB\u52A8","\u5DE6\u4FA7\u6447\u6746"],["\u8F6C\u5411\u4FEF\u4EF0","\u5355\u6307\u62D6\u52A8\u7A7A\u767D\u5904"],["\u4FDD\u6301\u822A\u5411\u73AF\u89C6","\u53CC\u6307\u540C\u5411\u62D6\u52A8"],["\u955C\u5934\u8FDC\u8FD1","\u53CC\u6307\u634F\u5408\u6216\u5F20\u5F00"],["\u843D\u5730 / \u8D77\u98DE","\u8F7B\u70B9\u843D / \u98DE"],["\u4E0A\u5347 / \u4E0B\u964D","\u6309\u4F4F\u5347 / \u964D"],["\u5207\u6362\u6162\u8D70","\u843D\u5730\u540E\u8F7B\u70B9\u6162"],["\u51B2\u523A / \u5954\u8DD1","\u6309\u4F4F\u51B2 / \u8DD1"],["\u5FA1\u5251 / \u9041\u5149","\u8F7B\u70B9\u5F62\u6001\u56FE\u6807"],["\u76F4\u8EAB\u60AC\u6D6E","\u9041\u5149\u65F6\u677E\u5F00\u6447\u6746"],["\u4E0B\u4E00\u65F6\u8FB0 / \u5929\u6C14","\u8F7B\u70B9\u65F6\u949F / \u5929\u6C14"],["\u5F55\u5C4F / \u4FDD\u5B58","\u8F7B\u70B9\u5F55\u50CF\u56FE\u6807"],["\u5C71\u6CB3\u56FE","\u8F7B\u70B9\u5730\u540D"],["\u7559\u5F71 / \u4EBA\u50CF","\u8F7B\u70B9\u76F8\u673A\u540E\u9009\u4EBA\u50CF"]],X_=[["\u524D\u540E\u5DE6\u53F3","W A S D"],["\u8F6C\u5411\u4FEF\u4EF0","\u79FB\u52A8\u9F20\u6807 / \u65B9\u5411\u952E"],["\u73AF\u89C6 / \u56DE\u671B","\u53F3\u952E\u62D6\u52A8 / \u6309\u4F4F X"],["\u4E0A\u5347 / \u4E0B\u964D","\u7A7A\u683C / C"],["\u843D\u5730 / \u8D77\u98DE","Z / \u7A7A\u683C"],["\u5207\u6362\u6162\u8D70","\u843D\u5730\u540E\u6309 Ctrl"],["\u51B2\u523A / \u5954\u8DD1","\u6309\u4F4F Shift"],["\u5FA1\u5251 / \u9041\u5149","Q"],["\u81EA\u52A8\u524D\u884C / \u540C\u884C","R / E"],["\u5C71\u6CB3\u56FE / \u4F34\u98DE","M / T"],["\u955C\u5934\u8FDC\u8FD1 / \u89C6\u89D2","\u6EDA\u8F6E / V"],["\u7559\u5F71 / \u9690\u85CF\u754C\u9762","P / H"],["\u7559\u5F71\u65F6\u5207\u6362\u4EBA\u50CF","Q"],["\u58F0\u97F3 / \u5168\u5C4F","K / F"],["\u4E0B\u4E00\u65F6\u8FB0","Y \u6216 G"],["\u4E0B\u4E00\u79CD\u5929\u6C14","N"],["\u5F55\u5C4F / \u4FDD\u5B58","F9"],["\u9501\u5B9A / \u91CA\u653E\u9F20\u6807","\u5355\u51FB / Esc\u3000\u5207\u6362 L"]];function Z0(i,e,t,n){let s={autoLock:!0,music:!0,shake:!0,volume:63,muted:!1,quality:matchMedia("(pointer:coarse)").matches?0:1,visits:[0],paired:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(Y0)))}catch{}e.found=new Set(s.visits),e.gold=!!s.gold,e.paired=s.paired,e.shake=s.shake;let r=new Set,o={x:0,y:0},l=H0(s,i),h=new Map,c=0;function u(W){e.photo?e.photo.fov=ze(e.photo.fov*W,e.photo.close?13:18,94):e.zoom=ze(e.zoom*W,.59,e.zoomLimit())}function f(){let[W,Z]=h.values();return W&&Z?Math.hypot(W.x-Z.x,W.y-Z.y):0}let a=null,p="",v=!1,y=!1,d=!1,m=0,x=performance.now(),b,_=null,w=null,M=()=>{s.visits=[...e.found];try{localStorage.setItem(Y0,JSON.stringify(s))}catch{}},g=k0(),S=()=>matchMedia("(pointer:coarse)").matches||innerWidth<=690,T=document.querySelector('[data-hold="Boost"]'),A=document.querySelector('[data-hold="KeyC"]'),E=document.querySelector('[data-hold="Space"]'),I="",R=null,C=!1;e.message=W=>se(S()?W.replace("\u6309\u7A7A\u683C","\u8F7B\u70B9\u300C\u98DE\u300D").replace("\u518D\u6B21\u6309 Z","\u8F7B\u70B9\u300C\u505C\u300D"):W);function P(){let{phase:W,slow:Z}=e.gait;if(W===I&&R===e.light&&C===Z)return;let ee=W==="walk",Xe=W==="touch"||W==="land",Le=W==="rise",Be=e.light?"\u9041\u5149":"\u5FA1\u5251";!ee&&(I==="walk"||I==="land"||I==="touch")&&qe("message").classList.remove("on"),ee&&I!=="walk"&&se(S()?"\u8F7B\u70B9\u300C\u6162\u300D\u5207\u6362\u6162\u8D70\u3000\u6309\u4F4F\u300C\u8DD1\u300D\u5954\u8DD1":"Ctrl \u6162\u8D70\u3000Shift \u5954\u8DD1\u3000\u7A7A\u683C\u8D77\u98DE",2350),I=W,R=e.light,C=Z,Et("styleName",ee?Z?"\u6162\u8D70":"\u6B65\u884C":Xe?"\u843D\u5730":Le?"\u8D77\u98DE":Be),qe("form").innerHTML=Ti(e.light?"light":"blade"),qe("mode").title=ee?"\u8D77\u98DE\u65B9\u5F0F \xB7 "+Be+"\u3000Q \u5207\u6362":"\u5207\u6362\u98DE\u884C\u65B9\u5F0F  Q",qe("mode").setAttribute("aria-label",qe("mode").title);let U=qe("landTouch");U.dataset.act=ee?"slow":"land",U.setAttribute("aria-label",ee?"\u6162\u8D70":Xe?"\u53D6\u6D88\u843D\u5730":"\u843D\u5730\u884C\u8D70"),ee?U.setAttribute("aria-pressed",String(Z)):U.removeAttribute("aria-pressed"),Et("landTouch",ee?"\u6162":Xe?"\u505C":"\u843D"),T.textContent=ee?"\u8DD1":"\u51B2",T.setAttribute("aria-label",ee?"\u5954\u8DD1":"\u51B2\u523A"),E.textContent=ee?"\u98DE":"\u5347",E.setAttribute("aria-label",ee?"\u8D77\u98DE":"\u4E0A\u5347"),bn("landTouch",Le),A.hidden=ee,qe("hud").classList.toggle("walking",ee),qe("message").classList.toggle("groundNote",ee),Et("resume",ee?"\u7EE7\u7EED\u884C\u8D70":"\u7EE7\u7EED\u98DE\u884C"),Et("auto",ee?"\u81EA\u52A8\u884C\u8D70\u3000R":"\u4E58\u98CE\u524D\u884C\u3000R"),bn("auto",!e.auto),qe("stepsHint").innerHTML=ee?'<kbd>W A S D</kbd> \u884C\u8D70\u3000<button data-act="slow"><kbd>Ctrl</kbd> '+(Z?"\u6062\u590D\u6B65\u884C":"\u6162\u8D70")+"</button>\u3000<kbd>Shift</kbd> \u5954\u8DD1\u3000<kbd>\u7A7A\u683C</kbd> "+Be+"\u8D77\u98DE":'<kbd>W A S D</kbd> \u98DE\u884C\u3000<kbd>\u7A7A\u683C</kbd> \u5347\u3000<kbd>C</kbd> \u964D\u3000<kbd>Shift</kbd> \u51B2\u523A\u3000<button data-act="land"><kbd>Z</kbd> '+(Xe?"\u53D6\u6D88":"\u843D\u5730")+"</button>",te()}let F=X0(t,l,s,M,()=>y||p==="menu"||p==="map"),N=B0(e,s,M),O=e.weather;O.restore(s.weather);let D=qe("weatherChoices");D.innerHTML=Oi.map(({name:W,icon:Z},ee)=>'<button data-act="weather" data-weather="'+ee+'"><i>'+Ti(Z)+"</i>"+W+"</button>").join("");let B=-1,q=-1;function G(){if(B!==O.index){B=O.index;let{name:Z,icon:ee}=Oi[O.index];qe("weatherIcon").innerHTML=Ti(ee),Et("weatherName",Z);let Xe=Oi[(O.index+1)%Oi.length].name;qe("weather").title="\u4E0B\u4E00\u79CD\u5929\u6C14 \xB7 "+Xe+"  N",qe("weather").setAttribute("aria-label","\u5F53\u524D\u5929\u6C14\u4E3A"+Z+"\uFF0C\u5207\u6362\u5230"+Xe);for(let Le of D.children)Le.setAttribute("aria-pressed",String(+Le.dataset.weather===O.index))}let W=Math.round(O.progress*100);if(q!==W){q=W;for(let Z of[qe("weather"),D])Z.classList.toggle("changing",W<100),Z.style.setProperty("--turn",W+"%")}}G();let j=()=>!p&&!e.photo&&e.film===null,k=O0(e),K=U0(t,s,j,te,W=>{k.clear(),W||(_=null,e.watch=!1)});function te(){qe("tips").lastElementChild.innerHTML="<i>"+Ti("mouse")+"</i> "+K.hint+"\u3000\u53F3\u952E\u73AF\u89C6\u3000<kbd>Q</kbd> "+(e.light?"\u5FA1\u5251":"\u9041\u5149")+"\u3000<kbd>M</kbd> \u5C71\u6CB3\u56FE",t.style.cursor=s.autoLock&&!e.photo?"crosshair":"grab"}function oe(W){if(v||!j())return;let Z=qe("arrival");Et("zoneName",bh[W][0]),Et("verse",bh[W][1]),Z.hidden=!0,Z.offsetWidth,Z.hidden=!1}qe("arrival").onanimationend=W=>{W.target===qe("arrival")&&bn("arrival",!0)};function se(W,Z=1860){v||(Et("message",W),qe("message").classList.add("on"),clearTimeout(b),b=setTimeout(()=>qe("message").classList.remove("on"),Z))}function ge(){k.clear(),r.clear(),_=null,w=null,e.watch=!1,h.clear(),c=0,o.x=o.y=0,qe("joy").firstElementChild.style.transform=""}function ne(){qe("portrait").textContent=e.photo?.close?"\u5168\u666F":"\u4EBA\u50CF",bn("hud",!!p||v||e.film!==null||!!e.photo),bn("panel",!p),bn("menu",p!=="menu"),bn("map",p!=="map"),bn("hours",p!=="hours"),qe("panel").classList.toggle("preview",p==="hours"),j()||(bn("arrival",!0),K.suspend()),v&&bn("arrival",!0),N.update(!0),bn("cinema",e.film===null||!!p||v),bn("photo",!e.photo||v||!!p),bn("auto",!e.auto),qe("sound").innerHTML=Ti(s.muted?"mute":"sound"),P(),Et("quality",["\u6D41\u7545","\u7CBE\u7EC6","\u6781\u81F4"][s.quality]+"  \u203A"),Et("shake",s.shake?"\u5F00":"\u5173"),Et("music",s.music?"\u5F00":"\u5173"),Et("friend",e.paired?"\u7ED3\u4F34":"\u72EC\u884C"),Et("fp",e.fp?"\u7B2C\u4E00\u4EBA\u79F0":"\u8DDF\u968F"),Et("gold",e.found.size<8?"\u516B\u666F\u89E3\u9501\u91D1\u8272":e.gold?"\u91D1\u8272":"\u51B0\u84DD"),Et("pause",y?"\u7EE7\u7EED":"\u6682\u505C"),Et("lock",s.autoLock?"\u5F00":"\u5173"),te(),qe("volume").value=s.volume,(v||p||e.film!==null||e.photo)&&qe("message").classList.remove("on"),qe("filmbar").classList.remove("hide"),l.sync()}function Q(){if(d)return;let W=qe("scroll").getContext("2d"),Z=W.createImageData(768,768),ee=[86,131,116],Xe=[235,227,199],Le=[22,66,81],Be=[78,14,12];for(let U=0;U<768**2;U++){let L=(U%768-384)*12,J=(Math.floor(U/768)-384)*12,ve=i.height(L,J);if(ve<0)for(let le=0;le<3;le++)Z.data[4*U+le]=Le[le]+ve*.22;else{let le=ze((ve/1480)**.6),Ie=1+ze((i.height(L+12,J+12)-i.height(L-12,J-12))/61,-.59,.49)-i.forest(L,J)*.33,ue=i.flower(L,J),fe=ve/113%1<.04?17:0;for(let Ce=0;Ce<3;Ce++)Z.data[4*U+Ce]=(ee[Ce]*(1-le)+Xe[Ce]*le)*Ie+ue*Be[Ce]+fe}Z.data[4*U+3]=255}W.putImageData(Z,0,0),d=!0}function me(){Q(),qe("player").style.cssText="left:"+ze(50+e.p.x/92.16,1,99)+"%;top:"+ze(50+e.p.z/92.16,1,99)+"%;transform:rotate("+e.heading+"rad)",qe("pins").innerHTML=ti.map((W,Z)=>'<button style="left:'+(50+W[1]/92.16)+"%;top:"+(50+W[2]/92.16)+'%" data-index="'+Z+'" title="'+W[0]+'">'+(Z+1)+"</button>").join(""),qe("list").innerHTML=ti.map((W,Z)=>'<button data-index="'+Z+'"><span>'+(e.found.has(Z)?"\u2713":"0"+(Z+1))+"</span>"+W[0]+"</button>").join(""),Et("count","\u5DF2\u6E38\u5386 "+e.found.size+" / 8\u3000"+(e.found.size<8?"\u96C6\u9F50\u516B\u666F\u89E3\u9501\u91D1\u8272\u5C3E\u8FF9":"\u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501")),xe(m)}function xe(W){if(m=W,bn("airways",W!==5),bn("maptip",W===5),bn("stroll",W===5),Et("maptip","\u8F7B\u70B9\u5730\u56FE\u7A7A\u767D\u5904\u53EF\u81EA\u9009\u843D\u70B9"),W!==-2&&(a=null,qe("customPin")?.remove()),document.querySelectorAll("[data-index]").forEach(Z=>Z.classList.toggle("active",+Z.dataset.index===W)),W===-2){Et("desc","\u81EA\u9009\u843D\u70B9\u3000"+Math.round(Math.hypot(a[1]-e.p.x,a[2]-e.p.z))+" m"),Et("mark","\u6E05\u9664\u9009\u70B9");return}Et("desc",ti[W][6]+"\u3000"+Math.round(kr(e.p,W))+" m"),Et("mark",e.mark===W?"\u53D6\u6D88\u6307\u5F15":"\u6307\u5F15")}qe("pins").addEventListener("click",W=>{if(W.target!==qe("pins"))return;let Z=qe("chart").getBoundingClientRect(),ee=ze((W.clientX-Z.left)/Z.width),Xe=ze((W.clientY-Z.top)/Z.height);a=["\u968F\u5FC3\u6E38",9216*(ee-.5),9216*(Xe-.5),-58,e.look,-.2],qe("customPin")?.remove();let Le=document.createElement("span");Le.id="customPin",Le.style.cssText="left:"+ee*100+"%;top:"+Xe*100+"%",qe("pins").appendChild(Le),xe(-2)});function pe(){e.film!==null&&e.stop(),y=!1,p="",v=!1,ne(),K.restore()}function Te(W,Z){if(x=performance.now(),l.start(),W==="record"){F.toggle();return}if(W==="captureQuality"){F.cycle();return}if(W==="next"||W==="moment"){let ee=N.choose(W==="moment"?+Z.dataset.moment:void 0);M(),!p&&!v&&e.film===null&&!e.photo&&se("\u5929\u65F6\u6D41\u8F6C\u3000\xB7\u3000"+As.find(([Xe])=>Xe===ee)[1]+"\u3000"+To(ee),1600);return}if(W==="weather"){let ee=Z?.dataset.weather;O.choose(ee===void 0?void 0:+ee)&&(s.weather=O.index,G(),M(),ee===void 0&&!p&&!v&&e.film===null&&!e.photo&&se("\u5929\u8272\u6E10\u53D8\u3000\xB7\u3000"+Oi[O.index].name,1460));return}switch(W!=="mode"&&l.cue("select"),W){case"hours":e.film!==null&&pe(),e.photo=null,v=!1,ge(),p=p==="hours"?"":"hours";break;case"flow":N.toggle();break;case"rate":N.rate();break;case"look":N.look();break;case"rainbow":N.look(!0),p="";break;case"lock":s.autoLock=!s.autoLock,K.preference();break;case"menu":case"map":W==="map"&&e.film!==null&&pe(),W==="map"&&(e.photo=null),p=p===W?"":W,v=!1,ge(),p==="map"&&(m=e.mark>=0?e.mark:Se,a=null,me());break;case"back":p?p="":e.photo?e.photo=null:v?v=!1:e.film!==null?pe():p="menu",ge();break;case"mark":if(m===-2){xe(Se);break}e.mark=e.mark===m?-1:m,p="";break;case"slow":e.toggleSlow()&&(P(),se(e.gait.slow?"\u6162\u8D70":"\u6062\u590D\u6B65\u884C",940));break;case"land":e.film!==null&&pe(),e.land();break;case"stroll":if(!e.stroll(m,a)){Et("maptip","\u6B64\u5904\u96BE\u4EE5\u843D\u811A\uFF0C\u8BF7\u9009\u66F4\u5E73\u7F13\u7684\u5CB8\u8FB9");return}p="",ge(),e.mark=-1;break;case"go":e.jump(m,a),p="",ge(),e.mark=-1;break;case"skim":case"rise":{e.airway(W),p="",ge(),e.mark=-1;let ee=matchMedia("(pointer:coarse)").matches;se(W==="skim"?ee?"\u6309\u4F4F\u300C\u51B2\u300D\u63A0\u8FC7\u4E91\u6D77":"\u6309\u4F4F Shift \u63A0\u4E91\u3000\u6309\u4F4F X \u56DE\u671B":ee?"\u6309\u4F4F\u300C\u5347\u300D\u548C\u300C\u51B2\u300D\u7A7F\u4E91":"\u6309\u4F4F\u7A7A\u683C\u548C Shift \u7A7F\u4E91",2560);break}case"tour":if(e.film!==null&&!p){pe();return}p="",v=!1,y=!1,ge(),e.begin();break;case"pause":e.film!==null&&(y=!y);break;case"take":pe();break;case"mode":e.film!==null&&pe(),e.light=!e.light,l.cue("change",e.light),e.gait.phase==="walk"&&se("\u8D77\u98DE\u65B9\u5F0F\u3000"+(e.light?"\u9041\u5149":"\u5FA1\u5251"),1240);break;case"photo":if(e.film!==null&&pe(),e.photo)e.photo=null;else{let ee=e.rear>.001&&!e.fp,Xe=e.gait.phase==="walk";e.fp=!1,v=!1,e.photo={yaw:ee?e.viewYaw:e.look+e.orbitX,pitch:ee?e.viewAngle:e.pitch+e.orbitY,dist:ee?e.viewDistance:Xe?(3.57+.33*e.runView)*e.distanceZoom:6*e.zoom,footOffset:.202*e.gait.weight,fov:Xe?54.5+2.6*e.runView:49,hide:!1}}ge();break;case"portrait":e.portrait();break;case"model":e.photo&&(e.photo.hide=!e.photo.hide);break;case"save":{let ee=document.createElement("a");ee.download="\u5251\u6E38-"+qe("loc").textContent+"-"+Date.now()+".png",ee.href=t.toDataURL("image/png"),ee.click(),se("\u5DF2\u4FDD\u5B58\u7559\u5F71");break}case"audio":s.muted=!s.muted;break;case"auto":e.auto=!e.auto;break;case"quality":s.quality=(s.quality+1)%3,n(s.quality);break;case"shake":e.shake=s.shake=!s.shake;break;case"friend":e.paired=s.paired=!e.paired;break;case"fp":e.fp=!e.fp;break;case"music":s.music=!s.music;break;case"gold":e.found.size===8&&(e.gold=s.gold=!e.gold);break;case"hide":v=!v;break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>se("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break}ne(),M(),K.restore(),["go","land","stroll","mode","auto","fp","take","rise","skim"].includes(W)&&!_&&!e.watch&&K.key()}document.querySelectorAll("[data-icon]").forEach(W=>W.innerHTML=Ti(W.dataset.icon)),qe("controls").innerHTML=(matchMedia("(pointer:coarse)").matches?q_:X_).map(([W,Z])=>"<div><span>"+W+"</span><b>"+Z+"</b></div>").join(""),qe("volume").oninput=W=>{s.volume=+W.target.value,s.muted=!1,qe("sound").innerHTML=Ti("sound"),l.sync(),M()};let ce=new WeakMap,Re=new Map;document.addEventListener("pointerdown",W=>{if(W.pointerType!=="touch")return;let Z=W.target.closest("button[data-act],button[data-index]");Z&&Re.set(W.pointerId,{el:Z,x:W.clientX,y:W.clientY,time:W.timeStamp,id:W.pointerId})}),document.addEventListener("pointercancel",W=>Re.delete(W.pointerId)),document.addEventListener("pointermove",W=>{let Z=Re.get(W.pointerId);Z&&Math.hypot(Z.x-W.clientX,Z.y-W.clientY)>12&&Re.delete(Z.id)}),document.addEventListener("pointerup",W=>{let Z=Re.get(W.pointerId);if(Re.delete(W.pointerId),!Z||W.timeStamp-Z.time>610||Math.hypot(Z.x-W.clientX,Z.y-W.clientY)>12)return;let ee=Z.el;ce.set(ee,Z),setTimeout(()=>{Z.delivered||ce.get(ee)!==Z||!ee.contains(document.elementFromPoint(Z.x,Z.y))||(Z.replayed=!0,ee.click())},96)}),document.addEventListener("click",W=>{let Z=W.target.closest("button"),ee=Z&&ce.get(Z);if(ee&&W.isTrusted&&W.detail&&W.timeStamp-ee.time<1100&&W.pointerType!=="mouse"&&(!W.pointerId||W.pointerId===ee.id)){if(ee.replayed)return;ee.delivered=!0}Z&&(Z.blur(),Z.dataset.act&&Te(Z.dataset.act,Z),Z.dataset.index!==void 0&&xe(+Z.dataset.index)),W.target===qe("panel")&&Te("back")});let Me={F9:"record",KeyN:"weather",KeyZ:"land",KeyY:"next",KeyG:"next",KeyT:"tour",KeyM:"map",Escape:"back",KeyP:"photo",KeyF:"full",KeyK:"audio",KeyR:"auto",KeyE:"friend",KeyQ:"mode",KeyV:"fp",KeyH:"hide",KeyB:"pause"},be="KeyW KeyS KeyA KeyD Space ShiftLeft ShiftRight ControlLeft ControlRight KeyC KeyX ArrowUp ArrowDown ArrowLeft ArrowRight".split(" ");window.addEventListener("keydown",W=>{let Z=W.code,ee=Z==="ControlLeft"||Z==="ControlRight";if(!(W.altKey||W.metaKey||W.ctrlKey&&!ee&&!(j()&&e.gait.phase==="walk"&&be.includes(Z)))&&!(W.target.type==="range"&&(Z.startsWith("Arrow")||Z==="Home"||Z==="End"))){if(Z==="KeyL"&&j()){W.preventDefault(),W.repeat||K.toggle();return}if(!(!be.includes(Z)&&!Me[Z]&&Z!=="Enter")&&(W.preventDefault(),!W.repeat)){if(l.start(),Z==="F9"){Te("record");return}if(Me[Z]==="next"||Me[Z]==="weather"){(!p||p==="hours")&&Te(Me[Z]);return}if(!(p&&!["Escape","KeyM","KeyK"].includes(Z))){if(e.photo){Z==="Enter"&&Te("save"),["KeyP","KeyH","KeyK","Escape","KeyF","KeyM"].includes(Z)&&Te(Me[Z]),Z==="KeyV"&&Te("model"),Z==="KeyQ"&&Te("portrait");return}if(be.includes(Z)){if(e.film!==null&&pe(),!_&&!e.watch&&K.key(),ee&&e.gait.phase==="walk"){Te("slow");return}Z==="KeyS"&&(e.auto=!1,bn("auto",!0)),Z==="Space"&&e.gait.phase==="walk"&&e.land(),r.add(Z)}else Me[Z]&&Te(Me[Z])}}}}),window.addEventListener("keyup",W=>r.delete(W.code)),window.addEventListener("blur",()=>{ge(),K.suspend()}),document.addEventListener("visibilitychange",()=>{ge(),document.hidden?l.suspend():l.resume()}),t.addEventListener("pointerdown",W=>{if(l.start(),x=performance.now(),e.film!==null){qe("filmbar").classList.remove("hide");return}W.pointerType==="mouse"&&W.button===0&&!e.photo&&K.click(),W.pointerType!=="mouse"&&t.setPointerCapture(W.pointerId);let Z=!e.photo&&!e.fp&&W.button===2;e.watch=Z,Z&&(k.clear(),e.recenter=!1),_={id:W.pointerId,x:W.clientX,y:W.clientY,side:Z},W.pointerType==="touch"&&(h.set(W.pointerId,_),c=f(),h.size>1&&!e.photo&&!e.fp&&(e.watch=!0,e.recenter=!1))}),window.addEventListener("pointermove",W=>{if(e.film!==null&&(x=performance.now(),qe("filmbar").classList.remove("hide")),K.locked()){if(!j())return;k.locked(W.movementX,W.movementY,W.timeStamp,innerWidth,innerHeight);return}if(h.size>=2&&h.has(W.pointerId)){let Z=h.get(W.pointerId);e.watch&&k.move((W.clientX-Z.x)*.00421,(Z.y-W.clientY)*.00348,!0),Z.x=W.clientX,Z.y=W.clientY;let ee=f();ee>6&&c>6&&u(c/ee),c=ee;return}if(_&&_.id===W.pointerId){let Z=W.pointerType==="touch"?.0056:.0038;_.side?k.move((W.clientX-_.x)*.00625,(_.y-W.clientY)*.00481,!0):k.move((W.clientX-_.x)*Z,(_.y-W.clientY)*Z*.82),_.x=W.clientX,_.y=W.clientY}if(w&&w.id===W.pointerId){let Z=W.clientX-w.x,ee=W.clientY-w.y,Xe=Math.max(37,Math.hypot(Z,ee));o.x=Z/Xe,o.y=-ee/Xe,qe("joy").firstElementChild.style.transform="translate("+o.x*37+"px,"+-o.y*37+"px)"}});for(let W of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(W,Z=>{h.delete(Z.pointerId)&&h.size<2&&(e.watch=!1,c=0),_?.id===Z.pointerId&&(_=h.values().next().value||null,e.watch=!1),w?.id===Z.pointerId&&(w=null,o.x=o.y=0,qe("joy").firstElementChild.style.transform=""),Z.target.dataset?.hold&&r.delete(Z.target.dataset.hold)});qe("joy").onpointerdown=W=>{qe("joy").setPointerCapture(W.pointerId),w={id:W.pointerId,x:W.clientX,y:W.clientY},l.start()},document.querySelectorAll("[data-hold]").forEach(W=>W.onpointerdown=Z=>{l.start(),W.setPointerCapture(Z.pointerId),W.onlostpointercapture=()=>r.delete(W.dataset.hold),W.dataset.hold==="Space"&&e.gait.phase==="walk"&&e.land(),r.add(W.dataset.hold)}),t.onwheel=W=>{u(Math.exp(ze(W.deltaY,-333,333)*92e-5))},t.oncontextmenu=W=>W.preventDefault(),t.ondblclick=W=>{W.button===0&&!s.autoLock&&j()&&!K.locked()&&K.toggle()};let _e=0,ye="",Se=0,Ae=0,H=10;for(let W=-72;W<144;W++){let Z=W*20;ye+='<i style="left:'+Z+"px;height:"+(W%3===0?9:4)+'px"></i>',W%9===0&&(ye+='<b style="left:'+Z+'px">'+["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][(W/9+8)%8]+"</b>")}qe("ticks").innerHTML=ye,qe("ticks").style.width="4320px";function et(W){let Z=performance.now();if(G(),N.update(!1,p==="hours"),l.update(e,W,!!p||y||!!e.photo,p==="hours"),F.frame(Z),p||e.photo)return;if(e.burst<H&&e.burst<.08&&!y&&l.cue("dash"),H=e.burst,e.film!==null){let J=Math.floor(e.film);Et("time","00:"+String(Math.min(59,J)).padStart(2,"0")+" / 01:00"),qe("filmbar").firstElementChild.style.width=e.film/60*100+"%",qe("filmbar").classList.toggle("hide",!y&&Z-x>3100),e.film>=60&&(pe(),se("\u81EA\u5728\u98DE\u884C"));return}P();let ee=g(e.p,W,e.transit);Se=ee.site,Et("loc",bh[ee.id][0]),ee.arrival&&oe(ee.id);let Xe=Math.ceil(e.spirit);qe("mana").textContent!==String(Xe)&&(Et("mana",Xe),qe("spirit").setAttribute("aria-valuenow",Xe));let Le=qe("spirit");Le.style.setProperty("--power",e.spirit.toFixed(2)+"%"),Le.classList.toggle("recover",!e.takeoff&&e.spirit<99.99&&e.rest>.43),Le.classList.toggle("low",e.spirit<15||e.resting);let Be=e.gait.phase==="walk";ti.forEach((J,ve)=>{let le=Be&&yh[ve],we=le&&Math.hypot(e.p.x-le[0],e.p.z-le[1])<54,Ie=kr(e.p,ve)<(ve===5?470:215)&&Math.abs(e.p.y-(J[3]>0?J[3]:i.ground(J[1],J[2])-J[3]))<(ve===5?410:270);(we||Ie)&&(e.found.has(ve)||(e.found.add(ve),M(),l.cue("visit"),e.found.size===8?se("\u516B\u666F\u5DF2\u9F50 \xB7 \u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501",3600):ee.arrival||se("\u5C71\u6CB3\u7559\u5370 \xB7 "+J[0])),e.mark===ve&&(e.mark=-1))}),Et("score",e.found.size+" / 8"),Be&&Et("styleName",e.gait.hurry&&e.speed>.18?"\u5954\u8DD1":e.gait.slow?"\u6162\u8D70":"\u6B65\u884C"),Et("velocity",Be&&e.speed>.05?e.speed.toFixed(1):Math.round(e.speed)),Et("elevation",Math.round(e.p.y));let U=qe("meter"),L=15+85*ze(e.speed/(Be?Uo.run:W_))+" 100";if(U.getAttribute("stroke-dasharray")!==L&&U.setAttribute("stroke-dasharray",L),_e=((Be?e.look:e.heading)*180/Math.PI%360+360)%360,qe("ticks").style.transform="translateX("+-4*_e+"px)",(e.speed>6||Be&&e.speed>.22)&&(Ae=Z),qe("hud").classList.toggle("flying",e.speed>6||Ae>0&&Z-Ae<1450),bn("guide",e.mark<0),e.mark>=0){let J=ti[e.mark],ve=Math.atan2(J[1]-e.p.x,e.p.z-J[2])-e.look,le=Math.atan2(Math.sin(ve),Math.cos(ve));qe("guide").style.left=ze(50+le*44,10,90)+"%";let we=qe("guide").lastElementChild,Ie=J[0]+" \xB7 "+Math.round(kr(e.p,e.mark))+" m"+(J[3]>e.p.y+270?" \u2191":e.p.y>Math.max(0,J[3])+380?" \u2193":"");we.textContent!==Ie&&(we.textContent=Ie)}}return addEventListener("resize",()=>n(s.quality)),ne(),n(s.quality),{keys:r,joy:o,ui:et,pref:s,pan:k,prepareMap:Q,focus:N.focus,get destination(){return p==="map"?a||ti[m]:null},get halt(){return y||!!p},get preview(){return p==="hours"},get photo(){return!!e.photo}}}var Ur=document.querySelector("#sky"),Or=document.querySelector("#load");async function Y_(){let i=em(E=>Or.textContent="\u6B63\u5728\u94FA\u5C55\u5C71\u6CB3\u3000"+Math.round(60*E)+"%"),{scene:e,fx:t,camera:n,resize:s,render:r,prepare:o}=Qp(Ur);await new Promise(requestAnimationFrame);let l=ef(),h=ef(!0),c=mf(),u=await i;Or.textContent="\u7ED8\u5236\u82B1\u8349\u4E0E\u4E91\u5C42\u300062%",await new Promise(requestAnimationFrame);let f=um(e,u);e.add(l.root,h.root);let a=f0(e,u,c),p=w0(e,u),v=Im(e,u),y=z0(u,l,h,n),d=Rf(t),m=Rf(t,!0),x=Cf(t),b=Z0(u,y,Ur,s);y.step(0,new Set,{x:0,y:0});let _=p.prepare(0,n,b.pref.quality,E=>{Or.textContent="\u94FA\u5C55\u8FDC\u5C71\u4E0E\u6797\u6D77\u3000"+Math.round(65+30*E)+"%"}).then(()=>{Or.textContent="\u6C47\u805A\u5929\u5149\u300096%"}),w=o(f);b.prepareMap(),await Promise.all([_,w]),await new Promise(requestAnimationFrame);let M=performance.now(),g=!0,S=0,T=0;function A(E){let I=Math.min(.064,Math.max(0,(E-M)*.001));M=E;let R=b.pref.quality;if(!b.halt||b.preview||Ur.width!==S||Ur.height!==T){!g&&(b.preview||y.photo&&!b.halt)&&y.weather.advance(I,y.p.y,!y.photo),!g&&b.preview&&y.timeShift.advance(y,I,!1),!g&&(!b.halt||b.preview)&&b.focus(I),(b.halt||g)&&(I=0),b.pan.tick(I),y.step(I,b.keys,b.joy);let C=y.clock,P=Math.min(1,y.speed/(96*(y.film!==null?1:Fs)));if(a(C,y.p,y.boost,y.v,y),p.update(C,I,n,R),v.update(C,I,n),f.update(C,I,n,R),d(C,I,l.root,n,y.flight,P,y.boost,l.root.visible,y.gold,y),m(C,I,h.root,n,y.flight,P,y.boost,h.root.visible,!1,y),x(y.p,l.root.quaternion,l.root.visible?y.burst:2,y,n),r(f,C,y.p,y.photo?0:y.boost,y.photo?0:y.pulse,y),g)for(let F=0;F<(R?5:2);F++)r(f,C,y.p,0,0,y);S=Ur.width,T=Ur.height}p.preview(b.destination,R),b.ui(I),g&&(g=!1,Or.textContent="\u98CE\u8D77",document.getElementById("splash").style.opacity="0",setTimeout(()=>document.getElementById("splash").hidden=!0,770)),requestAnimationFrame(A)}requestAnimationFrame(A)}Ur.addEventListener("webglcontextlost",i=>{i.preventDefault(),Or.textContent="\u56FE\u5F62\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";let e=document.getElementById("splash");e.hidden=!1,e.style.opacity=1});Y_().catch(i=>{console.error(i),Or.textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5"});})();
