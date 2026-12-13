(()=>{var tf=0,eh=1,nf=2;var Io=1,sf=2,Pr=3,Ei=0,En=1,rt=2,Vs=0,Lr=1,Ci=2,th=3,nh=4,rf=5;var Gs=100,of=101,af=102,lf=103,cf=104,hf=200,uf=201,ff=202,df=203,ih=204,sh=205,pf=206,mf=207,gf=208,xf=209,vf=210,yf=211,_f=212,Mf=213,bf=214,Ia=0,Pa=1,La=2,Mr=3,Da=4,Na=5,Fa=6,Ua=7,Po=0,Sf=1,wf=2,Ri=0,rh=1,oh=2,ah=3,lh=4,ch=5,hh=6,uh=7;var fh=300,Hs=301,Dr=302,al=303,ll=304,Ut=1e3,bi=1001,$i=1002,nn=1003,Tf=1004;var Lo=1005;var it=1006,cl=1007;var zt=1008;var yn=1009,dh=1010,ph=1011,Nr=1012,hl=1013,Cn=1014,Nn=1015,Rn=1016,ul=1017,fl=1018,Ws=1020,mh=35902,gh=35899,xh=1021,vh=1022,un=1023,Ji=1026,es=1027,fn=1028,dl=1029,bs=1030,pl=1031;var ml=1033,Do=33776,No=33777,Fo=33778,Uo=33779,gl=35840,xl=35841,vl=35842,yl=35843,_l=36196,Ml=37492,bl=37496,Sl=37488,wl=37489,zo=37490,Tl=37491,Al=37808,El=37809,Cl=37810,Rl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Fl=37817,Ul=37818,zl=37819,Ol=37820,kl=37821,Bl=36492,Vl=36494,Gl=36495,Hl=36283,Wl=36284,Oo=36285,Xl=36286;var oo=2300,za=2301,Ca=2302,qc=2303,Yc=2400,Zc=2401,$c=2402;var Af=3200;var ko=0,Ef=1,ts="",Xn="srgb",ao="srgb-linear",lo="linear",xt="srgb";var Ra=7680;var Cf=519,Rf=512,If=513,Pf=514,Xs=515,Lf=516,Df=517,yh=518,_h=519,Mh=35044,Ss=35048,ns=35040;var bh="300 es",ii=2e3,br=2001;function lm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){let i=co("canvas");return i.style.display="block",i}var wu={},Sr=null;function ho(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function Ff(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Ff(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Ff(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function io(...i){let e=i.join(" ");e in wu||(wu[e]=!0,Be(...i))}function Uf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zf={[Ia]:Ia,[La]:Fa,[Da]:Da,[Mr]:Na,[Pa]:Pa,[Fa]:La,[Ua]:Ua,[Na]:Mr},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,so=Math.PI/180,wr=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Sh(i,e){return(i%e+e)%e}function hm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function um(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function fm(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function dm(i,e=1){return e-Math.abs(Sh(i,e*2)-e)}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xm(i,e){return i+Math.random()*(e-i)}function vm(i){return i*(.5-Math.random())}function ym(i){i!==void 0&&(Tu=i);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _m(i){return i*so}function Mm(i){return i*wr}function bm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Sm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),l=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,h*f,h*l,a*c);break;case"YZY":i.set(h*l,a*u,h*f,a*c);break;case"ZXZ":i.set(h*f,h*l,a*u,a*c);break;case"XZX":i.set(a*u,h*p,h*d,a*c);break;case"YXY":i.set(h*d,a*u,h*p,a*c);break;case"ZYZ":i.set(h*p,h*d,a*u,a*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,e){if(e.constructor===Float32Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ah(i,e){if(e.constructor===Float32Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Zn={DEG2RAD:so,RAD2DEG:wr,generateUUID:ws,clamp:nt,euclideanModulo:Sh,mapLinear:hm,inverseLerp:um,lerp:ro,damp:fm,pingpong:dm,smoothstep:pm,smootherstep:mm,randInt:gm,randFloat:xm,randFloatSpread:vm,seededRandom:ym,degToRad:_m,radToDeg:Mm,isPowerOfTwo:bm,ceilPowerOfTwo:Sm,floorPowerOfTwo:wh,setQuaternionFromProperEuler:wm,normalize:Ah,denormalize:Th},ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],l=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||h!==l||c!==d||u!==p){let m=h*l+c*d+u*p+f*y;m<0&&(l=-l,d=-d,p=-p,y=-y,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);x=Math.sin(x*v)/w,a=Math.sin(a*v)/w,h=h*x+l*a,c=c*x+d*a,u=u*x+p*a,f=f*x+y*a}else{h=h*x+l*a,c=c*x+d*a,u=u*x+p*a,f=f*x+y*a;let v=1/Math.sqrt(h*h+c*c+u*u+f*f);h*=v,c*=v,u*=v,f*=v}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o],l=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+h*d-c*l,e[t+1]=h*p+u*l+c*f-a*d,e[t+2]=c*p+u*d+a*l-h*f,e[t+3]=u*p-a*f-h*l-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),l=h(n/2),d=h(s/2),p=h(r/2);switch(o){case"XYZ":this._x=l*u*f+c*d*p,this._y=c*d*f-l*u*p,this._z=c*u*p+l*d*f,this._w=c*u*f-l*d*p;break;case"YXZ":this._x=l*u*f+c*d*p,this._y=c*d*f-l*u*p,this._z=c*u*p-l*d*f,this._w=c*u*f+l*d*p;break;case"ZXY":this._x=l*u*f-c*d*p,this._y=c*d*f+l*u*p,this._z=c*u*p+l*d*f,this._w=c*u*f-l*d*p;break;case"ZYX":this._x=l*u*f-c*d*p,this._y=c*d*f+l*u*p,this._z=c*u*p-l*d*f,this._w=c*u*f+l*d*p;break;case"YZX":this._x=l*u*f+c*d*p,this._y=c*d*f+l*u*p,this._z=c*u*p-l*d*f,this._w=c*u*f-l*d*p;break;case"XZY":this._x=l*u*f-c*d*p,this._y=c*d*f-l*u*p,this._z=c*u*p+l*d*f,this._w=c*u*f+l*d*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],c=t[2],u=t[6],f=t[10],l=n+a+f;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(u-h)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(h+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*h,this._y=s*u+o*h+r*a-n*c,this._z=r*u+o*c+n*h-s*a,this._w=o*u-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let h=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);h=Math.sin(h*c)/u,t=Math.sin(t*c)/u,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+h*c+o*f-a*u,this.y=n+h*u+a*c-r*f,this.z=s+h*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new k,Au=new vn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c)}set(e,t,n,s,r,o,a,h,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],u=n[4],f=n[7],l=n[2],d=n[5],p=n[8],y=s[0],m=s[3],x=s[6],v=s[1],w=s[4],_=s[7],S=s[2],M=s[5],g=s[8];return r[0]=o*y+a*v+h*S,r[3]=o*m+a*w+h*M,r[6]=o*x+a*_+h*g,r[1]=c*y+u*v+f*S,r[4]=c*m+u*w+f*M,r[7]=c*x+u*_+f*g,r[2]=l*y+d*v+p*S,r[5]=l*m+d*w+p*M,r[8]=l*x+d*_+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],f=u*o-a*c,l=a*h-u*r,d=c*r-o*h,p=t*f+n*l+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=l*y,e[4]=(u*t-s*h)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*h-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-s*c,s*h,-s*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(e,t)),this}rotate(e){return io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wc=new Ye,Eu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:Eu,fromXYZ:Cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Eu,fromXYZ:Cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var lt=Tm();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=co("canvas")),or.width=e.width,or.height=e.height;let s=or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Am=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tc(s[o].image)):r.push(Tc(s[o]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Em=0,Ac=new k,Bt=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=it,o=zt,a=un,h=yn,c=i.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ws(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ut:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case $i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ut:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case $i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=fh;Bt.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],u=h[4],f=h[8],l=h[1],d=h[5],p=h[9],y=h[2],m=h[6],x=h[10];if(Math.abs(u-l)<.01&&Math.abs(f-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+l)<.1&&Math.abs(f+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,_=(d+1)/2,S=(x+1)/2,M=(u+l)/4,g=(f+y)/4,b=(p+m)/4;return w>_&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=g/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-y)*(f-y)+(l-u)*(l-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-y)/v,this.z=(l-u)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:it,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:it,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yt=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ar=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,h,c,u,f,l,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c,u,f,l,d,p,y,m)}set(e,t,n,s,r,o,a,h,c,u,f,l,d,p,y,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=h,x[2]=c,x[6]=u,x[10]=f,x[14]=l,x[3]=d,x[7]=p,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let l=o*u,d=o*f,p=a*u,y=a*f;t[0]=h*u,t[4]=-h*f,t[8]=c,t[1]=d+p*c,t[5]=l-y*c,t[9]=-a*h,t[2]=y-l*c,t[6]=p+d*c,t[10]=o*h}else if(e.order==="YXZ"){let l=h*u,d=h*f,p=c*u,y=c*f;t[0]=l+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=y+l*a,t[10]=o*h}else if(e.order==="ZXY"){let l=h*u,d=h*f,p=c*u,y=c*f;t[0]=l-y*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=y-l*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let l=o*u,d=o*f,p=a*u,y=a*f;t[0]=h*u,t[4]=p*c-d,t[8]=l*c+y,t[1]=h*f,t[5]=y*c+l,t[9]=d*c-p,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let l=o*h,d=o*c,p=a*h,y=a*c;t[0]=h*u,t[4]=y-l*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=l-y*f}else if(e.order==="XZY"){let l=o*h,d=o*c,p=a*h,y=a*c;t[0]=h*u,t[4]=-f,t[8]=c*u,t[1]=l*f+y,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=y*f+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Rm)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ds.crossVectors(n,Hn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ds.crossVectors(n,Hn)),ds.normalize(),ra.crossVectors(Hn,ds),s[0]=ds.x,s[4]=ra.x,s[8]=Hn.x,s[1]=ds.y,s[5]=ra.y,s[9]=Hn.y,s[2]=ds.z,s[6]=ra.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],u=n[1],f=n[5],l=n[9],d=n[13],p=n[2],y=n[6],m=n[10],x=n[14],v=n[3],w=n[7],_=n[11],S=n[15],M=s[0],g=s[4],b=s[8],A=s[12],T=s[1],E=s[5],I=s[9],R=s[13],C=s[2],D=s[6],F=s[10],z=s[14],B=s[3],N=s[7],O=s[11],W=s[15];return r[0]=o*M+a*T+h*C+c*B,r[4]=o*g+a*E+h*D+c*N,r[8]=o*b+a*I+h*F+c*O,r[12]=o*A+a*R+h*z+c*W,r[1]=u*M+f*T+l*C+d*B,r[5]=u*g+f*E+l*D+d*N,r[9]=u*b+f*I+l*F+d*O,r[13]=u*A+f*R+l*z+d*W,r[2]=p*M+y*T+m*C+x*B,r[6]=p*g+y*E+m*D+x*N,r[10]=p*b+y*I+m*F+x*O,r[14]=p*A+y*R+m*z+x*W,r[3]=v*M+w*T+_*C+S*B,r[7]=v*g+w*E+_*D+S*N,r[11]=v*b+w*I+_*F+S*O,r[15]=v*A+w*R+_*z+S*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],c=e[13],u=e[2],f=e[6],l=e[10],d=e[14],p=e[3],y=e[7],m=e[11],x=e[15],v=h*d-c*l,w=a*d-c*f,_=a*l-h*f,S=o*d-c*u,M=o*l-h*u,g=o*f-a*u;return t*(y*v-m*w+x*_)-n*(p*v-m*S+x*M)+s*(p*w-y*S+x*g)-r*(p*_-y*M+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],h=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*h)+s*(r*c-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],f=e[9],l=e[10],d=e[11],p=e[12],y=e[13],m=e[14],x=e[15],v=t*a-n*o,w=t*h-s*o,_=t*c-r*o,S=n*h-s*a,M=n*c-r*a,g=s*c-r*h,b=u*y-f*p,A=u*m-l*p,T=u*x-d*p,E=f*m-l*y,I=f*x-d*y,R=l*x-d*m,C=v*R-w*I+_*E+S*T-M*A+g*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=(a*R-h*I+c*E)*D,e[1]=(s*I-n*R-r*E)*D,e[2]=(y*g-m*M+x*S)*D,e[3]=(l*M-f*g-d*S)*D,e[4]=(h*T-o*R-c*A)*D,e[5]=(t*R-s*T+r*A)*D,e[6]=(m*_-p*g-x*w)*D,e[7]=(u*g-l*_+d*w)*D,e[8]=(o*I-a*T+c*b)*D,e[9]=(n*T-t*I-r*b)*D,e[10]=(p*M-y*_+x*v)*D,e[11]=(f*_-u*M-d*v)*D,e[12]=(a*A-o*E-h*b)*D,e[13]=(t*E-n*A+s*b)*D,e[14]=(y*w-p*S-m*v)*D,e[15]=(u*S-f*w+l*v)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,u*a+n,u*h-s*o,0,c*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,c=r+r,u=o+o,f=a+a,l=r*c,d=r*u,p=r*f,y=o*u,m=o*f,x=a*f,v=h*c,w=h*u,_=h*f,S=n.x,M=n.y,g=n.z;return s[0]=(1-(y+x))*S,s[1]=(d+_)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(l+x))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+w)*g,s[9]=(m-v)*g,s[10]=(1-(l+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),h=ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pi.copy(this);let c=1/o,u=1/a,f=1/h;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,t.setFromRotationMatrix(pi),n.x=o,n.y=a,n.z=h,this}makePerspective(e,t,n,s,r,o,a=ii,h=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),l=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(h)p=r/(o-r),y=o*r/(o-r);else if(a===ii)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===br)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,h=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),l=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(h)p=1/(o-r),y=o/(o-r);else if(a===ii)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===br)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=l,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new k,pi=new je,Cm=new k(0,0,0),Rm=new k(1,1,1),ds=new k,ra=new k,Hn=new k,Ru=new je,Iu=new vn,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],u=s[9],f=s[2],l=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Im=0,Pu=new k,lr=new vn,Hi=new je,oa=new k,Kr=new k,Pm=new k,Lm=new vn,Lu=new k(1,0,0),Du=new k(0,1,0),Nu=new k(0,0,1),Fu={type:"added"},Dm={type:"removed"},cr={type:"childadded",child:null},Ec={type:"childremoved",child:null},Yt=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new wi,n=new vn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Ye}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Du,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Pu.copy(e).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Du,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Kr,oa,this.up):Hi.lookAt(oa,Kr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Hi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fu),cr.child=e,this.dispatchEvent(cr),cr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fu),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let f=h[c];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),l=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let h=[];for(let c in a){let u=a[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new k(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],l=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&l>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&l<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Sh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Cc(o,r,e+1/3),this.g=Cc(o,r,e),this.b=Cc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return lt.workingToColorSpace(xn.copy(this),e),Math.round(nt(xn.r*255,0,255))*65536+Math.round(nt(xn.g*255,0,255))*256+Math.round(nt(xn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,u=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Xn){lt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(aa);let n=ro(ps.h,aa.h,t),s=ro(ps.s,aa.s,t),r=ro(ps.l,aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ne;Ne.NAMES=Of;var po=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cr=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new k,Wi=new k,Rc=new k,Xi=new k,hr=new k,ur=new k,Uu=new k,Ic=new k,Pc=new k,Lc=new k,Dc=new $e,Nc=new $e,Fc=new $e,vs=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Wi.subVectors(n,t),Rc.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Wi),h=mi.dot(Rc),c=Wi.dot(Wi),u=Wi.dot(Rc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let l=1/f,d=(c*h-a*u)*l,p=(o*u-a*h)*l;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Xi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Xi.x),h.addScaledVector(o,Xi.y),h.addScaledVector(a,Xi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Dc.setScalar(0),Nc.setScalar(0),Fc.setScalar(0),Dc.fromBufferAttribute(e,t),Nc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dc,r.x),o.addScaledVector(Nc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Wi.subVectors(e,t),mi.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),Ic.subVectors(e,n);let h=hr.dot(Ic),c=ur.dot(Ic);if(h<=0&&c<=0)return t.copy(n);Pc.subVectors(e,s);let u=hr.dot(Pc),f=ur.dot(Pc);if(u>=0&&f<=u)return t.copy(s);let l=h*f-u*c;if(l<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),t.copy(n).addScaledVector(hr,o);Lc.subVectors(e,r);let d=hr.dot(Lc),p=ur.dot(Lc);if(p>=0&&d<=p)return t.copy(r);let y=d*c-h*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ur,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Uu.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Uu,a);let x=1/(m+y+l);return o=y*x,a=l*x,t.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),ca.subVectors(this.max,jr),fr.subVectors(e.a,jr),dr.subVectors(e.b,jr),pr.subVectors(e.c,jr),ms.subVectors(dr,fr),gs.subVectors(pr,dr),zs.subVectors(fr,pr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-zs.z,zs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,zs.z,0,-zs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-zs.y,zs.x,0];return!Uc(t,fr,dr,pr,ca)||(t=[1,0,0,0,1,0,0,0,1],!Uc(t,fr,dr,pr,ca))?!1:(ha.crossVectors(ms,gs),t=[ha.x,ha.y,ha.z],Uc(t,fr,dr,pr,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new k,new k,new k,new k,new k,new k,new k,new k],gi=new k,la=new sn,fr=new k,dr=new k,pr=new k,ms=new k,gs=new k,zs=new k,jr=new k,ca=new k,ha=new k,Os=new k;function Uc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),h=e.dot(Os),c=t.dot(Os),u=n.dot(Os);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>a)return!1}return!0}var kt=new k,ua=new ze,Fm=0,qt=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.array)}};var mo=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Um=new sn,Qr=new k,zc=new k,qn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Um.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(zc)),this.expandByPoint(Qr.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zm=0,ni=new je,Oc=new Yt,mr=new k,Wn=new sn,eo=new sn,tn=new k,ht=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lm(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Wn.min,eo.min),Wn.expandByPoint(tn),tn.addVectors(Wn.max,eo.max),Wn.expandByPoint(tn)):(Wn.expandByPoint(eo.min),Wn.expandByPoint(eo.max))}Wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),h&&(mr.fromBufferAttribute(e,c),tn.add(mr)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new k,h[A]=new k;let u=new k,f=new k,l=new k,d=new ze,p=new ze,y=new ze,m=new k,x=new k;function v(A,T,E){c[A]=c[T]=c[E]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),l.fromBufferAttribute(n,E),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,E),f.sub(u),l.sub(u),p.sub(d),y.sub(d);let I=1/(p.x*y.y-y.x*p.y);isFinite(I)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(l,-p.y).multiplyScalar(I),x.copy(l).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(I),a[A].add(m),a[T].add(m),a[E].add(m),h[A].add(x),h[T].add(x),h[E].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,T=w.length;A<T;++A){let E=w[A],I=E.start,R=E.count;for(let C=I,D=I+R;C<D;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new k,S=new k,M=new k,g=new k;function b(A){M.fromBufferAttribute(s,A),g.copy(M);let T=a[A];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),S.crossVectors(g,T);let I=S.dot(h[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,I)}for(let A=0,T=n.count;A<T;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let s=new k,r=new k,o=new k,a=new k,h=new k,c=new k,u=new k,f=new k;if(e)for(let l=0,d=e.count;l<d;l+=3){let p=e.getX(l+0),y=e.getX(l+1),m=e.getX(l+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),h.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let l=0,d=t.count;l<d;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),o.fromBufferAttribute(t,l+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(l+0,u.x,u.y,u.z),n.setXYZ(l+1,u.x,u.y,u.z),n.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,h){let c=a.array,u=a.itemSize,f=a.normalized,l=new c.constructor(h.length*u),d=0,p=0;for(let y=0,m=h.length;y<m;y++){a.isInterleavedBufferAttribute?d=h[y]*a.data.stride+a.offset:d=h[y]*u;for(let x=0;x<u;x++)l[p++]=c[d++]}return new qt(l,u,f)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=e(h,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let l=c[u],d=e(l,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let f=0,l=c.length;f<l;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let l=0,d=f.length;l<d;l++)u.push(f[l].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new k,Vt=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.data.array)}},kc=new k,Om=new k,km=new Ye,xi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kc.subVectors(n,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||km.getNormalMatrix(e),s=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bm=0,Ti=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Lr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yi=new k,Bc=new k,fa=new k,da=new k,xo=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),da.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=da.dot(this.direction),h=-da.dot(fa),c=da.lengthSq(),u=Math.abs(1-o*o),f,l,d,p;if(u>0)if(f=o*h-a,l=o*a-h,p=r*u,f>=0)if(l>=-p)if(l<=p){let y=1/u;f*=y,l*=y,d=f*(f+o*l+2*a)+l*(o*f+l+2*h)+c}else l=r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;else l=-r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;else l<=-p?(f=Math.max(0,-(-o*r+a)),l=f>0?-r:Math.min(Math.max(-r,-h),r),d=-f*f+l*(l+2*h)+c):l<=p?(f=0,l=Math.min(Math.max(-r,-h),r),d=l*(l+2*h)+c):(f=Math.max(0,-(o*r+a)),l=f>0?r:Math.min(Math.max(-r,-h),r),d=-f*f+l*(l+2*h)+c);else l=o>0?-r:r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bc).addScaledVector(fa,l),d}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,l=this.origin;return c>=0?(n=(e.min.x-l.x)*c,s=(e.max.x-l.x)*c):(n=(e.max.x-l.x)*c,s=(e.min.x-l.x)*c),u>=0?(r=(e.min.y-l.y)*u,o=(e.max.y-l.y)*u):(r=(e.max.y-l.y)*u,o=(e.min.y-l.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-l.z)*f,h=(e.max.z-l.z)*f):(a=(e.max.z-l.z)*f,h=(e.min.z-l.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,h=a.x,c=a.y,u=a.z,f=e.x-o.x,l=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,x=n.x-o.x,v=n.y-o.y,w=n.z-o.z,_=Math.abs(h),S=Math.abs(c),M=Math.abs(u),g,b,A,T,E,I,R,C,D,F,z,B;if(_>=S&&_>=M?(A=h,I=f,D=p,B=x,h>=0?(g=c,b=u,T=l,E=d,R=y,C=m,F=v,z=w):(g=u,b=c,T=d,E=l,R=m,C=y,F=w,z=v)):S>=M?(A=c,I=l,D=y,B=v,c>=0?(g=u,b=h,T=d,E=f,R=m,C=p,F=w,z=x):(g=h,b=u,T=f,E=d,R=p,C=m,F=x,z=w)):(A=u,I=d,D=m,B=w,u>=0?(g=h,b=c,T=f,E=l,R=p,C=y,F=x,z=v):(g=c,b=h,T=l,E=f,R=y,C=p,F=v,z=x)),A===0)return null;let N=g/A,O=b/A,W=1/A,j=T-N*I,te=E-O*I,Y=R-N*D,se=C-O*D,le=F-N*B,ue=z-O*B,ce=le*se-ue*Y,be=j*ue-te*le,H=Y*te-se*j;if(s){if(ce<0||be<0||H<0)return null}else if((ce<0||be<0||H<0)&&(ce>0||be>0||H>0))return null;let X=ce+be+H;if(X===0)return null;let ae=W*(ce*I+be*D+H*B);return(X>0?ae<0:ae>0)?null:this.at(ae/X,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Va=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ou=new je,ks=new xo,pa=new qn,ku=new k,ma=new k,ga=new k,xa=new k,Vc=new k,va=new k,Bu=new k,ya=new k,Ve=class extends Yt{constructor(e=new ht,t=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=a[h],f=r[h];u!==0&&(Vc.fromBufferAttribute(f,e),o?va.addScaledVector(Vc,u):va.addScaledVector(Vc.sub(t),u))}t.add(va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(pa.containsPoint(ks.origin)===!1&&(ks.intersectSphere(pa,ku)===null||ks.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Ou.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,l=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=l.length;p<y;p++){let m=l[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=w;_<S;_+=3){let M=a.getX(_),g=a.getX(_+1),b=a.getX(_+2);s=_a(this,x,e,n,c,u,f,M,g,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,x=y;m<x;m+=3){let v=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=_a(this,o,e,n,c,u,f,v,w,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,y=l.length;p<y;p++){let m=l[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(h.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=w;_<S;_+=3){let M=_,g=_+1,b=_+2;s=_a(this,x,e,n,c,u,f,M,g,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(h.count,d.start+d.count);for(let m=p,x=y;m<x;m+=3){let v=m,w=m+1,_=m+2;s=_a(this,o,e,n,c,u,f,v,w,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Vm(i,e,t,n,s,r,o,a){let h;if(e.side===En?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Ei,a),h===null)return null;ya.copy(a),ya.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ya);return c<t.near||c>t.far?null:{distance:c,point:ya.clone(),object:i}}function _a(i,e,t,n,s,r,o,a,h,c){i.getVertexPosition(a,ma),i.getVertexPosition(h,ga),i.getVertexPosition(c,xa);let u=Vm(i,e,t,n,ma,ga,xa,Bu);if(u){let f=new k;vs.getBarycoord(Bu,ma,ga,xa,f),s&&(u.uv=vs.getInterpolatedAttribute(s,a,h,c,f,new ze)),r&&(u.uv1=vs.getInterpolatedAttribute(r,a,h,c,f,new ze)),o&&(u.normal=vs.getInterpolatedAttribute(o,a,h,c,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let l={a,b:h,c,normal:new k,materialIndex:0};vs.getNormal(ma,ga,xa,l.normal),u.face=l,u.barycoord=f}return u}var Rt=class extends Bt{constructor(e=null,t=1,n=1,s,r,o,a,h,c=nn,u=nn,f,l){super(null,o,a,h,c,u,s,r,f,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new je,Vu=new je,Ma=[],Gu=new sn,Gm=new je,to=new Ve,no=new qn,Ki=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Gu.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),no.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Vu.multiplyMatrices(n,gr),to.matrixWorld=Vu,to.raycast(e,Ma);for(let o=0,a=Ma.length;o<a;o++){let h=Ma[o];h.instanceId=r,h.object=this,t.push(h)}Ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rt(new Float32Array(s*this.count),s,this.count,fn,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;return r[h]=a,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new qn,Hm=new ze(.5,.5),ba=new k,Ai=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],c=r[3],u=r[4],f=r[5],l=r[6],d=r[7],p=r[8],y=r[9],m=r[10],x=r[11],v=r[12],w=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,x-p,S-v).normalize(),s[1].setComponents(c+o,d+u,x+p,S+v).normalize(),s[2].setComponents(c+a,d+f,x+y,S+w).normalize(),s[3].setComponents(c-a,d-f,x-y,S-w).normalize(),n)s[4].setComponents(h,l,m,_).normalize(),s[5].setComponents(c-h,d-l,x-m,S-_).normalize();else if(s[4].setComponents(c-h,d-l,x-m,S-_).normalize(),t===ii)s[5].setComponents(c+h,d+l,x+m,S+_).normalize();else if(t===br)s[5].setComponents(h,l,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=Hm.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new je,Ga=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(Hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ai),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ha=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wu=new je,Jc=new xo,Sa=new qn,wa=new k,vo=class extends Yt{constructor(e=new ht,t=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Wu.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(Wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,f=n.attributes.position;if(c!==null){let l=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=l,y=d;p<y;p++){let m=c.getX(p);wa.fromBufferAttribute(f,m),Xu(wa,m,h,s,e,t,this)}}else{let l=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=l,y=d;p<y;p++)wa.fromBufferAttribute(f,p),Xu(wa,p,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xu(i,e,t,n,s,r,o){let a=Jc.distanceSqToPoint(i);if(a<t){let h=new k;Jc.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends Bt{constructor(e=[],t=Hs,n,s,r,o,a,h,c,u){super(e,t,n,s,r,o,a,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var hn=class extends Bt{constructor(e,t,n=Cn,s,r,o,a=nn,h=nn,c,u=Ji,f=1){if(u!==Ji&&u!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:f};super(l,s,r,o,a,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_o=class extends hn{constructor(e,t=Cn,n=Hs,s,r,o=nn,a=nn,h,c=Ji){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,h,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mo=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rr=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],f=[],l=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function p(y,m,x,v,w,_,S,M,g,b,A){let T=_/g,E=S/b,I=_/2,R=S/2,C=M/2,D=g+1,F=b+1,z=0,B=0,N=new k;for(let O=0;O<F;O++){let W=O*E-R;for(let j=0;j<D;j++){let te=j*T-I;N[y]=te*v,N[m]=W*w,N[x]=C,c.push(N.x,N.y,N.z),N[y]=0,N[m]=0,N[x]=M>0?1:-1,u.push(N.x,N.y,N.z),f.push(j/g),f.push(1-O/b),z+=1}}for(let O=0;O<b;O++)for(let W=0;W<g;W++){let j=l+W+D*O,te=l+W+D*(O+1),Y=l+(W+1)+D*(O+1),se=l+(W+1)+D*O;h.push(j,te,se),h.push(te,Y,se),B+=6}a.addGroup(d,B,A),d+=B,l+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wa=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new k,_=new k,S=new k;for(let M=0;M<t.length;M+=3)d(t[M+0],w),d(t[M+1],_),d(t[M+2],S),h(w,_,S,v)}function h(v,w,_,S){let M=S+1,g=[];for(let b=0;b<=M;b++){g[b]=[];let A=v.clone().lerp(_,b/M),T=w.clone().lerp(_,b/M),E=M-b;for(let I=0;I<=E;I++)I===0&&b===M?g[b][I]=A:g[b][I]=A.clone().lerp(T,I/E)}for(let b=0;b<M;b++)for(let A=0;A<2*(M-b)-1;A++){let T=Math.floor(A/2);A%2===0?(l(g[b][T+1]),l(g[b+1][T]),l(g[b][T])):(l(g[b][T+1]),l(g[b+1][T+1]),l(g[b+1][T]))}}function c(v){let w=new k;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(v),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function u(){let v=new k;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let _=m(v)/2/Math.PI+.5,S=x(v)/Math.PI+.5;o.push(_,1-S)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let w=o[v+0],_=o[v+2],S=o[v+4],M=Math.max(w,_,S),g=Math.min(w,_,S);M>.9&&g<.1&&(w<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function l(v){r.push(v.x,v.y,v.z)}function d(v,w){let _=v*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function p(){let v=new k,w=new k,_=new k,S=new k,M=new ze,g=new ze,b=new ze;for(let A=0,T=0;A<r.length;A+=9,T+=6){v.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),M.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),S.copy(v).add(w).add(_).divideScalar(3);let E=m(S);y(M,T+0,v,E),y(g,T+2,w,E),y(b,T+4,_,E)}}function y(v,w,_,S){S<0&&v.x===1&&(o[w]=v.x-1),_.x===0&&_.z===0&&(o[w]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Xa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],l=n[s+1]-u,d=(o-u)/l;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new ze:new k);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,h=new je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),l=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),l<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(h.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Eh(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,u,f){let l=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(h-o)/(u+f)+(h-a)/f;l*=u,d*=u,s(o,a,l,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var qu=new k,Yu=new k,Gc=new Eh,Hc=new Eh,Wc=new Eh,ji=class extends Xa{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Yu.subVectors(s[0],s[1]).add(s[0]),c=Yu);let f=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(l),d),m=Math.pow(l.distanceToSquared(u),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Gc.initNonuniformCatmullRom(c.x,f.x,l.x,u.x,p,y,m),Hc.initNonuniformCatmullRom(c.y,f.y,l.y,u.y,p,y,m),Wc.initNonuniformCatmullRom(c.z,f.z,l.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,f.x,l.x,u.x,this.tension),Hc.initCatmullRom(c.y,f.y,l.y,u.y,this.tension),Wc.initCatmullRom(c.z,f.z,l.z,u.z,this.tension));return n.set(Gc.calc(h),Hc.calc(h),Wc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var bo=class i extends Wa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Mt=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),c=a+1,u=h+1,f=e/a,l=t/h,d=[],p=[],y=[],m=[];for(let x=0;x<u;x++){let v=x*l-o;for(let w=0;w<c;w++){let _=w*f-r;p.push(_,-v,0),y.push(0,0,1),m.push(w/a),m.push(1-x/h)}}for(let x=0;x<h;x++)for(let v=0;v<a;v++){let w=v+c*x,_=v+c*(x+1),S=v+1+c*(x+1),M=v+1+c*x;d.push(w,_,M),d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zu(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=qs(i[t]);for(let s in n)e[s]=n[s]}return e}function Zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var kf={clone:qs,merge:_n},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends He{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var So=class extends Ti{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wo=class extends Ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ya=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,a=2*t-n;break;case $c:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Zc:o=e,h=2*n-t;break;case $c:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this._offsetPrev,f=this._offsetNext,l=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,x=-l*m+2*l*y-l*p,v=(1+l)*m+(-1.5-2*l)*y+(-.5+l)*p+1,w=(-1-d)*m+(1.5+d)*y+.5*p,_=d*m-d*y;for(let S=0;S!==a;++S)r[S]=x*o[u+S]+v*o[c+S]+w*o[h+S]+_*o[f+S];return r}},Ja=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=(n-t)/(s-t),f=1-u;for(let l=0;l!==a;++l)r[l]=o[c+l]*f+o[h+l]*u;return r}},Ka=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class extends ys{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[h+m]*p;return r}let l=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[h+p],x=d*l+p*2,v=f[x],w=f[x+1],_=e*l+p*2,S=u[_],M=u[_+1],g=Zm(n,t,v,S,s);r[p]=Bf(g,y,w,M,m)}return r}};function Bf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ym(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Bf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let h=Ym(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&($u(this.settings.inTangents,e),$u(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){Xe("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){Xe("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&cm(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)h=!0;else{let f=a*n,l=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[l+p]||y!==t[d+p]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*n,l=o*n;for(let d=0;d!==n;++d)t[l+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $u(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ju(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=za;var _s=class extends Yn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=oo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="color";var el=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="number";var tl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,h);return r}},To=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Yn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=oo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,l=c.length;f<l;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new il,sl=class{constructor(e){this.manager=e!==void 0?e:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eo=class extends Ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xc=new je,Ku=new k,ju=new k,rl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ku),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Aa=new k,Ea=new vn,Mi=new k,Co=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ea,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Aa,Ea,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new k,Qu=new ze,ef=new ze,cn=class extends Co{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ef),t.subVectors(ef,Qu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qi=class extends Co{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends rl{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zt=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vr=-90,yr=1,Ir=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(vr,yr,e,t);s.layers=this.layers,this.add(s);let r=new cn(vr,yr,e,t);r.layers=this.layers,this.add(r);let o=new cn(vr,yr,e,t);o.layers=this.layers,this.add(o);let a=new cn(vr,yr,e,t);a.layers=this.layers,this.add(a);let h=new cn(vr,yr,e,t);h.layers=this.layers,this.add(h);let c=new cn(vr,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,u]=this.children,f=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,l,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",$m=new RegExp("["+Rh+"]","g"),Ih="[^"+Rh+"]",Jm="[^"+Rh.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",Ih),jm=/(WCOD+)?/.source.replace("WCOD",Jm),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),t0=new RegExp("^"+Km+jm+Qm+e0+"$"),n0=["material","materials","bones","map"],jc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($m,"")}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=jc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z2=new Float32Array(1);var An=class extends Ba{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Qc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ph(i,e,t,n){let s=i0(n);switch(t){case xh:return i*e;case fn:return i*e/s.components*s.byteLength;case dl:return i*e/s.components*s.byteLength;case bs:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case vh:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case vl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case Ml:case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:case zo:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oo:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i0(i){switch(i){case yn:case dh:return{byteLength:1,components:1};case Nr:case ph:case Rn:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case Cn:case hl:case Nn:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function r0(i){let e=new WeakMap;function t(a,h){let c=a.array,u=a.usage,f=c.byteLength,l=i.createBuffer();i.bindBuffer(h,l),i.bufferData(h,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:l,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let l=0;for(let d=1;d<f.length;d++){let p=f[l],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++l,f[l]=y)}f.length=l+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform float backgroundBlurriness;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,R1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,L1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:E0,color_vertex:C0,common:R0,defaultnormal_vertex:I0,displacementmap_pars_vertex:P0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:F0,colorspace_pars_fragment:U0,envmap_fragment:z0,envmap_common_pars_fragment:O0,envmap_pars_fragment:k0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:K0,envmap_vertex:V0,fog_vertex:G0,fog_pars_vertex:H0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:$0,lights_pars_begin:J0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,lightprobes_pars_fragment:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:vg,morphcolor_vertex:yg,morphnormal_vertex:_g,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:Sg,normal_fragment_maps:wg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Eg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:Fg,project_vertex:Ug,dithering_fragment:zg,dithering_pars_fragment:Og,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:$g,specularmap_pars_fragment:Jg,tonemapping_fragment:Kg,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:e1,uv_pars_fragment:t1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:o1,backgroundCube_vert:a1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:h1,depth_vert:u1,depth_frag:f1,distance_vert:d1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:x1,linedashed_frag:v1,meshbasic_vert:y1,meshbasic_frag:_1,meshlambert_vert:M1,meshlambert_frag:b1,meshmatcap_vert:S1,meshmatcap_frag:w1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:E1,meshphong_frag:C1,meshphysical_vert:R1,meshphysical_frag:I1,meshtoon_vert:P1,meshtoon_frag:L1,points_vert:D1,points_frag:N1,shadow_vert:F1,shadow_frag:U1,sprite_vert:z1,sprite_frag:O1},Te={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Pi={basic:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:_n([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:_n([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ne(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:_n([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:_n([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:_n([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:_n([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:_n([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:_n([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:_n([Te.common,Te.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:_n([Te.lights,Te.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Pi.physical={uniforms:_n([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Yl={r:0,b:0,g:0},k1=new je,hd=new Ye;hd.set(-1,0,0,0,1,0,0,0,1);function B1(i,e,t,n,s,r){let o=new Ne(0),a=s===!0?0:1,h,c,u=null,f=0,l=null;function d(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let _=v.backgroundBlurriness>0;w=e.get(w,_)}return w}function p(v){let w=!1,_=d(v);_===null?m(o,a):_&&_.isColor&&(m(_,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,w){let _=d(w);_&&_.isCubeTexture?(c===void 0&&(c=new Ve(new Rr(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:qs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=lt.getTransfer(_.colorSpace)!==xt,(u!==_||f!==_.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,l=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Ve(new Mt(2,2),new He({name:"BackgroundMaterial",uniforms:qs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=lt.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,l=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,w){v.getRGB(Yl,Ch(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:y,dispose:x}}function V1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(E,I,R,C,D){let F=!1,z=f(E,C,R,I);r!==z&&(r=z,c(r.object)),F=d(E,C,R,D),F&&p(E,C,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(E,I,R,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function h(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,I,R,C){let D=C.wireframe===!0,F=n[I.id];F===void 0&&(F={},n[I.id]=F);let z=E.isInstancedMesh===!0?E.id:0,B=F[z];B===void 0&&(B={},F[z]=B);let N=B[R.id];N===void 0&&(N={},B[R.id]=N);let O=N[D];return O===void 0&&(O=l(h()),N[D]=O),O}function l(E){let I=[],R=[],C=[];for(let D=0;D<t;D++)I[D]=0,R[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:C,object:E,attributes:{},index:null}}function d(E,I,R,C){let D=r.attributes,F=I.attributes,z=0,B=R.getAttributes();for(let N in B)if(B[N].location>=0){let W=D[N],j=F[N];if(j===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),W===void 0||W.attribute!==j||j&&W.data!==j.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function p(E,I,R,C){let D={},F=I.attributes,z=0,B=R.getAttributes();for(let N in B)if(B[N].location>=0){let W=F[N];W===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(W=E.instanceColor));let j={};j.attribute=W,W&&W.data&&(j.data=W.data),D[N]=j,z++}r.attributes=D,r.attributesNum=z,r.index=C}function y(){let E=r.newAttributes;for(let I=0,R=E.length;I<R;I++)E[I]=0}function m(E){x(E,0)}function x(E,I){let R=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;R[E]=1,C[E]===0&&(i.enableVertexAttribArray(E),C[E]=1),D[E]!==I&&(i.vertexAttribDivisor(E,I),D[E]=I)}function v(){let E=r.newAttributes,I=r.enabledAttributes;for(let R=0,C=I.length;R<C;R++)I[R]!==E[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function w(E,I,R,C,D,F,z){z===!0?i.vertexAttribIPointer(E,I,R,D,F):i.vertexAttribPointer(E,I,R,C,D,F)}function _(E,I,R,C){y();let D=C.attributes,F=R.getAttributes(),z=I.defaultAttributeValues;for(let B in F){let N=F[B];if(N.location>=0){let O=D[B];if(O===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),O!==void 0){let W=O.normalized,j=O.itemSize,te=e.get(O);if(te===void 0)continue;let Y=te.buffer,se=te.type,le=te.bytesPerElement,ue=se===i.INT||se===i.UNSIGNED_INT||O.gpuType===hl;if(O.isInterleavedBufferAttribute){let ce=O.data,be=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,H=O.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let X=0;X<N.locationSize;X++)x(N.location+X,ce.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let X=0;X<N.locationSize;X++)m(N.location+X);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let X=0;X<N.locationSize;X++)w(N.location+X,j/N.locationSize,se,W,be*le,(H+j/N.locationSize*X)*le,ue)}else{if(O.isInstancedBufferAttribute){for(let ce=0;ce<N.locationSize;ce++)x(N.location+ce,O.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ce=0;ce<N.locationSize;ce++)m(N.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ce=0;ce<N.locationSize;ce++)w(N.location+ce,j/N.locationSize,se,W,j*le,j/N.locationSize*ce*le,ue)}}else if(z!==void 0){let W=z[B];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}v()}function S(){A();for(let E in n){let I=n[E];for(let R in I){let C=I[R];for(let D in C){let F=C[D];for(let z in F)u(F[z].object),delete F[z];delete C[D]}}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let R in I){let C=I[R];for(let D in C){let F=C[D];for(let z in F)u(F[z].object),delete F[z];delete C[D]}}delete n[E.id]}function g(E){for(let I in n){let R=n[I];for(let C in R){let D=R[C];if(D[E.id]===void 0)continue;let F=D[E.id];for(let z in F)u(F[z].object),delete F[z];delete D[E.id]}}}function b(E){for(let I in n){let R=n[I],C=E.isInstancedMesh===!0?E.id:0,D=R[C];if(D!==void 0){for(let F in D){let z=D[F];for(let B in z)u(z[B].object),delete z[B];delete D[F]}delete R[C],Object.keys(R).length===0&&delete n[I]}}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function G1(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function a(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let l=0;for(let d=0;d<u;d++)l+=c[d];t.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function H1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==un&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==yn&&g!==Nn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=h(c);u!==c&&(Be("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,maxSamples:S,samples:M}}function W1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xi,a=new Ye,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,l){let d=f.length!==0||l||n!==0||s;return s=l,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,l){t=u(f,l,0)},this.setState=function(f,l,d){let p=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,w=v*4,_=x.clippingState||null;h.value=_,_=u(p,l,w,d);for(let S=0;S!==w;++S)_[S]=t[S];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,l,d,p){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=h.value,p!==!0||m===null){let x=d+y*4,v=l.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,_=d;w!==y;++w,_+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Go=class extends yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rr(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Vs});r.uniforms.tEquirect.value=t;let o=new Ve(s,r),a=t.minFilter;return t.minFilter===zt&&(t.minFilter=it),new Ir(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Gf=256,X1=3,q1=20,ud=256,fd=16,Y1=3,Z1=new k,$1=new Ne,$l=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new Ve(new Rr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z1}=r,h=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,l=h.autoClearColor,d=h.autoClearDepth,p=h.autoClearStencil,y=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,y===null&&(e.background=h.getClearColor($1));let m=new Ir(n,s,u);return m.position.copy(a),m.update(h,e),h.autoClear=f,h.autoClearColor=l,h.autoClearDepth=d,h.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gf,wh(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===Dr?this._setSize(e.image.length===0?Gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hf(e,!1,!1),n=Math.log2(e)-X1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hs||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J1(),this._integrationMaterial=K1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Y1)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let h=a>0?Math.log2(t)+.5*Math.log2(6/(ud*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=j1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Hf(i,e,t){return new Go(i,{minFilter:zt,generateMipmaps:e,type:Rn,colorSpace:ao,depthBuffer:t})}function Ho(i,e,t){return new He({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:En,blending:Vs,depthTest:!1,depthWrite:!1})}function J1(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function K1(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function j1(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q1}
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
	`)}function Wf(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,d=!1){return l==null?null:d?o(l):r(l)}function r(l){if(l&&l.isTexture){let d=l.mapping;if(d===al||d===ll)if(e.has(l)){let p=e.get(l).texture;return a(p,l.mapping)}else{let p=l.image;if(p&&p.height>0){let y=new Go(p.height);return y.fromEquirectangularTexture(i,l),e.set(l,y),l.addEventListener("dispose",c),a(y.texture,l.mapping)}else return null}}return l}function o(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let d=l.mapping,p=d===al||d===ll,y=d===Hs||d===Dr;if(p||y){let m=t.get(l),x=m!==void 0?m.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==x)return n===null&&(n=new $l(i)),m=p?n.fromEquirectangular(l,m):n.fromCubemap(l,m),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),m.texture;if(m!==void 0)return m.texture;{let v=l.image;return p&&v&&v.height>0||y&&v&&h(v)?(n===null&&(n=new $l(i)),m=p?n.fromEquirectangular(l):n.fromCubemap(l),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),l.addEventListener("dispose",u),m.texture):null}}}return l}function a(l,d){return d===al?l.mapping=Hs:d===ll&&(l.mapping=Dr),l}function h(l){let d=0,p=6;for(let y=0;y<p;y++)l[y]!==void 0&&d++;return d===p}function c(l){let d=l.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(l){let d=l.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ex(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&io("WebGLRenderer: "+n+" extension not supported."),s}}}function tx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){h(p.target)}function h(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(p){let y=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,w=m.count>=65535?go:mo,_=new w(Math.ceil(v/3)*6,1),S=_.array;if(y!==null){let g=y.array;x=y.version;for(let b=0,A=0;b<v;b+=3){let T=g[b+0],E=g[b+1],I=g[b+2];S[A++]=T,S[A++]=E,S[A++]=E,S[A++]=I,S[A++]=I,S[A++]=T}}else{x=m.version;for(let g=0,b=0;g<v;g+=3){let A=g+0,T=g+1,E=g+2;S[b++]=A,S[b++]=T,S[b++]=T,S[b++]=E,S[b++]=E,S[b++]=A}}_.version=x;let M=r.get(p);M&&e.remove(M),r.set(p,_)}function l(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&h(y)}}return{get:c,update:u,getWireframeAttribute:l,dispose:d}}function nx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,l){i.drawElements(n,l,r,f*o),t.update(l,n,1)}function c(f,l,d){d!==0&&(i.drawElementsInstanced(n,l,r,f*o,d),t.update(l,n,d))}function u(f,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=l[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=u}function ix(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sx(i,e,t){let n=new WeakMap,s=new $e;function r(o,a,h){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,l=n.get(a);if(l===void 0||l.count!==f){let A=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",A)};l!==void 0&&l.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let _=a.attributes.position.count*w,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*S*4*f),g=new uo(M,_,S,f);g.type=Nn,g.needsUpdate=!0;let b=w*4;for(let T=0;T<f;T++){let E=m[T],I=x[T],R=v[T],C=_*S*4*T;for(let D=0;D<E.count;D++){let F=D*b;d===!0&&(s.fromBufferAttribute(E,D),M[C+F+0]=s.x,M[C+F+1]=s.y,M[C+F+2]=s.z,M[C+F+3]=0),p===!0&&(s.fromBufferAttribute(I,D),M[C+F+4]=s.x,M[C+F+5]=s.y,M[C+F+6]=s.z,M[C+F+7]=0),y===!0&&(s.fromBufferAttribute(R,D),M[C+F+8]=s.x,M[C+F+9]=s.y,M[C+F+10]=s.z,M[C+F+11]=R.itemSize===4?s.w:1)}}l={count:f,texture:g,size:new ze(_,S)},n.set(a,l),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function rx(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,l=e.get(c,f);if(r.get(l)!==u&&(e.update(l),r.set(l,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return l}function a(){r=new WeakMap}function h(c){let u=c.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ox={[rh]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function ax(i,e,t,n,s,r){let o=new yt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,c=null,u=new ht;u.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qe([0,2,0,0,2,0],2));let f=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ve(u,f),d=new Qi(-1,1,1,-1,0,1),p=null,y=null,m=!1,x,v=null,w=[],_=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),h!==null&&h.setSize(S,M);for(let g=0;g<w.length;g++){let b=w[g];b.setSize&&b.setSize(S,M)}},this.setEffects=function(S){w=S,_=w.length>0&&w[0].isRenderPass===!0;let M=o.width,g=o.height;w.length>0&&a===null&&(a=new yt(M,g,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),h=new yt(M,g,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new hn(M,g),r===!0&&(c.format=es,c.type=Ws)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<w.length;A++){let T=w[A];T.setSize&&T.setSize(M,g),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,M){if(m||S.toneMapping===Ri&&w.length===0)return!1;if(v=M,M!==null){let g=M.width,b=M.height;(o.width!==g||o.height!==b)&&this.setSize(g,b)}return _===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Ri,!0},this.hasRenderPass=function(){return _},this.end=function(S,M){S.toneMapping=x,m=!0;let g=o,b=a;for(let A=0;A<w.length;A++){let T=w[A];T.enabled!==!1&&(T.render(S,b,g,M),T.needsSwap!==!1&&(g=b,b=b===a?h:a))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,f.defines={},lt.getTransfer(p)===xt&&(f.defines.SRGB_TRANSFER="");let A=ox[y];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(v),S.render(l,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var dd=new Bt,pd=new hn(1,1),md=new _o(1),gd=new uo,xd=new Ar,vd=new yo,qf=[],Yf=[],Zf=new Float32Array(16),$f=new Float32Array(9),Jf=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=Yf[e];t===void 0&&(t=new Int32Array(e),Yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),Jt(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),Jt(t,n)}}function px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Zf.set(n),i.uniformMatrix4fv(this.addr,!1,Zf),Jt(t,n)}}function mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function jl(i){return i.version===0&&(i.compareFunction=_h,i.needsUpdate=!0),i}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(pd):r=dd,t.setTexture2D(e||r,s)}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xd,s)}function Tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(md):r=vd,t.setTextureCube(e||r,s)}function Ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gd,s)}function Ex(i){switch(i){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return yx;case 36294:return _x;case 36295:return Mx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}function Cx(i,e){i.uniform1fv(this.addr,e)}function Rx(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Ix(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Px(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Lx(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dx(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nx(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fx(i,e){i.uniform1iv(this.addr,e)}function Ux(i,e){i.uniform2iv(this.addr,e)}function zx(i,e){i.uniform3iv(this.addr,e)}function Ox(i,e){i.uniform4iv(this.addr,e)}function kx(i,e){i.uniform1uiv(this.addr,e)}function Bx(i,e){i.uniform2uiv(this.addr,e)}function Vx(i,e){i.uniform3uiv(this.addr,e)}function Gx(i,e){i.uniform4uiv(this.addr,e)}function Hx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jl(pd):o=dd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xd,r[o])}function Xx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jl(md):o=vd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gd,r[o])}function Yx(i){switch(i){case 5126:return Cx;case 35664:return Rx;case 35665:return Ix;case 35666:return Px;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ux;case 35668:case 35672:return zx;case 35669:case 35673:return Ox;case 5125:return kx;case 36294:return Bx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}var Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ex(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Kf(i,e){i.seq.push(e),i.map[e.id]=e}function Zx(i,e,t){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),o=Lh.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){Kf(t,c===void 0?new Nh(a,i,e):new Fh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Uh(a),Kf(t,f)),t=f}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),h=e.getUniformLocation(t,a.name);Zx(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $x=37297,Jx=0;function Kx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qf=new Ye;function jx(i){lt._getMatrix(Qf,lt.workingColorSpace,i);let e=`mat3( ${Qf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Kx(i.getShaderSource(e),a)}else return r}function Qx(i,e){let t=jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ev={[rh]:"Linear",[oh]:"Reinhard",[ah]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function tv(i,e){let t=ev[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zl=new k;function nv(){lt.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function sv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vo(i){return i!==""}function td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(ov,av)}function av(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zh(t)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(lv,cv)}function cv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var hv={[Io]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function uv(i){return hv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[Dr]:"ENVMAP_MODE_REFRACTION"};function dv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pv={[Po]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pv[i.combine]||"ENVMAP_BLENDING_NONE"}function gv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=uv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dv(t),f=mv(t),l=iv(t),d=sv(r),p=s.createProgram(),y,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vo).join(`
`),m.length>0&&(m+=`
`)):(y=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),m=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ri?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Qx("linearToOutputTexel",t.outputColorSpace),nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),o=zh(o),o=td(o,t),o=nd(o,t),a=zh(a),a=td(a,t),a=nd(a,t),o=id(o),a=id(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+y+o,w=x+m+a,_=jf(s,s.VERTEX_SHADER,v),S=jf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,_),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(_)||"",R=s.getShaderInfoLog(S)||"",C=E.trim(),D=I.trim(),F=R.trim(),z=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,S);else{let N=ed(s,_,"vertex"),O=ed(s,S,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+N+`
`+O)}else C!==""?Be("WebGLProgram: Program Info Log:",C):(D===""||F==="")&&(B=!1);B&&(T.diagnostics={runnable:z,programLog:C,vertexShader:{log:D,prefix:y},fragmentShader:{log:F,prefix:m}})}s.deleteShader(_),s.deleteShader(S),g=new Fr(s,p),b=rv(s,p)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,$x)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var xv=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=xv++,this.code=e,this.usedTimes=0}};function vv(i){return i===bs||i===zo||i===Oo}function yv(i,e,t,n,s,r){let o=new fo,a=new Oh,h=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return h.add(g),g===0?"uv":`uv${g}`}function p(g,b,A,T,E,I){let R=T.fog,C=E.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||D,F),B=l[g.type],N=n.precision;g.precision!==null&&(N=n.getMaxPrecision(g.precision),N!==g.precision&&Be("WebGLProgram.getParameters:",g.precision,"not supported, using",N,"instead."));let O=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,W=O!==void 0?O.length:0,j=0;C.morphAttributes.position!==void 0&&(j=1),C.morphAttributes.normal!==void 0&&(j=2),C.morphAttributes.color!==void 0&&(j=3);let te,Y,se,le;if(B){let we=Pi[B];te=we.vertexShader,Y=we.fragmentShader}else{te=g.vertexShader,Y=g.fragmentShader;let we=a.getVertexShaderStage(g),vt=a.getFragmentShaderStage(g);a.update(g,we,vt),se=we.id,le=vt.id}let ue=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),be=E.isInstancedMesh===!0,H=E.isBatchedMesh===!0,X=!!g.map,ae=!!g.matcap,Se=!!z,Ee=Se&&z.isPMREMTexture===!0,Oe=!!g.aoMap,Pe=!!g.lightMap,ut=!!g.bumpMap&&g.wireframe===!1,mt=!!g.normalMap,Ht=!!g.displacementMap,dt=!!g.emissiveMap,Wt=!!g.metalnessMap,Sn=!!g.roughnessMap,ei=g.anisotropy>0,q=g.clearcoat>0,ti=g.diffuseRoughness>0,Et=g.dispersion>0,Ct=g.retroreflectivity>0,Me=g.iridescence>0,Xt=g.sheen>0,ke=g.transmission>0,Ze=ei&&!!g.anisotropyMap,U=q&&!!g.clearcoatMap,P=q&&!!g.clearcoatNormalMap,$=q&&!!g.clearcoatRoughnessMap,he=ti&&!!g.diffuseRoughnessMap,re=Me&&!!g.iridescenceMap,pe=Me&&!!g.iridescenceThicknessMap,ye=Xt&&!!g.sheenColorMap,ee=Xt&&!!g.sheenRoughnessMap,ne=!!g.specularMap,ge=!!g.specularColorMap,V=!!g.specularIntensityMap,ie=ke&&!!g.transmissionMap,Q=ke&&!!g.thicknessMap,xe=!!g.gradientMap,de=!!g.alphaMap,me=g.alphaTest>0,De=!!g.alphaHash,et=!!g.extensions,fe=Ri;g.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Fe=Ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Qe={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:te,fragmentShader:Y,defines:g.defines,customVertexShaderID:se,customFragmentShaderID:le,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:N,batching:H,batchingColor:H&&E._colorsTexture!==null,instancing:be,instancingColor:be&&E.instanceColor!==null,instancingMorph:be&&E.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:X,matcap:ae,envMap:Se,envMapMode:Se&&z.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?Fe.length-1:null,envMapSize:Ee?Fe[0].width:null,aoMap:Oe,lightMap:Pe,bumpMap:ut,normalMap:mt,displacementMap:Ht,emissiveMap:dt,normalMapObjectSpace:mt&&g.normalMapType===Ef,normalMapTangentSpace:mt&&g.normalMapType===ko,packedNormalMap:mt&&g.normalMapType===ko&&vv(g.normalMap.format),metalnessMap:Wt,roughnessMap:Sn,anisotropy:ei,anisotropyMap:Ze,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:$,diffuseRoughness:ti,diffuseRoughnessMap:he,dispersion:Et,retroreflection:Ct,iridescence:Me,iridescenceMap:re,iridescenceThicknessMap:pe,sheen:Xt,sheenColorMap:ye,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:ge,specularIntensityMap:V,transmission:ke,transmissionMap:ie,thicknessMap:Q,gradientMap:xe,opaque:g.transparent===!1&&g.blending===Lr&&g.alphaToCoverage===!1,alphaMap:de,alphaTest:me,alphaHash:De,combine:g.combine,mapUv:X&&d(g.map.channel),aoMapUv:Oe&&d(g.aoMap.channel),lightMapUv:Pe&&d(g.lightMap.channel),bumpMapUv:ut&&d(g.bumpMap.channel),normalMapUv:mt&&d(g.normalMap.channel),displacementMapUv:Ht&&d(g.displacementMap.channel),emissiveMapUv:dt&&d(g.emissiveMap.channel),metalnessMapUv:Wt&&d(g.metalnessMap.channel),roughnessMapUv:Sn&&d(g.roughnessMap.channel),anisotropyMapUv:Ze&&d(g.anisotropyMap.channel),clearcoatMapUv:U&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(g.sheenRoughnessMap.channel),specularMapUv:ne&&d(g.specularMap.channel),specularColorMapUv:ge&&d(g.specularColorMap.channel),specularIntensityMapUv:V&&d(g.specularIntensityMap.channel),transmissionMapUv:ie&&d(g.transmissionMap.channel),thicknessMapUv:Q&&d(g.thicknessMap.channel),alphaMapUv:de&&d(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(mt||ei),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(X||de),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:j,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:X&&g.map.isVideoTexture===!0&&lt.getTransfer(g.map.colorSpace)===xt,decodeVideoTextureEmissive:dt&&g.emissiveMap.isVideoTexture===!0&&lt.getTransfer(g.emissiveMap.colorSpace)===xt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===rt,flipSided:g.side===En,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:et&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&g.extensions.multiDraw===!0||H)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Qe.vertexUv1s=h.has(1),Qe.vertexUv2s=h.has(2),Qe.vertexUv3s=h.has(3),h.clear(),Qe}function y(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)b.push(A),b.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(b,g),x(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let b=l[g.type],A;if(b){let T=Pi[b];A=kf.clone(T.uniforms)}else A=g.uniforms;return A}function w(g,b){let A=u.get(b);return A!==void 0?++A.usedTimes:(A=new gv(i,b,g,s),c.push(A),u.set(b,A)),A}function _(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:M}}function _v(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l){let d=0;return l.isInstancedMesh&&(d+=2),l.isSkinnedMesh&&(d+=1),d}function a(l,d,p,y,m,x){let v=i[e];return v===void 0?(v={id:l.id,object:l,geometry:d,material:p,materialVariant:o(l),groupOrder:y,renderOrder:l.renderOrder,z:m,group:x},i[e]=v):(v.id=l.id,v.object=l,v.geometry=d,v.material=p,v.materialVariant=o(l),v.groupOrder=y,v.renderOrder=l.renderOrder,v.z=m,v.group=x),e++,v}function h(l,d,p,y,m,x,v){v.reversedDepth===!0&&(m=-m);let w=a(l,d,p,y,m,x);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(l,d,p,y,m,x){let v=a(l,d,p,y,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(l,d){t.length>1&&t.sort(l||Mv),n.length>1&&n.sort(d||rd),s.length>1&&s.sort(d||rd)}function f(){for(let l=e,d=i.length;l<d;l++){let p=i[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:f,sort:u}}function bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new od,i.set(n,[o])):s>=r.length?(o=new od,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Ne};break;case"SpotLight":t={position:new k,direction:new k,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function wv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tv=0;function Av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ev(i){let e=new Sv,t=wv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new je,o=new je;function a(c){let u=0,f=0,l=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,y=0,m=0,x=0,v=0,w=0,_=0,S=0,M=0,g=0,b=0,A=0,T=0;c.sort(Av);for(let I=0,R=c.length;I<R;I++){let C=c[I],D=C.color,F=C.intensity,z=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===bs?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=D.r*F,f+=D.g*F,l+=D.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],F);T++}else if(C.isSunLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,W=t.get(C);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=B;let j=O.getViewportCount();for(let te=0;te<j;te++)n.sunShadowMatrix[y+te]=O.getMatrix(te),n.sunShadowCascade[y+te]=O._cascadeData[te];y+=j,p++}n.sun[d]=N,d++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,W=t.get(C);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=N,m++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(D).multiplyScalar(F),N.distance=z,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[v]=N;let O=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,O.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=O.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=B,g++}v++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(D).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=N,w++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let O=C.shadow,W=t.get(C);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=C.shadow.matrix,M++}n.point[x]=N,x++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[_]=N,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=l;let E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==v||E.rectAreaLength!==w||E.hemiLength!==_||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==g||E.numSpotMaps!==b||E.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=x,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,E.sunLength=d,E.directionalLength=m,E.pointLength=x,E.spotLength=v,E.rectAreaLength=w,E.hemiLength=_,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=g,E.numSpotMaps=b,E.numLightProbes=T,n.version=Tv++)}function h(c,u){let f=0,l=0,d=0,p=0,y=0,m=0,x=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let _=c[v];if(_.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let S=n.directional[l];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),l++}else if(_.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:a,setupView:h,state:n}}function ad(i){let e=new Ev(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function h(){e.setup(t),s.sort((f,l)=>f.priority-l.priority||f.id-l.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:a}}function Cv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ad(i),e.set(s,[a])):r>=o.length?(a=new ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`,Pv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Lv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ld=new je,Bo=new k,Dh=new k;function Dv(i,e,t){let n=new Ai,s=new ze,r=new ze,o=new $e,a=new Ya,h=new Za,c={},u=t.maxTextureSize,f={[Ei]:En,[En]:Ei,[rt]:rt},l=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Rv,fragmentShader:Iv}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let p=new ht;p.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ve(p,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let x=this.type;this.render=function(M,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===sf&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Io);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Vs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=x!==this.type;R&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=M.length;C<D;C++){let F=M[C],z=F.shadow;if(z===void 0){Be("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let B=z.getFrameExtents();s.multiply(B),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,z.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=N,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Pr){if(F.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new yt(s.x,s.y,{format:bs,type:Rn,minFilter:it,magFilter:it,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new hn(s.x,s.y,Nn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Ji,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn}else F.isPointLight?(z.map=new Go(s.x),z.map.depthTexture=new _o(s.x,Cn)):(z.map=new yt(s.x,s.y),z.map.depthTexture=new hn(s.x,s.y,Cn)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Ji,this.type===Io?(z.map.depthTexture.compareFunction=N?yh:Xs,z.map.depthTexture.minFilter=it,z.map.depthTexture.magFilter=it):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let O=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,b);let W=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let j=0;j<O;j++){let te=z.getCamera(j);if(F.isPointLight){let Y=z.camera,se=z.matrix,le=F.distance||Y.far;le!==Y.far&&(Y.far=le,Y.updateProjectionMatrix()),Bo.setFromMatrixPosition(F.matrixWorld),Y.position.copy(Bo),Dh.copy(Y.position),Dh.add(Pv[j]),Y.up.copy(Lv[j]),Y.lookAt(Dh),Y.updateMatrixWorld(),se.makeTranslation(-Bo.x,-Bo.y,-Bo.z),ld.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ld,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,j),i.clear();else{j===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(j);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(o)}n=z.getFrustum(j),_(g,b,te,F,W,this.type)}z.isPointLightShadow!==!0&&this.type===Pr&&v(z,b),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(A,T,E)};function v(M,g){let b=e.update(y);l.defines.VSM_SAMPLES!==M.blurSamples&&(l.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new yt(s.x,s.y,{format:bs,type:Rn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),l.uniforms.shadow_pass.value=M.map.depthTexture,l.uniforms.resolution.value.set(M.map.width,M.map.height),l.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,b,l,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,b,d,y,null)}function w(M,g,b,A){let T=null,E=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)T=E;else if(T=b.isPointLight===!0?h:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let I=T.uuid,R=g.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let D=C[R];D===void 0&&(D=T.clone(),C[R]=D,g.addEventListener("dispose",S)),T=D}if(T.visible=g.visible,T.wireframe=g.wireframe,A===Pr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:f[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=b}return T}function _(M,g,b,A,T,E){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Pr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let C=e.update(M),D=M.material;if(Array.isArray(D)){let F=C.groups;for(let z=0,B=F.length;z<B;z++){let N=F[z],O=D[N.materialIndex];if(O&&O.visible){let W=w(M,O,A,E);M.onBeforeShadow(i,M,g,b,C,W,N),i.renderBufferDirect(b,null,C,W,M,N),M.onAfterShadow(i,M,g,b,C,W,N)}}}else if(D.visible){let F=w(M,D,A,E);M.onBeforeShadow(i,M,g,b,C,F,null),i.renderBufferDirect(b,null,C,F,M,null),M.onAfterShadow(i,M,g,b,C,F,null)}}let R=M.children;for(let C=0,D=R.length;C<D;C++)_(R[C],g,b,A,T,E)}function S(M){M.target.removeEventListener("dispose",S);for(let b in c){let A=c[b],T=M.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function Nv(i,e){function t(){let V=!1,ie=new $e,Q=null,xe=new $e(0,0,0,0);return{setMask:function(de){Q!==de&&!V&&(i.colorMask(de,de,de,de),Q=de)},setLocked:function(de){V=de},setClear:function(de,me,De,et,fe){fe===!0&&(de*=et,me*=et,De*=et),ie.set(de,me,De,et),xe.equals(ie)===!1&&(i.clearColor(de,me,De,et),xe.copy(ie))},reset:function(){V=!1,Q=null,xe.set(-1,0,0,0)}}}function n(){let V=!1,ie=!1,Q=null,xe=null,de=null;return{setReversed:function(me){if(ie!==me){let De=e.get("EXT_clip_control");me?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ie=me;let et=de;de=null,this.setClear(et)}},getReversed:function(){return ie},setTest:function(me){me?ce(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(me){Q!==me&&!V&&(i.depthMask(me),Q=me)},setFunc:function(me){if(ie&&(me=zf[me]),xe!==me){switch(me){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=me}},setLocked:function(me){V=me},setClear:function(me){de!==me&&(de=me,ie&&(me=1-me),i.clearDepth(me))},reset:function(){V=!1,Q=null,xe=null,de=null,ie=!1}}}function s(){let V=!1,ie=null,Q=null,xe=null,de=null,me=null,De=null,et=null,fe=null;return{setTest:function(Fe){V||(Fe?ce(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Fe){ie!==Fe&&!V&&(i.stencilMask(Fe),ie=Fe)},setFunc:function(Fe,Qe,we){(Q!==Fe||xe!==Qe||de!==we)&&(i.stencilFunc(Fe,Qe,we),Q=Fe,xe=Qe,de=we)},setOp:function(Fe,Qe,we){(me!==Fe||De!==Qe||et!==we)&&(i.stencilOp(Fe,Qe,we),me=Fe,De=Qe,et=we)},setLocked:function(Fe){V=Fe},setClear:function(Fe){fe!==Fe&&(i.clearStencil(Fe),fe=Fe)},reset:function(){V=!1,ie=null,Q=null,xe=null,de=null,me=null,De=null,et=null,fe=null}}}let r=new t,o=new n,a=new s,h={},c=new WeakMap,u={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,x=null,v=null,w=null,_=null,S=null,M=null,g=null,b=new Ne(0,0,0),A=0,T=!1,E=null,I=null,R=null,C=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=B>=2);let O=null,W={},j=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),Y=new $e().fromArray(j),se=new $e().fromArray(te);function le(V,ie,Q,xe){let de=new Uint8Array(4),me=i.createTexture();i.bindTexture(V,me),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<Q;De++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ie+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return me}let ue={};ue[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Mr),ut(!1),mt(eh),ce(i.CULL_FACE),Oe(Vs);function ce(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function be(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function H(V,ie){return l[V]!==ie?(i.bindFramebuffer(V,ie),l[V]=ie,V===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=ie),V===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function X(V,ie){let Q=p,xe=!1;if(V){Q=d.get(ie),Q===void 0&&(Q=[],d.set(ie,Q));let de=V.textures;if(Q.length!==de.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let me=0,De=de.length;me<De;me++)Q[me]=i.COLOR_ATTACHMENT0+me;Q.length=de.length,xe=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,xe=!0);xe&&i.drawBuffers(Q)}function ae(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let Se={[Gs]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};Se[lf]=i.MIN,Se[cf]=i.MAX;let Ee={[hf]:i.ZERO,[uf]:i.ONE,[ff]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(V,ie,Q,xe,de,me,De,et,fe,Fe){if(V===Vs){m===!0&&(be(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),V!==rf){if(V!==x||Fe!==T){if((v!==Gs||S!==Gs)&&(i.blendEquation(i.FUNC_ADD),v=Gs,S=Gs),Fe)switch(V){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",V);break}else switch(V){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",V);break}w=null,_=null,M=null,g=null,b.set(0,0,0),A=0,x=V,T=Fe}return}de=de||ie,me=me||Q,De=De||xe,(ie!==v||de!==S)&&(i.blendEquationSeparate(Se[ie],Se[de]),v=ie,S=de),(Q!==w||xe!==_||me!==M||De!==g)&&(i.blendFuncSeparate(Ee[Q],Ee[xe],Ee[me],Ee[De]),w=Q,_=xe,M=me,g=De),(et.equals(b)===!1||fe!==A)&&(i.blendColor(et.r,et.g,et.b,fe),b.copy(et),A=fe),x=V,T=!1}function Pe(V,ie){V.side===rt?be(i.CULL_FACE):ce(i.CULL_FACE);let Q=V.side===En;ie&&(Q=!Q),ut(Q),V.blending===Lr&&V.transparent===!1?Oe(Vs):Oe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let xe=V.stencilWrite;a.setTest(xe),xe&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),dt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(V){E!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),E=V)}function mt(V){V!==tf?(ce(i.CULL_FACE),V!==I&&(V===eh?i.cullFace(i.BACK):V===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),I=V}function Ht(V){V!==R&&(z&&i.lineWidth(V),R=V)}function dt(V,ie,Q){V?(ce(i.POLYGON_OFFSET_FILL),(C!==ie||D!==Q)&&(C=ie,D=Q,o.getReversed()&&(ie=-ie,Q=-Q),i.polygonOffset(ie,Q))):be(i.POLYGON_OFFSET_FILL)}function Wt(V){V?ce(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Sn(V){V===void 0&&(V=i.TEXTURE0+F-1),O!==V&&(i.activeTexture(V),O=V)}function ei(V,ie,Q){Q===void 0&&(O===null?Q=i.TEXTURE0+F-1:Q=O);let xe=W[Q];xe===void 0&&(xe={type:void 0,texture:void 0},W[Q]=xe),(xe.type!==V||xe.texture!==ie)&&(O!==Q&&(i.activeTexture(Q),O=Q),i.bindTexture(V,ie||ue[V]),xe.type=V,xe.texture=ie)}function q(){let V=W[O];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ti(){try{i.compressedTexImage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function Me(){try{i.texSubImage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function Ze(){try{i.texStorage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function U(){try{i.texStorage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function P(){try{i.texImage2D(...arguments)}catch(V){Xe("WebGLState:",V)}}function $(){try{i.texImage3D(...arguments)}catch(V){Xe("WebGLState:",V)}}function he(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function re(V,ie){f[V]!==ie&&(i.pixelStorei(V,ie),f[V]=ie)}function pe(V){Y.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Y.copy(V))}function ye(V){se.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),se.copy(V))}function ee(V,ie){let Q=c.get(ie);Q===void 0&&(Q=new WeakMap,c.set(ie,Q));let xe=Q.get(V);xe===void 0&&(xe=i.getUniformBlockIndex(ie,V.name),i.uniformBlockBinding(ie,xe,xe),Q.set(V,xe))}function ne(V,ie,Q){let de=c.get(ie).get(V);h[de]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,Q),h[de]=Q)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},O=null,W={},l={},h={},d=new WeakMap,p=[],y=null,m=!1,x=null,v=null,w=null,_=null,S=null,M=null,g=null,b=new Ne(0,0,0),A=0,T=!1,E=null,I=null,R=null,C=null,D=null,Y.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:be,bindFramebuffer:H,drawBuffers:X,useProgram:ae,setBlending:Oe,setMaterial:Pe,setFlipSided:ut,setCullFace:mt,setLineWidth:Ht,setPolygonOffset:dt,setScissorTest:Wt,activeTexture:Sn,bindTexture:ei,unbindTexture:q,compressedTexImage2D:ti,compressedTexImage3D:Et,texImage2D:P,texImage3D:$,pixelStorei:re,getParameter:he,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Ze,texStorage3D:U,texSubImage2D:Ct,texSubImage3D:Me,compressedTexSubImage2D:Xt,compressedTexSubImage3D:ke,scissor:pe,viewport:ye,reset:ge}}function Fv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,u=new WeakMap,f=new Set,l,d=new WeakMap,p=new Set,y=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,P){return m?new OffscreenCanvas(U,P):co("canvas")}function v(U,P,$){let he=1,re=Ze(U);if((re.width>$||re.height>$)&&(he=$/Math.max(re.width,re.height)),he<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let pe=Math.floor(he*re.width),ye=Math.floor(he*re.height);l===void 0&&(l=x(pe,ye));let ee=P?x(pe,ye):l;return ee.width=pe,ee.height=ye,ee.getContext("2d").drawImage(U,0,0,pe,ye),Be("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+pe+"x"+ye+")."),ee}else return"data"in U&&Be("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),U;return U}function w(U){return U.generateMipmaps}function _(U){i.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(U,P,$,he,re,pe=!1){if(U!==null){if(i[U]!==void 0)return i[U];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ye;he&&(ye=e.get("EXT_texture_norm16"),ye||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=P;if(P===i.RED&&($===i.FLOAT&&(ee=i.R32F),$===i.HALF_FLOAT&&(ee=i.R16F),$===i.UNSIGNED_BYTE&&(ee=i.R8),$===i.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),$===i.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),P===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.R8UI),$===i.UNSIGNED_SHORT&&(ee=i.R16UI),$===i.UNSIGNED_INT&&(ee=i.R32UI),$===i.BYTE&&(ee=i.R8I),$===i.SHORT&&(ee=i.R16I),$===i.INT&&(ee=i.R32I)),P===i.RG&&($===i.FLOAT&&(ee=i.RG32F),$===i.HALF_FLOAT&&(ee=i.RG16F),$===i.UNSIGNED_BYTE&&(ee=i.RG8),$===i.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),$===i.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),P===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RG8UI),$===i.UNSIGNED_SHORT&&(ee=i.RG16UI),$===i.UNSIGNED_INT&&(ee=i.RG32UI),$===i.BYTE&&(ee=i.RG8I),$===i.SHORT&&(ee=i.RG16I),$===i.INT&&(ee=i.RG32I)),P===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),$===i.UNSIGNED_INT&&(ee=i.RGB32UI),$===i.BYTE&&(ee=i.RGB8I),$===i.SHORT&&(ee=i.RGB16I),$===i.INT&&(ee=i.RGB32I)),P===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),$===i.UNSIGNED_INT&&(ee=i.RGBA32UI),$===i.BYTE&&(ee=i.RGBA8I),$===i.SHORT&&(ee=i.RGBA16I),$===i.INT&&(ee=i.RGBA32I)),P===i.RGB&&($===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),$===i.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),P===i.RGBA){let ne=pe?lo:lt.getTransfer(re);$===i.FLOAT&&(ee=i.RGBA32F),$===i.HALF_FLOAT&&(ee=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ee=ne===xt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),$===i.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(U,P){let $;return U?P===null||P===Cn||P===Ws?$=i.DEPTH24_STENCIL8:P===Nn?$=i.DEPTH32F_STENCIL8:P===Nr&&($=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Cn||P===Ws?$=i.DEPTH_COMPONENT24:P===Nn?$=i.DEPTH_COMPONENT32F:P===Nr&&($=i.DEPTH_COMPONENT16),$}function b(U,P){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==nn&&U.minFilter!==it?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function A(U){let P=new WeakRef(U);n.get(U).__ref=P,p.add(P),y.register(U,P,P)}function T(U){let P=n.get(U).__ref;P!==void 0&&(p.delete(P),y.unregister(P))}function E(U){R(U.target)}function I(U){C(U.target)}function R(U){U.removeEventListener("dispose",E),T(U),F(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function C(U){U.removeEventListener("dispose",I),T(U),B(U)}function D(){for(let U of p){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):R(P))}p.clear(),f.clear()}function F(U){let P=n.get(U);if(P.__webglInit===void 0)return;let $=U.source,he=d.get($);if(he){let re=he[P.__cacheKey];re.usedTimes--,re.usedTimes===0&&z(U),Object.keys(he).length===0&&d.delete($)}n.remove(U)}function z(U){let P=n.get(U);i.deleteTexture(P.__webglTexture);let $=U.source,he=d.get($);delete he[P.__cacheKey],o.memory.textures--}function B(U){let P=n.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let $=U.depthTexture;if($&&$.renderTarget===U&&R($),U.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(P.__webglFramebuffer[re]))for(let pe=0;pe<P.__webglFramebuffer[re].length;pe++)i.deleteFramebuffer(P.__webglFramebuffer[re][pe]);else i.deleteFramebuffer(P.__webglFramebuffer[re]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[re])}else{if(Array.isArray(P.__webglFramebuffer))for(let re=0;re<P.__webglFramebuffer.length;re++)i.deleteFramebuffer(P.__webglFramebuffer[re]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let re=0;re<P.__webglColorRenderbuffer.length;re++)P.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[re]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let he=U.textures;for(let re=0,pe=he.length;re<pe;re++){let ye=n.get(he[re]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(he[re])}n.remove(U)}let N=0;function O(){N=0}function W(){return N}function j(U){N=U}function te(){let U=N;return U>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,U}function Y(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function se(U,P){let $=n.get(U);if(U.isVideoTexture&&Xt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){let he=U.image;if(he===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe($,U,P);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+P)}function le(U,P){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Pe($,U,P);return}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+P)}function ue(U,P){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Pe($,U,P);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+P)}function ce(U,P){let $=n.get(U);if(U.version>0&&$.__version!==U.version){ut($,U,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+P)}let be={[Ut]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[$i]:i.MIRRORED_REPEAT},H={[nn]:i.NEAREST,[Tf]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[it]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[zt]:i.LINEAR_MIPMAP_LINEAR},X={[Rf]:i.NEVER,[_h]:i.ALWAYS,[If]:i.LESS,[Xs]:i.LEQUAL,[Pf]:i.EQUAL,[yh]:i.GEQUAL,[Lf]:i.GREATER,[Df]:i.NOTEQUAL};function ae(U,P){if(P.type===Nn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===it||P.magFilter===cl||P.magFilter===Lo||P.magFilter===zt||P.minFilter===it||P.minFilter===cl||P.minFilter===Lo||P.minFilter===zt)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,be[P.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,be[P.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,be[P.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,H[P.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,H[P.minFilter]),P.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,X[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===nn||P.minFilter!==Lo&&P.minFilter!==zt||P.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Se(U,P){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",E),A(P));let he=P.source,re=d.get(he);re===void 0&&(re={},d.set(he,re));let pe=Y(P);if(pe!==U.__cacheKey){re[pe]===void 0&&(re[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),re[pe].usedTimes++;let ye=re[U.__cacheKey];ye!==void 0&&(re[U.__cacheKey].usedTimes--,ye.usedTimes===0&&z(P)),U.__cacheKey=pe,U.__webglTexture=re[pe].texture}return $}function Ee(U,P,$){return Math.floor(Math.floor(U/$)/P)}function Oe(U,P,$,he){let pe=U.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,$,he,P.data);else{pe.sort((V,ie)=>V.start-ie.start);let ye=0;for(let V=1;V<pe.length;V++){let ie=pe[ye],Q=pe[V],xe=ie.start+ie.count,de=Ee(Q.start,P.width,4),me=Ee(ie.start,P.width,4);Q.start<=xe+1&&de===me&&Ee(Q.start+Q.count-1,P.width,4)===de?ie.count=Math.max(ie.count,Q.start+Q.count-ie.start):(++ye,pe[ye]=Q)}pe.length=ye+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let V=0,ie=pe.length;V<ie;V++){let Q=pe[V],xe=Math.floor(Q.start/4),de=Math.ceil(Q.count/4),me=xe%P.width,De=Math.floor(xe/P.width),et=de,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,me,De,et,fe,$,he,P.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Pe(U,P,$){let he=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(he=i.TEXTURE_3D);let re=Se(U,P),pe=P.source;t.bindTexture(he,U.__webglTexture,i.TEXTURE0+$);let ye=n.get(pe);if(pe.version!==ye.__version||re===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let fe=lt.getPrimaries(lt.workingColorSpace),Fe=P.colorSpace===ts?null:lt.getPrimaries(P.colorSpace),Qe=P.colorSpace===ts||fe===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let ne=v(P.image,!1,s.maxTextureSize);ne=ke(P,ne);let ge=r.convert(P.format,P.colorSpace),V=r.convert(P.type),ie=M(P.internalFormat,ge,V,P.normalized,P.colorSpace,P.isVideoTexture);ae(he,P);let Q,xe=P.mipmaps,de=P.isVideoTexture!==!0,me=ye.__version===void 0||re===!0,De=pe.dataReady,et=b(P,ne);if(P.isDepthTexture)ie=g(P.format===es,P.type),me&&(de?t.texStorage2D(i.TEXTURE_2D,1,ie,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,ie,ne.width,ne.height,0,ge,V,null));else if(P.isDataTexture)if(xe.length>0){de&&me&&t.texStorage2D(i.TEXTURE_2D,et,ie,xe[0].width,xe[0].height);for(let fe=0,Fe=xe.length;fe<Fe;fe++)Q=xe[fe],de?De&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Q.width,Q.height,ge,V,Q.data):t.texImage2D(i.TEXTURE_2D,fe,ie,Q.width,Q.height,0,ge,V,Q.data);P.generateMipmaps=!1}else de?(me&&t.texStorage2D(i.TEXTURE_2D,et,ie,ne.width,ne.height),De&&Oe(P,ne,ge,V)):t.texImage2D(i.TEXTURE_2D,0,ie,ne.width,ne.height,0,ge,V,ne.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){de&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ie,xe[0].width,xe[0].height,ne.depth);for(let fe=0,Fe=xe.length;fe<Fe;fe++)if(Q=xe[fe],P.format!==un)if(ge!==null)if(de){if(De)if(P.layerUpdates.size>0){let Qe=Ph(Q.width,Q.height,P.format,P.type);for(let we of P.layerUpdates){let vt=Q.data.subarray(we*Qe/Q.data.BYTES_PER_ELEMENT,(we+1)*Qe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,we,Q.width,Q.height,1,ge,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,ne.depth,ge,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,ie,Q.width,Q.height,ne.depth,0,Q.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,ne.depth,ge,V,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,ie,Q.width,Q.height,ne.depth,0,ge,V,Q.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{de&&me&&t.texStorage2D(i.TEXTURE_2D,et,ie,xe[0].width,xe[0].height);for(let fe=0,Fe=xe.length;fe<Fe;fe++)Q=xe[fe],P.format!==un?ge!==null?de?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Q.width,Q.height,ge,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,ie,Q.width,Q.height,0,Q.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?De&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Q.width,Q.height,ge,V,Q.data):t.texImage2D(i.TEXTURE_2D,fe,ie,Q.width,Q.height,0,ge,V,Q.data)}else if(P.isDataArrayTexture)if(de){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ie,ne.width,ne.height,ne.depth),De)if(P.layerUpdates.size>0){let fe=Ph(ne.width,ne.height,P.format,P.type);for(let Fe of P.layerUpdates){let Qe=ne.data.subarray(Fe*fe/ne.data.BYTES_PER_ELEMENT,(Fe+1)*fe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,ne.width,ne.height,1,ge,V,Qe)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,V,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,ge,V,ne.data);else if(P.isData3DTexture)de?(me&&t.texStorage3D(i.TEXTURE_3D,et,ie,ne.width,ne.height,ne.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,V,ne.data)):t.texImage3D(i.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,ge,V,ne.data);else if(P.isFramebufferTexture){if(me)if(de)t.texStorage2D(i.TEXTURE_2D,et,ie,ne.width,ne.height);else{let fe=ne.width,Fe=ne.height;for(let Qe=0;Qe<et;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,ie,fe,Fe,0,ge,V,null),fe>>=1,Fe>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ne.parentNode!==fe){fe.appendChild(ne),f.add(P),fe.onpaint=Fe=>{let Qe=Fe.changedElements;for(let we of f)Qe.includes(we.image)&&(we.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let Qe=i.RGBA,we=i.RGBA,vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,we,vt,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(de&&me){let fe=Ze(xe[0]);t.texStorage2D(i.TEXTURE_2D,et,ie,fe.width,fe.height)}for(let fe=0,Fe=xe.length;fe<Fe;fe++)Q=xe[fe],de?De&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ge,V,Q):t.texImage2D(i.TEXTURE_2D,fe,ie,ge,V,Q);P.generateMipmaps=!1}else if(de){if(me){let fe=Ze(ne);t.texStorage2D(i.TEXTURE_2D,et,ie,fe.width,fe.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,V,ne)}else t.texImage2D(i.TEXTURE_2D,0,ie,ge,V,ne);w(P)&&P.mipmapsAutoUpdate===!0&&_(he),ye.__version=pe.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function ut(U,P,$){if(P.image.length!==6)return;let he=Se(U,P),re=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+$);let pe=n.get(re);if(re.version!==pe.__version||he===!0){t.activeTexture(i.TEXTURE0+$);let ye=lt.getPrimaries(lt.workingColorSpace),ee=P.colorSpace===ts?null:lt.getPrimaries(P.colorSpace),ne=P.colorSpace===ts||ye===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ge=P.isCompressedTexture||P.image[0].isCompressedTexture,V=P.image[0]&&P.image[0].isDataTexture,ie=[];for(let we=0;we<6;we++)!ge&&!V?ie[we]=v(P.image[we],!0,s.maxCubemapSize):ie[we]=V?P.image[we].image:P.image[we],ie[we]=ke(P,ie[we]);let Q=ie[0],xe=r.convert(P.format,P.colorSpace),de=r.convert(P.type),me=M(P.internalFormat,xe,de,P.normalized,P.colorSpace),De=P.isVideoTexture!==!0,et=pe.__version===void 0||he===!0,fe=re.dataReady,Fe=b(P,Q);ae(i.TEXTURE_CUBE_MAP,P);let Qe;if(P.isDepthTexture){if(me=g(P.format===es,P.type),et)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Q.width,Q.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,me,Q.width,Q.height,0,xe,de,null)}else if(ge){De&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,me,Q.width,Q.height);for(let we=0;we<6;we++){Qe=ie[we].mipmaps;for(let vt=0;vt<Qe.length;vt++){let Qt=Qe[vt];P.format!==un?xe!==null?De?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,0,0,Qt.width,Qt.height,xe,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,me,Qt.width,Qt.height,0,Qt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,0,0,Qt.width,Qt.height,xe,de,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt,me,Qt.width,Qt.height,0,xe,de,Qt.data)}}}else{if(Qe=P.mipmaps,De&&et){Qe.length>0&&Fe++;let we=Ze(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,me,we.width,we.height)}for(let we=0;we<6;we++)if(V){De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ie[we].width,ie[we].height,xe,de,ie[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,me,ie[we].width,ie[we].height,0,xe,de,ie[we].data);for(let vt=0;vt<Qe.length;vt++){let us=Qe[vt].image[we].image;De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,0,0,us.width,us.height,xe,de,us.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,me,us.width,us.height,0,xe,de,us.data)}}else{De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,xe,de,ie[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,me,xe,de,ie[we]);for(let vt=0;vt<Qe.length;vt++){let Qt=Qe[vt];De?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,0,0,xe,de,Qt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,vt+1,me,xe,de,Qt.image[we])}}}w(P)&&P.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),pe.__version=re.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function mt(U,P,$,he,re,pe){let ye=r.convert($.format,$.colorSpace),ee=r.convert($.type),ne=M($.internalFormat,ye,ee,$.normalized,$.colorSpace),ge=n.get(P),V=n.get($);if(V.__renderTarget=P,!ge.__hasExternalTextures){let ie=Math.max(1,P.width>>pe),Q=Math.max(1,P.height>>pe);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,pe,ne,ie,Q,P.depth,0,ye,ee,null):t.texImage2D(re,pe,ne,ie,Q,0,ye,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Me(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,re,V.__webglTexture,0,Ct(P)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,re,V.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(U,P,$){if(i.bindRenderbuffer(i.RENDERBUFFER,U),P.depthBuffer){let he=P.depthTexture,re=he&&he.isDepthTexture?he.type:null,pe=g(P.stencilBuffer,re),ye=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(P),pe,P.width,P.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(P),pe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,U)}else{let he=P.textures;for(let re=0;re<he.length;re++){let pe=he[re],ye=r.convert(pe.format,pe.colorSpace),ee=r.convert(pe.type),ne=M(pe.internalFormat,ye,ee,pe.normalized,pe.colorSpace);Me(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(P),ne,P.width,P.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(P),ne,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ne,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(U,P,$){let he=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(P.depthTexture);re.__renderTarget=P;let pe=he?P.depthTexture.image[0]:P.depthTexture.image;(!re.__webglTexture||pe.width!==P.width||pe.height!==P.height)&&(pe.width=P.width,pe.height=P.height,P.depthTexture.needsUpdate=!0),he?ce(P.depthTexture,0):se(P.depthTexture,0);let ye=re.__webglTexture,ee=Ct(P),ne=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,ge=P.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===Ji)Me(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ne,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ne,ye,0);else if(P.depthTexture.format===es)Me(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ne,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ne,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(U){let P=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let he=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),he){let re=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,he.removeEventListener("dispose",re)};he.addEventListener("dispose",re),P.__depthDisposeCallback=re}P.__boundDepthTexture=he}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if($)for(let he=0;he<6;he++)dt(P.__webglFramebuffer[he],U,he);else U.texture.mipmaps.length>0?dt(P.__webglFramebuffer[0],U,0):dt(P.__webglFramebuffer,U,0);else if($){P.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[he]),P.__webglDepthbuffer[he]===void 0)P.__webglDepthbuffer[he]=i.createRenderbuffer(),Ht(P.__webglDepthbuffer[he],U,!1);else{let re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=P.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,pe)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Ht(P.__webglDepthbuffer,U,!1);else{let re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(U,P,$){let he=n.get(U);P!==void 0&&mt(he.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Wt(U)}function ei(U){let P=U.texture,$=n.get(U),he=n.get(P);U.addEventListener("dispose",I),A(U);let re=U.textures,pe=U.isWebGLCubeRenderTarget===!0,ye=re.length>1;if(ye||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=P.version,o.memory.textures++),pe){$.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(P.mipmaps.length>0){$.__webglFramebuffer[ee]=[];for(let ne=0;ne<P.mipmaps.length;ne++)$.__webglFramebuffer[ee][ne]=i.createFramebuffer()}else $.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(P.mipmaps.length>0){$.__webglFramebuffer=[];for(let ee=0;ee<P.mipmaps.length;ee++)$.__webglFramebuffer[ee]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ee=0,ne=re.length;ee<ne;ee++){let ge=n.get(re[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Me(U)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){let ne=re[ee];$.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ee]);let ge=r.convert(ne.format,ne.colorSpace),V=r.convert(ne.type),ie=M(ne.internalFormat,ge,V,ne.normalized,ne.colorSpace,U.isXRRenderTarget===!0),Q=Ct(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ie,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,$.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht($.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),ae(i.TEXTURE_CUBE_MAP,P);for(let ee=0;ee<6;ee++)if(P.mipmaps.length>0)for(let ne=0;ne<P.mipmaps.length;ne++)mt($.__webglFramebuffer[ee][ne],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else mt($.__webglFramebuffer[ee],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);w(P)?_(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ee=0,ne=re.length;ee<ne;ee++){let ge=re[ee],V=n.get(ge),ie=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ie=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,V.__webglTexture),ae(ie,ge),mt($.__webglFramebuffer,U,ge,i.COLOR_ATTACHMENT0+ee,ie,0),w(ge)&&_(ie)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ee=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,he.__webglTexture),ae(ee,P),P.mipmaps.length>0)for(let ne=0;ne<P.mipmaps.length;ne++)mt($.__webglFramebuffer[ne],U,P,i.COLOR_ATTACHMENT0,ee,ne);else mt($.__webglFramebuffer,U,P,i.COLOR_ATTACHMENT0,ee,0);w(P)?_(ee):P.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Wt(U)}function q(U){let P=U.textures;for(let $=0,he=P.length;$<he;$++){let re=P[$];if(w(re)&&re.mipmapsAutoUpdate===!0){let pe=S(U),ye=n.get(re).__webglTexture;t.bindTexture(pe,ye),_(pe),t.unbindTexture()}}}let ti=[];function Et(U){if(U.samples>0){if(Me(U)===!1){let P=U.textures,$=U.width,he=U.height,re=i.COLOR_BUFFER_BIT,pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(U),ee=P.length>1;if(ee)for(let ge=0;ge<P.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<P.length;ge++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let V=n.get(P[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,$,he,0,0,$,he,re,i.NEAREST),h===!0&&(ti.length=0,ti.push(i.COLOR_ATTACHMENT0+ge),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ti.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ti))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<P.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let V=n.get(P[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&h){let P=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Ct(U){return Math.min(s.maxSamples,U.samples)}function Me(U){let P=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Xt(U){let P=o.render.frame;u.get(U)!==P&&(u.set(U,P),U.update())}function ke(U,P){let $=U.colorSpace,he=U.format,re=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==ao&&$!==ts&&(lt.getTransfer($)===xt?(he!==un||re!==yn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",$)),P}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=O,this.getTextureUnits=W,this.setTextureUnits=j,this.setTexture2D=se,this.setTexture2DArray=le,this.setTexture3D=ue,this.setTextureCube=ce,this.rebindTextures=Sn,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Me,this.dispose=D}function Uv(i,e){function t(n,s=ts){let r,o=lt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===vh)return i.RGB;if(n===un)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===fn)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===Do||n===No||n===Fo||n===Uo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===vl||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===Ml||n===bl||n===Sl||n===wl||n===zo||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===Ml)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===zl||n===Ol||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===Vl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Wl||n===Oo||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new He({vertexShader:zv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,u=null,f=null,l=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Bh,x={},v=t.getContextAttributes(),w=null,_=null,S=[],M=[],g=new ze,b=null,A=null,T=new cn;T.viewport=new $e;let E=new cn;E.viewport=new $e;let I=[T,E],R=new ol,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=S[Y];return se===void 0&&(se=new Er,S[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=S[Y];return se===void 0&&(se=new Er,S[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=S[Y];return se===void 0&&(se=new Er,S[Y]=se),se.getHandSpace()};function F(Y){let se=M.indexOf(Y.inputSource);if(se===-1)return;let le=S[se];le!==void 0&&(le.update(Y.inputSource,Y.frame,c||o),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<S.length;Y++){let se=M[Y];se!==null&&(M[Y]=null,S[Y].disconnect(se))}C=null,D=null,m.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(w),d=null,l=null,f=null,s=null,_=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ue=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?es:Ji,ue=v.stencil?Ws:Cn);let be={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),l=f.createProjectionLayer(be),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),_=new yt(l.textureWidth,l.textureHeight,{format:un,type:yn,depthTexture:new hn(l.textureWidth,l.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new yt(d.framebufferWidth,d.framebufferHeight,{format:un,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Y){for(let se=0;se<Y.removed.length;se++){let le=Y.removed[se],ue=M.indexOf(le);ue>=0&&(M[ue]=null,S[ue].disconnect(le))}for(let se=0;se<Y.added.length;se++){let le=Y.added[se],ue=M.indexOf(le);if(ue===-1){for(let be=0;be<S.length;be++)if(be>=M.length){M.push(le),ue=be;break}else if(M[be]===null){M[be]=le,ue=be;break}if(ue===-1)break}let ce=S[ue];ce&&ce.connect(le)}}function N(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let se=Y.near,le=Y.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(le=m.depthFar)),R.near=E.near=T.near=se,R.far=E.far=T.far=le,(C!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,D=R.far),R.layers.mask=Y.layers.mask|6,T.layers.mask=R.layers.mask&-5,E.layers.mask=R.layers.mask&-3;let ue=Y.parent,ce=R.cameras;N(R,ue);for(let be=0;be<ce.length;be++)N(ce[be],ue);R.projectionMatrix.copy(T.projectionMatrix),R.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),O(Y,R,ue)};function O(Y,se,le){le===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=wr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(l===null&&d===null))return h},this.setFoveation=function(Y){h=Y,l!==null&&(l.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(Y){return x[Y]};let W=null;function j(Y,se){if(u=se.getViewerPose(c||o),p=se,u!==null){let le=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ue=!1;le.length!==R.cameras.length&&(R.cameras.length=0,ue=!0);for(let X=0;X<le.length;X++){let ae=le[X],Se=null;if(d!==null)Se=d.getViewport(ae);else{let Oe=f.getViewSubImage(l,ae);Se=Oe.viewport,X===0&&(e.setRenderTargetTextures(_,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(_))}let Ee=I[X];Ee===void 0&&(Ee=new cn,Ee.layers.enable(X),Ee.viewport=new $e,I[X]=Ee),Ee.matrix.fromArray(ae.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(ae.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Se.x,Se.y,Se.width,Se.height),X===0&&(R.matrix.copy(Ee.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ue===!0&&R.cameras.push(Ee)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let X=f.getDepthInformation(le[0]);X&&X.isValid&&X.texture&&m.init(X,s.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let X=0;X<le.length;X++){let ae=le[X].camera;if(ae){let Se=x[ae];Se||(Se=new Mo,x[ae]=Se);let Ee=f.getCameraImage(ae);Se.sourceTexture=Ee}}}}for(let le=0;le<S.length;le++){let ue=M[le],ce=S[le];ue!==null&&ce!==void 0&&ce.update(ue,se,c||o)}W&&W(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let te=new cd;te.setAnimationLoop(j),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}},kv=new je,yd=new Ye;yd.set(-1,0,0,0,1,0,0,0,1);function Bv(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Ch(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,w,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),l(m,x),x.isMeshPhysicalMaterial&&d(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?h(m,x,v,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===En&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===En&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),w=v.envMap,_=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function h(m,x,v,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=w*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function l(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===En&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vv(i,e,t,n){let s={},r={};function o(v,w){let _=w.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,w){let _=s[v.id];_===void 0&&(p(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let S=w.program;n.updateUBOMapping(v,S);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function h(v){let w=i.createBuffer(),_=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,g=_.length;M<g;M++){let b=_[M];if(Array.isArray(b))for(let A=0,T=b.length;A<T;A++)u(b[A],M,A,S);else u(b,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,w,_,S){if(l(v,w,_,S)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let A=0;A<g.length;A++){let T=g[A],E=y(T,!0);f(T,v.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,w,_){typeof v=="number"||typeof v=="boolean"?w[_]=v:v.isMatrix3?(w[_]=v.elements[0],w[_+1]=v.elements[1],w[_+2]=v.elements[2],w[_+3]=0,w[_+4]=v.elements[3],w[_+5]=v.elements[4],w[_+6]=v.elements[5],w[_+7]=0,w[_+8]=v.elements[6],w[_+9]=v.elements[7],w[_+10]=v.elements[8],w[_+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-_),_):v.toArray(w,_)}function l(v,w,_,S){let M=v.value,g=w+"_"+_;if(Array.isArray(M)){S[g]===void 0&&(S[g]=[]);let b=S[g],A=!1;for(let T=0;T<M.length;T++)d(M[T],b,T)===!0&&(A=!0);return A}return d(M,S,g)}function d(v,w,_){if(w[_]===void 0)return typeof v=="number"||typeof v=="boolean"?w[_]=v:ArrayBuffer.isView(v)?w[_]=v.slice():w[_]=v.clone(),!0;{let S=w[_];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return w[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let w=v.uniforms,_=0,S=16;for(let g=0,b=w.length;g<b;g++){let A=Array.isArray(w[g])?w[g]:[w[g]];for(let T=0,E=A.length;T<E;T++){let I=A[T],R=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(w[g])||Array.isArray(I.value),D=_;for(let z=0,B=R.length;z<B;z++){let N=R[z],O=y(N,C),W=_%S,j=W%O.boundary,te=W+j;_+=j,te!==0&&S-te<O.storage&&(_+=S-te),z===0&&(D=_),_+=O.storage}let F=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new F((_-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let M=_%S;return M>0&&(_+=S-M),v.__size=_,v.__cache={},this}function y(v,w){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var Gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function Hv(){return Ii===null&&(Ii=new Rt(Gv,16,16,bs,Rn),Ii.name="DFG_LUT",Ii.minFilter=it,Ii.magFilter=it,Ii.wrapS=bi,Ii.wrapT=bi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Jl=class{constructor(e={}){let{canvas:t=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:l=!1,outputBufferType:d=yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([ml,pl,dl]),x=new Set([yn,Cn,Nr,Ws,ul,fl]),v=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,M=null,g=[],b=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,I=null,R=null,C=null,D=null;this._outputColorSpace=Xn;let F=0,z=0,B=null,N=-1,O=null,W=new $e,j=new $e,te=null,Y=new Ne(0),se=0,le=t.width,ue=t.height,ce=1,be=null,H=null,X=new $e(0,0,le,ue),ae=new $e(0,0,le,ue),Se=!1,Ee=new Ai,Oe=new Ga,Pe=!1,ut=!1,mt=new je,Ht=new k,dt=new $e,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function ei(){return B===null?ce:1}let q=n;function ti(L,G){return t.getContext(L,G)}let Et,Ct,Me,Xt,ke,Ze,U,P,$,he,re,pe,ye,ee,ne,ge,V,ie,Q,xe,de,me,De;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",we,!1),q===null){let G="webgl2";if(q=ti(G,L),q===null)throw ti(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(L){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Xe("WebGLRenderer: "+L.message),L}function et(){Et=new ex(q),Et.init(),de=new Uv(q,Et),Ct=new H1(q,Et,e,de),Me=new Nv(q,Et),Ct.reversedDepthBuffer&&l&&Me.buffers.depth.setReversed(!0),R=q.createFramebuffer(),C=q.createFramebuffer(),D=q.createFramebuffer(),Xt=new ix(q),ke=new _v,Ze=new Fv(q,Et,Me,ke,Ct,de,Xt),U=new Q1(T),P=new r0(q),me=new V1(q,P),$=new tx(q,P,Xt,me),he=new rx(q,$,P,me,Xt),ie=new sx(q,Ct,Ze),ne=new W1(ke),re=new yv(T,U,Et,Ct,me,ne),pe=new Bv(T,ke),ye=new bv,ee=new Cv(Et),V=new B1(T,U,Me,he,p,h),ge=new Dv(T,he,Ct),De=new Vv(q,Xt,Ct,Me),Q=new G1(q,Et,Xt),xe=new nx(q,Et,Xt),Xt.programs=re.programs,T.capabilities=Ct,T.extensions=Et,T.properties=ke,T.renderLists=ye,T.shadowMap=ge,T.state=Me,T.info=Xt}y!==yn&&(A=new ax(y,t.width,t.height,a,s,r));let fe=new Vh(T,q);this.xr=fe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=Et.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Et.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(L){L!==void 0&&(ce=L,this.setSize(le,ue,!1))},this.getSize=function(L){return L.set(le,ue)},this.setSize=function(L,G,K=!0){if(fe.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}le=L,ue=G,t.width=Math.floor(L*ce),t.height=Math.floor(G*ce),K===!0&&(t.style.width=L+"px",t.style.height=G+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,L,G)},this.getDrawingBufferSize=function(L){return L.set(le*ce,ue*ce).floor()},this.setDrawingBufferSize=function(L,G,K){le=L,ue=G,ce=K,t.width=Math.floor(L*K),t.height=Math.floor(G*K),this.setViewport(0,0,L,G)},this.setEffects=function(L){if(y===yn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let G=0;G<L.length;G++)if(L[G].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(X)},this.setViewport=function(L,G,K,Z){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,G,K,Z),Me.viewport(W.copy(X).multiplyScalar(ei()).round())},this.getScissor=function(L){return L.copy(ae)},this.setScissor=function(L,G,K,Z){L.isVector4?ae.set(L.x,L.y,L.z,L.w):ae.set(L,G,K,Z),Me.scissor(j.copy(ae).multiplyScalar(ei()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(L){Me.setScissorTest(Se=L)},this.setOpaqueSort=function(L){be=L},this.setTransparentSort=function(L){H=L},this.getClearColor=function(L){return L.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(L=!0,G=!0,K=!0){let Z=0;if(L){let J=!1;if(B!==null){let _e=B.texture.format;J=m.has(_e)}if(J){let _e=B.texture.type,Ce=x.has(_e),ve=V.getClearColor(),Ae=V.getClearAlpha(),Le=ve.r,Je=ve.g,ot=ve.b;Ce?(v[0]=Le,v[1]=Je,v[2]=ot,v[3]=Ae,q.clearBufferuiv(q.COLOR,0,v)):(w[0]=Le,w[1]=Je,w[2]=ot,w[3]=Ae,q.clearBufferiv(q.COLOR,0,w))}else Z|=q.COLOR_BUFFER_BIT}G&&(Z|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&q.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),I=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),V.dispose(),ye.dispose(),ee.dispose(),Ze.dispose(),ke.dispose(),U.dispose(),he.dispose(),$.dispose(),me.dispose(),De.dispose(),re.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",pu),fe.removeEventListener("sessionend",mu),Ns.stop()};function Fe(L){L.preventDefault(),ho("WebGLRenderer: Context Lost."),E=!0}function Qe(){ho("WebGLRenderer: Context Restored."),E=!1;let L=Xt.autoReset,G=ge.enabled,K=ge.autoUpdate,Z=ge.needsUpdate,J=ge.type;et(),Xt.autoReset=L,ge.enabled=G,ge.autoUpdate=K,ge.needsUpdate=Z,ge.type=J}function we(L){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function vt(L){let G=L.target;G.removeEventListener("dispose",vt),Qt(G)}function Qt(L){us(L),ke.remove(L)}function us(L){let G=ke.get(L).programs;G!==void 0&&(G.forEach(function(K){re.releaseProgram(K)}),L.isShaderMaterial&&re.releaseShaderCache(L))}this.renderBufferDirect=function(L,G,K,Z,J,_e){G===null&&(G=Wt);let Ce=J.isMesh&&J.matrixWorld.determinantAffine()<0,ve=rm(L,G,K,Z,J);Me.setMaterial(Z,Ce);let Ae=K.index,Le=1;if(Z.wireframe===!0){if(Ae=$.getWireframeAttribute(K),Ae===void 0)return;Le=2}let Je=K.drawRange,ot=K.attributes.position,Re=Je.start*Le,at=(Je.start+Je.count)*Le;_e!==null&&(Re=Math.max(Re,_e.start*Le),at=Math.min(at,(_e.start+_e.count)*Le)),Ae!==null?(Re=Math.max(Re,0),at=Math.min(at,Ae.count)):ot!=null&&(Re=Math.max(Re,0),at=Math.min(at,ot.count));let Ot=at-Re;if(Ot<0||Ot===1/0)return;me.setup(J,Z,ve,K,Ae);let Tt,bt=Q;if(Ae!==null&&(Tt=P.get(Ae),bt=xe,bt.setIndex(Tt)),J.isMesh)Z.wireframe===!0?(Me.setLineWidth(Z.wireframeLinewidth*ei()),bt.setMode(q.LINES)):bt.setMode(q.TRIANGLES);else if(J.isLine){let pn=Z.linewidth;pn===void 0&&(pn=1),Me.setLineWidth(pn*ei()),J.isLineSegments?bt.setMode(q.LINES):J.isLineLoop?bt.setMode(q.LINE_LOOP):bt.setMode(q.LINE_STRIP)}else J.isPoints?bt.setMode(q.POINTS):J.isSprite&&bt.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let pn=J._multiDrawStarts,Ie=J._multiDrawCounts,wn=J._multiDrawCount,gt=Ae?P.get(Ae).bytesPerElement:1,Fs=ke.get(Z).currentProgram.getUniforms();for(let mn=0;mn<wn;mn++)Fs.setValue(q,"_gl_DrawID",mn),bt.render(pn[mn]/gt,Ie[mn])}else if(J.isInstancedMesh)bt.renderInstances(Re,Ot,J.count);else if(K.isInstancedBufferGeometry){let pn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,pn);bt.renderInstances(Re,Ot,Ie)}else bt.render(Re,Ot)};function du(L,G,K,Z){I!==null&&L.isNodeMaterial&&I.setObject(Z,L),Pe===!0&&ne.setState(L,K,!1),L.transparent===!0&&L.side===rt&&L.forceSinglePass===!1?(L.side=En,L.needsUpdate=!0,Jr(L,G,Z),L.side=Ei,L.needsUpdate=!0,Jr(L,G,Z),L.side=rt):Jr(L,G,Z)}this.compile=function(L,G,K=null){K===null&&(K=L),I!==null&&I.renderStart(L,G,K),M=ee.get(K),M.init(G),b.push(M),K.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),L!==K&&L.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),ut=this.localClippingEnabled,Pe=ne.init(this.clippingPlanes,ut),Pe===!0&&ne.setGlobalState(this.clippingPlanes,G),I!==null&&ge.render(M.state.shadowsArray,K,G);let Z=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let _e=J.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let ve=_e[Ce];du(ve,K,G,J),Z.add(ve)}else du(_e,K,G,J),Z.add(_e)}),M=b.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(L,G,K=null){let Z=this.compile(L,G,K);return new Promise(J=>{function _e(){if(Z.forEach(function(Ce){let Ae=ke.get(Ce).currentProgram;(Ae===void 0||Ae.isReady())&&Z.delete(Ce)}),Z.size===0){J(L);return}setTimeout(_e,10)}Et.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Mc=null;function im(L){Mc&&Mc(L)}function pu(){Ns.stop()}function mu(){Ns.start()}let Ns=new cd;Ns.setAnimationLoop(im),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(L){Mc=L,fe.setAnimationLoop(L),L===null?Ns.stop():Ns.start()},fe.addEventListener("sessionstart",pu),fe.addEventListener("sessionend",mu),this.render=function(L,G){if(G!==void 0&&G.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(L,G);let K=fe.enabled===!0&&fe.isPresenting===!0,Z=A!==null&&(B===null||K)&&A.begin(T,B);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,G,B),M=ee.get(L,b.length),M.init(G),M.state.textureUnits=Ze.getTextureUnits(),b.push(M),mt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Oe.setFromArrayCamera(G):Ee.setFromProjectionMatrix(mt,ii,G.reversedDepth),ut=this.localClippingEnabled,Pe=ne.init(this.clippingPlanes,ut),S=ye.get(L,g.length),S.init(),g.push(S),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ce=T.xr.getDepthSensingMesh();Ce!==null&&bc(Ce,G,-1/0,T.sortObjects)}bc(L,G,0,T.sortObjects),S.finish(),I!==null&&I.updateLights(M.state.lightsArray),T.sortObjects===!0&&S.sort(be,H),Sn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Sn&&V.addToRenderList(S,L),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&ne.beginShadows();let J=M.state.shadowsArray;if(ge.render(J,L,G),Pe===!0&&ne.endShadows(),(Z&&A.hasRenderPass())===!1){let Ce=S.opaque,ve=S.transmissive;if(M.setupLights(),G.isArrayCamera){let Ae=G.cameras;if(ve.length>0)for(let Le=0,Je=Ae.length;Le<Je;Le++){let ot=Ae[Le];xu(Ce,ve,L,ot)}Sn&&V.render(L);for(let Le=0,Je=Ae.length;Le<Je;Le++){let ot=Ae[Le];gu(S,L,ot,ot.viewport)}}else ve.length>0&&xu(Ce,ve,L,G),Sn&&V.render(L),gu(S,L,G)}B!==null&&z===0&&(Ze.updateMultisampleRenderTarget(B),Ze.updateRenderTargetMipmap(B)),Z&&A.end(T),L.isScene===!0&&L.onAfterRender(T,L,G),me.resetDefaultState(),N=-1,O=null,b.pop(),b.length>0?(M=b[b.length-1],Ze.setTextureUnits(M.state.textureUnits),Pe===!0&&ne.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,I!==null&&I.renderEnd()};function bc(L,G,K,Z){if(L.visible===!1)return;if(L.layers.test(G.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(G);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let Ce=G.isArrayCamera?Oe:Ee;if(!L.frustumCulled||L.intersectsFrustum(Ce)){Z&&dt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(mt);let ve=he.update(L),Ae=L.material;Ae.visible&&S.push(L,ve,Ae,K,dt.z,null,G)}}else if(L.isMesh||L.isLine||L.isPoints){let Ce=G.isArrayCamera?Oe:Ee;if(!L.frustumCulled||L.intersectsFrustum(Ce)){let ve=he.update(L),Ae=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),dt.copy(L.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),dt.copy(ve.boundingSphere.center)),dt.applyMatrix4(L.matrixWorld).applyMatrix4(mt)),Array.isArray(Ae)){let Le=ve.groups;for(let Je=0,ot=Le.length;Je<ot;Je++){let Re=Le[Je],at=Ae[Re.materialIndex];at&&at.visible&&S.push(L,ve,at,K,dt.z,Re,G)}}else Ae.visible&&S.push(L,ve,Ae,K,dt.z,null,G)}}}let _e=L.children;for(let Ce=0,ve=_e.length;Ce<ve;Ce++)bc(_e[Ce],G,K,Z)}function gu(L,G,K,Z){let{opaque:J,transmissive:_e,transparent:Ce}=L;M.setupLightsView(K),Pe===!0&&ne.setGlobalState(T.clippingPlanes,K),Z&&Me.viewport(W.copy(Z)),J.length>0&&ia(J,G,K),_e.length>0&&ia(_e,G,K),Ce.length>0&&ia(Ce,G,K),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function xu(L,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Re=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new yt(1,1,{generateMipmaps:!0,type:Re?Rn:yn,minFilter:zt,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let _e=M.state.transmissionRenderTarget[Z.id],Ce=Z.viewport||W;_e.setSize(Ce.z*T.transmissionResolutionScale,Ce.w*T.transmissionResolutionScale);let ve=T.getRenderTarget(),Ae=T.getActiveCubeFace(),Le=T.getActiveMipmapLevel();T.setRenderTarget(_e),T.getClearColor(Y),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),Sn&&V.render(K);let Je=T.toneMapping;T.toneMapping=Ri;let ot=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),Pe===!0&&ne.setGlobalState(T.clippingPlanes,Z),ia(L,K,Z),Ze.updateMultisampleRenderTarget(_e),Ze.updateRenderTargetMipmap(_e),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let at=0,Ot=G.length;at<Ot;at++){let Tt=G[at],{object:bt,geometry:pn,material:Ie,group:wn}=Tt;if(Ie.side===rt&&bt.layers.test(Z.layers)){let gt=Ie.side;Ie.side=En,Ie.needsUpdate=!0,vu(bt,K,Z,pn,Ie,wn),Ie.side=gt,Ie.needsUpdate=!0,Re=!0}}Re===!0&&(Ze.updateMultisampleRenderTarget(_e),Ze.updateRenderTargetMipmap(_e))}T.setRenderTarget(ve,Ae,Le),T.setClearColor(Y,se),ot!==void 0&&(Z.viewport=ot),T.toneMapping=Je}function ia(L,G,K){let Z=G.isScene===!0?G.overrideMaterial:null;for(let J=0,_e=L.length;J<_e;J++){let Ce=L[J],{object:ve,geometry:Ae,group:Le}=Ce,Je=Ce.material;Je.allowOverride===!0&&Z!==null&&(Je=Z),ve.layers.test(K.layers)&&vu(ve,G,K,Ae,Je,Le)}}function vu(L,G,K,Z,J,_e){I!==null&&J.isNodeMaterial&&I.setObject(L,J),L.onBeforeRender(T,G,K,Z,J,_e),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(T,G,K,Z,L,_e),J.transparent===!0&&J.side===rt&&J.forceSinglePass===!1?(J.side=En,J.needsUpdate=!0,T.renderBufferDirect(K,G,Z,J,L,_e),J.side=Ei,J.needsUpdate=!0,T.renderBufferDirect(K,G,Z,J,L,_e),J.side=rt):T.renderBufferDirect(K,G,Z,J,L,_e),L.onAfterRender(T,G,K,Z,J,_e)}function yu(L){let G=0;for(let K of L)K.texture!==null&&G++;return G}function Jr(L,G,K){G.isScene!==!0&&(G=Wt);let Z=ke.get(L),J=M.state.lights,_e=M.state.shadowsArray,Ce=J.state.version,ve=re.getParameters(L,J.state,_e,G,K,M.state.lightProbeGridArray),Ae=re.getProgramCacheKey(ve),Le=Z.programs;Z.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let Je=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Z.envMap=U.get(L.envMap||Z.environment,Je),Z.envMapRotation=Z.environment!==null&&L.envMap===null?G.environmentRotation:L.envMapRotation,Le===void 0&&(L.addEventListener("dispose",vt),Le=new Map,Z.programs=Le,Z.programVariants=new Map);let ot=Le.get(Ae);if(ot!==void 0){if(Z.currentProgram===ot&&Z.lightsStateVersion===Ce)return Mu(L,ve),ot}else ve.uniforms=re.getUniforms(L),I!==null&&L.isNodeMaterial&&I.build(L,K,ve),L.onBeforeCompile(ve,T),ot=re.acquireProgram(ve,Ae),Le.set(Ae,ot),Z.uniforms=ve.uniforms;let Re=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Re.clippingPlanes=ne.uniform),Mu(L,ve),Z.needsLights=am(L),Z.lightsStateVersion=Ce,Z.needsLights&&(Re.ambientLightColor.value=J.state.ambient,Re.lightProbe.value=J.state.probe,Re.sunLights.value=J.state.sun,Re.sunLightShadows.value=J.state.sunShadow,Re.directionalLights.value=J.state.directional,Re.directionalLightShadows.value=J.state.directionalShadow,Re.spotLights.value=J.state.spot,Re.spotLightShadows.value=J.state.spotShadow,Re.rectAreaLights.value=J.state.rectArea,Re.ltc_1.value=J.state.rectAreaLTC1,Re.ltc_2.value=J.state.rectAreaLTC2,Re.pointLights.value=J.state.point,Re.pointLightShadows.value=J.state.pointShadow,Re.hemisphereLights.value=J.state.hemi,Re.sunShadowMatrix.value=J.state.sunShadowMatrix,Re.sunShadowCascade.value=J.state.sunShadowCascade,Re.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Re.spotLightMatrix.value=J.state.spotLightMatrix,Re.spotLightMap.value=J.state.spotLightMap,Re.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=yu(M.state.lightProbeGridArray),Z.currentProgram=ot,Z.uniformsList=null,ot}function sm(L,G,K,Z,J){let _e=ke.get(L),Ce=_e.currentProgram.id+","+Z+","+J,ve=_e.programVariants.get(Ce);return ve===void 0?(ve=Jr(L,G,K),_e.programVariants.set(Ce,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=Z,_e.toneMapping=J),ve}function _u(L){if(L.uniformsList===null){let G=L.currentProgram.getUniforms();L.uniformsList=Fr.seqWithValue(G.seq,L.uniforms)}return L.uniformsList}function Mu(L,G){let K=ke.get(L);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function rm(L,G,K,Z,J){G.isScene!==!0&&(G=Wt),Ze.resetTextureUnits();let _e=G.fog,Ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,ve=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:lt.workingColorSpace,Ae=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Le=U.get(Z.envMap||Ce,Ae),Je=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ot=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Re=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,Ot=!!K.morphAttributes.color,Tt=Ri;Z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Tt=T.toneMapping);let bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pn=bt!==void 0?bt.length:0,Ie=ke.get(Z),wn=M.state.lights;if(Pe===!0&&(ut===!0||L!==O)){let It=L===O&&Z.id===N;ne.setState(Z,L,It)}let gt=!1,Fs=!1;Z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==wn.state.version||J.isBatchedMesh&&Ie.batching===!1||!J.isBatchedMesh&&Ie.batching===!0||J.isBatchedMesh&&Ie.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ie.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ie.instancing===!1||!J.isInstancedMesh&&Ie.instancing===!0||J.isSkinnedMesh&&Ie.skinning===!1||!J.isSkinnedMesh&&Ie.skinning===!0||J.isInstancedMesh&&Ie.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ie.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ie.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ie.instancingMorph===!1&&J.morphTexture!==null||Ie.envMap!==Le||Z.fog===!0&&Ie.fog!==_e||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ne.numPlanes||Ie.numIntersection!==ne.numIntersection)||Ie.vertexAlphas!==Je||Ie.vertexTangents!==ot||Ie.morphTargets!==Re||Ie.morphNormals!==at||Ie.morphColors!==Ot||Ie.morphTargetsCount!==pn||Ie.numLightProbeGrids!==yu(M.state.lightProbeGridArray)?gt=!0:(Ie.outputColorSpace!==ve||Ie.toneMapping!==Tt)&&(Fs=!0):(gt=!0,Ie.__version=Z.version);let mn=Ie.currentProgram;(gt===!0||Fs===!0)&&(mn=Fs===!0?sm(Z,G,J,ve,Tt):Jr(Z,G,J),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,mn,Ie));let sa=!1,fs=!1,Us=!1,ft=mn.getUniforms(),ln=Ie.uniforms;if(Me.useProgram(mn.program)&&(sa=!0,fs=!0,Us=!0),Z.id!==N&&(N=Z.id,fs=!0),sa||O!==L){Me.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ft.setValue(q,"projectionMatrix",L.projectionMatrix),ft.setValue(q,"viewMatrix",L.matrixWorldInverse);let en=ft.map.cameraPosition;en!==void 0&&en.setValue(q,Ht.setFromMatrixPosition(L.matrixWorld)),Ct.logarithmicDepthBuffer&&ft.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ft.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),O!==L&&(O=L,fs=!0,Us=!0)}if(Ie.needsLights&&(wn.state.sunShadowMap.length>0&&ft.setValue(q,"sunShadowMap",wn.state.sunShadowMap,Ze),wn.state.directionalShadowMap.length>0&&ft.setValue(q,"directionalShadowMap",wn.state.directionalShadowMap,Ze),wn.state.spotShadowMap.length>0&&ft.setValue(q,"spotShadowMap",wn.state.spotShadowMap,Ze),wn.state.pointShadowMap.length>0&&ft.setValue(q,"pointShadowMap",wn.state.pointShadowMap,Ze)),J.isSkinnedMesh){ft.setOptional(q,J,"bindMatrix"),ft.setOptional(q,J,"bindMatrixInverse");let It=J.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ft.setValue(q,"boneTexture",It.boneTexture,Ze))}J.isBatchedMesh&&(ft.setOptional(q,J,"batchingTexture"),ft.setValue(q,"batchingTexture",J._matricesTexture,Ze),ft.setOptional(q,J,"batchingIdTexture"),ft.setValue(q,"batchingIdTexture",J._indirectTexture,Ze),ft.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&ft.setValue(q,"batchingColorTexture",J._colorsTexture,Ze));let di=K.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&ie.update(J,K,mn),(fs||Ie.receiveShadow!==J.receiveShadow)&&(Ie.receiveShadow=J.receiveShadow,ft.setValue(q,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(ln.envMapIntensity.value=G.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Hv()),fs){if(ft.setValue(q,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&om(ln,Us),_e&&Z.fog===!0&&pe.refreshFogUniforms(ln,_e),pe.refreshMaterialUniforms(ln,Z,ce,ue,M.state.transmissionRenderTarget[L.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let It=_,en=0;for(let Gi of M.state.lightProbeGridArray)Gi.texture!==null&&(It.textures[en]=Gi.texture,It.min[en]=Gi.boundingBox.min,It.max[en]=Gi.boundingBox.max,It.resolution[en]=Gi.resolution,en++);for(let Gi in It)It[Gi].length=en;ln.probesSH.value=It.textures,ln.probesMin.value=It.min,ln.probesMax.value=It.max,ln.probesResolution.value=It.resolution}Fr.upload(q,_u(Ie),ln,Ze)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fr.upload(q,_u(Ie),ln,Ze),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ft.setValue(q,"center",J.center),ft.setValue(q,"modelViewMatrix",J.modelViewMatrix),ft.setValue(q,"normalMatrix",J.normalMatrix),ft.setValue(q,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let It=Z.uniformsGroups;for(let en=0,Gi=It.length;en<Gi;en++){let Su=It[en];De.update(Su,mn),De.bind(Su,mn)}}return mn}function om(L,G){L.ambientLightColor.needsUpdate=G,L.lightProbe.needsUpdate=G,L.sunLights.needsUpdate=G,L.sunLightShadows.needsUpdate=G,L.directionalLights.needsUpdate=G,L.directionalLightShadows.needsUpdate=G,L.pointLights.needsUpdate=G,L.pointLightShadows.needsUpdate=G,L.spotLights.needsUpdate=G,L.spotLightShadows.needsUpdate=G,L.rectAreaLights.needsUpdate=G,L.hemisphereLights.needsUpdate=G}function am(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(L,G,K){let Z=ke.get(L);Z.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ke.get(L.texture).__webglTexture=G,ke.get(L.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,G){let K=ke.get(L);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(L,G=0,K=0){B=L,F=G,z=K;let Z=null,J=!1,_e=!1;if(L){let ve=ke.get(L);if(ve.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(q.FRAMEBUFFER,ve.__webglFramebuffer),W.copy(L.viewport),j.copy(L.scissor),te=L.scissorTest,Me.viewport(W),Me.scissor(j),Me.setScissorTest(te),N=-1;return}else if(ve.__webglFramebuffer===void 0)Ze.setupRenderTarget(L);else if(ve.__hasExternalTextures)Ze.rebindTextures(L,ke.get(L.texture).__webglTexture,ke.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Je=L.depthTexture;if(ve.__boundDepthTexture!==Je){if(Je!==null&&ke.has(Je)&&(L.width!==Je.image.width||L.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(L)}}let Ae=L.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let Le=ke.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Le[G])?Z=Le[G][K]:Z=Le[G],J=!0):L.samples>0&&Ze.useMultisampledRTT(L)===!1?Z=ke.get(L).__webglMultisampledFramebuffer:Array.isArray(Le)?Z=Le[K]:Z=Le,W.copy(L.viewport),j.copy(L.scissor),te=L.scissorTest}else W.copy(X).multiplyScalar(ce).floor(),j.copy(ae).multiplyScalar(ce).floor(),te=Se;if(K!==0&&(Z=R),Me.bindFramebuffer(q.FRAMEBUFFER,Z)&&Me.drawBuffers(L,Z),Me.viewport(W),Me.scissor(j),Me.setScissorTest(te),J){let ve=ke.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+G,ve.__webglTexture,K)}else if(_e){let ve=G;for(let Ae=0;Ae<L.textures.length;Ae++){let Le=ke.get(L.textures[Ae]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ae,Le.__webglTexture,K,ve)}}else if(L!==null&&K!==0){let ve=ke.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ve.__webglTexture,K)}N=-1};function bu(L){let G=ke.get(L);return(G.__readFormat!==L.format||G.__readType!==L.type)&&(G.__readFormat=L.format,G.__readType=L.type,G.__formatReadable=Ct.textureFormatReadable(L.format),G.__typeReadable=Ct.textureTypeReadable(L.type)),G}this.readRenderTargetPixels=function(L,G,K,Z,J,_e,Ce,ve=0){if(!(L&&L.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){Me.bindFramebuffer(q.FRAMEBUFFER,Ae);try{let Le=L.textures[ve],Je=Le.format,ot=Le.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ve);let Re=bu(Le);if(Re.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=L.width-Z&&K>=0&&K<=L.height-J&&q.readPixels(G,K,Z,J,de.convert(Je),de.convert(ot),_e)}finally{let Le=B!==null?ke.get(B).__webglFramebuffer:null;Me.bindFramebuffer(q.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(L,G,K,Z,J,_e,Ce,ve=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ae=Ae[Ce],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(G>=0&&G<=L.width-Z&&K>=0&&K<=L.height-J){Me.bindFramebuffer(q.FRAMEBUFFER,Ae);let Le=L.textures[ve],Je=Le.format,ot=Le.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ve);let Re=bu(Le);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,at),q.bufferData(q.PIXEL_PACK_BUFFER,_e.byteLength,q.STREAM_READ),q.readPixels(G,K,Z,J,de.convert(Je),de.convert(ot),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Ot=B!==null?ke.get(B).__webglFramebuffer:null;Me.bindFramebuffer(q.FRAMEBUFFER,Ot);let Tt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Uf(q,Tt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,at),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,_e),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(at),q.deleteSync(Tt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,G=null,K=0){let Z=Math.pow(2,-K),J=Math.floor(L.image.width*Z),_e=Math.floor(L.image.height*Z),Ce=G!==null?G.x:0,ve=G!==null?G.y:0;Ze.setTexture2D(L,0),q.copyTexSubImage2D(q.TEXTURE_2D,K,0,0,Ce,ve,J,_e),Me.unbindTexture()},this.copyTextureToTexture=function(L,G,K=null,Z=null,J=0,_e=0){let Ce,ve,Ae,Le,Je,ot,Re,at,Ot,Tt=L.isCompressedTexture?L.mipmaps[_e]:L.image;if(K!==null)Ce=K.max.x-K.min.x,ve=K.max.y-K.min.y,Ae=K.isBox3?K.max.z-K.min.z:1,Le=K.min.x,Je=K.min.y,ot=K.isBox3?K.min.z:0;else{let ft=Math.pow(2,-J);Ce=Math.floor(Tt.width*ft),ve=Math.floor(Tt.height*ft),L.isDataArrayTexture?Ae=Tt.depth:L.isData3DTexture?Ae=Math.floor(Tt.depth*ft):Ae=1,Le=0,Je=0,ot=0}Z!==null?(Re=Z.x,at=Z.y,Ot=Z.z):(Re=0,at=0,Ot=0);let bt=de.convert(G.format),pn=de.convert(G.type),Ie;G.isData3DTexture?(Ze.setTexture3D(G,0),Ie=q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ze.setTexture2DArray(G,0),Ie=q.TEXTURE_2D_ARRAY):(Ze.setTexture2D(G,0),Ie=q.TEXTURE_2D),Me.activeTexture(q.TEXTURE0),Me.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,G.flipY),Me.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Me.pixelStorei(q.UNPACK_ALIGNMENT,G.unpackAlignment);let wn=Me.getParameter(q.UNPACK_ROW_LENGTH),gt=Me.getParameter(q.UNPACK_IMAGE_HEIGHT),Fs=Me.getParameter(q.UNPACK_SKIP_PIXELS),mn=Me.getParameter(q.UNPACK_SKIP_ROWS),sa=Me.getParameter(q.UNPACK_SKIP_IMAGES);Me.pixelStorei(q.UNPACK_ROW_LENGTH,Tt.width),Me.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Tt.height),Me.pixelStorei(q.UNPACK_SKIP_PIXELS,Le),Me.pixelStorei(q.UNPACK_SKIP_ROWS,Je),Me.pixelStorei(q.UNPACK_SKIP_IMAGES,ot);let fs=L.isDataArrayTexture||L.isData3DTexture,Us=G.isDataArrayTexture||G.isData3DTexture;if(L.isDepthTexture){let ft=ke.get(L),ln=ke.get(G),di=ke.get(ft.__renderTarget),It=ke.get(ln.__renderTarget);Me.bindFramebuffer(q.READ_FRAMEBUFFER,di.__webglFramebuffer),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let en=0;en<Ae;en++)fs&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ke.get(L).__webglTexture,J,ot+en),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ke.get(G).__webglTexture,_e,Ot+en)),q.blitFramebuffer(Le,Je,Le+Ce,Je+ve,Re,at,Re+Ce,at+ve,q.DEPTH_BUFFER_BIT,q.NEAREST);Me.bindFramebuffer(q.READ_FRAMEBUFFER,null),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||ke.has(L)){let ft=ke.get(L),ln=ke.get(G);Me.bindFramebuffer(q.READ_FRAMEBUFFER,C),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,D);for(let di=0;di<Ae;di++)fs?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ft.__webglTexture,J,ot+di):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ft.__webglTexture,J),Us?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ln.__webglTexture,_e,Ot+di):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ln.__webglTexture,_e),J!==0?q.blitFramebuffer(Le,Je,Le+Ce,Je+ve,Re,at,Re+Ce,at+ve,q.COLOR_BUFFER_BIT,q.NEAREST):Us?q.copyTexSubImage3D(Ie,_e,Re,at,Ot+di,Le,Je,Ce,ve):q.copyTexSubImage2D(Ie,_e,Re,at,Le,Je,Ce,ve);Me.bindFramebuffer(q.READ_FRAMEBUFFER,null),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Us?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Ie,_e,Re,at,Ot,Ce,ve,Ae,bt,pn,Tt.data):G.isCompressedArrayTexture?q.compressedTexSubImage3D(Ie,_e,Re,at,Ot,Ce,ve,Ae,bt,Tt.data):q.texSubImage3D(Ie,_e,Re,at,Ot,Ce,ve,Ae,bt,pn,Tt):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,_e,Re,at,Ce,ve,bt,pn,Tt.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,_e,Re,at,Tt.width,Tt.height,bt,Tt.data):q.texSubImage2D(q.TEXTURE_2D,_e,Re,at,Ce,ve,bt,pn,Tt);Me.pixelStorei(q.UNPACK_ROW_LENGTH,wn),Me.pixelStorei(q.UNPACK_IMAGE_HEIGHT,gt),Me.pixelStorei(q.UNPACK_SKIP_PIXELS,Fs),Me.pixelStorei(q.UNPACK_SKIP_ROWS,mn),Me.pixelStorei(q.UNPACK_SKIP_IMAGES,sa),_e===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&q.generateMipmap(Ie),Me.unbindTexture()},this.initRenderTarget=function(L){ke.get(L).__webglFramebuffer===void 0&&Ze.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ze.setTextureCube(L,0):L.isData3DTexture?Ze.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ze.setTexture2DArray(L,0):Ze.setTexture2D(L,0),Me.unbindTexture()},this.resetState=function(){F=0,z=0,B=null,Me.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function ct(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,i|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Wv(i=1024){let e=new Uint8Array(i*i),t=ct(929225),n=(o,a,h)=>{let c=(o+i)%i+(a+i)%i*i;e[c]=Math.min(255,e[c]+h)};function s(o,a,h,c,u,f){let l=Math.ceil(1.5*h),d=Math.cos(f),p=Math.sin(f),y=h>2.9;for(let m=-l;m<=l;m++)for(let x=-l;x<=l;x++){let v=o+x-Math.floor(o),w=a+m-Math.floor(a),_=(v*d+w*p)/h,S=(v*p-w*d)/(u*h),M=_*_+S*S;if(M>1.64)continue;let g=Math.exp(-2.14*M);y&&(g=.37*g+.446*Math.exp(-18*(M-.62)**2)),n(Math.floor(o)-x,Math.floor(a)-m,g*c)}}for(let o=0;o<16500;o++){let a=t()*i,h=t()*i,c=t()**6;s(a,h,.68+2.02*c,38+t()**3*187,.61+.39*t(),6.283*t())}for(let o=0;o<653;o++){let a=t()*i,h=t()*i,c=1.83+6.1*t()**3;s(a,h,c,43+92*t(),.71+.29*t(),6.283*t());for(let u=0;u<6;u++)s(a+(t()-.5)*c*5,h+(t()-.5)*c*5,1.07,51+t()*111,.781,1)}let r=new Rt(e,i,i,fn);return r.generateMipmaps=!0,r.minFilter=zt,r.magFilter=it,r.wrapS=r.wrapT=Ut,r.needsUpdate=!0,r}var _d=`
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
`,Md=`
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
`;function bd(){return{solarDisc:{value:new $e},warmth:{value:0},lensDepth:{value:null},cloudMask:{value:null},lensTexture:{value:Wv()}}}var zr=new k;function Sd(i,e,t,n,s){let r=i.solarDisc.value,o=e.sunward.value;zr.copy(o).transformDirection(t.matrixWorldInverse);let a=Math.max(0,Math.min(1,(o.y+.012)/.069));if(r.set(.5,.5,0,0),i.lensDepth.value=n,i.cloudMask.value=s,zr.z>=-.05||a<=0)return;let h=-.5*t.projectionMatrix.elements[5]/zr.z,c=zr.x*h/t.aspect,u=zr.y*h,f=1-Zn.smoothstep(Math.max(Math.abs(c),Math.abs(u)),.38,.519),l=Zn.smoothstep(-zr.z,.68,.969);i.warmth.value=e.climate.value.z,r.set(c+.5,u+.5,a*f*l,(.014+.005*e.climate.value.z)*h)}var Xv=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,qv=`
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
}`;function wd(i,e){let t=1,n=0;for(;i>0;i=Math.floor(i/e))t/=e,n+=t*(i%e);return n}function Td(i){let e=new je,t=new je,n=new je,s=new k,r=new k,o=new vn,a=new k,h=new k,c=Array.from({length:2},()=>new yt(1,1,{...i,depthBuffer:!1})),u=Object.fromEntries(Object.entries({currentImage:null,previousImage:null,sceneDepth:null,reprojection:new je,subject:new je,cameraRange:new ze,focus:new $e,enable:0,moving:0,boost:0}).map(([x,v])=>[x,{value:v}])),f=new Ve(new Mt(2,2),new He({vertexShader:Xv,fragmentShader:qv,uniforms:u,depthTest:!1,depthWrite:!1}));f.frustumCulled=!1;let l=0,d=-1,p=0;function y(x,v,w){let _=l%12+1,S=x.projectionMatrix,M=v.height<930?1.86:1.59;S.elements[8]=(wd(_,2)-.5)*M/v.width,S.elements[9]=(wd(_,3)-.5)*M/v.height,x.projectionMatrixInverse.copy(S).invert(),w.jitter?.(l)}function m(x,v,w,_,S,M){let g=c[l&1],b=c[1-(l&1)],A=b.width!==w.width||b.height!==w.height;g.setSize(w.width,w.height);let T=v.position,E=o.angleTo(v.quaternion),I=r.distanceTo(T);e.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),u.enable.value=+(l>0&&!A&&Math.abs(d-_)<.124&&Math.abs(p-v.fov)<5&&I<22&&E<.27),u.moving.value=Math.min(1,I*3.3+E*86);let R=v.matrixWorld,C=v.projectionMatrixInverse;u.reprojection.value.copy(t).multiply(R).multiply(C),h.subVectors(s,S),n.makeTranslation(h),u.subject.value.copy(t).multiply(n).multiply(R).multiply(C),u.currentImage.value=w.texture,u.previousImage.value=b.texture,u.sceneDepth.value=w.depthTexture,u.cameraRange.value.set(v.near,v.far),u.boost.value=M,a.copy(S),a.y+=1,a.applyMatrix4(v.matrixWorldInverse);let D=-a.z;return a.applyMatrix4(v.projectionMatrix),u.focus.value.set(a.x*.5+.5,a.y*.5+.5,D,D>.1?1.05*v.projectionMatrix.elements[5]/D:0),x.setRenderTarget(g),x.render(f,v),r.copy(T),o.copy(v.quaternion),p=v.fov,d=_,t.copy(e),s.copy(S),l++,v.updateProjectionMatrix(),g}return{begin:y,filter:m}}var Yv="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Zv=`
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
}`,$v=`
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
}`,Ad=`
${Md}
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
 c*=1.047-z*.58;
 c=mix(vec3(dot(c,vec3(.23,.64,.13))),c,1.06);
 c=clamp(c,0.,16.);
 vec3 highlights=max(c-.74,vec3(0.));
 c=min(c,vec3(.74))+.26*(1.-exp(-highlights/.26));
 c=pow(c,vec3(1.071,1.066,1.043));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(noise(gl_FragCoord.xy)-.5)/492.;
}`;function Ed(i){let e=new Jl({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new Cr,n=new Cr,s=new cn(56,1,.12,24e3);t.fog=new po(11589358,46e-5);let r=new Ro(16773075,2.4);r.position.set(-.52,.63,-.52);let o=new Eo(16775666,10070698,2);t.add(o,r);let a={type:e.extensions.has("EXT_color_buffer_float")?Rn:yn},h=Td(a),c=new yt(2,2,{...a,depthTexture:new hn(2,2)}),u=new yt(2,2,{...a,depthBuffer:!1}),f=new yt(1,1,{...a,depthBuffer:!1}),[l,d,p,y]=Array.from({length:4},()=>new yt(2,2,{...a,depthBuffer:!1})),m=Object.fromEntries(Object.entries({original:c.texture,inputTex:null,blurred:d.texture,wide:y.texture,backplate:f.texture,boost:0,pulse:0,at:0,aspect:1,lens:new ze,slip:new k(0,0,1),stepSize:new ze,first:0,focus:new ze,delta:new ze}).map(([R,C])=>[R,{value:C}]));Object.assign(m,bd());let x=new Mt(2,2),v=R=>{let C=new Ve(x,new He({uniforms:m,vertexShader:R===Ad?_d:Yv,fragmentShader:R,depthTest:!1,depthWrite:!1}));return C.frustumCulled=!1,C},w=v(Zv),_=v($v),S=v(Ad),M=1;function g(R){M=R;let C=innerWidth/innerHeight,D=Math.min(Math.max(innerWidth*innerHeight<55e4?1.14:.8,devicePixelRatio*[.82,1.21,1.5][R]),Math.sqrt([144e4,8294400,10485760][R]/(innerWidth*innerHeight))),F=Math.round(innerWidth*D),z=Math.round(innerHeight*D);e.setSize(F,z,!1),c.setSize(F,z);for(let B of[l,d,p,y])B.setSize(Math.ceil(F/(B===l||B===d?3:9)),Math.ceil(z/(B===l||B===d?3:9)));m.aspect.value=C,m.delta.value.set(1/F,1/z),s.aspect=C,s.updateProjectionMatrix()}function b(R,C,D,F,z=0){m.inputTex.value=R.texture,m.stepSize.value.set(D/C.width,F/C.height),m.first.value=z,e.setRenderTarget(C),e.render(w,s)}let A=new k,T=new Ne;function E(R,C,D,F,z,B){R.setHour(B?.hour,c.height);let N=R.light.uniforms;r.position.copy(N.uSun.value),r.color.set(16773075).multiply(T.setFromVector3(N.keyLight.value)),o.color.set(16775666).multiply(T.setFromVector3(N.skyFill.value)),o.groundColor.set(10070698).multiply(T.setFromVector3(N.skyFill.value)),F*=(B?.impact??1)*(.197+.803*(1-Zn.smoothstep(B?.burst??5,.137,.52))),z*=B?.impact??1;for(let te of t.children)te.userData.prepareShadow?.(e,s,M,C,N);t.userData.clipmap?.(s,M),t.userData.cloudShadows?.(e,s,M,C),t.userData.strata?.(s,M),t.userData.sunDepth?.draw(e,s,M,C),t.userData.grassShadow?.(e,s,M,C),t.userData.lake?.(e,s,c,R,M),h.begin(s,c,R),e.autoClear=!0,e.setRenderTarget(c),e.render(t,s),R.composite(e,s,c);let O=n.userData.condensation;O?.group.visible&&(u.setSize(c.width,c.height),e.initRenderTarget(u),e.copyTextureToTexture(c.texture,u.texture),O.texture.value=u.texture),e.autoClear=!1,e.setRenderTarget(c),e.render(n,s);let W=h.filter(e,s,c,C,D,F);m.original.value=W.texture,Sd(m,N,s,c.depthTexture,R.coverage),b(W,l,1,0,1),b(l,d,0,1),b(d,p,1.7,0),b(p,y,0,1.7),A.copy(D),A.y+=.87,A.project(s),(!Number.isFinite(A.x)||Math.abs(A.x)+Math.abs(A.y)>1.3)&&A.set(0,0,0),m.focus.value.set(.5+A.x*.5,.5+A.y*.5),m.lens.value.set(B?.focusDistance||1,B?.aperture||0),m.lens.value.y>0&&(f.setSize(Math.ceil(c.width/4),Math.ceil(c.height/4)),e.setRenderTarget(f),e.render(_,s));let j=m.slip.value.set(0,0,1);B?.speed>6&&F>.04&&(j.copy(B.v).transformDirection(s.matrixWorldInverse),j.z=-j.z),m.at.value=C,m.boost.value=F,m.pulse.value=z,e.setRenderTarget(null),e.render(S,s)}async function I(){let R=e.getRenderTarget(),C;try{e.setRenderTarget(c),C=Promise.all([e.compileAsync(t,s),e.compileAsync(n,s)]),u.setSize(c.width,c.height),e.initRenderTarget(u)}finally{e.setRenderTarget(R)}await C;let D=[];function F(z){z.visible||(D.push(z),z.visible=!0)}try{e.setRenderTarget(c),n.traverse(F),n.userData.condensation.texture.value=u.texture,e.render(n,s);for(let z of t.userData.wind.effects)F(z),e.render(z,s)}finally{for(let z of D)z.visible=!1;e.setRenderTarget(R)}}return{scene:t,fx:n,camera:s,resize:g,render:E,renderer:e,prepare:I}}var We=(i,e=0,t=1)=>i<e?e:i>t?t:i;function oe(i,e,t){return t=We((t-i)/(e-i)),t*t*(3-2*t)}function Cd(i){let e=document.createElement("canvas");e.width=e.height=2304;let t=e.getContext("2d");return t.drawImage(i,0,0),t.getImageData(0,0,2304,2304).data}function Jv(i){let e=new Float32Array(5308416);for(let t=0;t<e.length;){let n=0;for(let s=0;s<2304;s++,t++){let r=i[t]+256*i[t+e.length];n=n+(r>>1^-(r&1))&65535,e[t]=n*.05-80}}return e}function Rd(i){let e=Jv(i["relief.bin"]),t=Cd(i["biomes.webp"]),n=Cd(i["sun.webp"]),s=h=>2304-Math.abs(Math.abs(h*.25+2304/2)%(2304*2)-2304);function r(h,c){let u=s(h),f=s(c),l=Math.min(u|0,2302),d=Math.min(f|0,2302),p=u-l,y=f-d,m=l+d*2304;return(e[m]*(1-p)+e[m+1]*p)*(1-y)+(e[m+2304]*(1-p)+e[m+2304+1]*p)*y}let o=(h,c)=>4*(Math.min(2303,Math.round(s(h)))+2304*Math.min(2303,Math.round(s(c))));function a(h,c){let u=r(h-3,c)-r(h+3,c),f=r(h,c-3)-r(h,c+3);return Math.sqrt(u*u+f*f)/6}return{assets:i,heights:e,height:r,slope:a,forest:(h,c)=>t[o(h,c)]/255,flower:(h,c)=>t[o(h,c)+1]/255,flowerHue:(h,c)=>t[o(h,c)+2]/255,shade:(h,c)=>{let u=o(h,c);return n[u]*(.43+.57*n[u+1]/255)/255},ground:(h,c)=>Math.max(0,r(h,c))}}async function Id(i){let e=window.JIANYOU.assets,t={},n=Object.keys(e).filter(r=>/\.(webp|bin|avif|png)$/.test(r)),s=0;return await Promise.all(n.map(async r=>{let o=e[r];if(r.endsWith(".bin")){let a=await fetch(o);t[r]=new Uint8Array(await new Response(a.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}else{let a=new Image;a.src=o,await a.decode(),t[r]=a}i(++s/n.length)})),Rd(t)}var kr=14+10/60,Pd=1/75,Or=[[5.57,"\u7834\u6653"],[6.42,"\u671D\u971E"],[7.45,"\u6E05\u6668"],[12,"\u6B63\u5348"],[kr,"\u6674\u663C"],[17.63,"\u843D\u65E5"],[18.37,"\u66AE\u8272"],[22.5,"\u661F\u591C"]],Li=i=>(i%24+24)%24;function Wo(i){let e=Math.round(Li(i)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}var Ql=i=>["\u5B50","\u4E11","\u5BC5","\u536F","\u8FB0","\u5DF3","\u5348","\u672A","\u7533","\u9149","\u620C","\u4EA5"][Math.floor(Li(i+1)/2)]+"\u65F6";function Ld(i){return(Or.find(([e])=>e>Li(i)+.049)||Or[0])[0]}function Ys(i,e=new k){let t=(Li(i)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Dd(){let i=new k,e=new k,t=new k,n=new k,s=new k,r=new k,o=new $e,a=new k,h=Object.fromEntries(Object.entries({sunward:i,moonward:e,keyLight:n,skyFill:s,surfaceLight:r,uSun:t,climate:o,meridian:a}).map(([d,p])=>[d,{value:p}])),c=new k,u=new k,f=NaN;function l(d){if(d===f)return;f=d,Ys(d,i);let p=i.y;e.copy(i).negate();let y=1-oe(-.129,-.053,p),m=y*Math.PI,x=i.x,v=i.z,w=Math.cos(m),_=Math.sin(m);t.set(w*x-_*v,0,_*x+w*v),t.y=Math.sqrt(p*p+.0159),t.normalize();let S=oe(-.23,.346,p),M=oe(.021,.457,p),g=oe(-.267,-.012,p)*(1-oe(.001,.39,p)),b=1-oe(-.31,-.054,p);o.set(p,S,g,b);let A=d*Math.PI/12;a.set(Math.sin(A),Math.cos(A),oe(-.044,.003,p));let T=oe(-.54,.54,-i.x);n.set(1.18,.473,.235).lerp(c.set(1.077,.833,.581),oe(-.043,.177,p)).lerp(u.set(1,1,1),M),n.addScaledVector(c.set(.159,.043,-.037),g*T),n.multiplyScalar(oe(-.109,.097,p)*(.91+.09*M)),n.addScaledVector(c.set(.095,.186,.341),b),n.multiplyScalar(.062+.938*Math.abs(2*y-1)),s.set(.095,.158,.282).lerp(c.set(.415,.41,.527),oe(-.255,-.045,p)),s.lerp(u.set(.863,.744,.736),oe(-.091,.13,p)).lerp(c.set(1,1,1),M),s.addScaledVector(c.set(.058,.033,-.023),g*T),s.addScaledVector(c.set(-.036,.032,.079),g*(1-T)),r.copy(s).multiplyScalar(.57).addScaledVector(n,.43)}return l(kr),{uniforms:h,update:l,get hour(){return f}}}var yi=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate;
#endif
`;var Nd=`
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
    vec3 p=cameraPosition+rd*((5870.-cameraPosition.y)/sqrt(.018+h*h));
    vec2 st=(p.xz+uTime*vec2(-4.6,1.8))*.000027;
    st=mat2(.938,.346,-.346,.938)*st;
    float n=textureLod(uNoise,vec3(st,.45),0.).r;
    st.y=st.y*2.79+n*.154;
    vec4 f=textureLod(uNoise,vec3(st*1.61,.132),0.);
    vec4 g=textureLod(uNoise,vec3(st*vec2(3.91,7.24)+.133*f.r,.824),0.);
    float veil=smoothstep(.405,.762,n*.421+f.r*.349+.18*g.r+.052*g.a)*smoothstep(.0,.16,h);
    vec3 edge=mix(vec3(.93,.972,1.002),vec3(1.44,.646,.389),sunset);
    edge=mix(edge,vec3(.053,.101,.185),dark);
    float fibres=smoothstep(.42,.83,g.a);
    sky=mix(sky,edge,veil*(.187+.147*fibres)*(.87+.32*height)*(1.-.65*dark));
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
`;var Fd=`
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
  if(span.y<=span.x)return vec4(0.);
  float mu=cloudAngle(rd);
  float t=span.x,quality=uQuality<.5?2.17:uQuality<1.5?1.21:.854;
  vec4 sum=vec4(0.);
  // A distance-only step used to skip entire billows near the horizon.
  // Limit it to the scale of the smaller folds, with enough steps to
  // traverse the complete 17.5 km slab even in the highest quality mode.
  for(int i=0;i<344;i++){
    if(t>=span.y||sum.a>.99)break;
    float stepSize=min(span.y-t,min(66.,25.+t*.013)*quality);
    float d=t+stepSize*xi;
    vec3 p=ro+rd*d;
    float den=towerField(p,true);
    if(den>.001){
      float s=.35*den+.84*towerField(p+uSun*127.,false)+1.28*towerField(p+uSun*336.,false);
      vec3 lit=cloudColour(clamp((p.y-1540.)/1390.,.0,1.),mu,s,1.-exp(-d*.000077));
      float amount=(1.-exp(-den*stepSize*.0186))*smoothstep(.0,99.,d)*(1.-smoothstep(10300.,17500.,d));
      sum+=vec4(lit,1.)*amount*(1.-sum.a);
    }
    t+=stepSize;
  }
  return sum;
}
`;function Kv(){let t=231,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=new Uint8Array(884736*4);function r(l){let d=new Float32Array(884736),p=Float32Array.from({length:l*l*l},n),y=new Int32Array(96),m=new Int32Array(96),x=new Float32Array(96);for(let w=0;w<96;w++){let _=w*l/96;y[w]=Math.floor(_),m[w]=(y[w]+1)%l;let S=_-y[w];x[w]=S*S*(3-2*S)}let v=0;for(let w=0;w<96;w++)for(let _=0;_<96;_++){let S=(y[w]*l+y[_])*l,M=(y[w]*l+m[_])*l,g=(m[w]*l+y[_])*l,b=(m[w]*l+m[_])*l,A=x[w],T=x[_];for(let E=0;E<96;E++){let I=y[E],R=m[E],C=x[E];d[v++]=((p[S+I]*(1-C)+p[S+R]*C)*(1-T)+(p[M+I]*(1-C)+p[M+R]*C)*T)*(1-A)+((p[g+I]*(1-C)+p[g+R]*C)*(1-T)+(p[b+I]*(1-C)+p[b+R]*C)*T)*A}}return d}let o=r(6),a=r(12),h=r(24),c=r(48),u=new Float32Array(884736);for(let l=0;l<950;l++){let d=n()*96,p=n()*96,y=n()*96,m=6+n()*6,x=1/(m*m);for(let v=Math.ceil(y-m);v<=y+m;v++){let w=(v-y)**2;for(let _=Math.ceil(p-m);_<=p+m;_++){let S=w+(_-p)**2;if(S>m*m)continue;let M=((v+96)%96*96+(_+96)%96)*96;for(let g=Math.ceil(d-m);g<=d+m;g++){let b=1-(S+(g-d)**2)*x,A=M+(g+96)%96;b>u[A]&&(u[A]=b)}}}}for(let l=0;l<884736;l++)s[l*4]=255*(.58*o[l]+.25*a[l]+.12*h[l]+.05*c[l]),s[l*4+1]=255*(.64*u[l]+.22*h[l]+.14*c[l]),s[l*4+2]=255*o[l],s[l*4+3]=255*(.55*a[l]+.3*h[l]+.15*c[l]);let f=new Ar(s,96,96,96);return f.minFilter=f.magFilter=it,f.wrapS=f.wrapT=f.wrapR=Ut,f.needsUpdate=!0,f}function jv(i){let t=new Float32Array(589824),n=new Uint8Array(768*768);if(i?.heights)for(let r=0;r<768;r++)for(let o=0;o<768;o++){let a=r*768+o,h=i.heights[r*3*(768*3)+o*3],c=o&&r?t[a-768-1]-12*.63/.52:0;t[a]=Math.max(h,c),n[a]=Math.max(0,Math.min(255,Math.round(t[a]/8)))}let s=new Rt(n,768,768,fn);return s.minFilter=s.magFilter=it,s.needsUpdate=!0,s}function Qv(){let t=new Uint8Array(1024),n=new Float32Array(1024),s=[];for(let a=-5;a<=5;a++)for(let h=-5;h<=5;h++)s.push([a,h,Math.exp(-(a*a+h*h)/3.5)]);let r=427;for(let a=0;a<1024;a++)n[a]=.007*((r=Math.imul(196314165,r)+907633515>>>0)/4294967296);for(let a=0;a<1024;a++){let h=0;for(let f=1;f<1024;f++)n[f]<n[h]&&(h=f);let c=h%32,u=h>>5;t[h]=a>>2,n[h]=1e3;for(let[f,l,d]of s)n[(u+l&31)*32+(c+f&31)]+=d}let o=new Rt(t,32,32,fn);return o.wrapS=o.wrapT=Ut,o.needsUpdate=!0,o}var Ud=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${yi}
uniform float uHeight;
varying vec2 vUv;
varying vec3 vRay;
`,ey=`
${Ud}
${Nd}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,zd=`
${Ud}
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
`,ty=`
${zd}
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
`,ny=`
${zd}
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
${Fd}
vec4 cumulus(vec3 ro,vec3 rd, float farPoint,float xi) {
  vec2 span=slab(ro.y,rd.y,578.,1563.,min(13800.,farPoint));
  if(span.y<=span.x) return vec4(0.);
  vec4 sum=vec4(0.);
  float mu=cloudAngle(rd);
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
      float coverage=1.-exp(-den*stepSize*.042);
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
`,iy=`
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
`;function ec(i,e,t=1,n=!1){let s=new ht;s.setAttribute("position",new qe([-1,-1,0,3,-1,0,-1,3,0],3));let r=new He({uniforms:i,depthWrite:!1,depthTest:!0,transparent:n,premultipliedAlpha:n,vertexShader:`
      varying vec2 vUv;
      varying vec3 vRay;
      void main(){
        vUv=position.xy*.5+.5;
        vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],(position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.) *mat3(viewMatrix);
        gl_Position=vec4(position.xy,${t===1?"1.":"-projectionMatrix[2][2]+projectionMatrix[3][2]/15."},1.);
      }
    `,fragmentShader:e}),o=new Ve(s,r);return o.frustumCulled=!1,o.renderOrder=9998,o}function Od(i,e){let t=Array.from({length:2},()=>new yt(2,2,{depthBuffer:!1,type:Rn}));for(let y of t)y.texture.name="Cloud radiance and coverage";let n=Dd(),s={...n.uniforms,uHeight:{value:1080},uJitter:{value:Qv()},uShift:{value:0},uCeiling:{value:jv(e)},uNoise:{value:Kv()},uTime:{value:0},uQuality:{value:1},uClip:{value:new ze},uDepth:{value:null},uTexel:{value:new ze},uLayer:{value:t[0].texture}},r=new yt(512,512,{depthBuffer:!1}),o=new k,a=i.userData.weather={...n.uniforms,billows:s.uNoise,cloudShade:{value:r.texture},cloudOrigin:{value:o}},h=ec({...s,...a,groundHeight:{value:null}},ty);h.material.depthTest=!1;let c=new k(1e6,1e6,0),u=new k,f=-1e6;i.userData.cloudShadows=(y,m,x,v)=>{if(!x){o.z=0,f=-1e6;return}let{x:w,z:_}=m.position;(Math.hypot(w-c.x,_-c.y)>1760||Math.abs(v-f)>4.6||u.distanceToSquared(s.uSun.value)>72e-6)&&(u.copy(s.uSun.value),h.material.uniforms.groundHeight.value=i.userData.relief,c.set(24*Math.round(w/24),24*Math.round(_/24),1/12288),o.copy(c),y.autoClear=!0,y.setRenderTarget(r),y.render(h,m),f=v),o.set(c.x+1.65*(v-f),c.y-.482*(v-f),c.z)};let l=ec(s,ey);i.add(l);let d=ec(s,ny),p=ec(s,iy,15,!0);return d.material.depthTest=!1,{light:n,coverage:t[0].texture,setHour(y=kr,m=1080){n.update(y),s.uHeight.value=m},jitter(y){s.uShift.value=y*.61803398875%1},update(y,m,x,v=1){s.uTime.value=y,s.uQuality.value=v},composite(y,m,x,v=!1){let w=t[+v];if(s.uLayer.value=w.texture,!x.depthTexture)return;let _=Math.min(2,Math.max(0,Math.round(s.uQuality.value))),S=Math.min([.39,.652,.793][_],Math.sqrt([218e3,107e4,189e4][_]/(x.width*x.height))),M=Math.max(1,Math.ceil(x.width*S)),g=Math.max(1,Math.ceil(x.height*S));w.texture.type!==x.texture.type&&(w.dispose(),w.texture.type=x.texture.type),w.setSize(M,g),s.uDepth.value=x.depthTexture,s.uClip.value.set(m.near,m.far),s.uTexel.value.set(1/M,1/g);let b=y.getRenderTarget(),A=y.autoClear;y.autoClear=!1,y.setRenderTarget(w),y.render(d,m),y.setRenderTarget(x),y.render(p,m),y.setRenderTarget(b),y.autoClear=A}}}var Mn=`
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
`,Ts=i=>(i.layers.enable(3),i);function Br(i){if(i.userData.sunDepth)return i.userData.sunDepth;let e=new k(-.52,.66,-.52).normalize(),t=new Qi(-1,1,1,-1,.1,1200);t.position.copy(e).multiplyScalar(520),t.lookAt(0,0,0),t.layers.set(3);let n=new hn(2,2,Cn);n.compareFunction=Xs,n.minFilter=n.magFilter=it;let s=new yt(2,2,{depthTexture:n,depthBuffer:!0}),r=new k,o=new je,a=new $e(0,0,0,0),h={uSolar:{value:o},uShadowRegion:{value:a},uShade:{value:null},uCaster:{value:0}},c=-9;function u(f,l,d,p){if(d===0){a.w=0,c=-9;return}let y=d===1?148:224,m=d===1?2560:3584,x=2*y/m,v=l.position,w=i.userData.weather.uSun.value,_=w.distanceToSquared(e)>3e-6;e.copy(w),!(!_&&p-c<1/40&&p>=c&&r.distanceToSquared(v)<.54&&s.width===m)&&(c=p,s.setSize(m,m),r.copy(v).divideScalar(x).round().multiplyScalar(x),t.position.copy(r).addScaledVector(e,520),t.lookAt(r),t.left=t.bottom=-y,t.top=t.right=y,t.updateProjectionMatrix(),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.set(r.x,r.y,r.z,1/y),h.uCaster.value=1,h.uShade.value=null,f.autoClear=!0,f.setRenderTarget(s),f.render(i,t),h.uCaster.value=0,h.uShade.value=n)}return i.userData.sunDepth={uniforms:h,draw:u}}function kd(i){let e=new k(-.52,.63,-.52).normalize(),t=new Qi(-1.42,1.42,1.42,-1.42,.1,6.1),n=new hn(2,2,Cn);n.compareFunction=Xs,n.minFilter=n.magFilter=it;let s=new yt(2,2,{depthTexture:n,depthBuffer:!0}),r=new k,o=new je,a={figLight:{value:e},figNight:{value:0},figMap:{value:null},figVP:{value:o},figShadow:{value:0}},h=-10,c=0;return i.userData.prepareShadow=(u,f,l,d,p)=>{let y=e.distanceToSquared(p.uSun.value)>1e-6;e.copy(p.uSun.value),a.figNight.value=1-p.climate.value.y;let m=f.position.distanceTo(i.position);if(a.figShadow.value=l&&i.visible?1-Zn.smoothstep(m,6.3,13):0,!a.figShadow.value)return;let x=m<3.9&&l>0?1536:l===2?1024:640;if(!y&&d===h&&c===x&&r.distanceToSquared(i.position)<1e-5)return;s.setSize(x,x),c=x,h=d,r.copy(i.position),t.position.copy(r).addScaledVector(e,3.1),t.position.y+=1,t.lookAt(r.x,r.y+1,r.z),t.updateMatrixWorld(),o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let v=a.figShadow.value;a.figMap.value=null,a.figShadow.value=0,u.autoClear=!0,u.setRenderTarget(s),u.render(i,t),a.figMap.value=n,a.figShadow.value=v},a}function Bd(i){let e=new Qi(-1,1,1,-1,.1,95),t=new k(-.52,.66,-.52).normalize(),n=new k;e.position.copy(t),e.lookAt(0,0,0),e.layers.set(5);let s=new hn(2,2,Cn);s.compareFunction=Xs,s.minFilter=s.magFilter=it;let r=new yt(2,2,{depthTexture:s}),o=new je,a=new $e,h={herbMap:{value:null},herbVP:{value:o},herbArea:{value:a}},c=-10;return i.userData.grassShadow=(u,f,l,d)=>{if(!l||!i.userData.inGrass){a.w=0,c=-10;return}let p=l===1?12:16,y=l===1?1280:2048,m=i.userData.weather.uSun.value,x=m.distanceToSquared(t)>3e-6;if(t.copy(m),!x&&d>=c&&d-c<1/48&&r.width===y&&n.distanceToSquared(f.position)<.13)return;c=d;let v=2*p/y;r.setSize(y,y),n.copy(f.position).divideScalar(v).round().multiplyScalar(v),a.set(n.x,n.y,n.z,1/p),e.position.copy(n).addScaledVector(t,48),e.lookAt(n),e.left=e.bottom=-p,e.right=e.top=p,e.updateProjectionMatrix(),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u.autoClear=!0,u.setRenderTarget(r),u.render(i,e),h.herbMap.value=s},h}var Vd=`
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
`;var{sin:Ke,cos:ri,pow:Di,PI:Lt,abs:Zs,max:Ni,min:ic,sqrt:sy,exp:Hh}=Math,nc=Lt*2,$n=(i,e,t)=>i+t*(e-i),sc=i=>Ni(0,ic(i,1)),Kt=(i,e,t)=>{let n=sc((t-i)/(e-i));return n*n*(3-2*n)},Vr=i=>Hh(-i*i),pt=(i,e)=>Hh(-i*i-e*e),tc=(...i)=>new k(...i),oi=i=>new Ne(i),qo=(i,e,t)=>[i*.001,e*.001,t*.001],Xo=[-1,1],Gd=[[-1,.12,-69,-68.9,0],[0,7,-75,-58,0],[4,18.3,-82,-42,0],[9,26.5,-86.1,-29,1],[17,34.3,-88.1,-16,3],[24,40.3,-86.2,2,5],[34,47.3,-87.24,21,9],[45,53.4,-89.6,45,12],[55,58.5,-88.3,63,13],[69,63.6,-87,80,9],[80,68,-87.6,94,5],[92,71.6,-87.5,102,2],[105,72,-87.3,106,0],[117,71.1,-88.8,108,0],[130,71.5,-89,108,0],[151,72.2,-86.7,104,0],[170,69,-82.5,97,0],[190,60,-70,85,0],[205,51,-56,66,0],[219,32,-32,43,0],[226,.12,8.9,9,0]];function Hd(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=i[Ni(0,t-2)],o=i[ic(i.length-1,t+1)],a=s[0]-n[0],h=sc((e-n[0])/a),c=1-h,u=[];for(let f=1;f<n.length;f++)u.push(c*c*h*a*(s[f]-r[f])/(s[0]-r[0])+h*h*c*a*(n[f]-o[f])/(o[0]-n[0])+c*c*(1+2*h)*n[f]+h*h*(1+2*c)*s[f]);return u}function Wd(i,e,t,n,s){let r=(s-n)*.5,o=Zs(i),a=ic(.9999999,o/t),h=1-sy(1-a*a),c=.38*Kt(10,39,e)*(1-.41*Kt(113,178,e)),u=n+r*h*(1-c*(1-h)),f=(o-31)/20,l=e-105-.14*(o-31);u+=5.88*pt(f,l/12.18)+1.41*pt((o-19)/7.7,(e-111)/12),u-=3.34*pt((o-29)/24,(e-122-.155*(o-24))/8.96),u-=4.36*pt((o-40)/24,(e-86-.143*(o-41))/16.1),u+=1.76*pt((o-43)/12,(e-57)/15),u-=1.29*pt((o-29)/14,(e-95-.11*(o-32))/4.7);let d=Kt(59,73.84,e)*(1-Kt(91,139,e)),p=15.6-7.16*Kt(67,109,e);return u-=p*d*Vr(i/(10.65+2.82*Kt(79,116,e))),u-=5.38*pt(i/8.48,(e-71.8)/6.32)+2.89*pt(i/12.8,(e-78)/17),u-=5.37*pt(i/4.86,(e-65.2)/4.95),u-=7.27*pt((o-11.33)/5.08,(e-68.9)/5.69),u+=2.8*pt((o-8.67)/3.97,(e-65.1-.29*(o-9))/1.94),u+=1.76*pt((o-16.7)/2.47,(e-69)/5.3),u+=.97*pt((o-11.64+.67*(e-72))/2.41,(e-73)/4.65),u+=1.35*pt(i/3.19,(e-56.8)/6.92),u-=3.49*pt(i/20,(e-48.7)/11.8),u+=1.5*pt((o-23.2)/4.14,(e-42.7)/4.11)+1.16*pt(i/14,(e-31)/3.95),u-=1.49*pt(i/18,(e-18)/9.8),u}function Gr(i,e,t=0){return qo(i,e,Wd(i,e,...Hd(Gd,e))-t)}var ry=oi(16044477),oy=oi(15046547),ay=oi(7875886),Gh=oi(12353646);function Xd(i,e){let t=Zs(i),n=e-105-.135*(t-31),s=pt((t-31)/20.4,n/11.9),r=pt((t-16)/10,(e-110)/14),o=pt((t-10)/4.7,(e-86)/17),a=1-Kt(0,32,e),h=ry.clone();h.lerp(Gh,.31*Kt(39,76,t)+.16*pt((t-45)/12,(e-55)/13)+.09*a),h.lerp(oy,.214*pt((t-40)/23,(e-83)/15)+.43*pt(i/18,(e-70)/9)+.29*pt(i/20,(e-43)/10)),h.lerp(ay,sc(.31*r+.25*o+.72*s+.29*pt((t-32)/19,(n-7.5)/6.2)+.37*pt((t-22)/4.2,(e-44)/3.7)+.284*pt(i/16,(e-63.3)/3.55)+.32*pt(i/13,(e-33)/4.3)+.125*pt((t-16.67+.13*(e-69))/2.4,(e-69)/6.9)+.133*pt(i/4.13,(e-57)/6.6))),h.lerp(oi(5516075),.65*pt((t-8.4)/4.1,(e-64.74-.26*(t-9))/1.64));let c=119+43*Kt(3,27,-i)-.105*Ni(0,i-29)-.22*Ni(0,-i-31)+4*Ke(i*.14);return h.multiplyScalar(1-.507*Kt(c-21,c+22,e)-.25*Kt(41,74,t)-.17*a),h}function ly({surface:i}){i(204,159,(e,t)=>{let n=nc*e,s=ri(n),r=$n(-1,226,t),[o,a,h,c]=Hd(Gd,r),u=o*Ke(n),f=s>=0?Wd(u,r,o,a,h):$n(a,h,.5-.5*s),l=r+c*(1-s)*.81+3.83*(1-Kt(1,35,r)),d=s>-.1?Xd(u,r).lerp(Gh,1-Kt(-.1,.23,s)):Gh;return[...qo(u,l,f),d,0,u,r]},!0,0,.125,5)}function cy({surface:i,eyelids:e,line:t},n){let s=a=>{let h=sc(a),c=14.8+36.1*a,u=Di(Ni(0,Ke(h*Lt)),.75),f=102.97+4.42*a+.17*Ke(a*Lt),l=f+4.72*u*(1.021-.098*h)+.562*Ke(2*Lt*h),d=f-4.46*u*(.906+.197*h)-.14*Ke(2*Lt*h);return[c,l,d,u]},r=(a,h,c=0,u=0)=>{let[f,l,d,p]=s(a),y=$n(d,l,h)+u;return[...Gr(f*n,y,c+.86+p*(3.53+1.48*Ke(Lt*h)))]};e(!0),i(38,12,(a,h)=>{let c=r(a,h);return[...c,16777215,0,(Zs(c[0])*1e3-31.58)/7.63,(c[1]*1e3-105.32)/7.59]},!1,0,.006,6);for(let a of[0,1])i(40,6,(h,c)=>{let[,u,f,l]=s(h),d=a?1:-1,p=r(h,a,.19,d*(a?-.32:.03)),y=Gr(n*(14.8+36.1*h),(a?u:f)+d*(a?5.3:3.65)*l,.07),m=p.map((v,w)=>$n(v,y[w],c));m[2]-=.00127*l*Ke(c*Lt);let x=a?oi(4134685).lerp(oi(9854289),c):oi(8732224).lerp(oi(15643802),c);return[...m,x]},!1,0,.06,7),i(46,4,(h,c)=>{let u=h*(a?1.068:1),f=Di(Ni(0,Ke(h*Lt)),.54),l=a?$n(-.92,1.46,c):$n(-.58,.13,c);return[...r(u,a,.51,l*f*(.78+.62*h)),a?1313808:4858662]},!1,0,.01,7);e(!1),t(Array.from({length:11},(a,h)=>{let c=5.4+h*.68,u=63.68+.21*h+.16*Ke(h*.57);return Gr(c*n,u,.27)}),a=>61e-5*Ke(a*Lt),7027249,11,5,.01),t(Array.from({length:17},(a,h)=>r(.066+.784*h/16,0,.562,-.31)),a=>245e-6*Di(Ke(a*Lt),.52),15183259,23,5,.81);for(let a=0;a<7;a++){let h=.712+.038*a,c=r(h,1,.637,.27),u=.001+.00135*a/7;t([c,[c[0]+n*.0012,c[1]+58e-5,c[2]-.00167],[c[0]+n*u*1.87,c[1]+.00136+a%3*34e-5,c[2]-.0021]],f=>27e-5*(1-f*f),2758166,5,3,.04)}let o=Array.from({length:18},(a,h)=>{let c=.07+.9*h/17,[u,f,,l]=s(c);return Gr(n*u,f+4.25*l,.54+l*1.55)});t(o,a=>52e-5*Ke(Lt*a),7881784,20,5,.04),i(42,9,(a,h)=>{let c=10.75+49.6*a,u=Ke(Lt*a),f=115.18+11.37*a+1.49*u-2.82*Kt(.695,1,a),l=(3.13+4.66*Di(Ni(1e-5,u),.53))*(1-.58*a)*(1-Kt(.615,1,a)),d=f+(h-.5)*l;return[...Gr(n*c,d,.95+.64*u),2627864,0,a,h]},!1,0,.014,8)}function hy({surface:i,line:e}){let t=(n,s)=>{let r=49.7*(n-.5),o=Zs(r),a=43.24+2.12*Di(o/25.8,2.03)+.37*Vr((o-8.52)/4.69)-.224*Vr(o/3.91)+.31*Vr((r-20)/5),h=Di(Ni(0,Ke(n*Lt)),.86),c=s>0?5.68+1.16*Vr((o-6.4)/3.62):7.52,u=(s>0?.93:1.38)*Ke(Zs(s)*Lt)+1.53*(1-s*s);return Gr(r,a+c*s*h,.23+h*u)};i(58,20,(n,s)=>{let r=2*s-1,o=Zs(r),a=Zs(n-.5),h=oi(r>=0?10377045:13401456);return h.lerp(oi(5905190),.49*Vr(r/.28)+.21*Kt(.24,.5,a)),h.lerp(Xd(a*49.1,42+r*6),.98*Kt(.33,1,o)),[...t(n,r),h,0,n,s]},!1,0,.146,10),e(Array.from({length:25},(n,s)=>t(s/24,0)),n=>55e-5*Di(Ke(Lt*n),.51),4529440,34,6,.03)}function uy({surface:i,oval:e,line:t},n){let s=[[62,108,-8],[72,116,-10],[80,112,-6],[81,99,-5],[77,83,-10],[74,74,-10],[69,72,-11]],r=o=>o.map(([a,h,c])=>qo(a*n,h,c));e(n*.071,.095,-.001,.0108,.0238,.0123,15183759,24,14,.09),e(n*.072,.094,-.011,.0062,.0152,.003,11693145,16,10,.07),t(r(s),o=>.0037*(1-.58*o),15841433,24,9,.1),t(r([[70,104,-14],[75,107,-14],[76,99,-15],[71,93,-14],[70,84,-11]]),o=>.0023*Ke(o*Lt),15642250,18,7,.11),e(n*.069,.078,-.008,.0064,.008,.006,15644060,16,11,.11),n>0&&(t(r([[68,77,-14],[70,71,-16],[71,69,-13],[72,72,-6],[71,77,-5]]),.00134,13737569,17,8,.75),e(.071,.069,-.012,.0021,.0033,.0023,10018018,10,7,.55))}function qd(i,e){ly(i);for(let t of Xo)cy(i,t),uy(i,t);hy(i)}function Yd(i,e){let{surface:t}=i,n=oi(e?1579299:1972253),s=47,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=c=>n.clone().multiplyScalar(c);function a(c,u,f,l,d=1,p=0,y=27){let m=new ji(c.map(b=>tc(...b))),x=u<2.6,v=x?18:y,w=m.getSpacedPoints(v),_=tc(...l).normalize(),S=w.map((b,A)=>{let T=w[ic(v,A+1)].clone().sub(w[Ni(0,A-1)]).normalize(),E=tc().crossVectors(T,_).normalize();return _=tc().crossVectors(E,T).normalize(),[E,_]}),M=r()*23,g=.94+.28*r();t(x?5:12,v,(b,A,T,E)=>{let I=Math.round(v*A),[R,C]=S[I],D=b*nc,F=Ke(D),z=ri(D),N=((.36+.67*Ke(Lt*Di(A,.76))+.16*(1-A))*(1-Di(A,4.87))*Kt(0,.172,A)+.002)*(1+.065*Ke(A*13+M)),O=(.6+.4*Ke(Lt*A))*(1-A*A*A)*Kt(0,.152,A)+.003,W=w[I].clone().addScaledVector(R,F*u*N).addScaledVector(C,z*f*O*(1+.1*ri(F*11+A*6+M))),j=d*g*(.74+.29*Ni(-.79,z))*(.71+.28*Ke(A*Lt));return[...qo(W.x,W.y,W.z),o(j),A,M+F*u*.29,A]},!0,p,.11,9,!1)}t(97,34,(c,u)=>{let f=c*nc,l=ri(f),d=1.826-.612*l-.037*ri(3*f+.3)-.073*Ke(f)**2-.087*Hh(-((6.1*Ke(f)+1.8)**2))+.009*Ke(f*31)+.007*ri(f*13),p=(1-u)*d,y=.91*Ke(27*f+p*4)+.87*Ke(43*f+6*p),m=(82+y)*Ke(f)*Ke(p),x=10-(109+y)*l*Ke(p),v=134+105*ri(p);return[...qo(m,v,x),o(.79+.14*Ke(23*f-3*p)),u,c*148,u]},!0,0,.11,9);for(let c of Xo){for(let u=0;u<11;u++){let f=u/10,l=Ke(f*Lt)*16,d=r(),p=-58+f*82;a([[c*(51-10*f),179-94*f,p-14],[c*(78-17*f),151+17*d-65*f,p+2],[c*(83-14*f),138-35*f+15*d,4+62*f],[c*(66-27*f),148-42*f+14*d,73+28*f],[c*(39-21*f),191-27*f+10*d,109+9*f],[c*12,236,95]],13.1+l*.17,5.73,[c,0,.69-f],.71+.36*d)}for(let u=0;u<8;u++){let f=u/7,l=r(),d=u%3*3.3,p=[[c*13,222-13*f,-57-14*f],[c*(45+f*13),232-23*f,-68-14*f],[c*(74+8*f),205-35*f,-45-10*f],[c*(83+7*f),186-45*f+d,-7+5*f],[c*(73+5*f),182-47*f,45+8*f+d],[c*(47+8*f),193-48*f,93+7*l],[c*(13+6*f),219+l*9,98+11*f]];a(p,12.6-1.74*f,4.4+2*l,[.6*c,.6,-.43],.91+.39*l),e||a(p.map(([y,m,x],v)=>[y+c*4.8,m+6*Ke(1.52*v+f*2.6),x-2]),1.28+1.38*l,1.07+.7*l,[c,.45,-.31],1.2)}for(let u=0;u<5;u++){let f=u/4;a([[c*(22+37*f),97+f*11,34-21*f],[c*(38+26*f),77+24*f,52-14*f],[c*(43+19*f),85+18*f,78-14*f],[c*34,123+4*f,109],[c*19,199,119]],17-5*f,9.6,[c,.3,.68],.7+.15*f)}for(let u=0;u<8;u++){let f=u/7;a([[c*53,204,-61],[c*77,165,-56+24*f],[c*77,136,-42+27*f],[c*73,106,-37+f*21],[c*(65+13*r()),78-22*r(),-32+21*f]],u<3?7.4:1.1,u<3?4.2:.97,[c,.13,-.3],.86)}}let h=e?5:-17;for(let c of Xo){let u=c>0;for(let f=0;f<11;f++){let l=f/10,d=r(),p=f%2,y=u?$n(9,85,l):$n(24,84,l),m=h+c*$n(4,32,l),x=[[h+c*(1+4*d),235+9*d,-19+19*l],[m,248+8*d-13*l,-53+19*l],[$n(m,c*y,.55),217+8*d-20*l,-89+29*l-7*p],[c*(y*.64+(u?1:14)),177+6*d-21*l,-111+49*l*l-3*p],[c*(y*.87+(u?-2:9)),142-26*l+11*d+(u?0:18),-109+68*l*l],[c*(y-4+9*d),u?109+20*d-36*l:137+17*d-54*l,-105+96*l*l+7*d]];u?(x[1][0]-=11*l,x[2][0]+=25*l,x[2][1]+=7*p,x[3][0]+=11+7*Ke(Lt*l),x[4][0]+=14,x[3][1]+=8+14*p,x[4][1]+=4+12*p+13*Ke(l*Lt),x[5][0]+=7*l-4+22*p*l,x[5][1]+=3+Ke(5*l)*9+10*p+5*d,x[5][2]+=35*l*p+8*l,x[4][2]+=18*l*p):(x[3]=[$n(h-9,-81,l),197-39*l,-108+45*l*l],x[4]=[$n(-57,-92,l),157-50*l+16*d,-83+63*l*l],x[5]=[$n(-85,-71,l),134-55*l-13*d,-8+69*l*l]),a(x,(u?15.6:14.1)-2.4*d,6.71+2.7*d,[0,.73,-.72],1.01+.32*d);for(let v=0;v<(e?1:3);v++){let w=r()-.5;a(x.map(([_,S,M],g)=>[_+(g<2?4:18)*w,S+11*r()-5+p*4,M-4-6*r()+8*l]),.73+1.46*r(),.48+.94*r(),[0,1,-.73],.87+.58*r())}}}for(let c of Xo)for(let u=0;u<(e?4:10);u++){let f=r(),l=r(),d=u/10;a([[c*27,224,-51],[c*66,204,-76+f*9],[c*(81+13*d),161,-62+13*f],[c*(76+7*l),109,-39-11*d],[c*(72-4*l),86,-41-16*d],[c*(70+8*l),68-17*f,-39-16*d]],u<2?1.66:.49+.76*l,u<2?1.14:.32+.53*l,[c,.4,-.58],.85+r()*.42)}for(let c=0;c<(e?12:21);c++){let u=2.4*c,f=r(),l=(c<9?33:52)*Ke(u),d=(c<9?41:71)*ri(u),p=820-129*f+98*Ke(2.35*u),y=[[.24*d,232+.13*l,98],[.39*d,253+l*.55,154],[.76*d,205+l*.89,236],[d+36,117+l,364],[d+11,76+l*.88,489],[d-14,65+l*.75,p*.786],[d+13,92+l,p]];a(y,24-9*f,19-6*f,[ri(u),Ke(u),.1],.76+.33*f,2,28),e||a(y.map(([m,x,v],w)=>[m+24*r()-9,x+22*r()-11,v+(w===6?24:0)]),1.42,.96,[ri(u),Ke(u),.1],1+f*.28,2,21)}for(let c=0;c<6;c++){let u=c/5;a([[h-8,225,-24],[h-3,225+14*u,-81],[h-8,189,-102-9*u],[-36-12*u,165-12*u,-97],[-61-6*u,135-11*u,-67],[-73,109-19*u,-36]],c<3?5.9:1.48,c<3?3:1.41,[0,.63,-.73],.9+.14*u)}for(let c=0;c<13;c++){let u=c/12,f=r();a([[h,227,-43],[h+5,210,-88],[h+14+11*u,176,-111-f*8],[h+15+16*u,145+10*f,-115],[h+4+u*13,114+f*18,-101+3*f]],c%3===0?4.7:1.55,.94+2*f,[0,1,-.46],1+.35*f)}for(let c=0;c<(e?13:31);c++){let u=r(),f=r(),l=r(),d=r(),p=r(),y=r(),m=13+u*54,x=m-16+8*f+4*u,v=108+l*17+7*Ke(6*u)-7*Di(u,5);a([[h+3,231,-65],[m*.42-4,223+p*18,-96+13*u],[m*.69+3,188+11*f,-115+17*u*u],[m+2,151+p*19,-117+24*u*u],[m-1+4*d,136+9*f,-112+28*u*u],[x,v,-97+18*u*u-8*p]],c%6===0?3.8:.24+.81*y,c%6===0?2.46:.24+.48*f,[.13,.56,-.92],.78+.46*p,0,23)}for(let c=0;c<14;c++){let u=c/14,f=r();a([[h+4,226,-85],[h+4+12*u,191+9*f,-101-4*f],[h-2+18*u,165+9*f,-105-3*f],[h+2+17*u,152+6*f,-102-5*f],[h-5+19*u,132+9*u+14*f,-93-7*f]],c%4===0?5:.54+1.4*f,1.4+1.2*f,[0,.52,-.85],.76+.39*u)}for(let c=0;c<(e?9:19);c++){let u=r(),f=r(),l=r(),d=r();a([[h+7,233,-62],[h-6,214+11*f,-97+7*u],[-29-17*u,185+21*l,-106+11*u],[-43-13*u,164+22*l,-96+3*u],[-68+11*d,148+23*f,-73+13*l],[-76-8*l,117+34*f,-37-12*f]],.42+.77*d,.62+.41*l,[0,.43,-.89],.93+.27*f)}for(let c=0;c<20;c++){let u=c/20*nc,f=e?35:0,l=r(),d=(y,m,x)=>[ri(y)*x,m+f,85-13*e+x*Ke(y)],p=[d(u,222,39),d(u+.19,246,45),d(u+.52,259,38+3*l),d(u+1.07,271+4*l,21),d(u+1.94,273+2*l,9),d(u+2.49,258,6)];a(p,7.4+2*l,4.94,[ri(u),0,Ke(u)],.92+.17*l,0,15)}for(let c of Xo)for(let u=0;u<(e?7:15);u++){let f=u/15,l=r(),d=r(),p=[[c*(26-5*l),211,-48],[c*(53+7*l),224-35*f,-69+17*f],[c*(80+8*d),189-31*f,-41-11*l],[c*(87+6*d),171-46*f,3+7*d],[c*(77+6*d),165-38*f,59+15*f],[c*(46+8*f),193-56*f,106+14*f],[c*20,214+8*l,103+7*f]];a(p,u%4===0?3.38:.94+.698*l,u%4===0?1.88:.66,[c,.36,-.38],.911+.33*l)}}var{sin:Ue,cos:st,max:$s,min:Zo,abs:Jd,sqrt:fy,exp:dy,pow:Zd,PI:Dt}=Math,rn=2*Dt,Kd=(...i)=>new k(...i),Nt=(i,e,t)=>i+(e-i)*t,is=i=>Zo(1,$s(0,i)),Fn=i=>dy(-i*i),ai=i=>(i=is(i),i*i*(3-2*i)),py=(i,e)=>new Ne(i).multiplyScalar(e),In=(i,e,t)=>new Ne(i).lerp(new Ne(e),is(t)),ss=(i,e=0,t=0,n=0)=>{let s=new si;return i.add(s),s.position.set(e,t,n),s};function Xh(i,e){for(let t=1;t<i.length;t++){let n=i[t],s=i[t-1];if(e<=n[0]||t===i.length-1){let r=is((e-s[0])/(n[0]-s[0]));return[Nt(s[1],n[1],r),Nt(s[2],n[2],r),Nt(s[3]||0,n[3]||0,r),Nt(s[4]||0,n[4]||0,r)]}}}function Js(i,e,t=0){let n=[],s=[],r=[],o=[],a=[],h=e.userData.companion,c=!1;function u(y,m,x,v=!1,w=0,_=.25,S=0,M=!0){h&&M&&(y>=12&&(y=Math.round(.69*y)),m>=8&&(m=Math.round(.7*m)));let g=n.length/3,b=v?y:y+1;for(let A=0;A<=m;A++)for(let T=0;T<b;T++){let E=T/y,I=A/m,[R,C,D,F,z=0,B=E,N=I]=x(E,I,T,A),O=F?.isColor?F:new Ne(F);if(n.push(R,C,D),s.push(O.r,O.g,O.b),o.push(c?6:w+t,z,_,S),a.push(B,N),A<m&&T<y){let W=g+A*b+T,j=g+A*b+(T+1)%b;r.push(W,W+b,j,j,W+b,j+b)}}}function f(y,m,x=24,v=.25,w=0){u(h?Math.max(8,Math.round(x*.6)):x,y.length-1,(_,S,M,g)=>{let[b,A,T,E=0,I=0,R=m]=y[g];return[I+A*Ue(rn*_),b,E-T*st(rn*_),R]},!0,w,v,0,!1)}function l(y,m,x,v,w,_,S,M=16,g=9,b=.25){u(M,g,(A,T)=>{let E=Dt*(T-.5);return[y+v*st(E)*Ue(A*rn),m+w*Ue(E),x-_*st(E)*st(A*rn),S]},!0,0,b,S===Jn?14:0)}function d(y,m,x,v=16,w=6,_=.52,S=0){h?(v=Math.max(3,Math.round(v*.65)),w=Math.max(3,Math.round(w*.7))):typeof m=="number"&&m<.008&&(v=Math.max(5,Math.round(v*.86)),w=4);let M=new ji(y.map(A=>Kd(...A))),g=M.computeFrenetFrames(v,!1),b=M.getSpacedPoints(v);u(w,v,(A,T,E,I)=>{let R=b[I],C=g.normals[I],D=g.binormals[I],F=typeof m=="function"?m(T):m,z=typeof x=="function"?x(T,A):x,B=st(rn*A)*F,N=Ue(rn*A)*F;return[R.x+C.x*B+D.x*N,R.y+C.y*B+D.y*N,R.z+C.z*B+D.z*N,z,T]},!0,S,_,0,!1)}function p(){let y=new ht;for(let[x,v,w]of[["position",n,3],["color",s,3],["heroData",o,4],["uv",a,2]])y.setAttribute(x,new qe(v,w));y.setIndex(r),y.computeVertexNormals(),y.computeBoundingSphere(),y.boundingSphere.radius+=.55;let m=Ts(new Ve(y,e));return i.add(m),m}return{surface:u,shape:f,oval:l,line:d,finish:p,eyelids:y=>{c=y}}}function my(i,e,t,n){let s=new So({vertexColors:!0,side:rt,specular:6449016,shininess:32});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.uniforms.heroMotion=i,r.uniforms.heroBlink=e,r.uniforms.heroHover=t,r.vertexShader=`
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
      uniform float figShadow,figNight;
      uniform vec3 figLight;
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
      #include <opaque_fragment>
    `)},s}var Fi=1120299,$d=1578534,_t=15849109,Pn=10910275,Jn=4577243,Yo=15137279,Wh=15381138,Ui=[-1,1];function gy(i,e,t){let{surface:n,shape:s,line:r,oval:o,finish:a}=Js(i,e),{light:h,blue:c,deep:u,edge:f,base:l}=t,d=[[.97,.14,.102],[1.075,.15,.11],[1.15,.139,.103],[1.2,.149,.106],[1.28,.17,.117],[1.39,.205,.128,-.004],[1.46,.222,.116],[1.5,.229,.103],[1.54,.207,.087],[1.571,.12,.071],[1.585,.063,.057]],p=(_,S,M=0)=>{let[g,b,A]=Xh(d,S),T=(.0045*st(12*_+5*S)+.0035*Ue(20*_-4*S)+.0035*Ue(S*68+_*6)*Fn((S-1.18)/.09))*(1-.86*ai((S-1.488)/.079));return[(g+M+T)*Ue(_),S,A-(b+M+T)*st(_)]};n(56,32,(_,S)=>{let M=rn*_,g=.974+S*.61,b=In(c,h,ai(S*.86));return[...p(M,g),b.multiplyScalar(.89+.1*Ue(17*M+5*S))]},!0,0,.142,4);let y=_=>.046+ai((_-1.125)/.43)*.68;n(32,42,(_,S)=>{let M=1.129+.45*S;return[...p((2*_-1)*y(M),M,.008),Fi,0,_,S]},!1,0,.11,12);for(let _ of Ui){let S=(M,g)=>{let b=1.116+.455*g;return p(_*(y(b)+M*.256-.033),b,(.013+.007*Ue(Dt*M))*(1-.95*ai((b-1.519)/.049)))};n(8,32,(M,g)=>[...S(M,g),In(u,c,g),0,M,g],!1,0,.16,11);for(let M of[0,.12,.94])r(Array.from({length:13},(g,b)=>S(M,b/12)),M===0?.0038:.0017,M===0?_t:f,32,5);for(let M=0;M<6;M++){let g=1.295+M*.032,b=y(g);r([p(_*.08,g,.012),p(_*b*.48,g+.01,.012),p(_*b*.75,g+.035,.012),p(_*b*.57,g+.04,.012)],.0019,M===5?_t:Pn,10,5)}for(let M=0;M<3;M++){let g=Dt+_*(.28+M*.085);r([p(g,1.55,.009),p(g+_*.32,1.49,.009),p(g+_*.32,1.425,.009),p(Dt+_*.16,1.308+M*.037,.009),p(Dt,1.28+M*.038,.009)],.0026,M===0?f:h,24,5)}for(let M=0;M<6;M++){let g=(A,T)=>p(Dt+_*A,T,.012),b=1.319+.021*M;r([g(.019,b),g(.15,b+.03),g(.21+.04*M,b+.058),g(.28+.078*M,b+.063),g(.33+.087*M,b+.074)],A=>.0041*Ue(Dt*A),M%3?f:_t,14,4,.53)}r([p(Dt,1.187,.012),p(Dt+_*.1,1.25,.012),p(Dt+_*.121,1.335,.012),p(Dt,1.394,.012)],.0024,_t,18,4,.63)}o(0,1.384,.128,.021,.033,.009,_t),o(0,1.384,.134,.015,.027,.012,u),o(0,1.384,.141,.009,.022,.009,Jn);let m=(_,S)=>{let M=rn*_,g=$s(0,st(M)),b=1.57-.022*Zd(g,3),A=Nt(b,1.59,S),T=.0139+.004*Fn((g-.79)/.18),[E,,I]=p(M,b,T),R=S*(1.27-.27*S);return[Nt(E,.083*Ue(M),R),A,Nt(I,-.078*st(M),R)]};n(112,10,(_,S)=>[...m(_,S),Fi],!0,0,.134),n(112,2,(_,S)=>{let[M,g,b]=m(_,0),A=1-S*.31;return[M*A,g-.005*S,b*A,725024]},!0,0,.082),n(112,2,(_,S)=>{let[M,g,b]=m(_,.042+S*.058);return[M*1.01,g,b*1.01,Pn]},!0,0,.62),s([[1.59,.083,.078],[1.617,.079,.075],[1.622,.071,.068]],Fi,60);for(let _ of[1.586,1.598,1.614])s([[_,.084,.078],[_+.003,.084,.078]],_===1.614?_t:Pn,44,.55);for(let _ of Ui){for(let M=0;M<7;M++){let g=_*(M+1)*.175,b=(A,T,E)=>[Ue(A)*(.085+E),T,-st(A)*(.079+E)];r([b(g-.08,1.59,0),b(g,1.597,4e-4),b(g+.08,1.599,0),b(g,1.606,0),b(g-.08,1.607,0)],83e-5,Pn,12,4,.47)}let S=(M,g)=>p(_*(y(g)+M*.256-.033),g,.016+.007*Ue(Dt*M));for(let M=0;M<6;M++){let g=1.353+.029*M;r([S(.25,g),S(.39,g+.011),S(.77,g+.014),S(.82,g+.024),S(.58,g+.029),S(.49,g+.022),S(.66,g+.022)],b=>.00145*Ue(b*Dt),Yo,19,5,.46)}}r([[0,1.59,-.085],[.018,1.578,-.091],[.024,1.559,-.098],[0,1.526,-.109],[-.024,1.559,-.098],[-.018,1.578,-.091],[0,1.59,-.085]],.0029,_t,37,8,.75),o(0,1.559,-.098,.014,.021,.01,Pn,31,17,.76),o(0,1.559,-.106,.01,.016,.007,Jn,31,17,.86),n(64,21,(_,S)=>{let M=_*rn,g=1.568+.166*S,b=Fn((st(M)-.59+.5*S)/.214)*Ue(Dt*S),A=Fn((st(M)-1)/.055)*Fn((S-.465)/.143),T=.053+.011*Fn((S-.07)/.21)+.0054*b+.009*ai((S-.65)/.31),E=.052+.007*Fn(S/.122)+.004*b+.005*A,I=.21+.58*ai((.69*st(M)+.89)*.89*S)+.11*Fn((S-.256)/.062),R=In(15385259,8075566,I).multiplyScalar(.91+.067*b+.043*A);return[T*Ue(M),g,.006*S-E*st(M),R]},!0,7,.072,13);let v=(_,S)=>{let M=_*rn,g=.066+.012*(1-S)**2;return[g*Ue(M),1.601+S*(.036-.012*st(M)),-.001-(g-.004)*st(M)]};n(80,6,(_,S)=>[...v(_,S),In(1776948,593434,S)],!0,7,.094),n(80,1,(_,S)=>{let[M,g,b]=v(_,.889+.067*S);return[M*1.012,g,b*1.014,11701345]},!0,7,.49),n(80,6,(_,S)=>{let[M,g,b]=v(_,1);return[M*(1-.43*S),g-.022*S*S,b*(1-.43*S),593432]},!0,7,.054);function w(_,S,M){let g=_*rn,A=(.007+(M?.044:.018)*S)*(.79*st(11*g+.52*Ue(7*S))+.31*Ue(18*g-3*S)),T=M?.267+.21*Zd(Jd(Ue(g*1.5)),2)+.099*st(g):.19+.026*st(g*6),E=.146+.128*S+.013*Ue(S*Dt)+A+(M?.018:0),I=.104+.213*S+A+(M?.02:0),R=Nt(1.095,T,S);return[Ue(g+.085*Ue(S*3))*E,R,-st(g+.085*Ue(S*3))*I]}n(78,29,(_,S)=>{let M=In(l,Fi,S).multiplyScalar(.91+.13*Ue(_*rn*11+S*1.5));return S>.947&&(M=In(u,Fi,.37)),[...w(_,S,!1),M,S,_*13,S]},!0,1,.22,1);for(let _ of Ui){let S=function(M,g){return w(.5+_*Nt(.012*g*g,.482-.13*g*g,M),g,!0)};n(55,35,(M,g)=>{let b=S(M,g),A=In(c,h,g*.79+.12*Ue(23*M+3*g));return(M>.947||M<.035||g>.945)&&(A=In(u,c,.26)),[...b,A,g,M*6,g]},!1,1,.24,1);for(let M of[0,.035,.942,.993])n(1,46,(g,b)=>{let[A,T,E]=S(M+g*.007,b);return[A*1.028,T,E*1.028,M===.035||M===.942?_t:f,b]},!1,1,.51);for(let M of[.929,.952,.987])n(60,1,(g,b)=>{let[A,T,E]=S(g,M+b*.013);return[A*1.024,T-.004,E*1.024,M===.952?_t:f,M+b*.013]},!1,1,.51);for(let M=0;M<2;M++)n(10,42,(g,b)=>{let A=b*6+_*1.2+M*.76,T=(M?.015:.038)*(.94+.14*Ue(9*b)),E=b*(M?.75:.99),I=Zo(g,1-g),R=_*(.113+.24*b+.089*b*st(A))+T*(g*2-1)*st(A*.68),C=1.129-E+.04*b*b*(1-g)+.07*b*Ue(A),D=.099+.86*b+.06*b*Ue(A)+T*(g*2-1)*Ue(A*.68),F=M?In(Yo,Jn,.61):In(u,c,b);return[R,C,D,I<.1?M?Yo:_t:F,b]},!1,3,.49)}s([[1.041,.192,.163],[1.074,.186,.152],[1.13,.169,.138],[1.165,.161,.13]],Fi,50);for(let _=0;_<9;_++){let S=1.038+.015*_,M=.196-_*.004,g=.167-_*.004;s([[S,M,g],[S+(_%4===0?.007:.003),M,g]],_%4===0?_t:u,48,.52)}for(let _ of Ui){for(let S of Ui)r([[0,1.06,S*.16],[.076*_,1.093,S*.14],[.135*_,1.132,S*.09]],.0045,Pn,12,6),o(_*.083,1.104,S*.133,.014,.025,.011,_t),o(_*.083,1.104,S*.138,.009,.018,.01,Jn);o(0,1.102,_*.152,.054,.059,.02,Pn),o(0,1.102,_*.161,.047,.055,.02,_t),o(0,1.102,_*.175,.035,.043,.014,u),o(0,1.102,_*.18,.015,.035,.018,Jn)}a()}function xy(i,e,t){let n=Js(i,e),{surface:s,shape:r,line:o,oval:a,finish:h}=n;qd(n,t),Yd(n,t),a(0,.218,.087,.055,.055,.055,$d,38,21,.09),t&&a(0,.254,.073,.047,.055,.05,$d,40,24,.09),r([[.205,.051,.051,.088],[.216,.055,.053,.088],[.241,.048,.048,.088],[.248,.051,.05,.088]],Pn,28,.72);for(let c of[.208,.221,.238,.248])r([[c,.056,.055,.088],[c+.003,.057,.055,.088]],_t,44,.68);o([[-.127,.233,.083],[0,.233,.085],[.096,.233,.087]],c=>.0046*(1.25-c),_t,12,8,.9);for(let c of Ui){o([[0,.221,.126],[c*.051,.246,.109],[c*.056,.265,.081],[c*.064,.281,.093]],u=>.007*(1-u),_t,15,7);for(let u=-2;u<=2;u++){let f=u*.43,l=(d,p,y)=>[c*(.056+y)*st(d),p,.088+(.055+y)*Ue(d)];o([l(f-.187,.215,0),l(f-.093,.226,.002),l(f+.046,.228,.001),l(f+.152,.237,0),l(f+.125,.243,0),l(f,.244,0),l(f-.031,.239,0)],d=>.00158*(.78+.22*Ue(Dt*d)),_t,19,6,.617)}a(.056*c,.232,.086,.009,.013,.011,Jn,22,14,.61)}a(-.108,.233,.083,.012,.009,.009,Jn,22,14,.63),a(-.12,.233,.083,.003,.006,.006,_t,18,12,.76),a(-.096,.233,.083,.0025,.0076,.0076,_t,17,12,.76),h()}function vy(i,e,t,n){let s=ss(i,e*.189,1.471,.007),{shape:r,line:o,oval:a,surface:h,finish:c}=Js(s,t,e>0?10:20),{blue:u,light:f,deep:l,edge:d}=n,p=(_,S)=>{let M=rn*_,g=Ue(7*M+3*S)*Ue(Dt*S)*.009+.021*S*S*st(M*6+Ue(5*S)),b=ai(S*5)**.26,A=(.076+.012*Ue(S*Dt)+.027*S*S+g)*b,T=(.092+.012*Ue(S*Dt)+.065*S*S+g)*b,E=.079-S*(.601-.071*st(M)+.022*Ue(4*M)*S),I=.092*S*S+.034*Ue(Dt*S)-T*st(M);return[A*Ue(M)+e*.029*Ue(S*Dt),E,I]};h(64,48,(_,S)=>{let M=In(f,u,.12+S*.7).multiplyScalar((.89+.115*st(7*rn*_+3*S))*(1-.56*$s(0,-Ue(_*rn)*e)*Fn((S-.3)/.3)));return[...p(_,S),S>.927?l:M,S,_,S]},!0,4,.169,2),h(42,8,(_,S)=>{let[M,g,b]=p(_,1);return[M*(1-S*.83),g+.074*S,Nt(b,.035,.8*S),Fi,1]},!0,4,.13);for(let _ of[.886,.926,.952,.978])h(42,1,(S,M)=>{let g=_+M*.014,[b,A,T]=p(S,g);return[b*1.025,A,(T-.095)*1.03+.095,_===.952?_t:d,g]},!0,4,.45);for(let[_,S,M]of[[1,.00214,_t],[.938,.00142,d],[.901,73e-5,Pn]])h(96,7,(g,b)=>{let A=rn*g,T=rn*b,E=_+S/.078*st(T),I=.25*e+.184*E*Ue(A),R=.19+.135*E*st(A),[C,D,F]=p(I,R),z=.00112+S*Ue(T);return[C+z*e,D,F,M,R]},!0,4,.62);let y=[[-.593,.034,.04,.024],[-.546,.047,.055,.032],[-.449,.052,.057,.048],[-.365,.048,.046,.049],[-.271,.032,.034,.044]];r(y,l);for(let _ of[-.589,-.569,-.556,-.465]){let[S,M,g]=Xh(y,_);r([[_,S+.003,M+.003,g],[_+.007,S+.005,M+.005,g]],_===-.569?d:_t,20,.52)}let m=15381399,x=14194042,v=13075056,w=[[-.681,.007,.025,.006,-.003*e,13142128],[-.67,.012,.034,.006,0,14195842],[-.655,.017,.038,.009],[-.638,.02,.04,.013],[-.615,.022,.038,.017],[-.592,.021,.033,.021],[-.569,.024,.033,.026,0,11235424]];h(41,24,(_,S)=>{let M=Nt(-.681,-.569,S),[g,b,A,T]=Xh(w,M),E=rn*_,I=A-b*st(E),R=st((I+.016-.009*S)*389)*Fn((S-.31)/.36)*$s(0,e*Ue(E)),C=Fn((S-.23)/.076)*(.85+.19*st((I+.013)*396)),D=In(x,Wh,ai((S+.05)*2.91)-C*.45).multiplyScalar(.96+.043*R+.031*Ue(E));return[T+g*Ue(E)+(78e-5*R+.0019*C)*e,M,I,D]},!0,0,.072);for(let _=0;_<4;_++){let S=[.073,.079,.072,.054][_],M=.016*_-.016,g=e>0&&_>1,b=g?[-.031,-.645,M-.009]:[-.012*e,-.673-S,M-.011+.001*_],A=g?[[-.002,-.671,M],[-.015,-.689,M-.002],[-.034,-.684,M-.005],[-.04,-.666,M-.008]]:[[.001*e,-.67,M-.002],[-.001*e,-.674-S*.43,M-.005],[-.007*e,-.674-S*.79,M-.009]],T=R=>.64*Fn((R-.18)/.063)+.54*Fn((R-.547)/.067)+.48*Fn((R-.797)/.073),E=g?[-.028,-.639,M-.0095]:[b[0]-4e-4*e,b[1]-.0066,b[2]-17e-5],I=R=>fy($s(6e-5,1-is((R-.926)/.074)**2));o([[0,-.647,M],...A,b,E],R=>(_===3?.00827:.00907)*(1-.303*R+.11*T(R))*I(R),(R,C)=>py(In(Wh,x,T(R)*.65+.24*R),.94+.084*R+.036*st(C*6.28)),39,12,.094),g||h(10,9,(R,C)=>{let D=(R-.5)*2,F=(C-.5)*2,z=In(15052702,C<.22?16571081:v,is(.86*(1-ai(C*5))+.59*ai((C-.84)*6)+.28*D*D));return[b[0]+e*(.00719+.0014*F-.00165*D*D),b[1]+.0038+F*.0058*(1-.27*D*D),b[2]+.00487*D,z]},!1,0,.31)}return o([[-.012*e,-.614,0],[-.021*e,-.64,-.023],[-.026*e,-.662,-.033],[-.03*e,-.681,-.035]],_=>.015-.007*_+7e-4*st(14*_),_=>In(Wh,x,_*.55),15,10,.093),a(-.03*e,-.681,-.035,.008,.008,.008,m),c(),s}function yy(i,e,t){let n=ss(i,.074*e,.989,0),s=Js(n,t);s.shape([[-.509,.057,.056],[-.458,.072,.081],[-.362,.071,.085],[-.14,.085,.104],[0,.084,.098]],Fi),s.finish();let r=ss(n,0,-.445,0),o=ss(r,0,.445,0),a=Js(o,t);a.shape([[-.883,.04,.054],[-.757,.045,.056],[-.625,.058,.067],[-.553,.062,.079],[-.465,.07,.076],[-.41,.064,.061]],Fi),a.shape([[-.902,.053,.067],[-.839,.047,.056],[-.696,.064,.079],[-.567,.067,.083]],1778231,21,.19);for(let u of[-.578,-.603,-.814]){let f=u<-.72?.053:.068;a.shape([[u,f,f+.017],[u+.009,f+.003,f+.019]],Pn)}a.finish();let h=ss(o,0,-.886,0),c=Js(h,t);return c.shape([[-.071,.043,.121,-.051],[-.06,.053,.127,-.058],[-.039,.054,.128,-.058],[-.022,.052,.119,-.056],[-.01,.048,.094,-.029],[.016,.048,.067,-.005],[.07,.049,.058]],1579561),c.shape([[-.077,.05,.121,-.054],[-.071,.054,.124,-.054],[-.06,.054,.131,-.056]],1053993),c.shape([[-.06,.055,.131,-.055],[-.055,.055,.132,-.056]],Pn),c.line([[-.048,.036,.003],[0,.011,-.071],[.048,.036,.003]],.0042,_t),c.finish(),{thigh:n,knee:r,foot:h,sign:e}}function _y(i,e){let t=ss(i),{surface:n,line:s,oval:r,finish:o}=Js(t,e),a=h=>.117*(1-.19*h)*Zo(1,4.5*h+.005);for(let h of Ui){for(let c of Ui){let u=(f,l)=>{let d=a(l);return[h*d*f,c*d*(.247-.238*f),-1.827+2.63*l]};for(let[f,l,d,p]of[[0,.102,13303807,Jn],[.102,.213,734290,3498880],[.213,.27,_t,Pn],[.27,.811,8903148,16317183],[.811,.92,4495538,8637673],[.92,1,13236991,Yo]])n(1,21,(y,m)=>[...u(Nt(f,l,y),m),y?p:d],!1,0,.82,f===0?3:0);for(let f=0;f<4;f++){let l=.93-f*.063;s([u(.19,l-.102),u(.59,l),u(.27,l-.019),u(.22,l+.009)],.003,_t,10,5)}for(let f=0;f<3;f++){let l=.248-f*.048,d=.554-f*.072,p=[[0,.02*c,.838],[h*.104,.029*c,.774],[h*l,.034*c,.724],[h*(l+.044),c*.048,d]];s(p,y=>.029*(1-y*y),f===1?4234410:_t,15,7,.75)}}r(h*.127,.017,.768,.035,.03,.072,Pn),r(h*.127,.044,.768,.021,.015,.045,Jn)}s([[0,0,.68],[0,0,1.249]],.038,Fi,4,12,.46);for(let h=0;h<11;h++){let c=.763+h*.046;s([[0,0,c],[0,0,c+.012]],h%5===0?.048:.041,h%5===0?_t:Pn,2,12,.8)}r(0,0,.743,.089,.066,.135,Pn),r(0,.046,.747,.054,.036,.099,_t),r(0,.067,.737,.041,.028,.07,Jn),r(0,0,1.254,.071,.049,.077,_t),r(0,.041,1.252,.036,.022,.045,Jn);for(let h=0;h<8;h++){let c=.023*Ue(2.4*h),u=1.79+.14*st(4*h);s([[0,0,1.3],[c,-.04,1.424],[c*2,-.076,1.53],[c*4,-.114,u]],f=>.007*(1-.86*f),h%3?Jn:Yo,12,5,.32,5)}return o(),t}function qh(i=!1){let e=new si;e.name=i?"\u540C\u6E38":"\u5FA1\u5251";let t=ss(e,0,1,0),n=ss(t,0,-1,0),s=ss(n,0,1.642,0),r={value:new $e},o={value:0},a={value:0},h=my(r,o,a,kd(e));h.userData.companion=i;let c=i?{light:16777215,blue:12371669,deep:3755632,edge:16055039,base:4739951}:{light:8904186,blue:2327985,deep:1198706,edge:14087935,base:1390935};gy(n,h,c),xy(s,h,i);let u=Ui.map(m=>vy(n,m,h,c)),f=Ui.map(m=>yy(n,m,h)),l=_y(e,h);function d(m,x,v=0,w=0,_=0,S=v){let M=is(v),g=is(S),b=a.value=is(M-g),A=is(w),T=$s(-1,Zo(1,_)),E=m+(i?7:0);r.value.set(E*(4+1.2*i),g,A,T),o.value=x===0?0:ai((Ue(E*1.47+.32*st(E*.83))-.992)*125);let I=Ue(1.87*E),R=Nt(-.105*A,-1.49,g)+b*(.036+.011*I);t.rotation.x=R,t.position.z=-(1-M)*.105*A,t.position.y=Nt(1,1.03,g)+b*.011*I,s.rotation.x=-R*.903-.041+.021*Ue(1.81*E)-.16*g*$s(-.42,Zo(.53,e.rotation.x)),s.rotation.y=.16*T+.085*Ue(.7*E)*(1-A),s.rotation.x+=b*.045,s.rotation.y-=b*(.434+.068*Ue(E*.71)),s.rotation.z=-b*.039,s.position.y=1.642+.012*g,s.position.z=-.074*g;for(let C=0;C<2;C++){let D=u[C],{thigh:F,knee:z,foot:B,sign:N}=f[C],O=N>0;D.rotation.z=N*(Nt(.273,.148,g)+.045*Ue(2*E+N)+.08*Jd(T))+.048*T,D.rotation.x=Nt(-.15-.14*A+N*.22,-.102,g)+.039*st(1.3*E+N),D.rotation.y=N>0?.28*(1-g):0,D.rotation.x=Nt(D.rotation.x,(O?.273:-.779)+.033*I,b),D.rotation.y=Nt(D.rotation.y,O?.443:-.43,b),D.rotation.z=Nt(D.rotation.z,(O?.281:-.309)+.042*st(E*1.58),b),F.rotation.x=Nt(N*.193,N*.038,g)+b*(O?.418:.127)+b*.025*I,F.rotation.z=b*N*.048,z.rotation.x=b*(O?-.899:-.155),F.position.y=.977-.019*N*A*(1-g),F.position.x=N*Nt(.043,.068,g),B.rotation.x=-F.rotation.x-R*(1-g)-1.109*g,B.rotation.x=Nt(B.rotation.x,(O?-.576:-.442)-.042*I,b),B.rotation.y=-N*(.132+.12*b)}l.scale.setScalar(1-ai(M*1.8)),l.visible=M<.555}d(0,0);function p(m){return s.localToWorld(m.set(0,.044,-.029))}function y(){let m=s.getWorldQuaternion(new vn),x=Kd(0,0,-1).applyQuaternion(m);return Math.atan2(x.x,-x.z)}return{root:e,update:d,portraitCenter:p,faceAngle:y}}var{sin:Ft,cos:Un,abs:Rb,PI:zi,max:jd,min:Ib}=Math,rc=zi*2,My=(...i)=>new k(...i),Ln=2106161,Yh=4805223,Ks=16776689,oc=12963802;function by(){let i=[],e=[],t=[],n=[];function s(h,c,u,f=!1){let l=i.length/3,d=f?h:h+1;for(let p=0;p<=c;p++)for(let y=0;y<d;y++){let[m,x,v,w,_=0]=u(y/h,p/c,y,p),S=new Ne(w);if(i.push(m,x,v),e.push(S.r,S.g,S.b),n.push(_),p<c&&y<h){let M=l+p*d+y,g=l+p*d+(y+1)%d;t.push(M,g,M+d,g,g+d,M+d)}}}function r(h,c=0,u=9){s(u,h.length-1,(f,l,d,p)=>{let[y,m,x,v,w,_=0]=h[p];return[c+_+x*Ft(rc*f),m+v*Un(rc*f),y,w]},!0)}function o(h,c,u,f,l,d,p,y=8){s(y,5,(m,x)=>{let v=zi*(x-.5);return[h+f*Ft(m*rc)*Un(v),c+l*Un(m*rc)*Un(v),u+d*Ft(v),p]},!0)}r([[-.344,.01,.015,.021,Ln],[-.246,.008,.075,.086,oc],[-.12,0,.108,.124,Ks],[.01,0,.127,.124,Ks],[.191,.009,.088,.075,Ks],[.322,.016,.042,.034,oc],[.43,.014,.014,.013,Ln]],0,12),r([[-.913,.096,.004,.004,Ln],[-.835,.102,.043,.049,Ln],[-.742,.088,.028,.031,Ln],[-.621,.089,.029,.03,Ln],[-.491,.059,.031,.034,Ln],[-.344,.014,.036,.044,Ln],[-.243,.012,.047,.049,Ks]]),r([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),o(0,.115,-.836,.044,.043,.073,Ks),o(0,.148,-.845,.032,.015,.044,12657686);for(let h of[-1,1]){o(h*.041,.117,-.859,.009,.012,.013,Ln,6),r([[.156,-.02,.024,.025,Yh],[.323,-.038,.014,.013,Ln],[.551,-.047,.009,.009,Ln],[.597,-.044,.014,.014,Yh],[.648,-.051,.009,.009,Ln],[.941,-.063,.007,.008,Ln],[1.031,-.068,.001,.001,Yh,.022*h]],h*.034,5),s(7,12,(c,u)=>{let f=Ft(u*zi),l=.065+.979*u,d=-.18-.072*Ft(u*zi)+.149*u*u+c*(.312+.178*f-.148*u),p=.058+.041*f+.062*Ft(zi*c)-.036*c-.089*u*u;return[h*l,p,d,c>.91?oc:Ks,.93]});for(let c=0;c<19;c++){let u=c/18,f=jd(0,(u-.56)/.44),l=.111+.88*u,d=.006+.33*f,p=.046+.022*u+.015*f,y=.272+.14*Ft(zi*u)-.151*f*f,m=-.025+.038*Un(zi*u);s(3,6,(x,v)=>{let w=l+d*v+(x-.5)*p*1.58*(1-v**4),_=m+v*y-(x-.5)*d*.23,S=.059+.075*Ft(zi*u)-.084*u*u-.049*v+.028*Ft(zi*v)-.015*x+.009*Ft(4*c)*v;return[w*h,S,_,v<.25?oc:c%3?Ln:3158852,1+.34*v]})}for(let c=0;c<4;c++)s(2,4,(u,f)=>[(.016+c*.024+.051*f+(u-.5)*.054*(1-f**4))*h,.075-.042*f+.024*Ft(zi*f),.15+f*(.335-.033*c),f<.34?Ks:Ln])}let a=new ht;return a.setAttribute("position",new qe(i,3)),a.setAttribute("color",new qe(e,3)),a.setAttribute("plume",new qe(n,1)),a.setIndex(t),a.computeVertexNormals(),a}function Sy(i){let e=new wo({vertexColors:!0,side:rt});return e.onBeforeCompile=t=>{t.uniforms.stamp=i,t.vertexShader=`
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
    `)},e}var Zh=[[112,172,2487,86,59,1.46,13,8],[42,135,2285,129,131,2.01,-12,5],[241,83,2023,70,162,2.66,11,6],[-202,68,1308,150,115,1.18,14,7],[-540,129,1050,153,138,2.66,-13,5],[-18,20,310,246,178,1.17,15,9],[39,82,135,280,310,2.36,-13,7],[-2090,56,-1530,235,180,3.48,14,7],[2370,41,1840,248,354,4.72,-12,6],[-75,74,-745,89,120,1.76,12,5],[1487,1587,-2642,121,64,1.38,14,8],[1408,1581,-2510,162,88,2.21,-13,5]];function Qd(i,e){let t=Zh.reduce((u,f)=>u+f[7],0),n=by(),s={value:0},r=new vi(new Float32Array(t*3),3);r.setUsage(Ss),n.setAttribute("stroke",r);let o=new Ki(n,Sy(s),t);o.name="\u4E91\u4E2D\u9E64",o.instanceMatrix.setUsage(Ss),o.frustumCulled=!1,o.count=0,i.add(o);let a=new Yt,h=My();function c(u,f,l){let d=0;s.value=u;for(let p=0;p<Zh.length;p++){let[y,m,x,v,w,_,S,M]=Zh[p],g=_+u*S/((v+w)*.5),b=y+v*Un(g),A=x+w*Ft(g);if(h.set(b,m,A).distanceToSquared(l.position)>530**2)continue;let T=Math.atan2(S*v*Ft(g),-S*w*Un(g));for(let E=0;E<M;E++){let I=E+p*8,R=Math.ceil(E/2),C=(E%2?1:-1)*R*(4.65+.67*Un(I*13))+.76*Ft(u*.93+I),D=R*(4.74+.95*Ft(1.25*I))+.38*Ft(u*.64+I),F=b+Un(T)*C+Ft(T)*D,z=A-Ft(T)*C+Un(T)*D,B=u*(8.88+.62*Un(I*3.1))+I*2.16,N=.06+.94*Zn.smoothstep(Ft(u*.84+I*.94),-.65,.09),O=jd(m,e.ground(F,z)+29)+2.4*Ft(u*.5+I*.93)+.058*N*Un(B);a.position.set(F,O,z),a.rotation.set(.034*Un(u*.5+I*.93),T+.035*Ft(u*.94+I*.91),-.008*S+.054*Ft(u*.71+I),"YXZ"),a.scale.setScalar(1.028+.089*Un(I*5.7)),a.updateMatrix(),o.setMatrixAt(d,a.matrix),r.setXYZ(d,B,N,I),d++}}o.count=d,d&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}return{update:c}}var li=`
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
`,zn=`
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
`;var as=358.5,ls=1766,Hr=.996,js=Math.cos(Hr),Qs=Math.sin(Hr),As=(i,e)=>(i-as)*js+(e-ls)*Qs,Es=(i,e)=>(e-ls)*js-(i-as)*Qs,Wr=(i,e)=>[as+js*i-Qs*e,ls+Qs*i+js*e],$o=15.8,lc=10.7,cc=-.72,ep=i=>cc+lc*Math.sqrt(Math.max(0,1-(i/$o)**2)),On=i=>8.35+3.96*Math.cos(Math.PI*We(Math.abs(i)/32)),rs=25.4,os=On(21),cs=(i,e)=>Math.abs(i-as)+Math.abs(e-ls)<83;function Jo(i,e,t=0){if(!cs(i,e))return!1;let n=As(i,e),s=Math.abs(Es(i,e));return Math.abs(n)<35+t&&s<(n>18?5.6:3.64)+t}var ac=i=>ep(i+.6)-2.78,tp=(i,e)=>i<13.53&&e<=ac(i)+1.59;function np(i,e,t,n){if(!cs(i,e))return n;let s=As(i,e),r=Math.abs(Es(i,e)),o=Math.abs(s);if(r>20||o>42||tp(o,t))return n;let a=Math.max(r-4.35,o-33.35),h=On(s)+(o<22?2.52:1.62),c=Math.hypot(s-rs,r),u=os+12.3-2.43*oe(.5,4.1,c),f=Math.max(Math.abs(s-rs),r);return Math.max(n,h*(1-oe(0,9.4,a)),u*(1-oe(6.5,16.8,f)))}function hc(i){if(!cs(i.x,i.z))return i.y;let e=Math.abs(As(i.x,i.z)),t=Math.abs(Es(i.x,i.z));return t>=14.5||!tp(e,i.y)?i.y:Math.min(i.y,ac(e)+1.61*oe(4.37,14.5,t))}function ip(i,e,t){if(!cs(i.x,i.z))return;let n=Math.abs(Es(i.x,i.z));if(n>14.5)return;let s=As(i.x,i.z),r=As(t.x,t.z);if(!(Math.abs(Es(t.x,t.z))<=4.37&&t.y<=ac(Math.abs(r))+.05)){let f=hc(i);i.y>f&&(i.y=f,e.y=Math.min(0,e.y));return}if(n>4.37)return;let a=(Math.max(1.05,Math.min(t.y,i.y))+2.78-cc)/lc,h=Math.max(Math.abs(r),$o*Math.sqrt(Math.max(0,1-a*a))-.6),c=We(s,-h,h)-s;if(c){i.x+=c*js,i.z+=c*Qs;let f=e.x*js+e.z*Qs;f*c<0&&(e.x-=f*js,e.z-=f*Qs)}let u=ac(Math.abs(s+c));i.y>u&&(i.y=u,e.y=Math.min(0,e.y))}function sp(i,e,t){if(!cs(i,t))return!1;let n=As(i,t),s=Math.abs(Es(i,t));return Math.abs(n-rs)<5.66&&s<5.66&&e>os+3.64&&e<os+9.7?!0:Math.abs(n)<32&&s<3.4&&e>ep(n)-.37&&e<On(n)+1.34}var uc=-23.02,rp=4.264,Kh=[...[-1,1].flatMap(i=>[-1,1].map(e=>[rs+i*rp,os+5.226,e*rp,1.28])),...[-1,1].map(i=>[uc,On(uc)+4.57,i*4.089,1.226])],Jh=Kh.map(([i,e,t,n])=>{let[s,r]=Wr(i,t);return[s,e-.915*n,r]}),wy=Jh.map(i=>"vec3("+i.map(e=>e.toFixed(4)).join(",")+")").join(","),$h=`vec2(${as.toFixed(2)},${ls.toFixed(2)})`,Xr=`
const vec3 coals[6]=vec3[6](${wy});
float lampPower(float t){
  return (1.-smoothstep(-.193,.162,climate.x))*(.946+.031*cos(t*3.1)+.022*sin(t*7.17));
}
vec3 warmStone(vec3 pos,vec3 n,float t){
  float lit=lampPower(t);
  if(lit<.001||distance(pos.xz,${$h})>51.)return vec3(0.);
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
  if(lit<.001||distance(pos.xz,${$h})>55.)return vec3(0.);
  vec3 dir=reflect(-view,n);
  float value=.0;
  for(int i=0;i<6;i++){
    vec3 gap=coals[i]-pos;
    float d=dot(gap,gap);
    float k=max(.0,dot(normalize(gap),dir));
    value+=(.014+1.23*pow(k,232.)+4.15*pow(k,1576.))*178./(87.+d);
  }
  value*=1.-smoothstep(36.,54.,distance(pos.xz,${$h}));
  return vec3(1.,.331,.046)*lit*value;
}
`;function op(i,e){let t=new Zt,n=new Mt(2,2);t.setAttribute("position",n.attributes.position),t.setIndex(n.index),t.setAttribute("wick",new vi(new Float32Array(Jh.flat()),3)),t.instanceCount=Jh.length;let s=new He({uniforms:{tm:e.tm,climate:e.climate},transparent:!0,depthWrite:!1,blending:Ci,vertexShader:`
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
    }`}),r=new Ve(t,s);return r.frustumCulled=!1,r.renderOrder=9,r.name="\u6843\u6EAA\u706F\u706B",i.add(r),r}var Ty=`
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
}`,Ay=`
${li}
${zn}
${Mn}
${Xr}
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
}`,cp=Math.PI*2,Ko=(i,e,t)=>new k(i,e,t),Bn=(i,e=0,t=1)=>[...new Ne(i).multiplyScalar(t).toArray(),e],jo=(i,e)=>i.map((t,n)=>n<3?t*e:t),fc=Bn(10065805,1),kn=Bn(7766406),hs=Bn(14143150),Kn=Bn(12500142),Oi=Bn(11487024,2),jh=Bn(13126445,2),er=Bn(5516840,2),ki=Bn(2178117,2),Ey=Bn(4482413,2),ap=Bn(7117211,2),wt=Bn(15250518,2),Cy=Bn(15952934,3),Qo=Bn(2397323,2),Ry=Bn(1195328,2);function lp(){let i=[],e=[];function t(c,u,f,l){i.push(...c,...u,...f),e.push(...l,...l,...l)}function n(c,u,f,l,d){t(c,u,f,d),t(f,l,c,d)}function s(c,u,f,l,d,p,y){let m=c-l/2,x=c+l/2,v=f-p/2,w=f+p/2,_=u-d/2,S=u+d/2,M=[m,_,v],g=[x,_,v],b=[x,_,w],A=[m,_,w],T=[m,S,v],E=[x,S,v],I=[x,S,w],R=[m,S,w];n(M,g,b,A,y),n(T,E,I,R,y),n(M,T,E,g,y),n(g,E,I,b,y),n(b,I,R,A,y),n(A,R,T,M,y)}function r(c,u,f,l,d=f,p=8){let y=Ko(...u).sub(Ko(...c)).normalize(),m=y.clone().cross(Math.abs(y.z)<.913?Ko(0,0,1):Ko(1,0,0)).normalize(),x=m.clone().cross(y);function v(S,M,g){let b=(S+.5)/p*cp;return Ko(...M).addScaledVector(m,g*Math.cos(b)).addScaledVector(x,g*Math.sin(b)).toArray()}let w=v(0,c,f),_=v(0,u,d);for(let S=1;S<=p;S++){let M=v(S,c,f),g=v(S,u,d);n(w,_,g,M,l),S>1&&S<p&&(t(v(0,c,f),w,M,l),t(v(0,u,d),_,g,l)),w=M,_=g}}let o=(c,u,f,l,d,p,y=d,m)=>r([c,u,f],[c,u+l,f],d,p,y,m);function a(){let c=new ht;return c.setAttribute("position",new qe(i,3)),c.setAttribute("paint",new qe(e,4)),c.computeVertexNormals(),c.computeBoundingSphere(),c}function h(c,u,f,l){for(let d of[c,u,f,f,l,c])i.push(...d.p),e.push(...d.col)}return{tri:t,square:n,block:s,rod:r,post:o,finish:a,banner:h}}function Iy(i,e){let{square:t,block:n,post:s,rod:r}=i,o=ct(20170318),a=(u,f,l)=>[Math.sin(u)*($o+f),cc+Math.cos(u)*(lc+f),l],h=43,c=Math.PI/h;for(let u=0;u<h;u++){let f=-Math.PI/2+c*u,l=f+c,d=f+.00118,p=l-.00118,y=u===Math.floor(h/2),m=jo(Kn,.77+.35*o()),x=y?1.54:.921;for(let v of[1,-1]){let w=v*2.72,_=v*(y?3.12:2.905+.047*o()),S=M=>{let[g]=a(M,0,w);return[g,On(g)-.15,w]};t(a(f,0,w),a(l,0,w),S(l),S(f),fc),t(a(d,-.035,_),a(p,-.035,_),a(p,x,_),a(d,x,_),y?hs:m),t(a(d,x,w),a(p,x,w),a(p,x,_),a(d,x,_),Kn),t(a(d,0,w),a(p,0,w),a(p,-.035,_),a(d,-.035,_),m);for(let M of[d,p])t(a(M,0,w),a(M,x,w),a(M,x,_),a(M,-.035,_),kn);e.rod(a(f,1.037,v*2.783),a(l,1.037,v*2.783),.109,hs,.109,6)}t(a(f,.018,-2.725),a(l,.018,-2.725),a(l,.018,2.725),a(f,.018,2.725),kn);for(let v=-2;v<=2;v++){let w=v*1.09-.534,_=w+1.068;e.square(a(d,0,w),a(p,0,w),a(p,0,_),a(d,0,_),jo(m,.64+.15*o()))}}for(let u of[-1,1]){for(let f=$o;f<32-.001;){let l=Math.min(32,f+1.25);for(let d of[-2.72,2.72])t([f*u,-2.6,d],[l*u,-2.6,d],[l*u,On(l)-.14,d],[f*u,On(f)-.14,d],fc);f=l}n(u*23.9,-1.21,0,16.2,1.56,5.42,kn);for(let f of[-1,1]){let l=u*18.42,d=f*2.78;n(l,1.04,d,2.56,4.98,1.67,fc),n(l,3.68,d,2.8,.34,1.962,Kn),n(l,3.97,d,2.42,.25,1.63,kn),n(l,4.176,d,2.11,.19,1.36,hs);for(let p=0;p<5;p++)e.block(l,.05+.51*p,d,2.596,.464,1.704,jo(kn,.84+o()*.41))}}for(let u of[-1,1]){for(let[f,l,d,p]of[[.69,3.09,.19,kn],[.602,3.24,.08,hs],[.501,3.31,.06,Ry],[.301,3.36,.11,wt],[.21,3.465,.15,Qo]])r([0,10.81,l*u],[0,10.81,(l+d)*u],f,p,f*.94,12);for(let f of[-1,1])for(let l=0;l<3;l++){let d=10.362+l*.281;r([f*.43,d,3.041*u],[f*(1.82+.45*l),d+.615,3.041*u],.151,hs,.049,6)}}for(let u=-64;u<42;u++){let f=u*.5,l=f+.5,d=On(f+.25);n(f+.25,d-.245,0,.503,.441,5.86,jo(Kn,.84+o()*.18));for(let p of[-1,1]){let y=2.93*p,m=(x,v,w)=>[x,On(x)+v,y+w*p];t(m(f,-.45,.115),m(l,-.45,.115),m(l,-.15,.115),m(f,-.15,.115),kn),t(m(f,-.15,.115),m(l,-.15,.115),m(l,-.15,-.31),m(f,-.15,-.31),Kn),t(m(f,-.45,.115),m(l,-.45,.115),m(l,-.45,-.31),m(f,-.45,-.31),kn),t(m(f,-.19,-.09),m(l,-.19,-.09),m(l,.18,-.09),m(f,.18,-.09),Kn),t(m(f,.18,-.09),m(l,.18,-.09),m(l,.18,-.71),m(f,.18,-.71),hs),t(m(f,.18,-.71),m(l,.18,-.71),m(l,-.21,-.71),m(f,-.21,-.71),kn)}}for(let u of[-1,1]){let f=u*2.567;for(let l=0;l<=22;l++){let d=-31.5+52.5*l/22,p=On(d);if(n(d,p+.654,f,.362,1.371,.367,Kn),n(d,p+1.364,f,.478,.132,.478,kn),s(d,p+1.431,f,.177,.205,hs,.147),s(d,p+1.6,f,.21,.139,Kn,.016),l===22)break;let y=d+52.5/22,m=On(y),x=(v,w,_)=>r([d,p+v,f],[y,m+v,f],w,_,w,4);x(1.146,.154,hs),x(.421,.115,Kn);for(let v=1;v<=4;v++){let w=v*.2,_=d+(y-d)*w,S=p+(m-p)*w;e.block(_,S+.77,f,.108,.689,.173,Kn),e.block(_,S+.767,f,.213,.211,.202,kn)}}}}function Py(i,e,t,n,s,r=1){let o=(a,h,c,u,f,l=8)=>i.post(t,n-h*r,s,(h-a)*r,c*r,f,u*r,l);o(0,.43,.019,.02,wt),o(.39,.57,.311,.061,ki),o(.54,.6,.264,.264,wt),o(.6,.749,.311,.213,jh),o(.741,1.09,.314,.314,Cy),o(1.08,1.238,.199,.314,jh),o(1.239,1.31,.223,.223,wt),o(1.3,1.4,.026,.186,ki);for(let a=0;a<8;a++){let h=(a+.5)*cp/8,c=Math.sin(h)*r,u=Math.cos(h)*r,f=(l,d)=>[t+d*c,n-l*r,s+d*u];e.rod(f(.603,.221),f(.76,.316),.014,wt,.015,4),e.rod(f(.76,.316),f(1.08,.316),.016,wt,.016,4),e.rod(f(1.08,.316),f(1.216,.22),.016,wt,.014,4)}for(let a of[-1,0,1]){let h=(p,y)=>[t+r*p,n-r*y,s+a*.036*r],c=(p,y,m)=>({p:h(p,y),col:[...jh.slice(0,3),4+m*r]}),u=c(-.047,1.38,0),f=c(.047,1.38,0),l=c(.069+a*.071,1.988-a*.061,.77),d=c(-.051+a*.071,1.991-a*.061,.77);e.banner(u,f,l,d)}}function Ly(i,e){let{square:t,block:n,post:s,rod:r}=i,o=rs,a=os,h=ct(6312);n(o,a*.5-1,0,8.75,a+1.6,8.39,fc),n(o,a-.56,0,9,.41,8.61,kn),n(o,a-.192,0,9.12,.361,8.821,Kn);for(let u=0;u<5;u++)n(o+4.54+.46*u,a-.528-.183*u,0,.496,.754,5.436,Kn);for(let u of[-1,1]){for(let p of[-1,1]){let y=o+u*3.039,m=p*3.039;n(y,a+.132,m,.932,.29,.93,Kn),s(y,a+.21,m,.311,.486,kn,.342),s(y,a+.489,m,.158,.335,hs,.41),s(y,a+.63,m,4.18,.269,Oi,.219,12);for(let[x,v]of[[.697,.14],[.919,.054],[3.46,.09],[3.937,.049],[4.071,.128]])s(y,a+x,m,v,.279,wt,.278,12);for(let x=0;x<3;x++){let v=3.962+x*.241;n(y+u*x*.25,a+v,m+p*x*.25,.946+x*.4,.25,.4,er),n(y+u*x*.25,a+v+.052,m+p*x*.25,.47,.245,.9+x*.4,x===1?Qo:Oi),e.block(y+u*x*.25,a+v+.122,m+p*x*.25,.959+x*.4,.063,.43,wt)}for(let[x,v]of[[-u,0],[0,-p],[u,0],[0,p]]){let w=x*u+v*p<0?1.265:1.496,_=[y+x*w,a+4.358,m+v*w];r([y,a+3.396,m],_,.135,Oi,.181,6),e.rod([y,a+3.287,m],[_[0],a+4.24,_[2]],.041,wt,.052,6)}for(let x=0;x<4;x++){let v=o+u*(2.91+.287*x),w=p*(2.919+.287*x);r([v,a+4.397+x*.061,w],[v+u*.831,a+4.895+x*.149,w+p*.831],.101,er,.076)}}for(let p=0;p<2;p++){let y=(m,x,v,w,_,S=3.04)=>{p?n(o+S*u,a+m,0,w,v,x,_):n(o,a+m,S*u,x,v,w,_)};y(4.339,8.6,.474,.34,er),y(4.178,7.81,.276,.378,Qo),y(4.005,7.998,.061,.381,wt),y(4.411,7.655,.062,.388,wt),y(4.618,9.772,.228,.419,Oi,4.134);for(let m=-5;m<=5;m++){let x=o+(p?u*3.047:m*.437),v=p?m*.437:u*3.047;e.block(x,a+4.199,v,p?.399:.165,.163,p?.165:.399,wt)}y(6.459,4.116,1.567,.209,ki,1.956),y(6.832,4.62,.209,.314,Oi,1.956),y(6.155,4.213,.074,.243,wt,1.956);for(let m=-6;m<=6;m++){let x=o+(p?u*2.06:m*.317),v=p?m*.317:u*2.06;e.block(x,a+6.449,v,p?.111:.054,.65,p?.051:.119,wt)}}let f=3.172*u;n(o,a+.526,f,6.14,.176,.806,er),n(o,a+1.109,f+.168*u,6.11,.156,.223,Oi);for(let p=-6;p<=6;p++){let y=o+p*.436;n(y,a+.808,f+.168*u,.086,.532,.125,Oi),p%4===0&&n(y,a+.236,f,.397,.507,.48,Oi)}let l=uc,d=On(l);s(l,d,2.633*u,.811,.364,kn,.243),s(l,d+.731,2.633*u,4.239,.163,er,.108),s(l,d+4.872,2.633*u,.506,.192,wt,.024),r([l,d+4.59,1.81*u],[l,d+4.59,4.531*u],.127,Oi,.119,4),r([l,d+3.669,2.633*u],[l,d+4.59,3.671*u],.083,er,.086,4)}function c(u,f,l,d,p,y){let m=(v,w,_,S=0)=>{let M=u*_,g=M*w,b=[M,g,-M,-g][v],A=[g,-M,-g,M][v],T=_**3*(w*w*.24+.76*w**4);return[o+b,a+f+l*(1-_)**2+d*T+S,A]},x=p?9:7;for(let v=0;v<4;v++){for(let M=0;M<x;M++){let g=p?.016:.299,b=g+(1-g)*M/x,A=g+(1-g)*(M+1)/x;for(let T=0;T<y;T++){let E=-1+T*2/y,I=E+2/y;t(m(v,E,b),m(v,I,b),m(v,I,A),m(v,E,A),jo(Ey,.866+.213*h())),e.square(m(v,E,b,-.247),m(v,I,b,-.247),m(v,I,A,-.247),m(v,E,A,-.247),er);for(let R of[-1,1]){let C=.247/y*R;e.square(m(v,E+C,b),m(v,E,b,.103*b),m(v,E,A,.103*A),m(v,E+C,A),ap)}M===x-1&&(t(m(v,E,1,-.247),m(v,I,1,-.247),m(v,I,1),m(v,E,1),ki),e.rod(m(v,E,1,-.111),m(v,E,1.013,-.111),.102,ap,.088),e.rod(m(v,E,1.013,-.111),m(v,E,1.016,-.111),.044,wt,.044),r(m(v,E,1,-.238),m(v,I,1,-.238),.047,wt,.047,4))}r(m(v,1,b,.071),m(v,1,A,.071),.174,ki,.175),e.rod(m(v,1,b,.235),m(v,1,A,.235),.06,wt,.06,6)}for(let M=0;M<=6;M++){let g=M/3-1;for(let b=0;b<3;b++){let A=.54+.153*b;r(m(v,g,A,-.291),m(v,g,A+.153,-.291),.098,Oi,.085,4)}}let w=m(v,1,1,.071),_=m(v,1,1.059,.212),S=m(v,1,1.097,.678);if(r(w,_,.177,ki,.17),r(_,S,.164,ki,.019),e.rod(m(v,1,1,.257),m(v,1,1.061,.36),.068,wt,.051),e.rod(m(v,1,1.061,.36),S,.049,wt,.033),!p){let[M,g,b]=m(v,1,.987,-.24);e.post(M,g-.37,b,.38,.019,wt),e.post(M,g-.72,b,.39,.193,wt,.067),e.post(M,g-.719,b,.093,.235,ki,.176),e.post(M,g-.891,b,.22,.032,wt),e.post(M,g-1.252,b,.36,.015,Qo,.075,6)}}}c(5.365,4.986,3.08,1.173,!1,31),c(3.648,7.353,2.237,.862,!0,23);for(let[u,f,l,d,p]of[[9.196,.264,.611,.421,ki],[9.46,.191,.421,.371,wt],[9.651,.273,.41,.48,Qo],[9.924,.361,.48,.121,wt],[10.261,.322,.124,.205,ki],[10.577,.86,.159,.018,wt]])s(o,a+u,0,f,l,p,d,12)}function Dy(){let i=lp(),e=lp();Iy(i,e),Ly(i,e);for(let t of Kh)Py(i,e,...t);return[i.finish(),e.finish()]}function hp(i,e){let t=new He({uniforms:e,vertexShader:Ty,fragmentShader:Ay,side:rt}),[n,s]=Dy().map(o=>{let a=Ts(new Ve(o,t));return a.rotation.y=-Hr,a.name="\u6843\u6EAA\u6E21",a.position.set(as,0,ls),i.add(a),a}),r=op(i,e);return o=>{let a=o.position,h=(a.x-as)**2+(a.z-ls)**2+a.y**2;r.visible=h<534**2&&e.climate.value.x<.16,s.visible=h<320**2,n.visible=h<3180**2}}var Qh=new WeakMap;function Ny(i){if(Qh.has(i))return Qh.get(i);let e=new Set,t=new Ai,n=new je,s=i.onBeforeRender;return i.onBeforeRender=function(r,o,a,h){s.call(this,r,o,a,h),t.setFromProjectionMatrix(n.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(let c of e)c(a,t)},Qh.set(i,e),e}function Cs(i,e,t){let n=Ny(i),s=[],r=!0;function o(a,h){if(!a.layers.test(e.layers))return;for(let u of s){let f=h.intersectsBox(u.box);f!==u.shown&&(u.shown=f,r=!0)}if(!r)return;r=!1;let c=0;for(let u of s)u.shown&&(t.array.set(u.points,c),c+=u.points.length);e.geometry.instanceCount=c/t.stride,e.visible=c>0,c&&(t.clearUpdateRanges(),t.addUpdateRange(0,c),t.needsUpdate=!0)}return n.add(o),{reset(){return r=!0,s.length=0,s},dispose(){n.delete(o),s.length=0}}}var ea=[{x:252,z:-1656,inward:1,width:9.2,origin:1.4,steps:[[0,12,43],[20,32,84],[40,52,127]],rise:6.4},{x:-2616,z:-1616,inward:-1,width:13.9,origin:-1.3,steps:[[0,16,96],[24,40,159],[52,68,218]],rise:12.6}];var{sin:Bi,cos:ta}=Math,Rs=(i,e)=>i.z+i.width*(.27*Bi(e*.088+i.origin)+.14*Bi(e*.168+i.origin)),dc=(i,e)=>i.width*(.902+.119*ta(e*.203-i.origin)+.077*Bi(e*.42));function qr(i,e,t=1){for(let n of ea){if(Math.abs(e-n.z)>40+t)continue;let s=(i-n.x)*n.inward;if(!(s<-9-t||s>n.steps.at(-1)[1]+36+t)&&Math.abs(e-Rs(n,s))<dc(n,s)+t)return!0}return!1}function Uy(){let e=new Uint8Array(65536),t=ct(32881),n=[4,8,16,32,64,128].map(r=>{let o=Float32Array.from({length:r*r},()=>t()-.5),a=(h,c)=>o[h%r+r*(c%r)];return(h,c)=>{let u=h*r/256,f=c*r/256,l=Math.floor(u),d=Math.floor(f),p=oe(0,1,u-l),y=oe(0,1,f-d);return(a(l,d)*(1-p)+a(l+1,d)*p)*(1-y)+(a(l,d+1)*(1-p)+a(l+1,d+1)*p)*y}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=.5;for(let h=0;h<6;h++)a+=n[h](o,r)*.723*.793**h;e[o+r*256]=Math.min(255,Math.max(0,a*255))}let s=new Rt(e,256,256,fn);return s.wrapS=s.wrapT=Ut,s.generateMipmaps=!0,s.minFilter=zt,s.magFilter=it,s.needsUpdate=!0,s}var up=(i,e)=>.68*Bi(i*8+e)+.43*ta(i*18.6-e)+1.05*Bi(e*.4+3.4*i);function zy(i){let e=[],t=[],n=[],s=[],r=(a,h,c)=>{let u=e.length/3;for(let f=0;f<=h;f++)for(let l=0;l<=a;l++){let d=l/a*2-1,p=f/h,[y,m,x,v,w,_,S,M]=c(d,p);if(e.push(i.x+y*i.inward,m,x),t.push(d,p,v,w),n.push(_,S,M,i.inward),l<a&&f<h){let g=u+l+(a+1)*f,b=g+a+1;s.push(g,b,g+1,g+1,b,b+1)}}};for(let a=0;a<i.steps.length;a++){let[h,c,u]=i.steps[a],f=a?i.steps[a-1][2]+.94:0,l=a===i.steps.length-1,d=l?c+38:i.steps[a+1][0],p=u-f,y=a*.43+i.origin*.86;r(60,30,(m,x)=>{let v=d+(c-d-.47)*x+up(m,y)*x,w=Rs(i,v)+m*dc(i,v)*1.16,_=u+(l?i.rise:1)*(1-x)+.272*Bi(7*m+x*11)+.197*ta(m*13.4-x*8);return[v,_,w,1,(d-c)*.23,l?0:1,y,0]});for(let m=0;m<3;m++)r(95,53,(x,v)=>{let w=x*11+y+.35*m,_=.44*Bi(w*2.15)+.55*ta(w*1.454)+.33*Bi(w*4.419),S=(1+.021*m)*(1+.03*v+.124*v*v),M=c+up(x,y)*(1-.43*v)-v*(c-h+1.53+m*1.67+_*1.083),g=Rs(i,c)+(Rs(i,h)-Rs(i,c))*v+dc(i,c)*x*S+.53*Bi(v*6.8+w)*v,b=u-(p+1.2)*v*v+.278*Bi(7*x+(1-v)*11)+.192*ta(x*13.4-8);return[M,b,g,m===0?0:2,Math.sqrt(2*p/9.81),1-m*.224,y+m*.193,_]});a===0&&r(69,33,(m,x)=>[h+4-x*36,.021,Rs(i,h)+m*i.width*1.86,3,1,1,y,0])}let o=new ht;return o.setAttribute("position",new qe(e,3)),o.setAttribute("channel",new qe(t,4)),o.setAttribute("flow",new qe(n,4)),o.setIndex(s),o.computeBoundingSphere(),o}var Oy=`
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
`,ky=`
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
`;function fp(i,e){let t=new He({uniforms:{...i.userData.weather,tm:e.tm,weather:e.weather,foamMap:{value:Uy()}},vertexShader:Oy,fragmentShader:ky,side:rt,transparent:!0,depthWrite:!1,forceSinglePass:!0});for(let n of ea){let s=new Ve(zy(n),t);s.name="\u98DE\u7011",s.renderOrder=5,i.add(s),By(i,n,t.uniforms)}}function dp(i,e,t,n,s){for(let r of ea){if(Math.abs(t-r.z)>n+40||Math.abs(e-r.x)>n+101)continue;let o=ct(442905);for(let a=0;a<r.steps.length;a++){let[h,c,u]=r.steps[a],f=a?r.steps[a-1][2]+.9:0;for(let l=0;l<175;l++){let d=o(),p=o()<.5?1:-1,y,m,x,v=.67+o()**1.45*2.93;d<.345?(x=(.735+.729*o())*p,y=c-2.8+o()*6.1,m=u-v*(.24+.66*o())):d<.81?(x=(.881+.614*o())*p,y=h+(c-h)*o(),m=f+(u-f)*((y-h)/(c-h))**1.15):(x=(.23+1.25*o())*p,y=h-2-7*o(),m=f-v*(.51+.45*o()));let w=r.x+y*r.inward,_=Rs(r,y)+x*dc(r,y),S=.92+.876*o(),M=.64+.775*o(),g=.5+.42*o(),b=o(),A=o()*.81;if(w<e||_<t||w>=e+n||_>=t+n)continue;let T=i.height(w,_);if(m-T>v*.48)continue;let E=d<.81?v*1.01:0,I=Math.min(m-.382*v,T-.13*v);s.push(w+E*r.inward,I,_,b,S*v*1.19,M*v,g*v*1.41,A*.63),d<.81&&v>1.6&&s.push(w+(E+v*.24)*r.inward,I-M*v,_,A,S*v*1.075,M*v*1.56,g*v*1.62,b*.26)}}}}function By(i,e,t){let n=new Zt,s=new Mt(1,1);n.setAttribute("position",s.attributes.position),n.setIndex(s.index);let r=[],o=ct(7331);for(let c=0;c<e.steps.length;c++){let u=e.steps[c][0],f=c?e.steps[c-1][2]+1.15:.35;for(let l=0;l<62;l++)r.push(e.x+e.inward*(u-2-o()*2),f,Rs(e,u)+(o()-.5)*e.width*1.98,o())}n.setAttribute("base",new vi(new Float32Array(r),4)),n.instanceCount=r.length/4;let a=new He({uniforms:t,side:rt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
     }`}),h=new Ve(n,a);n.boundingSphere=new qn(new k(e.x,98,e.z),195),h.renderOrder=6,i.add(h)}function pp(i){let e=0;for(let t of ea){let n=Math.hypot(i.x-t.x-t.inward*22,i.z-t.z,.76*(i.y-55));e=Math.max(e,1-oe(8,198,n))}return e}var Vy=`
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
`,Gy=`
${li}
${zn}
${Mn}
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
`,eu=[[224,12,1224,2,18200],[80,12,389,1,17300],[32,14,152,1,14300],[12,16,52,1,18600]];function Hy(i,e,t,n){let[s,r]=eu[e],o=ct(Math.imul(t,1748741)^Math.imul(n,531149)^Math.imul(71372,e+1)),a=[],{height:h}=i;for(let c=0;c<r*r;c++){let u=(t+(c%r+o())/r)*s,f=(n+(Math.floor(c/r)+o())/r)*s,l=h(u,f);if(l<-1.08||l>794)continue;let d=i.slope(u,f),p=1-oe(.6,4.8,l),y=.5+.26*Math.sin(u*.117+f*.158)+.24*Math.sin(f*.051-u*.037),m=oe(.373,1.09,d),x=oe(.119,.674,d),v=e===0,w=oe(.65,1.68,d),_=v?m*(.39+.731*y):e===1?(.327*x+.34*p)*(.38+.71*y)*(1-.97*m):e===2?(.21*x+.5*p+.012)*(1-.91*m)*(.38+1.04*y):(.1+.65*p+.15*x)*(.2+1.17*y)*(1-.9*m);if(o()>_)continue;let S=v?(5.7+9.89*o())*(.58+.51*m+.215*w):e===1?(.63+2.449*o())*(.52+.53*x+.291*w):e===2?.12+.54*o()**1.6:.021+.133*o()**1.5,M=Math.atan2(h(u,f+3)-h(u,f-3),h(u+3,f)-h(u-3,f)),g=1+Math.floor(3.1*o());for(let b=0;b<g;b++){let A=S*1.46*b,T=M+1.574+(o()-.5)*1.47,E=u+A*Math.cos(T),I=f+A*Math.sin(T),R=h(E,I),C=S*(b===0?1:.311+.62*o())*(v?.39+.61*oe(3,45,R):1),D=C*(v?.367+.349*o():.4+.392*o()+m*.14),F=C*(v?.61+.34*o():.537+.486*o()),z=C*(v?.871+1.11*o():.823+.673*o());!v&&e>0&&i.slope(E,I)>.95+o()*.16||qr(E,I,C*.29)||Jo(E,I,C*.58)||a.push(E,R-D*(v?.41+.29*o():.26+.43*o()),I,o(),F,D,z,M+(o()-.5)*(v?.63:1.3))}}return e===1&&dp(i,t*s,n*s,s,a),new Float32Array(a)}function Wy(i,e){let t=[];for(let n=0;n<i.length;n+=256){let s=i.subarray(n,n+256),r=new sn,{min:o,max:a}=r;for(let h=0;h<s.length;h+=8){let c=s[h],u=s[h+1],f=s[h+2],l=1.94*Math.max(s[h+4],s[h+6])+.14,d=3.21*s[h+5]+(e===0?3.8*l:.05);o.x=Math.min(o.x,c-l),a.x=Math.max(a.x,c+l),o.y=Math.min(o.y,u-d),a.y=Math.max(a.y,u+d),o.z=Math.min(o.z,f-l),a.z=Math.max(a.z,f+l)}t.push({box:r,points:s,shown:!1})}return t}function Xy(i,e,t,n,s){let[r,,o,a,h]=eu[n],c=new bo(1,a),u=c.attributes.position;for(let S=0;S<u.count;S++){let M=u.getX(S),g=u.getY(S),b=u.getZ(S),A=n===0?5.9:4,E=1+(1/Math.pow(Math.abs(M)**A+Math.abs(g)**A+Math.abs(b)**A,1/A)-1)*(n===3?.44:n===0?.882:.698);u.setXYZ(S,M*E,g*E,b*E)}c.computeVertexNormals();let f=new Zt;f.setAttribute("position",u),f.setAttribute("normal",c.attributes.normal);let l=new An(new Float32Array(h*8),8);l.setUsage(ns),f.setAttribute("site",new Vt(l,4,0)),f.setAttribute("axis",new Vt(l,4,4));let d={value:1},p=new He({defines:n===0?{OUTCROP:1}:{},uniforms:{...t,reach:d},vertexShader:Vy,fragmentShader:n===0?s:Gy}),y=Ts(new Ve(f,p));y.name="\u5CA9\u5C42"+n,y.frustumCulled=!1,y.visible=!1,i.add(y);let m=new Map,x=-1,v=Cs(i,y,l),w=new k(2e6,2e6,2e6);function _(S,M){let g=S.position,b=Math.min(r*.46,o*.061);if(x===M&&g.distanceToSquared(w)<b**2)return;let{x:A,y:T,z:E}=w.copy(g);x=M;let I=d.value=o*[.53,.87,1.147][M],R=Math.ceil(I/r)+1,C=Math.floor(A/r),D=Math.floor(E/r),F=[];for(let N=D-R;N<=D+R;N++)for(let O=C-R;O<=C+R;O++){let W=(O+.5)*r,j=(N+.5)*r;if((W-A)**2+(j-E)**2>(I+r*.87)**2)continue;let te=e.height(W,j),Y=(W-A)**2+(j-E)**2+(te-T)**2;if(Y>(I+r*2.31)**2)continue;let se=O+":"+N,le=m.get(se);if(!le){let ue=Hy(e,n,O,N);le={i:O,j:N,array:ue,rows:Wy(ue,n)},m.set(se,le)}F.push({batch:le,d2:Y})}F.sort((N,O)=>N.d2-O.d2);let z=v.reset(),B=0;for(let{batch:N}of F){if(B+N.array.length>l.array.length)break;z.push(...N.rows),B+=N.array.length}for(let[N,O]of m)(Math.abs(O.i-C)>R+1||Math.abs(O.j-D)>R+1)&&m.delete(N)}return _}function mp(i,e,t,n){let s=eu.map((r,o)=>Xy(i,e,t,o,n));i.userData.strata=(r,o)=>s.forEach(a=>a(r,o))}var pc=`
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
`;var Is=`
uniform vec4 surgeOrigin;
vec3 surge(vec3 point){
  float t=surgeOrigin.w;
  if(t<.0||t>1.27)return vec3(0.);
  vec3 offset=point-surgeOrigin.xyz;
  float range=length(offset.xz);
  float edge=range-(.78+30.*t-8.*t*t);
  float ripple=(exp(-edge*edge/(.886+4.*t))+.33*exp(-pow(abs(edge+2.)/(.67+t),2.)));
  float power=ripple*(1.-smoothstep(.016,1.21,t))*(1.-smoothstep(2.3,11.2,abs(offset.y)));
  return vec3(offset.xz/max(.117,range)*power,power);
}
`;function tu(i,e,t,n,s,r){let o=i.height(e,n),a=Math.max(0,-o),h=i.flower(e,n),c=t-Math.max(0,o),f=oe(6,68,s)*(.65+r*.35)*(1-oe(2.31+1.48*r,7.16+6.12*r,c)),l=oe(.028,.81,a),d=oe(.32,1.39,o)*oe(.024,.43,h);return{bed:o,above:c,force:f,wet:l,petal:d}}function gp(i,e){let t=Array.from({length:7},()=>new $e(0,-100,0,0)),n=new $e(0,-100,0,-1),s=new k,r=new k,o=new k,a=ct(920156),h=-1,c=-1,u=-10,f=-1,l=-1,d=[0,0],p=1/16;function y(x,v,w,_,S,M=!1){let{bed:g,force:b,wet:A,petal:T,above:E}=tu(i,x.x,x.y,x.z,v,w);if(b<.003||E<-.1)return;let I=A>.025;if(!I&&g<.36)return;let R=+I,C=I?A*(19.35+21.2*w):T*(7.43+4.38*w)+.702;d[R]+=S*b*C;let D=Math.floor(d[R]);d[R]-=D;let F=i.flowerHue(x.x,x.z),z=i.shade(x.x,x.z);for(let B=0;B<D;B++){let N=a()<.5?1:-1,O=N*(.18+a()**1.29*(M?4.56:I?1.283:1.897)),W=o.x,j=o.z;if(M){let H=a()*Math.PI*2;W=Math.cos(H),j=Math.sin(H)}let te=M?.63+a()*3.12:a()-.5,Y=x.x+W*te-j*O,se=x.z+j*te+W*O,le=i.height(Y,se);if(I?le>-.04:le<.19)continue;let ue=I?.047+a()*.14:le+.18+a()*.394,ce=T<.058||a()>.47+.536*T,be=We(x.y-ue,0,5.4);e(I,Y,ue,se,_,W,j,M?29:v,b,N,a(),M?-1:be,ce?-1:F,z)}}function m(x,v,w,_,S){let M=x-h,g=s.distanceTo(v),b=S?.transit??0,A=b!==l||M<0||M>.195||!isFinite(g)||g>4.3+M*367,T=Math.hypot(w.x,w.z),E=oe(1.3,41,T)*(.67+.33*_);if(A){s.copy(v),l=b;for(let I of t)I.set(v.x,v.y,v.z,0);n.set(0,-100,0,-1),u=-10,f=S?.launches??0,c=x,d.fill(0)}else if(M>0){if(o.set(v.x-s.x,0,v.z-s.z).normalize(),o.lengthSq()<.01&&o.set(1,0,0),S&&S.launches!==f&&S.burst<.18){u=x-S.burst,f=S.launches;let R=S.launchPoint;n.set(R.x,R.y,R.z,x-u),y(R,107,1,u,14.6,!0)}let I=Math.ceil(g/.81);if(T>6)for(let R=0;R<I;R++){let C=(R+.5)/I;r.lerpVectors(s,v,C),y(r,T,_,h+C*M,g/I)}for(;x-c>=p;){c+=p;for(let C=t.length-1;C>=2;C--)t[C].copy(t[C-1]);let R=We((c-h)/M);r.lerpVectors(s,v,R),t[1].set(r.x,r.y,r.z,t[0].w+(E-t[0].w)*R)}}return n.w=x-u,t[0].set(v.x,v.y,v.z,E),h=x,s.copy(v),A}return{advance:m,path:t,surge:n}}var qy=`
attribute vec4 root,travel,info,dye;
uniform float windTime;
varying vec4 vPaint;
varying vec3 vNormal,vWorld;
varying vec2 vDrop;
varying float age;
mat2 turn(float a){
  vec2 d=vec2(cos(a),sin(a));
  return mat2(d.x,d.y,-d.y,d.x);
}
void main(){
  float t=windTime-root.w;
  float r=info.y,k=info.z;
  float span=dye.w;
  if(t<.0||t>=span){gl_Position=vec4(2.,2.,2.,1.);return;}
  age=t/span;
  float force=travel.w,velocity=travel.z;
  vec2 dir=travel.xy,right=vec2(-dir.y,dir.x)*info.x;
  bool ring=info.w<.0;
  float lift=max(0.,info.w);
  float pace=smoothstep(15.,205.,velocity);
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
  vec3 p=root.xyz;
  p.xz+=dir*along+right*lateral;
  p.y+=climb;
  vec3 normalLocal=normal;
  vec3 offset=position;
  vec3 eye=cameraPosition-p;
  float near=smoothstep(.85,3.07,length(eye));
  size*=near*(1.-smoothstep(.62,.995,age))*smoothstep(.0,.016,t);
  #ifdef SPRAY
    if(p.y<-.026){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 forward=normalize(vec3(dir.x,0.,dir.y)+vec3(.0,.061,.0));
    vec3 lateralAxis=vec3(right.x,.0,right.y);
    vec3 unit=vec3(0.,1.,0.);
    float stretch=1.+pace*e*(2.22+2.49*k);
    vec3 streak=normalize(forward+unit*(.17-.441*cos(angle)*e)+lateralAxis*.592*sin(angle));
    vec3 aim=normalize(eye);
    vec3 x=normalize(cross(aim,streak)+vec3(.00001));
    vec3 y=cross(aim,x);
    float edge=1.-abs(dot(aim,streak));
    vDrop=position.xy;
    offset=x*position.x+y*position.y*mix(1.,stretch,.23+.77*edge);
    normalLocal=normalize(aim*.71+x*position.x+y*position.y);
  #else
    vDrop=vec2(0.);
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
`,Yy=`
${yi}
varying vec4 vPaint;
varying vec3 vNormal,vWorld;
varying vec2 vDrop;
varying float age;
void main(){
  vec3 view=normalize(cameraPosition-vWorld);
  vec3 n=normalize(vNormal);
  float v=abs(dot(view,n));
  float turn=abs(dot(n,uSun));
  float flash=pow(max(.0,dot(normalize(view+uSun),n)),17.);
  #ifdef SPRAY
    float len=dot(vDrop,vDrop);
    if(len>1.)discard;
    float rim=smoothstep(.115,.738,len);
    vec3 drop=mix(vec3(.113,.373,.579),vec3(.83,1.013,1.21),rim*.589+.63*turn);
    drop=drop*(.62*skyFill+.54*keyLight)+vec3(.068,.187,.353)*(1.-age);
    drop+=flash*(vec3(.23,.35,.51)+2.05*keyLight);
    gl_FragColor=vec4(drop,(.411+.17*rim+.134*turn)*(1.-smoothstep(.061,1.,len))*vPaint.w);
  #else
    vec3 light=skyFill*.581+vec3(.201,.186,.167)+keyLight*(.42+.515*turn);
    gl_FragColor=vec4(vPaint.rgb*light+keyLight*flash*.156,1.);
  #endif
}
`;function Zy(){let i=[-.51,.06,.018,-.26,.137,-.292,.13,.12,-.28,.469,.028,-.153,.387,-.051,0,.505,.059,.166,.16,.178,.316,-.261,.14,.242,-.127,-.107,0],e=new ht;return e.setAttribute("position",new qe(i,3)),e.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]),e.computeVertexNormals(),e}function xp(i,e,t,n){let s=t?new Mt(2,2):Zy(),r=new Zt;r.setIndex(s.index);for(let l of["position","normal"])r.setAttribute(l,s.attributes[l]);let o=new An(new Float32Array(n*16),16);o.setUsage(ns);for(let[l,d]of["root","travel","info","dye"].entries())r.setAttribute(d,new Vt(o,4,l*4));let a=new He({uniforms:e,defines:t?{SPRAY:1}:{},vertexShader:qy,fragmentShader:Yy,side:t?Ei:rt,transparent:t,depthWrite:!t,forceSinglePass:!0}),h=new Ve(r,a);h.name=t?"\u5377\u6D6A \xB7 \u98DE\u6CAB":"\u5377\u82B1 \xB7 \u82B1\u74E3",h.frustumCulled=!1,h.visible=!1,t&&(h.renderOrder=9),i.add(h);let c=0,u=-1,f=!1;return{mesh:h,put(l,d){u=Math.max(u,l+d),f=!0;let p=c++%n;return o.array.subarray(16*p,16*p+16)},upload(l){if(l>u){c=0,h.visible=!1,r.instanceCount=0;return}h.visible=c>0,r.instanceCount=Math.min(c,n),f&&(o.needsUpdate=!0),f=!1},reset(){u=-1,c=0,h.visible=!1,r.instanceCount=0},dispose(){i.remove(h),a.dispose(),r.dispose()}}}function vp(i,e){let t=xp(i,e,!1,2480),n=xp(i,e,!0,7216),s=ct(412350),r=[16773343,16735628,16267369,16757276,11105535,16776189,16750521,8827213,11979347].map(a=>new Ne(a));function o(a,h,c,u,f,l,d,p,y,m,x,v,w,_){let S=a?.413+.347*s():.924+.622*s(),M=(a?n:t).put(f,S),g=w<0?7+(s()>.5):s()<.416?Math.floor(7*s()):w<.28?4:w<.59?1:w<.75?5:3,b=r[g],A=(.71+.721*s())*(.46+.54*_);M.set([h,c,u,f,l,d,p,y,m,x,s(),v,b.r*A,b.g*A,b.b*A,S])}return{petals:t,drops:n,emit:o,reset(){n.reset(),t.reset()},update(a){t.upload(a),n.upload(a)},dispose(){t.dispose(),n.dispose()}}}var $y=`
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
 float edge=(1.-smoothstep(.321,.978,s))*smoothstep(.0,.097,s);
 float roll=h*(1.677+.759*edge);
 float pulse=sin(dot(mark.xy,vec2(.617,1.32))+windTime*6.51+position.z*.76);
 float froth=sin(dot(mark.xy,vec2(1.591,3.65))+windTime*3.7);
 float lift=force*(.014+edge*(.87+.14*pulse+.141*froth+.083*sin(mark.x*7.671-mark.y*6.317)));
 float reach=.314+force*(.169+1.14*sqrt(s)+s*1.748)+.19*edge*pulse;
 vec2 off=mark.xy+side*(reach+lift*(sin(roll)*1.216-.49*h*h));
 off+=dir*lift*(.66*h*h+.07*froth);
 float y=-.094+lift*((1.-cos(roll))*.673+.579*h);
 here=vec3(off.x,y,off.y);
 vec4 mv=viewMatrix*vec4(here,1.);
 packet=vec4(s,h,force*edge,smoothstep(.285,1.641,-mv.z));
 gl_Position=projectionMatrix*mv;
}
`,Jy=`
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
 float holes=smoothstep(.018,.493,flow-.58*f+.12);
 float foam=smoothstep(.23,1.04,flow*.93+f*.47+.2*abs(n.x));
 float alpha=(.105+.47*foam)*clamp(k*1.29,.0,.951)*holes;
 alpha*=packet.w*(1.-smoothstep(.58,.993,f))*(.33+.67*smoothstep(.0,.119,here.y));
 if(alpha<.011)discard;
 float spec=pow(abs(dot(n,normalize(uSun+view))),24.);
 float rim=pow(1.-abs(dot(n,view)),2.);
 vec3 col=mix(vec3(.017,.145,.249),vec3(.59,.813,.895),foam);
 col=col*(.62*skyFill+keyLight*.43)+vec3(.031,.163,.313)*(.53+rim);
 col+=.491*spec*keyLight;
 gl_FragColor=vec4(col,alpha);
}
`;function Ky(){let i=[],e=[],t=[];for(let o of[-1,1])for(let a=0;a<=90;a++)for(let h=0;h<=14;h++){let c=i.length/3;i.push(0,0,o),e.push(a/90,h/14),a*h&&t.push(c-1,c-14-2,c-14-1,c,c-1,c-14-1)}let r=new ht;return r.setAttribute("position",new qe(i,3)),r.setAttribute("uv",new qe(e,2)),r.setIndex(t),r}function yp(i,e,t){let n=Array.from({length:33},()=>new $e),s=new He({uniforms:{...t,sprayPath:{value:n}},vertexShader:$y,fragmentShader:Jy,side:rt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),r=new Ve(Ky(),s);r.name="\u5377\u6D6A \xB7 \u6D6A\u950B",r.visible=!1,r.frustumCulled=!1,r.renderOrder=8,i.add(r);let o=Array.from({length:56},()=>new $e),a=-1,h=0,c=f=>o[(h+f)%o.length];function u(f,l,d,p,y){let m=Math.hypot(d.x,d.z),x=Zn.smoothstep,v=(1-x(l.y,1.36,8.2+p*3.3))*x(m,16,143)*(.59+.47*p),w=1-x(e.height(l.x,l.z),-.79,.061);if(y)for(let M of o)M.set(l.x,l.z,0,f);if(a!==f&&(h=(h+o.length-1)%o.length,a=f),c(0).set(l.x,l.z,w*v,f),m<12||v<.014||!w){r.visible=!1;return}let _=1,S=Math.min(.312,27/m);for(let M=0;M<n.length;M++){let g=S*M/(n.length-1),b=f-g;for(;_<o.length-1&&c(_).w>b;)_++;let A=c(_-1),T=c(_),E=Zn.clamp((A.w-b)/Math.max(1e-5,A.w-T.w),0,1),I=n[M].lerpVectors(A,T,E);I.w=g,(b<T.w-.001||e.height(I.x,I.y)>.08)&&(I.z=0)}r.visible=!0}return{mesh:r,update:u,dispose(){i.remove(r),r.geometry.dispose(),s.dispose()}}}function _p(i,e,t){let n={...i.userData.weather,farmland:t.farmland,windTime:{value:0}},s=vp(i,n),r=yp(i,e,n),o=gp(e,s.emit);return t.surgeOrigin={value:o.surge},{update:(h,c,u,f,l)=>{n.windTime.value=h;let d=o.advance(h,c,u,f,l);d&&s.reset(),s.update(h),r.update(h,c,u,f,d)},clouds:s,effects:[s.petals.mesh,s.drops.mesh,r.mesh],path:o.path,surge:t.surgeOrigin,dispose(){s.dispose(),r.dispose()}}}function Mp(){let t=new Uint8Array(4194304),n=ct(812553),{cos:s,sin:r,PI:o}=Math;for(let h=0;h<t.length;h+=4)t[h+1]=37+n()*52,t[h+2]=n()*116,t[h+3]=146;for(let h=0;h<1860;h++){let c=n()*1024,u=n()*1024,f=.71*r(2*o*(c+u*2)/1024)+.56*s(2*o*(u*5-c*3)/1024),l=n()**2,d=.44+.48*n();for(let p=0;p<21;p++){let y=2.39996*p+n(),m=(n()-.5)*1.53,x=11+n()*24,v=s(y),w=r(y),_=n()*13,S=c+v*_,M=u+w*_,g=.84+1.52*n(),b=.48+.52*n(),A=188*l+66*n(),T=.86+.24*n(),E=s(f),I=r(f);for(let R=0;R<=1;R+=.74/x){let C=R*R*.82,D=120*b*(1.91*R-.73*R*R)+26,F=S+x*(v*R*.76+(d*E-m*w)*C),z=M+x*(w*R*.76+(d*I+m*v)*C),B=g*(.67+.51*r(R*3.8))*(1-R**8),N=Math.ceil(B);for(let O=(z|0)-N;O<=(z|0)+N;O++)for(let W=(F|0)-N;W<=(F|0)+N;W++){let j=W-F,te=O-z;if(j*j+te*te>B*B)continue;let Y=4*((W&1023)+(O&1023)*1024);if(t[Y]>D)continue;let se=j*w-te*v>0?.9:1.07;t[Y]=D,t[Y+1]=Math.min(255,(69+115*R+24*b)*T*se),t[Y+2]=A,t[Y+3]=158+70*R}}}}for(let h=0;h<1024;h++)for(let c=0;c<1024;c++){let u=4*(c+h*1024),f=t[u],l=t[((c-3&1023)+(h-3&1023)*1024)*4];t[u+3]=Math.max(40,t[u+3]-Math.max(0,l-f)*1.23)}let a=new Rt(t,1024,1024,un);return a.generateMipmaps=!0,a.wrapS=a.wrapT=Ut,a.minFilter=zt,a.magFilter=it,a.anisotropy=8,a.needsUpdate=!0,a}var bp=`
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
`;function Sp(){let t=new Uint8Array(1048576),n=ct(82365),s=Math.PI*2,{sqrt:r,cos:o,sin:a}=Math;for(let u=0;u<512*512;u++)t[4*u+3]=74+109*n();function h(u,f,l,d,p,y,m){let x=a(d),v=o(d),w=p>0,_=w?.72+n()*.26:.18+n()*.234,S=w?.827:.7,M=Math.ceil(l+.5);for(let g=(f|0)-M;g<=(f|0)+M;g++)for(let b=(u|0)-M;b<=(u|0)+M;b++){let A=(b-u)/l,T=(g-f)/l,E=A*v+T*x,I=(T*v-A*x)/_,R=E*E+I*I;if(R>1)continue;let C=4*((b&511)+(g&511)*512);if(w){if(R>.462&&R>S+.17*o(p*Math.atan2(E,I)))continue;t[C]=255,t[C+1]=Math.min(255,y*(.887+.113*R+.049*E)),t[C+2]=R<.042?147:m}else t[C+3]=y*(1-.31*R+.092*E)}}for(let u=0;u<18823;u++)h(n()*512,n()*512,2.7+5*n(),s*n(),0,105+144*n(),0);for(let u=0;u<617;u++){let f=n()*512,l=n()*512,d=2.5+15*n(),p=4+Math.floor(21*n()),y=n()<.088;for(let m=0;m<p;m++){let x=d*r(n()),v=s*n();h(f+x*o(v),l+x*a(v),1.39+1.83*n(),v,6+(n()*5|0),186+68*n(),y||n()<.043?255:0)}}let c=new Rt(t,512,512,un);return c.generateMipmaps=!0,c.wrapS=c.wrapT=Ut,c.magFilter=it,c.minFilter=zt,c.anisotropy=4,c.needsUpdate=!0,c}function jy(i=256){let e=new Float32Array(i*i*4),t=new Uint8Array(e.length),n=2*Math.PI,s=61,r=11735468,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s;h++){let c=1.25+.69*(o()+o()-1),u=3+Math.floor(27*o()**1.62),f=Math.round(Math.cos(c)*u),l=Math.round(Math.sin(c)*u),d=o()*n,p=(.6+o()*.62)/Math.hypot(f,l),y=Math.cos(n*f/i),m=Math.sin(n*f/i),x=f*p,v=l*p;for(let w=0;w<i;w++){let _=Math.cos(n*w*l/i+d),S=Math.sin(n*w*l/i+d);for(let M=4*w*i,g=M+i*4;M<g;M+=4){e[M]+=x*_,e[M+1]+=v*_,e[M+2]+=x*S,e[M+3]+=v*S;let b=_*y-S*m;S=_*m+S*y,_=b}}}for(let h=0;h<t.length;h++)t[h]=Math.max(0,Math.min(255,Math.round(e[h]*7.02+127.5)));let a=new Rt(t,i,i,un);return a.wrapS=a.wrapT=Ut,a.generateMipmaps=!0,a.magFilter=it,a.minFilter=zt,a.anisotropy=4,a.needsUpdate=!0,a}var mc=16;function Qy(){let i=Array.from({length:mc},()=>new $e(0,0,0,-4)),e=1/12,t={value:0};return{line:{value:i},live:t,update(n,s,r,o=0){let a=i[0],h=r?Math.hypot(r.x,r.z):0,c=(1-oe(1.61,7.15+o*4.17,s.y))*oe(.34,27,h)*(1+.73*o),u=n-a.w,f=s.x-a.x,l=s.z-a.y;if(u<0||u>.195||f*f+l*l>(3.52+u*372)**2)for(let y of i)y.set(s.x,s.z,0,n);else{let y=i[1].w;for(;n>=y+e;){y+=e;let m=Math.min(1,Math.max(0,(y-a.w)/Math.max(1e-6,u)));for(let x=mc-1;x>1;x--)i[x].copy(i[x-1]);i[1].set(a.x+f*m,a.y+l*m,a.z+(c-a.z)*m,y)}}a.set(s.x,s.z,c,n);let p=0;for(let y of i)p=Math.max(p,y.z);t.value=p}}}function e2(){let i=[0];for(let o=1;o<=112;o++)i.push(o/8);for(let o=1;o<=58;o++)i.push(14+o/8+.0034*o*o);i.push(37,42,51,65,82,121,210,490,1050,2400,5600,11400,18e3);let e=[...i.slice(1).reverse().map(o=>-o),...i],t=e.length,n=new Float32Array(t*t*3),s=new Uint32Array((t-1)*(t-1)*6);for(let o=0,a=0;o<t;o++)for(let h=0;h<t;h++){let c=h+o*t;n[3*c]=e[h],n[3*c+2]=e[o],!(h===t-1||o===t-1)&&(s[a++]=c,s[a++]=c+t,s[a++]=c+1,s[a++]=c+1,s[a++]=c+t,s[a++]=c+t+1)}let r=new ht;return r.setIndex(new qt(s,1)),r.setAttribute("position",new qt(n,3)),r}function wp(i,e,t){let n=e.geometry,s,r=Qy();t.wakeLine=r.line,t.waterEnergy=r.live,t.movingSurface={value:0};let o=new cn,a=new k,h=new je,c=new yt(1,1,{depthTexture:new hn(1,1)});return c.texture.name="Lake \xB7 planar reflection",Object.assign(t,{ripples:{value:jy()},surfaceImage:{value:c.texture},surfaceMatrix:{value:h},reflectionAmount:{value:0}}),i.userData.lake=(u,f,l,d,p)=>{let y=r.live.value>.014&&p>0&&f.position.y<103,m=p>0&&!s;m&&(s=e2()),e.geometry=y||m?s:n,t.movingSurface.value=+y,f.getWorldDirection(a);let x=f.matrixWorld.elements,w=a.y-(Math.abs(x[1])*f.aspect+Math.abs(x[5]))*Math.tan(f.fov*Math.PI/360)/f.zoom>.003?0:1-oe(p===0?280:534,p===0?810:1306,f.position.y);if(t.reflectionAmount.value=w,!w)return;c.texture.type!==l.texture.type&&(c.dispose(),c.texture.type=l.texture.type);let _=Math.min([.39,.576,.735][p],Math.sqrt([218e3,99e4,227e4][p]/(l.width*l.height)));c.setSize(Math.ceil(l.width*_),Math.ceil(l.height*_)),o.position.copy(f.position),o.position.y*=-1,a.y*=-1,o.up.set(0,1,0).applyQuaternion(f.quaternion),o.up.y*=-1,o.lookAt(a.add(o.position)),o.aspect=f.aspect,o.fov=f.fov,o.near=f.near,o.far=f.far,o.zoom=.893,o.updateProjectionMatrix(),o.updateMatrixWorld(),h.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),e.visible=!1,u.autoClear=!0,u.setRenderTarget(c),u.render(i,o),d.composite(u,o,c,!0),e.visible=!0},r.update}var Tp=`
${Is}
uniform vec4 wakeLine[${mc}];
uniform float waterEnergy;
vec4 imprint(vec2 p){
  float nearest=1.e6;
  vec4 result=vec4(0.);
  for(int i=1;i<${mc};i++){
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
 return trail.w*smoothstep(.0,.076-.052*smoothstep(1.,1.63,trail.w),trail.z)*(1.-smoothstep(.177,1.141,trail.z));
}
float front(float gap,float age,float strength,float edge){
 return (gap-.178-age*(4.23+1.14*strength)-smoothstep(1.,1.61,strength)*(.41+1.17*smoothstep(.002,.116,age))+edge*.446)/(.84+1.61*age);
}
`,Ap=Tp+`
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
    vec3 shock=surge(wp);
    wp.y+=shock.z*(.76+.113*cos(11.8*gap))*smoothstep(.0,.61,-high(wp.xz));
    if(strength>.003&&gap<12.){
      float d=max(abs(local.x),abs(local.y));
      float amount=strength*(1.-smoothstep(14.,31.,d))*smoothstep(.013,.47,-high(wp.xz));
      float edge=textureLod(farmland,wp.xz*.214+tm*vec2(.034,-.021),.41).g-.395;
      float k=front(gap,trail.z,trail.w,edge);
      float lifted=exp(-k*k*6.91);
      float second=.37*exp(-pow(abs(k+.728)*3.27,2.));
      float trough=.42*exp(-pow(abs(k+.36)*2.67,2.));
      float furrow=.26*exp(-gap*gap*.374-trail.z*5.);
      wp.y+=amount*(.182+.143*trail.w)*(lifted+second-trough-furrow)*(.86+.28*edge);
    }
  }else{
    wp.xz+=cameraPosition.xz;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,Ep=Tp+Xr+`
${Mn}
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
  vec3 shock=surge(wp);
  s+=transverse*push*.182+shock.xy*.376;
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
  float nearShade=contactShadow(wp,.000157);
  color*=mix(vec3(.486,.614,.728),vec3(1.),nearShade+.46*(1.-nearShade)*fresnel)*shadow();
  color+=lampReflection(wp,v,n,tm);
  // The reflected image already contains aerial perspective.
  gl_FragColor=vec4(mix(air(color,-v,d),color,.81*fresnel*reflectionAmount),1.);
}
`;var t2=["oak","fir","peach","pine","poplar"],ci=3,Gn=t2.length*ci,Ps=6,Zr=3,iu=1.4,{sin:bn,cos:dn,PI:Yr,sqrt:IS,pow:Cp,max:n2,min:nu}=Math,jt=(...i)=>new k(...i),i2=jt(0,1,0),Vn=(i,e,t,n)=>i.clone().add(jt(dn(e)*t,n,bn(e)*t));function s2(i){let e=Math.floor(i/ci),t=i%ci,n=ct(8353+i*149),s=e===1,r=e===2,o=e===3,a=e===4,h=[],c=[],u=(n()-.5)*(s?.052:o?.37:a?.131:.21),f=n()*2*Yr,l=(_,S,M,g,b)=>h.push({a:_,b:S,s:M,e:g,order:b}),d=(_,S,M,g,b,A)=>c.push({o:_,w:S,h:M,az:g,tilt:b,density:A,f:n()}),p=s?.012:o?.021:a?.014:.021;for(let _=0;_<7;_++){let S=_*.898+n()*.4,M=Vn(jt(),S,p*(1.74+n()),.011);l(jt(0,.072,0),M,p*.64,p*.31,1),l(M,Vn(M,S+.13,p*(2.32+n()),-.025),p*.31,.001,2)}if(s){let _=jt(0,-.16,0),S=10+t,M=.152+.047*t;for(let g=0;g<=S;g++){let b=g/S,A=M+b*(.961-M)+.009*bn(g*3.72),T=f+g*2.14,E=Vn(jt(),f,A*A*u,A),I=p*(1-.94*b);l(_,E,I*(g?1.1:1.6),I,0),_=E;let R=5+g%3;for(let C=0;C<R;C++){let D=T+(C+.32*n())*Yr*2/R,F=(.015+(.197+.034*t)*Cp(1-b,.747))*(.61+.514*n())*(.93+.199*dn(2.27*g+t)),z=(.172+.353*n())*F,B=Vn(E,D,F*.54,-z*.78),N=Vn(B,D+.13*n(),F*.594,-z*.09+.022);if(l(E,B,I*.41,.0018,1),l(B,N,.002,4e-4,2),d(B,.067+F*.838,.044+F*.173,D,-.33,.84),d(N,.042+F*.566,.028+F*.147,D,.267,1.11),g<S*.81)for(let O of[-1,1]){let W=D+O*(.63+.32*n()),j=Vn(B,W,F*.326,-z*.44);d(j,F*.67,.029+F*.29,W,-.57,1.01)}}}return d(jt(_.x,.977,_.z),.125,.067,0,1.42,1.16),{wood:h,crown:c}}let y=a?16:o?10:12,m=a?.154:o?.247+t*.064:r?.148:.147+t*.064,x=jt(0,-.16,0),v=Vn(jt(),f,-u*.128,m*.57);l(x,v,1.64*p,p,0),x=v;let w=2*Yr*n();for(let _=0;_<=y;_++){let S=_/y,M=m+((o||a?.938:.873)-m)*S,g=w+.89*S,b=bn(2.5*S+1.3)*(o?.089:.024)+S*u,A=Vn(jt(),g,b,M);A.x+=(n()-.5)*(o?.085:a?.012:.029),A.z+=(n()-.5)*(o?.071:.028);let T=p*(1-.91*S);l(x,A,T*(_===0?1.08:1.16),T,0),x=A;let E=a?3:o?1+(n()>.48):_%3===0?2:1;for(let I=0;I<E;I++){let R=2.39996*_+I*2.93+n()*.61,C=.99-M,D=o?.329:r?.362:a?.104:.332,F=Cp(bn((.19+.805*S)*Yr),.59);D*=r2(t)*(.646+.517*n())*(.198+.802*F),!a&&!o&&(D*=1.096+.192*dn(6.2*S+.6*t)),o&&(D*=.964+.18*bn(3*R));let z=(.143+.311*n())*C+.028;a&&(z=nu(.247,C*.8)),o&&(z=-.033+n()*.113),r&&(z*=.75);let B=Vn(A,R,D*.334,z*.49),N=Vn(B,R+(n()-.5)*.73,D*.347,z*.23+(n()-.51)*.066),O=Vn(N,R+(n()-.5)*.49,D*.31,z*.27),W=nu(T*.79,p*.59);l(A,B,W,W*.74,1),l(B,N,W*.74,W*.418,1),l(N,O,W*.418,W*.153,2);let j=a?3:o?6:5+_%3;for(let te=0;te<j;te++){let Y=te%2?1:-1,se=R+Y*(.53+.926*n()),le=te===0?O:te<3?N:B,ue=D*(.127+.28*n()),ce=Vn(le,se,ue,o?-.006+.056*n():n2(.014,(.981-le.y)*(.071+.245*n())));a&&(ce.y=nu(ce.y,1.01)),l(le,ce,W*.38,W*.097,2);let be=(.081+n()*.094)*(o?1.07:a?.811:r?1.16:1.23)*(.77+F*.23),H=o?.757:a?1.28:r?.93:1.01;d(ce,be,be*H,se,a?.98:o?.102:r?-.068:.37,.98);for(let X=0;X<2;X++){let ae=X?1:-1,Se=se+ae*(.81+.56*n()),Ee=Vn(ce,Se,be*(.203+.31*n()),be*(o?.123:r?-.268:-.054+.338*n()));l(ce,Ee,W*.131,19e-5,3),d(Ee,be*.705,be*H*.678,Se,o?.08:r?-.51:.22,1.07)}}(r||!a&&!o)&&d(Vn(B,R+.67,.078,.071),.197,.181,R,.428,.75)}}return{wood:h,crown:c}}function r2(i){return[.96,1.097,.871][i]}function o2(i){let t=new Float32Array(4913),n=(r,o,a)=>r+17*(o+a*17),s=(r,o,a)=>n(Math.round(8+r*10),Math.round(1+o*11),Math.round(8+a*10));for(let{o:r,w:o,h:a}of i)t[s(r.x,r.y,r.z)]+=o*a*2.7;for(let r=15;r>=0;r--)for(let o=1;o<16;o++)for(let a=1;a<16;a++){let h=n(a,r+1,o);t[h-17]+=.32*t[h]+.141*(t[h-289]+t[h+289]+t[h+1]+t[h-1])}return r=>.54+.46*Math.exp(-1.37*(t[s(r.x,r.y,r.z)+17]||0))}function Rp(i,e=!1){let{wood:t,crown:n}=s2(i),s=ct(88191+i*501),r=o2(n),o=Math.floor(i/ci),a=o===3,h=o===1,c=[],u=[],f=[],l=[],d=[];function p(x,v,w,_,S,M,g,b){c.push(x.x,x.y,x.z),u.push(v.x,v.y,v.z),f.push(S,M,g,b),l.push(w,_)}for(let{a:x,b:v,s:w,e:_,order:S}of t){if(e&&(S>1||w<.0019))continue;let M=v.clone().sub(x).normalize(),g=M.clone().cross(jt(.43,.1,.83)).normalize(),b=g.clone().cross(M).normalize(),A=e?S?3:5:S===0?10:S===1?6:4,T=r(x);for(let E=0;E<=A;E++){let I=c.length/3,R=E/A,C=R*2*Yr,D=g.clone().multiplyScalar(dn(C)).addScaledVector(b,bn(C)),F=.98+.07*bn(C*3)+.036*dn(C*5+x.y*2);p(x.clone().addScaledVector(D,F*w),D,R,x.y,-1,T,0,0),p(v.clone().addScaledVector(D,F*_),D,R,v.y,-1,T,0,0),E<A&&d.push(I,I+1,I+2,I+2,I+1,I+3)}}let y=0;for(let{o:x,w:v,h:w,az:_,tilt:S,density:M,f:g}of n){let b=y++%3;if(e&&b===2)continue;let A=r(x),E=(h?2:a?4:o===2?6:0)+(g<.5?0:1),I=jt(x.x*1.49,(x.y-(a?.62:.71))*1.13+.095,x.z*1.49).normalize(),R=e?2:b===0?4:3,C=.84+.31*g,D=s()*6.283;for(let F=0;F<R;F++){let z=_+(F===0?0:F===1?1.5:F===2?3.32:4.78)+(s()-.5)*.46,B=F===1?(h?.862:a?.54:1.35)+.23*s():F===2?-.44:S+(s()-.5)*.25,N=(e?1.23:1.03)*(.934+.201*s()),O=jt(dn(z)*dn(B),bn(B),bn(z)*dn(B)),W=jt(-bn(z),0,dn(z)).applyAxisAngle(O,.78*(s()-.5)),j=O.clone().cross(W).normalize();j.y<0&&j.negate();let te=c.length/3;for(let[Y,se]of[[0,0],[1,0],[1,1],[0,1]]){let le=(se-.49)*N,ue=(Y-.5)*N,ce=x.clone().addScaledVector(O,le*(h?v:w)).addScaledVector(W,ue*(h?w*1.32:v)),be=I.clone().multiplyScalar(.59).addScaledVector(j,.54).addScaledVector(W,.79*ue).addScaledVector(O,.89*le).addScaledVector(i2,.12).normalize();p(ce,be,Y,se,E,A*C*M,g,D)}d.push(te,te+1,te+2,te+2,te+3,te)}}if(!e){let x=ct(867193+i*589),v=o===2;for(let w=0;w<n.length;w++){let{o:_,w:S,h:M,az:g,tilt:b,f:A}=n[w];if(w%3===2||_.y<.12)continue;let T=r(_),E=g+x()*.92-.46,I=jt(dn(E)*dn(b),bn(b),bn(E)*dn(b)),R=jt(-bn(E),0,dn(E)),C=c.length/3;for(let B=0;B<4;B++){let N=_.clone().addScaledVector(I,(B>>1)*S*.53).addScaledVector(R,(B%2-.5)*.00119);p(N,jt(0,1,0),B%2,B>>1,-1,T,0,0)}d.push(C,C+1,C+2,C+1,C+2,C+3);let D=h||a,F=D?7:5,z=x()*2*Yr;for(let B=0;B<F;B++){let N=E+(B/(F-1)-.5)*(D?1.27:3.2)+.39*x(),O=b*.45+(x()-.49)*(D?.61:1.32),W=(D?.026:.0156)*(.54+.78*x()),j=W*(D?.062:v?.335:.233)*(.76+.52*x()),te=jt(dn(N)*dn(O),bn(O),bn(N)*dn(O)),Y=jt(-bn(N),0,dn(N)).applyAxisAngle(te,(x()-.5)*1.7),se=te.clone().cross(Y).normalize();se.y<0&&se.negate();let le=T*(.726+x()*.55),ue=c.length/3,ce=_.clone().addScaledVector(I,(.23+.3*x())*S),be=(H,X,ae,Se)=>{let Ee=ce.clone().addScaledVector(te,H*W).addScaledVector(Y,j*X).addScaledVector(se,ae*W),Oe=se.clone().addScaledVector(Y,X*.62).addScaledVector(te,(H-.53)*.82).normalize();p(Ee,Oe,X*.49+.5,H,-2,le*Se,A,z)};be(0,0,0,.58),be(.43,-1,.047,.95),be(.54,0,.089,1.13),be(.49,1,.046,.87),be(1,0,-.041,1.07),d.push(ue,ue+1,ue+2,ue,ue+2,ue+3,ue+1,ue+4,ue+2,ue+2,ue+4,ue+3)}}}let m=new ht;for(let[x,v,w]of[["position",c,3],["normal",u,3],["uv",l,2],["detail",f,4]])m.setAttribute(x,new qe(v,w));return m.setIndex(d),m}var su=new WeakMap;function na(i){if(su.has(i))return su.get(i);let e=i.heights,t=new Uint8Array(2304*2304),n=new Rt(t,2304,2304,fn);n.wrapS=n.wrapT=$i,n.minFilter=n.magFilter=it,n.needsUpdate=!0;let s=new Set,r=!1;function o(c,u,f){let l=c+":"+u;if(!s.has(l)){s.add(l);for(let d=0;d<f.length;d+=8){let p=f[d+6]>=Gn,y=f[d+6]/ci|0,m=f[d+3]*.25,x=f[d]*.25+2304*.5,v=f[d+2]*.25+2304*.5,w=f[d+1],_=1/m,S=y===1,M=y===4,g=p?.5:S?.263:M?.235:y===3?.339:.434,b=p?.164:S?.495:M?.649:y===3?.72:.76,A=p?.485:S?.592:M?.544:y===3?.491:.612,T=.092*_+.031,E=1/(g+T),I=1/(A+T),R=(p?116:161+91*f[d+5])*Math.min(1,m*.72),C=Math.ceil(m*.49),D=Math.ceil(m*(p?.74:1.28)),F=Math.max(0,Math.floor(x)-C),z=Math.min(2303,Math.ceil(x)+D),B=Math.max(0,Math.floor(v)-C),N=Math.min(2303,Math.ceil(v)+D);for(let O=B;O<=N;O++){let W=(O-v)*_,j=2304*O;for(let te=F;te<=z;te++){let Y=(te-x)*_,se=.707107*(Y-W)*E;if(Math.abs(se)>1.17)continue;let le=(e[j+te]-w)*.25*_,ue=(.707107*(Y+W)+1.11423*le-b)*I,ce=1-(S?.31:M?.11:.044)*Math.min(.94,Math.max(-1,ue)),be=1-ue*ue-se*se/(ce*ce),H=1-(Y*Y+W*W)*6.4,X=Math.max(be,H*.537);if(X<=0)continue;let ae=R*X*(2-X);t[j+te]<ae&&(t[j+te]=ae)}}}f.length&&(r=!0)}}function a(){r&&(n.needsUpdate=!0,r=!1)}let h={texture:n,paint:o,upload:a,rider:new k(0,-100,0)};return su.set(i,h),h}var gc=`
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
${zn}
vec3 air(vec3 c,vec3 rd,float d){
  vec4 fog=airPath(rd,d,wp.y);
  return mix(c,fog.rgb,fog.a);
}
float shadow(){
  vec3 q=wp-rider;
  vec2 u=(q.xz-q.y*uSun.xz/uSun.y)*vec2(1.5,1.);
  return 1.-.55*exp(-dot(u,u)/(1.+abs(q.y)*.24)-abs(q.y)*.23);
}
`,a2=gc+`
${pc}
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
`,Ip=gc+Mn+Vd+bp+Xr+`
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
`,l2=gc+Ep;function c2(){let i=[],e=[],n=[];for(let r of[.25,128,64,32,16,8,4,2,1,.5]){let o=i.length/3;for(let a=-128;a<=128;a++)for(let h=-128;h<=128;h++){let c=i.length/3;if(i.push(h*r,r,a*r),a===128||h===128||r!==.25&&h>=-128/2&&h<128/2&&a>=-128/2&&a<128/2)continue;let u=c+256+1;e.push(c,u,c+1,c+1,u,u+1)}r<=8&&r>.25&&n.unshift(e.length)}let s=new ht;return s.userData.indices=n,s.setAttribute("position",new qe(i,3)),s.setIndex(e),s}function Pp(i,e){let t=(f,l=!1)=>{let d=new Bt(e.assets[f+".webp"]);return d.flipY=!1,d.wrapS=d.wrapT=l?$i:Ut,d.anisotropy=8,d.needsUpdate=!0,d},n=new Rt(e.heights,2304,2304,fn,Nn);n.magFilter=n.minFilter=it,n.wrapS=n.wrapT=$i,n.needsUpdate=!0,i.userData.relief=n;let s={baseScale:1,uTreeRange:1,petalMap:Sp(),turfLayer:Mp(),relief:n,treeCover:na(e).texture,weather:t("sun",!0),biome:t("biomes",!0),basin:t("basin",!0),cliff:t("rock_face_04diff"),stone:t("rock_face_04nor_gl"),farmland:t("aerial_grass_rockdiff"),pebble:t("aerial_grass_rocknor_gl"),meadow:t("leafy_grassdiff"),grass:t("leafy_grassnor_gl"),rider:na(e).rider,tm:0,power:0},r=Object.fromEntries(Object.entries(s).map(([f,l])=>[f,{value:l}]));Object.assign(r,Br(i).uniforms,Bd(i),i.userData.weather);let o=i.userData.wind=_p(i,e,r),a=new Ve(c2(),new He({uniforms:r,vertexShader:a2,fragmentShader:Ip}));a.frustumCulled=!1;let h=hp(i,r);i.userData.clipmap=(f,l)=>{h(f);let d=Math.abs(f.position.y),p=Math.max(l===0?2:0,d>143?4:d>72?3:d>36?2:d>16?1:0);r.uTreeRange.value=[2440,3920,4820][l],r.baseScale.value=1<<p,a.geometry.setDrawRange(0,a.geometry.userData.indices[p])};let c=new Ve(new Mt(35e3,35e3,20,20).rotateX(-Math.PI/2),new He({uniforms:r,vertexShader:gc+Ap,fragmentShader:l2}));c.frustumCulled=!1,i.add(a,c);let u=wp(i,c,r);return fp(i,r),mp(i,e,r,Ip),(f,l,d,p,y)=>{o.update(f,l,p,d,y),u(f,l,p,d),r.tm.value=f,r.rider.value.copy(l),r.power.value=d}}var h2=`
${li}
${zn}
attribute vec4 root,variant;
uniform float uTime,uFar,uNear,uSolid,uCaster;
uniform vec4 uShadowRegion;
varying vec2 st;
varying vec4 tree,part,atmos;
varying vec3 pos,N;
varying vec4 habitat;
#ifdef CARD
  uniform sampler2D relief;
  ${pc}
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
  float bush=step(${Gn}.,variant.z);
  float id=mod(variant.z,${Gn}.);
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
    pos=center+(side*position.x*mix(1.,1.32,bush)+upper*position.y*mix(1.,.638+.63*abs(dir.y),bush))*h*${iu.toFixed(3)};
    float heading=mod((atan(dir.x,dir.z)+phase)*(${Ps}./6.2831853),${Ps}.);
    float pitch=asin(clamp(dir.y,0.,1.))*(${Zr-1}./1.57079633);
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
`,u2=`
${Mn}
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
    float theta=pitch*(1.57079633/${Zr-1}.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/${Ps}.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/${iu.toFixed(3)})*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,${Ps}.)+pitch*${Ps}.;
    vec2 at=vec2(atlas.z,${Ps*Zr-1}.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(${Gn}.,${Ps*Zr}.),-.77);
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
    float slope=min(${Zr-1}.,atlas.y);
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
`,on=384,ru=i=>((i+12)%48+48)%48,Lp=i=>11.5-Math.abs(ru(i)-23.5);function f2(i,e,t,n){let s=Lp(e),r=Lp(t),o=ct(Math.imul(s,2654435769)^Math.imul(r,1884655161)),a=ct(Math.imul(s,50467)^Math.imul(r,870561)),h=[],c=1e9,u=-1e9;for(let d=0;d<3136;d++){let p=(s+(d%56+o())/56)*on,y=(r+((d/56|0)+o())/56)*on,m=i.height(p,y);if(m<.37||m>955)continue;let x=i.forest(p,y),v=i.flower(p,y),w=v>.38&&Math.sin(p*.022+y*.008)*.53+Math.sin(y*.031)*.47>.39,_=.5+.29*Math.cos(.028*p+1.4*Math.sin(.039*y))+.21*Math.sin(.061*y+.017*p),S=1-oe(3,17,m),M=oe(.04,.97,_),g=.5+.29*Math.sin(.23*p+.09*y)+.21*Math.cos(.186*y-.157*p),b=x*(.65+.36*M+.13*g),A=S*(.15+.33*_)*oe(.29,.77,g)*oe(.54,2.18,m);if(o()>Math.max(b,w?.073:0,A))continue;let T=i.slope(p,y);if(T>1.26+.29*o()||o()<oe(.48,1.42,T)*.68)continue;let E=oe(.16,.68,T),I=oe(69,344,m),R=oe(272,665,m),C=.5+.28*Math.sin(.018*p+.004*y)+.22*Math.sin(.019*y+.013*p),D=0;w||v>.28&&o()<.49?D=2:o()<S*(.31+.56*C)?D=4:o()<.045+I*(.19+.52*C)+.31*R?D=1:o()<.054+E*(.49+.43*M)+.32*I?D=3:o()<.115*C&&(D=4);let F=D*ci+Math.floor(o()*ci),z=o()<.178?.42+.27*o():.755+.586*o(),B=[13.9,17.8,9.6,12.3,14.6][D]*z*(.823+.334*g)*(.85+.253*x)*(1-.395*E)*(1-.32*S)*(1-.263*R),N=i.height(p+3,y)-i.height(p-3,y),O=i.height(p,y+3)-i.height(p,y-3),W=We((.86+.087*(N+O))/Math.sqrt(1+T*T),.235,1),j=i.shade(p,y)*(.48+.52*W),te=We(.343*o()+.272*M+.194*C+.186*g+.017+(D===2?.32*(o()-.37):0));if(qr(p,y,1.18))continue;let Y=o();Jo(p,y,.25*B)||h.push(p,m-.116-T*.48,y,B,Y,j,F,te),c=Math.min(c,m-B*.21),u=Math.max(u,m+B*1.23);let se=Math.floor((.96+1.33*E+.76*M+.34*S)*a()*1.42);for(let le=0;le<se;le++){let ue=a()*Math.PI*2,ce=B*(.17+a()*.29),be=p+Math.sin(ue)*ce,H=y+Math.cos(ue)*ce,X=i.height(be,H);if(X<.15||i.slope(be,H)>1.29)continue;let ae=Math.min(6.6,B*(.144+.287*a()));Jo(be,H,.9)||h.push(be,X-.21*ae-.12,H,ae,a(),j*(.56+.37*a()),Gn+Math.floor(a()*3),.18+.42*a())}}let f=ct(Math.imul(s,265298999)^Math.imul(r,112587234)^12733);for(let d=0;d<729;d++){let p=(s+(d%27+f())/27)*on,y=(r+((d/27|0)+f())/27)*on,m=i.height(p,y);if(m<49||m>849)continue;let x=i.forest(p,y),v=i.slope(p,y),w=oe(.29,.86,v)*(1-oe(1.17,1.83,v)),_=.53+.28*Math.sin(p*.032+y*.067)+.19*Math.sin(p*.153-y*.049),S=oe(49,131,m)*(1-oe(544,849,m))*(1-.84*x);if(f()>_*S*w*.817||qr(p,y,2))continue;let M=i.height(p-4,y)-i.height(p+4,y),g=i.height(p,y-4)-i.height(p,y+4),b=Math.atan2(g,M),A=f()<.7?1:2;for(let T=0;T<A;T++){let E=3.1+6.4*f(),I=p-Math.sin(b)*E*T,R=y+Math.cos(b)*E*T,C=i.height(I,R),D=(6.4+5.7*f())*(1-.23*T)*(.81+_*.23),F=f()<.13+oe(301,650,C)*.27?1:3;if(T>0&&(i.slope(I,R)>1.46||qr(I,R,1)))continue;let z=F*ci+Math.floor(f()*ci),B=i.shade(I,R)*(.83+.156*f());h.push(I,C-.214-.38*v,R,D,f(),B,z,.14+.43*f()),c=Math.min(c,C-D*.22),u=Math.max(u,C+D*1.23)}}let l=new Float32Array(h);if(n.paint(s,r,l),s!==e||r!==t){let d=ru(e)<24?1:-1,p=ru(t)<24?1:-1;for(let y=0;y<l.length;y+=8)l[y]=(e+.5)*on+d*(l[y]-(s+.5)*on),l[y+2]=(t+.5)*on+p*(l[y+2]-(r+.5)*on)}return{data:l,lo:c,hi:u}}function Dp(i,e,t,n,s){let r=new Zt;for(let[u,f]of Object.entries(t.attributes))r.setAttribute(u,f);r.setIndex(t.index);let o=new An(s||new Float32Array(n*8),8);s||o.setUsage(Ss),r.setAttribute("root",new Vt(o,4,0)),r.setAttribute("variant",new Vt(o,4,4)),r.instanceCount=s?n:0;let a=Ts(new Ve(r,e)),h=[],c=s?null:Cs(i,a,o);return a.frustumCulled=!1,a.name=s?"\u6797\u51A0":"\u4E54\u6728",i.add(a),{mesh:a,n:0,push(u,f){if(this.n>=n)return;let l=this.n++,d=h[l]??={points:new Float32Array(8),box:new sn,shown:!1},p=u[f],y=u[f+1],m=u[f+2],x=u[f+3],v=x*.862+.47;d.box.min.set(p-v,y-x*.17,m-v),d.box.max.set(p+v,y+x*1.27,m+v);for(let w=0;w<8;w++)d.points[w]=u[f+w];d.shown=!1},publish(){let u=c.reset();for(let f=0;f<this.n;f++)u.push(h[f])},dispose(){c?.dispose(),i.remove(a),r.dispose()}}}function Np(i,e,t){let n=b=>{let A=new Bt(e.assets[b+".webp"]);return A.premultiplyAlpha=!0,A.needsUpdate=!0,A.anisotropy=b==="sprigs"?8:4,A},s=n("canopy"),r=n("sprigs"),o={relief:{value:i.userData.relief},...Br(i).uniforms,...i.userData.weather,uTime:{value:0},uFar:{value:0},uNear:{value:0},uSolid:{value:0},rider:{value:t.rider}};function a(b,A){return new He({defines:{[b]:1},uniforms:{...o,uAtlas:{value:A}},side:rt,vertexShader:h2,fragmentShader:u2})}let h=[a("DETAIL",r),a("COARSE",r),a("CARD",s)],c=[new Map,new Map],u=[new Map,new Map];function f(b,A){let T=u[A];return b%=Gn,T.has(b)||T.set(b,Rp(b,A===1)),T.get(b)}let l=new Map,d=[],p=new k(1e8,1e8,1e8),y=new ze(1e8,1e8),m=-1,x=0,v=new k,w=new ze,_=new Mt(1,1);function S(b,A){let T=o.uFar.value;d.length=0,y.set(b,A),w.set(v.x,v.z);let E=Math.ceil(T/on)+1,I=Math.floor(b/on),R=Math.floor(A/on);for(let C=I-E;C<=I+E;C++)for(let D=R-E;D<=R+E;D++){let F=(C+.5)*on,z=(D+.5)*on,B=Math.hypot(F-b,z-A),N=C+":"+D;if(B<T+on*.98&&!l.has(N)){let O=((F-b)*v.x+(z-A)*v.z)/Math.max(1,B),W=B+Math.max(0,B-658)*(1-oe(-.42,.78,O))*1.86;d.push({i:C,j:D,d:B,priority:W,key:N,cx:F,cz:z})}}d.sort((C,D)=>D.priority-C.priority);for(let[C,D]of l)Math.hypot(D.cx-b,D.cz-A)>T+on*1.42&&(D.draw?.dispose(),l.delete(C))}function M(){let b=performance.now(),A=!1;for(;d.length;){let{i:T,j:E,d:I,key:R,cx:C,cz:D}=d.at(-1);if(I>652&&performance.now()-b>(m===0?1.5:2.34))break;I<=652&&(A=!0),d.pop();let{data:F,lo:z,hi:B}=f2(e,T,E,t),N={data:F,cx:C,cz:D};if(F.length){N.draw=Dp(i,h[2],_,F.length/8,F);let O=N.draw.mesh;O.geometry.boundingSphere=new qn(new k(C,(z+B)/2,D),Math.hypot(on*.708+27,(B-z)*.5)),O.frustumCulled=!0}l.set(R,N)}(A||!d.length||++x>=5)&&(t.upload(),x=0)}function g(b){let{x:A,y:T,z:E}=b.position;for(let R of c)for(let C of R.values())C.n=0;let I=o.uNear.value*2.04+8;for(let{data:R,cx:C,cz:D}of l.values())if(!(Math.abs(C-A)>on*.5+I||Math.abs(D-E)>on*.5+I))for(let F=0;F<R.length;F+=8){let z=(R[F]-A)**2+(R[F+1]-T)**2+(R[F+2]-E)**2;if(z>I*I)continue;let B=R[F+3],N=R[F+6],O=N>=Gn,W=O?0:o.uSolid.value*We(.68+B*.024,.86,1.22),j=O?o.uSolid.value*.95:o.uNear.value*We(.42+B*.084,.87,2.04);for(let te=0;te<2;te++){if(te===0?O||z>(W+8)**2:z>(j+8)**2||!O&&z<(W*.73-8)**2)continue;let Y=c[te].get(N);Y||(Y=Dp(i,h[te],f(N,te),te===0?412:1900),c[te].set(N,Y)),Y.push(R,F)}}for(let R of c)for(let C of R.values())C.publish();p.copy(b.position)}return{async prepare(b,A,T,E){this.update(b,A,T);let I=d.length,R=I+Gn*2,C=0;do{let D=performance.now();do if(C<Gn*2)f(C%Gn,Math.floor(C/Gn)),C++;else if(d.length)M();else break;while(performance.now()-D<13);E((I-d.length+C)/R),await new Promise(F=>requestAnimationFrame(F))}while(C<Gn*2||d.length);g(A)},update(b,A,T){let{x:E,z:I}=A.position;o.uTime.value=b,o.uFar.value=[2440,3920,4820][T],o.uNear.value=[77,149,191][T],o.uSolid.value=[23,47,63][T];let R=m!==T;m=T,A.getWorldDirection(v),(d.length&&Math.abs(w.x-v.x)+Math.abs(w.y-v.z)>.71||Math.hypot(E-y.x,I-y.y)>104||R)&&S(E,I),M(),(R||p.distanceToSquared(A.position)>36)&&g(A)},dispose(){for(let b of l.values())b.draw?.dispose();for(let b of c)for(let A of b.values())A.dispose();_.dispose(),s.dispose(),r.dispose();for(let b of h)b.dispose();for(let b of u){for(let A of b.values())A.dispose();b.clear()}l.clear(),d.length=0}}}var ou=[34,59,73];function d2(){let i=[],e=[],t=[],n=ct(25798053);for(let r=0;r<7;r++){let o=r*2.39996,a=.68*Math.sqrt((r+.11)/7),h=a*Math.cos(o),c=a*Math.sin(o),u=.17+.17*n();for(let f=0;f<6;f++){let g=function(b,A,T,E){i.push(_+d*b*y+p*m*A,T,S+p*b*y-d*m*A),e.push(E*v,.19+.62*r/7)},l=f*2.39996+n()+o,d=Math.cos(l),p=Math.sin(l),y=.146+.234*n(),m=.014+.023*n(),x=u*(.58+.77*n()),v=.71+.49*n(),w=.012+.087*n(),_=h+d*w,S=c+p*w,M=i.length/3;g(0,-.65,-.056,.261),g(0,.65,-.056,.245),g(.37,-1,x*.77,.747),g(.37,1,x*.765,.914),g(1,0,x*(.78+.39*n()),1.16),t.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4)}}let s=new Zt;return s.setAttribute("position",new qe(i,3)),s.setAttribute("tint",new qe(e,2)),s.setIndex(t),s}var p2=`
${zn}
${Mn}
${Is}
attribute vec4 root,field;
attribute vec2 tint;
uniform vec4 uWake[7];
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
  if(dist<43.&&uWake[0].w>.01){
    float gust=.0;
    vec2 dir=vec2(0.);
    for(int i=0;i<4;i++){
      vec4 at=uWake[i],to=uWake[i+1];
      vec3 delta=to.xyz-at.xyz;
      float u=clamp(dot(delta,p-at.xyz)/max(.001,dot(delta,delta)),0.,1.);
      vec4 anchor=mix(at,to,u);
      vec3 gap=p-anchor.xyz;
      float drag=(1.-smoothstep(.3,6.21,length(gap.xz)))*(1.-smoothstep(1.71,10.65,abs(gap.y)))*anchor.w;
      drag*=1.-smoothstep(1.,4.,float(i)+u);
      if(drag>gust){gust=drag;dir=gap.xz/max(.31,length(gap.xz));}
    }
    vec3 burst=surge(p);
    p.xz+=y*(dir*gust*1.16+burst.xy);
    p.y-=y*max(burst.z,gust)*.78;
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
`,m2="varying vec3 pigment; void main(){gl_FragColor=vec4(pigment,1.);}",_i=10;function g2(i,e,t){let n=ct(Math.imul(e,1746932769)^Math.imul(t,3257412099)),s=[],r=1/0,o=-1/0;for(let h=0;h<121;h++){let c=_i*(e+(h%11+n())/11),u=_i*(t+(Math.floor(h/11)+n())/11),f=i.height(c,u);if(f<.32||f>717)continue;let l=i.forest(c,u),d=i.slope(c,u);if(d>.75||n()<l*.67)continue;let p=We(.53+.203*Math.sin(c*.764+u*.15)+.137*Math.cos(u*1.181-c*.71)+.091*Math.cos(c*.227+u*.31)),y=(.62+.34*p+.372*n())*(1-oe(.43,.88,d))*(.54+.46*oe(.25,1.38,f));s.push(c,f,u,y,n(),i.shade(c,u)*(1-.37*l),p,n()),r=Math.min(r,f),o=Math.max(o,f)}let a=new sn(new k(e*_i-2,r-1,t*_i-2),new k((e+1)*_i+2,o+1.62,(t+1)*_i+2));return{i:e,j:t,box:a,points:new Float32Array(s),shown:!1}}function Fp(i,e,t){let n={value:ou[1]},s=new He({uniforms:{...t,pastureEnd:n},side:rt,vertexShader:p2,fragmentShader:m2}),r=d2(),o=21,a=new An(new Float32Array(o**2*121*8),8);a.setUsage(ns),r.setAttribute("root",new Vt(a,4,0)),r.setAttribute("field",new Vt(a,4,4)),r.instanceCount=0;let h=new Ve(r,s);h.frustumCulled=!1,h.visible=!1,h.name="\u8349\u5761",i.add(h);let c=Cs(i,h,a),u=new k(1e8,1e8,1e8),f=new Map;function l(d,p){if(n.value===ou[p]&&u.distanceToSquared(d.position)<22)return;let y=n.value=ou[p],{x:m,y:x,z:v}=u.copy(d.position),w=Math.floor(m/_i),_=Math.floor(v/_i),S=y+16.8,M=Math.ceil(S/_i),g=c.reset();if(x<838)for(let b=w-M;b<=w+M;b++)for(let A=_-M;A<=_+M;A++){let T=(b+.5)*_i,E=(A+.5)*_i;if((m-T)**2+(v-E)**2+(e.height(T,E)-x)**2>S*S)continue;let R=b+","+A,C=f.get(R);C||(C=g2(e,b,A),f.set(R,C)),C.shown=!1,C.points.length&&g.push(C)}for(let[b,A]of f)(x>=838||Math.abs(w-A.i)>M+1||Math.abs(_-A.j)>M+1)&&f.delete(b)}return{update:l,dispose(){f.clear(),c.dispose(),i.remove(h),r.dispose(),s.dispose()}}}var au=[10,18,22],$r=Math.PI*2,{sin:Gt,cos:an}=Math;function x2(i){let e=[],t=[],n=[],s=ct(5337+i*776),r=(u,f,l,d,p)=>(e.push(u,f,l),t.push(d,p),e.length/3-1);function o(u,f){for(let l=0;l<=u;l++){let d=f(l/u);l>0&&n.push(d-3,d-2,d-1,d-1,d-2,d)}}function a(u,f,l,d,p,y,m,x,v,w=3){return o(w,_=>{let S=Gt(p),M=an(p),g=m*(_*.42+.58*_*_),b=y*(.52+.49*Gt(_*3.71))*(1-.98*_**4),A=f+_*d+x*Gt(_*Math.PI),T=v*(.38+.74*_);return r(u+M*g+S*b,A,l+S*g-M*b,0,T*1.16),r(u+M*g-S*b,A,l+S*g+M*b,0,T)})}function h(u,f,l,d,p=1){for(let y=0;y<2;y++)o(3,m=>{let x=y?d:0,v=y?0:d,w=p*(.59+m*.34),_=-.049+(f+.049)*m;return r(u*m*m-x,_,l*m*m-v,0,w),r(u*m*m+x,_,l*m*m+v,0,w)})}if(i===0||i===4){let u=i===4;for(let f=0;f<(u?21:19);f++){let l=s()*$r,d=.08+s()*.14,p=s(),y=u?.47+.78*p:.158+.253*p;a(d*an(l),-.031,d*Gt(l),y,l+.71*s(),u?.015:.011+.009*s(),.113+y*(.27+s()*.57),.04+.076*s(),.91+s()*.31,u?5:3)}if(u)for(let f=0;f<4;f++){let l=2.39*f,d=.32*an(l),p=.32*Gt(l),y=.72+s()*.64;h(d,y,p,.006);let m=.17+.15*s();for(let x=0;x<6;x++){let v=$r*x/6,w=$r*(x+1)/6;o(4,_=>{let S=.021*(.14+Gt(_*Math.PI)**.49),M=d+_*.041,g=y+m*_,b=p+_*.023;return r(M+an(v)*S,g,b+Gt(v)*S,3,.81+.24*an(v)),r(M+an(w)*S,g,b+Gt(w)*S,3,.81+.24*an(w))})}}}else{let u=i===3,f=u?.815:.537,l=.075+(s()-.5)*.2,d=.101-s()*.237;h(l,f,d,.0038,.89);for(let p=0;p<6;p++){let y=.15+p*.097,m=p*2.39;a(y*y*l,f*y,y*y*d,.044+.091*s(),m,.012+.015*s(),.069+s()*.104,.044,.87+.19*s())}if(u)for(let p=0;p<46;p++){let y=p/45,m=p*2.4+.39*s(),x=.58+.41*(1-y),v=(.019+.013*s())*x,w=f-.294+y*.298,_=l*(w/f)**2,S=d*(w/f)**2,M=r(_,w,S,1,.48);for(let g=0;g<6;g++){let b=$r*g/5,A=v*(1.12+.48*an(b)),T=r(_+an(m)*A+Gt(m)*v*an(b)*.88,w+.7*v+v*Gt(b)*.88,S+Gt(m)*A-an(m)*v*an(b)*.88,1,.76+.4*y+.12*Gt(b));g&&n.push(M,T-1,T)}}else{let p=i===1,y=p?.059:.046,m=p?8:12,x=(w,_,S,M,g)=>r(l+w,f+_+.31*w+.29*S,d+S,M,g),v=x(0,.014,0,2,1.16);for(let w=0;w<m;w++){let _=$r*w/m,S=y*(.83+.28*s()),M=(p?.22:.11)+.4*s(),g=.88+.22*s(),b=(N,O,W)=>{let j=S*N,te=S*O*(p?.53:.346);return x(an(_)*j-Gt(_)*te,S*M*N**1.76+.008*O*O,Gt(_)*j+an(_)*te,1,g*W)},A=b(0,0,.43),T=b(.52,-.71,.9),E=b(.62,0,.97),I=b(.54,.66,.92),R=b(.924,-.48,1.09),C=b(1.01,0,1.12),D=b(.91,.47,1.09);n.push(A,T,E,E,I,A,E,T,R,E,R,C,E,C,D,E,D,I);let F=x(.014*an(_),.006,.014*Gt(_),2,.81),z=_+$r/m,B=x(.014*an(z),.006,.014*Gt(z),2,.83);n.push(v,F,B)}}}let c=new Zt;return c.setAttribute("position",new qe(e,3)),c.setAttribute("petal",new qe(t,2)),c.setIndex(n),c.computeVertexNormals(),c}var v2=`
${Mn}
${zn}
${Is}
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
  float gust=0.;
  vec2 offset=vec2(0.);
  for(int i=0;i<4;i++){
    vec4 at=uWake[i],to=uWake[i+1];
    vec3 delta=to.xyz-at.xyz;
    float f=clamp(dot(delta,root.xyz-at.xyz)/max(.001,dot(delta,delta)),0.,1.);
    vec4 anchor=mix(at,to,f);
    vec3 gap=root.xyz-anchor.xyz;
    float wind=(1.-smoothstep(.35,5.79,length(gap.xz)))*(1.-smoothstep(1.73,10.5,abs(gap.y)))*anchor.w;
    wind*=1.-smoothstep(1.,4.,float(i)+f);
    if(wind>gust){gust=wind;offset=gap.xz/max(.31,length(gap.xz));}
  }
  vec3 wave=surge(root.xyz);
  d.xz+=(offset*gust*1.14+wave.xy)*y;
  d.y-=max(wave.z,gust)*y*.818;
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
`,y2=`varying vec3 pigment;
void main(){gl_FragColor=vec4(pigment,1.);}`,ui=6;function _2(i,e,t){let n=ct(Math.imul(e,2269958457)^Math.imul(t,2851823201)),s=Array.from({length:5},()=>[]);for(let r=0;r<416;r++){let o=ui*(e+n()),a=ui*(t+n()),h=i.height(o,a);if(h<-.38||h>714)continue;let c=.46+.21*Gt(o*.67+a*.41)+.12*Gt(a*.94+o*.13),u=.51+.253*Gt(o*1.21+a*.51)+.224*an(a*1.67-o*.36),f=i.slope(o,a);if(f>.85||n()<i.forest(o,a)*.58)continue;let l=i.forest(o,a),d=i.shade(o,a)*(1-.38*l);if(h<c+.26){let v=.58+.23*an(o*.813+a*.338)+.12*Gt(a*.53);h>.142&&n()<oe(.12,.71,h)*.37&&s[0].push(o,h,a,.46+.43*n(),n(),d,0),v>.62&&n()<.028+.14*u&&s[4].push(o,h-.06,a,.55+.46*n()+.236*u,n(),d,0);continue}let p=i.flower(o,a),y=(.57+.54*n()+.31*u)*(1-.47*oe(.2,.89,f));if(n()<.85&&s[0].push(o,h,a,y,n(),d,0),n()>.79*p+.027)continue;let m=n()<.13?n():i.flowerHue(o,a),x=m<.28&&n()<.67?3:n()<.53?1:2;s[x].push(o,h,a,y,n(),d,m)}return s.map(r=>new Float32Array(r))}function Up(i,e,t){let n=t.observer={value:new k},s=new He({uniforms:t,side:rt,vertexShader:v2,fragmentShader:y2}),r=[0,1,2,3,4].map(u=>{let f=x2(u),l=[24600,7200,7200,7200,4200][u],d=new An(new Float32Array(8*l),8);d.setUsage(ns),f.setAttribute("root",new Vt(d,4,0)),f.setAttribute("variant",new Vt(d,4,4)),f.instanceCount=0;let p=new Ve(f,s);return p.layers.enable(5),p.name=["\u8349\u53F6","\u79CB\u82F1","\u96CF\u83CA","\u7FE0\u96C0","\u9999\u84B2"][u],p.frustumCulled=!1,p.visible=!1,i.add(p),{m:p,geo:f,staging:new Float32Array(8*l),capacity:l,id:u,visibility:Cs(i,p,d)}}),o=new Map,a=new k(1e8,1e8,1e8),h=-1;function c(u,f){if(n.value.copy(u.position),a.distanceToSquared(u.position)<7.5&&h===f)return;a.copy(u.position),h=f;let l=au[f],{x:d,y:p,z:y}=a,m=Math.floor(d/ui),x=Math.floor(y/ui),v=[];if(p<775){let w=l+ui+3,_=Math.ceil(w/ui);for(let S=m-_;S<=m+_;S++)for(let M=x-_;M<=x+_;M++){let g=(S+.5)*ui,b=(M+.5)*ui,A=(g-d)**2+(e.height(g,b)-p)**2+(b-y)**2;if(A>w**2)continue;let T=S*1e5+M,E=o.get(T);E||(E={i:S,j:M,patch:_2(e,S,M)},o.set(T,E)),v.push([A,E])}}v.sort((w,_)=>w[0]-_[0]),i.userData.inGrass=!1;for(let{staging:w,visibility:_,id:S,capacity:M}of r){let g=_.reset(),b=l*(S===4?1.07:S===3?.58:S===0?1:.709),A=0;for(let[T,E]of v){if(T>(b+7.3)**2)break;let I=E.patch[S],R=A,C=1/0,D=-1/0;for(let F=0;F<I.length&&A<M;F+=7){if((d-I[F])**2+(p-I[F+1])**2+(y-I[F+2])**2>(b+3.2)**2)continue;let z=8*A++;for(let B=0;B<7;B++)w[z+B]=I[F+B];w[z+7]=b,C=Math.min(C,I[F+1]),D=Math.max(D,I[F+1])}if(A>R){let F=E.i*ui,z=E.j*ui,B=S===4?2.73:1.83,N=new sn(new k(F-B,C-.54,z-B),new k(F+ui+B,D+B,z+ui+B));g.push({box:N,points:w.subarray(R*8,A*8),shown:!1})}}A&&(i.userData.inGrass=!0)}for(let[w,{i:_,j:S}]of o)(Math.abs(m-_)>5||Math.abs(x-S)>5||!v.length)&&o.delete(w)}return{update:c,dispose(){o.clear();for(let{m:u,geo:f,visibility:l}of r)l.dispose(),i.remove(u),f.dispose();s.dispose()}}}var M2=`
${li}
${zn}
${Is}
${Mn}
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
      float gust = 0.;
      vec2 push=vec2(0.);
      for(int k=1;k<7;k++){
        vec4 a=uWake[k-1], b=uWake[k];
        vec3 seg=b.xyz-a.xyz;
        float blend=clamp(dot(origin-a.xyz,seg)/max(.0001,dot(seg,seg)),0.,1.);
        vec4 track=mix(a,b,blend);
        vec3 between=origin-track.xyz;
        float envelope=1.-smoothstep(.45,3.6+2.75*track.w,length(between.xz));
        envelope *= (1.-smoothstep(1.89,10.6,abs(between.y))) * track.w;
        envelope *= (1.-smoothstep(1.5,6.,float(k-1)+blend));
        if(envelope>gust){
          gust=envelope;
          push=between.xz/max(.33,length(between.xz));
        }
      }
      vec3 wave=surge(origin);
      float moved=max(gust,wave.z);
      p.xz+=(push*gust*1.15+wave.xy*.91)*h*uv.y;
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
`,b2=`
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
`;function S2(i,e,t){let n=new Mt,s=new Zt;s.setIndex(n.getIndex());for(let a in n.attributes)s.setAttribute(a,n.attributes[a]);let r=new An(new Float32Array(t*8),8);r.setUsage(Ss),s.setAttribute("root",new Vt(r,4,0)),s.setAttribute("variant",new Vt(r,4,4)),s.instanceCount=0;let o=new Ve(s,e);return o.name="\u8349\u7538",o.frustumCulled=!1,i.add(o),{mesh:o,buffer:r,publish(a){s.instanceCount=a,o.visible=a>0,a&&(r.clearUpdateRanges(),r.addUpdateRange(0,a*8),r.needsUpdate=!0)},dispose(){i.remove(o),s.dispose()}}}var xc=[[12,30,33,0],[12,25,42,1],[24,14,103,3],[24,18,202,4],[48,19,350,5]];function w2(i,e,t,n){let[s,r,,o]=xc[e],a=ct(Math.imul(t,3272800465)^Math.imul(n,2602814467)^Math.imul(o,998201)),h=[],c=o===0||o===3,u=[.76,.75,0,1.14,1.31,3.68][o],f=o===1?.029:o===4?.009:0;for(let l=0;l<r*r;l++){let d=(t+(l%r+a())/r)*s,p=(n+((l/r|0)+a())/r)*s,y=i.height(d,p);if(y<.27+a()*.53||y>725)continue;let m=i.flower(d,p,y);if(!c&&a()>m*.97+f)continue;let x=i.forest(d,p,y);if(a()<x*.69||i.slope(d,p)>(o>=3?.52:.72))continue;let v=.85+.1*Math.sin(d*.41+p*.648)+.06*Math.cos(p*.143-d*.6),w=u*(.66+a()*.86)*v*(y<2.1?.31+.69*Math.min(1,y/1.72):1),_=i.shade(d,p)*(1-.48*x),S=c?m:a()<(o>=4?.091:.146)?a():i.flowerHue(d,p)+.146*(o>=4?1:.62)*(a()-.5)+.057*Math.cos(.18*d+.394*p+Math.sin(p*.119)*1.76);h.push(d,y,p,w,a(),_,o,S)}return new Float32Array(h)}function zp(i,e){let t=na(e),n=i.userData.wind,s=new Bt(e.assets["flora.webp"]);s.anisotropy=4,s.premultiplyAlpha=!0,s.needsUpdate=!0;let r={...Br(i).uniforms,...i.userData.weather,uTime:{value:0},uAtlas:{value:s},uField:{value:1},uBlades:{value:0},treeCover:{value:t.texture},relief:{value:i.userData.relief},uWake:{value:n.path},surgeOrigin:n.surge},o=Np(i,e,t),a=Up(i,e,r),h=Fp(i,e,r),c=new He({uniforms:r,defines:{HERBS:1},vertexShader:M2,fragmentShader:b2,side:rt}),u=S2(i,c,25e4),f=xc.map(()=>new Map),l=1e8,d=1e8,p=1e8,y=-1;function m(w,_,S){let M=0,g=u.buffer.array;for(let b=0;b<xc.length;b++){let[A,,T]=xc[b],E=T*r.uField.value,I=Math.ceil(E/A)+1,R=f[b],C=Math.floor(w/A),D=Math.floor(S/A),F=E+A*.8+10;for(let z=C-I;z<=C+I;z++)for(let B=D-I;B<=D+I;B++){let N=(z+.5)*A,O=(B+.5)*A;if((N-w)**2+(O-S)**2+(e.height(N,O)-_)**2>F**2)continue;let W=z*1e5+B,j=R.get(W);if(j||(j={i:z,j:B,data:w2(e,b,z,B)},R.set(W,j)),M+j.data.length>g.length)break;g.set(j.data,M),M+=j.data.length}for(let[z,B]of R)(Math.abs(C-B.i)>I+1||Math.abs(D-B.j)>I+1)&&R.delete(z)}u.publish(M/8)}function x(w,_,S,M=2){r.uTime.value=w,o.update(w,S,M),a.update(S,M),r.uBlades.value=au[M],r.uField.value=[.69,.94,1.11][M],h.update(S,M);let{x:g,y:b,z:A}=S.position;((g-l)**2+(A-d)**2+(b-p)**2>64||M!==y)&&(m(g,b,A),l=g,p=b,d=A,y=M)}function v(){o.dispose(),a.dispose(),h.dispose(),u.dispose(),n.dispose(),c.dispose(),s.dispose(),f.forEach(w=>w.clear())}return{update:x,dispose:v,prepare:o.prepare.bind(o)}}var nr=[0,187,324,513,598,719,831,862,1082,1163,1412,1572,1625,1800].map(i=>i/30),Op=[24.62,30.68];var tr=()=>new k;function kp(i){let e=0;for(;e<nr.length-2&&nr[e+1]<=i+1e-6;)e++;return e}function Bp(i,e,t,n){let s=i.film,r=kp(s),o=oe(nr[r],nr[r+1],s),a=2.7+.36*Math.cos(s),h=.16+.34*Math.sin(s*1.13),c=-1.8-1.1*Math.cos(s*.74);switch(r){case 0:a=1.55+o*3.8,h=.12-.8*o,c=-.9-2.1*o;break;case 1:a=4.23+.55*o,h=-.513-.36*o,c=-1.87-1.74*o;break;case 2:a=2.78+2*o,h=-.8,c=-3-1.4*o;break;case 3:a=2.32,h=-.135,c=-3.49;break;case 4:a=1.8,h=-1.49,c=-5.44;break;case 5:a=2+1.7*o,h=.13-.63*o,c=-1-.2*o;break;case 6:a=3.48,h=-.26,c=-1.28;break;case 7:a=2.3+7*o,h=-1-3.8*o,c=-2-7.3*o;break;case 8:a=3.11,h=-2.8,c=-10;break;case 9:a=1.03,h=-.35-.53*o,c=-1.99-.66*o;break;case 10:a=3.4+o*1.2,h=-.56-o,c=-3.6-o*6.3;break;case 11:a=2.17-.08*o,h=-.19-o*.09,c=-1.22;break;case 12:a=1.75+o*.17,h=-.61-.42*o,c=-2.49-1.84*o;break}e.copy(i.p).addScaledVector(t,a).addScaledVector(n,c*Math.cos(i.glide)),e.y+=h+c*Math.sin(i.glide)}function Vp(i,e,t,n,s,r,o){let a=tr(),h=tr(),c=tr(),u=tr(),f=tr(),l=tr(),d=tr().set(0,0,-1),p=new vn;function y(m,x){return m.portraitCenter?m.portraitCenter(x):m.root.localToWorld(x.set(0,1.1,-.72))}return function(x){let v=x.film,w=x.p,_=kp(v),S=v-nr[_],M=We(S/(nr[_+1]-nr[_])),g=M*M*(3-2*M);h.copy(o).multiplyScalar(Math.cos(x.glide)),h.y=Math.sin(x.glide),a.crossVectors(r,h),y(i,c),y(e,u);let b=0,A=0,T=0,E=42,I=0,R=0,C=(N,O,W,j,te=0,Y=0)=>{n.copy(N).addScaledVector(r,O).addScaledVector(a,W).addScaledVector(h,j),s.copy(N),b=te,A=Y},D=(N,O,W,j=0,te=0)=>{f.copy(w),f.y+=1,C(f,N,O,W,j,te)};switch(_){case 0:{let N=oe(.04,1.956,S),O=oe(1.3,6.62,S);D(1.41+2.8*O,1.16+5.3*(1-N)+7.1*O,-2.57-33*O,-.24+.39*O,-2.8*(1-N)+.26*N-.32*O),E=51+5*N-12*O,T=.029-.111*O;break}case 1:C(u,1.01+.08*g,-.049-.04*g,.027-.396*oe(2.545,4.63,S),-.28-.076*g,-.09+.034*g),T=-.034+.062*g,E=25.8,I=.51;break;case 2:D(.74-5.9*g,2.319+7.92*g,-5.964-54*g,-.24+.13*g,.43-.42*g),E=47-6*g,T=-.381+.221*g;break;case 3:{let N=oe(.22,1.2,S),O=oe(1.47,2.77,S);f.lerpVectors(c,u,N),C(f,-.195+.125*N,.09-.11*N-.24*O,1.12+1.98*N-2.36*O,.46-.59*N-.26*O,-.04+.18*N+1.24*O),E=28+6*N,T=.134-.26*g,I=.78-.3*N;break}case 4:{n.set(232-M*1,1.27+.14*g,542-228*M),s.copy(w),b=-.565+1.736*M,A=.416+.076*g,E=23.1;break}case 5:{let N=oe(.05,1.55,S);D(.52+g*2.26,1.41+.44*N+1.7*g,-2.21-2.11*N-5.88*g,-.32+.113*g,-.88*(1-N)+.21*N+.59*Math.sin(N*3.14)),E=54+3.4*Math.sin(g*Math.PI),T=-.12+.22*g,R=.72;break}case 6:C(u,-.975,-.058,.27+.07*g,.213,-.21+.1*g),E=26,T=-.038,I=.72;break;case 7:{let N=oe(1.25,7.79,S),O=oe(.6,3.9,S);D(3.4-15*N,6.45-5.33*O+19*N,-9-101*N,-.23+.21*O,-.024+.23*O-.2*N),E=52-12*N,T=.29-.38*g,R=.86;break}case 8:D(113+31*g,49+18*g,-39+24*g,-.89+1.78*M,-.74+1.21*M),E=31,T=.096;break;case 9:{let N=oe(0,2.17,S),O=oe(.17,2.71,S),W=oe(.3,4.67,S),j=-.42+2.22*O+.17*Math.sin(g*6.28),te=.91+2.55*N+2.52*W;C(c,Math.sin(j)*te,.017+.21*N-.31*g,Math.cos(j)*te,-.06+.49*N-.21*g,.064+.25*N+.076*g),E=27.5+11.6*N,T=.17-.27*N+.095*g,I=.77-.57*N-.2*W;break}case 10:D(6.51-3.29*g,-1.43+.62*g,-2.04+2.28*g,.35-.2*g,.24-.18*g),E=36-4.4*g,T=.166-.11*g;break;case 11:C(c,-.336+.033*g,-.026-.017*g,.692-.041*g,.307+.07*g,.053-.121*g),E=27.3,T=-.134+.079*g,I=.8;break;case 12:D(-.61+15.4*g,-2.08+7.31*oe(.47,5.59,S),4.7+8.7*g-9.51*oe(1.64,6.1,S),.2-.194*g,.106+.11*g),E=45+4*g,T=.015-.152*g;break}let F=t.aspect,z=Math.tan(E*Math.PI/360),B=Math.min(1.14,z*Math.max(1,2.238/F));return l.set(b*Math.min(2.238*z,B*F),A*z,-1).normalize(),p.setFromUnitVectors(l,d),x.focusDistance=n.distanceTo(s),x.aperture=I,x.impact=R,x.shot=_,[Math.atan(B)*360/Math.PI,T,p]}}var lu=Object.freeze({capacity:100,drain:6,recovery:11,quiet:.43,resume:22,launch:2.4});function Gp(i,e,t){let n=lu;if(t<=0)return!!i.takeoff;e||(i.resting=!1),i.resting&&i.spirit>=n.resume&&(i.resting=!1);let s=e&&i.spirit>1e-6&&!i.resting;if(s)!i.pressing&&i.takeoff===0&&(i.burst=0,i.impulse=We(i.spirit/n.launch),i.spirit=Math.max(0,i.spirit-n.launch),i.launches++,i.launchPoint.copy(i.p)),i.rest=0,i.spirit=Math.max(0,i.spirit-t*n.drain),i.spirit<1e-6&&(i.spirit=0,i.resting=!0);else{let r=Math.min(t,Math.max(0,i.rest+t-n.quiet));i.rest+=t,i.spirit=Math.min(n.capacity,i.spirit+r*n.recovery),e&&i.spirit<1e-6&&(i.resting=!0)}return i.pressing=e,i.takeoff=+s,s}function cu(i){return 1-oe(.064,.434,i)}function Hp(i,e,t,n){return(i?60:36)+(i?137:116)*e+(i?147:114)*cu(t)*n}var jn=[["\u5F52\u4E91\u5DDD",125,2600,170,-.343,-.092,"\u4E24\u6C34\u5206\u6D41\uFF0C\u6CB3\u8C37\u5411\u5317\u5EF6\u4F38"],["\u7167\u82B1\u539F",-350,1020,-1.85,2.581,-.126,"\u63A0\u8FC7\u7E41\u82B1\uFF0C\u6CBF\u5761\u98DE\u5411\u6EAA\u6E7E"],["\u660E\u955C\u6E56",138,390,2.4,-.38,-.038,"\u8D34\u6C34\u800C\u884C\uFF0C\u671B\u89C1\u96EA\u5C71\u5012\u5F71"],["\u70DF\u841D\u6DA7",113,-1457,138,.258,-.236,"\u4E09\u6298\u98DE\u7011\uFF0C\u677E\u5F71\u5165\u9752\u6F6D"],["\u4E07\u4EDE\u96EA",-3050,-3e3,1530,-.09,-.15,"\u6CBF\u7740\u96EA\u810A\u98DE\u5411\u5317\u65B9"],["\u5929\u5916\u5929",1500,-2550,1825,-.575,-.107,"\u4E91\u6D77\u4E4B\u4E0A\uFF0C\u7FA4\u5CF0\u5982\u5C9B"],["\u6843\u6EAA\u6E21",...Wr(0,73),2.3,Hr,-.151,"\u6CBF\u6EAA\u5411\u524D\uFF0C\u7A7F\u8FC7\u77F3\u62F1\u4E0E\u6843\u82B1"],["\u9752\u5C9A\u6CFD",2260,1900,74,.25,-.12,"\u7FA4\u5C71\u73AF\u6E56\uFF0C\u4E00\u6C34\u78A7\u4E8E\u5929"]],fi=(...i)=>new k(...i),Ls=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Wp=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),T2=[[95,133,2650],[-124,168,2260],[-188,221,1920],[-18,212,1540],[61,116,1030],[182,21,610],[161,21.5,235],[-102,116,-60],[-214,148,-376],[-166,185,-642],[-67,249,-926],[-72,315,-1210],[91,352,-1552],[327,467,-1830],[470,617,-2080],[700,849,-2360]],Xp=new ji(T2.map(i=>fi(...i)),!1,"catmullrom",.46),hu=i=>Xp.getPoint(We(i/60));function qp(i,e,t,n){let s=fi(),r=fi(),o=fi(),a=fi(),h=fi(),c=fi(),u=fi(),f=Vp(e,t,n,u,o,a,h),l={p:s,v:r,heading:0,pitch:0,look:0,roll:0,boost:0,flight:0,dive:0,hover:0,light:!1,auto:!1,paired:!1,speed:0,clock:0,hour:kr,timeFlow:!0,timeRate:1,film:null,burst:10,pulse:0,zoom:1.32,takeoff:0,fp:!1,photo:null,shake:!0,gold:!1,spirit:lu.capacity,resting:!1,rest:0,pressing:!1,launches:0,impulse:0,launchPoint:fi(),skim:0,mark:-1,found:new Set,spin:0,glide:0,orbitX:0,orbitY:0,watch:!1,recenter:!1},d=fi(),p=(T,E,I=s.y)=>{let R=i.height?i.height(T,E):i.ground(T,E),C=Math.max(0,R),D=(i.slope&&R>-.47?oe(.14,.91,i.slope(T,E)):0)*(.66+11.04*oe(-.47,27,R));return np(T,E,I,C+1.05+Math.max(D,i.forest(T,E)*13.2))};function y(T,E=null){let[,I,R,C,D,F]=E||jn[T];l.heading=l.look=D,l.pitch=F,l.auto=!1,l.film=l.photo=null,l.speed=l.boost=l.roll=l.spin=l.glide=l.takeoff=l.dive=l.pulse=0,l.flight=l.hover=+l.light,l.burst=10,l.fp=!1,l.skim=0,l.transit=(l.transit||0)+1,l.impulse=0,l.resting=!1,l.pressing=!1,l.orbitX=l.orbitY=0,l.watch=l.recenter=!1,s.set(I,C<0?i.ground(I,R)-C:C,R),s.y=Math.max(s.y,p(I,R)),s.y=hc(s),r.set(0,0,0)}function m(){y(0),l.light=!0,l.flight=l.dive=1,l.hover=0,l.film=0,l.burst=10}function x(){l.film=null,l.auto=!1,l.takeoff=0,l.look=l.heading,l.pitch=-.155,r.copy(h).multiplyScalar(26)}function v(T,E){l.orbitX=Wp(0,l.orbitX+T),l.orbitY=We(l.orbitY+E,-1.41-l.pitch,1.34-l.pitch)}function w(T,E){l.photo?(l.photo.yaw+=T,l.photo.pitch=We(l.photo.pitch+E,-1.48,1.48)):((T||E)&&(l.recenter=!0),l.look+=T,l.pitch=We(l.pitch+E,-1.43,1.26))}function _(T){let E=l.film=Math.min(60,l.film+T),I=Xp.getTangent(E/60);s.copy(hu(E)),s.y=Math.max(s.y,p(s.x,s.z)),r.copy(I).multiplyScalar(hu(E+.05).distanceTo(hu(E-.05))*10),l.heading=l.look=Math.atan2(I.x,-I.z),l.glide=Math.asin(I.y),l.roll=.53*Math.sin(E*.74)*Math.cos(E*.24),l.speed=r.length(),l.boost=.045+.91*oe(24.18,24.91,E)*(1-oe(26.7,27.7,E))+.95*oe(30.1,31,E)*(1-oe(34,36.06,E));for(let R of Op)E>=R&&E-T<R+1e-7&&(l.burst=E-R);l.pulse=Math.max(0,1-l.burst/.425)**1.85}function S(T,E,I){let R=ae=>+E.has(ae),C=R("ArrowRight")-R("ArrowLeft");w(C*T*1.68,(R("ArrowUp")-R("ArrowDown"))*T*1.14);let D=R("Space")-Math.max(R("KeyC"),R("ControlLeft")),F=!!(R("ShiftLeft")||R("ShiftRight")||R("Boost")),z=Gp(l,F,T),B=We(R("KeyD")-R("KeyA")+I.x,-1,1),N=We(R("KeyW")-R("KeyS")+I.y,-1,1);!N&&(l.auto||F&&!D&&!B)&&(N=1),!l.watch&&(l.speed>1.2||N||B||D||l.recenter||l.fp)&&(l.recenter=!0,l.orbitX=Ls(l.orbitX,0,6.8,T),l.orbitY=Ls(l.orbitY,0,6.8,T),Math.abs(l.orbitX)+Math.abs(l.orbitY)<7e-4&&(l.orbitX=l.orbitY=0,l.recenter=!1));let O=z?cu(l.burst)*l.impulse:0;l.boost=Ls(Math.max(l.boost,O*.93),+z,z?13:6.3,T),l.pulse=Math.max(0,1-l.burst/.411)**1.82;let W=Wp(l.heading,l.look);l.heading+=W*(1-Math.exp(-T*10)),l.roll=Ls(l.roll,We(-W*2.36-B*.56,-1,1),7.9,T);let j=l.heading,te=s.y-i.ground(s.x,s.z),Y=Math.abs(l.pitch+.158);D||N<=.01||Y>.187||te>26?l.skim=0:!l.skim&&Y<.149&&te<3.85&&(l.skim=We(te,1.59,3.81));let se=(l.skim?1:1-oe(3.68,6.25,te))*(1-oe(.126,.187,Y)),le=We(l.pitch+.158,-1.31,1.26)*(1-se),ue=D||Math.sin(le)*N,ce=N*Math.cos(le);o.set(Math.sin(j)*ce+Math.cos(j)*B,ue,-Math.cos(j)*ce+Math.sin(j)*B),o.lengthSq()>1&&o.normalize();let be=Hp(l.light,l.boost,l.burst,z?l.impulse:0);o.multiplyScalar(be*(.53+.47*Math.max(l.boost,oe(1,18,te),Math.abs(D)))),r.lerp(o,1-Math.exp(-T*(z?13.8+51*O:6.3))),d.copy(s),s.addScaledVector(r,T);let H=p(s.x,s.z),X=be>209?19:11;for(let ae=1;ae<=X;ae++){let Se=ae*.336/X;H=Math.max(H,p(s.x+r.x*Se,s.z+r.z*Se)-Se*(6+Se*be*.59))}if(s.y<H&&(s.y=H,r.y=Math.max(r.y,0)),l.skim&&r.y<.31&&T>0){let ae=i.ground(s.x,s.z)+l.skim,Se=(7+.38*Math.hypot(r.x,r.z))*T;s.y=Math.max(H,s.y+se*We(Ls(s.y,ae,15.2,T)-s.y,-Se,Se))}ip(s,r,d),s.y=Math.min(3690,s.y),s.y===3690&&(r.y=Math.min(0,r.y)),l.speed=r.length(),l.glide=Ls(l.glide,We(Math.atan2(r.y,Math.hypot(r.x,r.z)+7),-.8,.8),6,T)}function M(){let T=l.photo;if(T){if(T.close){l.photo=T.wide;return}l.photo={wide:T,close:!0,yaw:e.faceAngle()+Math.PI+.33,pitch:-.055,dist:1.56,fov:25.5,hide:!1}}}function g(T,E,I,R=0,C=0){o.copy(s),o.y+=1+C;let D=fi(Math.sin(T)*Math.cos(E),Math.sin(E),-Math.cos(T)*Math.cos(E));o.addScaledVector(a,R),u.copy(o).addScaledVector(D,-I)}function b(T,E){let I=l.heading;h.set(Math.sin(I),0,-Math.cos(I)),a.set(Math.cos(I),0,Math.sin(I));let R=We(l.speed/96)**.65;e.root.position.copy(s);let C=l.hover;e.root.position.y+=.048*Math.sin(T*2.7)*(1-C)+C*(.105+.087*Math.sin(T*1.93)),e.root.rotation.set(l.glide*(.45+.55*l.dive)*(1-.77*C),-I+(1-R)*.245*(1-l.flight)+C*(.5+.037*Math.sin(T*1.1)),l.roll*.52-.047*C,"YXZ"),e.root.visible=!l.fp&&!l.photo?.hide,e.update(T,E,l.flight,R,l.roll,l.dive);let D=l.paired||l.film!==null;if(t.root.visible=D&&!l.photo?.hide,D){let O=t.root.position;if(l.film!==null)Bp(l,O,a,h);else{let W=4+.82*Math.sin(T*.78);O.copy(s).addScaledVector(a,4.1+.54*Math.sin(T*.46)).addScaledVector(h,W),O.y+=.45+.64*Math.sin(T*1.17)+W*Math.sin(l.glide)}O.y=Math.max(p(O.x,O.z,O.y),O.y),O.y=hc(O),t.root.rotation.copy(e.root.rotation),t.update(T+.4,E,l.flight,R,l.roll*.86,l.dive)}let F=l.shake?Math.sin(Math.PI*oe(.08,.47,l.burst)):0,z=53+4*R+11*l.boost+8*l.pulse+7*F,B=l.roll*.084,N=null;if(l.impact=1,l.aperture=0,l.shot=-1,l.photo)g(l.photo.yaw,l.photo.pitch,l.photo.dist),l.photo.close&&(u.sub(o),e.portraitCenter(o),u.add(o),l.focusDistance=l.photo.dist,l.aperture=.91),z=l.photo.fov,B=0;else if(l.film!==null)[z,B,N]=f(l);else if(l.fp){u.copy(s),u.y+=1.14;let O=l.pitch+.125;o.copy(u).add(fi(Math.sin(I)*Math.cos(O),Math.sin(O),-Math.cos(I)*Math.cos(O))),z+=12}else{let O=l.zoom*(6.34-.88*l.dive-.39*C+.47*R+1.02*l.boost+.64*F),W=1-oe(.027,1,Math.abs(l.orbitX)+Math.abs(l.orbitY)*.78);g(l.look+l.orbitX,We(l.pitch+l.orbitY-.088*l.dive*W,-1.49,1.39),O,(.075+.66*l.dive)*W,(.5+.05*R+.018*C+.17*l.dive)*(.29+.71*W))}if(u.y=Math.max(u.y,i.ground(u.x,u.z)+.67),!l.photo&&!l.fp&&l.film===null)for(let O=.1;O<1;O+=.1)c.lerpVectors(o,u,O),u.y+=Math.max(0,(i.ground(c.x,c.z)+.47-c.y)/O);if(cs(s.x,s.z)&&l.film===null&&!l.fp){for(let O=.045;O<=1;O+=.035)if(c.lerpVectors(o,u,O),sp(c.x,c.y,c.z)){u.lerpVectors(o,u,Math.max(.03,O-.046));break}}if(l.shake&&!l.photo&&l.impact>0){let O=.026*l.pulse+.006*l.boost+.048*F*F;u.y+=O*Math.sin(T*87),u.x+=O*Math.sin(T*77)}n.position.copy(u),n.lookAt(o),n.rotateZ(B),N&&n.quaternion.multiply(N),n.fov=z+(!N&&n.aspect<1?12:0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function A(T,E,I){if(!l.photo){if(l.clock+=T,l.timeFlow&&l.film===null&&T>0&&(l.hour=Li(l.hour+T*Pd*l.timeRate)),l.flight=Ls(l.flight,+l.light,7.8,T),l.film!==null)l.burst+=T,_(T);else{let z=E.has("ShiftLeft")||E.has("ShiftRight")||E.has("Boost")||l.speed>125,B=Math.max(1,Math.ceil(T*(z?120:60)-1e-7));for(let N=0;N<B;N++)l.burst+=T/B,S(T/B,E,I)}let R=Math.hypot(r.x,r.z),C=Math.sin(l.heading)*r.x-Math.cos(l.heading)*r.z,D=l.film!==null?1:oe(2,16,R)*oe(-.83,.07,C/Math.max(.01,R)),F=l.flight*D;l.dive=Ls(l.dive,F,F>l.dive?11:8.7,T),l.dive<2e-4&&(l.dive=0),l.hover=We(l.flight-l.dive)}b(l.clock,l.photo?0:T)}return y(0),Object.assign(l,{step:A,jump:y,begin:m,stop:x,aim:w,swivel:v,safe:p,portrait:M})}var Yp=new k(0,0,1),A2=`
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
}`,E2=`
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
}`;function C2(i,e,t){if(t>1)return[0,0,0,0];let n=i-t*.113,s=We(n/.36),r=-1.26+t*.48+1.51*s+Math.max(0,n-.197)**2*145,o=.71+oe(.02,.238,n)*(3.34-t*.81),a=.22+oe(.012,.218,n)*1.92+oe(.19,.405,n)*3.65,h=oe(0,.029,n)*(1-oe(.19,.415,n))*(t?.613:.946);return[r,o,a*(1-.13*t),h]}function R2(){let i=new Uint8Array(65536),e=9327181;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;let t=new Rt(i,256,256,fn);return t.wrapS=t.wrapT=Ut,t.magFilter=it,t.generateMipmaps=!0,t.minFilter=zt,t.needsUpdate=!0,t}function I2(i){let e=new Ki(new Mt(1,1,39,2),new He({uniforms:i,side:rt,transparent:!0,forceSinglePass:!0,blending:Ci,depthWrite:!1,vertexShader:`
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
    }`}),24);return e.frustumCulled=!1,e.renderOrder=-1,e}function P2(){let i=new He({uniforms:{phase:{value:0}},transparent:!0,depthWrite:!1,side:rt,blending:Ci,forceSinglePass:!0,vertexShader:`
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
     }`}),e=new Ve(new Mt(2,2,29,29),i);return e.frustumCulled=!1,e.renderOrder=1,e}function uu(i){let e=new si,t=new k,n=new Mt(1,1,176,42),s={value:null},r={value:R2()},o={value:new k},a=P2();e.add(a);let h=Array.from({length:2},(c,u)=>{let f=new He({uniforms:{plume:{value:new $e},flow:{value:0},layer:{value:u},sceneColor:s,turbulence:r,tint:o},vertexShader:A2,fragmentShader:E2,transparent:!0,depthWrite:!1,side:rt,forceSinglePass:!0}),l=new Ve(n,f);return l.frustumCulled=!1,l.renderOrder=-5+u,u!==1&&l.add(I2(f.uniforms)),e.add(l),l});return i.add(e),i.userData.condensation={group:e,texture:s},function(u,f,l,d){let p=d?.speed||0,y=(d?.boost||0)*oe(76,151,p);if(e.visible=l>=0&&l<.529&&!d?.fp&&!d?.photo?.hide,!!e.visible){o.value.set(.055,.591,1.83),a.visible=l<.412,a.visible&&(a.material.uniforms.phase.value=l/.412,a.position.z=-.63+l*6.45+Math.max(0,l-.135)**2*128,a.scale.setScalar(.831+l*22.4)),p>1?t.copy(d.v).normalize().negate():t.copy(Yp).applyQuaternion(f),e.quaternion.setFromUnitVectors(Yp,t),e.position.copy(u),e.position.y+=.9;for(let m=0;m<h.length;m++){let x=h[m],v=x.material.uniforms,w=C2(l,y,m);x.visible=w[3]>.001,v.plume.value.set(...w),v.flow.value=d.clock+m*.716}}}}var Vi=()=>new k,vc={transparent:!0,depthTest:!0,depthWrite:!1,blending:Ci,side:rt,forceSinglePass:!0};function L2(i,e){let t=new Mt(1,1,90,8),n=new He({...vc,uniforms:e,vertexShader:`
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
    }`}),s=new Ki(t,n,5);return s.frustumCulled=!1,i.add(s),s}function fu(i,e=!1){let n=e?8:14,s=121*n*2,r=new ht,o=new qt(new Float32Array(3*s),3),a=[],h=[];for(let C=0;C<n;C++)for(let D=0;D<121;D++){let F=(C*121+D)*2;a.push(-1,D/120,C,1,D/120,C),D>0&&h.push(F-2,F-1,F,F,F-1,F+1)}r.setAttribute("position",o),r.setAttribute("strip",new qe(a,3)),r.setIndex(h);let c={speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new k(...e?[.4,.69,1]:[.018,.41,1.65])},amp:{value:1}},u=L2(i,c),f=new Ve(r,new He({...vc,uniforms:c,vertexShader:`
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
     gl_FragColor=vec4(col*noise,alpha*fade*strength*amp);
   }`}));f.frustumCulled=!1,i.add(f);let l=new Ve(new Mt(1,1),new He({...vc,uniforms:c,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+vec3(1.,1.65,2.24)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));l.frustumCulled=!1,i.add(l);let d=new ht,p=e?23:64,y=new qt(new Float32Array(p*3),3),m=new qt(new Float32Array(p),1);d.setAttribute("position",y),d.setAttribute("size",m);let x=new vo(d,new He({...vc,uniforms:c,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint+vec3(.72,1.2,1.5))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));x.frustumCulled=!1,i.add(x);let v=[],w=Vi(),_=Vi(),S=Vi(),M=Vi(),g=Vi(),b=Vi(),A=Vi(),T=Vi(),E=Vi(),I=Array.from({length:p},(C,D)=>[D*.61803%1,Math.sin(D*124.25),Math.sin(D*85.2+.7),Math.sin(D*87.48)]),R=Array.from({length:121},Vi);return function(C,D,F,z,B,N,O,W=!0,j=!1,te=null){let Y=te?.hover||0,se=te?.dive??B;if(u.visible=W&&Y>.015,f.visible=W&&(N>.008||se>.06||B<.96),x.visible=W&&N>.32,l.visible=!1,u.visible&&(u.position.copy(F.position),c.still.value=Y),c.clock.value=C,c.speed.value=.55*O+.45*N,!W){v.length=0;return}if(e||c.tint.value.set(...j?[1.35,.58,.08]:[.018,.41,1.65]),!f.visible){v.length=0;return}let le=F.quaternion;w.set(1,0,0).applyQuaternion(le),_.set(0,1,0).applyQuaternion(le),S.set(0,0,1).applyQuaternion(le),M.copy(F.position).addScaledVector(S,.677-.371*se).addScaledVector(_,-.037+1.054*se);let ue=.22*(1-B)+.72*N+.19*O+.23*se,ce=z.position.distanceTo(F.position),be=te?.film,H=oe(17,63,ce);for(be!=null&&(ue*=.52+.29*O,(te.shot===7||te.shot===8)&&(H=Math.max(H,oe(30.8,31.49,be))),[1,3,4,6,9,10,11,12].includes(te.shot)&&(ue*=te.shot===4?.26:.43)),c.strength.value=ue,c.amp.value=e?.76:1,se>.58&&H>.02&&ue>.005&&(l.visible=!0,l.position.copy(F.position).addScaledVector(_,1).addScaledVector(S,-.4),l.scale.setScalar((1.4+Math.min(8,ce*.097))*H),l.quaternion.copy(z.quaternion)),v.length&&v[0].p.distanceToSquared(M)>850&&(v.length=0),!v.length||v[0].t<C-1e-5?v.unshift({t:C,p:M.clone()}):v[0].p.copy(M);v.length>2&&v[v.length-2].t<C-.725;)v.pop();let X=0;for(let ae=0;ae<121;ae++){let Se=ae/120,Ee=Se*(.372+.628*Se),Oe=C-Ee*(.207+.125*se+.182*O);for(;X+2<v.length&&v[X+1].t>Oe;)X++;let Pe=v[X],ut=v[X+1]||Pe;R[ae].lerpVectors(Pe.p,ut.p,We((Pe.t-Oe)/Math.max(Pe.t-ut.t,.001))).addScaledVector(S,Se*(1.96+1.35*se)),R[ae].addScaledVector(w,.088*Se*Math.sin(C*4.41-9*Se)),R[ae].y+=.124*Se*Math.sin(C*4.7-11*Se)}for(let ae=0;ae<121;ae++){let Se=ae/120;E.subVectors(R[Math.min(120,ae+1)],R[Math.max(0,ae-1)]).normalize(),b.subVectors(z.position,R[ae]),T.crossVectors(E,b).normalize(),ae===0&&T.lengthSq()<.3&&T.copy(w),ae!==0&&T.dot(A)<0&&T.negate(),A.copy(T);let Ee=c.speed.value*oe(0,.051,Se),Oe=(.078+.174*se+.072*N+.065*O)*(1+Se*.96+H*1.43)*(1+.109*Ee*Math.sin(52*Se-10*C));for(let Pe=0;Pe<n;Pe++){let ut=(Pe*121+ae)*2,mt=Pe*2.39996-C*(1.9+Pe*.088)+Se*(6.88+Pe*.913)+Math.sin(Se*12-C*4+Pe)*.34,Ht=.73*Math.sin(21*Se-C*6+Pe*1.321)+.26*Math.sin(15*Se-C*3.1+Pe*7),dt=Pe<2?0:Oe*(.64+.118*Pe)*(.24+.53*Math.sin(Se*6.1+Pe)*Math.sin(Se*6.1+Pe))*(.56+.74*oe(.025,.4,Se)+Ee*oe(.02,.094,Se)*(.71+.49*Ht)),Wt=Pe===0?Oe*2.29:Pe===1?Oe*(.508-.187*Ee):Pe<4?Oe*(.612-.19*Ee):(Pe>9?Oe*(.067+.114*Ee):.008+.0135*N+.014*Ee)*(1-Se*.61),Sn=mt+Ee*(1.54*Ht+.053*Pe+3.76*Se);g.copy(R[ae]).addScaledVector(w,dt*Math.sin(Sn)).addScaledVector(_,dt*Math.cos(Sn)),o.setXYZ(ut,g.x-Wt*T.x,g.y-Wt*T.y,g.z-Wt*T.z),o.setXYZ(ut+1,g.x+Wt*T.x,g.y+Wt*T.y,g.z+Wt*T.z)}}if(x.visible)for(let ae=0;ae<p;ae++){let[Se,Ee,Oe,Pe]=I[ae],ut=(Se+C*(.7+N*.39+Pe*.21))%1,mt=ut*120,Ht=mt|0;g.lerpVectors(R[Ht],R[Ht+1],mt-Ht);let dt=(.44+.58*N+.46*O)*(.15+ut*1.85);g.addScaledVector(w,Ee*dt).addScaledVector(_,Oe*dt+.33*ut),y.setXYZ(ae,g.x,g.y,g.z),m.setX(ae,(.108+.078*Pe+.136*N)*Math.sin(ut*Math.PI)*(.76+.48*Math.sin(ae+C*11)))}o.needsUpdate=y.needsUpdate=m.needsUpdate=!0}}var ir=(i,e)=>Math.hypot(i.x-jn[e][1],i.z-jn[e][2]),yc=[["\u5F52\u4E91\u5DDD","\u957F\u6CB3\u51FA\u5CAB\u3000\u767D\u9E64\u76F8\u968F"],["\u7167\u82B1\u539F","\u8349\u8272\u8FDE\u5929\u3000\u82B1\u5F00\u5982\u7EC7"],["\u660E\u955C\u6E56","\u4E00\u6E56\u6674\u96EA\u3000\u5012\u6620\u5343\u5CF0"],["\u70DF\u841D\u6DA7","\u98DE\u7011\u4E09\u6298\u3000\u843D\u5165\u677E\u95F4"],["\u4E07\u4EDE\u96EA","\u4E91\u5F00\u96EA\u810A\u3000\u5C71\u63A5\u5929\u5149"],["\u5929\u5916\u5929","\u4E91\u6D77\u65E0\u57A0\u3000\u7FA4\u5CF0\u6D6E\u7389"],["\u6843\u6EAA\u6E21","\u77F3\u6865\u6A2A\u6C34\u3000\u82B1\u843D\u6E05\u6EAA"],["\u9752\u5C9A\u6CFD","\u5C71\u5C9A\u5165\u6C34\u3000\u78A7\u6CE2\u5343\u9877"],["\u6D41\u4E91\u95F4","\u7A7F\u4E91\u800C\u8FC7\u3000\u98CE\u8D77\u8863\u895F"],["\u65E0\u6DAF\u5883","\u5929\u5730\u8FBD\u8FDC\u3000\u968F\u5FC3\u800C\u5F80"]];function Zp(){let i=-1,e=-1,t=0,n=-1,s={id:0,site:0,arrival:!1};function r(o,a,h){let c=h!==n,u=0,f=1/0,l=0,d=1/0;for(let _=0;_<jn.length;_++){let S=ir(o,_);S<f&&(f=S,u=_),_!==5&&S<d&&(d=S,l=_)}let p=c?0:22;!c&&i>=0&&i<jn.length&&i!==5&&ir(o,i)<d+p&&(l=i);let y=ir(o,4)<850+(i===4?p:0)&&o.y>1100-(i===4?p:0),m=o.y>1340+(i===5?-p:p),x=o.y>835+(i===8||i===5?-p:p),v=d>1950+(i===9?-p:p),w=y?4:m?5:x?8:v?9:l;return w!==e&&(e=w,t=0),t+=a,s.arrival=!1,(c||w!==i&&t>=.158)&&(s.arrival=i!==-1,i=w),n=h,s.id=i,s.site=i<jn.length?i:u,s}return r}function $p(i,e,t,n){let s=!1,r=!1,o=!1,a=!1,h=()=>document.pointerLockElement===i,c=()=>matchMedia("(pointer:fine)").matches;function u(){r=!0,s=!1,o=!1,n()}function f(m=!1){if(m&&(r=!1),!(!m&&(!e.autoLock||r))&&!(!t()||!c()||!i.requestPointerLock||h()||s)){s=!0;try{i.requestPointerLock()?.then(()=>{s=!1},u)}catch{u()}}}function l(){h()&&(a=!1,document.exitPointerLock())}function d(){o=o||h()||s,l()}function p(){t()&&(o&&f(!0),o=!1)}function y(){h()?(r=!0,o=!1,l()):f(!0)}return document.addEventListener("pointerlockchange",()=>{let m=h();m!==a&&(a=m,m?(s=!1,r=!1,t()||d()):(r=!0,o=!1),n())}),document.addEventListener("pointerlockerror",u),{locked:h,toggle:y,suspend:d,restore:p,key:()=>f(),click(){e.autoLock&&f(!0)},preference(){r=!1,o=e.autoLock},get hint(){return h()?"\u9F20\u6807\u8F6C\u5411\u3000Esc \u91CA\u653E":e.autoLock&&i.requestPointerLock?"\u70B9\u51FB\u9501\u5B9A\u9F20\u6807":"\u5DE6\u952E\u62D6\u52A8\u8F6C\u5411"}}}var D2={sun:'<circle cx="12" cy="12" r="4.8"/><path d="M12 1.6v2.7M12 19.7v2.7M1.6 12h2.7m15.4 0h2.7M4.65 4.65l1.9 1.9m10.9 10.9 1.9 1.9M4.65 19.35l1.9-1.9m10.9-10.9 1.9-1.9"/>',moon:'<path d="M11 2.6A9.47 9.47 0 1 0 21.4 14.1 8.2 8.2 0 0 1 11 2.6zM17.3 3.1v5m-2.5-2.5h5M21 9.8v.2"/>',dawn:'<path d="M2 16h20M5 19h8m2 0h4M6 16a6 6 0 0 1 12 0M12 3v3M4 7l1.9 1.9M20 7l-1.9 1.9"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.75 2.8 2.5 1.45 2.8-.75 2 3.5-2 2v2l2 2-2 3.5-2.8-.75-2.5 1.45L14 22h-4l-.75-2.8-2.5-1.45-2.8.75-2-3.5 2-2v-2l-2-2 2-3.5 2.8.75 2.5-1.45z"/>',alt:'<path d="M2 19L12 4l10 15H2zm6-9 4 3 4-3"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',play:'<path d="M5 3v18l15-9z" fill="currentColor" stroke-width=".7"/>',blade:'<g stroke-width=".65"><path fill="currentColor" d="M21.7 2.3 19 8 9.1 16.9l-2-2L16 5z"/><path stroke="#23768a" d="m8.4 15.6 11.5-11.5"/><path d="M3 21 8 16M5 12q2 5 7 7M3 11q-.2 3 3 5l2 2q2 3 5 3M4 19l1 1m2-2-1-1" stroke-width=".94"/><path d="M2 15Q5 3 15 3M9 23q10 .4 13-13"/></g>',light:'<path fill="currentColor" stroke-width=".5" d="M2 18Q9 4 19 5L11 13l9-5Q10 18 2 18M3 22l16-10Q12 20 3 22M2 14Q6 4 16 2Q9 5 2 14"/><path d="m18 4h5m-2.5-2.5v5" stroke-width=".8"/>'},Ds=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+D2[i]+"</svg>";var Dn=i=>document.getElementById(i),_c=[1,3,10,30],Jp=i=>Math.round(Li(i)*60)%1440;function Kp(i,e,t){i.timeFlow=e.timeFlow!==!1,i.timeRate=_c.includes(e.timeRate)?e.timeRate:1,!i.timeFlow&&Number.isFinite(e.hour)&&(i.hour=Li(e.hour));let n=-1,s="",r=Dn("scrub");Dn("moments").innerHTML=Or.map(([l,d],p)=>'<button data-act="moment" data-moment="'+p+'" aria-label="'+d+" "+Wo(l)+'">'+d+"</button>").join("");let o=[...Dn("moments").children];function a(l=!1){let d=Jp(i.hour);if(d===n&&!l)return;n=d;let p=Ql(d/60),y=Wo(i.hour);Dn("shichen").textContent=p,Dn("hour").textContent=y;let m=Ys(i.hour).y,x=m<-.052?"moon":m<.19?"dawn":"sun";x!==s&&(s=x,Dn("skyIcon").innerHTML=Dn("disk").innerHTML=Ds(x)),l&&(Dn("dial").textContent=y,Dn("timeOfDay").textContent=p,Dn("setHours").textContent=p+"  "+y+"  \u203A",Dn("look").textContent=m<0?"\u671B\u6708":"\u671B\u65E5",Dn("passTime").textContent=i.timeFlow?"\u663C\u591C\u6D41\u8F6C":"\u5B9A\u683C\u5929\u65F6",Dn("flow").setAttribute("aria-pressed",String(i.timeFlow)),Dn("rate").textContent="\u4E00\u663C\u591C "+30/i.timeRate+" \u5206\u949F",Dn("rate").disabled=!i.timeFlow,r.value=d,r.setAttribute("aria-valuetext",p+" "+y),o.forEach((v,w)=>v.setAttribute("aria-pressed",String(d===Jp(Or[w][0])))))}function h(l){i.hour=e.hour=Li(l),a(!0)}function c(){let l=Ys(i.hour);l.y<0&&l.negate(),i.heading=i.look=Math.atan2(l.x,-l.z)-.087,i.orbitX=i.orbitY=0,i.watch=!1,i.pitch=Math.asin(l.y)-.153-(i.fp?.125:0),i.auto=!1,i.speed=i.takeoff=i.boost=i.pulse=i.spin=i.roll=i.glide=0,i.v.set(0,0,0),i.burst=10,i.skim=0,i.dive=0,i.hover=i.flight}function u(){e.timeFlow=i.timeFlow=!i.timeFlow,e.hour=i.hour}function f(){e.timeRate=i.timeRate=_c[(_c.indexOf(i.timeRate)+1)%_c.length]}return r.oninput=()=>h(+r.value/60),r.onchange=t,{update:a,toggle:u,rate:f,look:c,advance:()=>h(Ld(i.hour)),moment:l=>h(Or[l][0])}}var[jp,Qp]=Wr(rs,0);function em(i,e){let t,n,s,r,o,a,h,c,u,f,l,d,p,y=Ys(12);function m(A,T){let E=t.createBufferSource(),I=t.createBiquadFilter(),R=t.createGain();return E.buffer=s,E.loop=!0,I.type=A,I.frequency.value=T,R.gain.value=0,E.connect(I).connect(R).connect(n),E.start(0,Math.random()*2),[E,I,R]}function x(){t&&(n.gain.setTargetAtTime(i.muted?0:i.volume*.01,t.currentTime,.04),c.gain.setTargetAtTime(i.music?.78:0,t.currentTime,.2))}function v(){if(t){t.state==="suspended"&&t.resume();return}t=new AudioContext,n=t.createGain(),n.gain.value=0,n.connect(t.destination),s=t.createBuffer(2,t.sampleRate*4,t.sampleRate);for(let A=0;A<2;A++){let T=s.getChannelData(A);for(let E=0;E<T.length;E++)T[E]=Math.random()*2-1}[r,a,o]=m("lowpass",500),u=m("bandpass",918)[2],f=m("bandpass",2270)[2],d=m("bandpass",247)[2],l=m("bandpass",1450)[2],p=t.createStereoPanner(),p.connect(n),c=t.createGain(),c.connect(n),x(),fetch(window.JIANYOU.assets["flight.mp3"]).then(A=>A.arrayBuffer()).then(A=>t.decodeAudioData(A)).then(A=>{h=t.createBufferSource(),h.buffer=A,h.loop=!0,h.connect(c),h.start()}).catch(()=>{})}function w(A,T,E,I,R=0,C=n){let D=t.currentTime+R,F=t.createOscillator(),z=t.createGain();F.frequency.setValueAtTime(A,D),F.frequency.exponentialRampToValueAtTime(T,D+E),F.connect(z).connect(C),z.gain.setValueAtTime(0,D),z.gain.linearRampToValueAtTime(I,D+.017),z.gain.exponentialRampToValueAtTime(1e-4,D+E),F.start(D),F.stop(D+E)}function _(A,T){let E=t.currentTime+A,[I,R,C]=m("lowpass",6400);R.frequency.setValueAtTime(6400,E),R.frequency.exponentialRampToValueAtTime(390,E+.165),R.frequency.exponentialRampToValueAtTime(85,E+.88),C.gain.setValueAtTime(0,E),C.gain.linearRampToValueAtTime(.45*T,E+.004),C.gain.exponentialRampToValueAtTime(.095*T,E+.094),C.gain.exponentialRampToValueAtTime(.001,E+.9),I.stop(E+.91),w(117,36,.46,.31*T,A),w(65,32,.95,.14*T,A+.05)}function S(A){if(!(!t||i.muted))if(A==="dash"||A==="change"){let T=t.currentTime,[E,I,R]=m("lowpass",1800);I.frequency.setValueAtTime(A==="dash"?4700:2800,T),I.frequency.exponentialRampToValueAtTime(90,T+.73),R.gain.setValueAtTime(0,T),R.gain.linearRampToValueAtTime(.49,T+.051),R.gain.exponentialRampToValueAtTime(.001,T+.81),E.stop(T+.86),A==="dash"?(w(157,63,.31,.18),_(.186,1),_(.347,.58)):(w(523,1046,1.1,.08),w(1568,1570,1.9,.047,.12))}else A==="visit"?[523,784,1174,1568].forEach((T,E)=>w(T,T*.998,2.1,.062-E*.011,.14*E)):w(659,660,.59,.032)}let M=4,g=0;function b(A,T,E){if(!t)return;let I=A.clock,{x:R,y:C,z:D}=A.p,F=E?0:Math.hypot(A.v.x,A.v.z),z=F>6?tu(e,R,C,D,F,A.boost):null,B=z?z.wet*z.force:0,N=z?z.force*(1-z.wet)*(.27+.73*z.petal):0,O=.83+.12*Math.sin(I*37)+.05*Math.sin(I*76);l.gain.setTargetAtTime(N*O*.078,t.currentTime,.074),f.gain.setTargetAtTime(B*(.11+.087*A.boost),t.currentTime,.102);let W=0;if(!E&&cs(R,D)){let j=Math.hypot(jp-R,Qp-D,os+5-C),te=A.look+A.orbitX,Y=((jp-R)*Math.cos(te)+(Qp-D)*Math.sin(te))/Math.max(1,j);p.pan.setTargetAtTime(.87*Y,t.currentTime,.093);let se=.032*(1-oe(8,53,j));if(se>.004&&I>g&&!i.muted){g=I+5.3+5.2*Math.random();let le=Math.random()<.45?1174.65:1567.98;w(le,le*.997,2.4,se,0,p),w(le*2.617,le*2.61,.8,se*.135,.015,p),w(le*1.333,le*1.329,1.68,se*.48,.29,p)}W=(1-oe(3,12,Math.abs(Es(R,D))))*(1-oe(9,16,Math.abs(As(R,D))))*(1-oe(7,12,C))}if(d.gain.setTargetAtTime(W*oe(.5,33,A.speed)*(.23+.24*A.boost),t.currentTime,.062),u.gain.setTargetAtTime(E?0:.204*pp(A.p),t.currentTime,.23),o.gain.setTargetAtTime(E?.003:.037+.012*Math.sin(I*.85)+Math.min(.13,A.speed*.002)+.239*A.boost,t.currentTime,.12),a.frequency.setTargetAtTime(390+Math.min(977,A.speed*6)+Math.sin(I*3)*88,t.currentTime,.18),!E&&!i.muted&&I>M&&A.p.y<500&&A.speed<42)if(Ys(A.hour,y).y<-.063){if(M=I+5+7*Math.random(),C-e.ground(R,D)<22&&A.speed<11){let te=2140+Math.random()*540;for(let Y=0;Y<4;Y++)w(te,te*.965,.069,.0037,Y*.088)}}else M=I+6+13*Math.random(),w(2100,3700,.179,.011),w(3200,1700,.228,.008,.13),w(2330,3e3,.18,.006,.46)}return{start:v,sync:x,cue:S,update:b,suspend:()=>t?.suspend(),resume:()=>t?.resume()}}var Ge=i=>document.getElementById(i),tm="jianyou-sky-1",Qn=(i,e)=>Ge(i).hidden=e,Pt=(i,e)=>{Ge(i).textContent!==String(e)&&(Ge(i).textContent=e)},N2=[["\u79FB\u52A8","\u5DE6\u4FA7\u6447\u6746"],["\u8F6C\u5411\u4FEF\u4EF0","\u5355\u6307\u62D6\u52A8\u7A7A\u767D\u5904"],["\u4FDD\u6301\u822A\u5411\u73AF\u89C6","\u53CC\u6307\u540C\u5411\u62D6\u52A8"],["\u955C\u5934\u8FDC\u8FD1","\u53CC\u6307\u634F\u5408\u6216\u5F20\u5F00"],["\u4E0A\u5347 / \u4E0B\u964D","\u6309\u4F4F\u5347 / \u964D"],["\u51B2\u523A","\u6309\u4F4F\u51B2"],["\u5FA1\u5251 / \u9041\u5149","\u8F7B\u70B9\u5F62\u6001\u56FE\u6807"],["\u76F4\u8EAB\u60AC\u6D6E","\u9041\u5149\u65F6\u677E\u5F00\u6447\u6746"],["\u5929\u65F6","\u8F7B\u70B9\u65F6\u8FB0"],["\u5C71\u6CB3\u56FE","\u8F7B\u70B9\u5730\u540D"],["\u7559\u5F71 / \u4EBA\u50CF","\u8F7B\u70B9\u76F8\u673A\u540E\u9009\u4EBA\u50CF"]],F2=[["\u524D\u540E\u5DE6\u53F3","W A S D"],["\u8F6C\u5411\u4FEF\u4EF0","\u79FB\u52A8\u9F20\u6807 / \u65B9\u5411\u952E"],["\u73AF\u89C6\u89D2\u8272","\u53F3\u952E\u62D6\u52A8"],["\u4E0A\u5347 / \u4E0B\u964D","\u7A7A\u683C / C"],["\u51B2\u523A","\u6309\u4F4F Shift"],["\u5FA1\u5251 / \u9041\u5149","Q"],["\u81EA\u52A8\u524D\u884C / \u540C\u884C","R / E"],["\u5C71\u6CB3\u56FE / \u4F34\u98DE","M / T"],["\u955C\u5934\u8FDC\u8FD1 / \u89C6\u89D2","\u6EDA\u8F6E / V"],["\u7559\u5F71 / \u9690\u85CF\u754C\u9762","P / H"],["\u7559\u5F71\u65F6\u5207\u6362\u4EBA\u50CF","Q"],["\u58F0\u97F3 / \u5168\u5C4F","K / F"],["\u5929\u65F6 / \u5FEB\u5207","Y / G"],["\u9501\u5B9A / \u91CA\u653E\u9F20\u6807","\u5355\u51FB / Esc\u3000\u5207\u6362 L"]];function nm(i,e,t,n){let s={autoLock:!0,music:!0,shake:!0,volume:63,muted:!1,quality:matchMedia("(pointer:coarse)").matches?0:1,visits:[0],paired:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(tm)))}catch{}e.found=new Set(s.visits),e.gold=!!s.gold,e.paired=s.paired,e.shake=s.shake;let r=new Set,o={x:0,y:0},a=em(s,i),h=new Map,c=0;function u(H){e.photo?e.photo.fov=We(e.photo.fov*H,e.photo.close?13:18,94):e.zoom=We(e.zoom*H,.59,2.7)}function f(){let[H,X]=h.values();return H&&X?Math.hypot(H.x-X.x,H.y-X.y):0}let l=null,d="",p=!1,y=!1,m=!1,x=0,v=performance.now(),w,_=null,S=null,M=()=>{s.visits=[...e.found];try{localStorage.setItem(tm,JSON.stringify(s))}catch{}},g=Zp(),b=Kp(e,s,M),A=()=>!d&&!e.photo&&e.film===null,T=$p(t,s,A,E);function E(){Ge("tips").lastElementChild.innerHTML="<i>"+Ds("mouse")+"</i> "+T.hint+"\u3000\u53F3\u952E\u73AF\u89C6\u3000<kbd>Q</kbd> "+(e.light?"\u5FA1\u5251":"\u9041\u5149")+"\u3000<kbd>M</kbd> \u5C71\u6CB3\u56FE",t.style.cursor=s.autoLock&&!e.photo?"crosshair":"grab"}function I(H){if(p||!A())return;let X=Ge("arrival");Pt("zoneName",yc[H][0]),Pt("verse",yc[H][1]),X.hidden=!0,X.offsetWidth,X.hidden=!1}Ge("arrival").onanimationend=H=>{H.target===Ge("arrival")&&Qn("arrival",!0)};function R(H,X=1860){p||(Pt("message",H),Ge("message").classList.add("on"),clearTimeout(w),w=setTimeout(()=>Ge("message").classList.remove("on"),X))}function C(){r.clear(),_=null,S=null,e.watch=!1,h.clear(),c=0,o.x=o.y=0,Ge("joy").firstElementChild.style.transform=""}function D(){Ge("portrait").textContent=e.photo?.close?"\u5168\u666F":"\u4EBA\u50CF",Qn("hud",!!d||p||e.film!==null||!!e.photo),Qn("panel",!d),Qn("menu",d!=="menu"),Qn("map",d!=="map"),Qn("hours",d!=="hours"),Ge("panel").classList.toggle("preview",d==="hours"),A()||(Qn("arrival",!0),T.suspend()),p&&Qn("arrival",!0),b.update(!0),Qn("cinema",e.film===null||!!d||p),Qn("photo",!e.photo||p||!!d),Qn("auto",!e.auto),Ge("sound").innerHTML=Ds(s.muted?"mute":"sound"),Ge("form").innerHTML=Ds(e.light?"light":"blade"),Pt("styleName",e.light?"\u9041\u5149":"\u5FA1\u5251"),Pt("quality",["\u6D41\u7545","\u7CBE\u7EC6","\u6781\u81F4"][s.quality]+"  \u203A"),Pt("shake",s.shake?"\u5F00":"\u5173"),Pt("music",s.music?"\u5F00":"\u5173"),Pt("friend",e.paired?"\u7ED3\u4F34":"\u72EC\u884C"),Pt("fp",e.fp?"\u7B2C\u4E00\u4EBA\u79F0":"\u8DDF\u968F"),Pt("gold",e.found.size<8?"\u516B\u666F\u89E3\u9501\u91D1\u8272":e.gold?"\u91D1\u8272":"\u51B0\u84DD"),Pt("pause",y?"\u7EE7\u7EED":"\u6682\u505C"),Pt("lock",s.autoLock?"\u5F00":"\u5173"),E(),Ge("volume").value=s.volume,(p||d||e.film!==null||e.photo)&&Ge("message").classList.remove("on"),Ge("filmbar").classList.remove("hide"),a.sync()}function F(){if(!m){let H=Ge("scroll").getContext("2d"),X=H.createImageData(768,768),ae=[86,131,116],Se=[235,227,199];for(let Ee=0;Ee<768**2;Ee++){let Oe=(Ee%768-384)*12,Pe=(Math.floor(Ee/768)-384)*12,ut=i.height(Oe,Pe),mt=We((Math.max(0,ut)/1480)**.6),Ht=We((i.height(Oe+12,Pe+12)-i.height(Oe-12,Pe-12))/61,-.59,.49);for(let dt=0;dt<3;dt++)X.data[4*Ee+dt]=ut<0?[22,66,81][dt]+ut*.22:(ae[dt]*(1-mt)+Se[dt]*mt)*(1+Ht-i.forest(Oe,Pe)*.33)+i.flower(Oe,Pe)*[78,14,12][dt]+(ut/113%1<.04?17:0);X.data[4*Ee+3]=255}H.putImageData(X,0,0),m=!0}Ge("player").style.cssText="left:"+We(50+e.p.x/92.16,1,99)+"%;top:"+We(50+e.p.z/92.16,1,99)+"%;transform:rotate("+e.heading+"rad)",Ge("pins").innerHTML=jn.map((H,X)=>'<button style="left:'+(50+H[1]/92.16)+"%;top:"+(50+H[2]/92.16)+'%" data-index="'+X+'" title="'+H[0]+'">'+(X+1)+"</button>").join(""),Ge("list").innerHTML=jn.map((H,X)=>'<button data-index="'+X+'"><span>'+(e.found.has(X)?"\u2713":"0"+(X+1))+"</span>"+H[0]+"</button>").join(""),Pt("count","\u5DF2\u6E38\u5386 "+e.found.size+" / 8\u3000"+(e.found.size<8?"\u96C6\u9F50\u516B\u666F\u89E3\u9501\u91D1\u8272\u5C3E\u8FF9":"\u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501")),z(x)}function z(H){if(x=H,H!==-2&&(l=null,Ge("customPin")?.remove()),document.querySelectorAll("[data-index]").forEach(X=>X.classList.toggle("active",+X.dataset.index===H)),H===-2){Pt("desc","\u81EA\u9009\u843D\u70B9\u3000"+Math.round(Math.hypot(l[1]-e.p.x,l[2]-e.p.z))+" m"),Pt("mark","\u6E05\u9664\u9009\u70B9");return}Pt("desc",jn[H][6]+"\u3000"+Math.round(ir(e.p,H))+" m"),Pt("mark",e.mark===H?"\u53D6\u6D88\u6307\u5F15":"\u6307\u5F15")}Ge("pins").addEventListener("click",H=>{if(H.target!==Ge("pins"))return;let X=Ge("chart").getBoundingClientRect(),ae=We((H.clientX-X.left)/X.width),Se=We((H.clientY-X.top)/X.height);l=["\u968F\u5FC3\u6E38",9216*(ae-.5),9216*(Se-.5),-58,e.look,-.2],Ge("customPin")?.remove();let Ee=document.createElement("span");Ee.id="customPin",Ee.style.cssText="left:"+ae*100+"%;top:"+Se*100+"%",Ge("pins").appendChild(Ee),z(-2)});function B(){e.film!==null&&e.stop(),y=!1,d="",p=!1,D(),T.restore()}function N(H,X){switch(v=performance.now(),a.start(),H!=="mode"&&a.cue("select"),H){case"hours":e.film!==null&&B(),e.photo=null,p=!1,C(),d=d==="hours"?"":"hours";break;case"flow":b.toggle();break;case"rate":b.rate();break;case"moment":b.moment(+X.dataset.moment);break;case"look":b.look();break;case"next":if(e.film!==null)return;b.advance(),d||R(Ql(e.hour)+"\u3000"+Wo(e.hour),1260);break;case"lock":s.autoLock=!s.autoLock,T.preference();break;case"menu":case"map":H==="map"&&e.film!==null&&B(),H==="map"&&(e.photo=null),d=d===H?"":H,p=!1,C(),d==="map"&&(x=e.mark>=0?e.mark:le,l=null,F());break;case"back":d?d="":e.photo?e.photo=null:p?p=!1:e.film!==null?B():d="menu",C();break;case"mark":if(x===-2){z(le);break}e.mark=e.mark===x?-1:x,d="";break;case"go":e.jump(x,l),d="",C(),e.mark=-1;break;case"tour":if(e.film!==null&&!d){B();return}d="",p=!1,y=!1,C(),e.begin();break;case"pause":e.film!==null&&(y=!y);break;case"take":B();break;case"mode":e.film!==null&&B(),e.light=!e.light,a.cue("change");break;case"photo":e.film!==null&&B(),e.photo?e.photo=null:(e.fp=!1,p=!1,e.photo={yaw:e.look+e.orbitX,pitch:e.pitch+e.orbitY,dist:6*e.zoom,fov:49,hide:!1}),C();break;case"portrait":e.portrait();break;case"model":e.photo&&(e.photo.hide=!e.photo.hide);break;case"save":{let ae=document.createElement("a");ae.download="\u5251\u6E38-"+Ge("loc").textContent+"-"+Date.now()+".png",ae.href=t.toDataURL("image/png"),ae.click(),R("\u5DF2\u4FDD\u5B58\u7559\u5F71");break}case"audio":s.muted=!s.muted;break;case"auto":e.auto=!e.auto;break;case"quality":s.quality=(s.quality+1)%3,n(s.quality);break;case"shake":e.shake=s.shake=!s.shake;break;case"friend":e.paired=s.paired=!e.paired;break;case"fp":e.fp=!e.fp;break;case"music":s.music=!s.music;break;case"gold":e.found.size===8&&(e.gold=s.gold=!e.gold);break;case"hide":p=!p;break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>R("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"));break}D(),M(),T.restore(),(H==="go"||H==="mode"||H==="auto"||H==="fp"||H==="take")&&!_&&!e.watch&&T.key()}document.querySelectorAll("[data-icon]").forEach(H=>H.innerHTML=Ds(H.dataset.icon)),Ge("controls").innerHTML=(matchMedia("(pointer:coarse)").matches?N2:F2).map(([H,X])=>"<div><span>"+H+"</span><b>"+X+"</b></div>").join(""),Ge("volume").oninput=H=>{s.volume=+H.target.value,s.muted=!1,Ge("sound").innerHTML=Ds("sound"),a.sync(),M()};let O=new WeakMap,W=new Map;document.addEventListener("pointerdown",H=>{if(H.pointerType!=="touch")return;let X=H.target.closest("button[data-act],button[data-index]");X&&W.set(H.pointerId,{el:X,x:H.clientX,y:H.clientY,time:H.timeStamp,id:H.pointerId})}),document.addEventListener("pointercancel",H=>W.delete(H.pointerId)),document.addEventListener("pointermove",H=>{let X=W.get(H.pointerId);X&&Math.hypot(X.x-H.clientX,X.y-H.clientY)>12&&W.delete(X.id)}),document.addEventListener("pointerup",H=>{let X=W.get(H.pointerId);if(W.delete(H.pointerId),!X||H.timeStamp-X.time>610||Math.hypot(X.x-H.clientX,X.y-H.clientY)>12)return;let ae=X.el;O.set(ae,X),setTimeout(()=>{X.delivered||O.get(ae)!==X||!ae.contains(document.elementFromPoint(X.x,X.y))||(X.replayed=!0,ae.click())},96)}),document.addEventListener("click",H=>{let X=H.target.closest("button"),ae=X&&O.get(X);if(ae&&H.isTrusted&&H.detail&&H.timeStamp-ae.time<1100&&H.pointerType!=="mouse"&&(!H.pointerId||H.pointerId===ae.id)){if(ae.replayed)return;ae.delivered=!0}X&&(X.blur(),X.dataset.act&&N(X.dataset.act,X),X.dataset.index!==void 0&&z(+X.dataset.index)),H.target===Ge("panel")&&N("back")});let j={KeyY:"hours",KeyG:"next",KeyT:"tour",KeyM:"map",Escape:"back",KeyP:"photo",KeyF:"full",KeyK:"audio",KeyR:"auto",KeyE:"friend",KeyQ:"mode",KeyV:"fp",KeyH:"hide",KeyB:"pause"},te="KeyW KeyS KeyA KeyD Space ShiftLeft ShiftRight ControlLeft KeyC ArrowUp ArrowDown ArrowLeft ArrowRight".split(" ");window.addEventListener("keydown",H=>{let X=H.code;if(!(H.altKey||H.metaKey||H.ctrlKey&&X!=="ControlLeft")&&!(H.target.type==="range"&&(X.startsWith("Arrow")||X==="Home"||X==="End"))){if(X==="KeyL"&&A()){H.preventDefault(),H.repeat||T.toggle();return}if(!(!te.includes(X)&&!j[X]&&X!=="Enter")&&(H.preventDefault(),!H.repeat&&(a.start(),!(d&&!["Escape","KeyM","KeyK","KeyY"].includes(X)&&!(d==="hours"&&X==="KeyG"))))){if(e.photo){X==="Enter"&&N("save"),["KeyP","KeyH","KeyK","Escape","KeyF","KeyM"].includes(X)&&N(j[X]),X==="KeyV"&&N("model"),X==="KeyQ"&&N("portrait");return}te.includes(X)?(e.film!==null&&B(),!_&&!e.watch&&T.key(),X==="KeyS"&&(e.auto=!1,Qn("auto",!0)),r.add(X)):j[X]&&N(j[X])}}}),window.addEventListener("keyup",H=>r.delete(H.code)),window.addEventListener("blur",()=>{C(),T.suspend()}),document.addEventListener("visibilitychange",()=>{C(),document.hidden?a.suspend():a.resume()}),t.addEventListener("pointerdown",H=>{if(a.start(),v=performance.now(),e.film!==null){Ge("filmbar").classList.remove("hide");return}H.pointerType==="mouse"&&H.button===0&&!e.photo&&T.click(),H.pointerType!=="mouse"&&t.setPointerCapture(H.pointerId);let X=!e.photo&&!e.fp&&H.button===2;e.watch=X,e.recenter=!X&&!e.photo,_={id:H.pointerId,x:H.clientX,y:H.clientY,side:X},H.pointerType==="touch"&&(h.set(H.pointerId,_),c=f(),h.size>1&&!e.photo&&!e.fp&&(e.watch=!0,e.recenter=!1))}),window.addEventListener("pointermove",H=>{if(e.film!==null&&(v=performance.now(),Ge("filmbar").classList.remove("hide")),T.locked()){if(!A())return;e.watch?e.swivel(H.movementX*.0048,-H.movementY*.0039):e.aim(H.movementX*.0026,-H.movementY*.0021);return}if(h.size>=2&&h.has(H.pointerId)){let X=h.get(H.pointerId);e.watch&&e.swivel((H.clientX-X.x)*.00421,(X.y-H.clientY)*.00348),X.x=H.clientX,X.y=H.clientY;let ae=f();ae>6&&c>6&&u(c/ae),c=ae;return}if(_&&_.id===H.pointerId){let X=H.pointerType==="touch"?.0056:.0038;_.side?e.swivel((H.clientX-_.x)*.00625,(_.y-H.clientY)*.00481):e.aim((H.clientX-_.x)*X,(_.y-H.clientY)*X*.82),_.x=H.clientX,_.y=H.clientY}if(S&&S.id===H.pointerId){let X=H.clientX-S.x,ae=H.clientY-S.y,Se=Math.max(37,Math.hypot(X,ae));o.x=X/Se,o.y=-ae/Se,Ge("joy").firstElementChild.style.transform="translate("+o.x*37+"px,"+-o.y*37+"px)"}});for(let H of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(H,X=>{h.delete(X.pointerId)&&h.size<2&&(e.watch=!1,c=0),_?.id===X.pointerId&&(_=h.values().next().value||null,e.watch=!1),S?.id===X.pointerId&&(S=null,o.x=o.y=0,Ge("joy").firstElementChild.style.transform=""),X.target.dataset?.hold&&r.delete(X.target.dataset.hold)});Ge("joy").onpointerdown=H=>{Ge("joy").setPointerCapture(H.pointerId),S={id:H.pointerId,x:H.clientX,y:H.clientY},a.start()},document.querySelectorAll("[data-hold]").forEach(H=>H.onpointerdown=X=>{a.start(),H.setPointerCapture(X.pointerId),r.add(H.dataset.hold)}),t.onwheel=H=>{u(Math.exp(We(H.deltaY,-333,333)*92e-5))},t.oncontextmenu=H=>H.preventDefault(),t.ondblclick=H=>{H.button===0&&!s.autoLock&&A()&&!T.locked()&&T.toggle()};let Y=0,se="",le=0,ue=0,ce=10;for(let H=-72;H<144;H++){let X=H*20;se+='<i style="left:'+X+"px;height:"+(H%3===0?9:4)+'px"></i>',H%9===0&&(se+='<b style="left:'+X+'px">'+["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][(H/9+8)%8]+"</b>")}Ge("ticks").innerHTML=se,Ge("ticks").style.width="4320px";function be(H){let X=performance.now();if(a.update(e,H,!!d||y||!!e.photo),d||e.photo)return;if(e.burst<ce&&e.burst<.08&&!y&&a.cue("dash"),ce=e.burst,e.film!==null){let Oe=Math.floor(e.film);Pt("time","00:"+String(Math.min(59,Oe)).padStart(2,"0")+" / 01:00"),Ge("filmbar").firstElementChild.style.width=e.film/60*100+"%",Ge("filmbar").classList.toggle("hide",!y&&X-v>3100),e.film>=60&&(B(),R("\u81EA\u5728\u98DE\u884C"));return}b.update();let ae=g(e.p,H,e.transit);le=ae.site,Pt("loc",yc[ae.id][0]),ae.arrival&&I(ae.id);let Se=Math.ceil(e.spirit);Ge("mana").textContent!==String(Se)&&(Pt("mana",Se),Ge("spirit").setAttribute("aria-valuenow",Se));let Ee=Ge("spirit");if(Ee.style.setProperty("--power",e.spirit.toFixed(2)+"%"),Ee.classList.toggle("recover",!e.takeoff&&e.spirit<99.99&&e.rest>.43),Ee.classList.toggle("low",e.spirit<15||e.resting),jn.forEach((Oe,Pe)=>{ir(e.p,Pe)<(Pe===5?470:215)&&Math.abs(e.p.y-(Oe[3]>0?Oe[3]:i.ground(Oe[1],Oe[2])-Oe[3]))<(Pe===5?410:270)&&(e.found.has(Pe)||(e.found.add(Pe),M(),a.cue("visit"),e.found.size===8?R("\u516B\u666F\u5DF2\u9F50 \xB7 \u91D1\u8272\u5C3E\u8FF9\u5DF2\u89E3\u9501",3600):ae.arrival||R("\u5C71\u6CB3\u7559\u5370 \xB7 "+Oe[0])),e.mark===Pe&&(e.mark=-1))}),Pt("score",e.found.size+" / 8"),Pt("velocity",Math.round(e.speed)),Pt("elevation",Math.round(e.p.y)),Ge("meter").setAttribute("stroke-dasharray",15+85*We(e.speed/196)+" 100"),Y=(e.heading*180/Math.PI%360+360)%360,Ge("ticks").style.transform="translateX("+-4*Y+"px)",e.speed>6&&(ue=X),Ge("hud").classList.toggle("flying",e.speed>6||ue>0&&X-ue<1450),Qn("guide",e.mark<0),e.mark>=0){let Oe=jn[e.mark],Pe=Math.atan2(Oe[1]-e.p.x,e.p.z-Oe[2])-e.look,ut=Math.atan2(Math.sin(Pe),Math.cos(Pe));Ge("guide").style.left=We(50+ut*44,10,90)+"%",Ge("guide").lastElementChild.textContent=Oe[0]+" \xB7 "+Math.round(ir(e.p,e.mark))+" m"+(Oe[3]>e.p.y+270?" \u2191":e.p.y>Math.max(0,Oe[3])+380?" \u2193":"")}}return addEventListener("resize",()=>n(s.quality)),D(),n(s.quality),{keys:r,joy:o,ui:be,pref:s,get halt(){return y||!!d},get preview(){return d==="hours"},get photo(){return!!e.photo}}}var sr=document.querySelector("#sky"),rr=document.querySelector("#load");async function U2(){let{scene:i,fx:e,camera:t,resize:n,render:s,prepare:r}=Ed(sr),o=await Id(g=>rr.textContent="\u6B63\u5728\u94FA\u5C55\u5C71\u6CB3\u3000"+Math.round(60*g)+"%");rr.textContent="\u7ED8\u5236\u82B1\u8349\u4E0E\u4E91\u5C42\u300062%",await new Promise(requestAnimationFrame);let a=Od(i,o),h=qh(),c=qh(!0);i.add(h.root,c.root);let u=Pp(i,o),f=zp(i,o),l=Qd(i,o),d=qp(o,h,c,t),p=fu(e),y=fu(e,!0),m=uu(e),x=nm(o,d,sr,n);d.step(0,new Set,{x:0,y:0}),await f.prepare(0,t,x.pref.quality,g=>{rr.textContent="\u94FA\u5C55\u8FDC\u5C71\u4E0E\u6797\u6D77\u3000"+Math.round(65+30*g)+"%"}),rr.textContent="\u6C47\u805A\u5929\u5149\u300096%",await r(),await new Promise(requestAnimationFrame);let v=performance.now(),w=!0,_=0,S=0;function M(g){let b=Math.min(.064,Math.max(0,(g-v)*.001));v=g;let A=x.pref.quality;if(!x.halt||x.preview||sr.width!==_||sr.height!==S){(x.halt||w)&&(b=0),d.step(b,x.keys,x.joy);let T=d.clock,E=Math.min(1,d.speed/96);if(u(T,d.p,d.boost,d.v,d),f.update(T,b,t,A),l.update(T,b,t),a.update(T,b,t,A),p(T,b,h.root,t,d.flight,E,d.boost,h.root.visible,d.gold,d),y(T,b,c.root,t,d.flight,E,d.boost,c.root.visible,!1,d),m(d.p,h.root.quaternion,h.root.visible?d.burst:2,d,t),s(a,T,d.p,d.photo?0:d.boost,d.photo?0:d.pulse,d),w)for(let I=0;I<(A?5:2);I++)s(a,T,d.p,0,0,d);_=sr.width,S=sr.height}x.ui(b),w&&(w=!1,rr.textContent="\u98CE\u8D77",document.getElementById("splash").style.opacity="0",setTimeout(()=>document.getElementById("splash").hidden=!0,770)),requestAnimationFrame(M)}requestAnimationFrame(M)}sr.addEventListener("webglcontextlost",i=>{i.preventDefault(),rr.textContent="\u56FE\u5F62\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5";let e=document.getElementById("splash");e.hidden=!1,e.style.opacity=1});U2().catch(i=>{console.error(i),rr.textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5"});})();
