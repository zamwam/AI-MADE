(()=>{var Cc=0,Ko=1,Ic=2;var wn=1,Pc=2,is=3,an=0,Oe=1,ni=2,Tn=0,ns=1,jo=2,Qo=3,tl=4,Lc=5;var En=100,Dc=101,Nc=102,Uc=103,Fc=104,Oc=200,Bc=201,kc=202,zc=203,el=204,il=205,Hc=206,Gc=207,Vc=208,Wc=209,Xc=210,qc=211,Yc=212,Zc=213,Jc=214,Ar=0,Rr=1,Cr=2,qn=3,Ir=4,Pr=5,Lr=6,Dr=7,nl=0,$c=1,Kc=2,Ri=0,sl=1,rl=2,al=3,Us=4,ol=5,ll=6,cl=7;var hl=300,Wi=301,on=302,Fs=303,Os=304,Yn=1e3,vi=1001,Nr=1002,ue=1003,ea=1004;var ul=1005;var Ue=1006,jc=1007;var An=1008;var ke=1009,dl=1010,fl=1011,ss=1012,ia=1013,pi=1014,si=1015,Ye=1016,na=1017,sa=1018,Rn=1020,pl=35902,ml=35899,gl=1021,xl=1022,mi=1023,Si=1026,Ci=1027,_l=1028,ra=1029,ln=1030,aa=1031;var oa=1033,Bs=33776,ks=33777,zs=33778,Hs=33779,la=35840,ca=35841,ha=35842,ua=35843,da=36196,fa=37492,pa=37496,ma=37488,ga=37489,Gs=37490,xa=37491,_a=37808,ya=37809,va=37810,Ma=37811,ba=37812,Sa=37813,wa=37814,Ta=37815,Ea=37816,Aa=37817,Ra=37818,Ca=37819,Ia=37820,Pa=37821,La=36492,Da=36494,Na=36495,Ua=36283,Fa=36284,Vs=36285,Oa=36286;var ps=2300,Ur=2301,Tr=2302,Ho=2303,Go=2400,Vo=2401,Wo=2402;var Qc=3200;var Ba=0,th=1,Xi="",Ne="srgb",ms="srgb-linear",gs="linear",$t="srgb";var Er=7680;var eh=519,ih=512,nh=513,sh=514,yl=515,rh=516,ah=517,vl=518,Ml=519,oh=35044;var bl="300 es",ti=2e3,Zn=2001;function ou(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var lu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lu.Float16Array=Float16Array);function cu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lh(){let s=xs("canvas");return s.style.display="block",s}var ec={},Jn=null;function Sl(...s){let t="THREE."+s.shift();Jn?Jn("log",t,...s):console.log(t,...s)}function ch(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Lt(...s){s=ch(s);let t="THREE."+s.shift();if(Jn)Jn("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function At(...s){s=ch(s);let t="THREE."+s.shift();if(Jn)Jn("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Mi(...s){let t=s.join(" ");t in ec||(ec[t]=!0,Lt(...s))}function hh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var uh={[Ar]:Ar,[Cr]:Lr,[Ir]:Ir,[qn]:Pr,[Rr]:Rr,[Lr]:Cr,[Dr]:Dr,[Pr]:qn},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xo=Math.PI/180,_s=180/Math.PI;function Ws(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ce[s&255]+Ce[s>>8&255]+Ce[s>>16&255]+Ce[s>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]).toLowerCase()}function Yt(s,t,e){return Math.max(t,Math.min(e,s))}function hu(s,t){return(s%t+t)%t}function _o(s,t,e){return(1-e)*s+e*t}function ka(s){return Math.pow(2,Math.floor(Math.log2(s)))}function wl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function du(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],x=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==f||h!==x){let m=l*u+c*f+h*x+d*M;m<0&&(u=-u,f=-f,x=-x,M=-M,m=-m);let g=1-o;if(m<.9995){let w=Math.acos(m),C=Math.sin(w);g=Math.sin(g*w)/C,o=Math.sin(o*w)/C,l=l*g+u*o,c=c*g+f*o,h=h*g+x*o,d=d*g+M*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+x*o,d=d*g+M*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-o*f,t[e+2]=c*x+h*f+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ic.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new N,ic=new Ti,Dt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],x=i[8],M=n[0],m=n[3],g=n[6],w=n[1],C=n[4],v=n[7],E=n[2],S=n[5],p=n[8];return r[0]=a*M+o*w+l*E,r[3]=a*m+o*C+l*S,r[6]=a*g+o*v+l*p,r[1]=c*M+h*w+d*E,r[4]=c*m+h*C+d*S,r[7]=c*g+h*v+d*p,r[2]=u*M+f*w+x*E,r[5]=u*m+f*C+x*S,r[8]=u*g+f*v+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,x=e*d+i*u+n*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=d*M,t[1]=(n*c-h*i)*M,t[2]=(o*i-n*a)*M,t[3]=u*M,t[4]=(h*e-n*l)*M,t[5]=(n*r-o*e)*M,t[6]=f*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vo.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vo=new Dt,nc=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fu(){let s={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(n.r=zi(n.r),n.g=zi(n.g),n.b=zi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(n.r=Xn(n.r),n.g=Xn(n.g),n.b=Xn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?gs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ms]:{primaries:t,whitePoint:i,transfer:gs,toXYZ:nc,fromXYZ:sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:$t,toXYZ:nc,fromXYZ:sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}var qt=fu();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ln,Fr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ln===void 0&&(Ln=xs("canvas")),Ln.width=t.width,Ln.height=t.height;let n=Ln.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ln}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pu=0,$n=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Mo(n[a].image)):r.push(Mo(n[a]))}else r=Mo(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var mu=0,bo=new N,Fe=class s extends wi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=vi,n=vi,r=Ue,a=An,o=mi,l=ke,c=s.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Ws(),this.name="",this.source=new $n(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yn:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yn:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=hl;Fe.DEFAULT_ANISOTROPY=1;var jt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,v=(f+1)/2,E=(g+1)/2,S=(h+u)/4,p=(d+M)/4,b=(x+m)/4;return C>v&&C>E?C<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(C),n=S/i,r=p/i):v>E?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=S/n,r=b/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=p/r,n=b/r),this.set(i,n,r,e),this}let w=Math.sqrt((m-x)*(m-x)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(d-M)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Or=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Fe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new $n(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ee=class extends Or{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ys=class extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ue,this.minFilter=ue,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Br=class extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ue,this.minFilter=ue,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,x,M,m)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,x,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=x,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Dn.setFromMatrixColumn(t,0).length(),r=1/Dn.setFromMatrixColumn(t,1).length(),a=1/Dn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,x=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,x=c*h,M=c*d;e[0]=u+M*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,x=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,x=o*h,M=o*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=x*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gu,t,xu)}lookAt(t,e,i){let n=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Zi.crossVectors(i,Ge),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Zi.crossVectors(i,Ge)),Zi.normalize(),tr.crossVectors(Ge,Zi),n[0]=Zi.x,n[4]=tr.x,n[8]=Ge.x,n[1]=Zi.y,n[5]=tr.y,n[9]=Ge.y,n[2]=Zi.z,n[6]=tr.z,n[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],x=i[2],M=i[6],m=i[10],g=i[14],w=i[3],C=i[7],v=i[11],E=i[15],S=n[0],p=n[4],b=n[8],P=n[12],A=n[1],F=n[5],U=n[9],L=n[13],k=n[2],V=n[6],Z=n[10],G=n[14],K=n[3],W=n[7],j=n[11],xt=n[15];return r[0]=a*S+o*A+l*k+c*K,r[4]=a*p+o*F+l*V+c*W,r[8]=a*b+o*U+l*Z+c*j,r[12]=a*P+o*L+l*G+c*xt,r[1]=h*S+d*A+u*k+f*K,r[5]=h*p+d*F+u*V+f*W,r[9]=h*b+d*U+u*Z+f*j,r[13]=h*P+d*L+u*G+f*xt,r[2]=x*S+M*A+m*k+g*K,r[6]=x*p+M*F+m*V+g*W,r[10]=x*b+M*U+m*Z+g*j,r[14]=x*P+M*L+m*G+g*xt,r[3]=w*S+C*A+v*k+E*K,r[7]=w*p+C*F+v*V+E*W,r[11]=w*b+C*U+v*Z+E*j,r[15]=w*P+C*L+v*G+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],M=t[7],m=t[11],g=t[15],w=l*f-c*u,C=o*f-c*d,v=o*u-l*d,E=a*f-c*h,S=a*u-l*h,p=a*d-o*h;return e*(M*w-m*C+g*v)-i*(x*w-m*E+g*S)+n*(x*C-M*E+g*p)-r*(x*v-M*S+m*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],M=t[13],m=t[14],g=t[15],w=e*o-i*a,C=e*l-n*a,v=e*c-r*a,E=i*l-n*o,S=i*c-r*o,p=n*c-r*l,b=h*M-d*x,P=h*m-u*x,A=h*g-f*x,F=d*m-u*M,U=d*g-f*M,L=u*g-f*m,k=w*L-C*U+v*F+E*A-S*P+p*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return t[0]=(o*L-l*U+c*F)*V,t[1]=(n*U-i*L-r*F)*V,t[2]=(M*p-m*S+g*E)*V,t[3]=(u*S-d*p-f*E)*V,t[4]=(l*A-a*L-c*P)*V,t[5]=(e*L-n*A+r*P)*V,t[6]=(m*v-x*p-g*C)*V,t[7]=(h*p-u*v+f*C)*V,t[8]=(a*U-o*A+c*b)*V,t[9]=(i*A-e*U-r*b)*V,t[10]=(x*S-M*v+g*w)*V,t[11]=(d*v-h*S-f*w)*V,t[12]=(o*P-a*F-l*b)*V,t[13]=(e*F-i*P+n*b)*V,t[14]=(M*C-x*E-m*w)*V,t[15]=(h*E-d*C+u*w)*V,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,x=r*d,M=a*h,m=a*d,g=o*d,w=l*c,C=l*h,v=l*d,E=i.x,S=i.y,p=i.z;return n[0]=(1-(M+g))*E,n[1]=(f+v)*E,n[2]=(x-C)*E,n[3]=0,n[4]=(f-v)*S,n[5]=(1-(u+g))*S,n[6]=(m+w)*S,n[7]=0,n[8]=(x+C)*p,n[9]=(m-w)*p,n[10]=(1-(u+M))*p,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Dn.set(n[0],n[1],n[2]).length(),o=Dn.set(n[4],n[5],n[6]).length(),l=Dn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,d=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===ti)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Zn)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ti,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===ti)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Zn)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Dn=new N,ci=new Qt,gu=new N(0,0,0),xu=new N(1,1,1),Zi=new N,tr=new N,Ge=new N,rc=new Qt,ac=new Ti,Hi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ac.setFromEuler(this),this.setFromQuaternion(ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Kn=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_u=0,oc=new N,Nn=new Ti,Ui=new Qt,er=new N,hs=new N,yu=new N,vu=new Ti,lc=new N(1,0,0),cc=new N(0,1,0),hc=new N(0,0,1),uc={type:"added"},Mu={type:"removed"},Un={type:"childadded",child:null},So={type:"childremoved",child:null},wo=!0,To=!0,Pe=class s extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new Hi,i=new Ti,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Dt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=wo,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new Kn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(lc,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(hc,t)}translateOnAxis(t,e){return oc.copy(t).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lc,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?er.copy(t):er.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(hs,er,this.up):Ui.lookAt(er,hs,this.up),this.quaternion.setFromRotationMatrix(Ui),n&&(Ui.extractRotation(n.matrixWorld),Nn.setFromRotationMatrix(Ui),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(At("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uc),Un.child=t,this.dispatchEvent(Un),Un.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mu),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uc),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To=t}};Pe.DEFAULT_UP=new N(0,1,0);var re=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},bu={type:"move"},jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,i),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bu)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},mn={h:0,s:0,l:0};function Eo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=qt.workingColorSpace){if(t=hu(t,1),e=Yt(e,0,1),i=Yt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Eo(a,r,t+1/3),this.g=Eo(a,r,t),this.b=Eo(a,r,t-1/3)}return qt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=dh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return qt.workingToColorSpace(Ie.copy(this),t),Math.round(Yt(Ie.r*255,0,255))*65536+Math.round(Yt(Ie.g*255,0,255))*256+Math.round(Yt(Ie.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Ie.copy(this),e);let i=Ie.r,n=Ie.g,r=Ie.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Ne){qt.workingToColorSpace(Ie.copy(this),t);let e=Ie.r,i=Ie.g,n=Ie.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(mn),hi.s===0&&(hi.h=mn.h),mn.s===0&&(mn.h=hi.h);let i=_o(hi.h,mn.h,e),n=_o(hi.s,mn.s,e),r=_o(hi.l,mn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Nt;Nt.NAMES=dh;var vs=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vn=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new N,Fi=new N,Ao=new N,Oi=new N,Fn=new N,On=new N,dc=new N,Ro=new N,Co=new N,Io=new N,Po=new jt,Lo=new jt,Do=new jt,Ms=class s{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ui.subVectors(t,e),n.cross(ui);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ui.subVectors(n,e),Fi.subVectors(i,e),Ao.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Fi),l=ui.dot(Ao),c=Fi.dot(Fi),h=Fi.dot(Ao),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Po.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Po.fromBufferAttribute(t,e),Lo.fromBufferAttribute(t,i),Do.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Po,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(t,e,i,n){return ui.subVectors(i,e),Fi.subVectors(t,e),ui.cross(Fi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ui.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Fn.subVectors(n,i),On.subVectors(r,i),Ro.subVectors(t,i);let l=Fn.dot(Ro),c=On.dot(Ro);if(l<=0&&c<=0)return e.copy(i);Co.subVectors(t,n);let h=Fn.dot(Co),d=On.dot(Co);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Fn,a);Io.subVectors(t,r);let f=Fn.dot(Io),x=On.dot(Io);if(x>=0&&f<=x)return e.copy(r);let M=f*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(On,o);let m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return dc.subVectors(r,n),o=(d-h)/(d-h+(f-x)),e.copy(n).addScaledVector(dc,o);let g=1/(m+M+u);return a=M*g,o=u*g,e.copy(i).addScaledVector(Fn,a).addScaledVector(On,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ir.copy(i.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(us),nr.subVectors(this.max,us),Bn.subVectors(t.a,us),kn.subVectors(t.b,us),zn.subVectors(t.c,us),!No(Su,Bn,kn,zn,nr)))return!1;Ji.subVectors(kn,Bn),$i.subVectors(zn,kn),gn.subVectors(Bn,zn);let e=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-gn.z,gn.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,gn.z,0,-gn.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-gn.y,gn.x,0];return No(e,Bn,kn,zn,nr)?(sr.crossVectors(Ji,$i),e=[sr.x,sr.y,sr.z],No(e,Bn,kn,zn,nr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new N,new N,new N,new N,new N,new N,new N,new N],di=new N,ir=new ji,Bn=new N,kn=new N,zn=new N,Ji=new N,$i=new N,gn=new N,us=new N,nr=new N,sr=new N,xn=new N,Su=[1,0,0,0,1,0,0,0,1];function No(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){xn.fromArray(s,r);let o=n.x*Math.abs(xn.x)+n.y*Math.abs(xn.y)+n.z*Math.abs(xn.z),l=t.dot(xn),c=e.dot(xn),h=i.dot(xn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _e=new N,rr=new Ht,wu=0,bi=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rr.fromBufferAttribute(this,e),rr.applyMatrix3(t),this.setXY(e,rr.x,rr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):du(t,this.array)}};var bs=class extends bi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ss=class extends bi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends bi{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tu=new ji,ds=new N,Uo=new N,Qn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ds,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Uo)),this.expandByPoint(ds.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Eu=0,Qe=new Qt,Fo=new Pe,Hn=new N,Ve=new ji,fs=new ji,_i=new N,ar=new N,or=new N,fi=class s extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?Ss:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Dt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,i){return Qe.makeTranslation(t,e,i),this.applyMatrix4(Qe),this}scale(t,e,i){return Qe.makeScale(t,e,i),this.applyMatrix4(Qe),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hn).negate(),this.translate(Hn.x,Hn.y,Hn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(ar.addVectors(this.boundingBox.min,Ve.min),or.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(ar),this.boundingBox.expandByPoint(or)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(ar.addVectors(Ve.min,fs.min),or.addVectors(Ve.max,fs.max),Ve.expandByPoint(ar),Ve.expandByPoint(or)):(Ve.expandByPoint(fs.min),Ve.expandByPoint(fs.max))}Ve.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)_i.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(_i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_i.fromBufferAttribute(o,c),l&&(Hn.fromBufferAttribute(t,c),_i.add(Hn)),n=Math.max(n,i.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new N,l[P]=new N;let h=new N,d=new N,u=new N,f=new Ht,x=new Ht,M=new Ht,m=new N,g=new N;function w(P,A,F){c[P]=c[A]=c[F]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,F),f.fromBufferAttribute(r,P),x.fromBufferAttribute(r,A),M.fromBufferAttribute(r,F),d.sub(h),u.sub(h),x.sub(f),M.sub(f);let U=1/(x.x*M.y-M.x*x.y);isFinite(U)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-x.y).multiplyScalar(U),g.copy(u).multiplyScalar(x.x).addScaledVector(d,-M.x).multiplyScalar(U),o[P].add(m),o[A].add(m),o[F].add(m),l[P].add(g),l[A].add(g),l[F].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let P=0,A=C.length;P<A;++P){let F=C[P],U=F.start,L=F.count;for(let k=U,V=Math.min(t.count,U+L);k<V;k+=3)w(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new N,E=new N,S=new N,p=new N;function b(P){S.fromBufferAttribute(n,P),p.copy(S);let A=o[P];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),E.crossVectors(p,A);let U=E.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,U)}for(let P=0,A=i.count;P<A;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new bi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let g=0;g<h;g++)u[x++]=c[f++]}return new bi(u,h,d)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oo=new N,Au=new N,Ru=new Dt,We=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Oo.subVectors(i,e).cross(Au.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Oo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ru.getNormalMatrix(t),n=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cu=0,Qi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=ns,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=il,this.blendEquation=En,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new We().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new N,Bo=new N,lr=new N,cr=new N,ws=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Bo.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),cr.copy(this.origin).sub(Bo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lr),o=cr.dot(this.direction),l=-cr.dot(lr),c=cr.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Bo).addScaledVector(lr,u),f}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let i=ki.dot(this.direction),n=ki.dot(ki)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,x=e.x-a.x,M=e.y-a.y,m=e.z-a.z,g=i.x-a.x,w=i.y-a.y,C=i.z-a.z,v=Math.abs(l),E=Math.abs(c),S=Math.abs(h),p,b,P,A,F,U,L,k,V,Z,G,K;if(v>=E&&v>=S?(P=l,U=d,V=x,K=g,l>=0?(p=c,b=h,A=u,F=f,L=M,k=m,Z=w,G=C):(p=h,b=c,A=f,F=u,L=m,k=M,Z=C,G=w)):E>=S?(P=c,U=u,V=M,K=w,c>=0?(p=h,b=l,A=f,F=d,L=m,k=x,Z=C,G=g):(p=l,b=h,A=d,F=f,L=x,k=m,Z=g,G=C)):(P=h,U=f,V=m,K=C,h>=0?(p=l,b=c,A=d,F=u,L=x,k=M,Z=g,G=w):(p=c,b=l,A=u,F=d,L=M,k=x,Z=w,G=g)),P===0)return null;let W=p/P,j=b/P,xt=1/P,_t=A-W*U,Vt=F-j*U,J=L-W*V,pt=k-j*V,vt=Z-W*K,Et=G-j*K,mt=vt*pt-Et*J,Ft=_t*Et-Vt*vt,ge=J*Vt-pt*_t;if(n){if(mt<0||Ft<0||ge<0)return null}else if((mt<0||Ft<0||ge<0)&&(mt>0||Ft>0||ge>0))return null;let Rt=mt+Ft+ge;if(Rt===0)return null;let Kt=xt*(mt*U+Ft*V+ge*K);return(Rt>0?Kt<0:Kt>0)?null:this.at(Kt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fc=new Qt,_n=new ws,hr=new Qn,pc=new N,ur=new N,dr=new N,fr=new N,mc=new N,gc=new N,xc=new N,pr=new Ht,mr=new Ht,gr=new Ht,ko=new jt,xr=new jt,_c=new N,_r=new N,Bt=class extends Pe{constructor(t=new fi,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){xr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ko.fromBufferAttribute(a[c],e),o?xr.addScaledVector(ko,d):xr.addScaledVector(ko.sub(i),d))}i.add(xr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(r),_n.copy(t.ray).recast(t.near),!(hr.containsPoint(_n.origin)===!1&&(_n.intersectSphere(hr,pc)===null||_n.origin.distanceToSquared(pc)>(t.far-t.near)**2))&&(fc.copy(r).invert(),_n.copy(t.ray).applyMatrix4(fc),!(i.boundingBox!==null&&_n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_n)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let m=u[x],g=a[m.materialIndex],w=Math.max(m.start,f.start),C=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,E=C;v<E;v+=3){let S=o.getX(v),p=o.getX(v+1),b=o.getX(v+2);n=yr(this,g,t,i,c,h,d,S,p,b),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=x,g=M;m<g;m+=3){let w=o.getX(m),C=o.getX(m+1),v=o.getX(m+2);n=yr(this,a,t,i,c,h,d,w,C,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let m=u[x],g=a[m.materialIndex],w=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,E=C;v<E;v+=3){let S=v,p=v+1,b=v+2;n=yr(this,g,t,i,c,h,d,S,p,b),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=x,g=M;m<g;m+=3){let w=m,C=m+1,v=m+2;n=yr(this,a,t,i,c,h,d,w,C,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Iu(s,t,e,i,n,r,a,o){let l;if(t.side===Oe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===an,o),l===null)return null;_r.copy(o),_r.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:s}}function yr(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,ur),s.getVertexAttribute("position",l,dr),s.getVertexAttribute("position",c,fr);let h=Iu(s,t,e,i,ur,dr,fr,_c);if(h){let d=new N;Ms.getBarycoord(_c,ur,dr,fr,d),n&&(s.getVertexAttribute("uv",o,pr),s.getVertexAttribute("uv",l,mr),s.getVertexAttribute("uv",c,gr),h.uv=new Ht().addScaledVector(pr,d.x).addScaledVector(mr,d.y).addScaledVector(gr,d.z)),r&&(s.getVertexAttribute("uv1",o,pr),s.getVertexAttribute("uv1",l,mr),s.getVertexAttribute("uv1",c,gr),h.uv1=new Ht().addScaledVector(pr,d.x).addScaledVector(mr,d.y).addScaledVector(gr,d.z)),a&&(s.getVertexAttribute("normal",o,mc),s.getVertexAttribute("normal",l,gc),s.getVertexAttribute("normal",c,xc),h.normal=new N().addScaledVector(mc,d.x).addScaledVector(gc,d.y).addScaledVector(xc,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ms.getNormal(ur,dr,fr,u.normal),h.face=u,h.barycoord=d}return h}var kr=class extends Fe{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ue,h=ue,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=new Qn,Pu=new Ht(.5,.5),vr=new N,tn=class{constructor(t=new We,e=new We,i=new We,n=new We,r=new We,a=new We){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],M=r[9],m=r[10],g=r[11],w=r[12],C=r[13],v=r[14],E=r[15];if(n[0].setComponents(c-a,f-h,g-x,E-w).normalize(),n[1].setComponents(c+a,f+h,g+x,E+w).normalize(),n[2].setComponents(c+o,f+d,g+M,E+C).normalize(),n[3].setComponents(c-o,f-d,g-M,E-C).normalize(),i)n[4].setComponents(l,u,m,v).normalize(),n[5].setComponents(c-l,f-u,g-m,E-v).normalize();else if(n[4].setComponents(c-l,f-u,g-m,E-v).normalize(),e===ti)n[5].setComponents(c+l,f+u,g+m,E+v).normalize();else if(e===Zn)n[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yn)}intersectsSprite(t){yn.center.set(0,0,0);let e=Pu.distanceTo(t.center);return yn.radius=.7071067811865476+e,yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(yn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(vr.x=n.normal.x>0?t.max.x:t.min.x,vr.y=n.normal.y>0?t.max.y:t.min.y,vr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yc=new Qt,zr=class s{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new tn),i[n].setFromProjectionMatrix(yc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new tn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ts=class extends Fe{constructor(t=[],e=Wi,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mn=class extends Fe{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends Fe{constructor(t,e,i=pi,n,r,a,o=ue,l=ue,c,h=Si,d=1){if(h!==Si&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $n(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Es=class extends Gi{constructor(t,e=pi,i=Wi,n,r,a=ue,o=ue,l,c=Si){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},As=class extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ee=class s extends fi{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,n,a,2),x("x","z","y",1,-1,t,i,-e,n,a,3),x("x","y","z",1,-1,t,e,i,n,r,4),x("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function x(M,m,g,w,C,v,E,S,p,b,P){let A=v/p,F=E/b,U=v/2,L=E/2,k=S/2,V=p+1,Z=b+1,G=0,K=0,W=new N;for(let j=0;j<Z;j++){let xt=j*F-L;for(let _t=0;_t<V;_t++){let Vt=_t*A-U;W[M]=Vt*w,W[m]=xt*C,W[g]=k,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(_t/p),d.push(1-j/b),G+=1}}for(let j=0;j<b;j++)for(let xt=0;xt<p;xt++){let _t=u+xt+V*j,Vt=u+xt+V*(j+1),J=u+(xt+1)+V*(j+1),pt=u+(xt+1)+V*j;l.push(_t,Vt,pt),l.push(Vt,J,pt),K+=6}o.addGroup(f,K,P),f+=K,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xe=class s extends fi{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],x=0,M=[],m=i/2,g=0;w(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function w(){let v=new N,E=new N,S=0,p=(e-t)/i;for(let b=0;b<=r;b++){let P=[],A=b/r,F=A*(e-t)+t;for(let U=0;U<=n;U++){let L=U/n,k=L*l+o,V=Math.sin(k),Z=Math.cos(k);E.x=F*V,E.y=-A*i+m,E.z=F*Z,d.push(E.x,E.y,E.z),v.set(V,p,Z).normalize(),u.push(v.x,v.y,v.z),f.push(L,1-A),P.push(x++)}M.push(P)}for(let b=0;b<n;b++)for(let P=0;P<r;P++){let A=M[P][b],F=M[P+1][b],U=M[P+1][b+1],L=M[P][b+1];(t>0||P!==0)&&(h.push(A,F,L),S+=3),(e>0||P!==r-1)&&(h.push(F,U,L),S+=3)}c.addGroup(g,S,0),g+=S}function C(v){let E=x,S=new Ht,p=new N,b=0,P=v===!0?t:e,A=v===!0?1:-1;for(let U=1;U<=n;U++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),x++;let F=x;for(let U=0;U<=n;U++){let k=U/n*l+o,V=Math.cos(k),Z=Math.sin(k);p.x=P*Z,p.y=m*A,p.z=P*V,d.push(p.x,p.y,p.z),u.push(0,A,0),S.x=V*.5+.5,S.y=Z*.5*A+.5,f.push(S.x,S.y),x++}for(let U=0;U<n;U++){let L=E+U,k=F+U;v===!0?h.push(k,k+1,L):h.push(k+1,k,L),b+=3}c.addGroup(g,b,v===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class s extends fi{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],x=[],M=[],m=[];for(let g=0;g<h;g++){let w=g*u-a;for(let C=0;C<c;C++){let v=C*d-r;x.push(v,-w,0),M.push(0,0,1),m.push(C/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let C=w+c*g,v=w+c*(g+1),E=w+1+c*(g+1),S=w+1+c*g;f.push(C,v,S),f.push(v,E,S)}this.setIndex(f),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(M,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vi=class s extends fi{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],x=[],M=[],m=[];for(let g=0;g<=i;g++){let w=[],C=g/i,v=a+C*o,E=t*Math.cos(v),S=Math.sqrt(t*t-E*E),p=0;g===0&&a===0?p=.5/e:g===i&&l===Math.PI&&(p=-.5/e);for(let b=0;b<=e;b++){let P=b/e,A=n+P*r;d.x=-S*Math.cos(A),d.y=E,d.z=S*Math.sin(A),x.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(P+p,1-C),w.push(c++)}h.push(w)}for(let g=0;g<i;g++)for(let w=0;w<e;w++){let C=h[g][w+1],v=h[g][w],E=h[g+1][w],S=h[g+1][w+1];(g!==0||a>0)&&f.push(C,v,S),(g!==i-1||l<Math.PI)&&f.push(v,E,S)}this.setIndex(f),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(M,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ai=class s extends fi{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new N,f=new N,x=new N;for(let M=0;M<=i;M++){let m=a+M/i*o;for(let g=0;g<=n;g++){let w=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(w),f.y=(t+e*Math.cos(m))*Math.sin(w),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(w),u.y=t*Math.sin(w),x.subVectors(f,u).normalize(),h.push(x.x,x.y,x.z),d.push(g/n),d.push(M/i)}}for(let M=1;M<=i;M++)for(let m=1;m<=n;m++){let g=(n+1)*M+m-1,w=(n+1)*(M-1)+m-1,C=(n+1)*(M-1)+m,v=(n+1)*M+m;l.push(g,w,v),l.push(w,C,v)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(vc(n))n.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(vc(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Le(s){let t={};for(let e=0;e<s.length;e++){let i=Cn(s[e]);for(let n in i)t[n]=i[n]}return t}function vc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Lu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var za={clone:Cn,merge:Le},Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cn(t.uniforms),this.uniformsGroups=Lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Dt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hr=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ae=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gr=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vr=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Mr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var en=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wr=class extends en{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Go,endingEnd:Go}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vo:r=t,o=2*e-i;break;case Wo:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vo:a=t,l=2*i-e;break;case Wo:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(i-e)/(n-e),M=x*x,m=M*x,g=-u*m+2*u*M-u*x,w=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*x+1,C=(-1-f)*m+(1.5+f)*M+.5*x,v=f*m-f*M;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+w*a[c+E]+C*a[l+E]+v*a[d+E];return r}},Xr=class extends en{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},qr=class extends en{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Yr=class extends en{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(i-e)/(n-e),M=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*x;return r}let u=o*2,f=t-1;for(let x=0;x!==o;++x){let M=a[c+x],m=a[l+x],g=f*u+x*2,w=d[g],C=d[g+1],v=t*u+x*2,E=h[v],S=h[v+1],p=Fu(i,e,w,E,n);r[x]=fh(p,M,C,S,m)}return r}};function fh(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Uu(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Fu(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=fh(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Uu(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qe=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gn(e,this.TimeBufferType),this.values=Gn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gn(t.times,Array),values:Gn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Mr(t.settings)&&(i.settings={inTangents:Gn(t.settings.inTangents,Array),outTangents:Gn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ps:e=this.InterpolantFactoryMethodDiscrete;break;case Ur:e=this.InterpolantFactoryMethodLinear;break;case Tr:e=this.InterpolantFactoryMethodSmooth;break;case Ho:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return Ur;case this.InterpolantFactoryMethodSmooth:return Tr;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Mr(this.settings)&&(Mc(this.settings.inTangents,t),Mc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Mr(this.settings)&&(bc(this.settings.inTangents,t),bc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(At("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(At("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){At("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){At("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&cu(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){At("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Tr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let x=0;x!==i;++x){let M=e[d+x];if(M!==e[u+x]||M!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Mr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Mc(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function bc(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}qe.prototype.ValueTypeName="";qe.prototype.TimeBufferType=Float32Array;qe.prototype.ValueBufferType=Float32Array;qe.prototype.DefaultInterpolation=Ur;var nn=class extends qe{constructor(t,e,i){super(t,e,i)}};nn.prototype.ValueTypeName="bool";nn.prototype.ValueBufferType=Array;nn.prototype.DefaultInterpolation=ps;nn.prototype.InterpolantFactoryMethodLinear=void 0;nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends qe{constructor(t,e,i,n){super(t,e,i,n)}};Zr.prototype.ValueTypeName="color";var Jr=class extends qe{constructor(t,e,i,n){super(t,e,i,n)}};Jr.prototype.ValueTypeName="number";var $r=class extends en{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rs=class extends qe{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new $r(this.times,this.values,this.getValueSize(),t)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var sn=class extends qe{constructor(t,e,i){super(t,e,i)}};sn.prototype.ValueTypeName="string";sn.prototype.ValueBufferType=Array;sn.prototype.DefaultInterpolation=ps;sn.prototype.InterpolantFactoryMethodLinear=void 0;sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends qe{constructor(t,e,i,n){super(t,e,i,n)}};Kr.prototype.ValueTypeName="vector";var jr=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ph=new jr,Qr=class{constructor(t){this.manager=t!==void 0?t:ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var rn=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cs=class extends rn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zo=new Qt,Sc=new N,wc=new N,ts=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=ke,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tn,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sc),wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(zo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Zn||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},br=new N,Sr=new Ti,yi=new N,Is=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(br,Sr,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,Sr,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(br,Sr,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,Sr,yi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Ki=new N,Tc=new Ht,Ec=new Ht,pe=class extends Is{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Ec),e.subVectors(Ec,Tc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xo=class extends ts{constructor(){super(new pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=_s*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ps=class extends rn{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Xo}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},qo=class extends ts{constructor(){super(new pe(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends rn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new qo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ds=class extends Is{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yo=class extends ts{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bn=class extends rn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Yo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ns=class extends rn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Vn=-90,Wn=1,es=class extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pe(Vn,Wn,t,e);n.layers=this.layers,this.add(n);let r=new pe(Vn,Wn,t,e);r.layers=this.layers,this.add(r);let a=new pe(Vn,Wn,t,e);a.layers=this.layers,this.add(a);let o=new pe(Vn,Wn,t,e);o.layers=this.layers,this.add(o);let l=new pe(Vn,Wn,t,e);l.layers=this.layers,this.add(l);let c=new pe(Vn,Wn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ta=class extends pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var El="\\[\\]\\.:\\/",Ou=new RegExp("["+El+"]","g"),Al="[^"+El+"]",Bu="[^"+El.replace("\\.","")+"]",ku=/((?:WC+[\/:])*)/.source.replace("WC",Al),zu=/(WCOD+)?/.source.replace("WCOD",Bu),Hu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),Gu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),Vu=new RegExp("^"+ku+zu+Hu+Gu+"$"),Wu=["material","materials","bones","map"],wr=["__proto__","constructor","prototype"],Zo=class{constructor(t,e,i){let n=i||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ou,"")}static parseTrackName(t){let e=Vu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Wu.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wr.includes(i)||wr.includes(e.objectIndex)||wr.includes(n)||wr.includes(r)){At("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){At("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){At("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){At("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;At("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){At("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=Zo;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kg=new Float32Array(1);var Ac=new Qt,Sn=class{constructor(t,e,i=0,n=1/0){this.ray=new ws(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Kn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):At("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ac.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ac),this}intersectObject(t,e=!0,i=[]){return Jo(t,this,i,e),i.sort(Rc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Jo(t[n],this,i,e);return i.sort(Rc),i}};function Rc(s,t){return s.distance-t.distance}function Jo(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Jo(r[a],t,e,!0)}}var $o=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Rl(s,t,e,i){let n=Xu(i);switch(e){case gl:return s*t;case _l:return s*t/n.components*n.byteLength;case ra:return s*t/n.components*n.byteLength;case ln:return s*t*2/n.components*n.byteLength;case aa:return s*t*2/n.components*n.byteLength;case xl:return s*t*3/n.components*n.byteLength;case mi:return s*t*4/n.components*n.byteLength;case oa:return s*t*4/n.components*n.byteLength;case Bs:case ks:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zs:case Hs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ca:case ua:return Math.max(s,16)*Math.max(t,8)/4;case la:case ha:return Math.max(s,8)*Math.max(t,8)/2;case da:case fa:case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case pa:case Gs:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case La:case Da:case Na:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ua:case Fa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Vs:case Oa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xu(s){switch(s){case ke:case dl:return{byteLength:1,components:1};case ss:case fl:case Ye:return{byteLength:2,components:1};case na:case sa:return{byteLength:2,components:4};case pi:case ia:case si:return{byteLength:4,components:1};case pl:case ml:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fh(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Yu(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=s.HALF_FLOAT;else if(h instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let x=1;x<u.length;x++){let M=u[f],m=u[x];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++f,u[f]=m)}u.length=f+1;for(let x=0,M=u.length;x<M;x++){let m=u[x];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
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
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,id=`#ifdef USE_BATCHING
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
#endif`,nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,od=`#ifdef USE_IRIDESCENCE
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
#endif`,ld=`#ifdef USE_BUMPMAP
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xd=`#define PI 3.141592653589793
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
} // validated`,_d=`vec3 transformedNormal = objectNormal;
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
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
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
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kd=`#ifdef USE_ANISOTROPY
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
#endif`,zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wd=`PhysicalMaterial material;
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
#endif`,Xd=`uniform sampler2D dfgLUT;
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
}`,qd=`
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sf=`#if defined( USE_POINTS_UV )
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
#endif`,rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lf=`#if defined( USE_MORPHCOLORS )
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
#endif`,cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`#ifdef USE_MORPHTARGETS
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
#endif`,uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xf=`#ifdef USE_NORMALMAP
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
#endif`,_f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Df=`float getShadowMask() {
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
}`,Nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,Ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Of=`#ifdef USE_SKINNING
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
#endif`,Bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Vf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jf=`uniform sampler2D t2D;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform float backgroundBlurriness;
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`#include <common>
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
}`,ep=`#if DEPTH_PACKING == 3200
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
}`,ip=`#define DISTANCE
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
}`,np=`#define DISTANCE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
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
}`,op=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#define LAMBERT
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
}`,up=`#define LAMBERT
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
}`,dp=`#define MATCAP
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
}`,fp=`#define MATCAP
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
}`,pp=`#define NORMAL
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
}`,mp=`#define NORMAL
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
}`,gp=`#define PHONG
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
}`,xp=`#define PHONG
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
}`,_p=`#define STANDARD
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
}`,yp=`#define STANDARD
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
}`,vp=`#define TOON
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
}`,Mp=`#define TOON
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
}`,bp=`uniform float size;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Tp=`uniform vec3 color;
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
}`,Ep=`uniform float rotation;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Zu,alphahash_pars_fragment:Ju,alphamap_fragment:$u,alphamap_pars_fragment:Ku,alphatest_fragment:ju,alphatest_pars_fragment:Qu,aomap_fragment:td,aomap_pars_fragment:ed,batching_pars_vertex:id,batching_vertex:nd,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:dd,color_fragment:fd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:xd,defaultnormal_vertex:_d,displacementmap_pars_vertex:yd,displacementmap_vertex:vd,emissivemap_fragment:Md,emissivemap_pars_fragment:bd,colorspace_fragment:Sd,colorspace_pars_fragment:wd,envmap_fragment:Td,envmap_common_pars_fragment:Ed,envmap_pars_fragment:Ad,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:kd,envmap_vertex:Cd,fog_vertex:Id,fog_pars_vertex:Pd,fog_fragment:Ld,fog_pars_fragment:Dd,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Od,lights_pars_begin:Bd,lights_toon_fragment:zd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Vd,lights_physical_fragment:Wd,lights_physical_pars_fragment:Xd,lights_fragment_begin:qd,lights_fragment_maps:Yd,lights_fragment_end:Zd,lightprobes_pars_fragment:Jd,logdepthbuf_fragment:$d,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:jd,logdepthbuf_vertex:Qd,map_fragment:tf,map_pars_fragment:ef,map_particle_fragment:nf,map_particle_pars_fragment:sf,metalnessmap_fragment:rf,metalnessmap_pars_fragment:af,morphinstance_vertex:of,morphcolor_vertex:lf,morphnormal_vertex:cf,morphtarget_pars_vertex:hf,morphtarget_vertex:uf,normal_fragment_begin:df,normal_fragment_maps:ff,normal_pars_fragment:pf,normal_pars_vertex:mf,normal_vertex:gf,normalmap_pars_fragment:xf,clearcoat_normal_fragment_begin:_f,clearcoat_normal_fragment_maps:yf,clearcoat_pars_fragment:vf,iridescence_pars_fragment:Mf,opaque_fragment:bf,packing:Sf,premultiplied_alpha_fragment:wf,project_vertex:Tf,dithering_fragment:Ef,dithering_pars_fragment:Af,roughnessmap_fragment:Rf,roughnessmap_pars_fragment:Cf,shadowmap_pars_fragment:If,shadowmap_pars_vertex:Pf,shadowmap_vertex:Lf,shadowmask_pars_fragment:Df,skinbase_vertex:Nf,skinning_pars_vertex:Uf,skinning_vertex:Ff,skinnormal_vertex:Of,specularmap_fragment:Bf,specularmap_pars_fragment:kf,tonemapping_fragment:zf,tonemapping_pars_fragment:Hf,transmission_fragment:Gf,transmission_pars_fragment:Vf,uv_pars_fragment:Wf,uv_pars_vertex:Xf,uv_vertex:qf,worldpos_vertex:Yf,background_vert:Zf,background_frag:Jf,backgroundCube_vert:$f,backgroundCube_frag:Kf,cube_vert:jf,cube_frag:Qf,depth_vert:tp,depth_frag:ep,distance_vert:ip,distance_frag:np,equirect_vert:sp,equirect_frag:rp,linedashed_vert:ap,linedashed_frag:op,meshbasic_vert:lp,meshbasic_frag:cp,meshlambert_vert:hp,meshlambert_frag:up,meshmatcap_vert:dp,meshmatcap_frag:fp,meshnormal_vert:pp,meshnormal_frag:mp,meshphong_vert:gp,meshphong_frag:xp,meshphysical_vert:_p,meshphysical_frag:yp,meshtoon_vert:vp,meshtoon_frag:Mp,points_vert:bp,points_frag:Sp,shadow_vert:wp,shadow_frag:Tp,sprite_vert:Ep,sprite_frag:Ap},Ys=class extends Ee{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ts(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ee(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:Tn});r.uniforms.tEquirect.value=e;let a=new Bt(n,r),o=e.minFilter;return e.minFilter===An&&(e.minFilter=Ue),new es(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Va=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new es(1,10,null),this._boxMesh=new Bt(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Wi||t.mapping===on?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wa(s,t,e){return new Ys(s,{minFilter:An,generateMipmaps:t,type:Ye,colorSpace:ms,depthBuffer:e})}function as(s,t,e){return new ii({name:s,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Oe,blending:Tn,depthTest:!1,depthWrite:!1})}function mh(s){return as(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gh(s){return as(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rp=256,xh=256,Cp=512,Pl=class{constructor(t){this._cubeMapGenerator=new Va(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ka(6/r),16),Rp),o=Math.min(2*a,xh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Wa(a,!1,!1),i.texture.minFilter=Ue);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ip());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Wi||t.mapping===on?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ka(n),xh),Cp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ip(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ft={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Pi={basic:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Le([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Le([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Le([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Le([ft.points,ft.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Le([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Le([ft.common,ft.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Le([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Le([ft.sprite,ft.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Le([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Le([ft.lights,ft.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Pi.physical={uniforms:Le([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Ha={r:0,b:0,g:0},Pp=new Qt,Oh=new Dt;Oh.set(-1,0,0,0,1,0,0,0,1);function Lp(s,t,e,i,n,r){let a=new Nt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function M(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Wi||p===on||p===Fs||p===Os)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=t.get(S)}return S}function m(E){let S=E.background,p=f.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(E,p));let b=E.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new Pl(s)),p.renderTarget=x.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(E){let S=!1,p=M(E);p===null?C(a,o):p&&p.isColor&&(C(p,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function w(E,S){let p=M(S);p&&p.isCubeTexture?(c===void 0&&(c=new Bt(new ee(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Cn(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Oh),c.material.toneMapped=qt.getTransfer(p.colorSpace)!==$t,(h!==p||d!==p.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Bt(new ei(2,2),new ii({name:"BackgroundMaterial",uniforms:Cn(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qt.getTransfer(p.colorSpace)!==$t,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function C(E,S){E.getRGB(Ha,Tl(s)),e.buffers.color.setClear(Ha.r,Ha.g,Ha.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,C(a,o)},render:g,addToRenderList:w,dispose:v}}function Dp(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(F,U,L,k,V){let Z=!1,G=d(F,k,L,U);r!==G&&(r=G,c(r.object)),Z=f(F,k,L,V),Z&&x(F,k,L,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(F,U,L,k),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function d(F,U,L,k){let V=k.wireframe===!0,Z=i[U.id];Z===void 0&&(Z={},i[U.id]=Z);let G=F.isInstancedMesh===!0?F.id:0,K=Z[G];K===void 0&&(K={},Z[G]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let j=W[V];return j===void 0&&(j=u(l()),W[V]=j),j}function u(F){let U=[],L=[],k=[];for(let V=0;V<e;V++)U[V]=0,L[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:k,object:F,attributes:{},index:null}}function f(F,U,L,k){let V=r.attributes,Z=U.attributes,G=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let xt=V[W],_t=Z[W];if(_t===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(_t=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(_t=F.instanceColor)),xt===void 0||xt.attribute!==_t||_t&&xt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function x(F,U,L,k){let V={},Z=U.attributes,G=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let xt=Z[W];xt===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor));let _t={};_t.attribute=xt,xt&&xt.data&&(_t.data=xt.data),V[W]=_t,G++}r.attributes=V,r.attributesNum=G,r.index=k}function M(){let F=r.newAttributes;for(let U=0,L=F.length;U<L;U++)F[U]=0}function m(F){g(F,0)}function g(F,U){let L=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;L[F]=1,k[F]===0&&(s.enableVertexAttribArray(F),k[F]=1),V[F]!==U&&(s.vertexAttribDivisor(F,U),V[F]=U)}function w(){let F=r.newAttributes,U=r.enabledAttributes;for(let L=0,k=U.length;L<k;L++)U[L]!==F[L]&&(s.disableVertexAttribArray(L),U[L]=0)}function C(F,U,L,k,V,Z,G){G===!0?s.vertexAttribIPointer(F,U,L,V,Z):s.vertexAttribPointer(F,U,L,k,V,Z)}function v(F,U,L,k){M();let V=k.attributes,Z=L.getAttributes(),G=U.defaultAttributeValues;for(let K in Z){let W=Z[K];if(W.location>=0){let j=V[K];if(j===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),j!==void 0){let xt=j.normalized,_t=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;let J=Vt.buffer,pt=Vt.type,vt=Vt.bytesPerElement,Et=pt===s.INT||pt===s.UNSIGNED_INT||j.gpuType===ia;if(j.isInterleavedBufferAttribute){let mt=j.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ge=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt,mt.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Rt=0;Rt<W.locationSize;Rt++)C(W.location+Rt,_t/W.locationSize,pt,xt,Ft*vt,(ge+_t/W.locationSize*Rt)*vt,Et)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt,j.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let mt=0;mt<W.locationSize;mt++)C(W.location+mt,_t/W.locationSize,pt,xt,_t*vt,_t/W.locationSize*mt*vt,Et)}}else if(G!==void 0){let xt=G[K];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(W.location,xt);break;case 3:s.vertexAttrib3fv(W.location,xt);break;case 4:s.vertexAttrib4fv(W.location,xt);break;default:s.vertexAttrib1fv(W.location,xt)}}}}w()}function E(){P();for(let F in i){let U=i[F];for(let L in U){let k=U[L];for(let V in k){let Z=k[V];for(let G in Z)h(Z[G].object),delete Z[G];delete k[V]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let U=i[F.id];for(let L in U){let k=U[L];for(let V in k){let Z=k[V];for(let G in Z)h(Z[G].object),delete Z[G];delete k[V]}}delete i[F.id]}function p(F){for(let U in i){let L=i[U];for(let k in L){let V=L[k];if(V[F.id]===void 0)continue;let Z=V[F.id];for(let G in Z)h(Z[G].object),delete Z[G];delete V[F.id]}}}function b(F){for(let U in i){let L=i[U],k=F.isInstancedMesh===!0?F.id:0,V=L[k];if(V!==void 0){for(let Z in V){let G=V[Z];for(let K in G)h(G[K].object),delete G[K];delete V[Z]}delete L[k],Object.keys(L).length===0&&delete i[U]}}}function P(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:m,disableUnusedAttributes:w}}function Np(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Up(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(p){return!(p!==mi&&i.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==ke&&p!==si&&!b&&i.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:v,maxSamples:E,samples:S}}function Fp(s){let t=this,e=null,i=0,n=!1,r=!1,a=new We,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||x===null||x.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,C=w*4,v=g.clippingState||null;l.value=v,v=h(x,u,C,f);for(let E=0;E!==C;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,x){let M=d!==null?d.length:0,m=null;if(M!==0){if(m=l.value,x!==!0||m===null){let g=f+M*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,v=f;C!==M;++C,v+=4)a.copy(d[C]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var _h=256,Op=3,Bp=20,Bh=256,kh=16,kp=3,zp=new N,Hp=new Nt,Xa=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Va(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=zp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Hp));let m=new es(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_h,ka(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===on?this._setSize(t.image.length===0?_h:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wa(t,!1,!1),i=Math.log2(t)-Op;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gp(),this._integrationMaterial=Vp());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kh);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-kp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wp());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Gp(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bh}u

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
	`)}function Vp(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kh}},`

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
	`)}function Wp(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bp}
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
	`)}function Xp(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Fs||f===Os)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new Ys(x.height);return M.fromEquirectangularTexture(s,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Fs||f===Os,M=f===Wi||f===on;if(x||M){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Xa(s)),m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return x&&w&&w.height>0||M&&w&&l(w)?(i===null&&(i=new Xa(s)),m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Fs?u.mapping=Wi:f===Os&&(u.mapping=on),u}function l(u){let f=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function qp(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Mi("WebGLRenderer: "+i+" extension not supported."),n}}}function Yp(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(x=>delete n[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete n[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return n[M.id]!==void 0||(M.addEventListener("dispose",o),n[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let m in M)t.update(M[m],s.ARRAY_BUFFER)}function d(x){let M=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let w=M!==null?M.count:m.count-1,C=m.count>=65535?Ss:bs,v=new C(Math.ceil(w/3)*6,1),E=v.array;if(M!==null){let p=M.array;g=M.version;for(let b=0,P=0;b<w;b+=3){let A=p[b+0],F=p[b+1],U=p[b+2];E[P++]=A,E[P++]=F,E[P++]=F,E[P++]=U,E[P++]=U,E[P++]=A}}else{g=m.version;for(let p=0,b=0;p<w;p+=3){let P=p+0,A=p+1,F=p+2;E[b++]=P,E[b++]=A,E[b++]=A,E[b++]=F,E[b++]=F,E[b++]=P}}v.version=g;let S=r.get(x);S&&t.remove(S),r.set(x,v)}function u(x){let M=r.get(x);if(M){let m=x.index;m!==null&&M.version<m.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in n){let M=n[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Zp(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];e.update(M,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jp(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:At("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function $p(s,t,e){let i=new WeakMap,n=new jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let P=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],C=0;f===!0&&(C=1),x===!0&&(C=2),M===!0&&(C=3);let v=o.attributes.position.count*C,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*E*4*d),p=new ys(S,v,E,d);p.type=si,p.needsUpdate=!0;let b=C*4;for(let A=0;A<d;A++){let F=m[A],U=g[A],L=w[A],k=v*E*4*A;for(let V=0;V<F.count;V++){let Z=V*b;f===!0&&(n.fromBufferAttribute(F,V),S[k+Z+0]=n.x,S[k+Z+1]=n.y,S[k+Z+2]=n.z,S[k+Z+3]=0),x===!0&&(n.fromBufferAttribute(U,V),S[k+Z+4]=n.x,S[k+Z+5]=n.y,S[k+Z+6]=n.z,S[k+Z+7]=0),M===!0&&(n.fromBufferAttribute(L,V),S[k+Z+8]=n.x,S[k+Z+9]=n.y,S[k+Z+10]=n.z,S[k+Z+11]=L.itemSize===4?n.w:1)}}u={count:d,texture:p,size:new Ht(v,E)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Kp(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var jp={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[Us]:"ACES_FILMIC_TONE_MAPPING",[ll]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[ol]:"CUSTOM_TONE_MAPPING"};function Qp(s,t,e,i,n,r){let a=new Ee(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new fi;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let d=new Hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Bt(h,d),f=new Ds(-1,1,1,-1,0,1),x=null,M=null,m=!1,g,w=null,C=[],v=!1,E=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let b=0;b<C.length;b++){let P=C[b];P.setSize&&P.setSize(S,p)}},this.setEffects=function(S){C=S,v=C.length>0&&C[0].isRenderPass===!0;let p=a.width,b=a.height;C.length>0&&o===null&&(o=new Ee(p,b,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),l=new Ee(p,b,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let P=n===!0&&C.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Gi(p,b),r===!0&&(c.format=Ci,c.type=Rn)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<C.length;A++){let F=C[A];F.setSize&&F.setSize(p,b),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,p){if(m||S.toneMapping===Ri&&C.length===0)return!1;if(w=p,p!==null){let b=p.width,P=p.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return v===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ri,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,m=!0;let p=performance.now(),b=(p-E)/1e3;E=p;let P=a,A=o;for(let F=0;F<C.length;F++){let U=C[F];U.enabled!==!1&&(U.render(S,A,P,b),U.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(x!==S.outputColorSpace||M!==S.toneMapping){x=S.outputColorSpace,M=S.toneMapping,d.defines={},qt.getTransfer(x)===$t&&(d.defines.SRGB_TRANSFER="");let F=jp[M];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(w),S.render(u,f),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var zh=new Fe,Hh=new Gi(1,1),Gh=new Es(1),Vh=new ys,Wh=new Br,Xh=new Ts,yh=[],vh=[],Mh=new Float32Array(16),bh=new Float32Array(9),Sh=new Float32Array(4);function os(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=yh[n];if(r===void 0&&(r=new Float32Array(n),yh[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ya(s,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function tm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function em(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),be(e,t)}}function im(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),be(e,t)}}function nm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),be(e,t)}}function sm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;Sh.set(i),s.uniformMatrix2fv(this.addr,!1,Sh),be(e,i)}}function rm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;bh.set(i),s.uniformMatrix3fv(this.addr,!1,bh),be(e,i)}}function am(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;Mh.set(i),s.uniformMatrix4fv(this.addr,!1,Mh),be(e,i)}}function om(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function lm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),be(e,t)}}function cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),be(e,t)}}function hm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),be(e,t)}}function um(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function dm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),be(e,t)}}function fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),be(e,t)}}function pm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),be(e,t)}}function Za(s){return s.version===0&&(s.compareFunction=Ml,s.needsUpdate=!0),s}function mm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Za(Hh):r=zh,e.setTexture2D(t||r,n)}function gm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Wh,n)}function xm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Za(Gh):r=Xh,e.setTextureCube(t||r,n)}function _m(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Vh,n)}function ym(s){switch(s){case 5126:return tm;case 35664:return em;case 35665:return im;case 35666:return nm;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return dm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return _m}}function vm(s,t){s.uniform1fv(this.addr,t)}function Mm(s,t){let e=os(t,this.size,2);s.uniform2fv(this.addr,e)}function bm(s,t){let e=os(t,this.size,3);s.uniform3fv(this.addr,e)}function Sm(s,t){let e=os(t,this.size,4);s.uniform4fv(this.addr,e)}function wm(s,t){let e=os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Tm(s,t){let e=os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Em(s,t){let e=os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Am(s,t){s.uniform1iv(this.addr,t)}function Rm(s,t){s.uniform2iv(this.addr,t)}function Cm(s,t){s.uniform3iv(this.addr,t)}function Im(s,t){s.uniform4iv(this.addr,t)}function Pm(s,t){s.uniform1uiv(this.addr,t)}function Lm(s,t){s.uniform2uiv(this.addr,t)}function Dm(s,t){s.uniform3uiv(this.addr,t)}function Nm(s,t){s.uniform4uiv(this.addr,t)}function Um(s,t,e){let i=this.cache,n=t.length,r=Ya(e,n);Me(i,r)||(s.uniform1iv(this.addr,r),be(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Za(Hh):a=zh;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Fm(s,t,e){let i=this.cache,n=t.length,r=Ya(e,n);Me(i,r)||(s.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Wh,r[a])}function Om(s,t,e){let i=this.cache,n=t.length,r=Ya(e,n);Me(i,r)||(s.uniform1iv(this.addr,r),be(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Za(Gh):a=Xh;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Bm(s,t,e){let i=this.cache,n=t.length,r=Ya(e,n);Me(i,r)||(s.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Vh,r[a])}function km(s){switch(s){case 5126:return vm;case 35664:return Mm;case 35665:return bm;case 35666:return Sm;case 35674:return wm;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Im;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}var Ll=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}},Dl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}},Nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function wh(s,t){s.seq.push(t),s.map[t.id]=t}function zm(s,t,e){let i=s.name,n=i.length;for(Cl.lastIndex=0;;){let r=Cl.exec(i),a=Cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){wh(e,c===void 0?new Ll(o,s,t):new Dl(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Nl(o),wh(e,d)),e=d}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zm(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Th(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Hm=37297,Gm=0;function Vm(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Eh=new Dt;function Wm(s){qt._getMatrix(Eh,qt.workingColorSpace,s);let t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case gs:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ah(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vm(s.getShaderSource(t),o)}else return r}function Xm(s,t){let e=Wm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qm={[sl]:"Linear",[rl]:"Reinhard",[al]:"Cineon",[Us]:"ACESFilmic",[ll]:"AgX",[cl]:"Neutral",[ol]:"Custom"};function Ym(s,t){let e=qm[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ga=new N;function Zm(){qt.getLuminanceCoefficients(Ga);let s=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function $m(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Km(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function qs(s){return s!==""}function Rh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ch(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(s){return s.replace(jm,Qm)}function Qm(s,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ul(e)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(s){return s.replace(tg,eg)}function eg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ph(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ig={[wn]:"SHADOWMAP_TYPE_PCF",[is]:"SHADOWMAP_TYPE_VSM"};function ng(s){return ig[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sg={[on]:"ENVMAP_MODE_REFRACTION"};function rg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":sg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ag={[nl]:"ENVMAP_BLENDING_MULTIPLY",[$c]:"ENVMAP_BLENDING_MIX",[Kc]:"ENVMAP_BLENDING_ADD"};function og(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ag[s.combine]||"ENVMAP_BLENDING_NONE"}function lg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ng(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rg(e),d=og(e),u=Jm(e),f=$m(r),x=n.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qs).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qs).join(`
`),m.length>0&&(m+=`
`)):(M=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),m=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?zt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Xm("linearToOutputTexel",e.outputColorSpace),Zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),a=Ul(a),a=Rh(a,e),a=Ch(a,e),o=Ul(o),o=Rh(o,e),o=Ch(o,e),a=Ih(a),o=Ih(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+M+a,C=g+m+o,v=Th(n,n.VERTEX_SHADER,w),E=Th(n,n.FRAGMENT_SHADER,C);n.attachShader(x,v),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function S(A){if(s.debug.checkShaderErrors){let F=n.getProgramInfoLog(x)||"",U=n.getShaderInfoLog(v)||"",L=n.getShaderInfoLog(E)||"",k=F.trim(),V=U.trim(),Z=L.trim(),G=!0,K=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,v,E);else{let W=Ah(n,v,"vertex"),j=Ah(n,E,"fragment");At("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+W+`
`+j)}else k!==""?Lt("WebGLProgram: Program Info Log:",k):(V===""||Z==="")&&(K=!1);K&&(A.diagnostics={runnable:G,programLog:k,vertexShader:{log:V,prefix:M},fragmentShader:{log:Z,prefix:m}})}n.deleteShader(v),n.deleteShader(E),p=new rs(n,x),b=Km(n,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(x,Hm)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=E,this}var cg=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ol(t),e.set(t,i)),i}},Ol=class{constructor(t){this.id=cg++,this.code=t,this.usedTimes=0}};function hg(s){return s===ln||s===Gs||s===Vs}function ug(s,t,e,i,n,r){let a=new Kn,o=new Fl,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,b,P,A,F,U){let L=A.fog,k=F.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=t.get(p.envMap||V,Z),K=u[p.type],W=i.precision;p.precision!==null&&(W=i.getMaxPrecision(p.precision),W!==p.precision&&Lt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xt=j!==void 0?j.length:0,_t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Vt,J,pt,vt;if(K){let dt=Pi[K];Vt=dt.vertexShader,J=dt.fragmentShader}else{Vt=p.vertexShader,J=p.fragmentShader;let dt=o.getVertexShaderStage(p),kt=o.getFragmentShaderStage(p);o.update(p,dt,kt),pt=dt.id,vt=kt.id}let Et=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,ge=F.isBatchedMesh===!0,Rt=!!p.map,Kt=!!p.matcap,oe=!!G,Wt=oe&&G.isPMREMTexture===!0,we=!!p.aoMap,de=!!p.lightMap,Je=!!p.bumpMap&&p.wireframe===!1,le=!!p.normalMap,ai=!!p.displacementMap,Te=!!p.emissiveMap,He=!!p.metalnessMap,$e=!!p.roughnessMap,Ke=p.anisotropy>0,D=p.clearcoat>0,je=p.diffuseRoughness>0,ce=p.dispersion>0,he=p.retroreflectivity>0,rt=p.iridescence>0,ye=p.sheen>0,Ct=p.transmission>0,Ut=Ke&&!!p.anisotropyMap,T=D&&!!p.clearcoatMap,_=D&&!!p.clearcoatNormalMap,O=D&&!!p.clearcoatRoughnessMap,Q=je&&!!p.diffuseRoughnessMap,$=rt&&!!p.iridescenceMap,nt=rt&&!!p.iridescenceThicknessMap,at=ye&&!!p.sheenColorMap,q=ye&&!!p.sheenRoughnessMap,Y=!!p.specularMap,st=!!p.specularColorMap,yt=!!p.specularIntensityMap,R=Ct&&!!p.transmissionMap,X=Ct&&!!p.thicknessMap,tt=!!p.gradientMap,it=!!p.alphaMap,ct=p.alphaTest>0,ut=!!p.alphaHash,It=!!p.extensions,et=Ri;p.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(et=s.toneMapping);let Ot=Wt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,wt={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:Vt,fragmentShader:J,defines:p.defines,customVertexShaderID:pt,customFragmentShaderID:vt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:ge,batchingColor:ge&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Rt,matcap:Kt,envMap:oe,envMapMode:oe&&G.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Ot.length-1:null,envMapSize:Wt?Ot[0].width:null,aoMap:we,lightMap:de,bumpMap:Je,normalMap:le,displacementMap:ai,emissiveMap:Te,normalMapObjectSpace:le&&p.normalMapType===th,normalMapTangentSpace:le&&p.normalMapType===Ba,packedNormalMap:le&&p.normalMapType===Ba&&hg(p.normalMap.format),metalnessMap:He,roughnessMap:$e,anisotropy:Ke,anisotropyMap:Ut,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:je,diffuseRoughnessMap:Q,dispersion:ce,retroreflection:he,iridescence:rt,iridescenceMap:$,iridescenceThicknessMap:nt,sheen:ye,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:yt,transmission:Ct,transmissionMap:R,thicknessMap:X,gradientMap:tt,opaque:p.transparent===!1&&p.blending===ns&&p.alphaToCoverage===!1,alphaMap:it,alphaTest:ct,alphaHash:ut,combine:p.combine,mapUv:Rt&&f(p.map.channel),aoMapUv:we&&f(p.aoMap.channel),lightMapUv:de&&f(p.lightMap.channel),bumpMapUv:Je&&f(p.bumpMap.channel),normalMapUv:le&&f(p.normalMap.channel),displacementMapUv:ai&&f(p.displacementMap.channel),emissiveMapUv:Te&&f(p.emissiveMap.channel),metalnessMapUv:He&&f(p.metalnessMap.channel),roughnessMapUv:$e&&f(p.roughnessMap.channel),anisotropyMapUv:Ut&&f(p.anisotropyMap.channel),clearcoatMapUv:T&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:at&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(p.sheenRoughnessMap.channel),specularMapUv:Y&&f(p.specularMap.channel),specularColorMapUv:st&&f(p.specularColorMap.channel),specularIntensityMapUv:yt&&f(p.specularIntensityMap.channel),transmissionMapUv:R&&f(p.transmissionMap.channel),thicknessMapUv:X&&f(p.thicknessMap.channel),alphaMapUv:it&&f(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(le||Ke),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Rt||it),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Rt&&p.map.isVideoTexture===!0&&qt.getTransfer(p.map.colorSpace)===$t,decodeVideoTextureEmissive:Te&&p.emissiveMap.isVideoTexture===!0&&qt.getTransfer(p.emissiveMap.colorSpace)===$t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ni,flipSided:p.side===Oe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:It&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&p.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function M(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)b.push(P),b.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(m(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function m(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function w(p){let b=u[p.type],P;if(b){let A=Pi[b];P=za.clone(A.uniforms)}else P=p.uniforms;return P}function C(p,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new lg(s,b,p,n),c.push(P),h.set(b,P)),P}function v(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:w,acquireProgram:C,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:S}}function dg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function fg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Lh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Dh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,M,m,g){let w=s[t];return w===void 0?(w={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:g},s[t]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=x,w.materialVariant=a(u),w.groupOrder=M,w.renderOrder=u.renderOrder,w.z=m,w.group=g),t++,w}function l(u,f,x,M,m,g,w){w.reversedDepth===!0&&(m=-m);let C=o(u,f,x,M,m,g);x.transmission>0?i.push(C):x.transparent===!0?n.push(C):e.push(C)}function c(u,f,x,M,m,g){let w=o(u,f,x,M,m,g);x.transmission>0?i.unshift(w):x.transparent===!0?n.unshift(w):e.unshift(w)}function h(u,f){e.length>1&&e.sort(u||fg),i.length>1&&i.sort(f||Lh),n.length>1&&n.sort(f||Lh)}function d(){for(let u=t,f=s.length;u<f;u++){let x=s[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function pg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Dh,s.set(i,[a])):n>=r.length?(a=new Dh,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function mg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Nt};break;case"SpotLight":e={position:new N,direction:new N,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function gg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var xg=0;function _g(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yg(s){let t=new mg,e=gg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new N,r=new Qt,a=new Qt;function o(c){let h=0,d=0,u=0,f=0,x=0,M=0,m=0,g=0,w=0,C=0,v=0,E=0,S=0,p=0,b=0,P=0;c.sort(_g);for(let F=0,U=c.length;F<U;F++){let L=c[F],k=L.color,V=L.intensity,Z=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ln?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*V,d+=k.g*V,u+=k.b*V;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[x]=j,i.sunShadowMap[x]=G;let xt=W.getViewportCount();for(let _t=0;_t<xt;_t++)i.sunShadowMatrix[M+_t]=W.getMatrix(_t),i.sunShadowCascade[M+_t]=W._cascadeData[_t];M+=xt,x++}i.sun[f]=K,f++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=K,m++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(k).multiplyScalar(V),K.distance=Z,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[w]=K;let W=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,W.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[w]=W.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[w]=j,i.spotShadowMap[w]=G,p++}w++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(k).multiplyScalar(V),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[C]=K,C++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=K,g++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(V),K.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[v]=K,v++}}C>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==w||A.rectAreaLength!==C||A.hemiLength!==v||A.numSunShadows!==x||A.numDirectionalShadows!==E||A.numPointShadows!==S||A.numSpotShadows!==p||A.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=w,i.rectArea.length=C,i.point.length=g,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=w,A.rectAreaLength=C,A.hemiLength=v,A.numSunShadows=x,A.numDirectionalShadows=E,A.numPointShadows=S,A.numSpotShadows=p,A.numSpotMaps=b,i.version=xg++)}function l(c,h){let d=0,u=0,f=0,x=0,M=0,m=0,g=h.matrixWorldInverse;for(let w=0,C=c.length;w<C;w++){let v=c[w];if(v.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),u++}else if(v.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),x++}else if(v.isRectAreaLight){let E=i.rectArea[M];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Nh(s){let t=new yg(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Nh(s),t.set(n,[o])):r>=a.length?(o=new Nh(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`,Sg=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],wg=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Uh=new Qt,Xs=new N,Il=new N;function Tg(s,t,e){let i=new tn,n=new Ht,r=new Ht,a=new jt,o=new Gr,l=new Vr,c={},h=e.maxTextureSize,d={[an]:Oe,[Oe]:an,[ni]:ni},u=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Mg,fragmentShader:bg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new fi;x.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Bt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wn;let g=this.type;this.render=function(S,p,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Pc&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wn);let P=s.getRenderTarget(),A=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Tn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=S.length;k<V;k++){let Z=S[k],G=Z.shadow;if(G===void 0){Lt("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let K=G.getFrameExtents();n.multiply(K),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/K.x),n.x=r.x*K.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/K.y),n.y=r.y*K.y,G.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===is){if(Z.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ee(n.x,n.y,{format:ln,type:Ye,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new Gi(n.x,n.y,si),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=Si,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ue,G.map.depthTexture.magFilter=ue}else Z.isPointLight?(G.map=new Ys(n.x),G.map.depthTexture=new Es(n.x,pi)):(G.map=new Ee(n.x,n.y),G.map.depthTexture=new Gi(n.x,n.y,pi)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=Si,this.type===wn?(G.map.depthTexture.compareFunction=W?vl:yl,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ue,G.map.depthTexture.magFilter=ue);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,b);let xt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let _t=0;_t<j;_t++){let Vt=G.getCamera(_t);if(Z.isPointLight){let J=G.camera,pt=G.matrix,vt=Z.distance||J.far;vt!==J.far&&(J.far=vt,J.updateProjectionMatrix()),Xs.setFromMatrixPosition(Z.matrixWorld),J.position.copy(Xs),Il.copy(J.position),Il.add(Sg[_t]),J.up.copy(wg[_t]),J.lookAt(Il),J.updateMatrixWorld(),pt.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Uh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Uh,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(G.map),s.clear());let J=G.getViewport(_t);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}i=G.getFrustum(_t),v(p,b,Vt,Z,xt,this.type)}G.isPointLightShadow!==!0&&this.type===is&&w(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,A,F)};function w(S,p){let b=t.update(M);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ee(n.x,n.y,{format:ln,type:Ye}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(p,null,b,u,M,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(p,null,b,f,M,null)}function C(S,p,b,P){let A=null,F=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)A=F;else if(A=b.isPointLight===!0?l:o,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=A.uuid,L=p.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let V=k[L];V===void 0&&(V=A.clone(),k[L]=V,p.addEventListener("dispose",E)),A=V}if(A.visible=p.visible,A.wireframe=p.wireframe,P===is?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:d[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=b}return A}function v(S,p,b,P,A,F){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===is)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let k=t.update(S),V=S.material;if(Array.isArray(V)){let Z=k.groups;for(let G=0,K=Z.length;G<K;G++){let W=Z[G],j=V[W.materialIndex];if(j&&j.visible){let xt=C(S,j,P,F);S.onBeforeShadow(s,S,p,b,k,xt,W),s.renderBufferDirect(b,null,k,xt,S,W),S.onAfterShadow(s,S,p,b,k,xt,W)}}}else if(V.visible){let Z=C(S,V,P,F);S.onBeforeShadow(s,S,p,b,k,Z,null),s.renderBufferDirect(b,null,k,Z,S,null),S.onAfterShadow(s,S,p,b,k,Z,null)}}let L=S.children;for(let k=0,V=L.length;k<V;k++)v(L[k],p,b,P,A,F)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Eg(s,t){function e(){let R=!1,X=new jt,tt=null,it=new jt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!R&&(s.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){R=ct},setClear:function(ct,ut,It,et,Ot){Ot===!0&&(ct*=et,ut*=et,It*=et),X.set(ct,ut,It,et),it.equals(X)===!1&&(s.clearColor(ct,ut,It,et),it.copy(X))},reset:function(){R=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let R=!1,X=!1,tt=null,it=null,ct=null;return{setReversed:function(ut){if(X!==ut){let It=t.get("EXT_clip_control");ut?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),X=ut;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ut){ut?mt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(ut){tt!==ut&&!R&&(s.depthMask(ut),tt=ut)},setFunc:function(ut){if(X&&(ut=uh[ut]),it!==ut){switch(ut){case Ar:s.depthFunc(s.NEVER);break;case Rr:s.depthFunc(s.ALWAYS);break;case Cr:s.depthFunc(s.LESS);break;case qn:s.depthFunc(s.LEQUAL);break;case Ir:s.depthFunc(s.EQUAL);break;case Pr:s.depthFunc(s.GEQUAL);break;case Lr:s.depthFunc(s.GREATER);break;case Dr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=ut}},setLocked:function(ut){R=ut},setClear:function(ut){ct!==ut&&(ct=ut,X&&(ut=1-ut),s.clearDepth(ut))},reset:function(){R=!1,tt=null,it=null,ct=null,X=!1}}}function n(){let R=!1,X=null,tt=null,it=null,ct=null,ut=null,It=null,et=null,Ot=null;return{setTest:function(wt){R||(wt?mt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(wt){X!==wt&&!R&&(s.stencilMask(wt),X=wt)},setFunc:function(wt,dt,kt){(tt!==wt||it!==dt||ct!==kt)&&(s.stencilFunc(wt,dt,kt),tt=wt,it=dt,ct=kt)},setOp:function(wt,dt,kt){(ut!==wt||It!==dt||et!==kt)&&(s.stencilOp(wt,dt,kt),ut=wt,It=dt,et=kt)},setLocked:function(wt){R=wt},setClear:function(wt){Ot!==wt&&(s.clearStencil(wt),Ot=wt)},reset:function(){R=!1,X=null,tt=null,it=null,ct=null,ut=null,It=null,et=null,Ot=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],M=null,m=!1,g=null,w=null,C=null,v=null,E=null,S=null,p=null,b=new Nt(0,0,0),P=0,A=!1,F=null,U=null,L=null,k=null,V=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let j=null,xt={},_t=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),J=new jt().fromArray(_t),pt=new jt().fromArray(Vt);function vt(R,X,tt,it){let ct=new Uint8Array(4),ut=s.createTexture();s.bindTexture(R,ut),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<tt;It++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(X+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ut}let Et={};Et[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(qn),le(!1),ai(Ko),mt(s.CULL_FACE),de(Tn);function mt(R){h[R]!==!0&&(s.enable(R),h[R]=!0)}function Ft(R){h[R]!==!1&&(s.disable(R),h[R]=!1)}function ge(R,X){return R===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===X&&u[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),u[s.DRAW_FRAMEBUFFER]=X,u[s.READ_FRAMEBUFFER]=X,!0):u[R]===X?!1:(s.bindFramebuffer(R,X),u[R]=X,!0)}function Rt(R){return R===s.FRAMEBUFFER&&(R=s.DRAW_FRAMEBUFFER),u[R]||null}function Kt(R,X){let tt=x,it=!1;if(R){tt=f.get(X),tt===void 0&&(tt=[],f.set(X,tt));let ct=R.textures;if(tt.length!==ct.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,It=ct.length;ut<It;ut++)tt[ut]=s.COLOR_ATTACHMENT0+ut;tt.length=ct.length,it=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,it=!0);it&&s.drawBuffers(tt)}function oe(R){return M!==R?(s.useProgram(R),M=R,!0):!1}let Wt={[En]:s.FUNC_ADD,[Dc]:s.FUNC_SUBTRACT,[Nc]:s.FUNC_REVERSE_SUBTRACT};Wt[Uc]=s.MIN,Wt[Fc]=s.MAX;let we={[Oc]:s.ZERO,[Bc]:s.ONE,[kc]:s.SRC_COLOR,[el]:s.SRC_ALPHA,[Xc]:s.SRC_ALPHA_SATURATE,[Vc]:s.DST_COLOR,[Hc]:s.DST_ALPHA,[zc]:s.ONE_MINUS_SRC_COLOR,[il]:s.ONE_MINUS_SRC_ALPHA,[Wc]:s.ONE_MINUS_DST_COLOR,[Gc]:s.ONE_MINUS_DST_ALPHA,[qc]:s.CONSTANT_COLOR,[Yc]:s.ONE_MINUS_CONSTANT_COLOR,[Zc]:s.CONSTANT_ALPHA,[Jc]:s.ONE_MINUS_CONSTANT_ALPHA};function de(R,X,tt,it,ct,ut,It,et,Ot,wt){if(R===Tn){m===!0&&(Ft(s.BLEND),m=!1);return}if(m===!1&&(mt(s.BLEND),m=!0),R!==Lc){if(R!==g||wt!==A){if((w!==En||E!==En)&&(s.blendEquation(s.FUNC_ADD),w=En,E=En),wt)switch(R){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jo:s.blendFunc(s.ONE,s.ONE);break;case Qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:At("WebGLState: Invalid blending: ",R);break}else switch(R){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qo:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",R);break}C=null,v=null,S=null,p=null,b.set(0,0,0),P=0,g=R,A=wt}return}ct=ct||X,ut=ut||tt,It=It||it,(X!==w||ct!==E)&&(s.blendEquationSeparate(Wt[X],Wt[ct]),w=X,E=ct),(tt!==C||it!==v||ut!==S||It!==p)&&(s.blendFuncSeparate(we[tt],we[it],we[ut],we[It]),C=tt,v=it,S=ut,p=It),(et.equals(b)===!1||Ot!==P)&&(s.blendColor(et.r,et.g,et.b,Ot),b.copy(et),P=Ot),g=R,A=!1}function Je(R,X){R.side===ni?Ft(s.CULL_FACE):mt(s.CULL_FACE);let tt=R.side===Oe;X&&(tt=!tt),le(tt),R.blending===ns&&R.transparent===!1?de(Tn):de(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let it=R.stencilWrite;o.setTest(it),it&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),He(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function le(R){F!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),F=R)}function ai(R){R!==Cc?(mt(s.CULL_FACE),R!==U&&(R===Ko?s.cullFace(s.BACK):R===Ic?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),U=R}function Te(R){R!==L&&(G&&s.lineWidth(R),L=R)}function He(R,X,tt){R?(mt(s.POLYGON_OFFSET_FILL),(k!==X||V!==tt)&&(k=X,V=tt,a.getReversed()&&(X=-X,tt=-tt),s.polygonOffset(X,tt))):Ft(s.POLYGON_OFFSET_FILL)}function $e(R){R?mt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function Ke(R){R===void 0&&(R=s.TEXTURE0+Z-1),j!==R&&(s.activeTexture(R),j=R)}function D(R,X,tt){tt===void 0&&(j===null?tt=s.TEXTURE0+Z-1:tt=j);let it=xt[tt];it===void 0&&(it={type:void 0,texture:void 0},xt[tt]=it),(it.type!==R||it.texture!==X)&&(j!==tt&&(s.activeTexture(tt),j=tt),s.bindTexture(R,X||Et[R]),it.type=R,it.texture=X)}function je(){let R=xt[j];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ce(){try{s.compressedTexImage2D(...arguments)}catch(R){At("WebGLState:",R)}}function he(){try{s.compressedTexImage3D(...arguments)}catch(R){At("WebGLState:",R)}}function rt(){try{s.texSubImage2D(...arguments)}catch(R){At("WebGLState:",R)}}function ye(){try{s.texSubImage3D(...arguments)}catch(R){At("WebGLState:",R)}}function Ct(){try{s.compressedTexSubImage2D(...arguments)}catch(R){At("WebGLState:",R)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(R){At("WebGLState:",R)}}function T(){try{s.texStorage2D(...arguments)}catch(R){At("WebGLState:",R)}}function _(){try{s.texStorage3D(...arguments)}catch(R){At("WebGLState:",R)}}function O(){try{s.texImage2D(...arguments)}catch(R){At("WebGLState:",R)}}function Q(){try{s.texImage3D(...arguments)}catch(R){At("WebGLState:",R)}}function $(R){return d[R]!==void 0?d[R]:s.getParameter(R)}function nt(R,X){d[R]!==X&&(s.pixelStorei(R,X),d[R]=X)}function at(R){J.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function q(R){pt.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),pt.copy(R))}function Y(R,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let it=tt.get(R);it===void 0&&(it=s.getUniformBlockIndex(X,R.name),s.uniformBlockBinding(X,it,it),tt.set(R,it))}function st(R,X,tt){let ct=c.get(X).get(R);l[ct]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,xt={},u={},l={},f=new WeakMap,x=[],M=null,m=!1,g=null,w=null,C=null,v=null,E=null,S=null,p=null,b=new Nt(0,0,0),P=0,A=!1,F=null,U=null,L=null,k=null,V=null,J.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ft,bindFramebuffer:ge,getBoundFramebuffer:Rt,drawBuffers:Kt,useProgram:oe,setBlending:de,setMaterial:Je,setFlipSided:le,setCullFace:ai,setLineWidth:Te,setPolygonOffset:He,setScissorTest:$e,activeTexture:Ke,bindTexture:D,unbindTexture:je,compressedTexImage2D:ce,compressedTexImage3D:he,texImage2D:O,texImage3D:Q,pixelStorei:nt,getParameter:$,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:T,texStorage3D:_,texSubImage2D:rt,texSubImage3D:ye,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:at,viewport:q,reset:yt}}function Ag(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,M=new FinalizationRegistry(T=>x.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return m?new OffscreenCanvas(T,_):xs("canvas")}function w(T,_,O){let Q=1,$=Ut(T);if(($.width>O||$.height>O)&&(Q=O/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let nt=Math.floor(Q*$.width),at=Math.floor(Q*$.height);u===void 0&&(u=g(nt,at));let q=_?g(nt,at):u;return q.width=nt,q.height=at,q.getContext("2d").drawImage(T,0,0,nt,at),Lt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+nt+"x"+at+")."),q}else return"data"in T&&Lt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function C(T){return T.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function v(T){s.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,_,O,Q,$,nt=!1){if(T!==null){if(s[T]!==void 0)return s[T];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let at;Q&&(at=t.get("EXT_texture_norm16"),at||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=_;if(_===s.RED&&(O===s.FLOAT&&(q=s.R32F),O===s.HALF_FLOAT&&(q=s.R16F),O===s.UNSIGNED_BYTE&&(q=s.R8),O===s.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),O===s.SHORT&&at&&(q=at.R16_SNORM_EXT)),_===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.R8UI),O===s.UNSIGNED_SHORT&&(q=s.R16UI),O===s.UNSIGNED_INT&&(q=s.R32UI),O===s.BYTE&&(q=s.R8I),O===s.SHORT&&(q=s.R16I),O===s.INT&&(q=s.R32I)),_===s.RG&&(O===s.FLOAT&&(q=s.RG32F),O===s.HALF_FLOAT&&(q=s.RG16F),O===s.UNSIGNED_BYTE&&(q=s.RG8),O===s.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),O===s.SHORT&&at&&(q=at.RG16_SNORM_EXT)),_===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RG8UI),O===s.UNSIGNED_SHORT&&(q=s.RG16UI),O===s.UNSIGNED_INT&&(q=s.RG32UI),O===s.BYTE&&(q=s.RG8I),O===s.SHORT&&(q=s.RG16I),O===s.INT&&(q=s.RG32I)),_===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(q=s.RGB16UI),O===s.UNSIGNED_INT&&(q=s.RGB32UI),O===s.BYTE&&(q=s.RGB8I),O===s.SHORT&&(q=s.RGB16I),O===s.INT&&(q=s.RGB32I)),_===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),O===s.UNSIGNED_INT&&(q=s.RGBA32UI),O===s.BYTE&&(q=s.RGBA8I),O===s.SHORT&&(q=s.RGBA16I),O===s.INT&&(q=s.RGBA32I)),_===s.RGB&&(O===s.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),O===s.SHORT&&at&&(q=at.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),_===s.RGBA){let Y=nt?gs:qt.getTransfer($);O===s.FLOAT&&(q=s.RGBA32F),O===s.HALF_FLOAT&&(q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(q=Y===$t?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),O===s.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function p(T,_){let O;return T?_===null||_===pi||_===Rn?O=s.DEPTH24_STENCIL8:_===si?O=s.DEPTH32F_STENCIL8:_===ss&&(O=s.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===pi||_===Rn?O=s.DEPTH_COMPONENT24:_===si?O=s.DEPTH_COMPONENT32F:_===ss&&(O=s.DEPTH_COMPONENT16),O}function b(T,_){return C(T)===!0||T.isFramebufferTexture&&T.minFilter!==ue&&T.minFilter!==Ue?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function P(T){let _=new WeakRef(T);i.get(T).__ref=_,x.add(_),M.register(T,_,_)}function A(T){let _=i.get(T).__ref;_!==void 0&&(x.delete(_),M.unregister(_))}function F(T){L(T.target)}function U(T){k(T.target)}function L(T){T.removeEventListener("dispose",F),A(T),Z(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function k(T){T.removeEventListener("dispose",U),A(T),K(T)}function V(){for(let T of x){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?k(_):L(_))}x.clear(),d.clear()}function Z(T){let _=i.get(T);if(_.__webglInit===void 0)return;let O=T.source,Q=f.get(O);if(Q){let $=Q[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(T),Object.keys(Q).length===0&&f.delete(O)}i.remove(T)}function G(T){let _=i.get(T);s.deleteTexture(_.__webglTexture);let O=T.source,Q=f.get(O);delete Q[_.__cacheKey],a.memory.textures--}function K(T){let _=i.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&L(O),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let nt=0;nt<_.__webglFramebuffer[$].length;nt++)s.deleteFramebuffer(_.__webglFramebuffer[$][nt]);else s.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)s.deleteFramebuffer(_.__webglFramebuffer[$]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let Q=T.textures;for(let $=0,nt=Q.length;$<nt;$++){let at=i.get(Q[$]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),a.memory.textures--),i.remove(Q[$])}i.remove(T)}let W=0;function j(){W=0}function xt(){return W}function _t(T){W=T}function Vt(){let T=W;return T>=n.maxTextures&&Lt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,T}function J(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function pt(T,_){let O=i.get(T);if(T.isVideoTexture&&ye(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let Q=T.image;if(Q===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(O,T,_);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+_)}function vt(T,_){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){de(O,T,_);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+_)}function Et(T,_){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){de(O,T,_);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+_)}function mt(T,_){let O=i.get(T);if(T.version>0&&O.__version!==T.version){Je(O,T,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+_)}let Ft={[Yn]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[Nr]:s.MIRRORED_REPEAT},ge={[ue]:s.NEAREST,[ea]:s.NEAREST_MIPMAP_NEAREST,[ul]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[jc]:s.LINEAR_MIPMAP_NEAREST,[An]:s.LINEAR_MIPMAP_LINEAR},Rt={[ih]:s.NEVER,[Ml]:s.ALWAYS,[nh]:s.LESS,[yl]:s.LEQUAL,[sh]:s.EQUAL,[vl]:s.GEQUAL,[rh]:s.GREATER,[ah]:s.NOTEQUAL};function Kt(T,_){let O=_.magFilter,Q=_.minFilter;if(_.type===si&&_.format!==Si&&_.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((O!==ue||Q!==ue&&Q!==ea)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ue,Q=Q!==ue&&Q!==Ue&&_.mipmaps.length>0?ea:ue),s.texParameteri(T,s.TEXTURE_WRAP_S,Ft[_.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Ft[_.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Ft[_.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ge[O]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ge[Q]),_.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ue||_.minFilter!==ul&&_.minFilter!==An||_.type===si&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function oe(T,_){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",F),P(_));let Q=_.source,$=f.get(Q);$===void 0&&($={},f.set(Q,$));let nt=J(_);if(nt!==T.__cacheKey){$[nt]===void 0&&($[nt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[nt].usedTimes++;let at=$[T.__cacheKey];at!==void 0&&($[T.__cacheKey].usedTimes--,at.usedTimes===0&&G(_)),T.__cacheKey=nt,T.__webglTexture=$[nt].texture}return O}function Wt(T,_,O){return Math.floor(Math.floor(T/O)/_)}function we(T,_,O,Q){let nt=T.updateRanges;if(nt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,O,Q,_.data);else{nt.sort((yt,R)=>yt.start-R.start);let at=0;for(let yt=1;yt<nt.length;yt++){let R=nt[at],X=nt[yt],tt=R.start+R.count,it=Wt(X.start,_.width,4),ct=Wt(R.start,_.width,4);X.start<=tt+1&&it===ct&&Wt(X.start+X.count-1,_.width,4)===it?R.count=Math.max(R.count,X.start+X.count-R.start):(++at,nt[at]=X)}nt.length=at+1;let q=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),st=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let yt=0,R=nt.length;yt<R;yt++){let X=nt[yt],tt=Math.floor(X.start/4),it=Math.ceil(X.count/4),ct=tt%_.width,ut=Math.floor(tt/_.width),It=it,et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(s.TEXTURE_2D,0,ct,ut,It,et,O,Q,_.data)}T.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,st)}}function de(T,_,O){let Q=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=s.TEXTURE_3D);let $=oe(T,_),nt=_.source;e.bindTexture(Q,T.__webglTexture,s.TEXTURE0+O);let at=i.get(nt);if(nt.version!==at.__version||$===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let et=qt.getPrimaries(qt.workingColorSpace),Ot=_.colorSpace===Xi?null:qt.getPrimaries(_.colorSpace),wt=_.colorSpace===Xi||et===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=w(_.image,!1,n.maxTextureSize);Y=Ct(_,Y);let st=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),R=S(_.internalFormat,st,yt,_.normalized,_.colorSpace,_.isVideoTexture);Kt(Q,_);let X,tt=_.mipmaps,it=_.isVideoTexture!==!0,ct=at.__version===void 0||$===!0,ut=nt.dataReady,It=b(_,Y);if(_.isDepthTexture)R=p(_.format===Ci,_.type),ct&&(it?e.texStorage2D(s.TEXTURE_2D,1,R,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,R,Y.width,Y.height,0,st,yt,null));else if(_.isDataTexture)if(tt.length>0){it&&ct&&e.texStorage2D(s.TEXTURE_2D,It,R,tt[0].width,tt[0].height);for(let et=0,Ot=tt.length;et<Ot;et++)X=tt[et],it?ut&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,yt,X.data):e.texImage2D(s.TEXTURE_2D,et,R,X.width,X.height,0,st,yt,X.data);_.generateMipmaps=!1}else it?(ct&&e.texStorage2D(s.TEXTURE_2D,It,R,Y.width,Y.height),ut&&we(_,Y,st,yt)):e.texImage2D(s.TEXTURE_2D,0,R,Y.width,Y.height,0,st,yt,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){it&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,R,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ot=tt.length;et<Ot;et++)if(X=tt[et],_.format!==mi)if(st!==null)if(it){if(ut)if(_.layerUpdates.size>0){let wt=Rl(X.width,X.height,_.format,_.type);for(let dt of _.layerUpdates){let kt=X.data.subarray(dt*wt/X.data.BYTES_PER_ELEMENT,(dt+1)*wt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,dt,X.width,X.height,1,st,kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,R,X.width,X.height,Y.depth,0,X.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,yt,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,R,X.width,X.height,Y.depth,0,st,yt,X.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{it&&ct&&e.texStorage2D(s.TEXTURE_2D,It,R,tt[0].width,tt[0].height);for(let et=0,Ot=tt.length;et<Ot;et++)X=tt[et],_.format!==mi?st!==null?it?ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(s.TEXTURE_2D,et,R,X.width,X.height,0,X.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ut&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,yt,X.data):e.texImage2D(s.TEXTURE_2D,et,R,X.width,X.height,0,st,yt,X.data)}else if(_.isDataArrayTexture)if(it){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,R,Y.width,Y.height,Y.depth),ut)if(_.layerUpdates.size>0){let et=Rl(Y.width,Y.height,_.format,_.type);for(let Ot of _.layerUpdates){let wt=Y.data.subarray(Ot*et/Y.data.BYTES_PER_ELEMENT,(Ot+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ot,Y.width,Y.height,1,st,yt,wt)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,yt,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,st,yt,Y.data);else if(_.isData3DTexture)it?(ct&&e.texStorage3D(s.TEXTURE_3D,It,R,Y.width,Y.height,Y.depth),ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,yt,Y.data)):e.texImage3D(s.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,st,yt,Y.data);else if(_.isFramebufferTexture){if(ct)if(it)e.texStorage2D(s.TEXTURE_2D,It,R,Y.width,Y.height);else{let et=Y.width,Ot=Y.height;for(let wt=0;wt<It;wt++)e.texImage2D(s.TEXTURE_2D,wt,R,et,Ot,0,st,yt,null),et>>=1,Ot>>=1}}else if(_.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let et=s.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),d.add(_),et.onpaint=kt=>{let xe=kt.changedElements;for(let oi of d)xe.includes(oi.image)&&(oi.needsUpdate=!0)},et.requestPaint();return}let Ot;try{Ot=et.getElementImageDefaultSize(Y)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;et.requestPaint();return}let wt=Math.ceil(Ot.width),dt=Math.ceil(Ot.height);if(wt===0||dt===0)return;(ct||T.__width!==wt||T.__height!==dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,wt,dt,0,s.RGBA,s.UNSIGNED_BYTE,null),T.__width=wt,T.__height=dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:wt,height:dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ct){let et=Ut(tt[0]);e.texStorage2D(s.TEXTURE_2D,It,R,et.width,et.height)}for(let et=0,Ot=tt.length;et<Ot;et++)X=tt[et],it?ut&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,st,yt,X):e.texImage2D(s.TEXTURE_2D,et,R,st,yt,X);_.generateMipmaps=!1}else if(it){if(ct){let et=Ut(Y);e.texStorage2D(s.TEXTURE_2D,It,R,et.width,et.height)}ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st,yt,Y)}else e.texImage2D(s.TEXTURE_2D,0,R,st,yt,Y);C(_)&&_.mipmapsAutoUpdate===!0&&v(Q),at.__version=nt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Je(T,_,O){if(_.image.length!==6)return;let Q=oe(T,_),$=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+O);let nt=i.get($);if($.version!==nt.__version||Q===!0){e.activeTexture(s.TEXTURE0+O);let at=qt.getPrimaries(qt.workingColorSpace),q=_.colorSpace===Xi?null:qt.getPrimaries(_.colorSpace),Y=_.colorSpace===Xi||at===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=_.isCompressedTexture||_.image[0].isCompressedTexture,yt=_.image[0]&&_.image[0].isDataTexture,R=[];for(let dt=0;dt<6;dt++)!st&&!yt?R[dt]=w(_.image[dt],!0,n.maxCubemapSize):R[dt]=yt?_.image[dt].image:_.image[dt],R[dt]=Ct(_,R[dt]);let X=R[0],tt=r.convert(_.format,_.colorSpace),it=r.convert(_.type),ct=S(_.internalFormat,tt,it,_.normalized,_.colorSpace),ut=_.isVideoTexture!==!0,It=nt.__version===void 0||Q===!0,et=$.dataReady,Ot=b(_,X);Kt(s.TEXTURE_CUBE_MAP,_);let wt;if(_.isDepthTexture){if(ct=p(_.format===Ci,_.type),It)if(ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let dt=0;dt<6;dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,X.width,X.height,0,tt,it,null)}else if(st){ut&&It&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ct,X.width,X.height);for(let dt=0;dt<6;dt++){wt=R[dt].mipmaps;for(let kt=0;kt<wt.length;kt++){let xe=wt[kt];_.format!==mi?tt!==null?ut?et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,0,0,xe.width,xe.height,tt,xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,ct,xe.width,xe.height,0,xe.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,0,0,xe.width,xe.height,tt,it,xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,ct,xe.width,xe.height,0,tt,it,xe.data)}}}else{if(wt=_.mipmaps,ut&&It){wt.length>0&&Ot++;let dt=Ut(R[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ct,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(yt){ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,R[dt].width,R[dt].height,tt,it,R[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,R[dt].width,R[dt].height,0,tt,it,R[dt].data);for(let kt=0;kt<wt.length;kt++){let oi=wt[kt].image[dt].image;ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,0,0,oi.width,oi.height,tt,it,oi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,ct,oi.width,oi.height,0,tt,it,oi.data)}}else{ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,tt,it,R[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,tt,it,R[dt]);for(let kt=0;kt<wt.length;kt++){let xe=wt[kt];ut?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,0,0,tt,it,xe.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,ct,tt,it,xe.image[dt])}}}C(_)&&_.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),nt.__version=$.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function le(T,_,O,Q,$,nt){let at=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Y=S(O.internalFormat,at,q,O.normalized,O.colorSpace),st=i.get(_),yt=i.get(O);if(yt.__renderTarget=_,!st.__hasExternalTextures){let R=Math.max(1,_.width>>nt),X=Math.max(1,_.height>>nt);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,nt,Y,R,X,_.depth,0,at,q,null):e.texImage2D($,nt,Y,R,X,0,at,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),rt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,$,yt.__webglTexture,0,he(_)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,$,yt.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ai(T,_,O){if(s.bindRenderbuffer(s.RENDERBUFFER,T),_.depthBuffer){let Q=_.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,nt=p(_.stencilBuffer,$),at=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;rt(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he(_),nt,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,he(_),nt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,nt,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,T)}else{let Q=_.textures;for(let $=0;$<Q.length;$++){let nt=Q[$],at=r.convert(nt.format,nt.colorSpace),q=r.convert(nt.type),Y=S(nt.internalFormat,at,q,nt.normalized,nt.colorSpace);rt(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he(_),Y,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,he(_),Y,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Y,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(T,_,O){let Q=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(_.depthTexture);$.__renderTarget=_;let nt=Q?_.depthTexture.image[0]:_.depthTexture.image;(!$.__webglTexture||nt.width!==_.width||nt.height!==_.height)&&(nt.width=_.width,nt.height=_.height,_.depthTexture.needsUpdate=!0),Q?mt(_.depthTexture,0):pt(_.depthTexture,0);let at=$.__webglTexture,q=he(_),Y=Q?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,st=_.depthTexture.format===Ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===Si)rt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Y,at,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,st,Y,at,0);else if(_.depthTexture.format===Ci)rt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Y,at,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(T){let _=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=Q}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let Q=0;Q<6;Q++)Te(_.__webglFramebuffer[Q],T,Q);else T.texture.mipmaps.length>0?Te(_.__webglFramebuffer[0],T,0):Te(_.__webglFramebuffer,T,0);else if(O){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=s.createRenderbuffer(),ai(_.__webglDepthbuffer[Q],T,!1);else{let $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=_.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,nt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),ai(_.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(T,_,O){let Q=i.get(T);_!==void 0&&le(Q.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&He(T)}function Ke(T){let _=T.texture,O=i.get(T),Q=i.get(_);T.addEventListener("dispose",U),P(T);let $=T.textures,nt=T.isWebGLCubeRenderTarget===!0,at=$.length>1;if(at||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=_.version,a.memory.textures++),nt){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<_.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=s.createFramebuffer()}else O.__webglFramebuffer[q]=s.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)O.__webglFramebuffer[q]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(at)for(let q=0,Y=$.length;q<Y;q++){let st=i.get($[q]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&rt(T)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let Y=$[q];O.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),R=S(Y.internalFormat,st,yt,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),X=he(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,R,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,O.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),ai(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Kt(s.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)le(O.__webglFramebuffer[q][Y],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else le(O.__webglFramebuffer[q],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);C(_)?v(s.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=$.length;q<Y;q++){let st=$[q],yt=i.get(st),R=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(R,yt.__webglTexture),Kt(R,st),le(O.__webglFramebuffer,T,st,s.COLOR_ATTACHMENT0+q,R,0),C(st)&&v(R)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(q=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,Q.__webglTexture),Kt(q,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)le(O.__webglFramebuffer[Y],T,_,s.COLOR_ATTACHMENT0,q,Y);else le(O.__webglFramebuffer,T,_,s.COLOR_ATTACHMENT0,q,0);C(_)?v(q):_.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&He(T)}function D(T){let _=T.textures;for(let O=0,Q=_.length;O<Q;O++){let $=_[O];if(C($)&&$.mipmapsAutoUpdate===!0){let nt=E(T),at=i.get($).__webglTexture;e.bindTexture(nt,at),v(nt),e.unbindTexture()}}}let je=[];function ce(T){if(T.samples>0){if(rt(T)===!1){let _=T.textures,O=T.width,Q=T.height,$=s.COLOR_BUFFER_BIT,nt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=i.get(T),q=_.length>1;if(q)for(let st=0;st<_.length;st++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<_.length;st++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let yt=i.get(_[st]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,yt,0)}s.blitFramebuffer(0,0,O,Q,0,0,O,Q,$,s.NEAREST),l===!0&&(je.length=0,je.push(s.COLOR_ATTACHMENT0+st),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&je.push(nt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<_.length;st++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let yt=i.get(_[st]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function he(T){return Math.min(n.maxSamples,T.samples)}function rt(T){let _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ye(T){let _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Ct(T,_){let O=T.colorSpace,Q=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ms&&O!==Xi&&(qt.getTransfer(O)===$t?(Q!==mi||$!==ke)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",O)),_}function Ut(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=j,this.getTextureUnits=xt,this.setTextureUnits=_t,this.setTexture2D=pt,this.setTexture2DArray=vt,this.setTexture3D=Et,this.setTextureCube=mt,this.rebindTextures=$e,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=le,this.useMultisampledRTT=rt,this.dispose=V}function Rg(s,t){function e(i,n=Xi){let r,a=qt.getTransfer(n);if(i===ke)return s.UNSIGNED_BYTE;if(i===na)return s.UNSIGNED_SHORT_4_4_4_4;if(i===sa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===pl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ml)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===dl)return s.BYTE;if(i===fl)return s.SHORT;if(i===ss)return s.UNSIGNED_SHORT;if(i===ia)return s.INT;if(i===pi)return s.UNSIGNED_INT;if(i===si)return s.FLOAT;if(i===Ye)return s.HALF_FLOAT;if(i===gl)return s.ALPHA;if(i===xl)return s.RGB;if(i===mi)return s.RGBA;if(i===Si)return s.DEPTH_COMPONENT;if(i===Ci)return s.DEPTH_STENCIL;if(i===_l)return s.RED;if(i===ra)return s.RED_INTEGER;if(i===ln)return s.RG;if(i===aa)return s.RG_INTEGER;if(i===oa)return s.RGBA_INTEGER;if(i===Bs||i===ks||i===zs||i===Hs)if(a===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===la||i===ca||i===ha||i===ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===da||i===fa||i===pa||i===ma||i===ga||i===Gs||i===xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===da||i===fa)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ma)return r.COMPRESSED_R11_EAC;if(i===ga)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gs)return r.COMPRESSED_RG11_EAC;if(i===xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_a||i===ya||i===va||i===Ma||i===ba||i===Sa||i===wa||i===Ta||i===Ea||i===Aa||i===Ra||i===Ca||i===Ia||i===Pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_a)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ya)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===va)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ma)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ba)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ta)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ea)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Aa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ra)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ca)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ia)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===Da||i===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===La)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ua||i===Fa||i===Vs||i===Oa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new As(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ii({vertexShader:Cg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kl=class extends wi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,M=typeof XRWebGLBinding<"u",m=new Bl,g={},w=e.getContextAttributes(),C=null,v=null,E=[],S=[],p=new Ht,b=null,P=null,A=new pe;A.viewport=new jt;let F=new pe;F.viewport=new jt;let U=[A,F],L=new ta,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=E[J];return pt===void 0&&(pt=new jn,E[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=E[J];return pt===void 0&&(pt=new jn,E[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=E[J];return pt===void 0&&(pt=new jn,E[J]=pt),pt.getHandSpace()};function Z(J){let pt=S.indexOf(J.inputSource);if(pt===-1)return;let vt=E[pt];vt!==void 0&&(vt.update(J.inputSource,J.frame,c||a),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",K);for(let J=0;J<E.length;J++){let pt=S[J];pt!==null&&(S[J]=null,E[J].disconnect(pt))}k=null,V=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(C),f=null,u=null,d=null,n=null,v=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(C=t.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",G),n.addEventListener("inputsourceschange",K),w.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,mt=null;w.depth&&(mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=w.stencil?Ci:Si,Et=w.stencil?Rn:pi);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Ee(u.textureWidth,u.textureHeight,{format:mi,type:ke,depthTexture:new Gi(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ee(f.framebufferWidth,f.framebufferHeight,{format:mi,type:ke,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Vt.setContext(n),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(J){for(let pt=0;pt<J.removed.length;pt++){let vt=J.removed[pt],Et=S.indexOf(vt);Et>=0&&(S[Et]=null,E[Et].disconnect(vt))}for(let pt=0;pt<J.added.length;pt++){let vt=J.added[pt],Et=S.indexOf(vt);if(Et===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=S.length){S.push(vt),Et=Ft;break}else if(S[Ft]===null){S[Ft]=vt,Et=Ft;break}if(Et===-1)break}let mt=E[Et];mt&&mt.connect(vt)}}function W(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let pt=J.near,vt=J.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),L.near=F.near=A.near=pt,L.far=F.far=A.far=vt,(k!==L.near||V!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,V=L.far),L.layers.mask=J.layers.mask|6,A.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let Et=J.parent,mt=L.cameras;W(L,Et);for(let Ft=0;Ft<mt.length;Ft++)W(mt[Ft],Et);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),j(J,L,Et)};function j(J,pt,vt){vt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=_s*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return g[J]};let xt=null;function _t(J,pt){if(h=pt.getViewerPose(c||a),x=pt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Et=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let Rt=0;Rt<vt.length;Rt++){let Kt=vt[Rt],oe=null;if(f!==null)oe=f.getViewport(Kt);else{let we=d.getViewSubImage(u,Kt);oe=we.viewport,Rt===0&&(t.setRenderTargetTextures(v,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(v))}let Wt=U[Rt];Wt===void 0&&(Wt=new pe,Wt.layers.enable(Rt),Wt.viewport=new jt,U[Rt]=Wt),Wt.matrix.fromArray(Kt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Kt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(oe.x,oe.y,oe.width,oe.height),Rt===0&&(L.matrix.copy(Wt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(Wt)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&M){d=i.getBinding();let Rt=d.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,n.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),d=i.getBinding();for(let Rt=0;Rt<vt.length;Rt++){let Kt=vt[Rt].camera;if(Kt){let oe=g[Kt];oe||(oe=new As,g[Kt]=oe);let Wt=d.getCameraImage(Kt);oe.sourceTexture=Wt}}}}for(let vt=0;vt<E.length;vt++){let Et=S[vt],mt=E[vt];Et!==null&&mt!==void 0&&mt.update(Et,pt,c||a)}xt&&xt(J,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),x=null}let Vt=new Fh;Vt.setAnimationLoop(_t),this.setAnimationLoop=function(J){xt=J},this.dispose=function(){}}},Pg=new Qt,qh=new Dt;qh.set(-1,0,0,0,1,0,0,0,1);function Lg(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Tl(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,w,C,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Oe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Oe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),C=w.envMap,v=w.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(v)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=C*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Oe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Dg(s,t,e,i){let n={},r={};function a(w,C){let v=C.program;i.uniformBlockBinding(w,v,n[w.id])}function o(w,C){let v=n[w.id];v===void 0&&(x(w),v=l(w),n[w.id]=v,w.addEventListener("dispose",m));let E=C.program;i.updateUBOMapping(w,E);let S=t.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function l(w){let C=s.createBuffer(),v=w.__size,E=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),C}function c(w){let C=n[w.id],v=w.uniforms,E=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let S=0,p=v.length;S<p;S++){let b=v[S];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)h(b[P],S,P,E);else h(b,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(w,C,v,E){if(u(w,C,v,E)===!0){let S=w.__offset,p=w.value;if(Array.isArray(p)){let b=0;for(let P=0;P<p.length;P++){let A=p[P],F=M(A,!0);d(A,w.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,w.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,w.__data)}}function d(w,C,v){typeof w=="number"||typeof w=="boolean"?C[v]=w:w.isMatrix3?(C[v]=w.elements[0],C[v+1]=w.elements[1],C[v+2]=w.elements[2],C[v+3]=0,C[v+4]=w.elements[3],C[v+5]=w.elements[4],C[v+6]=w.elements[5],C[v+7]=0,C[v+8]=w.elements[6],C[v+9]=w.elements[7],C[v+10]=w.elements[8],C[v+11]=0):ArrayBuffer.isView(w)?C.set(w.subarray(0,C.length-v),v):w.toArray(C,v)}function u(w,C,v,E){let S=w.value,p=C+"_"+v;if(Array.isArray(S)){E[p]===void 0&&(E[p]=[]);let b=E[p],P=!1;for(let A=0;A<S.length;A++)f(S[A],b,A)===!0&&(P=!0);return P}return f(S,E,p)}function f(w,C,v){if(C[v]===void 0)return typeof w=="number"||typeof w=="boolean"?C[v]=w:ArrayBuffer.isView(w)?C[v]=w.slice():C[v]=w.clone(),!0;{let E=C[v];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return C[v]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function x(w){let C=w.uniforms,v=0,E=16;for(let p=0,b=C.length;p<b;p++){let P=Array.isArray(C[p])?C[p]:[C[p]];for(let A=0,F=P.length;A<F;A++){let U=P[A],L=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(C[p])||Array.isArray(U.value),V=v;for(let G=0,K=L.length;G<K;G++){let W=L[G],j=M(W,k),xt=v%E,_t=xt%j.boundary,Vt=xt+_t;v+=_t,Vt!==0&&E-Vt<j.storage&&(v+=E-Vt),G===0&&(V=v),v+=j.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((v-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let S=v%E;return S>0&&(v+=E-S),w.__size=v,w.__cache={},this}function M(w,C){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=16,v.storage=48):w.isMatrix4?(v.boundary=16,v.storage=64):w.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(v.boundary=16,v.storage=w.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",w),C===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(w){let C=w.target;C.removeEventListener("dispose",m),s.deleteBuffer(n[C.id]),delete n[C.id],delete r[C.id]}function g(){for(let w in n)s.deleteBuffer(n[w]);n={},r={}}return{bind:a,update:o,dispose:g}}var Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function Ug(){return Ii===null&&(Ii=new kr(Ng,16,16,ln,Ye),Ii.name="DFG_LUT",Ii.minFilter=Ue,Ii.magFilter=Ue,Ii.wrapS=vi,Ii.wrapT=vi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var qa=class{constructor(t={}){let{canvas:e=lh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ke}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let M=f,m=new Set([oa,aa,ra]),g=new Set([ke,pi,ss,Rn,na,sa]),w=new Uint32Array(4),C=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,p=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,F=!1,U=null,L=null,k=null,V=null;this._outputColorSpace=Ne;let Z=0,G=0,K=null,W=-1,j=null,xt=new jt,_t=new jt,Vt=null,J=new Nt(0),pt=0,vt=e.width,Et=e.height,mt=1,Ft=null,ge=null,Rt=new jt(0,0,vt,Et),Kt=new jt(0,0,vt,Et),oe=!1,Wt=new tn,we=new zr,de=!1,Je=!1,le=new Qt,ai=new N,Te=new jt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function Ke(){return K===null?mt:1}let D=i;function je(y,I){return e.getContext(y,I)}let ce,he,rt,ye,Ct,Ut,T,_,O,Q,$,nt,at,q,Y,st,yt,R,X,tt,it,ct,ut;try{let y={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),D===null){let I="webgl2";if(D=je(I,y),D===null)throw je(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(y){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),At("WebGLRenderer: "+y.message),y}function It(){ce=new qp(D),ce.init(),it=new Rg(D,ce),he=new Up(D,ce,t,it),rt=new Eg(D,ce),he.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),L=D.createFramebuffer(),k=D.createFramebuffer(),V=D.createFramebuffer(),ye=new Jp(D),Ct=new dg,Ut=new Ag(D,ce,rt,Ct,he,it,ye),T=new Xp(A),_=new Yu(D),ct=new Dp(D,_),O=new Yp(D,_,ye,ct),Q=new Kp(D,O,_,ct,ye),R=new $p(D,he,Ut),Y=new Fp(Ct),$=new ug(A,T,ce,he,ct,Y),nt=new Lg(A,Ct),at=new pg,q=new vg(ce),yt=new Lp(A,T,rt,Q,x,l),st=new Tg(A,Q,he),ut=new Dg(D,ye,he,rt),X=new Np(D,ce,ye),tt=new Zp(D,ce,ye),ye.programs=$.programs,A.capabilities=he,A.extensions=ce,A.properties=Ct,A.renderLists=at,A.shadowMap=st,A.state=rt,A.info=ye}M!==ke&&(P=new Qp(M,e.width,e.height,o,n,r));let et=new kl(A,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=ce.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ce.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(y){y===void 0||y===mt||(mt=y,this.setSize(vt,Et,!1))},this.getSize=function(y){return y.set(vt,Et)},this.setSize=function(y,I,H=!0){if(et.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=y,Et=I,e.width=Math.floor(y*mt),e.height=Math.floor(I*mt),H===!0&&(e.style.width=y+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(vt*mt,Et*mt).floor()},this.setDrawingBufferSize=function(y,I,H){vt=y,Et=I,mt=H,e.width=Math.floor(y*H),e.height=Math.floor(I*H),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(M===ke){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(xt)},this.getViewport=function(y){return y.copy(Rt)},this.setViewport=function(y,I,H,B){y.isVector4?Rt.set(y.x,y.y,y.z,y.w):Rt.set(y,I,H,B),rt.viewport(xt.copy(Rt).multiplyScalar(Ke()).round())},this.getScissor=function(y){return y.copy(Kt)},this.setScissor=function(y,I,H,B){y.isVector4?Kt.set(y.x,y.y,y.z,y.w):Kt.set(y,I,H,B),rt.scissor(_t.copy(Kt).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(y){rt.setScissorTest(oe=y)},this.setOpaqueSort=function(y){Ft=y},this.setTransparentSort=function(y){ge=y},this.getClearColor=function(y){return y.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,H=!0){let B=0;if(y){let z=!1;if(K!==null){let ot=K.texture.format;z=m.has(ot)}if(z){let ot=K.texture.type,Mt=g.has(ot),lt=yt.getClearColor(),gt=yt.getClearAlpha(),Tt=lt.r,Pt=lt.g,Xt=lt.b;Mt?(w[0]=Tt,w[1]=Pt,w[2]=Xt,w[3]=gt,D.clearBufferuiv(D.COLOR,0,w)):(C[0]=Tt,C[1]=Pt,C[2]=Xt,C[3]=gt,D.clearBufferiv(D.COLOR,0,C))}else B|=D.COLOR_BUFFER_BIT}I&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),P!==null&&P.dispose(),yt.dispose(),at.dispose(),q.dispose(),Ut.dispose(),Ct.dispose(),T.dispose(),Q.dispose(),O.dispose(),ct.dispose(),ut.dispose(),$.dispose(),et.dispose(),et.removeEventListener("sessionstart",Xl),et.removeEventListener("sessionend",ql),dn.stop()};function Ot(y){y.preventDefault(),Sl("WebGLRenderer: Context Lost."),F=!0}function wt(){Sl("WebGLRenderer: Context Restored."),F=!1;let y=ye.autoReset,I=st.enabled,H=st.autoUpdate,B=st.needsUpdate,z=st.type;It(),ye.autoReset=y,st.enabled=I,st.autoUpdate=H,st.needsUpdate=B,st.type=z}function dt(y){At("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function kt(y){let I=y.target;I.removeEventListener("dispose",kt),xe(I)}function xe(y){oi(y),Ct.remove(y)}function oi(y){let I=Ct.get(y).programs;I!==void 0&&(I.forEach(function(H){$.releaseProgram(H)}),(y.isShaderMaterial||y.isNodeMaterial)&&$.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,H,B,z,ot){I===null&&(I=He);let Mt=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=su(y,I,H,B,z);rt.setMaterial(B,Mt);let gt=H.index,Tt=1;if(B.wireframe===!0){if(gt=O.getWireframeAttribute(H),gt===void 0)return;Tt=2}let Pt=H.drawRange,Xt=H.attributes.position,St=Pt.start*Tt,Gt=(Pt.start+Pt.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),Gt=Math.min(Gt,(ot.start+ot.count)*Tt)),gt!==null?(St=Math.max(St,0),Gt=Math.min(Gt,gt.count)):Xt!=null&&(St=Math.max(St,0),Gt=Math.min(Gt,Xt.count));let fe=Gt-St;if(fe<0||fe===1/0)return;ct.setup(z,B,lt,H,gt);let ie,te=X;if(gt!==null&&(ie=_.get(gt),te=tt,te.setIndex(ie)),z.isMesh)B.wireframe===!0?(rt.setLineWidth(B.wireframeLinewidth*Ke()),te.setMode(D.LINES)):te.setMode(D.TRIANGLES);else if(z.isLine){let Ae=B.linewidth;Ae===void 0&&(Ae=1),rt.setLineWidth(Ae*Ke()),z.isLineSegments?te.setMode(D.LINES):z.isLineLoop?te.setMode(D.LINE_LOOP):te.setMode(D.LINE_STRIP)}else z.isPoints?te.setMode(D.POINTS):z.isSprite&&te.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))te.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ae=z._multiDrawStarts,bt=z._multiDrawCounts,De=z._multiDrawCount,Jt=gt?_.get(gt).bytesPerElement:1,fn=Ct.get(B).currentProgram.getUniforms();for(let Re=0;Re<De;Re++)fn.setValue(D,"_gl_DrawID",Re),te.render(Ae[Re]/Jt,bt[Re])}else if(z.isInstancedMesh)te.renderInstances(St,fe,z.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,bt=Math.min(H.instanceCount,Ae);te.renderInstances(St,fe,bt)}else te.render(St,fe)};function Wl(y,I,H,B){U!==null&&y.isNodeMaterial&&U.setObject(B,y),de===!0&&Y.setState(y,H,!1),y.transparent===!0&&y.side===ni&&y.forceSinglePass===!1?(y.side=Oe,y.needsUpdate=!0,cs(y,I,B),y.side=an,y.needsUpdate=!0,cs(y,I,B),y.side=ni):cs(y,I,B)}this.compile=function(y,I,H=null){H===null&&(H=y),U!==null&&U.renderStart(y,I,H),S=q.get(H),S.init(I),b.push(S),H.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),y!==H&&y.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Je=this.localClippingEnabled,de=Y.init(this.clippingPlanes,Je),de===!0&&Y.setGlobalState(this.clippingPlanes,I),U!==null&&st.render(S.state.shadowsArray,H,I);let B=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ot=z.material;if(ot)if(Array.isArray(ot))for(let Mt=0;Mt<ot.length;Mt++){let lt=ot[Mt];Wl(lt,H,I,z),B.add(lt)}else Wl(ot,H,I,z),B.add(ot)}),S=b.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(y,I,H=null){let B=this.compile(y,I,H);return new Promise(z=>{function ot(){if(B.forEach(function(Mt){let gt=Ct.get(Mt).currentProgram;(gt===void 0||gt.isReady())&&B.delete(Mt)}),B.size===0){z(y);return}setTimeout(ot,10)}ce.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let mo=null;function iu(y){mo&&mo(y)}function Xl(){dn.stop()}function ql(){dn.start()}let dn=new Fh;dn.setAnimationLoop(iu),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(y){mo=y,et.setAnimationLoop(y),y===null?dn.stop():dn.start()},et.addEventListener("sessionstart",Xl),et.addEventListener("sessionend",ql),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(y,I);let H=et.enabled===!0&&et.isPresenting===!0,B=P!==null&&(K===null||H)&&P.begin(A,K);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,I,K),S=q.get(y,b.length),S.init(I),S.state.textureUnits=Ut.getTextureUnits(),b.push(S),le.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?we.setFromArrayCamera(I):Wt.setFromProjectionMatrix(le,ti,I.reversedDepth),Je=this.localClippingEnabled,de=Y.init(this.clippingPlanes,Je),E=at.get(y,p.length),E.init(),p.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Mt=A.xr.getDepthSensingMesh();Mt!==null&&go(Mt,I,-1/0,A.sortObjects)}go(y,I,0,A.sortObjects),E.finish(),U!==null&&U.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(Ft,ge),$e=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,$e&&yt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),de===!0&&Y.beginShadows();let z=S.state.shadowsArray;if(st.render(z,y,I),de===!0&&Y.endShadows(),(B&&P.hasRenderPass())===!1){let Mt=E.opaque,lt=E.transmissive;if(S.setupLights(),I.isArrayCamera){let gt=I.cameras;if(lt.length>0)for(let Tt=0,Pt=gt.length;Tt<Pt;Tt++){let Xt=gt[Tt];Zl(Mt,lt,y,Xt)}$e&&yt.render(y);for(let Tt=0,Pt=gt.length;Tt<Pt;Tt++){let Xt=gt[Tt];Yl(E,y,Xt,Xt.viewport)}}else lt.length>0&&Zl(Mt,lt,y,I),$e&&yt.render(y),Yl(E,y,I)}K!==null&&G===0&&(Ut.updateMultisampleRenderTarget(K),Ut.updateRenderTargetMipmap(K)),B&&P.end(A),y.isScene===!0&&y.onAfterRender(A,y,I),ct.resetDefaultState(),W=-1,j=null,b.pop(),b.length>0?(S=b[b.length-1],Ut.setTextureUnits(S.state.textureUnits),de===!0&&Y.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,U!==null&&U.renderEnd()};function go(y,I,H,B){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let Mt=I.isArrayCamera?we:Wt;if(!y.frustumCulled||y.intersectsFrustum(Mt)){B&&Te.setFromMatrixPosition(y.matrixWorld).applyMatrix4(le);let lt=Q.update(y),gt=y.material;gt.visible&&E.push(y,lt,gt,H,Te.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let Mt=I.isArrayCamera?we:Wt;if(!y.frustumCulled||y.intersectsFrustum(Mt)){let lt=Q.update(y),gt=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Te.copy(y.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Te.copy(lt.boundingSphere.center)),Te.applyMatrix4(y.matrixWorld).applyMatrix4(le)),Array.isArray(gt)){let Tt=lt.groups;for(let Pt=0,Xt=Tt.length;Pt<Xt;Pt++){let St=Tt[Pt],Gt=gt[St.materialIndex];Gt&&Gt.visible&&E.push(y,lt,Gt,H,Te.z,St,I)}}else gt.visible&&E.push(y,lt,gt,H,Te.z,null,I)}}}let ot=y.children;for(let Mt=0,lt=ot.length;Mt<lt;Mt++)go(ot[Mt],I,H,B)}function Yl(y,I,H,B){let{opaque:z,transmissive:ot,transparent:Mt}=y;S.setupLightsView(H),de===!0&&Y.setGlobalState(A.clippingPlanes,H),B&&rt.viewport(xt.copy(B)),z.length>0&&js(z,I,H),ot.length>0&&js(ot,I,H),Mt.length>0&&js(Mt,I,H),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Zl(y,I,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let St=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new Ee(1,1,{generateMipmaps:!0,type:St?Ye:ke,minFilter:An,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let ot=S.state.transmissionRenderTarget[B.id],Mt=B.viewport||xt;ot.setSize(Mt.z*A.transmissionResolutionScale,Mt.w*A.transmissionResolutionScale);let lt=A.getRenderTarget(),gt=A.getActiveCubeFace(),Tt=A.getActiveMipmapLevel();A.setRenderTarget(ot),A.getClearColor(J),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),$e&&yt.render(H);let Pt=A.toneMapping;A.toneMapping=Ri;let Xt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),de===!0&&Y.setGlobalState(A.clippingPlanes,B),js(y,H,B),Ut.updateMultisampleRenderTarget(ot),Ut.updateRenderTargetMipmap(ot),ce.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Gt=0,fe=I.length;Gt<fe;Gt++){let ie=I[Gt],{object:te,geometry:Ae,material:bt,group:De}=ie;if(bt.side===ni&&te.layers.test(B.layers)){let Jt=bt.side;bt.side=Oe,bt.needsUpdate=!0,Jl(te,H,B,Ae,bt,De),bt.side=Jt,bt.needsUpdate=!0,St=!0}}St===!0&&(Ut.updateMultisampleRenderTarget(ot),Ut.updateRenderTargetMipmap(ot))}A.setRenderTarget(lt,gt,Tt),A.setClearColor(J,pt),Xt!==void 0&&(B.viewport=Xt),A.toneMapping=Pt}function js(y,I,H){let B=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ot=y.length;z<ot;z++){let Mt=y[z],{object:lt,geometry:gt,group:Tt}=Mt,Pt=Mt.material;Pt.allowOverride===!0&&B!==null&&(Pt=B),lt.layers.test(H.layers)&&Jl(lt,I,H,gt,Pt,Tt)}}function Jl(y,I,H,B,z,ot){U!==null&&z.isNodeMaterial&&U.setObject(y,z),y.onBeforeRender(A,I,H,B,z,ot),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(A,I,H,B,y,ot),z.transparent===!0&&z.side===ni&&z.forceSinglePass===!1?(z.side=Oe,z.needsUpdate=!0,A.renderBufferDirect(H,I,B,z,y,ot),z.side=an,z.needsUpdate=!0,A.renderBufferDirect(H,I,B,z,y,ot),z.side=ni):A.renderBufferDirect(H,I,B,z,y,ot),y.onAfterRender(A,I,H,B,z,ot)}function $l(y){let I=0;for(let H of y)H.texture!==null&&I++;return I}function cs(y,I,H){I.isScene!==!0&&(I=He);let B=Ct.get(y),z=S.state.lights,ot=S.state.shadowsArray,Mt=z.state.version,lt=$.getParameters(y,z.state,ot,I,H,S.state.lightProbeGridArray),gt=$.getProgramCacheKey(lt),Tt=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Pt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=T.get(y.envMap||B.environment,Pt),B.envMapRotation=B.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Tt===void 0&&(y.addEventListener("dispose",kt),Tt=new Map,B.programs=Tt,B.programVariants=new Map);let Xt=Tt.get(gt);if(Xt!==void 0){if(B.currentProgram===Xt&&B.lightsStateVersion===Mt)return jl(y,lt),Xt}else lt.uniforms=$.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,H,lt),y.onBeforeCompile(lt,A),Xt=$.acquireProgram(lt,gt),Tt.set(gt,Xt),B.uniforms=lt.uniforms;let St=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(St.clippingPlanes=Y.uniform),jl(y,lt),B.needsLights=au(y),B.lightsStateVersion=Mt,B.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.sunLights.value=z.state.sun,St.sunLightShadows.value=z.state.sunShadow,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.sunShadowMatrix.value=z.state.sunShadowMatrix,St.sunShadowCascade.value=z.state.sunShadowCascade,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=$l(S.state.lightProbeGridArray),B.currentProgram=Xt,B.uniformsList=null,Xt}function nu(y,I,H,B,z){let ot=Ct.get(y),Mt=ot.currentProgram.id+","+B+","+z,lt=ot.programVariants.get(Mt);return lt===void 0?(lt=cs(y,I,H),ot.programVariants.set(Mt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=B,ot.toneMapping=z),lt}function Kl(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=rs.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function jl(y,I){let H=Ct.get(y);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function su(y,I,H,B,z){I.isScene!==!0&&(I=He),Ut.resetTextureUnits();let ot=I.fog,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,lt=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:qt.workingColorSpace,gt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Tt=T.get(B.envMap||Mt,gt),Pt=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Xt=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),St=!!H.morphAttributes.position,Gt=!!H.morphAttributes.normal,fe=!!H.morphAttributes.color,ie=Ri;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ie=A.toneMapping);let te=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ae=te!==void 0?te.length:0,bt=Ct.get(B),De=S.state.lights;if(de===!0&&(Je===!0||y!==j)){let ne=y===j&&B.id===W;Y.setState(B,y,ne)}let Jt=!1,fn=!1;B.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==De.state.version||z.isBatchedMesh&&bt.batching===!1||!z.isBatchedMesh&&bt.batching===!0||z.isBatchedMesh&&bt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&bt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&bt.instancing===!1||!z.isInstancedMesh&&bt.instancing===!0||z.isSkinnedMesh&&bt.skinning===!1||!z.isSkinnedMesh&&bt.skinning===!0||z.isInstancedMesh&&bt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&bt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&bt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&bt.instancingMorph===!1&&z.morphTexture!==null||bt.envMap!==Tt||B.fog===!0&&bt.fog!==ot||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Y.numPlanes||bt.numIntersection!==Y.numIntersection)||bt.vertexAlphas!==Pt||bt.vertexTangents!==Xt||bt.morphTargets!==St||bt.morphNormals!==Gt||bt.morphColors!==fe||bt.morphTargetsCount!==Ae||bt.numLightProbeGrids!==$l(S.state.lightProbeGridArray)?Jt=!0:(bt.outputColorSpace!==lt||bt.toneMapping!==ie)&&(fn=!0):(Jt=!0,bt.__version=B.version);let Re=bt.currentProgram;(Jt===!0||fn===!0)&&(Re=fn===!0?nu(B,I,z,lt,ie):cs(B,I,z),U&&B.isNodeMaterial&&U.onUpdateProgram(B,Re,bt));let Qs=!1,Yi=!1,pn=!1,Zt=Re.getUniforms(),Se=bt.uniforms;if(rt.useProgram(Re.program)&&(Qs=!0,Yi=!0,pn=!0),B.id!==W&&(W=B.id,Yi=!0),Qs||j!==y){rt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Zt.setValue(D,"projectionMatrix",y.projectionMatrix),Zt.setValue(D,"viewMatrix",y.matrixWorldInverse);let ve=Zt.map.cameraPosition;ve!==void 0&&ve.setValue(D,ai.setFromMatrixPosition(y.matrixWorld)),he.logarithmicDepthBuffer&&Zt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Zt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,Yi=!0,pn=!0)}if(bt.needsLights&&(De.state.sunShadowMap.length>0&&Zt.setValue(D,"sunShadowMap",De.state.sunShadowMap,Ut),De.state.directionalShadowMap.length>0&&Zt.setValue(D,"directionalShadowMap",De.state.directionalShadowMap,Ut),De.state.spotShadowMap.length>0&&Zt.setValue(D,"spotShadowMap",De.state.spotShadowMap,Ut),De.state.pointShadowMap.length>0&&Zt.setValue(D,"pointShadowMap",De.state.pointShadowMap,Ut)),z.isSkinnedMesh){Zt.setOptional(D,z,"bindMatrix"),Zt.setOptional(D,z,"bindMatrixInverse");let ne=z.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),Zt.setValue(D,"boneTexture",ne.boneTexture,Ut))}z.isBatchedMesh&&(Zt.setOptional(D,z,"batchingTexture"),Zt.setValue(D,"batchingTexture",z._matricesTexture,Ut),Zt.setOptional(D,z,"batchingIdTexture"),Zt.setValue(D,"batchingIdTexture",z._indirectTexture,Ut),Zt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Zt.setValue(D,"batchingColorTexture",z._colorsTexture,Ut));let li=H.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&R.update(z,H,Re),(Yi||bt.receiveShadow!==z.receiveShadow)&&(bt.receiveShadow=z.receiveShadow,Zt.setValue(D,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Se.envMapIntensity.value=I.environmentIntensity),Se.dfgLUT!==void 0&&(Se.dfgLUT.value=Ug()),Yi){if(Zt.setValue(D,"toneMappingExposure",A.toneMappingExposure),bt.needsLights&&ru(Se,pn),ot&&B.fog===!0&&nt.refreshFogUniforms(Se,ot),nt.refreshMaterialUniforms(Se,B,mt,Et,S.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ne=v,ve=0;for(let xi of S.state.lightProbeGridArray)xi.texture!==null&&(ne.textures[ve]=xi.texture,ne.min[ve]=xi.boundingBox.min,ne.max[ve]=xi.boundingBox.max,ne.resolution[ve]=xi.resolution,ne.intensity[ve]=xi.intensity,ve++);for(let xi in ne)ne[xi].length=ve;Se.probesSH.value=ne.textures,Se.probesMin.value=ne.min,Se.probesMax.value=ne.max,Se.probesResolution.value=ne.resolution,Se.probesIntensity.value=ne.intensity}rs.upload(D,Kl(bt),Se,Ut)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(rs.upload(D,Kl(bt),Se,Ut),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Zt.setValue(D,"center",z.center),Zt.setValue(D,"modelViewMatrix",z.modelViewMatrix),Zt.setValue(D,"normalMatrix",z.normalMatrix),Zt.setValue(D,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let ne=B.uniformsGroups;for(let ve=0,xi=ne.length;ve<xi;ve++){let tc=ne[ve];ut.update(tc,Re),ut.bind(tc,Re)}}return Re}function ru(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function au(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(y,I,H){let B=Ct.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ct.get(y.texture).__webglTexture=I,Ct.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let H=Ct.get(y);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,H=0){K=y,Z=I,G=H;let B=null,z=!1,ot=!1;if(y){let lt=Ct.get(y);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(D.FRAMEBUFFER,lt.__webglFramebuffer),xt.copy(y.viewport),_t.copy(y.scissor),Vt=y.scissorTest,rt.viewport(xt),rt.scissor(_t),rt.setScissorTest(Vt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Ut.setupRenderTarget(y);else if(lt.__hasExternalTextures)Ut.rebindTextures(y,Ct.get(y.texture).__webglTexture,Ct.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Pt=y.depthTexture;if(lt.__boundDepthTexture!==Pt){if(Pt!==null&&Ct.has(Pt)&&(y.width!==Pt.image.width||y.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(y)}}let gt=y.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ot=!0);let Tt=Ct.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?B=Tt[I][H]:B=Tt[I],z=!0):y.samples>0&&Ut.useMultisampledRTT(y)===!1?B=Ct.get(y).__webglMultisampledFramebuffer:Array.isArray(Tt)?B=Tt[H]:B=Tt,xt.copy(y.viewport),_t.copy(y.scissor),Vt=y.scissorTest}else xt.copy(Rt).multiplyScalar(mt).round(),_t.copy(Kt).multiplyScalar(mt).round(),Vt=oe;if(H!==0&&(B=L),rt.bindFramebuffer(D.FRAMEBUFFER,B)&&rt.drawBuffers(y,B),rt.viewport(xt),rt.scissor(_t),rt.setScissorTest(Vt),z){let lt=Ct.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,H)}else if(ot){let lt=I;for(let gt=0;gt<y.textures.length;gt++){let Tt=Ct.get(y.textures[gt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+gt,Tt.__webglTexture,H,lt)}}else if(y!==null&&H!==0){let lt=Ct.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,H)}W=-1};function Ql(y){let I=Ct.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=he.textureFormatReadable(y.format),I.__typeReadable=he.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,H,B,z,ot,Mt,lt=0){if(!(y&&y.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Mt!==void 0&&(gt=gt[Mt]),Array.isArray(gt)&&(gt=gt[0]),gt){let Tt=rt.getBoundFramebuffer(D.READ_FRAMEBUFFER);rt.bindFramebuffer(D.READ_FRAMEBUFFER,gt);try{let Pt=y.textures[lt],Xt=Pt.format,St=Pt.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let Gt=Ql(Pt);if(Gt.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-B&&H>=0&&H<=y.height-z&&D.readPixels(I,H,B,z,it.convert(Xt),it.convert(St),ot)}finally{rt.bindFramebuffer(D.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(y,I,H,B,z,ot,Mt,lt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Mt!==void 0&&(gt=gt[Mt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(I>=0&&I<=y.width-B&&H>=0&&H<=y.height-z){let Tt=rt.getBoundFramebuffer(D.READ_FRAMEBUFFER);rt.bindFramebuffer(D.READ_FRAMEBUFFER,gt);let Pt=y.textures[lt],Xt=Pt.format,St=Pt.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let Gt=Ql(Pt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,fe),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),D.readPixels(I,H,B,z,it.convert(Xt),it.convert(St),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(D.READ_FRAMEBUFFER,Tt);let ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await hh(D,ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,fe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(fe),D.deleteSync(ie),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,H=0){let B=Math.pow(2,-H),z=Math.floor(y.image.width*B),ot=Math.floor(y.image.height*B),Mt=I!==null?I.x:0,lt=I!==null?I.y:0;Ut.setTexture2D(y,0),rt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,Mt,lt,z,ot),rt.unbindTexture()},this.copyTextureToTexture=function(y,I,H=null,B=null,z=0,ot=0){let Mt,lt,gt,Tt,Pt,Xt,St,Gt,fe,ie=y.isCompressedTexture?y.mipmaps[ot]:y.image;if(H!==null)Mt=H.max.x-H.min.x,lt=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,Tt=H.min.x,Pt=H.min.y,Xt=H.isBox3?H.min.z:0;else{let Zt=Math.pow(2,-z);Mt=Math.floor(y.width*Zt),lt=Math.floor(y.height*Zt),y.isDataArrayTexture?gt=ie.depth:y.isData3DTexture?gt=Math.floor(ie.depth*Zt):gt=1,Tt=0,Pt=0,Xt=0}B!==null?(St=B.x,Gt=B.y,fe=B.z):(St=0,Gt=0,fe=0);let te=it.convert(I.format),Ae=it.convert(I.type),bt;I.isData3DTexture?(Ut.setTexture3D(I,0),bt=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ut.setTexture2DArray(I,0),bt=D.TEXTURE_2D_ARRAY):(Ut.setTexture2D(I,0),bt=D.TEXTURE_2D),rt.activeTexture(D.TEXTURE0),rt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let De=rt.getParameter(D.UNPACK_ROW_LENGTH),Jt=rt.getParameter(D.UNPACK_IMAGE_HEIGHT),fn=rt.getParameter(D.UNPACK_SKIP_PIXELS),Re=rt.getParameter(D.UNPACK_SKIP_ROWS),Qs=rt.getParameter(D.UNPACK_SKIP_IMAGES);rt.pixelStorei(D.UNPACK_ROW_LENGTH,ie.width),rt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ie.height),rt.pixelStorei(D.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(D.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(D.UNPACK_SKIP_IMAGES,Xt);let Yi=y.isDataArrayTexture||y.isData3DTexture,pn=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let Zt=Ct.get(y),Se=Ct.get(I),li=Ct.get(Zt.__renderTarget),ne=Ct.get(Se.__renderTarget);rt.bindFramebuffer(D.READ_FRAMEBUFFER,li.__webglFramebuffer),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ve=0;ve<gt;ve++)Yi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(y).__webglTexture,z,Xt+ve),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(I).__webglTexture,ot,fe+ve)),D.blitFramebuffer(Tt,Pt,Tt+Mt,Pt+lt,St,Gt,St+Mt,Gt+lt,D.DEPTH_BUFFER_BIT,D.NEAREST);rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Ct.has(y)){let Zt=Ct.get(y),Se=Ct.get(I);rt.bindFramebuffer(D.READ_FRAMEBUFFER,k),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let li=0;li<gt;li++)Yi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zt.__webglTexture,z,Xt+li):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zt.__webglTexture,z),pn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.__webglTexture,ot,fe+li):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,ot),z!==0?D.blitFramebuffer(Tt,Pt,Tt+Mt,Pt+lt,St,Gt,St+Mt,Gt+lt,D.COLOR_BUFFER_BIT,D.NEAREST):pn?D.copyTexSubImage3D(bt,ot,St,Gt,fe+li,Tt,Pt,Mt,lt):D.copyTexSubImage2D(bt,ot,St,Gt,Tt,Pt,Mt,lt);rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pn?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(bt,ot,St,Gt,fe,Mt,lt,gt,te,Ae,ie.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(bt,ot,St,Gt,fe,ie.width,ie.height,gt,te,ie.data):D.texSubImage3D(bt,ot,St,Gt,fe,Mt,lt,gt,te,Ae,ie):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,St,Gt,Mt,lt,te,Ae,ie.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,St,Gt,ie.width,ie.height,te,ie.data):D.texSubImage2D(D.TEXTURE_2D,ot,St,Gt,Mt,lt,te,Ae,ie);rt.pixelStorei(D.UNPACK_ROW_LENGTH,De),rt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Jt),rt.pixelStorei(D.UNPACK_SKIP_PIXELS,fn),rt.pixelStorei(D.UNPACK_SKIP_ROWS,Re),rt.pixelStorei(D.UNPACK_SKIP_IMAGES,Qs),ot===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(bt),rt.unbindTexture()},this.initRenderTarget=function(y){Ct.get(y).__webglFramebuffer===void 0&&Ut.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ut.setTextureCube(y,0):y.isData3DTexture?Ut.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ut.setTexture2DArray(y,0):Ut.setTexture2D(y,0),rt.unbindTexture()},this.resetState=function(){Z=0,G=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var Zs=class s extends Bt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,n=e.color!==void 0?new Nt(e.color):new Nt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||s.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new We,d=new N,u=new N,f=new N,x=new Qt,M=new N(0,0,-1),m=new jt,g=new N,w=new N,C=new jt,v=new Qt,E=new Ee(r,a,{samples:c,type:Ye}),S=new ii({name:l.name!==void 0?l.name:"unspecified",uniforms:za.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=E.texture,S.uniforms.color.value=n,S.uniforms.textureMatrix.value=v,this.material=S,this.onBeforeRender=function(p,b,P){let A=this.getReflectionCamera(P);if(u.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(P.matrixWorld),x.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(x),g.subVectors(u,f),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(u),x.extractRotation(P.matrixWorld),M.set(0,0,-1),M.applyMatrix4(x),M.add(f),w.subVectors(u,M),w.reflect(d).negate(),w.add(u),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(x),A.up.reflect(d),A.lookAt(w),A.far=P.far,A.updateMatrixWorld(),A.projectionMatrix.copy(P.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=A.projectionMatrix;A.isOrthographicCamera?(C.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],C.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],C.z=-P.far,C.w=1):(C.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],C.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],C.z=-1,C.w=(1+U.elements[10])/U.elements[14]),m.multiplyScalar(2/m.dot(C)),U.elements[2]=m.x,U.elements[6]=m.y,A.isOrthographicCamera?(U.elements[10]=m.z-o,U.elements[14]=m.w-1):(U.elements[10]=m.z+1-o,U.elements[14]=m.w),i.visible=!1;let L=p.getRenderTarget(),k=p.xr.enabled,V=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(E),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(b,A),p.xr.enabled=k,p.shadowMap.autoUpdate=V,p.setRenderTarget(L);let Z=P.viewport;Z!==void 0&&p.state.viewport(Z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),i.material.dispose()},this.getReflectionCamera=function(p){let b=this._reflectionCameras.get(p);return b===void 0&&(b=p.clone(),this._reflectionCameras.set(p,b)),b}}};Zs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Li={player:{radius:.27,eye:1.62,crouchEye:1.02,walk:2.1,sprint:3.7,crouch:1.05,gravity:14,jump:4.2},reach:2.3,wallHeight:2.7,director:{interval:[0,999,38,30,24,22,26],jitter:.4,calmAfterMajor:45,sightingGap:80},defaults:{sensitivity:1,master:.9,music:.6,effects:.9,brightness:1,quality:"high",motion:!0,subtitles:!0,resolution:1}},zl={bedroom:{name:"Bedroom",b:[-6,-1.2,-8,-3]},bathroom:{name:"Bathroom",b:[1.2,4.5,-8,-4.5]},storage:{name:"Storage room",b:[1.2,4.5,-4.5,-1.5]},living:{name:"Living room",b:[-7,-1.2,-3,6]},kitchen:{name:"Kitchen",b:[1.2,6.5,-1.5,6]},garage:{name:"Garage",b:[6.5,11.5,-1.5,6]},hallway:{name:"Hallway",b:[-1.2,1.2,-8,6]},basement:{name:"Basement",b:[-4,4,-19,-8]},backyard:{name:"Backyard",b:[-7,11.5,6,14]},hidden:{name:"The other room",b:[4.5,8,-6,-1.5]},corridor:{name:"The long hall",b:[38.8,41.2,-16,14]},herroom:{name:"Her room",b:[37,43,-22,-16]}};function In(s,t){for(let[e,i]of Object.entries(zl)){let[n,r,a,o]=i.b;if(s>=n&&s<=r&&t>=a&&t<=o)return e}return"hallway"}var ls=(s,t)=>s>20||t>=-8||Math.abs(s)>4.2?0:t>-12?-3*(-8-t)/4:-3;function cn(s,t,e){let i=document.createElement("canvas");return i.width=s,i.height=t,e(i.getContext("2d"),s,t),i}function Js(s,t){let e=new Mn(s);return e.colorSpace=Ne,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Yn,e.repeat.set(t[0],t[1])),e}function Pn(s,t,e,i,n){for(let r=0;r<i;r++){let a=Math.random()<.5?0:255;s.fillStyle=`rgba(${a},${a},${a},${Math.random()*n})`,s.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*2,1+Math.random()*2)}}var Ze={wall:s=>cn(256,256,(t,e,i)=>{t.fillStyle=s,t.fillRect(0,0,e,i),Pn(t,e,i,3500,.07);for(let r=0;r<e;r+=32)t.fillStyle="rgba(0,0,0,0.035)",t.fillRect(r,0,2,i);let n=t.createLinearGradient(0,i*.75,0,i);n.addColorStop(0,"rgba(30,20,10,0)"),n.addColorStop(1,"rgba(30,20,10,0.22)"),t.fillStyle=n,t.fillRect(0,0,e,i)}),wood:s=>cn(512,512,(t,e,i)=>{t.fillStyle=s,t.fillRect(0,0,e,i);for(let n=0;n<i;n+=64){t.fillStyle=`rgba(0,0,0,${Math.random()*.18})`,t.fillRect(0,n,e,64),t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,n,e,2),t.fillRect(Math.random()*e,n,2,64);for(let r=0;r<22;r++){t.strokeStyle=`rgba(20,8,0,${.08+Math.random()*.12})`,t.beginPath();let a=n+Math.random()*64;t.moveTo(0,a),t.bezierCurveTo(e/3,a+6*Math.random()-3,2*e/3,a+6*Math.random()-3,e,a),t.stroke()}}Pn(t,e,i,2500,.08)}),tile:(s,t)=>cn(256,256,e=>{for(let i=0;i<4;i++)for(let n=0;n<4;n++)e.fillStyle=(i+n)%2?s:t,e.fillRect(i*64,n*64,64,64),e.strokeStyle="rgba(40,40,35,0.7)",e.lineWidth=2,e.strokeRect(i*64,n*64,64,64);Pn(e,256,256,1800,.1)}),concrete:()=>cn(256,256,s=>{s.fillStyle="#6b6964",s.fillRect(0,0,256,256),Pn(s,256,256,9e3,.18);for(let t=0;t<7;t++){s.strokeStyle="rgba(15,12,10,0.45)",s.beginPath();let e=Math.random()*256,i=Math.random()*256;s.moveTo(e,i);for(let n=0;n<8;n++)e+=Math.random()*30-15,i+=Math.random()*30-8,s.lineTo(e,i);s.stroke()}}),grass:()=>cn(256,256,s=>{s.fillStyle="#34482e",s.fillRect(0,0,256,256);for(let t=0;t<4e3;t++){s.strokeStyle=`rgba(${40+Math.random()*40},${60+Math.random()*50},30,0.6)`;let e=Math.random()*256,i=Math.random()*256;s.beginPath(),s.moveTo(e,i),s.lineTo(e+Math.random()*4-2,i-3-Math.random()*5),s.stroke()}})};function Fg(s,t,e,i,n,r){for(let a of String(t).split(`
`)){let o="";for(let l of a.split(" ")){let c=o?o+" "+l:l;s.measureText(c).width>n&&o?(s.fillText(o,e,i),i+=r,o=l):o=c}s.fillText(o,e,i),i+=r}return i}function Be(s,{bg:t="#d9d2bf",ink:e="#22201c",size:i=26,w:n=512,h:r=512,font:a="Georgia, serif"}={}){return Js(cn(n,r,o=>{o.fillStyle=t,o.fillRect(0,0,n,r),Pn(o,n,r,2500,.05),o.fillStyle=e,o.font=`${i}px ${a}`,o.textBaseline="top",Fg(o,s,34,40,n-68,i*1.35)}))}function ri(s,t,e,i,{shirt:n,face:r="normal",hair:a="#2b1d14",long:o=!1}){s.fillStyle=n,s.beginPath(),s.moveTo(t-38*i,e),s.lineTo(t-26*i,e-95*i),s.quadraticCurveTo(t,e-112*i,t+26*i,e-95*i),s.lineTo(t+38*i,e),s.fill();let l=e-130*i;if(s.fillStyle=a,s.beginPath(),s.ellipse(t,l-3*i,25*i,29*i,0,0,7),s.fill(),o&&s.fillRect(t-25*i,l-5*i,50*i,42*i),r==="blank"){s.fillStyle="#eeeae0",s.fillRect(t-19*i,l-22*i,38*i,47*i),s.strokeStyle="#111",s.lineWidth=1.5;for(let c=0;c<40;c++)s.beginPath(),s.moveTo(t-17*i+Math.random()*34*i,l-20*i+Math.random()*43*i),s.lineTo(t-17*i+Math.random()*34*i,l-20*i+Math.random()*43*i),s.stroke();return}s.fillStyle="#c89f82",s.beginPath(),s.ellipse(t,l+3*i,19*i,23*i,0,0,7),s.fill(),s.fillStyle="#1a120d",s.fillRect(t-10*i,l-2*i,5*i,3*i),s.fillRect(t+5*i,l-2*i,5*i,3*i),s.strokeStyle="#5c2f28",s.lineWidth=2*i,s.beginPath(),r==="wide"?(s.ellipse(t,l+15*i,5*i,9*i,0,0,7),s.fillStyle="#100808",s.fill()):(s.moveTo(t-7*i,l+14*i),s.quadraticCurveTo(t,l+18*i,t+7*i,l+14*i)),s.stroke()}function Di(s="alone"){return Js(cn(384,288,(t,e,i)=>{let n=t.createLinearGradient(0,0,0,i);n.addColorStop(0,"#8d9aa0"),n.addColorStop(.6,"#b9ae92"),n.addColorStop(1,"#4d4a34"),t.fillStyle=n,t.fillRect(0,0,e,i),t.fillStyle="#3f4a46",t.fillRect(0,150,e,40);let r={shirt:"#394b63"},a={shirt:"#8a3a30",long:!0};s==="alone"&&ri(t,140,288,1.25,r),s==="two"&&(ri(t,135,288,1.25,r),ri(t,255,288,1.1,a)),s==="closer"&&(ri(t,135,288,1.25,r),ri(t,255,288,1.1,a),ri(t,196,250,.8,{shirt:"#0b0b0b",face:"blank"})),s==="blank"&&(ri(t,135,288,1.25,r),ri(t,255,288,1.1,{...a,face:"blank"})),s==="hers"&&(ri(t,135,288,1.25,{...r,face:"blank"}),ri(t,255,288,1.1,a)),s==="wrong"&&(ri(t,135,288,1.25,{...r,face:"wide"}),ri(t,255,288,1.1,{...a,face:"wide"})),s==="empty"&&(t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(110,110,50,178)),t.fillStyle="rgba(120,80,30,0.18)",t.fillRect(0,0,e,i),Pn(t,e,i,3e3,.09),t.strokeStyle="#e6e0d0",t.lineWidth=16,t.strokeRect(0,0,e,i)}))}function Yh(){return Js(cn(128,160,s=>{s.fillStyle="#d8d4c8",s.fillRect(0,0,128,160),Pn(s,128,160,900,.2),s.strokeStyle="rgba(8,8,8,0.85)";for(let t=0;t<130;t++)s.lineWidth=Math.random()*2,s.beginPath(),s.moveTo(20+Math.random()*88,30+Math.random()*100),s.lineTo(20+Math.random()*88,30+Math.random()*100),s.stroke()}))}var hn=Li.wallHeight,Ja=class{constructor(t){this.game=t,this.scene=t.scene,this.colliders=[],this.solids=[],this.interactables=new Map,this.doors=new Map,this.props={},this.mirrors=[],this.matCache=new Map,this.build()}mat(t,e=.8,i){let n=t+":"+e;return i?new ae({color:t,roughness:e,...i}):(this.matCache.has(n)||this.matCache.set(n,new ae({color:t,roughness:e})),this.matCache.get(n))}texMat(t,e,i,n=.9){return new ae({map:Js(t,[e,i]),roughness:n})}box(t,e,i,n,r,a,o,{solid:l=!1,parent:c,sight:h=!1,shadow:d=!0}={}){let u=new Bt(new ee(t,e,i),typeof n=="number"?this.mat(n):n);return u.position.set(r,a+e/2,o),u.castShadow=d,u.receiveShadow=!0,(c||this.scene).add(u),l&&this.colliders.push({x0:r-t/2,x1:r+t/2,z0:o-i/2,z1:o+i/2,y0:a,y1:a+e}),h&&this.solids.push(u),u}cyl(t,e,i,n,r,a,o){let l=new Bt(new Xe(t,t,e,14),typeof i=="number"?this.mat(i):i);return l.position.set(n,r+e/2,a),l.castShadow=!0,l.receiveShadow=!0,(o||this.scene).add(l),l}plane(t,e,i,n,r,a,o=0,l){let c=new Bt(new ei(t,e),i);return c.position.set(n,r,a),c.rotation.y=o,c.receiveShadow=!0,(l||this.scene).add(c),c}interact(t,e,i,n){let r={id:t,mesh:e,label:i,enabled:!0,onUse:n||(()=>this.game.story.use(t))};return e.userData.interact=r,this.interactables.set(t,r),r}setEnabled(t,e){let i=this.interactables.get(t);i&&(i.enabled=e,i.mesh.visible=e)}wall(t,e,i,n,r,a,o=[],l=0,c=hn){let d=(f,x,M,m)=>{if(x-f<.01||m-M<.01)return;let g=x-f,w=(f+x)/2,C=this.wallMat(r,g,m-M),v=this.wallMat(a,g,m-M),E=this.mat(2827808),S=t==="x"?[E,E,E,E,v,C]:[v,C,E,E,E,E],p=t==="x"?[g,m-M,.16]:[.16,m-M,g],b=new Bt(new ee(...p),S);b.position.set(t==="x"?w:e,(M+m)/2,t==="x"?e:w),b.castShadow=!0,b.receiveShadow=!0,this.scene.add(b),this.solids.push(b);let P=p[0]/2,A=p[2]/2;this.colliders.push({x0:b.position.x-P,x1:b.position.x+P,z0:b.position.z-A,z1:b.position.z+A,y0:M,y1:m})},u=i;for(let f of[...o].sort((x,M)=>x.c-M.c))d(u,f.c-f.w/2,l,c),d(f.c-f.w/2,f.c+f.w/2,l,f.lo??l),d(f.c-f.w/2,f.c+f.w/2,f.hi??2.15,c),u=f.c+f.w/2;d(u,n,l,c)}wallMat(t,e,i){let n=`w${t}${Math.round(e)}${Math.round(i)}`;return this.matCache.has(n)||this.matCache.set(n,this.texMat(Ze.wall(t),Math.max(1,e/2.4),i/hn)),this.matCache.get(n)}floor(t,e,i,n,r,a=0,o=!0){let l=e-t,c=n-i,h=new Bt(new ei(l,c),r);if(h.rotation.x=-Math.PI/2,h.position.set((t+e)/2,a,(i+n)/2),h.receiveShadow=!0,this.scene.add(h),o){let d=new Bt(new ei(l,c),this.mat(10196620,1));d.rotation.x=Math.PI/2,d.position.set((t+e)/2,a+hn,(i+n)/2),d.receiveShadow=!0,this.scene.add(d)}}door(t,e,i,n,{w:r=1,color:a="#5a3d28",locked:o=!1,swing:l=1,label:c="door"}={}){let h=new re,d=n-r/2;h.position.set(e==="x"?d:i,0,e==="x"?i:d),this.scene.add(h);let u=new Bt(new ee(e==="x"?r-.03:.07,2.12,e==="x"?.07:r-.03),this.texMat(Ze.wood(a),.6,1.4,.6));u.position.set(e==="x"?r/2:0,1.07,e==="x"?0:r/2),u.castShadow=!0,u.receiveShadow=!0,h.add(u),this.solids.push(u);for(let m of[-1,1]){let g=new Bt(new Vi(.035,10,8),this.mat(11901528,.3));g.position.set(e==="x"?r*.34:m*.07,-.05,e==="x"?m*.07:r*.34),u.add(g)}let f=.08,x=e==="x"?{x0:n-r/2,x1:n+r/2,z0:i-f,z1:i+f,y0:0,y1:2.15}:{x0:i-f,x1:i+f,z0:n-r/2,z1:n+r/2,y0:0,y1:2.15};this.colliders.push(x);let M={id:t,pivot:h,leaf:u,col:x,open:!1,locked:o,swing:e==="x"?-l:l,angle:0,pos:new N(x.x0/2+x.x1/2,1.1,x.z0/2+x.z1/2),label:c};return this.doors.set(t,M),this.interact(t,u,()=>`${M.open?"Close":"Open"} ${c}`),M}setDoor(t,e,{quiet:i=!1,instant:n=!1}={}){let r=this.doors.get(t);!r||r.open===e||(r.open=e,r.col.off=e,n&&(r.angle=e?1:0,r.pivot.rotation.y=r.angle*1.7*r.swing),i||this.game.audio.creak(r.pos,.7))}drawer(t,e,i,n,r,a,o,l,c,h){let d=new re;d.position.set(e,i,n),d.rotation.y=l,this.scene.add(d);let u=new re;d.add(u);let f=this.box(r,a,.03,this.mat(c,.6),0,0,o/2,{parent:u});this.box(r-.06,.02,o-.05,c,0,.02,0,{parent:u}),this.box(.12,.025,.03,11901528,0,a/2,o/2+.03,{parent:u});let x={slide:u,open:0,target:0,depth:o,contents:u};return this.props[t]=x,this.interact(t,f,()=>`${x.target?"Close":"Open"} ${h}`),x}cabinet(t,e,i,n,r,a,o,l,c){let h=new re;h.position.set(e,i,n),h.rotation.y=o,this.scene.add(h);let d=new re;d.position.x=-r/2,h.add(d);let u=this.box(r,a,.035,this.mat(l,.6),r/2,0,0,{parent:d});this.box(.03,.14,.03,11901528,r*.82,a/2-.07,.035,{parent:d});let f={pivot:d,open:0,target:0,group:h};return this.props[t]=f,this.interact(t,u,()=>`${f.target?"Close":"Open"} ${c}`),f}setOpen(t,e,i){let n=this.props[t];n&&(n.target=e?1:0,i||this.game.audio.creak({x:n.slide?.parent.position.x??n.group.position.x,y:1,z:n.slide?.parent.position.z??n.group.position.z},.35))}pickup(t,e,i,n,r,a,o){e.position.set(i,n,r),e.castShadow=!0,(o||this.scene).add(e);let l=new Bt(new ee(.22,.14,.22),new Ei({transparent:!0,opacity:0,depthWrite:!1}));return e.add(l),this.interact(t,e,a),e}note(t,e,i,n,r,{parent:a,color:o=14209210}={}){return this.pickup(t,new Bt(new ee(.21,.008,.28),this.mat(o,.9)),e,i,n,r,a)}frame(t,e,i,n,r,a,o,l=.5){let c=new re;c.position.set(e,i,n),c.rotation.y=r,this.scene.add(c);let h=this.box(l+.07,l*.75+.07,.035,2102799,0,-(l*.75+.07)/2,0,{parent:c}),d=this.plane(l,l*.75,new ae({map:Di(a),roughness:.5}),0,0,.022,0,c),u={group:c,pic:d,back:h,variant:a};return this.props[t]=u,o&&this.interact(t,c,o),u}setPhoto(t,e){let i=this.props[t];!i||i.variant===e||(i.variant=e,i.pic.material.map.dispose(),i.pic.material.map=Di(e))}clock(t,e,i,n,r,a){let o=new re;o.position.set(e,i,n),o.rotation.y=r,this.scene.add(o);let l=this.cyl(.2,.05,14209728,0,0,0,o);l.position.set(0,0,0),l.rotation.x=Math.PI/2;let c=new Bt(new Ai(.2,.02,8,28),this.mat(2759954));c.position.z=.02,o.add(c);let h=(u,f)=>{let x=new re;return x.position.z=.035,this.box(f,u,.006,1118481,0,-.01,0,{parent:x}),o.add(x),x},d={group:o,hour:h(.1,.018),min:h(.16,.011),h:11,m:12,running:!0,acc:0};return this.props[t]=d,a&&this.interact(t,o,a),this.setClock(t,11,12),d}setClock(t,e,i){let n=this.props[t];n.h=e,n.m=i,n.hour.rotation.z=-(e%12+i/60)*(Math.PI/6),n.min.rotation.z=-i*(Math.PI/30)}mirror(t,e,i,n,r,a){let o=new Zs(new ei(r,a),{textureWidth:512,textureHeight:768,color:10134692,clipBias:.003});o.position.set(t,e,i),o.rotation.y=n,this.scene.add(o),this.mirrors.push(o),this.interact("mirror"+this.mirrors.length,o,"Look into the mirror");let l=new re;l.position.set(t,e,i),l.rotation.y=n,this.scene.add(l);for(let[h,d,u,f]of[[r+.08,.04,0,a/2],[r+.08,.04,0,-a/2-.04],[.04,a,-r/2-.02,-a/2],[.04,a,r/2+.02,-a/2]])this.box(h,d,.04,3811866,u,f,0,{parent:l});let c=o.onBeforeRender;return o.onBeforeRender=(...h)=>{this.game.entity.mirrorPass(!0),c.apply(o,h),this.game.entity.mirrorPass(!1)},o}lamp(t,e,i,n,r){let a=new Bt(new Xe(.11,.17,.2,16,1,!0),new ae({color:14272412,emissive:16762992,emissiveIntensity:.9,side:ni}));a.position.set(e,i,n),this.scene.add(a),this.cyl(.015,.25,3813154,e,i-.3,n),this.cyl(.08,.03,3813154,e,i-.33,n),this.game.lighting.add(t,{x:e,y:i+.02,z:n,mesh:a,...r}),this.interact("lamp_"+t,a,()=>`Turn lamp ${this.game.lighting.isOn(t)?"off":"on"}`,()=>this.game.story.toggleLight(t,a.position))}ceilingLight(t,e,i,n,r=hn){let a=new Bt(new Xe(.17,.17,.05,18),new ae({color:12301472,emissive:16768168,emissiveIntensity:.9}));a.position.set(e,r-.03,i),this.scene.add(a),this.game.lighting.add(t,{x:e,y:r-.3,z:i,mesh:a,...n})}switchPlate(t,e,i,n,r){let a=new re;a.position.set(e,i,n),a.rotation.y=r,this.scene.add(a),this.box(.11,.16,.02,14999248,0,-.08,0,{parent:a}),this.box(.03,.06,.02,5591112,0,-.03,.015,{parent:a}),this.interact("switch_"+t,a,()=>`Switch light ${this.game.lighting.isOn(t)?"off":"on"}`,()=>this.game.story.toggleLight(t,a.position))}windowPane(t,e,i,n,r,a=1.2,o=1){let l=new re;l.position.set(e,i,n),l.rotation.y=r,this.scene.add(l);let c=this.plane(a,o,new ae({color:725536,emissive:1713984,emissiveIntensity:.5,roughness:.1,metalness:.4}),0,0,0,0,l);for(let[h,d,u,f]of[[a+.1,.06,0,o/2],[a+.1,.06,0,-o/2-.06],[.06,o,-a/2,-o/2],[.06,o,a/2,-o/2],[.035,o,0,-o/2],[a,.035,0,0]])this.box(h,d,.05,13617336,u,f,.01,{parent:l});this.props[t]={group:l,glass:c},this.interact(t,l,"Look out of the window")}simple(t,e,i){return this.interact(t,e,i),e}build(){let t={oak:this.texMat(Ze.wood("#6a472c"),2,2,.65),dark:this.texMat(Ze.wood("#47301f"),2,3,.6),bath:this.texMat(Ze.tile("#8fa3a0","#c8cfc8"),2,2,.35),kitchen:this.texMat(Ze.tile("#7d766a","#b5ab97"),3,4,.45),concrete:this.texMat(Ze.concrete(),3,3),grass:this.texMat(Ze.grass(),8,4,1)},e={bed:"#6f7482",hall:"#9a8c74",living:"#7d6a58",bath:"#8d9e9a",kit:"#a49a7a",sto:"#77705f",gar:"#6a6a66",base:"#5b574f",out:"#3f4448",hid:"#584049"};this.floor(-6,-1.2,-8,-3,t.oak),this.floor(1.2,4.5,-8,-4.5,t.bath),this.floor(1.2,4.5,-4.5,-1.5,t.dark),this.floor(-7,-1.2,-3,6,t.oak),this.floor(1.2,6.5,-1.5,6,t.kitchen),this.floor(6.5,11.5,-1.5,6,t.concrete),this.floor(-1.2,1.2,-8,6,t.dark),this.floor(4.5,8,-6,-1.5,t.dark),this.floor(-4,4,-19,-12,t.concrete,-3),this.floor(-7,11.5,6,14,t.grass,0,!1),this.wall("z",-1.2,-8,6,e.hall,e.bed,[{c:-5.5,w:1},{c:1,w:1}]),this.wall("z",1.2,-8,6,e.bath,e.hall,[{c:-6.2,w:1},{c:-3,w:1},{c:1.5,w:1}]),this.wall("x",-8,-6,4.5,e.bed,e.base,[{c:0,w:1}]),this.wall("x",-3,-7,-1.28,e.living,e.bed),this.wall("z",-6,-8,-3,e.bed,e.out),this.wall("z",-7,-3,6,e.living,e.out),this.wall("x",6,-7,11.5,e.out,e.living,[{c:0,w:1}]),this.wall("x",-4.5,1.28,4.5,e.sto,e.bath),this.wall("z",4.5,-8,-4.5,e.out,e.bath),this.wall("z",4.5,-4.5,-1.5,e.hid,e.sto,[{c:-3,w:1.1}]),this.wall("x",-1.5,1.28,11.5,e.kit,e.sto),this.wall("z",6.5,-1.5,6,e.gar,e.kit,[{c:2,w:1}]),this.wall("z",11.5,-1.5,6,e.out,e.gar),this.wall("z",8,-6,-1.5,e.out,e.hid),this.wall("x",-6,4.5,8,e.hid,e.out),this.door("door_bedroom","z",-1.2,-5.5,{label:"bedroom door",swing:-1}),this.door("door_living","z",-1.2,1,{label:"living room door",swing:-1}),this.door("door_bathroom","z",1.2,-6.2,{label:"bathroom door"}),this.door("door_storage","z",1.2,-3,{label:"storage room door",locked:!0}),this.door("door_kitchen","z",1.2,1.5,{label:"kitchen door"}),this.door("door_basement","x",-8,0,{label:"basement door",locked:!0,swing:-1,color:"#3b2a1e"}),this.door("door_back","x",6,0,{label:"back door",color:"#48544a",swing:-1}),this.door("door_garage","z",6.5,2,{label:"garage door",color:"#8a8578"});for(let v=0;v<12;v++)this.box(1.8,.25,.34,t.dark,0,-.25*(v+1)-.03,-8.17-v*.333);this.wall("z",-.9,-12,-8.08,e.base,e.base,[],-3.1,hn),this.wall("z",.9,-12,-8.08,e.base,e.base,[],-3.1,hn),this.plane(1.8,4,this.mat(4867647,1),0,hn,-10).rotation.x=Math.PI/2,this.wall("x",-12,-4,4,e.base,e.base,[{c:0,w:1.8,hi:-.55}],-3,hn),this.wall("x",-19,-4,4,e.base,e.base,[],-3,-.3),this.wall("z",-4,-19,-12,e.base,e.base,[],-3,-.3),this.wall("z",4,-19,-12,e.base,e.base,[],-3,-.3);let i=this.plane(8,7,this.mat(4867647,1),0,-.3,-15.5);i.rotation.x=Math.PI/2,this.ceilingLight("basement",0,-15.5,{intensity:4.5,color:14209192,on:!1},-.3),this.switchPlate("basement",.8,1.25,-8.4,-Math.PI/2);let n=this.box(1.1,1.7,.8,7171952,-2.6,-3,-18.4,{solid:!0});this.cyl(.14,1,5722698,-2.6,-1.3,-18.5),this.box(.5,.35,.02,1182214,-2.6,-2.5,-17.99),this.props.flame=this.box(.3,.06,.01,new Ei({color:16742938}),-2.6,-2.4,-17.97),this.simple("furnace",n,"Examine the furnace");let r=new Bt(new Ai(.11,.022,8,20),this.mat(10496538,.5));r.position.set(-1.8,-1.8,-18.85),this.scene.add(r),this.cyl(.035,2.6,5591114,-1.8,-3,-18.9),this.simple("valve",r,"Turn the gas valve");let a=this.box(.16,.16,.04,9078138,-.9,-1.5,-18.9);this.simple("detector_mount",a,"Empty detector bracket"),this.props.detector=this.cyl(.12,.05,15262936,-.9,-1.42,-18.86),this.props.detector.rotation.x=Math.PI/2,this.props.detector.visible=!1,this.box(.9,.35,1.9,4014640,3.2,-3,-17.4,{solid:!0});let o=this.box(.92,.09,1.3,7221034,3.2,-2.65,-17.15);this.box(.6,.12,.35,12433060,3.2,-2.65,-18.1),this.simple("cot",o,"Look at the cot"),this.box(.5,.55,.5,5060644,2.3,-3,-18.5,{solid:!0}),this.note("tape1",2.3,-2.44,-18.5,"Pick up cassette",{color:2500140}),this.note("servicenotice",-3.3,-1.98,-13.6,"Take the envelope",{color:13220238}),this.box(.7,1,1.4,5718320,-3.5,-3,-13.6,{solid:!0});for(let v=0;v<3;v++)this.box(.6,.45,.6,9072458,3.5,-3+v*.46,-12.6,{solid:v===0});this.box(1.6,.38,2.1,4207402,-4.9,0,-6.85,{solid:!0});let l=this.box(1.55,.18,1.7,5660793,-4.9,.38,-6.65);this.box(.6,.12,.38,14012352,-4.9,.4,-7.65),this.box(1.7,.9,.08,3089694,-4.9,0,-7.9),this.simple("bed",l,()=>this.game.story.chapter>=6?"Lie down and sleep":"Your bed"),this.box(.55,.4,.45,4008991,-3.7,.16,-7.65,{solid:!0}),this.note("bednote",-3.7,.57,-7.55,"Read the note");let c=this.box(.2,.07,.26,1315860,-3.52,.56,-7.75);this.simple("phone",c,()=>this.game.story.phoneRinging?"ANSWER":"Telephone"),this.drawer("nightdrawer",-3.7,.26,-7.65,.45,.2,.45,0,4863526,"drawer"),this.pickup("battery",new Bt(new ee(.06,.04,.11),this.mat(12749602,.4)),0,.07,.1,"Take 9V battery",this.props.nightdrawer.contents),this.lamp("bedlamp",-3.88,.89,-7.75,{intensity:3.2,color:16759146,dist:7}),this.box(1.3,.05,.65,5192232,-2.2,.72,-3.45,{solid:!0});for(let v of[-.6,.6])this.box(.05,.72,.55,3943454,-2.2+v,0,-3.45);this.box(.62,.4,.04,1381653,-2.2,.85,-3.28),this.props.screen=this.plane(.56,.34,new Ei({color:2968422}),-2.2,1.05,-3.305,Math.PI),this.box(.4,.02,.14,2236962,-2.2,.77,-3.6),this.simple("computer",this.props.screen,"Use the computer"),this.box(.45,.45,.45,2894896,-2.9,0,-4.1,{solid:!0}),this.box(1.3,2.1,.04,2365970,-5.9,0,-4.2);for(let v of[-.65,.65])this.box(.6,2.1,.05,4008991,-5.62,0,-4.2+v,{solid:!0});this.box(.6,.05,1.35,4008991,-5.62,2.1,-4.2);for(let v=0;v<4;v++)this.box(.06,.8,.22,[3754851,5591114,2829099,9058864][v],-5.75,.85,-4.65+v*.3);this.cabinet("closet",-5.3,.05,-4.2,1.2,2,Math.PI/2,4863526,"closet"),this.colliders.push({x0:-5.36,x1:-5.24,z0:-4.85,z1:-3.55,y0:0,y1:2.1}),this.windowPane("win_bed",-5.91,1.5,-6.1,Math.PI/2),this.switchPlate("bedroom",-1.29,1.25,-4.75,-Math.PI/2),this.ceilingLight("bedroom",-3.6,-5.5,{intensity:5,on:!1}),this.frame("frame_bed",-3.6,1.65,-3.09,Math.PI,"alone","Look at the photograph",.4),this.box(1.8,.55,.8,14277074,3.5,0,-7.5,{solid:!0}),this.box(1.6,.02,.62,new ae({color:3491658,roughness:.05}),3.5,.552,-7.5),this.simple("bathtub",this.box(.06,.2,.06,11579568,4.3,.55,-7.5),"The bathtub tap"),this.box(.4,.42,.55,14474452,1.62,0,-7.55,{solid:!0}),this.box(.5,.82,.62,13223612,4.1,0,-5.4,{solid:!0});let h=this.box(.1,.09,.16,11184810,4.25,.83,-5.4);this.simple("sink",h,"Wash your face"),this.mirror(4.405,1.55,-5.4,-Math.PI/2,.75,1),this.cabinet("medcab",2.5,1.35,-4.7,.5,.6,Math.PI,12567744,"medicine cabinet"),this.box(.52,.62,.02,2763306,2.5,1.34,-4.57),this.simple("pills",this.cyl(.035,.11,13133342,2.6,1.37,-4.62),"Read the pill bottle"),this.switchPlate("bathroom",1.29,1.25,-5.3,Math.PI/2),this.ceilingLight("bathroom",2.8,-6.2,{intensity:4.2,color:14675688,on:!1,dist:6}),this.clock("hallclock",-1.1,1.75,-2.1,Math.PI/2,"Examine the clock"),this.frame("frame_hall",-1.095,1.55,-.6,Math.PI/2,"alone","Take down the photograph"),this.frame("frame_hall2",1.095,1.55,-.6,-Math.PI/2,"alone","Look at the photograph",.4),this.box(.3,.75,.8,4008991,-.93,0,3.4,{solid:!0}),this.simple("keybowl",this.cyl(.13,.06,7178886,-.93,.75,3.4),"Key bowl"),this.switchPlate("hall",1.11,1.25,2.5,-Math.PI/2),this.ceilingLight("hall",0,-1,{intensity:3.6,on:!0,dist:9}),this.ceilingLight("hall2",0,-6,{intensity:2,on:!0,dist:6}),this.box(.9,.42,2.3,4865871,-3.2,0,1.6,{solid:!0}),this.box(.25,.5,2.3,4274250,-2.85,.42,1.6,{solid:!0});for(let v of[-1.1,1.1])this.box(.9,.25,.18,4274250,-3.2,.42,1.6+v);this.box(.6,.35,1.1,4863526,-4.5,0,1.6,{solid:!0}),this.box(.5,.5,1.5,3154970,-6.65,0,1.6,{solid:!0}),this.box(.12,.75,1.25,921102,-6.7,.55,1.6),this.props.tv=this.plane(1.14,.65,new Ei({color:328965}),-6.63,.925,1.6,Math.PI/2),this.simple("tv",this.props.tv,"Television"),this.box(.35,.8,.9,4008991,-6.7,0,-1.6,{solid:!0});let d=this.box(.22,.24,.42,8018486,-6.68,.8,-1.8);this.simple("radio",d,"Radio");let u=this.box(.24,.1,.32,3355448,-6.68,.8,-1.3);this.box(.02,.02,.08,11149858,-6.6,.9,-1.3),this.simple("recorder",u,"Cassette recorder"),this.box(1.6,1.9,.35,3088920,-4.4,0,-2.74,{solid:!0});for(let v=0;v<4;v++)for(let E=0;E<11;E++)this.box(.09,.3+(E*7+v)%3*.03,.2,[7024426,3099226,8022586,4151871][(E+v)%4],-5.05+E*.125,.12+v*.45,-2.52);this.simple("books",this.box(1.5,.4,.04,new Ei({transparent:!0,opacity:0,depthWrite:!1}),-4.4,1,-2.4,{shadow:!1}),"Browse the books"),this.clock("livclock",-2.2,1.9,-2.9,0,"Look at the clock"),this.frame("frame_living",-6.9,1.8,1.6,Math.PI/2,"alone","Look at the photograph",.7),this.windowPane("win_liv",-4,1.5,5.9,Math.PI,1.6,1.1),this.lamp("livlamp",-2.3,1,3.6,{intensity:4.2,on:!1,color:16759664}),this.box(.5,.67,.5,4008991,-2.3,0,3.6,{solid:!0}),this.switchPlate("living",-1.29,1.25,1.75,-Math.PI/2),this.ceilingLight("living",-4.2,1.2,{intensity:4.5,on:!0}),this.box(3.2,.86,.62,7037523,3.4,0,5.6,{solid:!0}),this.box(3.3,.05,.68,2894376,3.4,.86,5.58),this.box(.55,.02,.4,10133664,3,.912,5.55);let f=this.box(.05,.25,.05,11579568,3,.91,5.82);this.simple("ktap",f,"Kitchen tap"),this.simple("glass",this.cyl(.045,.13,new ae({color:12575982,transparent:!0,opacity:.55,roughness:.1}),2.45,.91,5.5),()=>this.game.story.flags.glass?"The glass":"Fill a glass of water"),this.windowPane("win_kit",3.2,1.6,5.9,Math.PI),this.cabinet("cupboard",4.55,.08,5.27,.75,.72,Math.PI,8024158,"cupboard");let x=this.mat(14211280,.35);this.box(.75,1.85,.06,x,5.95,0,5.87);for(let v of[-.355,.355])this.box(.04,1.85,.68,x,5.95+v,0,5.55);for(let v of[0,1.22,1.81])this.box(.75,.04,.68,x,5.95,v,5.55);this.colliders.push({x0:5.55,x1:6.35,z0:5.15,z1:5.9,y0:0,y1:1.85}),this.cabinet("fridge",5.95,.03,5.17,.75,1.18,Math.PI,13948108,"refrigerator"),this.cabinet("freezer",5.95,1.25,5.17,.75,.57,Math.PI,13948108,"freezer"),this.pickup("basementkey",new Bt(new ee(.14,.09,.14),new ae({color:12574954,transparent:!0,opacity:.75,roughness:.1})),5.95,1.31,5.4,"Take the block of ice"),this.note("fridgenote",5.57,1.42,5.3,"Read the list",{}).rotation.z=Math.PI/2,this.box(1.1,.05,1.5,5914410,3.6,.72,2,{solid:!0});for(let[v,E]of[[-.48,-.68],[.48,-.68],[-.48,.68],[.48,.68]])this.box(.06,.72,.06,4008991,3.6+v,0,2+E);for(let[v,E]of[[2.75,2],[4.45,1.7]])this.box(.42,.05,.42,4863526,v,.45,E),this.box(.05,.5,.42,4863526,v+(v<3.6?-.2:.2),.45,E),this.box(.36,.45,.36,3088920,v,0,E,{solid:!0});this.simple("plates",this.cyl(.14,.02,14999764,3.3,.77,2.3),"The second plate"),this.cyl(.14,.02,14999764,3.9,.77,1.7),this.note("phonebill",3.7,.775,2.35,"Read the phone bill",{});let M=this.box(.14,.28,.08,9054754,2.2,1.25,-1.37);this.simple("wallphone",M,"Wall telephone"),this.note("calendar",6.4,1.6,4,"Read the calendar").rotation.z=Math.PI/2,this.switchPlate("kitchen",1.29,1.25,2.35,Math.PI/2),this.ceilingLight("kitchen",3.8,2.4,{intensity:5,color:16773328,on:!0}),this.box(2,.55,3.6,2569021,9.4,.28,2.3,{solid:!0}),this.box(1.8,.55,1.8,1844782,9.4,.83,2.5);for(let[v,E]of[[-1,-1.3],[1,-1.3],[-1,1.3],[1,1.3]]){let S=this.cyl(.3,.22,789516,9.4+v,0,2.3+E);S.rotation.z=Math.PI/2,S.position.y=.3}this.cabinet("glovebox",8.2,.62,1.2,.45,.2,-Math.PI/2,3490639,"glovebox"),this.note("halfphoto",8.3,.66,1.2,"Take torn photograph").scale.set(.7,1,.5),this.box(.5,.04,1.8,5917236,11.1,1,-.4),this.box(.5,.04,1.8,5917236,11.1,1.6,-.4),this.pickup("detector",new Bt(new Xe(.11,.11,.05,18),this.mat(15262936,.5)),11.05,1.07,-.2,"Take CO detector");for(let v=0;v<3;v++)this.box(.35,.3,.4,9072458,11.05,1.64,-1+v*.55);this.simple("tools",this.box(1.6,.9,.5,5522222,7.7,0,5.6,{solid:!0}),"Workbench"),this.ceilingLight("garage",8.2,2.2,{intensity:5,color:13623528,on:!1}),this.switchPlate("garage",6.59,1.25,2.85,Math.PI/2),this.cabinet("stocab",3.9,.02,-4.02,.7,1.5,0,5919560,"metal cabinet");for(let v of[-.37,.37])this.box(.04,1.55,.36,4867130,3.9+v,0,-4.22,{solid:!0});this.box(.78,.04,.36,4867130,3.9,1.55,-4.22),this.box(.74,.03,.34,4867130,3.9,.7,-4.22),this.note("tape2",3.9,.75,-4.2,"Pick up cassette",{color:2500140}),this.box(.6,.55,.6,9072458,2,0,-4.05,{solid:!0}),this.box(.55,.45,.55,8020032,2,.56,-4.05),this.note("drawing",2,1.02,-4.05,"Take the child's drawing"),this.box(.7,.6,.6,9072458,2.1,0,-1.95,{solid:!0}),this.simple("boxes",this.box(.65,.5,.55,10124370,2.1,.61,-1.95),"Box marked KEEP");let m=new re;m.position.set(4.3,0,-3),this.scene.add(m);for(let v of[.05,.7,1.35,2])this.box(.22,.05,1.25,4863526,0,v,0,{parent:m});for(let v of[-.6,.6])this.box(.22,2.1,.05,4863526,0,0,v,{parent:m});this.box(.04,2.1,1.25,3088920,.09,0,0,{parent:m});for(let v=0;v<5;v++)this.box(.18,.2+v%3*.08,.16,[9072458,5595242,7031354][v%3],-.02,v<3?.75:1.4,-.4+v%3*.35+(v>2?.2:0),{parent:m});let g={x0:4.18,x1:4.52,z0:-3.65,z1:-2.35,y0:0,y1:2.15};this.colliders.push(g),this.props.shelf={group:m,col:g,open:!1},this.interact("shelf",m,"Heavy shelving unit"),this.ceilingLight("storage",2.8,-3,{intensity:3.2,on:!1,dist:5}),this.switchPlate("storage",1.29,1.25,-2.25,Math.PI/2);for(let[v,E,S,p]of[[-7,10,.1,8],[11.5,10,.1,8],[2.25,14,18.5,.1]])this.box(S,1.9,p,this.texMat(Ze.wood("#3a3128"),5,1),v,0,E,{solid:!0,sight:!0});this.cyl(.22,2.6,2891800,-4.5,0,11),this.colliders.push({x0:-4.75,x1:-4.25,z0:10.75,z1:11.25,y0:0,y1:2.6});for(let v=0;v<7;v++)this.cyl(.04,1.4,2891800,-4.5+Math.sin(v*2.4)*.45,2.1+v%3*.3,11+Math.cos(v*2.4)*.45).rotation.set(Math.cos(v*2.4)*.9,0,-Math.sin(v*2.4)*.9);this.box(.02,1.3,.02,7827552,-3.9,1.3,11.2);let w=this.box(.45,.06,.2,5914410,-3.9,1.25,11.2);this.props.swing=w,this.simple("swing",w,"The swing"),this.box(.5,.06,.35,7039588,4,0,11.5),this.simple("stone",this.box(.42,.5,.12,7828846,4,.06,11.65,{solid:!0}),"Small flat stone");let C=new bn(6979760,0);this.scene.add(C),this.game.lighting.add("porch",{x:.9,y:2.3,z:6.6,color:10138856,intensity:7,on:!0,dist:14}),this.game.lighting.add("moon",{x:-2,y:3.6,z:10.8,color:8558800,intensity:9,on:!0,dist:16}),this.buildHidden(),this.buildOther(t),this.buildFragments()}buildHidden(){this.box(.8,.05,1.4,4008991,7.45,.7,-3.4,{solid:!0}),this.note("herletter",7.3,.755,-3,"Read the letter"),this.frame("frame_hidden",7.89,1.5,-3.4,-Math.PI/2,"empty","The empty frame",.6),this.lamp("hidlamp",7.55,1.08,-3.95,{intensity:3.6,color:13208218,on:!0,dist:6}),this.box(.5,.45,.5,3088920,6.6,0,-3.3);let t=new Bt(new ee(1,2.12,.07),this.texMat(Ze.wood("#2a1a14"),.6,1.4));t.position.set(6.2,1.06,-5.9),t.castShadow=!0,this.scene.add(t),this.box(.07,.07,.06,11901528,6.55,1,-5.84),this.simple("farDoor",t,"A door that cannot fit here")}buildOther(t){let e="#8a8474",i="#566a70";this.floor(38.8,41.2,-16,14,this.texMat(Ze.wood("#47301f"),2,14)),this.wall("z",38.8,-16,14,e,e),this.wall("z",41.2,-16,14,e,e),this.wall("x",14,38.8,41.2,e,e);let n=this.texMat(Ze.wood("#5a3d28"),.6,1.4);for(let r=11;r>-15;r-=4)for(let[a,o]of[[38.9,1],[41.1,-1]])this.box(.05,2.1,.95,n,a,0,r),this.box(.05,.05,.05,11901528,a+o*.04,1.02,r+.3),this.frame(`cf${r}${o}`,a+o*.02,1.55,r-2,o*Math.PI/2,"hers",null,.4);for(let r=12,a=0;r>-16;r-=4,a++)this.ceilingLight("corr"+a,40,r,{intensity:2.6,color:12574936,on:!0,dist:6});this.simple("corridorExit",this.box(1,2.1,.08,n,40,0,13.88),"Go back"),this.floor(37,43,-22,-16,t.oak),this.wall("x",-16,37,43,e,i,[{c:40,w:2.4,hi:2.4}]),this.wall("x",-22,37,43,i,e),this.wall("z",37,-22,-16,i,e),this.wall("z",43,-22,-16,e,i),this.box(1.6,.55,2.1,7221034,41.9,0,-20.8,{solid:!0}),this.box(1.2,.05,.6,5192232,37.8,.72,-20.5,{solid:!0}),this.note("herjournal",37.8,.775,-20.35,"Read her journal"),this.note("herhalf",41.6,.57,-20.2,"Take torn photograph").scale.set(.7,1,.5),this.mirror(40,1.3,-21.9,0,.9,1.7),this.lamp("herlamp",37.6,1.1,-20.85,{intensity:4,color:10475728,on:!0}),this.clock("herclock",37.1,1.8,-19,Math.PI/2,"Look at the clock"),this.setClock("herclock",2,47)}buildFragments(){this.fragmentSpots=[[[-5.6,.03,-5.25],[-3,.03,-3.6]],[[1.55,.03,-6.9],[4.3,.03,-6.6]],[[-2.45,.45,2.4],[-6.3,.03,4.8]],[[6.3,.03,-1.3],[1.6,.03,-1.1]],[[11,.03,5.6],[7.1,.93,5.6]],[[-3.6,-2.97,-18.6],[3.7,-2.97,-15.2]],[[-4,.03,11],[4,.58,11.6]]],this.fragments=this.fragmentSpots.map((t,e)=>{let i=new Bt(new ee(.09,.006,.06),this.mat(14867659,.6));return this.pickup("frag"+e,i,...t[0],"Pick up a paper scrap")})}placeFragments(t){t.forEach((e,i)=>this.fragments[i].position.set(...this.fragmentSpots[i][e]))}setShelf(t){this.props.shelf.open=t,this.props.shelf.col.off=t}update(t){for(let n of this.doors.values()){let r=n.open?1:0;n.angle!==r&&(n.angle+=Math.sign(r-n.angle)*Math.min(Math.abs(r-n.angle),t*(n.slow?.12:2.2)),n.pivot.rotation.y=n.angle*1.7*n.swing)}for(let n of Object.values(this.props))n.target!==void 0&&(n.open+=(n.target-n.open)*Math.min(1,t*7),n.slide&&(n.slide.position.z=n.open*n.depth*.8),n.pivot&&(n.pivot.rotation.y=-n.open*1.8));let e=this.props.shelf,i=e.open?-1.75:-3;e.group.position.z+=(i-e.group.position.z)*Math.min(1,t*1.2),this.props.flame.visible=!this.game.story.flags.valveOff&&Math.random()>.05;for(let n of["hallclock","livclock"]){let r=this.props[n];r.running&&(r.acc+=t,r.acc>8&&(r.acc=0,this.setClock(n,r.m===59?r.h+1:r.h,(r.m+1)%60)))}}};var qi=Li.player,$a=class{constructor(t,e){this.game=t,this.camera=e,this.pos=new N(-4,0,-5.6),this.yaw=-Math.PI/2,this.pitch=0,this.smoothYaw=this.yaw,this.smoothPitch=0,this.vy=0,this.air=0,this.eye=qi.eye,this.bob=0,this.keys=new Set,this.moved=0,this.stillFor=0}look(t,e){let i=.0022*this.game.settings.sensitivity;this.yaw-=t*i,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch-e*i))}teleport(t,e,i){this.pos.set(t,ls(t,e),e),this.vy=0,this.air=0,i!==void 0&&(this.yaw=this.smoothYaw=i)}forward(){return new N(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}blocked(t,e){let i=qi.radius,n=this.pos.y+this.air+.3,r=this.pos.y+this.air+(this.crouching?1.1:1.75);for(let a of this.game.env.colliders){if(a.off||a.y1<n||a.y0>r)continue;let o=Math.max(a.x0,Math.min(t,a.x1)),l=Math.max(a.z0,Math.min(e,a.z1));if((t-o)**2+(e-l)**2<i*i)return a}return null}update(t){let e=this.keys,i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),n=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0);this.crouching=e.has("ControlLeft")||e.has("ControlRight")||e.has("KeyC");let r=(e.has("ShiftLeft")||e.has("ShiftRight"))&&!this.crouching,a=this.crouching?qi.crouch:r?qi.sprint:qi.walk,o=0;if(i||n){let u=Math.hypot(i,n);i/=u,n/=u;let f=Math.sin(this.yaw),x=Math.cos(this.yaw),M=(-f*i+x*n)*a*t,m=(-x*i-f*n)*a*t,g=this.blocked(this.pos.x,this.pos.z);for(let[w,C]of[[M,0],[0,m]]){let v=this.blocked(this.pos.x+w,this.pos.z+C);(!v||v===g)&&(this.pos.x+=w,this.pos.z+=C,o+=Math.hypot(w,C))}}let l=ls(this.pos.x,this.pos.z);e.has("Space")&&this.air<=.001&&!this.crouching&&(this.vy=qi.jump),this.vy-=qi.gravity*t,this.air+=this.vy*t,this.air<=0&&(this.vy<-3&&this.game.audio.step(this.pos,!1,1.6),this.air=0,this.vy=0),this.pos.y+=(l-this.pos.y)*Math.min(1,t*14),this.moved=o,this.stillFor=o>.001?0:this.stillFor+t;let c=Math.floor(this.bob/Math.PI);if(o>.001&&this.air===0&&(this.bob+=o*4.3,Math.floor(this.bob/Math.PI)!==c)){let u=this.pos.x>1.2&&this.pos.z>-1.5;this.game.audio.step({x:this.pos.x,y:this.pos.y,z:this.pos.z},u,this.crouching?.25:r?1.3:.7),this.game.story.onFootstep()}this.eye+=((this.crouching?qi.crouchEye:qi.eye)-this.eye)*Math.min(1,t*10);let h=this.game.settings.motion?Math.min(1,t*22):1;this.smoothYaw+=(this.yaw-this.smoothYaw)*h,this.smoothPitch+=(this.pitch-this.smoothPitch)*h;let d=this.game.settings.motion?Math.sin(this.bob)*.028:0;this.camera.position.set(this.pos.x,this.pos.y+this.eye+this.air+d,this.pos.z),this.camera.rotation.set(this.smoothPitch,this.smoothYaw,0,"YXZ")}};var Ka=class{constructor(t){this.game=t,this.ray=new Sn,this.current=null}targets(){let t=this.game.env,e=[...t.solids];for(let i of t.interactables.values())i.enabled&&e.push(i.mesh);return e}find(t){this.ray.setFromCamera({x:0,y:0},t),this.ray.far=Li.reach;for(let e of this.ray.intersectObjects(this.targets(),!0)){let i=e.object,n=!0,r=null;for(let a=i;a;a=a.parent)a.visible||(n=!1),!r&&a.userData.interact&&(r=a.userData.interact);if(n)return r&&r.enabled?r:null}return null}update(t){this.current=this.find(t);let e=this.current?typeof this.current.label=="function"?this.current.label():this.current.label:"";this.game.ui.prompt(e)}use(){this.current&&(this.game.director.noteUse(this.current.id),this.current.onUse())}},ja=class{constructor(t){this.renderer=t,this.scene=new vn,this.camera=new pe(40,1,.01,10),this.camera.position.z=1.15,this.scene.add(new Ns(16777215,1.3));let e=new bn(16772829,1.6);e.position.set(1,1,2),this.scene.add(e),this.obj=null}open(t,e){this.close(),this.obj=t,t.position.y=.08,this.scene.add(t),this.onBack=e,this.zoom=1.15}close(){this.obj&&(this.scene.remove(this.obj),this.obj.traverse(t=>{t.geometry?.dispose(),[].concat(t.material||[]).forEach(e=>{e.map?.dispose(),e.dispose()})}),this.obj=null,this.onBack=null)}rotate(t,e){this.obj&&(this.obj.rotateOnWorldAxis(new N(0,1,0),t*.012),this.obj.rotateOnWorldAxis(new N(1,0,0),e*.012))}wheel(t){this.zoom=Math.max(.6,Math.min(1.8,this.zoom+t*.001))}get showingBack(){return this.obj?new N(0,0,1).applyQuaternion(this.obj.quaternion).z<-.55:!1}render(t){if(!this.obj)return;if(this.camera.aspect=t,this.camera.position.z=this.zoom/Math.min(1,t),this.camera.updateProjectionMatrix(),this.onBack&&this.showingBack){let n=this.onBack;this.onBack=null,n()}let e=this.renderer,i=e.autoClear;e.autoClear=!1,e.setRenderTarget(null),e.clearDepth(),e.render(this.scene,this.camera),e.autoClear=i}};var Ni={bednote:{title:"Note on the nightstand",cat:"messages",text:`Sam \u2014

Take the pill. Check your mail.
Drink a glass of water before you decide anything.

The furnace man can wait until next week.

(This is your handwriting.)`,again:`

Under the last line, pressed so hard the paper tore:
YOU HAVE READ THIS BEFORE.`},fridgenote:{title:"Grocery list",cat:"messages",text:`eggs
coffee
bread
oat milk
batteries (9V)

At the bottom, in a second hand, rounder than yours:
"the cherry yogurt!! not the other one"

You don't eat yogurt.`},calendar:{title:"Kitchen calendar",cat:"discoveries",text:`FEBRUARY

6th \u2014 N. arrives (crossed out)
7th \u2014 N. arrives
9th \u2014 dinner. DON'T start anything.
10th \u2014 furnace service (crossed out, "reschedule")

Every day after the 9th has been circled once, then left empty.`},phonebill:{title:"Telephone statement",cat:"discoveries",text:`ELLIS, S. \u2014 itemised calls

Feb 9   18:12   outgoing   2 min
Feb 10  02:47   INCOMING from: HOUSE EXTENSION (BASEMENT)   not answered   rang 52 seconds
Feb 10  07:31   outgoing   911

Someone has underlined 52 seconds three times.`},servicenotice:{title:"Envelope from Hearthside Heating",cat:"discoveries",text:`UNOPENED UNTIL NOW. Postmarked January 22.

URGENT: At your last inspection we found a cracked flue on the furnace. It can release carbon monoxide, which has no smell. Symptoms include headache, confusion, hearing voices and seeing people who are not there.

Do not use the furnace. Fit a working CO detector. Call us.`},drawing:{title:"Child's drawing",cat:"memories",text:`Crayon. A house with a red roof. Two children holding hands, labelled SAM and NORA.

In every upstairs window there is a third figure, very tall, with a white square where its face should be.

In a grown-up's writing: "Sam, age 8. Says the tall one 'lives in the remembering.'"

Sam's age. Not Nora's. You drew this.`},herletter:{title:"Letter, never sent",cat:"messages",text:`Sam,

You're asleep upstairs. I can hear the radiator tick. I'm sorry about dinner. I didn't mean that you only remember things the way that suits you.

I have a headache and I keep thinking somebody is standing on the stairs.

If I call you, please pick up.

\u2014 N.`},herjournal:{title:"Nora's journal",cat:"messages",text:`March 2
They say I found Sam at 7:31. I was on the cot. I woke up and Sam didn't.

March 9
Sam called me at 2:47 from the basement. I saw it was Sam and I turned the phone over.

April 1
The house keeps putting out two plates. I let it.

April 30
If I remember Sam hard enough, someone walks around downstairs. I don't think it's Sam. I think it's learning.`},medrecord:{title:"Scan: discharge summary",cat:"discoveries",text:`ST. BRIGID'S \u2014 patient: ELLIS, SAMUEL/SAMANTHA 'SAM'
Admitted Feb 10. Carbon monoxide poisoning, severe.
Patient reports a sister. Next of kin form lists NO SIBLINGS.
Note: confabulation is common. Do not argue with the patient. Do not agree.`}},Hl=`ELLIS, S. \u2014 'For sleep. One at night.'
The fill date is February 11.
The bottle holds sixty tablets. You count sixty.`,Zh=`N. & me, the lake.
Spare key is where we keep cold things.
\u2014 she says I always forget`,Jh=[["Hearthside Heating","Your appointment","Hi Sam, no problem, we've moved your furnace visit to next week as requested. Please do read the letter we posted. It is important."],["Mum","Are you sleeping?","Love, you sounded foggy on the phone. You asked me twice how your sister was. Sweetheart, we should talk about that. Call me."],["(you)","READ WHEN YOU FORGET","The password is her name."]],$h={"family_record.txt":`Ellis household, born to M. and D. Ellis:

1. Sam

(one child)`,"family_record (2).txt":`Ellis household, born to M. and D. Ellis:

1. Sam
2. Nora

Nora, deceased February 10.`,"family_record (3).txt":`Ellis household, born to M. and D. Ellis:

1. Nora

Sam, deceased February 10.`,"discharge_summary.pdf":Ni.medrecord.text},Qa={tape1:{title:'Cassette: "BASEMENT \u2014 FEB"',lines:[["[A click. A woman laughing, close to the microphone.]",0],["NORA: Testing. Sam gave me the dungeon. Sam turned the spare room into a box museum.",1],["SAM (far off): It is one week.",.7],["NORA: It hums down here. The furnace. Do you hear it humming?",1],["NORA: ...Sam? Are you on the stairs?",1],["SAM (far off): I'm in the kitchen.",.7],["NORA: Then who is on the stairs.",1]]},tape2:{title:`Cassette: "when you can't sleep"`,lines:[["NORA: When you can't sleep we count the lights, remember? Dark first. All four dark.",1],["NORA: Then yours, by the bed. So you know where you are.",1],["NORA: Then the kitchen. Then the bathroom. The big light in the living room last.",1],["NORA: And the door in the storage room opens, and we go to the room we made up.",1],["NORA: One thing. In the long hall, never walk facing where you're going. It only lets you arrive if you're looking back.",1],['[Silence. Then your own voice, very close: "I remember it differently."]',.3]]}},ze={hallphoto:{name:"Hallway photograph",cat:"Photographs",desc:"A framed photo from the lake. Drag to turn it over."},ice:{name:"Block of ice",cat:"Unusual objects",desc:"A key is frozen in the middle. Warm water would free it."},basementkey:{name:"Basement key",cat:"Keys",desc:"Still cold. It was frozen inside a block of ice."},storagekey:{name:"Storage room key",cat:"Keys",desc:"From inside the hallway clock. A paper tag says KEEP."},tape1:{name:"Cassette (basement)",cat:"Recordings",desc:"Play it on the recorder in the living room."},tape2:{name:"Cassette (sleep)",cat:"Recordings",desc:"Play it on the recorder in the living room."},phonebill:{name:"Telephone statement",cat:"Documents",desc:"",doc:"phonebill"},servicenotice:{name:"Heating company letter",cat:"Documents",desc:"",doc:"servicenotice"},drawing:{name:"Child's drawing",cat:"Documents",desc:"",doc:"drawing"},herletter:{name:"Unsent letter",cat:"Notes",desc:"",doc:"herletter"},battery:{name:"9V battery",cat:"Puzzle items",desc:"New. It was in your own drawer the whole time."},detector:{name:"CO detector (no battery)",cat:"Puzzle items",desc:"The battery bay is empty."},armed:{name:"CO detector (working)",cat:"Puzzle items",desc:"A green light. It belongs near the furnace."},halfphoto:{name:"Torn photograph (left)",cat:"Photographs",desc:"Half of a picture. A shoulder in a blue shirt."},herhalf:{name:"Torn photograph (right)",cat:"Photographs",desc:"Half of a picture. Long hair, a red coat."},whole:{name:"Whole photograph",cat:"Photographs",desc:"Two people. And between them, when you tilt it, a third."},fragments:{name:"Paper scraps",cat:"Unusual objects",desc:"Pieces of one torn page."}},Kh=[["battery","detector","armed"],["halfphoto","herhalf","whole"]],$s=['Scrap 1: "...the first time, you said she laughed."','Scrap 2: "...the second time, you said she cried."','Scrap 3: "...each time you tell it, I build it again."','Scrap 4: "...I did not take her. I did not take you."','Scrap 5: "...I am what is left holding the shape."','Scrap 6: "...someone rang. Someone did not answer. I no longer know which."','Scrap 7: "...sit where it happened. Put out the light. Be still. I will tell you what I have."'],to={call:{title:"THE CALL",text:`You pick up.

For fifty-two seconds there is breathing, and a furnace humming, and then her voice, thick and slow: 'Sam? I don't feel right.'

'I know,' you say. 'I'm coming down.'

You go down. The cot is empty. It was always going to be empty. But this time you went.

In the morning there is one plate on the table. You leave the chair pulled out.`},air:{title:"FRESH AIR",text:`The detector screams. You shut the valve, throw open the back door, and stand in the February air until your head clears.

No voices. No figure. A cracked flue explains all of it, the technician says, writing it down.

He asks, on his way out, whether your friend downstairs is all right.

'What friend?'

'Tall,' he says. 'Didn't say anything.'`},only:{title:"ONLY CHILD",text:`The photograph curls in the furnace. The blue shirt goes last.

Upstairs, one bed, one cup, one coat. Your mother says how well you sound. You have never had a sister. It is a relief to be so certain.

On the hall wall hangs a new photograph of you at the lake, smiling, with your arm around someone who has no face.`},other:{title:"THE OTHER VERSION",text:`You set the whole photograph in the empty frame and scratch out your own face until the paper gives.

Somewhere upstairs a woman wakes and says your name, then frowns, unsure who she means.

She will live here. She will put out two plates. You will walk the hall at night, very carefully, so as not to frighten her.

You are taller than you remember.`},stay:{title:"STAY",text:`You pull the blanket up. The radiator ticks. Someone sits down on the edge of the bed, and the mattress sinks.

'Again?' it asks, in your voice.

You nod.

Sam \u2014
Take the pill. Check your mail.
Drink a glass of water before you decide anything.`},rehearsal:{title:"WHAT IT REMEMBERED",text:`In the dark it kneels beside the cot and plays you everything it has.

You, telling the doctor she died. You, telling your mother she never existed. You, at eight, inventing a room. Her, at thirty, telling it the other way round.

It has no face because nobody ever gave it one that lasted.

'Which should I keep?'

For the first time, you say: 'I don't know.'

It waits with you until morning. The furnace is off. The phone does not ring. Neither of you needs it to.`}},jh=[null,"Read the note by the bed. The kitchen has the glass; the computer is on your desk.","The hallway photograph has something written behind it. Keep cold things in mind, then warm water.","Play the cassette. The telephone statement on the kitchen table gives a time. Set the hallway clock to it.","Play the cassette from the metal cabinet. All four lights off, then on in her order.","The hidden room. In the long hall, only arrive while looking behind you.","There is more than one way to end this. The basement, the garage, the yard, the hidden room, your bed."],Ks=[null,"FAMILIAR","SOMETHING IS WRONG","THE DISAGREEMENT","THE HOUSE REMEMBERS","THE OTHER VERSION","WHAT YOU REMEMBER"],Qh=`THE THINGS YOU REMEMBER

A psychological horror game.
Built with Three.js and the Web Audio API.
Every texture and sound is generated by the game itself.

Headphones recommended. Lights off.`;var eo=class{constructor(t){this.game=t,this.items=[]}has(t){return this.items.includes(t)}add(t,e){this.has(t)||(this.items.push(t),e||(this.game.ui.toast(`Taken: ${ze[t].name}`),this.game.audio.rustle()))}remove(t){this.items=this.items.filter(e=>e!==t)}combine(t,e){let i=Kh.find(([n,r])=>n===t&&r===e||n===e&&r===t);return i?(this.remove(t),this.remove(e),this.add(i[2]),this.game.story.onCombine(i[2]),i[2]):null}model(t){let e=o=>new ae(o),i=(o,l,c=.6,h=.6)=>{let d=e({color:13617332});return new Bt(new ee(c,h,.015),[d,d,d,d,e({map:o}),e({map:l})])},n=ze[t].doc;if(n)return i(Be(Ni[n].text,{size:19}),Be(n==="drawing"?"it counts too":"",{size:30}),.66,.66);if(t==="hallphoto")return i(Di(this.game.story.chapter>=4?"closer":"two"),Be(this.game.story.backText(),{size:34,w:512,h:384}),.68,.51);if(t==="whole")return i(Di("closer"),Be(`WHICH ONE OF YOU
IS TELLING IT?`,{size:40,w:512,h:384}),.68,.51);if(t==="halfphoto")return i(Di("alone"),Be("...she says I",{size:36}),.34,.5);if(t==="herhalf")return i(Di("hers"),Be("...always forget.",{size:36}),.34,.5);let r=new re,a=(o,l,c=0,h=0,d={})=>{let u=new Bt(o,e({color:l,roughness:.4,...d}));return u.position.set(c,h,0),r.add(u),u};if(t==="ice")a(new ee(.46,.34,.34),12574954,0,0,{transparent:!0,opacity:.45,roughness:.05,depthWrite:!1}),a(new Ai(.06,.018,8,16),11901528,-.08),a(new ee(.2,.03,.02),11901528,.07);else if(t==="basementkey"||t==="storagekey"){a(new Ai(.1,.028,10,24),11901528,-.18,0,{metalness:.7}),a(new ee(.36,.045,.03),11901528,.09,0,{metalness:.7}),a(new ee(.04,.09,.03),11901528,.22,-.06,{metalness:.7});let o=i(Be(t==="storagekey"?"KEEP":"DOWN",{size:120}),Be(t==="storagekey"?`clock time:
when it rang`:"don't",{size:70}),.18,.18);o.position.set(-.2,-.22,0),r.add(o)}else if(t==="tape1"||t==="tape2"){a(new ee(.56,.36,.06),2236968);let o=i(Be(t==="tape1"?`BASEMENT
FEB`:`when you
can't sleep`,{size:80}),Be(`side B:
erased`,{size:70}),.4,.15);o.position.set(0,.07,.03),r.add(o);for(let l of[-.12,.12])a(new Ai(.035,.012,8,16),14540253,l,-.08).position.z=.035}else if(t==="battery"){a(new ee(.22,.36,.13),12749602);for(let o of[-.05,.05])a(new Xe(.028,.028,.05,10),13421772,o,.2)}else if(t==="detector"||t==="armed"){a(new Xe(.28,.28,.1,32),15262936).rotation.x=Math.PI/2,a(new Vi(.025,10,8),t==="armed"?2293589:3355443,.14,.1,{emissive:t==="armed"?1148979:0}).position.z=.06;let o=i(Be(`CO ALARM
Do not remove
battery`,{size:56}),Be(t==="armed"?"OK":"EMPTY",{size:110}),.22,.22);o.rotation.y=Math.PI,o.position.z=-.06,r.add(o)}else for(let o=0;o<5;o++){let l=a(new ee(.2,.13,.008),14867659,o%3*.17-.17,o%2*.14-.07);l.rotation.z=o*.7}return r}},tu={memories:"Memories",events:"Events",photographs:"Photographs",messages:"Messages",unexplained:"Unexplained",discoveries:"Important discoveries"},io=class{constructor(t){this.game=t,this.entries=[]}has(t){return this.entries.some(e=>e.id===t)}add(t,e,i,n,r){return this.has(t)?!1:(this.entries.push({id:t,cat:e,title:i,text:n}),r||this.game.ui.toast("Journal updated"),!0)}};var Og=(s,t,e)=>new N(s,t,e),no=class{constructor(t){this.game=t,this.history=[],this.moved=[],this.registry=this.define()}count(t){return this.history.filter(e=>e.id===t).length}eligible(t,e){let i=this.game;return!(i.story.chapter<t.ch||this.count(t.id)>=(t.max??1)||this.history.slice(-5).some(r=>r.id===t.id)||t.near&&!t.near.includes(e)||t.away&&t.away.includes(e)||t.unseen&&i.entity.visibleToPlayer(Og(...t.unseen))||t.when&&!t.when())}run(t){this.history.push({id:t.id,chapter:this.game.story.chapter,room:In(this.game.player.pos.x,this.game.player.pos.z)}),t.run(t.variant?.()??0)}trigger(t){let e=this.registry.find(i=>i.id===t);return e&&this.run(e),!!e}persist(t){this.moved.push(t),this.apply(t)}apply(t){let e=this.game.env;t[0]==="photo"&&e.setPhoto(t[1],t[2]),t[0]==="clock"&&(e.setClock(t[1],t[2],t[3]),e.props[t[1]].running=!1),t[0]==="shift"&&e.props[t[1]].group.position.set(...t[2]),t[0]==="tilt"&&(e.props[t[1]].group.rotation.z=t[2]),t[0]==="chair"&&this.spawnChair(t[1],t[2]),t[0]==="handprint"&&e.props[t[1]].glass.material.emissive.setHex(3359322),t[0]==="writing"&&this.spawnWriting(...t.slice(1)),t[0]==="light"&&this.game.lighting.set(t[1],t[2])}restore(t,e){this.history=t||[],this.moved=[],(e||[]).forEach(i=>this.persist(i))}spawnChair(t,e){let i=this.game.env;i.box(.42,.05,.42,4863526,t,.45,e),i.box(.42,.55,.05,4863526,t,.45,e+.2);for(let n of[-.17,.17])for(let r of[-.17,.17])i.box(.04,.45,.04,4008991,t+n,0,e+r)}spawnWriting(t,e,i,n,r){let a=document.createElement("canvas");a.width=512,a.height=128;let o=a.getContext("2d");o.fillStyle="rgba(25,8,6,0.9)",o.font="italic 46px Georgia",o.textAlign="center",o.fillText(r,256,78);let l=new Mn(a);this.game.env.plane(1.5,.375,new ae({map:l,transparent:!0}),t,e,i,n)}sighting(t,e){let i=this.game.entity.spot(t,!1);i&&this.game.entity.appear(i,e)}define(){let t=this.game,e=()=>t.audio,i=()=>t.env,n=(l,c,h)=>t.journal.add("x_"+l,"unexplained",c,h),r=()=>t.player.pos,a=(l,c=1.3)=>{let h=t.player.forward();return{x:r().x-h.x*l,y:r().y+c,z:r().z-h.z*l}};return[{id:"steps_hall",cat:"C",ch:2,max:3,away:["hallway"],variant:(l=>()=>Math.floor(Math.random()*l))(2),run:l=>e().footsteps(l?{x:0,z:-7}:{x:0,z:5},l?{x:0,z:2}:{x:0,z:-4},8,.62,2.2)},{id:"door_far",cat:"C",ch:2,max:2,run:()=>e().slam(r().z<-1?{x:6.5,z:2}:{x:-1.2,z:-5.5})},{id:"pipes",cat:"C",ch:1,max:4,run:()=>e().pipes({x:2.5,y:.5,z:-7})},{id:"voices",cat:"C",ch:2,max:2,away:["kitchen"],run:()=>{e().murmur({x:3.6,y:1.2,z:2},16,190),e().murmur({x:3,y:1.2,z:1.4},7,120),t.ui.subtitle("[Two people talking quietly in the kitchen]")}},{id:"knock_below",cat:"C",ch:2,max:2,away:["basement"],run:()=>{e().knock({x:0,y:-1.5,z:-10},3,.7),t.ui.subtitle("[Three knocks, from under the floor]")}},{id:"knock_closet",cat:"C",ch:4,near:["bedroom"],unseen:[-5.3,1,-4.2],run:()=>{e().knock({x:-5.6,y:1.2,z:-4.2},2,.3),t.ui.subtitle("[Knocking. From inside the closet.]"),n("closet","The closet","Something knocked from the inside.")}},{id:"breath",cat:"C",ch:3,max:3,when:()=>t.player.stillFor>2.5,run:()=>{e().silence(6),e().breath(a(.55,1.75),1.6),t.ui.subtitle("[Breathing, just behind your ear]")}},{id:"whisper",cat:"C",ch:3,max:3,run:()=>{e().whisper(a(1.4,1.6),9),t.ui.subtitle('[A whisper: "...you left it ringing..."]')}},{id:"silence",cat:"C",ch:2,max:3,run:()=>e().silence(14)},{id:"follow_steps",cat:"C",ch:3,max:3,when:()=>t.player.stillFor<.3,run:()=>{t.story.echoArmed=!0}},{id:"lure_basement",cat:"C",ch:2,max:2,away:["basement"],when:()=>t.director.avoids("basement"),run:()=>{e().murmur({x:2,y:-2,z:-15},10,230),e().creak({x:0,y:-1,z:-10},2),t.ui.subtitle("[Downstairs, someone is humming]")}},{id:"hum_stops",cat:"C",ch:3,max:2,away:["bathroom"],run:()=>e().loop("humming",{x:3.8,y:1.2,z:-6},{kind:"static",gain:.07,stopNear:2.6,onStop:()=>e().creak({x:3.5,y:.6,z:-7.5})})},{id:"clock_wrong",cat:"A",ch:2,unseen:[-2.2,1.9,-2.9],run:()=>this.persist(["clock","livclock",2,47])},{id:"light_off",cat:"A",ch:2,max:3,away:["kitchen"],unseen:[3.8,2.4,2.4],when:()=>t.lighting.isOn("kitchen")&&!(t.story.flags.tape2&&!t.story.flags.shelf),run:()=>{t.lighting.set("kitchen",!1),e().click({x:1.3,y:1.2,z:2.3})}},{id:"frame_tilt",cat:"A",ch:2,unseen:[1.1,1.55,-.6],run:()=>this.persist(["tilt","frame_hall2",.13])},{id:"door_shift",cat:"A",ch:2,max:3,unseen:[-1.2,1.1,1],when:()=>!i().doors.get("door_living").open,run:()=>i().setDoor("door_living",!0)},{id:"door_slow",cat:"A",ch:3,max:2,near:["hallway"],when:()=>!i().doors.get("door_bathroom").open,run:()=>{let l=i().doors.get("door_bathroom");l.slow=!0,i().setDoor("door_bathroom",!0),e().creak(l.pos,6),t.after(9,()=>l.slow=!1)}},{id:"extra_chair",cat:"A",ch:3,away:["kitchen"],unseen:[3.6,.6,.9],run:()=>{this.persist(["chair",3.55,.95]),e().creak({x:3.6,y:.2,z:1},.5)}},{id:"aged",cat:"A",ch:4,away:["living"],unseen:[-6.9,1.8,1.6],run:()=>this.persist(["photo","frame_living","empty"])},{id:"peek_hall",cat:"B",ch:2,max:3,near:["hallway","living","kitchen","bedroom"],when:()=>t.director.sightingReady(),run:()=>this.sighting([[0,-7.5],[.6,5.3],[0,-10.5]],{hold:.45})},{id:"yard",cat:"B",ch:2,max:2,near:["kitchen","living"],when:()=>t.director.sightingReady(),run:()=>this.sighting([[3.2,7.6],[-4,7.8]],{hold:1.3,life:80,silent:!0})},{id:"mirror",cat:"B",ch:2,max:3,near:["bathroom","herroom"],run:()=>{t.entity.haunt(14),n("mirror","The mirror","In the mirror it stood behind me. The room behind me was empty.")}},{id:"cellar_figure",cat:"B",ch:3,max:2,near:["basement"],when:()=>t.director.sightingReady(),run:()=>this.sighting([[-3,-17.5],[3,-13],[-3.2,-12.8]],{hold:.7})},{id:"room_figure",cat:"B",ch:3,max:3,when:()=>t.director.sightingReady(),run:()=>this.sighting([[-5.2,-5.6],[-5.8,4.8],[5.2,0],[2.2,-7],[10,-.8],[0,4.8],[0,-6.5]],{hold:.6})},{id:"window_face",cat:"B",ch:4,near:["bedroom","living"],when:()=>t.director.sightingReady(),run:()=>{this.persist(["handprint",r().z<-3?"win_bed":"win_liv"]),e().knock(r().z<-3?{x:-6,z:-6.1}:{x:-4,z:6},1),n("window","The window","One knock on the glass. A pale smear where a hand would be.")}},{id:"flash_fault",cat:"B",ch:3,max:2,when:()=>t.lighting.flashOn,run:()=>{t.lighting.flashFault=1.6,e().silence(7),t.after(1.5,()=>{let l=t.player.forward(),c=t.entity.spot([[r().x+l.x*3.4,r().z+l.z*3.4]],!0);c&&!t.player.blocked(c.x,c.z)&&t.entity.appear(c,{hold:.35,life:2})})}},{id:"flicker",cat:"B",ch:2,max:5,run:()=>t.lighting.flicker(r().z<-3?"hall2":"hall",2.5)},{id:"tv_self",cat:"B",ch:3,max:2,near:["living"],run:()=>t.story.tvFeed(16)},{id:"tv_elsewhere",cat:"B",ch:2,away:["living","backyard"],run:()=>t.story.tvFeed(40,[-1,-1.2,-17])},{id:"swing",cat:"B",ch:3,max:2,run:()=>t.story.swingFor(30)},{id:"hall_photo2",cat:"D",ch:3,unseen:[1.1,1.55,-.6],run:()=>this.persist(["photo","frame_hall2","blank"])},{id:"bed_photo",cat:"D",ch:2,unseen:[-3.6,1.65,-3.1],run:()=>this.persist(["photo","frame_bed","two"])},{id:"bed_photo_b",cat:"D",ch:4,unseen:[-3.6,1.65,-3.1],run:()=>this.persist(["photo","frame_bed","wrong"])},{id:"writing",cat:"D",ch:4,unseen:[0,1.5,5.9],away:["hallway"],run:()=>{this.persist(["writing",-1.11,1.15,4.6,Math.PI/2,"you let it ring"]),e().rustle({x:-1,z:4.6})}},{id:"writing_bath",cat:"D",ch:5,unseen:[2.8,1.8,-7.9],run:()=>this.persist(["writing",2.8,1.6,-7.91,0,"that is not how it happened"])},{id:"contradict",cat:"D",ch:3,max:1,run:()=>t.journal.add("m_contra","memories","The lake (again)","I remember the lake. I was alone. I remember being glad to be alone.")},{id:"wallphone_ring",cat:"E",ch:3,max:2,away:["kitchen"],run:()=>t.story.ringWall()},{id:"radio_on",cat:"E",ch:3,max:2,away:["living"],run:()=>{t.story.setRadio(!0)}},{id:"drawer_open",cat:"E",ch:2,max:2,away:["bedroom"],run:()=>i().setOpen("nightdrawer",!0,!0)},{id:"cabinets",cat:"E",ch:4,max:2,near:["kitchen"],unseen:[4.55,.4,5.2],run:()=>{i().setOpen("cupboard",!0),i().setOpen("fridge",!0),i().setOpen("freezer",!0)}},{id:"under_bed",cat:"E",ch:5,near:["bedroom"],run:()=>{e().breath({x:-4.9,y:.15,z:-6.6},1.4),e().creak({x:-4.9,y:.3,z:-6.6},1.5),t.ui.subtitle("[Something shifts its weight under the bed]")}}]}};var so=Li.director,ro=class{constructor(t){this.game=t,this.reset()}reset(t){Object.assign(this,{time:0,next:25,visits:{},spent:{},uses:{},flashTime:0,room:"bedroom",alone:0,returned:null,beat:0},t||{})}serialize(){let{time:t,next:e,visits:i,spent:n,uses:r,flashTime:a,room:o,alone:l}=this;return{time:t,next:e,visits:i,spent:n,uses:r,flashTime:a,room:o,alone:l}}noteUse(t){this.uses[t]=(this.uses[t]||0)+1;let e=this.game;e.story.chapter>=2&&(t==="frame_hall2"&&this.uses[t]===3&&e.distortion.persist(["photo","frame_hall2","wrong"]),t==="frame_living"&&this.uses[t]===3&&e.distortion.persist(["photo","frame_living","blank"]),t==="door_bathroom"&&this.uses[t]===6&&(e.audio.knock({x:1.3,z:-6.2},1),e.ui.subtitle("[One knock, from the other side]")))}avoids(t){return this.game.story.chapter>=2&&(this.spent[t]||0)<12}sightingReady(){return this.game.entity.time-this.game.entity.lastSighting>so.sightingGap}onSighting(){let t=this.game.entity.sightings;this.next=Math.max(this.next,this.time+so.calmAfterMajor);let e=zl[this.room]?.name.toLowerCase()||"house";this.game.journal.add("sight"+Math.min(t,4),"unexplained",["A shape","Again","The same height","It knows the house"][Math.min(t,4)-1],[`Someone tall, seen from the ${e}. Gone when I looked properly.`,"No face. A white rectangle where the face goes.","It tilts its head the way I do when I am trying to remember.","It is not chasing me. It is waiting for me to get something right."][Math.min(t,4)-1])}weight(t,e){let i=1,n=this.game.distortion.count(t.id);i/=1+n*2;let r=this.game.distortion.history.at(-1);return(r&&this.game.distortion.registry.find(o=>o.id===r.id))?.cat===t.cat&&(i*=.25),t.ch===this.game.story.chapter&&(i*=2.2),t.near?.includes(e)&&(i*=2),e==="hallway"&&(this.visits.hallway||0)>6&&["peek_hall","frame_tilt","writing","door_slow"].includes(t.id)&&(i*=2.5),t.id==="lure_basement"&&(i*=3),t.cat==="B"&&this.sightingReady()&&(i*=1.6),t.id==="flash_fault"&&this.flashTime>this.time*.4&&(i*=3),this.alone>45&&t.cat==="C"&&(i*=1.8),i}choose(){let t=this.game,e=In(t.player.pos.x,t.player.pos.z),i=t.distortion.registry.filter(a=>t.distortion.eligible(a,e));if(!i.length)return null;let n=i.map(a=>this.weight(a,e)),r=Math.random()*n.reduce((a,o)=>a+o,0);return i.find((a,o)=>(r-=n[o])<=0)||i.at(-1)}update(t){let e=this.game,i=e.player.pos,n=In(i.x,i.z);this.time+=t,e.lighting.flashOn&&(this.flashTime+=t),this.spent[n]=(this.spent[n]||0)+t,n!==this.room?(this.alone=0,(this.visits[n]||0)>=2&&e.story.chapter>=2&&Math.random()<.3&&(this.next=Math.min(this.next,this.time+3)),this.visits[n]=(this.visits[n]||0)+1,this.room=n):this.alone+=t;let r=e.story.chapter;if(e.audio.setTension(Math.min(1,(r-1)/5+(e.entity.active?.5:0))),r>=4&&this.alone>20&&(this.beat-=t,this.beat<=0&&(this.beat=1.15,e.audio.heartbeat(.3))),this.time<this.next||e.entity.active||e.story.quiet())return;let a=this.choose(),o=so.interval[r];this.next=this.time+(a?o*(1+(Math.random()*2-1)*so.jitter):8),a&&e.distortion.run(a)}};function eu(){let s=new re,t=new ae({color:1512474,roughness:.85}),e=(a,o,l,c,h,d=0,u=0)=>{let f=new Bt(new Xe(a,o,l,8),t);return f.position.set(c,h,d),f.rotation.z=u,f.castShadow=!0,s.add(f),f};for(let a of[-1,1]){e(.05,.035,1.05,a*.09,.53),e(.035,.02,.8,a*.24,1.42,0,a*.07),e(.02,.012,.6,a*.28,.76);for(let o=-1;o<=1;o++)e(.007,.002,.22,a*.28+o*.02,.36,0,o*.12)}e(.17,.09,.82,0,1.45),e(.04,.05,.18,0,1.93);let i=new re;i.position.set(0,2.08,.01),i.rotation.z=.28,s.add(i);let n=new Bt(new Vi(.14,16,12),t);n.scale.set(.9,1.2,.9),i.add(n);let r=new Bt(new ei(.17,.23),new ae({map:Yh(),emissive:9078396,emissiveIntensity:.32}));return r.position.z=.135,i.add(r),s.userData.head=i,s}var ao=class{constructor(t){this.game=t,this.body=eu(),this.body.visible=!1,t.scene.add(this.body),this.ghost=eu(),this.ghost.visible=!1,t.scene.add(this.ghost),this.mirrorUntil=0,this.time=0,this.seenFor=0,this.active=null,this.sightings=0,this.lastSighting=-999}get state(){return["observation","observation","communication","interference","interference","imitation","confrontation"][this.game.story.chapter]}visibleToPlayer(t){let e=this.game.camera,i=t.clone().sub(e.position),n=i.length();return i.normalize(),i.dot(e.getWorldDirection(new N))<.62?!1:new Sn(e.position,i,0,n-.25).intersectObjects(this.game.env.solids,!1).length===0}spot(t,e=!1){let i=this.game.player.pos;return t.map(([n,r])=>new N(n,ls(n,r),r)).find(n=>Math.hypot(n.x-i.x,n.z-i.z)>2.2&&this.visibleToPlayer(n.clone().setY(n.y+1.5))===e)}appear(t,{hold:e=.55,life:i=45,onGone:n,stalk:r=!1,silent:a=!1}={}){this.body.position.copy(t),this.body.visible=!0,this.body.scale.setScalar(1),this.active={hold:e,life:i,onGone:n,stalk:r,silent:a},this.seenFor=0,this.lastSighting=this.time}vanish(){let t=this.active;this.body.visible=!1,this.active=null,t?.onGone?.()}haunt(t){let e=this.game.player,i=e.forward();this.ghost.position.set(e.pos.x-i.x*.85,e.pos.y,e.pos.z-i.z*.85),this.ghost.rotation.y=Math.atan2(i.x,i.z),this.mirrorUntil=this.time+t}mirrorPass(t){this.ghost.visible=t&&this.time<this.mirrorUntil}update(t){this.time+=t;let e=this.game.player.pos;this.ghost.userData.head.rotation.z=.28+Math.sin(this.time*.7)*.1;let i=this.active;if(!i)return;let n=this.body.position;this.body.rotation.y=Math.atan2(e.x-n.x,e.z-n.z),this.body.userData.head.rotation.z=.28+(Math.random()<.012?.9:0);let r=this.visibleToPlayer(n.clone().setY(n.y+1.6)),a=Math.hypot(e.x-n.x,e.z-n.z);if(i.life-=t,i.stalk){if(!r&&a>1.1){let o=Math.min(a-1.05,t*1.5);n.x+=(e.x-n.x)/a*o,n.z+=(e.z-n.z)/a*o,n.y=ls(n.x,n.z),this.stepAcc=(this.stepAcc||0)+o,this.stepAcc>.75&&(this.stepAcc=0,this.game.audio.step(n,!1,1.5))}this.body.scale.y=this.game.player.crouching?.72:1,r&&a<1.3&&(this.seenFor+=t,this.seenFor>1.4&&(this.game.story.confronted(),this.vanish()));return}r&&(this.seenFor===0&&(this.sightings++,i.silent||(this.game.audio.silence(5),this.game.audio.heartbeat()),this.game.director.onSighting()),this.seenFor+=t),(this.seenFor>i.hold||i.life<=0||a<2||this.seenFor>0&&!r&&this.seenFor>.12)&&this.vanish()}};var oo=class{constructor(){this.ctx=null,this.loops=new Map,this.ducked=0,this.listener={x:0,y:1.6,z:0}}start(t){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let i=this.ctx=new e;this.master=i.createGain(),this.master.connect(i.destination),this.sfx=i.createGain(),this.sfx.connect(this.master),this.music=i.createGain(),this.music.connect(this.master),this.amb=i.createGain(),this.amb.connect(this.sfx);let n=i.sampleRate*3;this.noiseBuf=i.createBuffer(1,n,i.sampleRate);let r=this.noiseBuf.getChannelData(0),a=0;this.brownBuf=i.createBuffer(1,n,i.sampleRate);let o=this.brownBuf.getChannelData(0);for(let l=0;l<n;l++)r[l]=Math.random()*2-1,a=(a+.02*r[l])/1.02,o[l]=a*3.5;this.apply(t),this.startBed()}apply(t){this.ctx&&(this.master.gain.value=t.master,this.sfx.gain.value=t.effects,this.music.gain.value=t.music)}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}panner(t){let e=this.ctx.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=1.4,e.rolloffFactor=1.1,this.place(e,t),e}place(t,e){t.positionX?(t.positionX.value=e.x,t.positionY.value=e.y??1.4,t.positionZ.value=e.z):t.setPosition(e.x,e.y??1.4,e.z)}update(t,e){if(!this.ctx)return;let i=this.ctx.listener,n=t.position,r=t.matrixWorld.elements;this.listener=n;let a=[-r[8],-r[9],-r[10]],o=[r[4],r[5],r[6]];i.positionX?(i.positionX.value=n.x,i.positionY.value=n.y,i.positionZ.value=n.z,i.forwardX.value=a[0],i.forwardY.value=a[1],i.forwardZ.value=a[2],i.upX.value=o[0],i.upY.value=o[1],i.upZ.value=o[2]):(i.setPosition(n.x,n.y,n.z),i.setOrientation(...a,...o)),this.ducked>0&&(this.ducked-=e,this.amb.gain.setTargetAtTime(this.ducked>0?1e-4:1,this.ctx.currentTime,.3));for(let[l,c]of this.loops)c.stopNear&&Math.hypot(c.pos.x-n.x,c.pos.z-n.z)<c.stopNear&&(this.stopLoop(l),c.onStop?.())}silence(t){this.ducked=t,this.ctx&&this.amb.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.15)}noise({pos:t,type:e="lowpass",freq:i=800,q:n=1,gain:r=.3,attack:a=.005,dur:o=.2,delay:l=0,brown:c=!1,out:h,sweep:d}){if(!this.ctx)return;let u=this.ctx,f=u.currentTime+l,x=u.createBufferSource();x.buffer=c?this.brownBuf:this.noiseBuf;let M=u.createBiquadFilter();M.type=e,M.frequency.setValueAtTime(i,f),M.Q.value=n,d&&M.frequency.exponentialRampToValueAtTime(d,f+o);let m=u.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(r,f+a),m.gain.exponentialRampToValueAtTime(1e-4,f+Math.max(o,a+.01)),x.connect(M).connect(m);let g=m;t&&(g=this.panner(t),m.connect(g)),g.connect(h||this.sfx),x.start(f,Math.random()*2),x.stop(f+o+.05)}tone({pos:t,type:e="sine",freq:i=440,to:n,gain:r=.2,attack:a=.01,dur:o=.3,delay:l=0,out:c}){if(!this.ctx)return;let h=this.ctx,d=h.currentTime+l,u=h.createOscillator();u.type=e,u.frequency.setValueAtTime(i,d),n&&u.frequency.exponentialRampToValueAtTime(n,d+o);let f=h.createGain();f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(r,d+a),f.gain.exponentialRampToValueAtTime(1e-4,d+Math.max(o,a+.01)),u.connect(f);let x=f;t&&(x=this.panner(t),f.connect(x)),x.connect(c||this.sfx),u.start(d),u.stop(d+o+.05)}step(t,e,i=1,n=0){this.noise({pos:t,freq:e?900:420,gain:.22*i,dur:.09,delay:n}),this.noise({pos:t,freq:140,gain:.35*i,dur:.12,delay:n,brown:!0})}footsteps(t,e,i=5,n=.55,r=1.4){for(let a=0;a<i;a++){let o=i>1?a/(i-1):0;this.step({x:t.x+(e.x-t.x)*o,y:t.y??.2,z:t.z+(e.z-t.z)*o},!1,r,a*n)}}creak(t,e=1.1){for(let i=0;i<9;i++)this.tone({pos:t,type:"sawtooth",freq:70+Math.random()*90,to:55,gain:.05,dur:.12,delay:i/9*e*(.7+Math.random()*.5)})}knock(t,e=3,i=.45){for(let n=0;n<e;n++)this.tone({pos:t,freq:130,to:60,gain:.7,dur:.16,delay:n*i}),this.noise({pos:t,freq:500,gain:.3,dur:.06,delay:n*i})}slam(t){this.noise({pos:t,freq:240,gain:.9,dur:.6,brown:!0}),this.tone({pos:t,freq:80,to:30,gain:.6,dur:.5})}click(t){this.noise({pos:t,type:"highpass",freq:2500,gain:.18,dur:.03})}rustle(t){this.noise({pos:t,type:"bandpass",freq:2600,q:.6,gain:.12,attack:.1,dur:.5})}pipes(t){for(let e=0;e<4;e++)this.tone({pos:t,type:"triangle",freq:190+Math.random()*30,to:150,gain:.3,dur:.25,delay:e*(.3+Math.random()*.4)})}breath(t,e=1){this.noise({pos:t,type:"bandpass",freq:500,q:1.4,gain:.2*e,attack:.7,dur:1.3}),this.noise({pos:t,type:"bandpass",freq:330,q:1.6,gain:.26*e,attack:.3,dur:1.6,delay:1.5})}whisper(t,e=7){let i=0;for(let n=0;n<e;n++){let r=.09+Math.random()*.18;this.noise({pos:t,type:"bandpass",freq:1500+Math.random()*2200,q:5,gain:.3,attack:r*.4,dur:r,delay:i}),i+=r+Math.random()*.09}}murmur(t,e=12,i=150){let n=0;for(let r=0;r<e;r++){let a=.1+Math.random()*.16,o=i*(.85+Math.random()*.35);this.tone({pos:t,type:"sawtooth",freq:o,to:o*.9,gain:.035,attack:.04,dur:a,delay:n}),this.noise({pos:t,type:"bandpass",freq:420+Math.random()*500,q:4,gain:.14,attack:.04,dur:a,delay:n}),n+=a*(r%5===4?2.4:1.05)}}ring(t,e=1){for(let i=0;i<e;i++)for(let n=0;n<16;n++){let r=i*2.6+n*.05;this.tone({pos:t,type:"square",freq:n%2?1180:1400,gain:.06,dur:.05,delay:r})}}beep(t,e=3){for(let i=0;i<e;i++)this.tone({pos:t,type:"square",freq:3100,gain:.14,dur:.22,delay:i*.38})}heartbeat(t=1){this.tone({freq:55,to:35,gain:.5*t,dur:.18}),this.tone({freq:48,to:32,gain:.35*t,dur:.2,delay:.26})}swell(){for(let t of[41,43.6,61.7])this.tone({type:"sawtooth",freq:t,gain:.09,attack:2.2,dur:4.5,out:this.music});this.noise({type:"bandpass",freq:200,sweep:3200,q:8,gain:.08,attack:2.4,dur:3,out:this.music})}loop(t,e,{kind:i="hum",gain:n=.1,stopNear:r=0,onStop:a,out:o}={}){if(!this.ctx||this.loops.has(t))return;let l=this.ctx,c=l.createGain(),h=[];if(c.gain.value=n,i==="hum")for(let[u,f]of[[60,1],[120,.5],[2400,.02]]){let x=l.createOscillator(),M=l.createGain();x.frequency.value=u,M.gain.value=f,x.connect(M).connect(c),h.push(x)}else{let u=l.createBufferSource();u.buffer=i==="rumble"?this.brownBuf:this.noiseBuf,u.loop=!0;let f=l.createBiquadFilter();if(f.type=i==="static"?"bandpass":"lowpass",f.frequency.value=i==="static"?2200:i==="wind"?380:160,f.Q.value=i==="wind"?3:.7,u.connect(f).connect(c),h.push(u),i==="wind"||i==="static"){let x=l.createOscillator(),M=l.createGain();x.frequency.value=i==="wind"?.11:1.7,M.gain.value=i==="wind"?180:900,x.connect(M).connect(f.frequency),h.push(x)}}let d=c;e&&(d=this.panner(e),c.connect(d)),d.connect(o||this.amb),h.forEach(u=>u.start()),this.loops.set(t,{nodes:h,g:c,pos:e,stopNear:r,onStop:a})}stopLoop(t){let e=this.loops.get(t);e&&(e.g.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.08),e.nodes.forEach(i=>i.stop(this.ctx.currentTime+.4)),this.loops.delete(t))}startBed(){this.loop("wind",{x:-7.5,y:2,z:8},{kind:"wind",gain:.35}),this.loop("fridge",{x:5.9,y:1,z:5.4},{kind:"hum",gain:.05}),this.loop("furnace",{x:-2.6,y:-2,z:-18},{kind:"rumble",gain:.5}),this.loop("lampbuzz",{x:0,y:2.6,z:-1},{kind:"hum",gain:.012})}setTension(t){if(this.ctx){if(!this.drone){let e=this.ctx,i=e.createGain();i.gain.value=0,i.connect(this.music);for(let n of[36.7,37.3,55.1]){let r=e.createOscillator();r.type="triangle",r.frequency.value=n,r.connect(i),r.start()}this.drone=i}this.drone.gain.setTargetAtTime(t*.09,this.ctx.currentTime,6)}}};var Bg=4,lo=class{constructor(t,e){this.scene=t,this.fixtures=new Map,this.hemi=new Cs(9082552,2760728,.44),t.add(this.hemi),this.pool=[];for(let i=0;i<Bg;i++){let n=new Ls(16777215,0,9,1.4);n.shadow.mapSize.set(512,512),n.shadow.bias=-.004,n.shadow.normalBias=.04,n.shadow.camera.near=.08,t.add(n),this.pool.push(n)}this.flash=new Ps(16773592,0,16,.46,.55,1.2),this.flash.shadow.mapSize.set(1024,1024),this.flash.shadow.bias=-8e-4,this.flash.shadow.camera.near=.15,this.flash.position.set(.18,-.16,.05),this.flash.target.position.set(0,-.05,-3),e.add(this.flash,this.flash.target),this.flashOn=!1,this.flashFault=0,this.time=0,this.mode="normal"}add(t,{x:e,y:i,z:n,color:r=16766880,intensity:a=5,on:o=!0,mesh:l=null,dist:c=9}){this.fixtures.set(t,{id:t,pos:new N(e,i,n),color:new Nt(r),base:a,on:o,mesh:l,dist:c,flicker:0,dead:!1})}set(t,e){let i=this.fixtures.get(t);i&&(i.on=e)}isOn(t){return!!this.fixtures.get(t)?.on}flicker(t,e){let i=this.fixtures.get(t);i&&(i.flicker=e)}setMode(t){this.mode=t;let e={normal:[9082552,2760728,.44],wrong:[6714252,1576202,.3],other:[5209990,1054746,.32]}[t];this.hemi.color.setHex(e[0]),this.hemi.groundColor.setHex(e[1]),this.hemi.intensity=e[2]}setShadows(t){this.pool.forEach((e,i)=>e.castShadow=t==="high"?!0:t==="medium"?i<2:!1),this.flash.castShadow=t!=="low"}update(t,e){this.time+=t;let i=[...this.fixtures.values()].filter(a=>Math.abs(a.pos.y-e.y)<4).map(a=>[a.pos.distanceToSquared(e)+(a.on?0:1e3),a]).sort((a,o)=>a[0]-o[0]);for(let a of this.fixtures.values()){let o=a.on&&!a.dead?1:0;a.flicker>0&&(a.flicker-=t,o&&Math.sin(this.time*47)+Math.sin(this.time*31)>.3&&(o=.08)),a.level=o,a.mesh&&(a.mesh.material.emissiveIntensity=o*.9)}this.pool.forEach((a,o)=>{let l=i[o]?.[1];if(!l){a.intensity=0;return}a.position.copy(l.pos),a.color.copy(l.color),a.distance=l.dist,this.mode==="other"&&a.color.lerp(new Nt(8374476),.6),a.intensity=l.base*l.level});let n={normal:.44,wrong:.3,other:.32}[this.mode];this.hemi.intensity=e.z>6.1&&e.x<20?n*3:n;let r=this.flashOn?17:0;this.flashFault>0&&(this.flashFault-=t,Math.sin(this.time*53)+Math.sin(this.time*17)>-.2&&(r=0)),this.flash.intensity=r}};var co=["bedlamp","kitchen","bathroom","living"];var ho=class{constructor(t){this.game=t,this.chapter=1,this.flags={},this.taken=[],this.lightSeq=[],this.objective="",this.timers={wall:0,wallLeft:0,bed:0,swing:0,tv:0,stalk:40},this.phoneRinging=!1}serialize(){return{chapter:this.chapter,flags:{...this.flags},taken:[...this.taken],objective:this.objective}}restore(t){this.chapter=t.chapter,this.flags={...t.flags},this.taken=[...t.taken],this.objective=t.objective}sync(){let{env:t,lighting:e,meta:i}=this.game;this.taken.forEach(n=>t.setEnabled(n,!1)),this.taken.includes("hallphoto")&&(t.props.frame_hall.group.visible=!1,t.setEnabled("frame_hall",!1));for(let n=0;n<7;n++)i.fragments.includes(n)&&t.setEnabled("frag"+n,!1);this.flags.shelf&&(t.setShelf(!0),t.props.shelf.group.position.z=-1.75),this.flags.mounted&&(t.props.detector.visible=!0),this.flags.framed&&t.setPhoto("frame_hidden","closer"),e.setMode(this.flags.other?"other":this.chapter>=4?"wrong":"normal"),this.chapter>=6&&!this.flags.answered&&(this.phoneRinging=!0),this.chapter>=3&&(t.props.hallclock.running=!1)}begin(){let t=this.game;this.setObjective("Read the note on the nightstand."),t.journal.add("e_wake","events","Woke up","My own bed. My own room. 11:12, and a headache.",!0),t.meta.plays>0&&(t.distortion.persist(["writing",-1.29,1.6,-6.9,-Math.PI/2,"welcome back"]),t.journal.add("e_again","unexplained","Again","I have not written anything in this journal yet. So why is there a crease where I always open it?",!0)),t.ui.chapterCard(1,Ks[1])}setObjective(t){this.objective=t,this.game.ui.objective(t)}setChapter(t){if(t<=this.chapter)return;let e=this.game;this.chapter=t,e.director.next=e.director.time+14,e.ui.chapterCard(t,Ks[t]),t===2&&(this.setObjective("The basement door is locked. Somewhere there is a key."),e.distortion.persist(["photo","frame_hall","two"]),e.journal.add("p_two","photographs","Hallway photograph","I could have sworn I was alone in that picture.",!0)),t===3&&(this.setObjective("Who is Nora? Find out when the telephone rang."),e.distortion.persist(["clock","hallclock",11,12]),e.journal.add("m_only","memories","About Nora","I do not have a sister. I am an only child. I am certain of this.",!0)),t===4&&(e.lighting.setMode("wrong"),this.setObjective("Something in the storage room was kept."),e.distortion.persist(["photo","frame_living","two"]),e.journal.add("m_sister","memories","About Nora (2)","My sister hated the radiator noise. She took three sugars. I have always known this.",!0)),t===5&&(this.setObjective("The second door in the hidden room should lead outside. It does not."),e.journal.add("m_which","memories","About February","I remember finding her. I remember being found.",!0)),t===6&&(e.lighting.setMode("wrong"),this.phoneRinging=!0,this.timers.bed=4,this.timers.stalk=50,this.setObjective("The telephone by the bed is ringing. Answer it \u2014 or decide what else you believe."),e.distortion.persist(["photo","frame_bed","blank"]),e.distortion.persist(["photo","frame_hall2","closer"]),e.distortion.persist(["chair",3.55,.95])),e.after(1,()=>e.save.autosave())}backText(){return this.chapter>=4?`you told me you were alone here

Spare key is where we keep cold things.`:Zh}quiet(){let t=this.game.player.pos;return this.chapter<2?this.game.director.time<20:t.x>20||!!this.flags.scripted}read(t,e=""){let i=Ni[t],n=this.game;n.journal.add("d_"+t,i.cat,i.title,i.text),n.ui.document(i.title,i.text+e),this.flags["read_"+t]=!0}take(t,e=t){this.taken.push(t),this.game.env.setEnabled(t,!1),this.game.inventory.add(e)}say(t){this.game.ui.subtitle(t)}toggleLight(t,e){let i=this.game,n=i.lighting,r=!n.isOn(t),a=co.every(l=>!n.isOn(l));if(n.set(t,r),i.audio.click(e),t==="basement"&&r&&this.chapter>=2&&!this.flags.bulb&&(this.flags.bulb=!0,i.after(7,()=>{n.set("basement",!1),i.audio.click({x:0,y:-.5,z:-15}),i.audio.silence(8),i.after(2.5,()=>i.audio.breath({x:3,y:-1.6,z:-17},2))})),!co.includes(t)||this.flags.shelf)return;r?a?this.lightSeq=[t]:this.lightSeq.push(t):this.lightSeq=[],this.lightSeq.every((l,c)=>l===co[c])?this.flags.tape2&&this.lightSeq.length===4&&this.openShelf():this.lightSeq=[]}openShelf(){let t=this.game;this.flags.shelf=!0,t.env.setShelf(!0),t.audio.silence(6),t.audio.creak({x:4.3,y:1,z:-3},4),this.say("[In the storage room, something heavy drags across the floor]"),this.setObjective("The shelf in the storage room has moved."),t.journal.add("e_shelf","events","The lights","I turned on four lights in her order. A shelf moved by itself.")}use(t){let e=this.game,i=e.env,n=e.inventory,r=e.audio,a=this.flags;if(t.startsWith("door_"))return this.useDoor(t);if(t.startsWith("frag"))return this.fragment(+t.slice(4));if(t.startsWith("mirror"))return this.chapter<2?this.say("Tired eyes. Your own."):(e.entity.haunt(9),r.silence(5),this.say(["Your reflection is a fraction late.","Look over its shoulder. Do not turn around yet.","It blinks while your eyes are open."][(a.looks=(a.looks||0)+1)%3]));if(["nightdrawer","closet","medcab","cupboard","fridge","freezer","stocab","glovebox"].includes(t)){i.setOpen(t,!i.props[t].target),t==="closet"&&i.props[t].target&&this.chapter>=4&&!a.closetSeen&&(a.closetSeen=!0,r.silence(5),r.breath({x:-5.7,y:1.6,z:-4.2},1.8),this.say("[Four coats. You own three. Something in the fourth exhales.]"));return}switch(t){case"bednote":{this.read("bednote",this.chapter>=3?Ni.bednote.again:e.meta.plays?`

Smaller, at the edge: "You tried this already."`:""),a.note=!0,this.chapter===1&&this.setObjective("Get a glass of water. Check your mail on the computer."),this.checkFirst();break}case"glass":a.glass?this.say(this.chapter>=3?"The glass is full again. It is warm.":"Cold water. You drink a little."):(a.glass=!0,r.noise({pos:{x:2.5,y:1,z:5.5},type:"bandpass",freq:1200,gain:.3,attack:.2,dur:1.4}),this.say("You fill the glass. There is already a lip print on the rim."),this.checkFirst());break;case"computer":e.ui.computer();break;case"ktap":n.has("ice")?(n.remove("ice"),n.add("basementkey"),r.noise({pos:{x:3,y:1,z:5.6},type:"highpass",freq:1500,gain:.2,attack:.3,dur:2.5}),this.say("Hot water. The ice gives up the key. Behind the running tap, someone says your name."),r.whisper({x:1.5,y:1.6,z:0},4),this.setObjective("Open the basement door at the end of the hall.")):(r.noise({pos:{x:3,y:1,z:5.6},type:"highpass",freq:1500,gain:.15,attack:.3,dur:1.5}),this.say("The water runs warm, then very cold."));break;case"basementkey":this.take("basementkey","ice"),this.setObjective("A key, frozen solid. Warm water.");break;case"battery":case"detector":case"halfphoto":case"herhalf":this.take(t),e.journal.add("i_"+t,t.includes("photo")||t==="herhalf"?"photographs":"discoveries",ze[t].name,ze[t].desc,!0),t==="herhalf"&&this.checkLeave();break;case"tape1":this.tape1();break;case"tape2":this.take("tape2");break;case"servicenotice":case"herletter":case"drawing":this.take(t),this.read(t),t==="herletter"&&this.setChapter(5);break;case"phonebill":this.take("phonebill"),this.read("phonebill");break;case"fridgenote":this.read("fridgenote");break;case"calendar":this.read("calendar");break;case"herjournal":this.read("herjournal"),this.checkLeave();break;case"frame_hall":if(this.chapter<2){this.say("You at the lake, alone. You remember that day.");break}this.taken.push("hallphoto"),i.props.frame_hall.group.visible=!1,i.setEnabled("frame_hall",!1),n.add("hallphoto"),e.ui.inspect("hallphoto");break;case"frame_hall2":case"frame_bed":case"frame_living":{let l=i.props[t].variant,c={alone:"You. Nobody else.",two:"You, and a woman in a red coat. Her hand is on your shoulder.",closer:"There are three of you now.",blank:"Her face has been scratched down to white paper.",wrong:"You are both smiling far too wide.",empty:"The lake, with nobody at all.",hers:"She stands beside someone with no face."}[l];e.journal.add(`p_${t}_${l}`,"photographs","A photograph",c,!0),e.ui.inspectPhoto(l,c);break}case"frame_hidden":if(a.framed){this.say("It fits perfectly.");break}this.chapter>=6&&n.has("whole")?e.ui.confirm("The empty frame","Put the whole photograph in the frame, and scratch out one of the faces \u2014 yours?",()=>{n.remove("whole"),a.framed=!0,i.setPhoto("frame_hidden","hers"),e.after(1.2,()=>e.ending("other"))}):this.say(n.has("whole")?"Not yet. You do not know what you are giving up.":"A frame cut for one whole photograph.");break;case"hallclock":this.useClock();break;case"livclock":this.say(i.props.livclock.running?"It keeps ordinary time.":"Stopped at 2:47."),i.props.livclock.running||e.journal.add("x_247","unexplained","2:47","The living room clock stopped at 2:47. I never touched it.");break;case"herclock":this.say("2:47. The second hand moves, but only backwards.");break;case"tv":this.timers.tv>0?(this.timers.tv=0,this.tvOff()):this.chapter<2?(r.click(),this.say("Static. No signal."),r.noise({pos:{x:-6.6,y:1,z:1.6},type:"highpass",freq:3e3,gain:.1,dur:1})):this.tvFeed(14,this.chapter<3?[-1,-1.2,-17]:void 0);break;case"radio":this.setRadio(!this.radio);break;case"recorder":this.recorder();break;case"phone":this.bedPhone();break;case"wallphone":this.wallPhone();break;case"sink":r.noise({pos:{x:4.2,y:1,z:-5.4},type:"highpass",freq:1400,gain:.14,attack:.2,dur:1.8}),this.say("You splash your face and look up."),this.chapter>=2&&e.after(.8,()=>e.entity.haunt(6));break;case"bathtub":r.pipes({x:4.3,y:.6,z:-7.5}),this.say(this.chapter>=4?"The water in the tub is exactly body temperature.":"The tub is full. You do not remember running it.");break;case"pills":e.journal.add("d_pills","discoveries","Sleeping pills",Hl),e.ui.document("Pill bottle",Hl);break;case"books":this.say(["A photo album with every page removed.",'"Raising an Only Child." The spine is unbroken.','"Sisters: A Memoir." Your underlinings.',"A bookmark: a ticket for two."][(a.book=(a.book||0)+1)%4]),r.rustle({x:-4.4,y:1,z:-2.6});break;case"keybowl":this.say(this.chapter>=3?"Two sets of house keys. One has a red tag.":"Your keys. No car key.");break;case"plates":this.say(this.chapter>=2?"The second plate is warm.":"You set two places. Habit?");break;case"tools":this.say("A half-finished flue patch: tape, a tin of sealant, never opened.");break;case"boxes":this.say(this.chapter>=4?"KEEP. Inside: a red coat, folded, still smelling of rain.":"KEEP, in marker. Taped shut.");break;case"swing":r.creak({x:-3.9,y:1.3,z:11.2},1.4),this.say("Wet rope. The seat is warm."),this.swingFor(8);break;case"stone":this.say(this.chapter>=3?"The stone has a name scratched on it. You keep reading it as your own.":"A flat stone, stood on end."),this.chapter>=3&&e.journal.add("d_stone","discoveries","The stone","A marker in the yard. The name changes with the angle of the light.");break;case"win_bed":case"win_liv":case"win_kit":this.window(t);break;case"bed":this.chapter>=6?e.ui.confirm("Your bed","Lie down and let it be an ordinary night again?",()=>e.ending("stay")):this.say("You are not tired enough. Or too tired.");break;case"cot":this.cot();break;case"furnace":this.furnace();break;case"valve":a.alarm?a.valveOff||(a.valveOff=!0,r.creak({x:-1.8,y:-1.8,z:-18.8},1.5),r.stopLoop("furnace"),r.silence(4),this.say("The flame dies. The humming stops. The whispering does not \u2014 not yet."),this.setObjective("Get out into the air. The back door.")):this.say(a.read_servicenotice?"Not until you are sure. A detector would tell you.":"A gas valve. No reason to touch it.");break;case"detector_mount":n.has("armed")?(n.remove("armed"),a.mounted=!0,i.props.detector.visible=!0,i.setEnabled("detector_mount",!0),e.after(3,()=>{a.alarm=!0,r.beep({x:-.9,y:-1.4,z:-18.8},8),this.say("[The alarm SCREAMS]"),e.journal.add("d_alarm","discoveries","The alarm","The detector went off within seconds. How long have I been breathing this?"),this.setObjective("Shut off the gas valve.")})):this.say(a.mounted?"The green light has turned red.":n.has("detector")?"The detector fits here, but it has no battery.":"A bracket for a detector. Nothing in it.");break;case"farDoor":this.enterOther();break;case"corridorExit":this.leaveOther();break;case"shelf":this.say(a.shelf?"Cold air from behind it.":a.tape2?'It will not shift. "Dark first. Then the lights."':"Too heavy. Something behind it is humming."),r.knock({x:4.5,y:1,z:-3},a.shelf?0:1);break}}useDoor(t){let e=this.game,i=e.env.doors.get(t);if(i.locked){let n={door_basement:"basementkey",door_storage:"storagekey"}[t];e.inventory.has(n)?(i.locked=!1,e.inventory.remove(n),e.audio.click(i.pos),this.say("Unlocked."),e.env.setDoor(t,!0),e.journal.add("e_"+t,"events","Unlocked",`Opened the ${i.label}.`,!0)):(e.audio.knock(i.pos,2,.12),this.say("Locked."),t==="door_basement"&&this.chapter>=2&&!this.flags.rattle&&(this.flags.rattle=!0,e.after(1.6,()=>{e.audio.knock({x:0,y:.6,z:-8.3},2,.12),this.say("[The handle moves. From the other side.]")})));return}e.env.setDoor(t,!i.open)}fragment(t){let e=this.game,i=e.meta;i.fragments.includes(t)||i.fragments.push(t),e.save.saveMeta(),e.env.setEnabled("frag"+t,!1),e.inventory.add("fragments",!0),e.audio.rustle(),e.journal.add("f"+t,"discoveries","Paper scrap",$s[t]),e.ui.document("Paper scrap",`${$s[t]}

(${i.fragments.length} of 7 found)`)}checkFirst(){let t=this.flags,e=this.game;this.chapter===1&&t.note&&t.glass&&t.mail&&e.after(2,()=>{e.audio.silence(7),e.audio.footsteps({x:0,z:-7.4},{x:0,z:-1},7,.75,2.4),this.say("[Footsteps in the hallway. You live alone.]"),e.after(5.5,()=>{e.audio.slam({x:0,y:1,z:-8}),this.setChapter(2)})})}tape1(){let t=this.game;this.take("tape1"),this.setObjective("Play the cassette on the recorder in the living room."),this.flags.scripted=!0,t.after(.8,()=>{t.lighting.set("basement",!1),t.audio.click(),t.audio.silence(10),t.entity.appear(new N(0,-1.5,-10),{hold:1.1,life:40,onGone:()=>{t.audio.footsteps({x:0,y:.2,z:-8},{x:0,z:3},8,.2,2.5),this.flags.scripted=!1}}),this.say("[The light dies. Something is on the stairs.]")}),t.after(45,()=>this.flags.scripted=!1)}recorder(){let t=this.game,e=t.inventory,i=this.flags;if(this.playingTape)return this.say("The tape is still turning.");let n=e.has("tape1")&&!i.tape1?"tape1":e.has("tape2")&&!i.tape2?"tape2":null,r=!n&&[i.tape2&&"tape2",i.tape1&&"tape1"].find(Boolean),a=n||r;if(!a)return this.say("No cassette.");this.playingTape=!0;let o={x:-6.6,y:1,z:-1.3};t.audio.click(o),t.audio.loop("hiss",o,{kind:"static",gain:.03});let l=.5;for(let[c,h]of Qa[a].lines){let d=2+c.length*.045;t.after(l,()=>{this.say(c),h&&t.audio.murmur(o,Math.min(20,c.length/4),c.startsWith("NORA")?215:135)}),l+=d}t.after(l,()=>{t.audio.stopLoop("hiss"),t.audio.click(o),this.playingTape=!1,i[a]=!0,t.journal.add("t_"+a,"messages",Qa[a].title,Qa[a].lines.map(c=>c[0]).join(`
`)),!r&&a==="tape1"&&(t.audio.silence(8),t.after(3,()=>{t.audio.whisper({x:0,y:1.6,z:3},3),this.say('[From the hallway, the same voice: "Sam?"]'),this.setChapter(3)})),!r&&a==="tape2"&&(this.setObjective("Dark first. Then her order: the lights. (It is in your journal.)"),co.every((c,h)=>this.lightSeq[h]===c)&&this.openShelf())})}useClock(){let t=this.game,e=t.env;if(this.chapter<3)return this.say("11:12. It has a small door in the back that will not open.");if(this.flags.clockSolved)return this.say("The compartment is empty.");t.ui.clockPuzzle(e.props.hallclock,(i,n)=>(e.setClock("hallclock",i,n),t.audio.click({x:-1.1,y:1.7,z:-2.1}),i%12!==2||n!==47?!1:(this.flags.clockSolved=!0,t.audio.ring({x:0,y:-1.5,z:-15},2),t.inventory.add("storagekey"),t.journal.add("e_clock","events","The clock","At 2:47 the back of the clock opened. Below me, a telephone rang twice."),this.say("A click. A key drops into your hand. Far below, a telephone rings."),this.setObjective("Open the storage room."),!0)))}bedPhone(){let t=this.game,e=this.flags;if(this.chapter>=6&&this.phoneRinging){this.phoneRinging=!1,e.answered=!0;let i={x:-3.5,y:.7,z:-7.7};t.audio.silence(12),t.audio.breath(i,1.6),t.after(3.2,()=>{t.audio.murmur(i,9,190),this.say(`"Sam? I don't feel right. I'm downstairs."`),t.journal.add("t_call","messages","2:47","I answered. She said she did not feel right. She is downstairs."),this.setObjective("Go to her. The cot in the basement.")});return}if(e.answered)return this.say("The line is open. A furnace hums in it.");t.audio.click(),this.say("A dial tone. Under it, someone is waiting for you to hang up.")}ringWall(t=7){this.timers.wallLeft=t,this.timers.wall=0}wallPhone(){let t=this.game,e={x:2.2,y:1.4,z:-1.35};if(this.timers.wallLeft>0){this.timers.wallLeft=0,t.audio.silence(9),t.audio.breath(e,1.8);let i=this.chapter>=5?'"I can see you holding it."':this.chapter>=4?'"Which one of you is this?"':`"...why didn't you pick up?"`;t.after(3,()=>{t.audio.whisper(e,8),this.say(i),t.journal.add("c"+this.chapter,"messages","A call",`The kitchen phone. Caller display: HOUSE EXTENSION (BASEMENT). ${i}`)}),t.after(6,()=>{t.audio.knock({x:2.6,y:-1,z:-1},3,.3),this.say("[Click. Then knocking, directly under your feet.]")})}else t.audio.click(e),this.say("No dial tone. The cord is not plugged into anything.")}setRadio(t){let e=this.game.audio,i={x:-6.68,y:1,z:-1.8};if(this.radio=t,e.click(i),!t)return e.stopLoop("radio");e.loop("radio",i,{kind:"static",gain:.09}),this.chapter>=2&&this.game.after(5,()=>{this.radio&&(e.murmur(i,14,130),this.say(this.chapter>=4?'RADIO: "...found on the cot. The second occupant of the house..."':'RADIO: "...overnight low of minus six. Keep your windows... closed. Keep them closed."'))})}swingFor(t){this.timers.swing=t}window(t){let e=this.game;if(this.chapter<2)return this.say("Dark yard. The bare tree. The swing.");if(this.chapter>=3&&!this.flags["w"+this.chapter])return this.flags["w"+this.chapter]=!0,e.audio.silence(5),e.audio.heartbeat(),this.say("Someone very tall is standing under the tree. It is facing the window. You blink. The swing moves.");this.say("Your own reflection. It takes a moment to look up.")}tvFeed(t,e){let i=this.game,n=i.env.props.tv;this.tvTarget||(this.tvTarget=new Ee(256,144),this.tvCam=new pe(68,16/9,.1,30)),this.timers.tv=t,this.tvFrom=e||null,n.material.map=this.tvTarget.texture,n.material.color.setHex(11075536),n.material.needsUpdate=!0,i.audio.loop("tvstatic",{x:-6.6,y:1,z:1.6},{kind:"static",gain:e?.02:.045})}tvOff(){let t=this.game.env.props.tv;t.material.map=null,t.material.color.setHex(328965),t.material.needsUpdate=!0,this.game.audio.stopLoop("tvstatic")}renderTV(){if(this.timers.tv<=0||(this.frame=(this.frame||0)+1)%4)return;let t=this.game,e=t.player.pos,i=this.tvCam,n=t.entity.ghost,r={pos:n.position.clone(),rot:n.rotation.y,hemi:t.lighting.hemi.intensity};if(this.tvFrom)i.position.set(...this.tvFrom),i.position.y=-.8,i.position.x=-3.4,i.position.z=-13,i.lookAt(2.5,-2.3,-17.5),n.position.set(2.1,-3,-16.8),n.rotation.y=-.9;else{i.position.set(-6.5,1.7,1.6),i.lookAt(e.x,1.1,e.z);let o=new N(e.x+6.5,0,e.z-1.6).normalize();n.position.set(e.x+o.x*.7,e.y,e.z+o.z*.7+.35),n.rotation.y=Math.atan2(-o.x,-o.z)}let a=t.env.props.tv;a.visible=!1,t.env.mirrors.forEach(o=>o.visible=!1),n.visible=!0,t.lighting.hemi.intensity=1.6,t.renderer.setRenderTarget(this.tvTarget),t.renderer.render(t.scene,i),t.renderer.setRenderTarget(null),a.visible=!0,n.visible=!1,n.position.copy(r.pos),n.rotation.y=r.rot,t.lighting.hemi.intensity=r.hemi}cot(){let t=this.game,e=this.flags;if(this.chapter>=6&&e.answered)return t.ui.confirm("The cot","Sit with her, this time?",()=>t.ending("call"));this.say(this.chapter>=3?"The blanket holds the shape of someone lying on their side.":"A cot, made up for a guest.")}furnace(){let t=this.game,e=t.inventory,i=e.has("whole")?"whole":e.has("hallphoto")?"hallphoto":null;if(this.chapter>=6&&i)return t.ui.confirm("The furnace","Burn the photograph? If she never existed, there is nothing to answer for.",()=>{e.remove(i),t.audio.noise({pos:{x:-2.6,y:-2,z:-18},freq:900,gain:.6,attack:.3,dur:3}),t.after(2.5,()=>t.ending("only"))});this.say(this.flags.valveOff?"Cold.":"The flue pipe is cracked along its seam. The flame leans toward you.")}onCombine(t){let e=this.game;t==="armed"&&e.journal.add("i_armed","discoveries","Detector","Battery fitted. It belongs on the bracket by the furnace."),t==="whole"&&e.journal.add("p_whole","photographs","Whole photograph","Two halves, kept in two places. Joined, there is a third figure in the seam. There is an empty frame somewhere.")}enterOther(){let t=this.game;if(this.chapter<5)return this.say("There is nothing behind this wall but the garden. It will not open yet.");t.ui.fade(()=>{this.flags.other=!0,t.player.teleport(40,12.6,0),t.lighting.setMode("other"),t.audio.silence(9),t.audio.creak({x:40,y:1,z:13},2),this.loops=0,this.flags.hallSeen||(this.flags.hallSeen=!0,this.say("A hall of your own front door, over and over. Every photograph is wrong."),t.journal.add("e_hall","events","The long hall","It is longer than the house."))})}leaveOther(){let t=this.game;t.ui.fade(()=>{this.flags.other=!1,t.player.teleport(6.2,-5,Math.PI),t.lighting.setMode("wrong"),t.audio.slam({x:6.2,y:1,z:-5.9})})}checkLeave(){let t=this.game;this.chapter!==5||!this.flags.read_herjournal||!this.taken.includes("herhalf")||this.flags.leaving||(this.flags.leaving=!0,t.ui.afterPanels(()=>{t.audio.silence(16);let e=1;for(let i=7;i>=0;i--,e+=.55)t.after(e,()=>{t.lighting.set("corr"+i,!1),t.audio.click({x:40,y:2.4,z:12-i*4})});t.after(e+1,()=>{t.lighting.set("herlamp",!1),t.audio.breath({x:t.player.pos.x,y:1.7,z:t.player.pos.z+.6},2.2),this.say('"Tell it again."')}),t.after(e+4.5,()=>{let i=t.player.pos,n=t.player.forward();t.lighting.flashOn=!0,t.lighting.flashFault=0,t.entity.appear(new N(i.x+n.x*.95,i.y,i.z+n.z*.95),{hold:9,life:9,silent:!0}),t.entity.body.position.y=i.y-.42,t.entity.active.hold=99,t.entity.active.near=!0,t.audio.swell(),t.audio.slam(i)}),t.after(e+5.6,()=>t.ui.fade(()=>{t.entity.vanish(),this.flags.other=!1,this.flags.leaving=!1,t.lighting.set("herlamp",!0);for(let i=0;i<8;i++)t.lighting.set("corr"+i,!0);t.player.teleport(-3.6,-5.5,-Math.PI/2),this.setChapter(6)}))}))}confronted(){let t=this.game;t.audio.swell(),t.audio.heartbeat(2),t.ui.fade(()=>{t.player.pos.x>20?t.player.teleport(40,12.6,0):t.player.teleport(-3.6,-5.5,-Math.PI/2),this.say('"Not like that. Tell it again."'),t.journal.add("x_close","unexplained","Close","It put its face to mine. Under the scratches, I think, is mine.")})}onFootstep(){this.echoArmed&&(this.echoSteps=(this.echoSteps||0)+1)}update(t){let e=this.game,i=this.timers,n=e.player.pos,r=In(n.x,n.z);if(r==="storage"&&this.chapter===3&&(this.setChapter(4),e.after(1.5,()=>{e.env.setDoor("door_storage",!1,{quiet:!0,instant:!0}),e.audio.slam({x:1.2,y:1,z:-3}),e.audio.silence(9),e.after(3,()=>{e.audio.knock({x:1.3,y:1.4,z:-3},3,.9),this.say("[Three slow knocks on the door you came through]")})})),this.echoArmed&&this.echoSteps>4&&e.player.stillFor>.2){let a=e.player.forward();for(let o=0;o<2;o++)e.audio.step({x:n.x-a.x*(2-o*.5),y:n.y,z:n.z-a.z*(2-o*.5)},!1,1.7,o*.55);this.echoArmed=!1,this.echoSteps=0}if(n.x>20&&n.z>-15){let a=e.player.forward().z<.35;n.z<-2&&a&&e.player.moved>0&&!this.flags.leaving&&(e.player.pos.z+=8,e.player.camera.position.z+=8,this.loops=(this.loops||0)+1,this.loops===2&&this.say("That was the same door."),this.loops===4&&this.say(`Her voice: "Never walk facing where you're going."`),this.loops%3===0&&e.audio.footsteps({x:40,z:n.z+7},{x:40,z:n.z+2},4,.4,2)),n.z<3&&!a&&!e.entity.active&&!this.flags.stalked&&this.chapter===5&&(this.flags.stalked=!0,e.entity.appear(new N(40,0,13),{stalk:!0,life:999}),e.audio.silence(6),e.audio.heartbeat(1.2))}if(n.x>20&&n.z<=-15&&e.entity.active?.stalk&&e.entity.vanish(),e.entity.active?.stalk&&n.x<20&&n.z>20&&e.entity.vanish(),this.chapter>=6&&!e.entity.active&&n.x<20&&!this.flags.secretDone&&(i.stalk-=t,i.stalk<=0)){i.stalk=75;let a=e.entity.spot([[0,-7.5],[0,5.3],[-6,5],[5.8,0],[-3,-17.5],[-5.4,-3.6]],!1);a&&(e.entity.appear(a,{stalk:!0,life:999}),this.stalkTime=25)}if(e.entity.active?.stalk&&this.chapter>=6&&!this.flags.secretDone&&(this.stalkTime-=t)<=0&&e.entity.vanish(),this.secret(t,n),this.glimpse(t,n),this.flags.valveOff&&r==="backyard"&&n.z>7&&e.ending("air"),i.wallLeft>0&&(i.wall-=t,i.wall<=0&&(i.wall=3.4,i.wallLeft--,e.audio.ring({x:2.2,y:1.4,z:-1.35}),i.wallLeft===5&&this.say("[The kitchen telephone is ringing]"))),this.phoneRinging&&(i.bed-=t,i.bed<=0&&(i.bed=5.5,e.audio.ring({x:-3.5,y:.7,z:-7.7}))),i.swing>0){i.swing-=t;let a=e.env.props.swing;a.position.z=11.2+Math.sin(e.director.time*2.2)*.3*Math.min(1,i.swing/4)}i.tv>0&&(i.tv-=t,i.tv<=0&&this.tvOff())}glimpse(t,e){let i=this.game,n=this.chapter;if(n<2||n>5||this.flags["seen"+n]||this.flags.scripted||i.entity.active||e.x>20||(this.glimpseT=(this.glimpseT||0)+t,this.glimpseT<40))return;let r=[[0,-7.3],[0,5.3],[-6.2,5],[-2,-2.3],[5.8,4.6],[10.6,-.8],[-3.5,-17.6],[3.5,-18],[0,8.6],[-5.5,12],[-5.4,-3.6],[3.8,-6]].filter(([o,l])=>Math.hypot(o-e.x,l-e.z)>3.6),a=i.entity.spot(r,!0);a&&(this.glimpseT=0,this.flags["seen"+n]=!0,i.entity.appear(a,{hold:.8,life:3}))}secret(t,e){let i=this.game;if(!(this.chapter>=6&&i.meta.fragments.length>=7&&Math.hypot(e.x-3.2,e.z+17.2)<2&&e.y<-2.5&&!i.lighting.flashOn&&i.player.crouching&&i.player.stillFor>.5)){this.secretT=0;return}this.secretT=(this.secretT||0)+t,this.secretT>1&&!this.flags.secretDone&&(this.flags.secretDone=!0,i.entity.vanish(),i.audio.silence(20),i.audio.breath({x:2.4,y:-1.5,z:-16},2),i.entity.appear(new N(1.6,-3,-15.6),{hold:999,life:999,silent:!0}),i.entity.active.near=!0,i.after(3,()=>this.say('"You came and sat down."')),i.after(7,()=>{i.audio.murmur({x:1.6,y:-1.4,z:-15.6},16,110),this.say('"Here is everything you gave me."')}),i.after(11.5,()=>i.ending("rehearsal")))}};var un={run:"ttyr.run.v1",meta:"ttyr.meta.v1",settings:"ttyr.settings.v1"},uo=s=>{try{return JSON.parse(localStorage.getItem(s))}catch{return null}},Gl=(s,t)=>{try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch{return!1}},fo=class{constructor(t){this.game=t}loadSettings(){return{...Li.defaults,...uo(un.settings)||{}}}saveSettings(){Gl(un.settings,this.game.settings)}loadMeta(){return{plays:0,endings:[],fragments:[],snapshots:{},...uo(un.meta)||{}}}saveMeta(){Gl(un.meta,this.game.meta)}hasRun(){let t=uo(un.run);return!!(t&&t.v===1&&t.story)}loadRun(){return uo(un.run)}clearRun(){try{localStorage.removeItem(un.run)}catch{}}snapshot(){let t=this.game,e={},i={};for(let n of t.env.doors.values())e[n.id]=[n.open,n.locked];for(let n of t.lighting.fixtures.values())i[n.id]=n.on;return{v:1,story:t.story.serialize(),player:{x:t.player.pos.x,z:t.player.pos.z,yaw:t.player.yaw,flash:t.lighting.flashOn},items:[...t.inventory.items],journal:t.journal.entries.map(n=>({...n})),director:JSON.parse(JSON.stringify(t.director.serialize())),history:[...t.distortion.history],moved:[...t.distortion.moved],doors:e,lights:i,layout:[...t.layout]}}autosave(){let t=this.game;if(!t.playing||t.ended)return;let e=this.snapshot(),i=Gl(un.run,e);e.story.chapter>1&&!t.meta.snapshots[e.story.chapter]&&(t.meta.snapshots[e.story.chapter]=e),this.saveMeta(),t.ui.saved(i)}apply(t){let e=this.game;e.story.restore(t.story),e.inventory.items=[...t.items],e.journal.entries=t.journal.map(n=>({...n})),e.director.reset(t.director),e.director.next=e.director.time+20,e.distortion.restore([...t.history],t.moved);for(let[n,[r,a]]of Object.entries(t.doors)){let o=e.env.doors.get(n);o.locked=a,e.env.setDoor(n,r,{quiet:!0,instant:!0})}for(let[n,r]of Object.entries(t.lights))e.lighting.set(n,r);e.lighting.flashOn=!!t.player.flash,e.player.teleport(t.player.x,t.player.z,t.player.yaw);let i=e.story.flags;delete i.scripted,delete i.leaving,delete i.secretDone,delete i.stalked,i.mounted&&(i.alarm=!0),e.story.sync(),i.other&&t.player.z<=-16&&e.player.teleport(40,-17,0),e.ui.objective(e.story.objective),e.story.checkFirst(),e.story.checkLeave()}};var ht=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},po=class{constructor(t,e){this.game=t,this.root=e,this.hud=ht("div","hud"),this.cross=ht("div","cross"),this.promptEl=ht("div","prompt"),this.subEl=ht("div","subs"),this.toastEl=ht("div","toast"),this.objEl=ht("div","objective"),this.saveEl=ht("div","saveicon","\u25CF saved"),this.lockEl=ht("div","lockhint","Click to look around"),this.card=ht("div","card"),this.fader=ht("div","fader"),this.hud.append(this.cross,this.promptEl,this.subEl,this.toastEl,this.objEl,this.saveEl,this.lockEl),this.layer=ht("div","layer"),e.append(this.hud,this.card,this.fader,this.layer),this.stack=[],this.queued=[]}showHud(t){this.hud.style.display=t?"block":"none"}prompt(t){let e=t?t==="ANSWER"?"[E]  Answer":`[E]  ${t}`:"";this.promptEl.textContent!==e&&(this.promptEl.textContent=e),this.cross.classList.toggle("hot",!!t)}flash(t,e){t.classList.add("show"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("show"),e)}subtitle(t){this.game.settings.subtitles&&(this.subEl.textContent=t,this.flash(this.subEl,2500+t.length*45))}toast(t){this.toastEl.textContent=t,this.flash(this.toastEl,2400)}objective(t){this.objEl.textContent=t,t&&this.flash(this.objEl,7e3)}saved(t){this.saveEl.textContent=t?"\u25CF saved":"Could not save (browser storage is blocked)",this.flash(this.saveEl,t?1800:5e3)}chapterCard(t,e){this.card.innerHTML="",this.card.append(ht("small","",`CHAPTER ${t}`),ht("h2","",e)),this.flash(this.card,3800)}fade(t){this.fader.classList.add("on"),this.game.after(.6,()=>{t(),this.game.after(.4,()=>this.fader.classList.remove("on"))})}get blocking(){return this.stack.length>0}panel(t,{closable:e=!0,onClose:i}={}){let n=ht("div","panel "+t),r=ht("div","box");n.append(r),this.layer.append(n);let a={wrap:n,box:r,closable:e,onClose:i};return this.stack.push(a),this.game.playing&&this.game.releaseLock(),a}button(t,e,i,n=""){let r=ht("button",n,e);return r.onclick=()=>{this.game.audio.click(),i()},t.append(r),r}close(t=this.stack.at(-1)){if(t&&(this.stack=this.stack.filter(e=>e!==t),t.wrap.remove(),t.onClose?.(),!this.stack.length)){this.game.playing&&this.game.requestLock();let e=this.queued;this.queued=[],e.forEach(i=>i())}}closeAll(){for(this.queued=[];this.stack.length;){let t=this.stack.pop();t.wrap.remove(),t.onClose?.()}}afterPanels(t){this.stack.length?this.queued.push(t):t()}footer(t,e="Close  [E]"){let i=ht("div","row");return this.button(i,e,()=>this.close(t)),t.box.append(i),i}document(t,e){let i=this.panel("doc");i.box.append(ht("h3","",t),ht("div","paper",e)),this.footer(i)}confirm(t,e,i){let n=this.panel("confirm");n.box.append(ht("h3","",t),ht("p","",e));let r=ht("div","row");this.button(r,"Do it",()=>{this.close(n),i()},"danger"),this.button(r,"Not yet",()=>this.close(n)),n.box.append(r)}inspect(t){let e=this.game,i=ze[t],n=this.panel("inspect",{onClose:()=>e.inspector.close()});n.box.append(ht("h3","",i.name),ht("p","hint",i.desc||"Drag to rotate. Scroll to zoom.")),e.inspector.open(e.inventory.model(t),()=>{t==="hallphoto"&&(e.journal.add("p_back","photographs","Behind the photograph",e.story.backText()),e.story.chapter===2&&e.story.setObjective('"Where we keep cold things."'))});let r=this.footer(n);i.doc&&this.button(r,"Read",()=>this.document(Ni[i.doc].title,Ni[i.doc].text))}inspectPhoto(t,e){let i=this.game,n=this.panel("inspect",{onClose:()=>i.inspector.close()});n.box.append(ht("h3","","Photograph"),ht("p","hint",e));let r=new ae({color:2102799}),a=t==="closer"||t==="wrong"?"do not count us":"Lake. August.";i.inspector.open(new Bt(new ee(.68,.51,.02),[r,r,r,r,new ae({map:Di(t)}),new ae({map:Be(a,{size:46,w:512,h:384})})])),this.footer(n)}computer(){let t=this.game,e=t.story.flags,i=this.panel("computer"),n=ht("div","row"),r=ht("div","screen");i.box.append(ht("h3","","SAM-PC"),n,r);let a=()=>{e.mail=!0,r.innerHTML="";let l=[...Jh];t.story.chapter>=3&&l.unshift(["House extension","(no subject)","you left it ringing"]),t.meta.plays>0&&l.unshift(["(you)","from last time",`You ended it with "${to[t.meta.endings.at(-1)]?.title}". It did not stay ended.`]);for(let[c,h,d]of l){let u=ht("details");u.append(ht("summary","",`${c} \u2014 ${h}`),ht("p","",d)),r.append(u)}t.story.checkFirst()},o=()=>{if(r.innerHTML="",!e.unlocked){let c=ht("input");c.placeholder="password",c.autocomplete="off";let h=ht("p","hint","Records folder is locked."),d=ht("div","row"),u=()=>{c.value.trim().toLowerCase()==="nora"?(e.unlocked=!0,t.journal.add("d_records","discoveries","Three records","Three family records. In one I have no sister. In one I have. In one, I am the one who died."),o()):h.textContent="Incorrect. Hint: you know it. You would rather you did not."};c.onkeydown=f=>{f.key==="Enter"&&u()},d.append(c),this.button(d,"Unlock",u),r.append(h,d);return}let l=ht("pre");for(let[c,h]of Object.entries($h))this.button(r,c,()=>{l.textContent=h,c==="discharge_summary.pdf"&&t.journal.add("d_medrecord","discoveries",Ni.medrecord.title,h)});r.append(l)};this.button(n,"Mail",a),this.button(n,"Records",o),a(),this.footer(i,"Log off")}clockPuzzle(t,e){let i=(t.h+11)%12+1,n=t.m,r=this.panel("clock"),a=ht("div","digits"),o=ht("p","hint","The hands can be moved. Something behind the face is waiting for a particular minute."),l=()=>a.textContent=`${i}:${String(n).padStart(2,"0")}`,c=ht("div","row"),h=(u,f)=>{i=(i-1+u+12)%12+1,n=(n+f+60)%60,l()};this.button(c,"Hour \u2212",()=>h(-1,0)),this.button(c,"Hour +",()=>h(1,0)),this.button(c,"Min \u221210",()=>h(0,-10)),this.button(c,"Min \u22121",()=>h(0,-1)),this.button(c,"Min +1",()=>h(0,1)),this.button(c,"Min +10",()=>h(0,10)),r.box.append(ht("h3","","Hallway clock"),a,c,o);let d=this.footer(r,"Step back");this.button(d,"Close the glass",()=>{e(i,n)?this.close(r):o.textContent="Nothing. Somewhere, somebody sighs."}),l()}notebook(t="inventory"){let e=this.game,i=this.panel("notebook"),n=ht("div","row"),r=ht("div","body");i.box.append(n,r);let a=null,o=()=>{r.innerHTML="",e.inventory.items.length||r.append(ht("p","hint","You are not carrying anything."));let c={};for(let h of e.inventory.items)(c[ze[h].cat]||=[]).push(h);for(let[h,d]of Object.entries(c)){r.append(ht("h4","",h));let u=ht("div","row");for(let f of d){let x=f==="fragments"?`${ze[f].name} (${e.meta.fragments.length}/7)`:ze[f].name;this.button(u,x,()=>{a=a===f?null:f,o()},a===f?"sel":"")}r.append(u)}if(a&&e.inventory.has(a)){let h=ht("div","row actions");this.button(h,"Examine",()=>this.inspect(a));for(let d of e.inventory.items.filter(u=>u!==a))this.button(h,`Combine with ${ze[d].name}`,()=>{let u=e.inventory.combine(a,d);u?(a=u,o()):this.toast("Those do not go together.")});r.append(h)}},l=()=>{r.innerHTML="",r.append(ht("p","objline","Now: "+e.story.objective));let c=ht("details");c.append(ht("summary","","I am stuck"),ht("p","",jh[e.story.chapter])),r.append(c);for(let[h,d]of Object.entries(tu)){let u=e.journal.entries.filter(f=>f.cat===h);if(u.length){r.append(ht("h4","",d));for(let f of u){let x=ht("details");x.append(ht("summary","",f.title),ht("p","",f.text)),r.append(x)}}}};this.button(n,"Belongings",o),this.button(n,"Journal",l),(t==="journal"?l:o)(),this.footer(i,"Close  [Tab]")}mainMenu(){let t=this.game;this.closeAll(),this.showHud(!1),this.fader.classList.remove("on"),this.card.classList.remove("show");let e=this.panel("menu",{closable:!1});e.box.append(ht("h1","","The Things You Remember"),ht("p","hint","Headphones. Lights off."));let i=ht("div","col");this.button(i,"New Game",()=>{t.save.hasRun()?this.confirm("New game","This replaces your current run. Unlocked chapters and found secrets are kept.",()=>t.newGame()):t.newGame()}),this.button(i,"Continue",()=>t.continueGame()).disabled=!t.save.hasRun(),Object.keys(t.meta.snapshots).length&&this.button(i,"Chapter Select",()=>this.chapters()),this.button(i,"Settings",()=>this.settings()),this.button(i,"Credits",()=>this.credits()),this.button(i,"Exit",()=>this.exit()),e.box.append(i),t.meta.endings.length&&e.box.append(ht("p","hint",`Endings remembered: ${t.meta.endings.length} of 6 \u2014 ${t.meta.endings.map(n=>to[n].title).join(", ")}`))}chapters(){let t=this.game,e=this.panel("menu");e.box.append(ht("h3","","Chapter Select"));let i=ht("div","col");for(let n of Object.keys(t.meta.snapshots).sort())this.button(i,`${n}. ${Ks[n]}`,()=>t.loadChapter(n));e.box.append(i),this.footer(e,"Back")}credits(){let t=this.panel("menu");t.box.append(ht("div","paper dark",Qh)),this.footer(t,"Back")}exit(){window.opener&&window.close();let t=this.panel("menu gone",{closable:!1});t.box.append(ht("p","","You may close this tab now."),ht("p","hint","The house will keep your place.")),this.footer(t,"Go back inside")}settings(){let t=this.game,e=t.settings,i=this.panel("settings",{onClose:()=>t.save.saveSettings()});i.box.append(ht("h3","","Settings"));let n=(h,d)=>{let u=ht("label");u.append(ht("span","",h),d),i.box.append(u)},r=()=>{t.applySettings(),t.save.saveSettings()},a=(h,d,u,f)=>{let x=ht("input");x.type="range",x.min=u,x.max=f,x.step=.05,x.value=e[d],x.oninput=()=>{e[d]=+x.value,r()},n(h,x)},o=(h,d,u)=>{let f=ht("select");for(let[x,M]of u){let m=ht("option","",M);m.value=x,f.append(m)}f.value=String(e[d]),f.onchange=()=>{e[d]=d==="resolution"?+f.value:f.value,r()},n(h,f)},l=(h,d)=>{let u=ht("input");u.type="checkbox",u.checked=e[d],u.onchange=()=>{e[d]=u.checked,r()},n(h,u)};a("Mouse sensitivity","sensitivity",.2,3),a("Master volume","master",0,1),a("Music volume","music",0,1),a("Effects volume","effects",0,1),a("Brightness","brightness",.5,2),o("Graphics quality","quality",[["low","Low"],["medium","Medium"],["high","High"]]),o("Resolution","resolution",[["0.5","50%"],["0.75","75%"],["1","100%"]]),l("Motion effects","motion"),l("Subtitles","subtitles");let c=ht("div","row");this.button(c,"Toggle fullscreen",()=>t.toggleFullscreen()),i.box.append(c),this.footer(i,"Back")}pause(){let t=this.game,e=this.panel("menu pause");e.box.append(ht("h3","","Paused"),ht("p","hint",t.story.objective));let i=ht("div","col");this.button(i,"Resume",()=>this.close(e)),this.button(i,"Save",()=>t.save.autosave()),this.button(i,"Load last save",()=>t.continueGame()).disabled=!t.save.hasRun(),this.button(i,"Inventory & Journal",()=>this.notebook()),this.button(i,"Settings",()=>this.settings()),this.button(i,"Quit to menu",()=>{t.save.autosave(),t.toMenu()}),e.box.append(i,ht("p","hint","WASD move \xB7 Shift run \xB7 Ctrl or C crouch \xB7 Space jump \xB7 E use \xB7 F flashlight \xB7 Tab belongings \xB7 J journal"))}ending(t){let e=this.game,i=to[t];this.closeAll(),this.showHud(!1),this.fader.classList.remove("on"),this.card.classList.remove("show");let n=this.panel("ending",{closable:!1});n.box.append(ht("small","",`ENDING ${e.meta.endings.length} of 6 found`),ht("h2","",i.title),ht("div","endtext",i.text)),n.box.append(ht("p","hint",e.meta.fragments.length<7?`${7-e.meta.fragments.length} scraps of a page are still somewhere in the house.`:"You have every scrap. Read the last one again.")),this.footer(n,"Return"),n.onClose=()=>e.toMenu()}};var Vl=class{constructor(){this.save=new fo(this),this.settings=this.save.loadSettings(),this.meta=this.save.loadMeta(),this.renderer=new qa({antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Us,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wn,this.canvas=this.renderer.domElement,document.body.prepend(this.canvas),this.audio=new oo,this.inspector=new ja(this.renderer),this.ui=new po(this,document.getElementById("ui")),this.grain=document.getElementById("grain"),this.timers=[],this.playing=!1,this.ended=!1,this.layout=[0,0,0,0,0,0,0],this.bind(),this.toMenu();let t=performance.now();this.renderer.setAnimationLoop(e=>{let i=Math.min(.05,Math.max(0,e-t)/1e3);t=e,this.frame(i)})}build(t){this.ui.closeAll(),this.disposeScene();for(let e of[...this.audio.loops.keys()])["wind","fridge","furnace","lampbuzz"].includes(e)||this.audio.stopLoop(e);this.audio.ctx&&!this.audio.loops.has("furnace")&&this.audio.loop("furnace",{x:-2.6,y:-2,z:-18},{kind:"rumble",gain:.5}),this.audio.ducked=.01,this.timers=[],this.ended=!1,this.scene=new vn,this.scene.background=new Nt(329483),this.scene.fog=new vs(460811,.035),this.camera=new pe(72,1,.05,80),this.scene.add(this.camera),this.layout=t||Array.from({length:7},()=>Math.floor(Math.random()*2)),this.lighting=new lo(this.scene,this.camera),this.story=new ho(this),this.inventory=new eo(this),this.journal=new io(this),this.entity=new ao(this),this.env=new Ja(this),this.env.placeFragments(this.layout),this.player=new $a(this,this.camera),this.interaction=new Ka(this),this.distortion=new no(this),this.director=new ro(this),this.applySettings(),this.resize()}disposeScene(){this.scene&&(this.story.tvTarget?.dispose(),this.env.mirrors.forEach(t=>t.dispose()),this.scene.traverse(t=>{t.geometry?.dispose(),[].concat(t.material||[]).forEach(e=>{e.map?.dispose(),e.dispose()}),t.shadow?.map?.dispose()}))}toMenu(){this.playing=!1,this.releaseLock(),this.build(),this.ui.mainMenu(),this.menuTime=0}startPlaying(){this.audio.start(this.settings),this.playing=!0,this.ui.closeAll(),this.ui.showHud(!0),this.requestLock()}newGame(){this.build(),this.save.clearRun(),this.startPlaying();for(let t of this.meta.fragments)this.env.setEnabled("frag"+t,!1),this.inventory.add("fragments",!0),this.journal.add("f"+t,"discoveries","Paper scrap",$s[t],!0);this.story.begin(),this.save.autosave()}restoreFrom(t){this.build(t.layout),this.startPlaying(),this.save.apply(t),this.meta.fragments.length&&this.inventory.add("fragments",!0)}continueGame(){let t=this.save.loadRun();t&&this.restoreFrom(t)}loadChapter(t){let e=this.meta.snapshots[t];e&&(this.restoreFrom(e),this.save.autosave())}after(t,e){this.timers.push({t,fn:e})}ending(t){this.ended||(this.ended=!0,this.playing=!1,this.timers=[],this.meta.endings.includes(t)?this.meta.endings.push(...this.meta.endings.splice(this.meta.endings.indexOf(t),1)):this.meta.endings.push(t),this.meta.plays++,this.save.saveMeta(),this.save.clearRun(),this.releaseLock(),this.audio.stopLoop("radio"),this.audio.stopLoop("hiss"),this.audio.stopLoop("tvstatic"),this.audio.silence(6),this.ui.ending(t))}applySettings(){let t=this.settings;this.audio.apply(t),this.renderer.toneMappingExposure=1.15*t.brightness,this.lighting?.setShadows(t.quality),this.pixelRatio=Math.min(window.devicePixelRatio,t.quality==="high"?1.5:1)*t.resolution,this.grain.style.display=t.motion?"block":"none",this.resize()}resize(){if(!this.camera)return;let t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(this.pixelRatio||1),this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}async toggleFullscreen(){try{document.fullscreenElement?await document.exitFullscreen():(await document.documentElement.requestFullscreen(),await navigator.keyboard?.lock?.(["ControlLeft","ControlRight","KeyW","KeyA","KeyS","KeyD"]))}catch{this.ui.toast("Fullscreen is not available here.")}}requestLock(){if(this.playing)try{this.canvas.requestPointerLock()?.catch?.(()=>{})}catch{}}releaseLock(){document.pointerLockElement&&(this.expectUnlock=!0,document.exitPointerLock())}bind(){window.addEventListener("resize",()=>this.resize()),window.addEventListener("beforeunload",e=>{this.playing&&(e.preventDefault(),e.returnValue="")}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement){(!this.playing||this.ui.blocking)&&this.releaseLock();return}if(this.expectUnlock){this.expectUnlock=!1;return}this.playing&&!this.ui.blocking&&this.ui.pause()}),this.canvas.addEventListener("click",()=>{this.playing&&!this.ui.blocking&&this.requestLock()});let t=!1;window.addEventListener("mousedown",e=>t=e.target.tagName!=="BUTTON"),window.addEventListener("mouseup",()=>t=!1),window.addEventListener("mousemove",e=>{if(this.inspector.obj&&t)return this.inspector.rotate(e.movementX,e.movementY);!this.playing||this.ui.blocking||(document.pointerLockElement||t)&&this.player.look(e.movementX,e.movementY)}),window.addEventListener("wheel",e=>this.inspector.wheel(e.deltaY),{passive:!0}),window.addEventListener("keyup",e=>this.player?.keys.delete(e.code)),window.addEventListener("blur",()=>this.player?.keys.clear()),window.addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"&&e.target.type!=="range"&&e.code!=="Escape"||(this.playing&&(e.code==="Tab"||e.code==="Space"||e.ctrlKey&&e.code!=="F5")&&e.preventDefault(),e.repeat))return;let i=this.ui.stack.at(-1);if(i){i.closable&&(e.code==="Escape"||e.code==="KeyE"||e.code==="Tab"&&i.wrap.classList.contains("notebook"))&&(e.preventDefault(),this.ui.close(i));return}this.playing&&(this.player.keys.add(e.code),e.code==="KeyE"&&this.interaction.use(),e.code==="KeyF"&&(this.lighting.flashOn=!this.lighting.flashOn,this.audio.click()),(e.code==="Tab"||e.code==="KeyI")&&this.ui.notebook("inventory"),e.code==="KeyJ"&&this.ui.notebook("journal"),(e.code==="Escape"||e.code==="KeyP")&&this.ui.pause())})}update(t){for(let e of[...this.timers])this.timers.includes(e)&&(e.t-=t,e.t<=0&&(this.timers.splice(this.timers.indexOf(e),1),e.fn()));this.player.update(t),this.env.update(t),this.story.update(t),!this.ended&&(this.director.update(t),this.entity.update(t),this.camera.updateMatrixWorld(),this.audio.update(this.camera,t),this.interaction.update(this.camera),this.saveClock=(this.saveClock||0)+t,this.saveClock>45&&!this.entity.active&&!this.story.flags.scripted&&(this.saveClock=0,this.save.autosave()))}frame(t){this.playing?(this.ui.blocking?this.player.keys.clear():this.update(t),this.ui.lockEl.style.display=!document.pointerLockElement&&!this.ui.blocking?"block":"none"):this.ended||(this.menuTime=(this.menuTime||0)+t,this.camera.position.set(Math.sin(this.menuTime*.13)*.3,1.6,4.6),this.camera.rotation.set(-.04,Math.sin(this.menuTime*.09)*.13,0,"YXZ")),this.lighting.update(t,this.camera.position);for(let i of this.env.mirrors)i.visible=i.position.distanceTo(this.camera.position)<6.5;this.playing&&this.story.renderTV(),this.renderer.render(this.scene,this.camera),this.inspector.render(window.innerWidth/window.innerHeight);let e=this.settings.motion&&this.playing&&this.entity.active&&this.entity.seenFor>0;e!==this.warped&&(this.warped=e,this.canvas.style.filter=e?"saturate(0.35) contrast(1.25) blur(0.6px)":"")}};window.__game=new Vl;window.__ITEMS=ze;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
