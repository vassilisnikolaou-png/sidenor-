(()=>{var fs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},td=0,xh=1,nd=2;var Ns=1,id=2,Ar=3,ms=0,dn=1,_n=2,fn=0,Rr=1,Us=2,vh=3,yh=4,wl=5;var si=100,sd=101,rd=102,ad=103,od=104,Fs=200,ld=201,cd=202,hd=203,Mh=204,Sh=205,Da=206,ud=207,La=208,dd=209,fd=210,pd=211,md=212,gd=213,_d=214,qo=0,Yo=1,Zo=2,or=3,Jo=4,Ko=5,$o=6,jo=7,Eh=0,xd=1,vd=2,bi=0,Na=1,Ua=2,Fa=3,Os=4,Oa=5,Ba=6,za=7;var bh=300,Bs=301,Cr=302,Al=303,Rl=304,ti=1e3,Mi=1001,Qo=1002,$t=1003,yd=1004;var ka=1005;var Pn=1006,Cl=1007;var qi=1008;var Tn=1009,Th=1010,wh=1011,Pr=1012,Pl=1013,mi=1014,ri=1015,qt=1016,Il=1017,Dl=1018,Yi=1020,Ah=35902,Rh=35899,Ch=1021,Ph=1022,qn=1023,Hi=1026,gi=1027,Ll=1028,Nl=1029,gs=1030,Ul=1031;var Fl=1033,Ha=33776,Ga=33777,Va=33778,Wa=33779,Ol=35840,Bl=35841,zl=35842,kl=35843,Hl=36196,Gl=37492,Vl=37496,Wl=37488,Xl=37489,Xa=37490,ql=37491,Yl=37808,Zl=37809,Jl=37810,Kl=37811,$l=37812,jl=37813,Ql=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,oc=36492,lc=36494,cc=36495,hc=36283,uc=36284,qa=36285,dc=36286;var ta=2300,el=2301,Wo=2302,ah=2303,oh=2400,lh=2401,ch=2402;var Md=3200;var Ya=0,Sd=1,_i="",un="srgb",na="srgb-linear",ia="linear",wt="srgb";var Xo=7680;var Ed=519,bd=512,Td=513,wd=514,Ih=515,Ad=516,Rd=517,Dh=518,Lh=519,Cd=35044;var Nh="300 es",ei=2e3,lr=2001;function lp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){let n=sa("canvas");return n.style.display="block",n}var _u={},cr=null;function Uh(...n){let e="THREE."+n.shift();cr?cr("log",e,...n):console.log(e,...n)}function Id(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Id(n);let e="THREE."+n.shift();if(cr)cr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Id(n);let e="THREE."+n.shift();if(cr)cr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function bs(...n){let e=n.join(" ");e in _u||(_u[e]=!0,Ye(...n))}function Dd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ld={[qo]:qo,[Zo]:$o,[Jo]:Jo,[or]:Ko,[Yo]:Yo,[$o]:Zo,[jo]:jo,[Ko]:or},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,rr=Math.PI/180,hr=180/Math.PI;function zs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Fh(n,e){return(n%e+e)%e}function hp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function up(n,e,t){return n!==e?(t-n)/(e-n):0}function jr(n,e,t){return(1-t)*n+t*e}function dp(n,e,t,i){return jr(n,e,1-Math.exp(-t*i))}function fp(n,e=1){return e-Math.abs(Fh(n,e*2)-e)}function pp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function mp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function gp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _p(n,e){return n+Math.random()*(e-n)}function xp(n){return n*(.5-Math.random())}function vp(n){n!==void 0&&(xu=n);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yp(n){return n*rr}function Mp(n){return n*hr}function Sp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ep(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Oh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(n,e){if(e.constructor===Float32Array)return n;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ud(n,e){if(e.constructor===Float32Array)return n;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ir={DEG2RAD:rr,RAD2DEG:hr,generateUUID:zs,clamp:ct,euclideanModulo:Fh,mapLinear:hp,inverseLerp:up,lerp:jr,damp:dp,pingpong:fp,smoothstep:pp,smootherstep:mp,randInt:gp,randFloat:_p,randFloatSpread:xp,seededRandom:vp,degToRad:yp,radToDeg:Mp,isPowerOfTwo:Sp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Oh,setQuaternionFromProperEuler:bp,normalize:Ud,denormalize:Nd},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new C,vu=new Jt,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*m+o*M+l*b,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+u*A,r[4]=c*m+h*M+u*b,r[7]=c*g+h*y+u*x,r[2]=d*_+f*v+p*A,r[5]=d*m+f*M+p*b,r[8]=d*g+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new Qe,yu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tp(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var ft=Tp();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xs,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xs===void 0&&(Xs=sa("canvas")),Xs.width=e.width,Xs.height=e.height;let s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wp=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oc(s[a].image)):r.push(Oc(s[a]))}else r=Oc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Ap=0,Bc=new C,In=class n extends di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=Pn,a=qi,o=qn,l=Tn,c=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=zs(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=bh;In.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,A=(g+1)/2,b=(h+d)/4,x=(u+_)/4,S=(p+m)/4;return M>y&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=x/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends nl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ra=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,_,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Cp)}lookAt(e,t,i){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ts.crossVectors(i,Hn),ts.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ts.crossVectors(i,Hn)),ts.normalize(),po.crossVectors(Hn,ts),s[0]=ts.x,s[4]=po.x,s[8]=Hn.x,s[1]=ts.y,s[5]=po.y,s[9]=Hn.y,s[2]=ts.z,s[6]=po.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],v=i[3],M=i[7],y=i[11],A=i[15],b=s[0],x=s[4],S=s[8],P=s[12],w=s[1],D=s[5],U=s[9],k=s[13],I=s[2],B=s[6],X=s[10],G=s[14],re=s[3],H=s[7],Y=s[11],se=s[15];return r[0]=a*b+o*w+l*I+c*re,r[4]=a*x+o*D+l*B+c*H,r[8]=a*S+o*U+l*X+c*Y,r[12]=a*P+o*k+l*G+c*se,r[1]=h*b+u*w+d*I+f*re,r[5]=h*x+u*D+d*B+f*H,r[9]=h*S+u*U+d*X+f*Y,r[13]=h*P+u*k+d*G+f*se,r[2]=p*b+_*w+m*I+g*re,r[6]=p*x+_*D+m*B+g*H,r[10]=p*S+_*U+m*X+g*Y,r[14]=p*P+_*k+m*G+g*se,r[3]=v*b+M*w+y*I+A*re,r[7]=v*x+M*D+y*B+A*H,r[11]=v*S+M*U+y*X+A*Y,r[15]=v*P+M*k+y*G+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*f-c*d,M=o*f-c*u,y=o*d-l*u,A=a*f-c*h,b=a*d-l*h,x=a*u-o*h;return t*(_*v-m*M+g*y)-i*(p*v-m*A+g*b)+s*(p*M-_*A+g*x)-r*(p*y-_*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*o-i*a,M=t*l-s*a,y=t*c-r*a,A=i*l-s*o,b=i*c-r*o,x=s*c-r*l,S=h*_-u*p,P=h*m-d*p,w=h*g-f*p,D=u*m-d*_,U=u*g-f*_,k=d*g-f*m,I=v*k-M*U+y*D+A*w-b*P+x*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return e[0]=(o*k-l*U+c*D)*B,e[1]=(s*U-i*k-r*D)*B,e[2]=(_*x-m*b+g*A)*B,e[3]=(d*b-u*x-f*A)*B,e[4]=(l*w-a*k-c*P)*B,e[5]=(t*k-s*w+r*P)*B,e[6]=(m*y-p*x-g*M)*B,e[7]=(h*x-d*y+f*M)*B,e[8]=(a*U-o*w+c*S)*B,e[9]=(i*w-t*U-r*S)*B,e[10]=(p*b-_*y+g*v)*B,e[11]=(u*y-h*b-f*v)*B,e[12]=(o*P-a*D-l*S)*B,e[13]=(t*D-i*P+s*S)*B,e[14]=(_*M-p*A-m*v)*B,e[15]=(h*A-u*M+d*v)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=l*c,M=l*h,y=l*u,A=i.x,b=i.y,x=i.z;return s[0]=(1-(_+g))*A,s[1]=(f+y)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,u=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===ei)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===lr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ei,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===ei)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===lr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qs=new C,ci=new rt,Rp=new C(0,0,0),Cp=new C(1,1,1),ts=new C,po=new C,Hn=new C,Su=new rt,Eu=new Jt,ni=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pp=0,bu=new C,Ys=new Jt,Ni=new rt,mo=new C,Wr=new C,Ip=new C,Dp=new Jt,Tu=new C(1,0,0),wu=new C(0,1,0),Au=new C(0,0,1),Ru={type:"added"},Lp={type:"removed"},Zs={type:"childadded",child:null},zc={type:"childremoved",child:null},zt=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new ni,i=new Jt,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Qe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mo.copy(e):mo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Wr,mo,this.up):Ni.lookAt(mo,Wr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zt.DEFAULT_UP=new C(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},go={h:0,s:0,l:0};function kc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=Fh(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=kc(a,r,e+1/3),this.g=kc(a,r,e),this.b=kc(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=Fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return ft.workingToColorSpace(Sn.copy(this),e),Math.round(ct(Sn.r*255,0,255))*65536+Math.round(ct(Sn.g*255,0,255))*256+Math.round(ct(Sn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Sn.copy(this),t);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=un){ft.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,s=Sn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(go);let i=jr(ns.h,go.h,t),s=jr(ns.s,go.s,t),r=jr(ns.l,go.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ne;Ne.NAMES=Fd;var oa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new C,Ui=new C,Hc=new C,Fi=new C,Js=new C,Ks=new C,Cu=new C,Gc=new C,Vc=new C,Wc=new C,Xc=new Bt,qc=new Bt,Yc=new Bt,zi=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hi.subVectors(s,t),Ui.subVectors(i,t),Hc.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(Ui),l=hi.dot(Hc),c=Ui.dot(Ui),h=Ui.dot(Hc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,i),Yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),Ui.subVectors(e,t),hi.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),hi.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,i),Ks.subVectors(r,i),Gc.subVectors(e,i);let l=Js.dot(Gc),c=Ks.dot(Gc);if(l<=0&&c<=0)return t.copy(i);Vc.subVectors(e,s);let h=Js.dot(Vc),u=Ks.dot(Vc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Js,a);Wc.subVectors(e,r);let f=Js.dot(Wc),p=Ks.dot(Wc);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ks,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Cu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Cu,o);let g=1/(m+_+d);return a=_*g,o=d*g,t.copy(i).addScaledVector(Js,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),xo.subVectors(this.max,Xr),$s.subVectors(e.a,Xr),js.subVectors(e.b,Xr),Qs.subVectors(e.c,Xr),is.subVectors(js,$s),ss.subVectors(Qs,js),vs.subVectors($s,Qs);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-vs.z,vs.y,is.z,0,-is.x,ss.z,0,-ss.x,vs.z,0,-vs.x,-is.y,is.x,0,-ss.y,ss.x,0,-vs.y,vs.x,0];return!Zc(t,$s,js,Qs,xo)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,$s,js,Qs,xo))?!1:(vo.crossVectors(is,ss),t=[vo.x,vo.y,vo.z],Zc(t,$s,js,Qs,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new C,new C,new C,new C,new C,new C,new C,new C],ui=new C,_o=new Vn,$s=new C,js=new C,Qs=new C,is=new C,ss=new C,vs=new C,Xr=new C,xo=new C,vo=new C,ys=new C;function Zc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ys.fromArray(n,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=e.dot(ys),c=t.dot(ys),h=i.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new C,yo=new ne,Up=0,Cn=class extends di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cd,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?Bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ud(e,this.array)}};var la=class extends Cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ca=class extends Cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends Cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fp=new Vn,qr=new C,Jc=new C,Si=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Fp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Jc)),this.expandByPoint(qr.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Op=0,Qn=new rt,Kc=new zt,er=new C,Gn=new Vn,Yr=new Vn,hn=new C,St=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lp(e)?ca:la)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Gn.min,Yr.min),Gn.expandByPoint(hn),hn.addVectors(Gn.max,Yr.max),Gn.expandByPoint(hn)):(Gn.expandByPoint(Yr.min),Gn.expandByPoint(Yr.max))}Gn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(e,c),hn.add(er)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new C,l[P]=new C;let h=new C,u=new C,d=new C,f=new ne,p=new ne,_=new ne,m=new C,g=new C;function v(P,w,D){c[P]=c[w]=c[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),o[P].add(m),o[w].add(m),o[D].add(m),l[P].add(g),l[w].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,w=M.length;P<w;++P){let D=M[P],U=D.start,k=D.count;for(let I=U,B=U+k;I<B;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new C,A=new C,b=new C,x=new C;function S(P){b.fromBufferAttribute(s,P),x.copy(b);let w=o[P];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),A.crossVectors(x,w);let U=A.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,w=i.count;P<w;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Cn(d,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new C,Bp=new C,zp=new Qe,Rn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$c.subVectors(i,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zp.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kp=0,fi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Rr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new C,jc=new C,Mo=new C,So=new C,as=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jc.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mo),o=So.dot(this.direction),l=-So.dot(Mo),c=So.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jc).addScaledVector(Mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=i.x-a.x,v=i.y-a.y,M=i.z-a.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(h),x,S,P,w,D,U,k,I,B,X,G,re;if(y>=A&&y>=b?(P=l,U=u,B=p,re=g,l>=0?(x=c,S=h,w=d,D=f,k=_,I=m,X=v,G=M):(x=h,S=c,w=f,D=d,k=m,I=_,X=M,G=v)):A>=b?(P=c,U=d,B=_,re=v,c>=0?(x=h,S=l,w=f,D=u,k=m,I=p,X=M,G=g):(x=l,S=h,w=u,D=f,k=p,I=m,X=g,G=M)):(P=h,U=f,B=m,re=M,h>=0?(x=l,S=c,w=u,D=d,k=p,I=_,X=g,G=v):(x=c,S=l,w=d,D=u,k=_,I=p,X=v,G=g)),P===0)return null;let H=x/P,Y=S/P,se=1/P,be=w-H*U,Be=D-Y*U,Z=k-H*B,de=I-Y*B,Te=X-H*re,Pe=G-Y*re,ve=Te*de-Pe*Z,Ie=be*Pe-Be*Te,pt=Z*Be-de*be;if(s){if(ve<0||Ie<0||pt<0)return null}else if((ve<0||Ie<0||pt<0)&&(ve>0||Ie>0||pt>0))return null;let Ge=ve+Ie+pt;if(Ge===0)return null;let et=se*(ve*U+Ie*B+pt*re);return(Ge>0?et<0:et>0)?null:this.at(et/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pu=new rt,Ms=new as,Eo=new Si,Iu=new C,bo=new C,To=new C,wo=new C,Qc=new C,Ao=new C,Du=new C,Ro=new C,yt=class extends zt{constructor(e=new St,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Qc.fromBufferAttribute(u,e),a?Ao.addScaledVector(Qc,h):Ao.addScaledVector(Qc.sub(t),h))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Eo.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Eo,Iu)===null||Ms.origin.distanceToSquared(Iu)>(e.far-e.near)**2))&&(Pu.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=M;y<A;y+=3){let b=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=Co(this,g,e,i,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Co(this,a,e,i,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=M;y<A;y+=3){let b=y,x=y+1,S=y+2;s=Co(this,g,e,i,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;s=Co(this,a,e,i,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hp(n,e,t,i,s,r,a,o){let l;if(e.side===dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:n}}function Co(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,bo),n.getVertexPosition(l,To),n.getVertexPosition(c,wo);let h=Hp(n,e,t,i,bo,To,wo,Du);if(h){let u=new C;zi.getBarycoord(Du,bo,To,wo,u),s&&(h.uv=zi.getInterpolatedAttribute(s,o,l,c,u,new ne)),r&&(h.uv1=zi.getInterpolatedAttribute(r,o,l,c,u,new ne)),a&&(h.normal=zi.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};zi.getNormal(bo,To,wo,d.normal),h.face=d,h.barycoord=u}return h}var Gi=class extends In{constructor(e=null,t=1,i=1,s,r,a,o,l,c=$t,h=$t,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Cn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new rt,Lu=new rt,Po=[],Nu=new Vn,Gp=new rt,Zr=new yt,Jr=new Si,ii=class extends yt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,tr),Nu.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,tr),Jr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Lu.multiplyMatrices(i,tr),Zr.matrixWorld=Lu,Zr.raycast(e,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(s*this.count),s,this.count,Ll,ri));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new Si,Vp=new ne(.5,.5),Io=new C,os=class{constructor(e=new Rn,t=new Rn,i=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-p,A-v).normalize(),s[1].setComponents(c+a,f+h,g+p,A+v).normalize(),s[2].setComponents(c+o,f+u,g+_,A+M).normalize(),s[3].setComponents(c-o,f-u,g-_,A-M).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,A-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,A-y).normalize(),t===ei)s[5].setComponents(c+l,f+d,g+m,A+y).normalize();else if(t===lr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=Vp.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Io.x=s.normal.x>0?e.max.x:e.min.x,Io.y=s.normal.y>0?e.max.y:e.min.y,Io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new rt,sl=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new os),i[s].setFromProjectionMatrix(Uu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new os),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ws=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new C,al=new C,Fu=new rt,Kr=new as,Do=new Si,eh=new C,Ou=new C,ol=class extends zt{constructor(e=new St,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)rl.fromBufferAttribute(t,s-1),al.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=rl.distanceTo(al);e.setAttribute("lineDistance",new Xe(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Fu.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(Fu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),M=Lo(this,e,Kr,l,g,v,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=Lo(this,e,Kr,l,_,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=Lo(this,e,Kr,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Lo(this,e,Kr,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lo(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(rl.fromBufferAttribute(o,s),al.fromBufferAttribute(o,r),t.distanceSqToSegment(rl,al,eh,Ou)>i)return;eh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(eh);if(!(c<e.near||c>e.far))return{distance:c,point:Ou.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Bu=new C,zu=new C,pr=class extends ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Bu.fromBufferAttribute(t,s),zu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bu.distanceTo(zu);e.setAttribute("lineDistance",new Xe(i,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mr=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ku=new rt,hh=new as,No=new Si,Uo=new C,ha=class extends zt{constructor(e=new St,t=new mr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;ku.copy(s).invert(),hh.copy(e.ray).applyMatrix4(ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);Uo.fromBufferAttribute(u,m),Hu(Uo,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)Uo.fromBufferAttribute(u,p),Hu(Uo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hu(n,e,t,i,s,r,a){let o=hh.distanceSqToPoint(n);if(o<t){let l=new C;hh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends In{constructor(e=[],t=Bs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},As=class extends In{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends In{constructor(e,t,i=mi,s,r,a,o=$t,l=$t,c,h=Hi,u=1){if(h!==Hi&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends pi{constructor(e,t=mi,i=Bs,s,r,a=$t,o=$t,l,c=Hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dt=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function p(_,m,g,v,M,y,A,b,x,S,P){let w=y/x,D=A/S,U=y/2,k=A/2,I=b/2,B=x+1,X=S+1,G=0,re=0,H=new C;for(let Y=0;Y<X;Y++){let se=Y*D-k;for(let be=0;be<B;be++){let Be=be*w-U;H[_]=Be*v,H[m]=se*M,H[g]=I,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),u.push(be/x),u.push(1-Y/S),G+=1}}for(let Y=0;Y<S;Y++)for(let se=0;se<x;se++){let be=d+se+B*Y,Be=d+se+B*(Y+1),Z=d+(se+1)+B*(Y+1),de=d+(se+1)+B*Y;l.push(be,Be,de),l.push(Be,Z,de),re+=6}o.addGroup(f,re,P),f+=re,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rs=class n extends St{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nn=class n extends St{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=i/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function v(){let y=new C,A=new C,b=0,x=(t-e)/i;for(let S=0;S<=r;S++){let P=[],w=S/r,D=w*(t-e)+e;for(let U=0;U<=s;U++){let k=U/s,I=k*l+o,B=Math.sin(I),X=Math.cos(I);A.x=D*B,A.y=-w*i+m,A.z=D*X,u.push(A.x,A.y,A.z),y.set(B,x,X).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-w),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let w=_[P][S],D=_[P+1][S],U=_[P+1][S+1],k=_[P][S+1];(e>0||P!==0)&&(h.push(w,D,k),b+=3),(t>0||P!==r-1)&&(h.push(D,U,k),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let A=p,b=new ne,x=new C,S=0,P=y===!0?e:t,w=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),p++;let D=p;for(let U=0;U<=s;U++){let I=U/s*l+o,B=Math.cos(I),X=Math.sin(I);x.x=P*X,x.y=m*w,x.z=P*B,u.push(x.x,x.y,x.z),d.push(0,w,0),b.x=B*.5+.5,b.y=X*.5*w+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let k=A+U,I=D+U;y===!0?h.push(I,I+1,k):h.push(I+1,I,k),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ls=class n extends nn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ll=class n extends St{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new C,y=new C,A=new C;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],y),f(t[b+2],A),l(M,y,A,v)}function l(v,M,y,A){let b=A+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let P=v.clone().lerp(y,S/b),w=M.clone().lerp(y,S/b),D=b-S;for(let U=0;U<=D;U++)U===0&&S===b?x[S][U]=P:x[S][U]=P.clone().lerp(w,U/D)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let w=Math.floor(P/2);P%2===0?(d(x[S][w+1]),d(x[S+1][w]),d(x[S][w])):(d(x[S][w+1]),d(x[S+1][w+1]),d(x[S+1][w]))}}function c(v){let M=new C;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new C;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(y,1-A)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],A=a[v+4],b=Math.max(M,y,A),x=Math.min(M,y,A);b>.9&&x<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let v=new C,M=new C,y=new C,A=new C,b=new ne,x=new ne,S=new ne;for(let P=0,w=0;P<r.length;P+=9,w+=6){v.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),b.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),A.copy(v).add(M).add(y).divideScalar(3);let D=m(A);_(b,w+0,v,D),_(x,w+2,M,D),_(S,w+4,y,D)}}function _(v,M,y,A){A<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Fo=new C,Oo=new C,th=new C,Bo=new zi,pa=class extends St{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(rr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:m,c:g}=Bo;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Bo.getNormal(th),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let M=(v+1)%3,y=u[v],A=u[M],b=Bo[h[v]],x=Bo[h[M]],S=`${y}_${A}`,P=`${A}_${y}`,w=d.get(P);w?(th.dot(w.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),d.set(P,null)):d.has(S)||d.set(S,{index0:c[v],index1:c[M],normal:th.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:m}=p;Fo.fromBufferAttribute(o,_),Oo.fromBufferAttribute(o,m),f.push(Fo.x,Fo.y,Fo.z),f.push(Oo.x,Oo.y,Oo.z)}this.setAttribute("position",new Xe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ne:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],a=[],o=new C,l=new rt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Wn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cl=class extends gr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Gu=new C,Vu=new C,nh=new zh,ih=new zh,sh=new zh,_r=class extends Wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vu.subVectors(s[0],s[1]).add(s[0]),c=Vu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Gu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),nh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),ih.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),sh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ih.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(nh.calc(l),ih.calc(l),sh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Wp(n,e){let t=1-n;return t*t*e}function Xp(n,e){return 2*(1-n)*n*e}function qp(n,e){return n*n*e}function Qr(n,e,t,i){return Wp(n,e)+Xp(n,t)+qp(n,i)}function Yp(n,e){let t=1-n;return t*t*t*e}function Zp(n,e){let t=1-n;return 3*t*t*n*e}function Jp(n,e){return 3*(1-n)*n*n*e}function Kp(n,e){return n*n*n*e}function ea(n,e,t,i,s){return Yp(n,e)+Zp(n,t)+Jp(n,i)+Kp(n,s)}var ma=class extends Wn{constructor(e=new ne,t=new ne,i=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends Wn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Wn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Wn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Wn{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends Wn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Wu(o,l.x,c.x,h.x,u.x),Wu(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:_r,CubicBezierCurve:ma,CubicBezierCurve3:hl,EllipseCurve:gr,LineCurve:ga,LineCurve3:ul,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Cs,SplineCurve:xa}),fl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ps=class extends fl{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ga(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _a(this.currentPoint.clone(),new ne(e,t),new ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ma(this.currentPoint.clone(),new ne(e,t),new ne(i,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new xa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new gr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xr=class extends Ps{constructor(e){super(e),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ps().fromJSON(s))}return this}};function $p(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Od(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=nm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return va(r,a,t,o,l,c,0),a}function Od(n,e,t,i,s){let r;if(s===fm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Xu(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Xu(a/i|0,n[a],n[a+1],r);return r&&vr(r,r.next)&&(Ma(r),r=r.next),r}function Is(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(vr(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function va(n,e,t,i,s,r,a){if(!n)return;!a&&r&&om(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Qp(n,i,s,r):jp(n)){e.push(l.i,n.i,c.i),Ma(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=em(Is(n),e),va(n,e,t,i,s,r,2)):a===2&&tm(n,e,t,i,s,r):va(Is(n),e,t,i,s,r,1);break}}}function jp(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&$r(s,o,r,l,a,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qp(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),g=uh(f,p,e,t,i),v=uh(_,m,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&$r(o,h,l,u,c,d,M.x,M.y)&&Zt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&$r(o,h,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&$r(o,h,l,u,c,d,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&$r(o,h,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function em(n,e){let t=n;do{let i=t.prev,s=t.next.next;!vr(i,s)&&zd(i,t,t.next,s)&&ya(i,s)&&ya(s,i)&&(e.push(i.i,t.i,s.i),Ma(t),Ma(t.next),t=n=s),t=t.next}while(t!==n);return Is(t)}function tm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hm(a,o)){let l=kd(a,o);a=Is(a,a.next),l=Is(l,l.next),va(a,e,t,i,s,r,0),va(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function nm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Od(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(cm(c))}s.sort(im);for(let r=0;r<s.length;r++)t=sm(s[r],t);return t}function im(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function sm(n,e){let t=rm(n,e);if(!t)return e;let i=kd(t,n);return Is(i,i.next),Is(t,t.next)}function rm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(vr(n,t))return t;do{if(vr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Bd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ya(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&am(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function am(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function om(n,e,t,i){let s=n;do s.z===0&&(s.z=uh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lm(s)}function lm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function uh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function cm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Bd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function $r(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Bd(n,e,t,i,s,r,a,o)}function hm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!um(n,e)&&(ya(n,e)&&ya(e,n)&&dm(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||vr(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function vr(n,e){return n.x===e.x&&n.y===e.y}function zd(n,e,t,i){let s=ko(Zt(n,e,t)),r=ko(Zt(n,e,i)),a=ko(Zt(t,i,n)),o=ko(Zt(t,i,e));return!!(s!==r&&a!==o||s===0&&zo(n,t,e)||r===0&&zo(n,i,e)||a===0&&zo(t,n,i)||o===0&&zo(t,e,i))}function zo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ko(n){return n>0?1:n<0?-1:0}function um(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&zd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ya(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function dm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function kd(n,e){let t=dh(n.i,n.x,n.y),i=dh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Xu(n,e,t,i){let s=dh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var fh=class{static triangulate(e,t,i=2){return $p(e,t,i)}},Es=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];qu(e),Yu(i,e);let a=e.length;t.forEach(qu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Yu(i,t[l]);let o=fh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Yu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ds=class n extends St{constructor(e=new xr([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:pm,M,y=!1,A,b,x,S;if(g){M=g.getSpacedPoints(h),y=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,Q),b=new C,x=new C,S=new C}d||(m=0,f=0,p=0,_=0);let P=o.extractPoints(c),w=P.shape,D=P.holes;if(!Es.isClockWise(w)){w=w.reverse();for(let Q=0,_e=D.length;Q<_e;Q++){let fe=D[Q];Es.isClockWise(fe)&&(D[Q]=fe.reverse())}}function k(Q){let fe=10000000000000001e-36,Ae=Q[0];for(let pe=1;pe<=Q.length;pe++){let qe=pe%Q.length,De=Q[qe],tt=De.x-Ae.x,st=De.y-Ae.y,ot=tt*tt+st*st,L=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Ae.x),Math.abs(Ae.y)),Ft=fe*L*L;if(ot<=Ft){Q.splice(qe,1),pe--;continue}Ae=De}}k(w),D.forEach(k);let I=D.length,B=w;for(let Q=0;Q<I;Q++){let _e=D[Q];w=w.concat(_e)}function X(Q,_e,fe){return _e||Ke("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(_e,fe)}let G=w.length;function re(Q,_e,fe){let Ae,pe,qe,De=Q.x-_e.x,tt=Q.y-_e.y,st=fe.x-Q.x,ot=fe.y-Q.y,L=De*De+tt*tt,Ft=De*ot-tt*st;if(Math.abs(Ft)>Number.EPSILON){let $e=Math.sqrt(L),dt=Math.sqrt(st*st+ot*ot),ce=_e.x-tt/$e,mt=_e.y+De/$e,Ue=fe.x-ot/dt,Ve=fe.y+st/dt,R=((Ue-ce)*ot-(Ve-mt)*st)/(De*ot-tt*st);Ae=ce+De*R-Q.x,pe=mt+tt*R-Q.y;let E=Ae*Ae+pe*pe;if(E<=2)return new ne(Ae,pe);qe=Math.sqrt(E/2)}else{let $e=!1;De>Number.EPSILON?st>Number.EPSILON&&($e=!0):De<-Number.EPSILON?st<-Number.EPSILON&&($e=!0):Math.sign(tt)===Math.sign(ot)&&($e=!0),$e?(Ae=-tt,pe=De,qe=Math.sqrt(L)):(Ae=De,pe=tt,qe=Math.sqrt(L/2))}return new ne(Ae/qe,pe/qe)}let H=[];for(let Q=0,_e=B.length,fe=_e-1,Ae=Q+1;Q<_e;Q++,fe++,Ae++)fe===_e&&(fe=0),Ae===_e&&(Ae=0),H[Q]=re(B[Q],B[fe],B[Ae]);let Y=[],se,be=H.concat();for(let Q=0,_e=I;Q<_e;Q++){let fe=D[Q];se=[];for(let Ae=0,pe=fe.length,qe=pe-1,De=Ae+1;Ae<pe;Ae++,qe++,De++)qe===pe&&(qe=0),De===pe&&(De=0),se[Ae]=re(fe[Ae],fe[qe],fe[De]);Y.push(se),be=be.concat(se)}let Be;if(m===0)Be=Es.triangulateShape(B,D);else{let Q=[],_e=[];for(let fe=0;fe<m;fe++){let Ae=fe/m,pe=f*Math.cos(Ae*Math.PI/2),qe=p*Math.sin(Ae*Math.PI/2)+_;for(let De=0,tt=B.length;De<tt;De++){let st=X(B[De],H[De],qe);Ie(st.x,st.y,-pe),Ae===0&&Q.push(st)}for(let De=0,tt=I;De<tt;De++){let st=D[De];se=Y[De];let ot=[];for(let L=0,Ft=st.length;L<Ft;L++){let $e=X(st[L],se[L],qe);Ie($e.x,$e.y,-pe),Ae===0&&ot.push($e)}Ae===0&&_e.push(ot)}}Be=Es.triangulateShape(Q,_e)}let Z=Be.length,de=p+_;for(let Q=0;Q<G;Q++){let _e=d?X(w[Q],be[Q],de):w[Q];y?(x.copy(A.normals[0]).multiplyScalar(_e.x),b.copy(A.binormals[0]).multiplyScalar(_e.y),S.copy(M[0]).add(x).add(b),Ie(S.x,S.y,S.z)):Ie(_e.x,_e.y,0)}for(let Q=1;Q<=h;Q++)for(let _e=0;_e<G;_e++){let fe=d?X(w[_e],be[_e],de):w[_e];y?(x.copy(A.normals[Q]).multiplyScalar(fe.x),b.copy(A.binormals[Q]).multiplyScalar(fe.y),S.copy(M[Q]).add(x).add(b),Ie(S.x,S.y,S.z)):Ie(fe.x,fe.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let _e=Q/m,fe=f*Math.cos(_e*Math.PI/2),Ae=p*Math.sin(_e*Math.PI/2)+_;for(let pe=0,qe=B.length;pe<qe;pe++){let De=X(B[pe],H[pe],Ae);Ie(De.x,De.y,u+fe)}for(let pe=0,qe=D.length;pe<qe;pe++){let De=D[pe];se=Y[pe];for(let tt=0,st=De.length;tt<st;tt++){let ot=X(De[tt],se[tt],Ae);y?Ie(ot.x,ot.y+M[h-1].y,M[h-1].x+fe):Ie(ot.x,ot.y,u+fe)}}}Te(),Pe();function Te(){let Q=s.length/3;if(d){let _e=0,fe=G*_e;for(let Ae=0;Ae<Z;Ae++){let pe=Be[Ae];pt(pe[2]+fe,pe[1]+fe,pe[0]+fe)}_e=h+m*2,fe=G*_e;for(let Ae=0;Ae<Z;Ae++){let pe=Be[Ae];pt(pe[0]+fe,pe[1]+fe,pe[2]+fe)}}else{for(let _e=0;_e<Z;_e++){let fe=Be[_e];pt(fe[2],fe[1],fe[0])}for(let _e=0;_e<Z;_e++){let fe=Be[_e];pt(fe[0]+G*h,fe[1]+G*h,fe[2]+G*h)}}i.addGroup(Q,s.length/3-Q,0)}function Pe(){let Q=s.length/3,_e=0;ve(B,_e),_e+=B.length;for(let fe=0,Ae=D.length;fe<Ae;fe++){let pe=D[fe];ve(pe,_e),_e+=pe.length}i.addGroup(Q,s.length/3-Q,1)}function ve(Q,_e){let fe=Q.length;for(;--fe>=0;){let Ae=fe,pe=fe-1;pe<0&&(pe=Q.length-1);for(let qe=0,De=h+m*2;qe<De;qe++){let tt=G*qe,st=G*(qe+1),ot=_e+Ae+tt,L=_e+pe+tt,Ft=_e+pe+st,$e=_e+Ae+st;Ge(ot,L,Ft,$e)}}}function Ie(Q,_e,fe){l.push(Q),l.push(_e),l.push(fe)}function pt(Q,_e,fe){et(Q),et(_e),et(fe);let Ae=s.length/3,pe=v.generateTopUV(i,s,Ae-3,Ae-2,Ae-1);it(pe[0]),it(pe[1]),it(pe[2])}function Ge(Q,_e,fe,Ae){et(Q),et(_e),et(Ae),et(_e),et(fe),et(Ae);let pe=s.length/3,qe=v.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);it(qe[0]),it(qe[1]),it(qe[3]),it(qe[1]),it(qe[2]),it(qe[3])}function et(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function it(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return mm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dl[s.type]().fromJSON(s)),new n(i,e.options)}},pm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-u),new ne(d,1-p),new ne(_,1-g)]:[new ne(o,1-l),new ne(h,1-u),new ne(f,1-p),new ne(m,1-g)]}};function mm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yr=class n extends ll{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},cs=class n extends St{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new ne,f=new C,p=new C,_=new C,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let M=i+v*h*s,y=Math.sin(M),A=Math.cos(M);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let x=l[3*b+0]*y,S=l[3*b+1],P=l[3*b+0]*A;c.push(x,S,P)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,A=y,b=y+e.length,x=y+e.length+1,S=y+1;r.push(A,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Vi=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),A=v+1+c*(g+1),b=v+1+c*g;f.push(M,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wi=class n extends St{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new C,p=new ne;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let g=0;g<i;g++){let v=g+m,M=v,y=v+i+1,A=v+i+2,b=v+1;o.push(M,y,b),o.push(y,A,b)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gn=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let v=[],M=g/i,y=a+M*o,A=e*Math.cos(y),b=Math.sqrt(e*e-A*A),x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let P=S/t,w=s+P*r;u.x=-b*Math.cos(w),u.y=A,u.z=b*Math.sin(w),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(P+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let M=h[g][v+1],y=h[g][v],A=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(M,y,b),(g!==i-1||l<Math.PI)&&f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ei=class n extends St{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ls=class n extends St{constructor(e=new Cs(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new ne,h=new C,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),g()}function m(M){h=e.getPointAt(M/t,h);let y=a.normals[M],A=a.binormals[M];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*y.x+S*A.x,l.y=P*y.y+S*A.y,l.z=P*y.z+S*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let A=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),x=(s+1)*M+y,S=(s+1)*(M-1)+y;p.push(A,b,S),p.push(b,x,S)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Zu(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let s in i)e[s]=i[s]}return e}function Zu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var xn={clone:ks,merge:wn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mr=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ea=class extends fi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Sr=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ho(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends hs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=e,o=2*t-i;break;case ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,l=2*i-t;break;case ch:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+v*a[c+A]+M*a[l+A]+y*a[u+A];return r}},gl=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},_l=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends hs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],M=u[g+1],y=e*d+p*2,A=h[y],b=h[y+1],x=ym(i,t,v,A,s);r[p]=Hd(x,_,M,b,m)}return r}};function Hd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function vm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ym(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Hd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=vm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ho(e.settings)&&(i.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ho(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ho(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ju(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ku(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=el;var us=class extends Xn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ta;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="color";var yl=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};yl.prototype.ValueTypeName="number";var Ml=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ba=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Xn{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ta;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Xn{constructor(e,t,i,s){super(e,t,i,s)}};Sl.prototype.ValueTypeName="vector";var El=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new El,bl=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ta=class extends Er{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rh=new rt,$u=new C,ju=new C,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Go=new C,Vo=new Jt,yi=new C,Aa=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,Vo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Go,Vo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new C,Qu=new ne,ed=new ne,En=class extends Aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ed),t.subVectors(ed,Qu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ph=class extends wa{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},Ra=class extends Er{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xi=class extends Aa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends wa{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,Tr=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new En(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new En(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new En(ir,sr,e,t);o.layers=this.layers,this.add(o);let l=new En(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new En(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Tl=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ca=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Mm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Mm(){this._document.hidden===!1&&this.reset()}var Hh="\\[\\]\\.:\\/",Sm=new RegExp("["+Hh+"]","g"),Gh="[^"+Hh+"]",Em="[^"+Hh.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Tm=/(WCOD+)?/.source.replace("WCOD",Em),wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Rm=new RegExp("^"+bm+Tm+wm+Am+"$"),Cm=["material","materials","bones","map"],gh=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=gh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);var wr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _h=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Pa=class extends pr{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ne(i),s=new Ne(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=t;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let _=d===r?i:s;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let h=new St;h.setAttribute("position",new Xe(l,3)),h.setAttribute("color",new Xe(c,3));let u=new ws({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Ia=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vh(n,e,t,i){let s=Pm(i);switch(t){case Ch:return n*e;case Ll:return n*e/s.components*s.byteLength;case Nl:return n*e/s.components*s.byteLength;case gs:return n*e*2/s.components*s.byteLength;case Ul:return n*e*2/s.components*s.byteLength;case Ph:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case Fl:return n*e*4/s.components*s.byteLength;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:case kl:return Math.max(n,16)*Math.max(e,8)/4;case Ol:case zl:return Math.max(n,8)*Math.max(e,8)/2;case Hl:case Gl:case Wl:case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Xa:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oc:case lc:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hc:case uc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qa:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pm(n){switch(n){case Tn:case Th:return{byteLength:1,components:1};case Pr:case wh:case qt:return{byteLength:2,components:1};case Il:case Dl:return{byteLength:2,components:4};case mi:case Pl:case ri:return{byteLength:4,components:1};case Ah:case Rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function uf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Om(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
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
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform float backgroundBlurriness;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,e2=`#define LAMBERT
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
}`,t2=`#define MATCAP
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
}`,n2=`#define MATCAP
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
}`,i2=`#define NORMAL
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
}`,s2=`#define NORMAL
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
}`,r2=`#define PHONG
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
}`,a2=`#define PHONG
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
}`,o2=`#define STANDARD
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
}`,l2=`#define STANDARD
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
}`,c2=`#define TOON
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
}`,h2=`#define TOON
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
}`,u2=`uniform float size;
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
}`,d2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,p2=`uniform vec3 color;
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
}`,m2=`uniform float rotation;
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
}`,g2=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:km,alphamap_pars_fragment:Hm,alphatest_fragment:Gm,alphatest_pars_fragment:Vm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:Km,iridescence_fragment:$m,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:_0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:C0,envmap_vertex:v0,fog_vertex:y0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:E0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:T0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:D0,lights_phong_pars_fragment:L0,lights_physical_fragment:N0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:B0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:K0,morphcolor_vertex:$0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:eg,normal_fragment_begin:tg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:dg,premultiplied_alpha_fragment:fg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:Eg,skinning_pars_vertex:bg,skinning_vertex:Tg,skinnormal_vertex:wg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Pg,transmission_fragment:Ig,transmission_pars_fragment:Dg,uv_pars_fragment:Lg,uv_pars_vertex:Ng,uv_vertex:Ug,worldpos_vertex:Fg,background_vert:Og,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:kg,cube_vert:Hg,cube_frag:Gg,depth_vert:Vg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:Kg,meshbasic_vert:$g,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:e2,meshmatcap_vert:t2,meshmatcap_frag:n2,meshnormal_vert:i2,meshnormal_frag:s2,meshphong_vert:r2,meshphong_frag:a2,meshphysical_vert:o2,meshphysical_frag:l2,meshtoon_vert:c2,meshtoon_frag:h2,points_vert:u2,points_frag:d2,shadow_vert:f2,shadow_frag:p2,sprite_vert:m2,sprite_frag:g2},Re={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},wi={basic:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:wn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:wn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:wn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:wn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:wn([Re.points,Re.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:wn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:wn([Re.common,Re.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:wn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:wn([Re.sprite,Re.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:wn([Re.common,Re.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:wn([Re.lights,Re.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};wi.physical={uniforms:wn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var fc={r:0,b:0,g:0},_2=new rt,df=new Qe;df.set(-1,0,0,0,1,0,0,0,1);function x2(n,e,t,i,s,r){let a=new Ne(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(v){let M=!1,y=f(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new yt(new Dt(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:ks(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_2.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(df),c.material.toneMapped=ft.getTransfer(y.colorSpace)!==wt,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new yt(new Vi(2,2),new Pt({name:"BackgroundMaterial",uniforms:ks(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(fc,kh(n)),t.buffers.color.setClear(fc.r,fc.g,fc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:g}}function v2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,U,k,I,B){let X=!1,G=u(D,I,k,U);r!==G&&(r=G,c(r.object)),X=f(D,I,k,B),X&&p(D,I,k,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(D,U,k,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,U,k,I){let B=I.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let G=D.isInstancedMesh===!0?D.id:0,re=X[G];re===void 0&&(re={},X[G]=re);let H=re[k.id];H===void 0&&(H={},re[k.id]=H);let Y=H[B];return Y===void 0&&(Y=d(l()),H[B]=Y),Y}function d(D){let U=[],k=[],I=[];for(let B=0;B<t;B++)U[B]=0,k[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,U,k,I){let B=r.attributes,X=U.attributes,G=0,re=k.getAttributes();for(let H in re)if(re[H].location>=0){let se=B[H],be=X[H];if(be===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(be=D.instanceColor)),se===void 0||se.attribute!==be||be&&se.data!==be.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function p(D,U,k,I){let B={},X=U.attributes,G=0,re=k.getAttributes();for(let H in re)if(re[H].location>=0){let se=X[H];se===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(se=D.instanceColor));let be={};be.attribute=se,se&&se.data&&(be.data=se.data),B[H]=be,G++}r.attributes=B,r.attributesNum=G,r.index=I}function _(){let D=r.newAttributes;for(let U=0,k=D.length;U<k;U++)D[U]=0}function m(D){g(D,0)}function g(D,U){let k=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;k[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),B[D]!==U&&(n.vertexAttribDivisor(D,U),B[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let k=0,I=U.length;k<I;k++)U[k]!==D[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function M(D,U,k,I,B,X,G){G===!0?n.vertexAttribIPointer(D,U,k,B,X):n.vertexAttribPointer(D,U,k,I,B,X)}function y(D,U,k,I){_();let B=I.attributes,X=k.getAttributes(),G=U.defaultAttributeValues;for(let re in X){let H=X[re];if(H.location>=0){let Y=B[re];if(Y===void 0&&(re==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),re==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let se=Y.normalized,be=Y.itemSize,Be=e.get(Y);if(Be===void 0)continue;let Z=Be.buffer,de=Be.type,Te=Be.bytesPerElement,Pe=de===n.INT||de===n.UNSIGNED_INT||Y.gpuType===Pl;if(Y.isInterleavedBufferAttribute){let ve=Y.data,Ie=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,pt=Y.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ge=0;Ge<H.locationSize;Ge++)g(H.location+Ge,ve.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ge=0;Ge<H.locationSize;Ge++)m(H.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ge=0;Ge<H.locationSize;Ge++)M(H.location+Ge,be/H.locationSize,de,se,Ie*Te,(pt+be/H.locationSize*Ge)*Te,Pe)}else{if(Y.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)g(H.location+ve,Y.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ve=0;ve<H.locationSize;ve++)m(H.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<H.locationSize;ve++)M(H.location+ve,be/H.locationSize,de,se,be*Te,be/H.locationSize*ve*Te,Pe)}}else if(G!==void 0){let se=G[re];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(H.location,se);break;case 3:n.vertexAttrib3fv(H.location,se);break;case 4:n.vertexAttrib4fv(H.location,se);break;default:n.vertexAttrib1fv(H.location,se)}}}}v()}function A(){P();for(let D in i){let U=i[D];for(let k in U){let I=U[k];for(let B in I){let X=I[B];for(let G in X)h(X[G].object),delete X[G];delete I[B]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let k in U){let I=U[k];for(let B in I){let X=I[B];for(let G in X)h(X[G].object),delete X[G];delete I[B]}}delete i[D.id]}function x(D){for(let U in i){let k=i[U];for(let I in k){let B=k[I];if(B[D.id]===void 0)continue;let X=B[D.id];for(let G in X)h(X[G].object),delete X[G];delete B[D.id]}}}function S(D){for(let U in i){let k=i[U],I=D.isInstancedMesh===!0?D.id:0,B=k[I];if(B!==void 0){for(let X in B){let G=B[X];for(let re in G)h(G[re].object),delete G[re];delete B[X]}delete k[I],Object.keys(k).length===0&&delete i[U]}}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function y2(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==qn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==ri&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:b}}function S2(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Rn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,M,f);for(let A=0;A!==M;++A)y[A]=t[A];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ka=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:fn});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=Pn),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Vd=256,E2=3,b2=20,ff=256,pf=16,T2=3,w2=new C,A2=new Ne,Lr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new yt(new Dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=w2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(A2));let m=new Tr(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vd,Oh(e))}_fromTexture(e,t){e.mapping===Bs||e.mapping===Cr?this._setSize(e.image.length===0?Vd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Wd(e,!1,!1),i=Math.log2(e)-E2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bs||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R2(),this._integrationMaterial=C2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-T2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Wd(n,e,t){return new Ka(n,{minFilter:qi,generateMipmaps:e,type:qt,colorSpace:na,depthBuffer:t})}function $a(n,e,t){return new Pt({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:dn,blending:fn,depthTest:!1,depthWrite:!1})}function R2(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ff}u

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
	`)}function C2(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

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
	`)}function P2(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b2}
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
	`)}function Xd(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qd(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Al||f===Rl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ka(p.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Al||f===Rl,_=f===Bs||f===Cr;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Lr(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Lr(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Al?d.mapping=Bs:f===Rl&&(d.mapping=Cr),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function D2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&bs("WebGLRenderer: "+i+" extension not supported."),s}}}function L2(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?ca:la,y=new M(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,P=0;S<v;S+=3){let w=x[S+0],D=x[S+1],U=x[S+2];A[P++]=w,A[P++]=D,A[P++]=D,A[P++]=U,A[P++]=U,A[P++]=w}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,w=x+1,D=x+2;A[S++]=P,A[S++]=w,A[S++]=w,A[S++]=D,A[S++]=D,A[S++]=P}}y.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function N2(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function F2(n,e,t){let i=new WeakMap,s=new Bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*A*4*u),x=new ra(b,y,A,u);x.type=ri,x.needsUpdate=!0;let S=M*4;for(let w=0;w<u;w++){let D=m[w],U=g[w],k=v[w],I=y*A*4*w;for(let B=0;B<D.count;B++){let X=B*S;f===!0&&(s.fromBufferAttribute(D,B),b[I+X+0]=s.x,b[I+X+1]=s.y,b[I+X+2]=s.z,b[I+X+3]=0),p===!0&&(s.fromBufferAttribute(U,B),b[I+X+4]=s.x,b[I+X+5]=s.y,b[I+X+6]=s.z,b[I+X+7]=0),_===!0&&(s.fromBufferAttribute(k,B),b[I+X+8]=s.x,b[I+X+9]=s.y,b[I+X+10]=s.z,b[I+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ne(y,A)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function O2(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var B2={[Na]:"LINEAR_TONE_MAPPING",[Ua]:"REINHARD_TONE_MAPPING",[Fa]:"CINEON_TONE_MAPPING",[Os]:"ACES_FILMIC_TONE_MAPPING",[Ba]:"AGX_TONE_MAPPING",[za]:"NEUTRAL_TONE_MAPPING",[Oa]:"CUSTOM_TONE_MAPPING"};function z2(n,e,t,i,s,r){let a=new Nt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new St;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let u=new Mr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new yt(h,u),f=new Xi(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(A,b){a.setSize(A,b),o!==null&&o.setSize(A,b),l!==null&&l.setSize(A,b);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(A,b)}},this.setEffects=function(A){M=A,y=M.length>0&&M[0].isRenderPass===!0;let b=a.width,x=a.height;M.length>0&&o===null&&(o=new Nt(b,x,{type:qt,depthBuffer:!1,stencilBuffer:!1}),l=new Nt(b,x,{type:qt,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new pi(b,x),r===!0&&(c.format=gi,c.type=Yi)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){let w=M[P];w.setSize&&w.setSize(b,x),S&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(A,b){if(m||A.toneMapping===bi&&M.length===0)return!1;if(v=b,b!==null){let x=b.width,S=b.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return y===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=bi,!0},this.hasRenderPass=function(){return y},this.end=function(A,b){A.toneMapping=g,m=!0;let x=a,S=o;for(let P=0;P<M.length;P++){let w=M[P];w.enabled!==!1&&(w.render(A,S,x,b),w.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(p!==A.outputColorSpace||_!==A.toneMapping){p=A.outputColorSpace,_=A.toneMapping,u.defines={},ft.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");let P=B2[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var mf=new In,gf=new pi(1,1),_f=new da(1),xf=new ra,vf=new il,yf=new ua,Yd=[],Zd=[],Jd=new Float32Array(16),Kd=new Float32Array(9),$d=new Float32Array(4);function Nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yd[s];if(r===void 0&&(r=new Float32Array(s),Yd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gc(n,e){let t=Zd[e];t===void 0&&(t=new Int32Array(e),Zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function k2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function G2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function V2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function W2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;$d.set(i),n.uniformMatrix2fv(this.addr,!1,$d),rn(t,i)}}function X2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Kd.set(i),n.uniformMatrix3fv(this.addr,!1,Kd),rn(t,i)}}function q2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Jd.set(i),n.uniformMatrix4fv(this.addr,!1,Jd),rn(t,i)}}function Y2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function $2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function e1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function _c(n){return n.version===0&&(n.compareFunction=Lh,n.needsUpdate=!0),n}function t1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=_c(gf):r=mf,t.setTexture2D(e||r,s)}function n1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||vf,s)}function i1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_c(_f):r=yf,t.setTextureCube(e||r,s)}function s1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xf,s)}function r1(n){switch(n){case 5126:return k2;case 35664:return H2;case 35665:return G2;case 35666:return V2;case 35674:return W2;case 35675:return X2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return Z2;case 35668:case 35672:return J2;case 35669:case 35673:return K2;case 5125:return $2;case 36294:return j2;case 36295:return Q2;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}function a1(n,e){n.uniform1fv(this.addr,e)}function o1(n,e){let t=Nr(e,this.size,2);n.uniform2fv(this.addr,t)}function l1(n,e){let t=Nr(e,this.size,3);n.uniform3fv(this.addr,t)}function c1(n,e){let t=Nr(e,this.size,4);n.uniform4fv(this.addr,t)}function h1(n,e){let t=Nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function u1(n,e){let t=Nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function d1(n,e){let t=Nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function f1(n,e){n.uniform1iv(this.addr,e)}function p1(n,e){n.uniform2iv(this.addr,e)}function m1(n,e){n.uniform3iv(this.addr,e)}function g1(n,e){n.uniform4iv(this.addr,e)}function _1(n,e){n.uniform1uiv(this.addr,e)}function x1(n,e){n.uniform2uiv(this.addr,e)}function v1(n,e){n.uniform3uiv(this.addr,e)}function y1(n,e){n.uniform4uiv(this.addr,e)}function M1(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=_c(gf):a=mf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function S1(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vf,r[a])}function E1(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=_c(_f):a=yf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function b1(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xf,r[a])}function T1(n){switch(n){case 5126:return a1;case 35664:return o1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return _1;case 36294:return x1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return b1}}var qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=r1(t.type)}},Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T1(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function jd(n,e){n.seq.push(e),n.map[e.id]=e}function w1(n,e,t){let i=n.name,s=i.length;for(Wh.lastIndex=0;;){let r=Wh.exec(i),a=Wh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jd(t,c===void 0?new qh(o,n,e):new Yh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Zh(o),jd(t,u)),t=u}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);w1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Qd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var A1=37297,R1=0;function C1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ef=new Qe;function P1(n){ft._getMatrix(ef,ft.workingColorSpace,n);let e=`mat3( ${ef.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+C1(n.getShaderSource(e),o)}else return r}function I1(n,e){let t=P1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D1={[Na]:"Linear",[Ua]:"Reinhard",[Fa]:"Cineon",[Os]:"ACESFilmic",[Ba]:"AgX",[za]:"Neutral",[Oa]:"Custom"};function L1(n,e){let t=D1[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new C;function N1(){ft.getLuminanceCoefficients(pc);let n=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function F1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function O1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ja(n){return n!==""}function nf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(B1,z1)}function z1(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jh(t)}var k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(n){return n.replace(k1,H1)}function H1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function af(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var G1={[Ns]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function V1(n){return G1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W1={[Cr]:"ENVMAP_MODE_REFRACTION"};function X1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q1={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[xd]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function Y1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":q1[n.combine]||"ENVMAP_BLENDING_NONE"}function Z1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=V1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X1(t),u=Y1(t),d=U1(t),f=F1(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(_=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ut.tonemapping_pars_fragment:"",t.toneMapping!==bi?L1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,I1("linearToOutputTexel",t.outputColorSpace),N1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),a=Jh(a),a=nf(a,t),a=sf(a,t),o=Jh(o),o=nf(o,t),o=sf(o,t),a=rf(a),o=rf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,M=g+m+o,y=Qd(s,s.VERTEX_SHADER,v),A=Qd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(w){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(A)||"",I=D.trim(),B=U.trim(),X=k.trim(),G=!0,re=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,A);else{let H=tf(s,y,"vertex"),Y=tf(s,A,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+H+`
`+Y)}else I!==""?Ye("WebGLProgram: Program Info Log:",I):(B===""||X==="")&&(re=!1);re&&(w.diagnostics={runnable:G,programLog:I,vertexShader:{log:B,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(A),x=new Dr(s,p),S=O1(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,A1)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var J1=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $h(e),t.set(e,i)),i}},$h=class{constructor(e){this.id=J1++,this.code=e,this.usedTimes=0}};function K1(n){return n===gs||n===Xa||n===qa}function $1(n,e,t,i,s,r){let a=new aa,o=new Kh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,w,D,U){let k=w.fog,I=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||B,X),re=d[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=Y!==void 0?Y.length:0,be=0;I.morphAttributes.position!==void 0&&(be=1),I.morphAttributes.normal!==void 0&&(be=2),I.morphAttributes.color!==void 0&&(be=3);let Be,Z,de,Te;if(re){let we=wi[re];Be=we.vertexShader,Z=we.fragmentShader}else{Be=x.vertexShader,Z=x.fragmentShader;let we=o.getVertexShaderStage(x),Tt=o.getFragmentShaderStage(x);o.update(x,we,Tt),de=we.id,Te=Tt.id}let Pe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,Ge=!!x.map,et=!!x.matcap,it=!!G,Q=it&&G.isPMREMTexture===!0,_e=!!x.aoMap,fe=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,qe=!!x.displacementMap,De=!!x.emissiveMap,tt=!!x.metalnessMap,st=!!x.roughnessMap,ot=x.anisotropy>0,L=x.clearcoat>0,Ft=x.diffuseRoughness>0,$e=x.dispersion>0,dt=x.retroreflectivity>0,ce=x.iridescence>0,mt=x.sheen>0,Ue=x.transmission>0,Ve=ot&&!!x.anisotropyMap,R=L&&!!x.clearcoatMap,E=L&&!!x.clearcoatNormalMap,z=L&&!!x.clearcoatRoughnessMap,le=Ft&&!!x.diffuseRoughnessMap,ee=ce&&!!x.iridescenceMap,oe=ce&&!!x.iridescenceThicknessMap,ge=mt&&!!x.sheenColorMap,K=mt&&!!x.sheenRoughnessMap,te=!!x.specularMap,me=!!x.specularColorMap,N=!!x.specularIntensityMap,ie=Ue&&!!x.transmissionMap,$=Ue&&!!x.thicknessMap,Me=!!x.gradientMap,xe=!!x.alphaMap,ye=x.alphaTest>0,He=!!x.alphaHash,lt=!!x.extensions,ue=bi;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ue=n.toneMapping);let We=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ze={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:Z,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ge,matcap:et,envMap:it,envMapMode:it&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?We.length-1:null,envMapSize:Q?We[0].width:null,aoMap:_e,lightMap:fe,bumpMap:Ae,normalMap:pe,displacementMap:qe,emissiveMap:De,normalMapObjectSpace:pe&&x.normalMapType===Sd,normalMapTangentSpace:pe&&x.normalMapType===Ya,packedNormalMap:pe&&x.normalMapType===Ya&&K1(x.normalMap.format),metalnessMap:tt,roughnessMap:st,anisotropy:ot,anisotropyMap:Ve,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:Ft,diffuseRoughnessMap:le,dispersion:$e,retroreflection:dt,iridescence:ce,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:mt,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:te,specularColorMap:me,specularIntensityMap:N,transmission:Ue,transmissionMap:ie,thicknessMap:$,gradientMap:Me,opaque:x.transparent===!1&&x.blending===Rr&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:ye,alphaHash:He,combine:x.combine,mapUv:Ge&&f(x.map.channel),aoMapUv:_e&&f(x.aoMap.channel),lightMapUv:fe&&f(x.lightMap.channel),bumpMapUv:Ae&&f(x.bumpMap.channel),normalMapUv:pe&&f(x.normalMap.channel),displacementMapUv:qe&&f(x.displacementMap.channel),emissiveMapUv:De&&f(x.emissiveMap.channel),metalnessMapUv:tt&&f(x.metalnessMap.channel),roughnessMapUv:st&&f(x.roughnessMap.channel),anisotropyMapUv:Ve&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:me&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:ie&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:xe&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(pe||ot),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ge||xe),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ge&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=d[x.type],P;if(S){let w=wi[S];P=xn.clone(w.uniforms)}else P=x.uniforms;return P}function M(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Z1(n,S,x,s),c.push(P),h.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function j1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Q1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function of(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,_,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(d,f,p,_,m,g){let v=o(d,f,p,_,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||Q1),i.length>1&&i.sort(f||of),s.length>1&&s.sort(f||of)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function e_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new lf,n.set(i,[a])):s>=r.length?(a=new lf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function t_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ne};break;case"SpotLight":t={position:new C,direction:new C,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function n_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var i_=0;function s_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r_(n){let e=new t_,t=n_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new rt,a=new rt;function o(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,A=0,b=0,x=0,S=0,P=0,w=0;c.sort(s_);for(let U=0,k=c.length;U<k;U++){let I=c[U],B=I.color,X=I.intensity,G=I.distance,re=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===gs?re=I.shadow.map.texture:re=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*X,u+=B.g*X,d+=B.b*X;else if(I.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(I.sh.coefficients[H],X);w++}else if(I.isSunLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,se=t.get(I);se.shadowIntensity=Y.intensity,se.shadowBias=Y.bias,se.shadowNormalBias=Y.normalBias,se.shadowRadius=Y.radius,se.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=se,i.sunShadowMap[p]=re;let be=Y.getViewportCount();for(let Be=0;Be<be;Be++)i.sunShadowMatrix[_+Be]=Y.getMatrix(Be),i.sunShadowCascade[_+Be]=Y._cascadeData[Be];_+=be,p++}i.sun[f]=H,f++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,se=t.get(I);se.shadowIntensity=Y.intensity,se.shadowBias=Y.bias,se.shadowNormalBias=Y.normalBias,se.shadowRadius=Y.radius,se.shadowMapSize=Y.mapSize,i.directionalShadow[m]=se,i.directionalShadowMap[m]=re,i.directionalShadowMatrix[m]=I.shadow.matrix,A++}i.directional[m]=H,m++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(B).multiplyScalar(X),H.distance=G,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,i.spot[v]=H;let Y=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,Y.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[v]=Y.matrix,I.castShadow){let se=t.get(I);se.shadowIntensity=Y.intensity,se.shadowBias=Y.bias,se.shadowNormalBias=Y.normalBias,se.shadowRadius=Y.radius,se.shadowMapSize=Y.mapSize,i.spotShadow[v]=se,i.spotShadowMap[v]=re,x++}v++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(B).multiplyScalar(X),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=H,M++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let Y=I.shadow,se=t.get(I);se.shadowIntensity=Y.intensity,se.shadowBias=Y.bias,se.shadowNormalBias=Y.normalBias,se.shadowRadius=Y.radius,se.shadowMapSize=Y.mapSize,se.shadowCameraNear=Y.camera.near,se.shadowCameraFar=Y.camera.far,i.pointShadow[g]=se,i.pointShadowMap[g]=re,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(X),H.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[y]=H,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==p||D.numDirectionalShadows!==A||D.numPointShadows!==b||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=w,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=p,D.numDirectionalShadows=A,D.numPointShadows=b,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=w,i.version=i_++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(y.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function cf(n){let e=new r_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function a_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cf(n),e.set(s,[o])):r>=a.length?(o=new cf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],h_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],hf=new rt,Za=new C,Xh=new C;function u_(n,e,t){let i=new os,s=new ne,r=new ne,a=new Bt,o=new Sr,l=new pl,c={},h=t.maxTextureSize,u={[ms]:dn,[dn]:ms,[_n]:_n},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new yt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let g=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===id&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let P=n.getRenderTarget(),w=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(fn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=b.length;I<B;I++){let X=b[I],G=X.shadow;if(G===void 0){Ye("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let re=G.getFrameExtents();s.multiply(re),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,G.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ar){if(X.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Nt(s.x,s.y,{format:gs,type:qt,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new pi(s.x,s.y,ri),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Hi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=$t,G.map.depthTexture.magFilter=$t}else X.isPointLight?(G.map=new Ka(s.x),G.map.depthTexture=new da(s.x,mi)):(G.map=new Nt(s.x,s.y),G.map.depthTexture=new pi(s.x,s.y,mi)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Hi,this.type===Ns?(G.map.depthTexture.compareFunction=H?Dh:Ih,G.map.depthTexture.minFilter=Pn,G.map.depthTexture.magFilter=Pn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=$t,G.map.depthTexture.magFilter=$t);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,S);let se=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let be=0;be<Y;be++){let Be=G.getCamera(be);if(X.isPointLight){let Z=G.camera,de=G.matrix,Te=X.distance||Z.far;Te!==Z.far&&(Z.far=Te,Z.updateProjectionMatrix()),Za.setFromMatrixPosition(X.matrixWorld),Z.position.copy(Za),Xh.copy(Z.position),Xh.add(c_[be]),Z.up.copy(h_[be]),Z.lookAt(Xh),Z.updateMatrixWorld(),de.makeTranslation(-Za.x,-Za.y,-Za.z),hf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hf,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,be),n.clear();else{be===0&&(n.setRenderTarget(G.map),n.clear());let Z=G.getViewport(be);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=G.getFrustum(be),y(x,S,Be,X,se,this.type)}G.isPointLightShadow!==!0&&this.type===Ar&&v(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,w,D)};function v(b,x){let S=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Nt(s.x,s.y,{format:gs,type:qt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,S,f,_,null)}function M(b,x,S,P){let w=null,D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)w=D;else if(w=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=w.uuid,k=x.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let B=I[k];B===void 0&&(B=w.clone(),I[k]=B,x.addEventListener("dispose",A)),w=B}if(w.visible=x.visible,w.wireframe=x.wireframe,P===Ar?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=n.properties.get(w);U.light=S}return w}function y(b,x,S,P,w,D){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Ar)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let I=e.update(b),B=b.material;if(Array.isArray(B)){let X=I.groups;for(let G=0,re=X.length;G<re;G++){let H=X[G],Y=B[H.materialIndex];if(Y&&Y.visible){let se=M(b,Y,P,D);b.onBeforeShadow(n,b,x,S,I,se,H),n.renderBufferDirect(S,null,I,se,b,H),b.onAfterShadow(n,b,x,S,I,se,H)}}}else if(B.visible){let X=M(b,B,P,D);b.onBeforeShadow(n,b,x,S,I,X,null),n.renderBufferDirect(S,null,I,X,b,null),b.onAfterShadow(n,b,x,S,I,X,null)}}let k=b.children;for(let I=0,B=k.length;I<B;I++)y(k[I],x,S,P,w,D)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let P=c[S],w=b.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function d_(n,e){function t(){let N=!1,ie=new Bt,$=null,Me=new Bt(0,0,0,0);return{setMask:function(xe){$!==xe&&!N&&(n.colorMask(xe,xe,xe,xe),$=xe)},setLocked:function(xe){N=xe},setClear:function(xe,ye,He,lt,ue){ue===!0&&(xe*=lt,ye*=lt,He*=lt),ie.set(xe,ye,He,lt),Me.equals(ie)===!1&&(n.clearColor(xe,ye,He,lt),Me.copy(ie))},reset:function(){N=!1,$=null,Me.set(-1,0,0,0)}}}function i(){let N=!1,ie=!1,$=null,Me=null,xe=null;return{setReversed:function(ye){if(ie!==ye){let He=e.get("EXT_clip_control");ye?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ie=ye;let lt=xe;xe=null,this.setClear(lt)}},getReversed:function(){return ie},setTest:function(ye){ye?ve(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(ye){$!==ye&&!N&&(n.depthMask(ye),$=ye)},setFunc:function(ye){if(ie&&(ye=Ld[ye]),Me!==ye){switch(ye){case qo:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case Zo:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case Jo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case $o:n.depthFunc(n.GREATER);break;case jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ye}},setLocked:function(ye){N=ye},setClear:function(ye){xe!==ye&&(xe=ye,ie&&(ye=1-ye),n.clearDepth(ye))},reset:function(){N=!1,$=null,Me=null,xe=null,ie=!1}}}function s(){let N=!1,ie=null,$=null,Me=null,xe=null,ye=null,He=null,lt=null,ue=null;return{setTest:function(We){N||(We?ve(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(We){ie!==We&&!N&&(n.stencilMask(We),ie=We)},setFunc:function(We,Ze,we){($!==We||Me!==Ze||xe!==we)&&(n.stencilFunc(We,Ze,we),$=We,Me=Ze,xe=we)},setOp:function(We,Ze,we){(ye!==We||He!==Ze||lt!==we)&&(n.stencilOp(We,Ze,we),ye=We,He=Ze,lt=we)},setLocked:function(We){N=We},setClear:function(We){ue!==We&&(n.clearStencil(We),ue=We)},reset:function(){N=!1,ie=null,$=null,Me=null,xe=null,ye=null,He=null,lt=null,ue=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,A=null,b=null,x=null,S=new Ne(0,0,0),P=0,w=!1,D=null,U=null,k=null,I=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,re=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=re>=1):H.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=re>=2);let Y=null,se={},be=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),Z=new Bt().fromArray(be),de=new Bt().fromArray(Be);function Te(N,ie,$,Me){let xe=new Uint8Array(4),ye=n.createTexture();n.bindTexture(N,ye),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<$;He++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ie+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ye}let Pe={};Pe[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(or),Ae(!1),pe(xh),ve(n.CULL_FACE),_e(fn);function ve(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ie(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function pt(N,ie){return d[N]!==ie?(n.bindFramebuffer(N,ie),d[N]=ie,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ie),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ge(N,ie){let $=p,Me=!1;if(N){$=f.get(ie),$===void 0&&($=[],f.set(ie,$));let xe=N.textures;if($.length!==xe.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,He=xe.length;ye<He;ye++)$[ye]=n.COLOR_ATTACHMENT0+ye;$.length=xe.length,Me=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,Me=!0);Me&&n.drawBuffers($)}function et(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let it={[si]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[rd]:n.FUNC_REVERSE_SUBTRACT};it[ad]=n.MIN,it[od]=n.MAX;let Q={[Fs]:n.ZERO,[ld]:n.ONE,[cd]:n.SRC_COLOR,[Mh]:n.SRC_ALPHA,[fd]:n.SRC_ALPHA_SATURATE,[La]:n.DST_COLOR,[Da]:n.DST_ALPHA,[hd]:n.ONE_MINUS_SRC_COLOR,[Sh]:n.ONE_MINUS_SRC_ALPHA,[dd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[pd]:n.CONSTANT_COLOR,[md]:n.ONE_MINUS_CONSTANT_COLOR,[gd]:n.CONSTANT_ALPHA,[_d]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(N,ie,$,Me,xe,ye,He,lt,ue,We){if(N===fn){m===!0&&(Ie(n.BLEND),m=!1);return}if(m===!1&&(ve(n.BLEND),m=!0),N!==wl){if(N!==g||We!==w){if((v!==si||A!==si)&&(n.blendEquation(n.FUNC_ADD),v=si,A=si),We)switch(N){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFunc(n.ONE,n.ONE);break;case vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",N);break}else switch(N){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",N);break}M=null,y=null,b=null,x=null,S.set(0,0,0),P=0,g=N,w=We}return}xe=xe||ie,ye=ye||$,He=He||Me,(ie!==v||xe!==A)&&(n.blendEquationSeparate(it[ie],it[xe]),v=ie,A=xe),($!==M||Me!==y||ye!==b||He!==x)&&(n.blendFuncSeparate(Q[$],Q[Me],Q[ye],Q[He]),M=$,y=Me,b=ye,x=He),(lt.equals(S)===!1||ue!==P)&&(n.blendColor(lt.r,lt.g,lt.b,ue),S.copy(lt),P=ue),g=N,w=!1}function fe(N,ie){N.side===_n?Ie(n.CULL_FACE):ve(n.CULL_FACE);let $=N.side===dn;ie&&($=!$),Ae($),N.blending===Rr&&N.transparent===!1?_e(fn):_e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Me=N.stencilWrite;o.setTest(Me),Me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),De(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function pe(N){N!==td?(ve(n.CULL_FACE),N!==U&&(N===xh?n.cullFace(n.BACK):N===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),U=N}function qe(N){N!==k&&(G&&n.lineWidth(N),k=N)}function De(N,ie,$){N?(ve(n.POLYGON_OFFSET_FILL),(I!==ie||B!==$)&&(I=ie,B=$,a.getReversed()&&(ie=-ie,$=-$),n.polygonOffset(ie,$))):Ie(n.POLYGON_OFFSET_FILL)}function tt(N){N?ve(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function st(N){N===void 0&&(N=n.TEXTURE0+X-1),Y!==N&&(n.activeTexture(N),Y=N)}function ot(N,ie,$){$===void 0&&(Y===null?$=n.TEXTURE0+X-1:$=Y);let Me=se[$];Me===void 0&&(Me={type:void 0,texture:void 0},se[$]=Me),(Me.type!==N||Me.texture!==ie)&&(Y!==$&&(n.activeTexture($),Y=$),n.bindTexture(N,ie||Pe[N]),Me.type=N,Me.texture=ie)}function L(){let N=se[Y];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ft(){try{n.compressedTexImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function dt(){try{n.texSubImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function ce(){try{n.texSubImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function Ve(){try{n.texStorage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function R(){try{n.texStorage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function E(){try{n.texImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function z(){try{n.texImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function le(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function ee(N,ie){u[N]!==ie&&(n.pixelStorei(N,ie),u[N]=ie)}function oe(N){Z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function ge(N){de.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function K(N,ie){let $=c.get(ie);$===void 0&&($=new WeakMap,c.set(ie,$));let Me=$.get(N);Me===void 0&&(Me=n.getUniformBlockIndex(ie,N.name),n.uniformBlockBinding(ie,Me,Me),$.set(N,Me))}function te(N,ie,$){let xe=c.get(ie).get(N);l[xe]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,$),l[xe]=$)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,se={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,A=null,b=null,x=null,S=new Ne(0,0,0),P=0,w=!1,D=null,U=null,k=null,I=null,B=null,Z.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ie,bindFramebuffer:pt,drawBuffers:Ge,useProgram:et,setBlending:_e,setMaterial:fe,setFlipSided:Ae,setCullFace:pe,setLineWidth:qe,setPolygonOffset:De,setScissorTest:tt,activeTexture:st,bindTexture:ot,unbindTexture:L,compressedTexImage2D:Ft,compressedTexImage3D:$e,texImage2D:E,texImage3D:z,pixelStorei:ee,getParameter:le,updateUBOMapping:K,uniformBlockBinding:te,texStorage2D:Ve,texStorage3D:R,texSubImage2D:dt,texSubImage3D:ce,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ue,scissor:oe,viewport:ge,reset:me}}function f_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):sa("canvas")}function v(R,E,z){let le=1,ee=Ve(R);if((ee.width>z||ee.height>z)&&(le=z/Math.max(ee.width,ee.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let oe=Math.floor(le*ee.width),ge=Math.floor(le*ee.height);d===void 0&&(d=g(oe,ge));let K=E?g(oe,ge):d;return K.width=oe,K.height=ge,K.getContext("2d").drawImage(R,0,0,oe,ge),Ye("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+ge+")."),K}else return"data"in R&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,E,z,le,ee,oe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;le&&(ge=e.get("EXT_texture_norm16"),ge||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8),z===n.UNSIGNED_SHORT&&ge&&(K=ge.R16_EXT),z===n.SHORT&&ge&&(K=ge.R16_SNORM_EXT)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),E===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8),z===n.UNSIGNED_SHORT&&ge&&(K=ge.RG16_EXT),z===n.SHORT&&ge&&(K=ge.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_SHORT&&ge&&(K=ge.RGB16_EXT),z===n.SHORT&&ge&&(K=ge.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),E===n.RGBA){let te=oe?ia:ft.getTransfer(ee);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=te===wt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ge&&(K=ge.RGBA16_EXT),z===n.SHORT&&ge&&(K=ge.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,E){let z;return R?E===null||E===mi||E===Yi?z=n.DEPTH24_STENCIL8:E===ri?z=n.DEPTH32F_STENCIL8:E===Pr&&(z=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===mi||E===Yi?z=n.DEPTH_COMPONENT24:E===ri?z=n.DEPTH_COMPONENT32F:E===Pr&&(z=n.DEPTH_COMPONENT16),z}function S(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==Pn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){let E=new WeakRef(R);i.get(R).__ref=E,p.add(E),_.register(R,E,E)}function w(R){let E=i.get(R).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function D(R){k(R.target)}function U(R){I(R.target)}function k(R){R.removeEventListener("dispose",D),w(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",U),w(R),re(R)}function B(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):k(E))}p.clear(),u.clear()}function X(R){let E=i.get(R);if(E.__webglInit===void 0)return;let z=R.source,le=f.get(z);if(le){let ee=le[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&G(R),Object.keys(le).length===0&&f.delete(z)}i.remove(R)}function G(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let z=R.source,le=f.get(z);delete le[E.__cacheKey],a.memory.textures--}function re(R){let E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&k(z),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let oe=0;oe<E.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[ee]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let le=R.textures;for(let ee=0,oe=le.length;ee<oe;ee++){let ge=i.get(le[ee]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(le[ee])}i.remove(R)}let H=0;function Y(){H=0}function se(){return H}function be(R){H=R}function Be(){let R=H;return R>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function Z(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function de(R,E){let z=i.get(R);if(R.isVideoTexture&&mt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let le=R.image;if(le===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(z,R,E);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function Te(R,E){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){fe(z,R,E);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function Pe(R,E){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){fe(z,R,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function ve(R,E){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Ae(z,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}let Ie={[ti]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Qo]:n.MIRRORED_REPEAT},pt={[$t]:n.NEAREST,[yd]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Cl]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},Ge={[bd]:n.NEVER,[Lh]:n.ALWAYS,[Td]:n.LESS,[Ih]:n.LEQUAL,[wd]:n.EQUAL,[Dh]:n.GEQUAL,[Ad]:n.GREATER,[Rd]:n.NOTEQUAL};function et(R,E){if(E.type===ri&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Pn||E.magFilter===Cl||E.magFilter===ka||E.magFilter===qi||E.minFilter===Pn||E.minFilter===Cl||E.minFilter===ka||E.minFilter===qi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ie[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ie[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ie[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pt[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pt[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ge[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$t||E.minFilter!==ka&&E.minFilter!==qi||E.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function it(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",D),P(E));let le=E.source,ee=f.get(le);ee===void 0&&(ee={},f.set(le,ee));let oe=Z(E);if(oe!==R.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[oe].usedTimes++;let ge=ee[R.__cacheKey];ge!==void 0&&(ee[R.__cacheKey].usedTimes--,ge.usedTimes===0&&G(E)),R.__cacheKey=oe,R.__webglTexture=ee[oe].texture}return z}function Q(R,E,z){return Math.floor(Math.floor(R/z)/E)}function _e(R,E,z,le){let oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,le,E.data);else{oe.sort((N,ie)=>N.start-ie.start);let ge=0;for(let N=1;N<oe.length;N++){let ie=oe[ge],$=oe[N],Me=ie.start+ie.count,xe=Q($.start,E.width,4),ye=Q(ie.start,E.width,4);$.start<=Me+1&&xe===ye&&Q($.start+$.count-1,E.width,4)===xe?ie.count=Math.max(ie.count,$.start+$.count-ie.start):(++ge,oe[ge]=$)}oe.length=ge+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let N=0,ie=oe.length;N<ie;N++){let $=oe[N],Me=Math.floor($.start/4),xe=Math.ceil($.count/4),ye=Me%E.width,He=Math.floor(Me/E.width),lt=xe,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,He),t.texSubImage2D(n.TEXTURE_2D,0,ye,He,lt,ue,z,le,E.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function fe(R,E,z){let le=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=n.TEXTURE_3D);let ee=it(R,E),oe=E.source;t.bindTexture(le,R.__webglTexture,n.TEXTURE0+z);let ge=i.get(oe);if(oe.version!==ge.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ue=ft.getPrimaries(ft.workingColorSpace),We=E.colorSpace===_i?null:ft.getPrimaries(E.colorSpace),Ze=E.colorSpace===_i||ue===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let te=v(E.image,!1,s.maxTextureSize);te=Ue(E,te);let me=r.convert(E.format,E.colorSpace),N=r.convert(E.type),ie=b(E.internalFormat,me,N,E.normalized,E.colorSpace,E.isVideoTexture);et(le,E);let $,Me=E.mipmaps,xe=E.isVideoTexture!==!0,ye=ge.__version===void 0||ee===!0,He=oe.dataReady,lt=S(E,te);if(E.isDepthTexture)ie=x(E.format===gi,E.type),ye&&(xe?t.texStorage2D(n.TEXTURE_2D,1,ie,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ie,te.width,te.height,0,me,N,null));else if(E.isDataTexture)if(Me.length>0){xe&&ye&&t.texStorage2D(n.TEXTURE_2D,lt,ie,Me[0].width,Me[0].height);for(let ue=0,We=Me.length;ue<We;ue++)$=Me[ue],xe?He&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,$.width,$.height,me,N,$.data):t.texImage2D(n.TEXTURE_2D,ue,ie,$.width,$.height,0,me,N,$.data);E.generateMipmaps=!1}else xe?(ye&&t.texStorage2D(n.TEXTURE_2D,lt,ie,te.width,te.height),He&&_e(E,te,me,N)):t.texImage2D(n.TEXTURE_2D,0,ie,te.width,te.height,0,me,N,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){xe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,ie,Me[0].width,Me[0].height,te.depth);for(let ue=0,We=Me.length;ue<We;ue++)if($=Me[ue],E.format!==qn)if(me!==null)if(xe){if(He)if(E.layerUpdates.size>0){let Ze=Vh($.width,$.height,E.format,E.type);for(let we of E.layerUpdates){let Tt=$.data.subarray(we*Ze/$.data.BYTES_PER_ELEMENT,(we+1)*Ze/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,we,$.width,$.height,1,me,Tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,$.width,$.height,te.depth,me,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,ie,$.width,$.height,te.depth,0,$.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,$.width,$.height,te.depth,me,N,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,ie,$.width,$.height,te.depth,0,me,N,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{xe&&ye&&t.texStorage2D(n.TEXTURE_2D,lt,ie,Me[0].width,Me[0].height);for(let ue=0,We=Me.length;ue<We;ue++)$=Me[ue],E.format!==qn?me!==null?xe?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,$.width,$.height,me,$.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,ie,$.width,$.height,0,$.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?He&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,$.width,$.height,me,N,$.data):t.texImage2D(n.TEXTURE_2D,ue,ie,$.width,$.height,0,me,N,$.data)}else if(E.isDataArrayTexture)if(xe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,ie,te.width,te.height,te.depth),He)if(E.layerUpdates.size>0){let ue=Vh(te.width,te.height,E.format,E.type);for(let We of E.layerUpdates){let Ze=te.data.subarray(We*ue/te.data.BYTES_PER_ELEMENT,(We+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,te.width,te.height,1,me,N,Ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,N,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,te.width,te.height,te.depth,0,me,N,te.data);else if(E.isData3DTexture)xe?(ye&&t.texStorage3D(n.TEXTURE_3D,lt,ie,te.width,te.height,te.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,N,te.data)):t.texImage3D(n.TEXTURE_3D,0,ie,te.width,te.height,te.depth,0,me,N,te.data);else if(E.isFramebufferTexture){if(ye)if(xe)t.texStorage2D(n.TEXTURE_2D,lt,ie,te.width,te.height);else{let ue=te.width,We=te.height;for(let Ze=0;Ze<lt;Ze++)t.texImage2D(n.TEXTURE_2D,Ze,ie,ue,We,0,me,N,null),ue>>=1,We>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),te.parentNode!==ue){ue.appendChild(te),u.add(E),ue.onpaint=We=>{let Ze=We.changedElements;for(let we of u)Ze.includes(we.image)&&(we.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let Ze=n.RGBA,we=n.RGBA,Tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ze,we,Tt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Me.length>0){if(xe&&ye){let ue=Ve(Me[0]);t.texStorage2D(n.TEXTURE_2D,lt,ie,ue.width,ue.height)}for(let ue=0,We=Me.length;ue<We;ue++)$=Me[ue],xe?He&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,me,N,$):t.texImage2D(n.TEXTURE_2D,ue,ie,me,N,$);E.generateMipmaps=!1}else if(xe){if(ye){let ue=Ve(te);t.texStorage2D(n.TEXTURE_2D,lt,ie,ue.width,ue.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,N,te)}else t.texImage2D(n.TEXTURE_2D,0,ie,me,N,te);M(E)&&E.mipmapsAutoUpdate===!0&&y(le),ge.__version=oe.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ae(R,E,z){if(E.image.length!==6)return;let le=it(R,E),ee=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let oe=i.get(ee);if(ee.version!==oe.__version||le===!0){t.activeTexture(n.TEXTURE0+z);let ge=ft.getPrimaries(ft.workingColorSpace),K=E.colorSpace===_i?null:ft.getPrimaries(E.colorSpace),te=E.colorSpace===_i||ge===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let me=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,ie=[];for(let we=0;we<6;we++)!me&&!N?ie[we]=v(E.image[we],!0,s.maxCubemapSize):ie[we]=N?E.image[we].image:E.image[we],ie[we]=Ue(E,ie[we]);let $=ie[0],Me=r.convert(E.format,E.colorSpace),xe=r.convert(E.type),ye=b(E.internalFormat,Me,xe,E.normalized,E.colorSpace),He=E.isVideoTexture!==!0,lt=oe.__version===void 0||le===!0,ue=ee.dataReady,We=S(E,$);et(n.TEXTURE_CUBE_MAP,E);let Ze;if(E.isDepthTexture){if(ye=x(E.format===gi,E.type),lt)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,$.width,$.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,$.width,$.height,0,Me,xe,null)}else if(me){He&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ye,$.width,$.height);for(let we=0;we<6;we++){Ze=ie[we].mipmaps;for(let Tt=0;Tt<Ze.length;Tt++){let j=Ze[Tt];E.format!==qn?Me!==null?He?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt,0,0,j.width,j.height,Me,j.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt,ye,j.width,j.height,0,j.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt,0,0,j.width,j.height,Me,xe,j.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt,ye,j.width,j.height,0,Me,xe,j.data)}}}else{if(Ze=E.mipmaps,He&&lt){Ze.length>0&&We++;let we=Ve(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ye,we.width,we.height)}for(let we=0;we<6;we++)if(N){He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ie[we].width,ie[we].height,Me,xe,ie[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,ie[we].width,ie[we].height,0,Me,xe,ie[we].data);for(let Tt=0;Tt<Ze.length;Tt++){let ae=Ze[Tt].image[we].image;He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt+1,0,0,ae.width,ae.height,Me,xe,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt+1,ye,ae.width,ae.height,0,Me,xe,ae.data)}}else{He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Me,xe,ie[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,Me,xe,ie[we]);for(let Tt=0;Tt<Ze.length;Tt++){let j=Ze[Tt];He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt+1,0,0,Me,xe,j.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt+1,ye,Me,xe,j.image[we])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function pe(R,E,z,le,ee,oe){let ge=r.convert(z.format,z.colorSpace),K=r.convert(z.type),te=b(z.internalFormat,ge,K,z.normalized,z.colorSpace),me=i.get(E),N=i.get(z);if(N.__renderTarget=E,!me.__hasExternalTextures){let ie=Math.max(1,E.width>>oe),$=Math.max(1,E.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,te,ie,$,E.depth,0,ge,K,null):t.texImage2D(ee,oe,te,ie,$,0,ge,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ee,N.__webglTexture,0,dt(E)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ee,N.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(R,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let le=E.depthTexture,ee=le&&le.isDepthTexture?le.type:null,oe=x(E.stencilBuffer,ee),ge=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(E),oe,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(E),oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,R)}else{let le=E.textures;for(let ee=0;ee<le.length;ee++){let oe=le[ee],ge=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),te=b(oe.internalFormat,ge,K,oe.normalized,oe.colorSpace);ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(E),te,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(E),te,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,te,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(R,E,z){let le=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(E.depthTexture);ee.__renderTarget=E;let oe=le?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||oe.width!==E.width||oe.height!==E.height)&&(oe.width=E.width,oe.height=E.height,E.depthTexture.needsUpdate=!0),le?ve(E.depthTexture,0):de(E.depthTexture,0);let ge=ee.__webglTexture,K=dt(E),te=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,me=E.depthTexture.format===gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hi)ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,ge,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,ge,0);else if(E.depthTexture.format===gi)ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,ge,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(R){let E=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let le=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",ee)};le.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=le}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let le=0;le<6;le++)De(E.__webglFramebuffer[le],R,le);else R.texture.mipmaps.length>0?De(E.__webglFramebuffer[0],R,0):De(E.__webglFramebuffer,R,0);else if(z){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=n.createRenderbuffer(),qe(E.__webglDepthbuffer[le],R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),qe(E.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(R,E,z){let le=i.get(R);E!==void 0&&pe(le.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&tt(R)}function ot(R){let E=R.texture,z=i.get(R),le=i.get(E);R.addEventListener("dispose",U),P(R);let ee=R.textures,oe=R.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=E.version,a.memory.textures++),oe){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let te=0;te<E.mipmaps.length;te++)z.__webglFramebuffer[K][te]=n.createFramebuffer()}else z.__webglFramebuffer[K]=n.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)z.__webglFramebuffer[K]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ge)for(let K=0,te=ee.length;K<te;K++){let me=i.get(ee[K]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ce(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let te=ee[K];z.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let me=r.convert(te.format,te.colorSpace),N=r.convert(te.type),ie=b(te.internalFormat,me,N,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),$=dt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,ie,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,z.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),et(n.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)pe(z.__webglFramebuffer[K][te],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,te);else pe(z.__webglFramebuffer[K],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let K=0,te=ee.length;K<te;K++){let me=ee[K],N=i.get(me),ie=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,N.__webglTexture),et(ie,me),pe(z.__webglFramebuffer,R,me,n.COLOR_ATTACHMENT0+K,ie,0),M(me)&&y(ie)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,le.__webglTexture),et(K,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)pe(z.__webglFramebuffer[te],R,E,n.COLOR_ATTACHMENT0,K,te);else pe(z.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,K,0);M(E)?y(K):E.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&tt(R)}function L(R){let E=R.textures;for(let z=0,le=E.length;z<le;z++){let ee=E[z];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let oe=A(R),ge=i.get(ee).__webglTexture;t.bindTexture(oe,ge),y(oe),t.unbindTexture()}}}let Ft=[];function $e(R){if(R.samples>0){if(ce(R)===!1){let E=R.textures,z=R.width,le=R.height,ee=n.COLOR_BUFFER_BIT,oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(R),K=E.length>1;if(K)for(let me=0;me<E.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let me=0;me<E.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let N=i.get(E[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,z,le,0,0,z,le,ee,n.NEAREST),l===!0&&(Ft.length=0,Ft.push(n.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ft.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<E.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let N=i.get(E[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function dt(R){return Math.min(s.maxSamples,R.samples)}function ce(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ue(R,E){let z=R.colorSpace,le=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==na&&z!==_i&&(ft.getTransfer(z)===wt?(le!==qn||ee!==Tn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",z)),E}function Ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=Y,this.getTextureUnits=se,this.setTextureUnits=be,this.setTexture2D=de,this.setTexture2DArray=Te,this.setTexture3D=Pe,this.setTextureCube=ve,this.rebindTextures=st,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ce,this.dispose=B}function p_(n,e){function t(i,s=_i){let r,a=ft.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return n.BYTE;if(i===wh)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===qt)return n.HALF_FLOAT;if(i===Ch)return n.ALPHA;if(i===Ph)return n.RGB;if(i===qn)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===gi)return n.DEPTH_STENCIL;if(i===Ll)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===gs)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Ha||i===Ga||i===Va||i===Wa)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Bl||i===zl||i===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===Xa||i===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Gl)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return r.COMPRESSED_R11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xa)return r.COMPRESSED_RG11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yl||i===Zl||i===Jl||i===Kl||i===$l||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===lc||i===cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===uc||i===qa||i===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pt({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends di{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new jh,g={},v=t.getContextAttributes(),M=null,y=null,A=[],b=[],x=new ne,S=null,P=null,w=new En;w.viewport=new Bt;let D=new En;D.viewport=new Bt;let U=[w,D],k=new Tl,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let de=A[Z];return de===void 0&&(de=new dr,A[Z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Z){let de=A[Z];return de===void 0&&(de=new dr,A[Z]=de),de.getGripSpace()},this.getHand=function(Z){let de=A[Z];return de===void 0&&(de=new dr,A[Z]=de),de.getHandSpace()};function X(Z){let de=b.indexOf(Z.inputSource);if(de===-1)return;let Te=A[de];Te!==void 0&&(Te.update(Z.inputSource,Z.frame,c||a),Te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",re);for(let Z=0;Z<A.length;Z++){let de=b[Z];de!==null&&(b[Z]=null,A[Z].disconnect(de))}I=null,B=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Pe=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?gi:Hi,Pe=v.stencil?Yi:mi);let Ie={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Nt(d.textureWidth,d.textureHeight,{format:qn,type:Tn,depthTexture:new pi(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Nt(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(Z){for(let de=0;de<Z.removed.length;de++){let Te=Z.removed[de],Pe=b.indexOf(Te);Pe>=0&&(b[Pe]=null,A[Pe].disconnect(Te))}for(let de=0;de<Z.added.length;de++){let Te=Z.added[de],Pe=b.indexOf(Te);if(Pe===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=b.length){b.push(Te),Pe=Ie;break}else if(b[Ie]===null){b[Ie]=Te,Pe=Ie;break}if(Pe===-1)break}let ve=A[Pe];ve&&ve.connect(Te)}}function H(Z,de){de===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(de.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let de=Z.near,Te=Z.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),k.near=D.near=w.near=de,k.far=D.far=w.far=Te,(I!==k.near||B!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,B=k.far),k.layers.mask=Z.layers.mask|6,w.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let Pe=Z.parent,ve=k.cameras;H(k,Pe);for(let Ie=0;Ie<ve.length;Ie++)H(ve[Ie],Pe);k.projectionMatrix.copy(w.projectionMatrix),k.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,k,Pe)};function Y(Z,de,Te){Te===null?Z.matrix.copy(de.matrixWorld):(Z.matrix.copy(Te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(de.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Z){return g[Z]};let se=null;function be(Z,de){if(h=de.getViewerPose(c||a),p=de,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Pe=!1;Te.length!==k.cameras.length&&(k.cameras.length=0,Pe=!0);for(let Ge=0;Ge<Te.length;Ge++){let et=Te[Ge],it=null;if(f!==null)it=f.getViewport(et);else{let _e=u.getViewSubImage(d,et);it=_e.viewport,Ge===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let Q=U[Ge];Q===void 0&&(Q=new En,Q.layers.enable(Ge),Q.viewport=new Bt,U[Ge]=Q),Q.matrix.fromArray(et.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(et.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(it.x,it.y,it.width,it.height),Ge===0&&(k.matrix.copy(Q.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pe===!0&&k.cameras.push(Q)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ge=u.getDepthInformation(Te[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ge=0;Ge<Te.length;Ge++){let et=Te[Ge].camera;if(et){let it=g[et];it||(it=new fa,g[et]=it);let Q=u.getCameraImage(et);it.sourceTexture=Q}}}}for(let Te=0;Te<A.length;Te++){let Pe=b[Te],ve=A[Te];Pe!==null&&ve!==void 0&&ve.update(Pe,de,c||a)}se&&se(Z,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),p=null}let Be=new uf;Be.setAnimationLoop(be),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}},__=new rt,Mf=new Qe;Mf.set(-1,0,0,0,1,0,0,0,1);function x_(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,kh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function v_(n,e,t,i){let s={},r={};function a(v,M){let y=M.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let A=M.program;i.updateUBOMapping(v,A);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=n.createBuffer(),y=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let P=0,w=S.length;P<w;P++)h(S[P],b,P,A);else h(S,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,y,A){if(d(v,M,y,A)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let w=x[P],D=_(w,!0);u(w,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,A){let b=v.value,x=M+"_"+y;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let S=A[x],P=!1;for(let w=0;w<b.length;w++)f(b[w],S,w)===!0&&(P=!0);return P}return f(b,A,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let A=M[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,A=16;for(let x=0,S=M.length;x<S;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let w=0,D=P.length;w<D;w++){let U=P[w],k=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(M[x])||Array.isArray(U.value),B=y;for(let G=0,re=k.length;G<re;G++){let H=k[G],Y=_(H,I),se=y%A,be=se%Y.boundary,Be=se+be;y+=be,Be!==0&&A-Be<Y.storage&&(y+=A-Be),G===0&&(B=y),y+=Y.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let b=y%A;return b>0&&(y+=A-b),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function M_(){return Ti===null&&(Ti=new Gi(y_,16,16,gs,qt),Ti.name="DFG_LUT",Ti.minFilter=Pn,Ti.magFilter=Pn,Ti.wrapS=Mi,Ti.wrapT=Mi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var mc=class{constructor(e={}){let{canvas:t=Pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Fl,Ul,Nl]),g=new Set([Tn,mi,Pr,Yi,Il,Dl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,b=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,U=null,k=null,I=null,B=null;this._outputColorSpace=un;let X=0,G=0,re=null,H=-1,Y=null,se=new Bt,be=new Bt,Be=null,Z=new Ne(0),de=0,Te=t.width,Pe=t.height,ve=1,Ie=null,pt=null,Ge=new Bt(0,0,Te,Pe),et=new Bt(0,0,Te,Pe),it=!1,Q=new os,_e=new sl,fe=!1,Ae=!1,pe=new rt,qe=new C,De=new Bt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ot(){return re===null?ve:1}let L=i;function Ft(T,F){return t.getContext(T,F)}let $e,dt,ce,mt,Ue,Ve,R,E,z,le,ee,oe,ge,K,te,me,N,ie,$,Me,xe,ye,He;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",we,!1),L===null){let F="webgl2";if(L=Ft(F,T),L===null)throw Ft(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(T){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ke("WebGLRenderer: "+T.message),T}function lt(){$e=new D2(L),$e.init(),xe=new p_(L,$e),dt=new M2(L,$e,e,xe),ce=new d_(L,$e),dt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),k=L.createFramebuffer(),I=L.createFramebuffer(),B=L.createFramebuffer(),mt=new U2(L),Ue=new j1,Ve=new f_(L,$e,ce,Ue,dt,xe,mt),R=new I2(w),E=new Om(L),ye=new v2(L,E),z=new L2(L,E,mt,ye),le=new O2(L,z,E,ye,mt),ie=new F2(L,dt,Ve),te=new S2(Ue),ee=new $1(w,R,$e,dt,ye,te),oe=new x_(w,Ue),ge=new e_,K=new a_($e),N=new x2(w,R,ce,le,p,l),me=new u_(w,le,dt),He=new v_(L,mt,dt,ce),$=new y2(L,$e,mt),Me=new N2(L,$e,mt),mt.programs=ee.programs,w.capabilities=dt,w.extensions=$e,w.properties=Ue,w.renderLists=ge,w.shadowMap=me,w.state=ce,w.info=mt}_!==Tn&&(P=new z2(_,t.width,t.height,o,s,r));let ue=new Qh(w,L);this.xr=ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=$e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=$e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(T){T!==void 0&&(ve=T,this.setSize(Te,Pe,!1))},this.getSize=function(T){return T.set(Te,Pe)},this.setSize=function(T,F,q=!0){if(ue.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=T,Pe=F,t.width=Math.floor(T*ve),t.height=Math.floor(F*ve),q===!0&&(t.style.width=T+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Te*ve,Pe*ve).floor()},this.setDrawingBufferSize=function(T,F,q){Te=T,Pe=F,ve=q,t.width=Math.floor(T*q),t.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===Tn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(Ge)},this.setViewport=function(T,F,q,V){T.isVector4?Ge.set(T.x,T.y,T.z,T.w):Ge.set(T,F,q,V),ce.viewport(se.copy(Ge).multiplyScalar(ot()).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,F,q,V){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,F,q,V),ce.scissor(be.copy(et).multiplyScalar(ot()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(T){ce.setScissorTest(it=T)},this.setOpaqueSort=function(T){Ie=T},this.setTransparentSort=function(T){pt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,q=!0){let V=0;if(T){let W=!1;if(re!==null){let Ee=re.texture.format;W=m.has(Ee)}if(W){let Ee=re.texture.type,Le=g.has(Ee),Se=N.getClearColor(),Ce=N.getClearAlpha(),ke=Se.r,nt=Se.g,gt=Se.b;Le?(v[0]=ke,v[1]=nt,v[2]=gt,v[3]=Ce,L.clearBufferuiv(L.COLOR,0,v)):(M[0]=ke,M[1]=nt,M[2]=gt,M[3]=Ce,L.clearBufferiv(L.COLOR,0,M))}else V|=L.COLOR_BUFFER_BIT}F&&(V|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),ge.dispose(),K.dispose(),Ve.dispose(),Ue.dispose(),R.dispose(),le.dispose(),z.dispose(),ye.dispose(),He.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",xt),ue.removeEventListener("sessionend",Nn),vt.stop()};function We(T){T.preventDefault(),Uh("WebGLRenderer: Context Lost."),D=!0}function Ze(){Uh("WebGLRenderer: Context Restored."),D=!1;let T=mt.autoReset,F=me.enabled,q=me.autoUpdate,V=me.needsUpdate,W=me.type;lt(),mt.autoReset=T,me.enabled=F,me.autoUpdate=q,me.needsUpdate=V,me.type=W}function we(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Tt(T){let F=T.target;F.removeEventListener("dispose",Tt),j(F)}function j(T){ae(T),Ue.remove(T)}function ae(T){let F=Ue.get(T).programs;F!==void 0&&(F.forEach(function(q){ee.releaseProgram(q)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,V,W,Ee){F===null&&(F=tt);let Le=W.isMesh&&W.matrixWorld.determinantAffine()<0,Se=rp(T,F,q,V,W);ce.setMaterial(V,Le);let Ce=q.index,ke=1;if(V.wireframe===!0){if(Ce=z.getWireframeAttribute(q),Ce===void 0)return;ke=2}let nt=q.drawRange,gt=q.attributes.position,Fe=nt.start*ke,_t=(nt.start+nt.count)*ke;Ee!==null&&(Fe=Math.max(Fe,Ee.start*ke),_t=Math.min(_t,(Ee.start+Ee.count)*ke)),Ce!==null?(Fe=Math.max(Fe,0),_t=Math.min(_t,Ce.count)):gt!=null&&(Fe=Math.max(Fe,0),_t=Math.min(_t,gt.count));let Qt=_t-Fe;if(Qt<0||Qt===1/0)return;ye.setup(W,V,Se,q,Ce);let kt,Ot=$;if(Ce!==null&&(kt=E.get(Ce),Ot=Me,Ot.setIndex(kt)),W.isMesh)V.wireframe===!0?(ce.setLineWidth(V.wireframeLinewidth*ot()),Ot.setMode(L.LINES)):Ot.setMode(L.TRIANGLES);else if(W.isLine){let vn=V.linewidth;vn===void 0&&(vn=1),ce.setLineWidth(vn*ot()),W.isLineSegments?Ot.setMode(L.LINES):W.isLineLoop?Ot.setMode(L.LINE_LOOP):Ot.setMode(L.LINE_STRIP)}else W.isPoints?Ot.setMode(L.POINTS):W.isSprite&&Ot.setMode(L.TRIANGLES);if(W.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Ot.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let vn=W._multiDrawStarts,Oe=W._multiDrawCounts,An=W._multiDrawCount,Rt=Ce?E.get(Ce).bytesPerElement:1,_s=Ue.get(V).currentProgram.getUniforms();for(let yn=0;yn<An;yn++)_s.setValue(L,"_gl_DrawID",yn),Ot.render(vn[yn]/Rt,Oe[yn])}else if(W.isInstancedMesh)Ot.renderInstances(Fe,Qt,W.count);else if(q.isInstancedBufferGeometry){let vn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Oe=Math.min(q.instanceCount,vn);Ot.renderInstances(Fe,Qt,Oe)}else Ot.render(Fe,Qt)};function ze(T,F,q,V){U!==null&&T.isNodeMaterial&&U.setObject(V,T),fe===!0&&te.setState(T,q,!1),T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,Qi(T,F,V),T.side=ms,T.needsUpdate=!0,Qi(T,F,V),T.side=_n):Qi(T,F,V)}this.compile=function(T,F,q=null){q===null&&(q=T),U!==null&&U.renderStart(T,F,q),b=K.get(q),b.init(F),S.push(b),q.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Ae=this.localClippingEnabled,fe=te.init(this.clippingPlanes,Ae),fe===!0&&te.setGlobalState(this.clippingPlanes,F),U!==null&&me.render(b.state.shadowsArray,q,F);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ee=W.material;if(Ee)if(Array.isArray(Ee))for(let Le=0;Le<Ee.length;Le++){let Se=Ee[Le];ze(Se,q,F,W),V.add(Se)}else ze(Ee,q,F,W),V.add(Ee)}),b=S.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(T,F,q=null){let V=this.compile(T,F,q);return new Promise(W=>{function Ee(){if(V.forEach(function(Le){let Ce=Ue.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Le)}),V.size===0){W(T);return}setTimeout(Ee,10)}$e.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Je=null;function je(T){Je&&Je(T)}function xt(){vt.stop()}function Nn(){vt.start()}let vt=new uf;vt.setAnimationLoop(je),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(T){Je=T,ue.setAnimationLoop(T),T===null?vt.stop():vt.start()},ue.addEventListener("sessionstart",xt),ue.addEventListener("sessionend",Nn),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(T,F);let q=ue.enabled===!0&&ue.isPresenting===!0,V=P!==null&&(re===null||q)&&P.begin(w,re);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(F),F=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,F,re),b=K.get(T,S.length),b.init(F),b.state.textureUnits=Ve.getTextureUnits(),S.push(b),pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?_e.setFromArrayCamera(F):Q.setFromProjectionMatrix(pe,ei,F.reversedDepth),Ae=this.localClippingEnabled,fe=te.init(this.clippingPlanes,Ae),A=ge.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Le=w.xr.getDepthSensingMesh();Le!==null&&Wt(Le,F,-1/0,w.sortObjects)}Wt(T,F,0,w.sortObjects),A.finish(),U!==null&&U.updateLights(b.state.lightsArray),w.sortObjects===!0&&A.sort(Ie,pt),st=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,st&&N.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),fe===!0&&te.beginShadows();let W=b.state.shadowsArray;if(me.render(W,T,F),fe===!0&&te.endShadows(),(V&&P.hasRenderPass())===!1){let Le=A.opaque,Se=A.transmissive;if(b.setupLights(),F.isArrayCamera){let Ce=F.cameras;if(Se.length>0)for(let ke=0,nt=Ce.length;ke<nt;ke++){let gt=Ce[ke];kn(Le,Se,T,gt)}st&&N.render(T);for(let ke=0,nt=Ce.length;ke<nt;ke++){let gt=Ce[ke];jn(A,T,gt,gt.viewport)}}else Se.length>0&&kn(Le,Se,T,F),st&&N.render(T),jn(A,T,F)}re!==null&&G===0&&(Ve.updateMultisampleRenderTarget(re),Ve.updateRenderTargetMipmap(re)),V&&P.end(w),T.isScene===!0&&T.onAfterRender(w,T,F),ye.resetDefaultState(),H=-1,Y=null,S.pop(),S.length>0?(b=S[S.length-1],Ve.setTextureUnits(b.state.textureUnits),fe===!0&&te.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,U!==null&&U.renderEnd()};function Wt(T,F,q,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Le=F.isArrayCamera?_e:Q;if(!T.frustumCulled||T.intersectsFrustum(Le)){V&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let Se=le.update(T),Ce=T.material;Ce.visible&&A.push(T,Se,Ce,q,De.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Le=F.isArrayCamera?_e:Q;if(!T.frustumCulled||T.intersectsFrustum(Le)){let Se=le.update(T),Ce=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),De.copy(Se.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(Ce)){let ke=Se.groups;for(let nt=0,gt=ke.length;nt<gt;nt++){let Fe=ke[nt],_t=Ce[Fe.materialIndex];_t&&_t.visible&&A.push(T,Se,_t,q,De.z,Fe,F)}}else Ce.visible&&A.push(T,Se,Ce,q,De.z,null,F)}}}let Ee=T.children;for(let Le=0,Se=Ee.length;Le<Se;Le++)Wt(Ee[Le],F,q,V)}function jn(T,F,q,V){let{opaque:W,transmissive:Ee,transparent:Le}=T;b.setupLightsView(q),fe===!0&&te.setGlobalState(w.clippingPlanes,q),V&&ce.viewport(se.copy(V)),W.length>0&&At(W,F,q),Ee.length>0&&At(Ee,F,q),Le.length>0&&At(Le,F,q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function kn(T,F,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Fe=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Nt(1,1,{generateMipmaps:!0,type:Fe?qt:Tn,minFilter:qi,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Ee=b.state.transmissionRenderTarget[V.id],Le=V.viewport||se;Ee.setSize(Le.z*w.transmissionResolutionScale,Le.w*w.transmissionResolutionScale);let Se=w.getRenderTarget(),Ce=w.getActiveCubeFace(),ke=w.getActiveMipmapLevel();w.setRenderTarget(Ee),w.getClearColor(Z),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),st&&N.render(q);let nt=w.toneMapping;w.toneMapping=bi;let gt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),fe===!0&&te.setGlobalState(w.clippingPlanes,V),At(T,q,V),Ve.updateMultisampleRenderTarget(Ee),Ve.updateRenderTargetMipmap(Ee),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let _t=0,Qt=F.length;_t<Qt;_t++){let kt=F[_t],{object:Ot,geometry:vn,material:Oe,group:An}=kt;if(Oe.side===_n&&Ot.layers.test(V.layers)){let Rt=Oe.side;Oe.side=dn,Oe.needsUpdate=!0,$i(Ot,q,V,vn,Oe,An),Oe.side=Rt,Oe.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ve.updateMultisampleRenderTarget(Ee),Ve.updateRenderTargetMipmap(Ee))}w.setRenderTarget(Se,Ce,ke),w.setClearColor(Z,de),gt!==void 0&&(V.viewport=gt),w.toneMapping=nt}function At(T,F,q){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Ee=T.length;W<Ee;W++){let Le=T[W],{object:Se,geometry:Ce,group:ke}=Le,nt=Le.material;nt.allowOverride===!0&&V!==null&&(nt=V),Se.layers.test(q.layers)&&$i(Se,F,q,Ce,nt,ke)}}function $i(T,F,q,V,W,Ee){U!==null&&W.isNodeMaterial&&U.setObject(T,W),T.onBeforeRender(w,F,q,V,W,Ee),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(w,F,q,V,T,Ee),W.transparent===!0&&W.side===_n&&W.forceSinglePass===!1?(W.side=dn,W.needsUpdate=!0,w.renderBufferDirect(q,F,V,W,T,Ee),W.side=ms,W.needsUpdate=!0,w.renderBufferDirect(q,F,V,W,T,Ee),W.side=_n):w.renderBufferDirect(q,F,V,W,T,Ee),T.onAfterRender(w,F,q,V,W,Ee)}function ji(T){let F=0;for(let q of T)q.texture!==null&&F++;return F}function Qi(T,F,q){F.isScene!==!0&&(F=tt);let V=Ue.get(T),W=b.state.lights,Ee=b.state.shadowsArray,Le=W.state.version,Se=ee.getParameters(T,W.state,Ee,F,q,b.state.lightProbeGridArray),Ce=ee.getProgramCacheKey(Se),ke=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=R.get(T.envMap||V.environment,nt),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",Tt),ke=new Map,V.programs=ke,V.programVariants=new Map);let gt=ke.get(Ce);if(gt!==void 0){if(V.currentProgram===gt&&V.lightsStateVersion===Le)return pu(T,Se),gt}else Se.uniforms=ee.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,q,Se),T.onBeforeCompile(Se,w),gt=ee.acquireProgram(Se,Ce),ke.set(Ce,gt),V.uniforms=Se.uniforms;let Fe=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=te.uniform),pu(T,Se),V.needsLights=op(T),V.lightsStateVersion=Le,V.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.sunLights.value=W.state.sun,Fe.sunLightShadows.value=W.state.sunShadow,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.sunShadowMatrix.value=W.state.sunShadowMatrix,Fe.sunShadowCascade.value=W.state.sunShadowCascade,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=ji(b.state.lightProbeGridArray),V.currentProgram=gt,V.uniformsList=null,gt}function Ws(T,F,q,V,W){let Ee=Ue.get(T),Le=Ee.currentProgram.id+","+V+","+W,Se=Ee.programVariants.get(Le);return Se===void 0?(Se=Qi(T,F,q),Ee.programVariants.set(Le,Se)):(Ee.currentProgram=Se,Ee.uniformsList=null,Ee.outputColorSpace=V,Ee.toneMapping=W),Se}function fu(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function pu(T,F){let q=Ue.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function rp(T,F,q,V,W){F.isScene!==!0&&(F=tt),Ve.resetTextureUnits();let Ee=F.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Se=re===null?w.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ft.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ke=R.get(V.envMap||Le,Ce),nt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,gt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!q.morphAttributes.position,_t=!!q.morphAttributes.normal,Qt=!!q.morphAttributes.color,kt=bi;V.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(kt=w.toneMapping);let Ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vn=Ot!==void 0?Ot.length:0,Oe=Ue.get(V),An=b.state.lights;if(fe===!0&&(Ae===!0||T!==Y)){let Yt=T===Y&&V.id===H;te.setState(V,T,Yt)}let Rt=!1,_s=!1;V.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==An.state.version||W.isBatchedMesh&&Oe.batching===!1||!W.isBatchedMesh&&Oe.batching===!0||W.isBatchedMesh&&Oe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Oe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Oe.instancing===!1||!W.isInstancedMesh&&Oe.instancing===!0||W.isSkinnedMesh&&Oe.skinning===!1||!W.isSkinnedMesh&&Oe.skinning===!0||W.isInstancedMesh&&Oe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Oe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Oe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Oe.instancingMorph===!1&&W.morphTexture!==null||Oe.envMap!==ke||V.fog===!0&&Oe.fog!==Ee||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==te.numPlanes||Oe.numIntersection!==te.numIntersection)||Oe.vertexAlphas!==nt||Oe.vertexTangents!==gt||Oe.morphTargets!==Fe||Oe.morphNormals!==_t||Oe.morphColors!==Qt||Oe.morphTargetsCount!==vn||Oe.numLightProbeGrids!==ji(b.state.lightProbeGridArray)?Rt=!0:(Oe.outputColorSpace!==Se||Oe.toneMapping!==kt)&&(_s=!0):(Rt=!0,Oe.__version=V.version);let yn=Oe.currentProgram;(Rt===!0||_s===!0)&&(yn=_s===!0?Ws(V,F,W,Se,kt):Qi(V,F,W),U&&V.isNodeMaterial&&U.onUpdateProgram(V,yn,Oe));let fo=!1,es=!1,xs=!1,Mt=yn.getUniforms(),mn=Oe.uniforms;if(ce.useProgram(yn.program)&&(fo=!0,es=!0,xs=!0),V.id!==H&&(H=V.id,es=!0),fo||Y!==T){ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(L,"projectionMatrix",T.projectionMatrix),Mt.setValue(L,"viewMatrix",T.matrixWorldInverse);let cn=Mt.map.cameraPosition;cn!==void 0&&cn.setValue(L,qe.setFromMatrixPosition(T.matrixWorld)),dt.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,es=!0,xs=!0)}if(Oe.needsLights&&(An.state.sunShadowMap.length>0&&Mt.setValue(L,"sunShadowMap",An.state.sunShadowMap,Ve),An.state.directionalShadowMap.length>0&&Mt.setValue(L,"directionalShadowMap",An.state.directionalShadowMap,Ve),An.state.spotShadowMap.length>0&&Mt.setValue(L,"spotShadowMap",An.state.spotShadowMap,Ve),An.state.pointShadowMap.length>0&&Mt.setValue(L,"pointShadowMap",An.state.pointShadowMap,Ve)),W.isSkinnedMesh){Mt.setOptional(L,W,"bindMatrix"),Mt.setOptional(L,W,"bindMatrixInverse");let Yt=W.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Mt.setValue(L,"boneTexture",Yt.boneTexture,Ve))}W.isBatchedMesh&&(Mt.setOptional(L,W,"batchingTexture"),Mt.setValue(L,"batchingTexture",W._matricesTexture,Ve),Mt.setOptional(L,W,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",W._indirectTexture,Ve),Mt.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",W._colorsTexture,Ve));let li=q.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&ie.update(W,q,yn),(es||Oe.receiveShadow!==W.receiveShadow)&&(Oe.receiveShadow=W.receiveShadow,Mt.setValue(L,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(mn.envMapIntensity.value=F.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=M_()),es){if(Mt.setValue(L,"toneMappingExposure",w.toneMappingExposure),Oe.needsLights&&ap(mn,xs),Ee&&V.fog===!0&&oe.refreshFogUniforms(mn,Ee),oe.refreshMaterialUniforms(mn,V,ve,Pe,b.state.transmissionRenderTarget[T.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Yt=y,cn=0;for(let Li of b.state.lightProbeGridArray)Li.texture!==null&&(Yt.textures[cn]=Li.texture,Yt.min[cn]=Li.boundingBox.min,Yt.max[cn]=Li.boundingBox.max,Yt.resolution[cn]=Li.resolution,cn++);for(let Li in Yt)Yt[Li].length=cn;mn.probesSH.value=Yt.textures,mn.probesMin.value=Yt.min,mn.probesMax.value=Yt.max,mn.probesResolution.value=Yt.resolution}Dr.upload(L,fu(Oe),mn,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Dr.upload(L,fu(Oe),mn,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Mt.setValue(L,"center",W.center),Mt.setValue(L,"modelViewMatrix",W.modelViewMatrix),Mt.setValue(L,"normalMatrix",W.normalMatrix),Mt.setValue(L,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Yt=V.uniformsGroups;for(let cn=0,Li=Yt.length;cn<Li;cn++){let gu=Yt[cn];He.update(gu,yn),He.bind(gu,yn)}}return yn}function ap(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function op(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(T,F,q){let V=Ue.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=F,Ue.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let q=Ue.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){re=T,X=F,G=q;let V=null,W=!1,Ee=!1;if(T){let Se=Ue.get(T);if(Se.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(L.FRAMEBUFFER,Se.__webglFramebuffer),se.copy(T.viewport),be.copy(T.scissor),Be=T.scissorTest,ce.viewport(se),ce.scissor(be),ce.setScissorTest(Be),H=-1;return}else if(Se.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(Se.__hasExternalTextures)Ve.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let nt=T.depthTexture;if(Se.__boundDepthTexture!==nt){if(nt!==null&&Ue.has(nt)&&(T.width!==nt.image.width||T.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let Ce=T.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ee=!0);let ke=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?V=ke[F][q]:V=ke[F],W=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?V=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?V=ke[q]:V=ke,se.copy(T.viewport),be.copy(T.scissor),Be=T.scissorTest}else se.copy(Ge).multiplyScalar(ve).floor(),be.copy(et).multiplyScalar(ve).floor(),Be=it;if(q!==0&&(V=k),ce.bindFramebuffer(L.FRAMEBUFFER,V)&&ce.drawBuffers(T,V),ce.viewport(se),ce.scissor(be),ce.setScissorTest(Be),W){let Se=Ue.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,q)}else if(Ee){let Se=F;for(let Ce=0;Ce<T.textures.length;Ce++){let ke=Ue.get(T.textures[Ce]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ce,ke.__webglTexture,q,Se)}}else if(T!==null&&q!==0){let Se=Ue.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,q)}H=-1};function mu(T){let F=Ue.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=dt.textureFormatReadable(T.format),F.__typeReadable=dt.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,q,V,W,Ee,Le,Se=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ce.bindFramebuffer(L.FRAMEBUFFER,Ce);try{let ke=T.textures[Se],nt=ke.format,gt=ke.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se);let Fe=mu(ke);if(Fe.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&q>=0&&q<=T.height-W&&L.readPixels(F,q,V,W,xe.convert(nt),xe.convert(gt),Ee)}finally{let ke=re!==null?Ue.get(re).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,V,W,Ee,Le,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(F>=0&&F<=T.width-V&&q>=0&&q<=T.height-W){ce.bindFramebuffer(L.FRAMEBUFFER,Ce);let ke=T.textures[Se],nt=ke.format,gt=ke.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se);let Fe=mu(ke);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_t),L.bufferData(L.PIXEL_PACK_BUFFER,Ee.byteLength,L.STREAM_READ),L.readPixels(F,q,V,W,xe.convert(nt),xe.convert(gt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Qt=re!==null?Ue.get(re).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,Qt);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Dd(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_t),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ee),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(_t),L.deleteSync(kt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,q=0){let V=Math.pow(2,-q),W=Math.floor(T.image.width*V),Ee=Math.floor(T.image.height*V),Le=F!==null?F.x:0,Se=F!==null?F.y:0;Ve.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Le,Se,W,Ee),ce.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,V=null,W=0,Ee=0){let Le,Se,Ce,ke,nt,gt,Fe,_t,Qt,kt=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(q!==null)Le=q.max.x-q.min.x,Se=q.max.y-q.min.y,Ce=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,nt=q.min.y,gt=q.isBox3?q.min.z:0;else{let Mt=Math.pow(2,-W);Le=Math.floor(kt.width*Mt),Se=Math.floor(kt.height*Mt),T.isDataArrayTexture?Ce=kt.depth:T.isData3DTexture?Ce=Math.floor(kt.depth*Mt):Ce=1,ke=0,nt=0,gt=0}V!==null?(Fe=V.x,_t=V.y,Qt=V.z):(Fe=0,_t=0,Qt=0);let Ot=xe.convert(F.format),vn=xe.convert(F.type),Oe;F.isData3DTexture?(Ve.setTexture3D(F,0),Oe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ve.setTexture2DArray(F,0),Oe=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(F,0),Oe=L.TEXTURE_2D),ce.activeTexture(L.TEXTURE0),ce.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),ce.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ce.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let An=ce.getParameter(L.UNPACK_ROW_LENGTH),Rt=ce.getParameter(L.UNPACK_IMAGE_HEIGHT),_s=ce.getParameter(L.UNPACK_SKIP_PIXELS),yn=ce.getParameter(L.UNPACK_SKIP_ROWS),fo=ce.getParameter(L.UNPACK_SKIP_IMAGES);ce.pixelStorei(L.UNPACK_ROW_LENGTH,kt.width),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,kt.height),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,ke),ce.pixelStorei(L.UNPACK_SKIP_ROWS,nt),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,gt);let es=T.isDataArrayTexture||T.isData3DTexture,xs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Mt=Ue.get(T),mn=Ue.get(F),li=Ue.get(Mt.__renderTarget),Yt=Ue.get(mn.__renderTarget);ce.bindFramebuffer(L.READ_FRAMEBUFFER,li.__webglFramebuffer),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let cn=0;cn<Ce;cn++)es&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,W,gt+cn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(F).__webglTexture,Ee,Qt+cn)),L.blitFramebuffer(ke,nt,ke+Le,nt+Se,Fe,_t,Fe+Le,_t+Se,L.DEPTH_BUFFER_BIT,L.NEAREST);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ue.has(T)){let Mt=Ue.get(T),mn=Ue.get(F);ce.bindFramebuffer(L.READ_FRAMEBUFFER,I),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,B);for(let li=0;li<Ce;li++)es?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.__webglTexture,W,gt+li):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,W),xs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mn.__webglTexture,Ee,Qt+li):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mn.__webglTexture,Ee),W!==0?L.blitFramebuffer(ke,nt,ke+Le,nt+Se,Fe,_t,Fe+Le,_t+Se,L.COLOR_BUFFER_BIT,L.NEAREST):xs?L.copyTexSubImage3D(Oe,Ee,Fe,_t,Qt+li,ke,nt,Le,Se):L.copyTexSubImage2D(Oe,Ee,Fe,_t,ke,nt,Le,Se);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xs?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Oe,Ee,Fe,_t,Qt,Le,Se,Ce,Ot,vn,kt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Oe,Ee,Fe,_t,Qt,Le,Se,Ce,Ot,kt.data):L.texSubImage3D(Oe,Ee,Fe,_t,Qt,Le,Se,Ce,Ot,vn,kt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ee,Fe,_t,Le,Se,Ot,vn,kt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ee,Fe,_t,kt.width,kt.height,Ot,kt.data):L.texSubImage2D(L.TEXTURE_2D,Ee,Fe,_t,Le,Se,Ot,vn,kt);ce.pixelStorei(L.UNPACK_ROW_LENGTH,An),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,_s),ce.pixelStorei(L.UNPACK_SKIP_ROWS,yn),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,fo),Ee===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&L.generateMipmap(Oe),ce.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){X=0,G=0,re=null,ce.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Sf={type:"change"},tu={type:"start"},bf={type:"end"},xc=new as,Ef=new Rn,S_=Math.cos(70*Ir.DEG2RAD),an=new C,Un=2*Math.PI,Ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eu=1e-6,vc=class extends Ia{constructor(e,t=null){super(e,t),this.state=Ct.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fs.ROTATE,MIDDLE:fs.DOLLY,RIGHT:fs.PAN},this.touches={ONE:ps.ROTATE,TWO:ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Jt,this._lastTargetPosition=new C,this._quat=new Jt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wr,this._sphericalDelta=new wr,this._scale=1,this._panOffset=new C,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new C,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b_.bind(this),this._onPointerDown=E_.bind(this),this._onPointerUp=T_.bind(this),this._onContextMenu=D_.bind(this),this._onMouseWheel=R_.bind(this),this._onKeyDown=C_.bind(this),this._onTouchStart=P_.bind(this),this._onTouchMove=I_.bind(this),this._onMouseDown=w_.bind(this),this._onMouseMove=A_.bind(this),this._interceptControlDown=L_.bind(this),this._interceptControlUp=N_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ct.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Sf),this.update(),this.state=Ct.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Un:i>Math.PI&&(i-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=an.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(xc.origin.copy(this.object.position),xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xc.direction))<S_?this.object.lookAt(this.target):(Ef.setFromNormalAndCoplanarPoint(this.object.up,this.target),xc.intersectPlane(Ef,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eu||this._lastTargetPosition.distanceToSquared(this.target)>eu?(this.dispatchEvent(Sf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function E_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function b_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function T_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bf),this.state=Ct.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function w_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ct.DOLLY;break;case fs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ct.ROTATE}break;case fs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ct.PAN}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(tu)}function A_(n){switch(this.state){case Ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function R_(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ct.NONE||(n.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(bf))}function C_(n){this.enabled!==!1&&this._handleKeyDown(n)}function P_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ps.ROTATE:if(this.enableRotate===!1){this.state=Ct.NONE;break}this._handleTouchStartRotate(n),this.state=Ct.TOUCH_ROTATE;break;case ps.PAN:if(this.enablePan===!1){this.state=Ct.NONE;break}this._handleTouchStartPan(n),this.state=Ct.TOUCH_PAN;break;default:this.state=Ct.NONE}break;case 2:switch(this.touches.TWO){case ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ct.TOUCH_DOLLY_PAN;break;case ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ct.TOUCH_DOLLY_ROTATE;break;default:this.state=Ct.NONE}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(tu)}function I_(n){switch(this._trackPointer(n),this.state){case Ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ct.NONE}}function D_(n){this.enabled!==!1&&n.preventDefault()}function L_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function N_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ai={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},U_=new Xi(-1,1,1,-1,0,1),nu=class extends St{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},F_=new nu,Ri=class{constructor(e){this._mesh=new yt(F_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,U_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Hs=class extends Dn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xn.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ri(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ja=class extends Dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},yc=class extends Dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Mc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ne);this._width=i.width,this._height=i.height,t=new Nt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hs(Ai),this.copyPass.material.blending=fn,this.timer=new Ca}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ja!==void 0&&(a instanceof ja?i=!0:a instanceof yc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Sc=class extends Dn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Tf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ur=class n extends Dn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Nt(r,a,{type:qt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Nt(r,a,{type:qt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Nt(r,a,{type:qt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Tf;this.highPassUniforms=xn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xn.clone(Ai.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:Ai.vertexShader,fragmentShader:Ai.fragmentShader,premultipliedAlpha:!0,blending:Us,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new tn,this._fsQuad=new Ri(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Pt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ur.BlurDirectionX=new ne(1,0);Ur.BlurDirectionY=new ne(0,1);var Qa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ec=class extends Dn{constructor(){super(),this.isOutputPass=!0,this.uniforms=xn.clone(Qa.uniforms),this.material=new Mr({name:Qa.name,uniforms:this.uniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader}),this._fsQuad=new Ri(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Na?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Os?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===za?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Oa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wf={name:"VignetteShader",uniforms:{tDiffuse:{value:null},offset:{value:1},darkness:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float offset;
		uniform float darkness;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			// Eskil's vignette

			vec4 texel = texture2D( tDiffuse, vUv );
			vec2 uv = ( vUv - vec2( 0.5 ) ) * vec2( offset );
			gl_FragColor = vec4( mix( texel.rgb, vec3( 1.0 - darkness ), dot( uv, uv ) ), texel.a );

		}`};var Af={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`};var Rf={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`};function Pf(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new St;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Cf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=Cf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Cf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Cn(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var eo=new C;function ai(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;eo.copy(e),eo[i]=0,eo.normalize();let c=.5*a/(a+o),h=1-eo.angleTo(n)/l;return Math.sign(eo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var to=class n extends Dt{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new C,c=new C,h=new C(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new C,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[v+0]=ai(_,c,"z","y",r,i),f[v+1]=1-ai(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-ai(_,c,"z","y",r,i),f[v+1]=1-ai(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-ai(_,c,"x","z",r,e),f[v+1]=ai(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[v+0]=1-ai(_,c,"x","z",r,e),f[v+1]=1-ai(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[v+0]=1-ai(_,c,"x","y",r,e),f[v+1]=1-ai(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=ai(_,c,"x","y",r,e),f[v+1]=1-ai(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var on=n=>new C(n[0],n[1],n[2]),Df=new C(0,1,0),O_=new C(1,0,0),Lf=new C(0,0,1),Nf=new C(1,1,1);function Yn(n=7){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function at(n,e=[0,0,0],t=[0,0,0],i=1){let s=new Jt().setFromEuler(new ni(t[0],t[1],t[2]));return n.applyMatrix4(new rt().compose(on(e),s,typeof i=="number"?new C(i,i,i):on(i))),n}function bc(n,e,t,i){let s=on(t),r=on(i),a=r.clone().sub(s),o=a.length();return a.normalize(),n.applyMatrix4(new rt().compose(s.add(r).multiplyScalar(.5),new Jt().setFromUnitVectors(e,a),Nf)),o}function O(n,e,t,i=18,s={}){let r=on(n).distanceTo(on(e)),a=new nn(s.r2??t,t,r,i,1,!!s.open,s.ts||0,s.tl||Math.PI*2);return bc(a,Df,n,e),a}var Uf=!1;function Ff(n){Uf=n}function J(n,e,t=[0,0,0]){let i=Math.min(e[0],e[1],e[2]);return Uf&&i>.045?at(new to(e[0],e[1],e[2],2,Math.min(.025,i*.14)),n,t):at(new Dt(e[0],e[1],e[2]),n,t)}function he(n,e,t=.04,i=[0,0,0]){return at(new to(e[0],e[1],e[2],2,Math.min(t,e[0]/2.1,e[1]/2.1,e[2]/2.1)),n,i)}function Ht(n,e,t,i){let s=on(n).distanceTo(on(e)),r=new Dt(s,i,t);return bc(r,O_,n,e),r}function Gt(n,e,t=20,i=14){return at(new gn(e,t,i),n)}function Kt(n,e,t=64,i=8,s=!1){return new Ls(new _r(n.map(on),s,"catmullrom",.5),t,e,i,s)}function ln(n,e,t,i=32){let s=new cs(n.map(r=>new ne(r[0],r[1])),i);return bc(s,Df,e,t),s}function ht(n,e,t,i="y",s=8,r=32,a=Math.PI*2){let o=new Ei(e,t,s,r,a),l=i==="y"?[Math.PI/2,0,0]:i==="x"?[0,Math.PI/2,0]:[0,0,0];return at(o,n,l)}function Et(n,e=[]){let t=new xr(n.map(i=>new ne(i[0],i[1])));for(let i of e)t.holes.push(new Ps(i.map(s=>new ne(s[0],s[1]))));return t}function Ut(n,e,t={}){let i=new Ds(n,{depth:e,bevelEnabled:!!t.bevel,bevelSize:t.bevel||0,bevelThickness:t.bevel||0,bevelSegments:1,curveSegments:t.cs||12,steps:t.steps||1});return i.translate(0,0,-e/2),i}function Ci(n,e,t,i=20){let s=[];for(let r=0;r<i;r++){let a=-r/i*Math.PI*2;s.push([n+t*Math.cos(a),e+t*Math.sin(a)])}return s}function Fr(n,e,t="z"){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=r/e;i.setXYZ(s,(e-a)*Math.sin(o),e-(e-a)*Math.cos(o),i.getZ(s))}return i.needsUpdate=!0,n.computeVertexNormals(),n}function Ji(n,e,t,i=!0){let s=[O(n,e,t,12)];if(!i)return s;let r=on(n),a=on(e).sub(r),o=a.length();a.normalize();let l=new Jt().setFromUnitVectors(Lf,a),c=Math.max(t*1.7,.045);for(let h=c*.6,u=0;h<o-c*.3;h+=c,u++){let d=new Ei(t*1,t*.17,3,10),f=new Jt().setFromEuler(new ni(u%2?.3:-.3,0,0));d.applyMatrix4(new rt().compose(r.clone().addScaledVector(a,h),l.clone().multiply(f),Nf)),s.push(d)}return s}function Or(n,e,t,i,s){let r=on(n),a=on(e),o=on(t),c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,d])=>r.clone().addScaledVector(a,u*i).addScaledVector(o,d*i).toArray()),h=[];for(let u=0;u<4;u++)h.push(O(c[u],c[(u+1)%4],s,6));for(let u of c)h.push(Gt(u,s,6,4));return h}function xi(n,e,t,i,s=0){let r=[],a=Math.round(n/t),o=Math.round(e/t);for(let l=0;l<=a;l++){let c=-n/2+l*n/a;r.push(O([c,s,-e/2-t*.3],[c,s,e/2+t*.3],i,6))}for(let l=0;l<=o;l++){let c=-e/2+l*e/o;r.push(O([-n/2-t*.3,s+i*1.9,c],[n/2+t*.3,s+i*1.9,c],i,6))}return r}function Br(n,e,t,i=0){let s=[],r=Math.round(n/t),a=Math.round(e/t);for(let o=0;o<=r;o++)for(let l=0;l<=a;l++)s.push([-n/2+o*n/r,i,-e/2+l*e/a]);return s}function Ki(n,e,t,i,s=0,r=.035,a=.22,o=!1){let l=[],c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[h,u]of c)l.push(O([n+h*i,s,e+u*i],[n+h*i,s+t,e+u*i],r,8));if(o)for(let[h,u]of[[0,-1],[1,0],[0,1],[-1,0]])l.push(O([n+h*i,s,e+u*i],[n+h*i,s+t,e+u*i],r*.85,8));for(let h=s+.1;h<s+t;h+=a)l.push(...Or([n,h,e],[1,0,0],[0,0,1],i+r*.3,r*.55));return l}function iu(n,e,t,i,s,r=.03,a=.2){let o=[];for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(O([n,t+l*s,i+c*s],[e,t+l*s,i+c*s],r,8));for(let l=n+.08;l<e;l+=a)o.push(...Or([l,t,i],[0,1,0],[0,0,1],s+r*.3,r*.55));return o}function Tc(n,e,t=.3,i=.2,s=.025){let r=Et([[-i/2,-t/2],[i/2,-t/2],[i/2,-t/2+s],[s/2,-t/2+s],[s/2,t/2-s],[i/2,t/2-s],[i/2,t/2],[-i/2,t/2],[-i/2,t/2-s],[-s/2,t/2-s],[-s/2,-t/2+s],[-i/2,-t/2+s]]),a=on(n).distanceTo(on(e)),o=Ut(r,a);return bc(o,Lf,n,e),o}function B_(n,e=1/1.2){let t=n.attributes.position,i=n.attributes.normal,s=new Float32Array(t.count*2);for(let r=0;r<t.count;r+=3){let a=0,o=0,l=0;for(let c=0;c<3;c++)a+=Math.abs(i.getX(r+c)),o+=Math.abs(i.getY(r+c)),l+=Math.abs(i.getZ(r+c));for(let c=0;c<3;c++){let h=r+c,u=t.getX(h),d=t.getY(h),f=t.getZ(h);a>=o&&a>=l?(s[h*2]=f*e,s[h*2+1]=d*e):o>=l?(s[h*2]=u*e,s[h*2+1]=f*e):(s[h*2]=u*e,s[h*2+1]=d*e)}}return n.setAttribute("uv",new Xe(s,2)),n}function If(n,e=!1){n.index&&(n=n.toNonIndexed());for(let t of Object.keys(n.attributes))["position","normal","uv"].includes(t)||n.deleteAttribute(t);return n.attributes.normal||n.computeVertexNormals(),(!e||!n.attributes.uv)&&B_(n),n.morphAttributes={},n.clearGroups(),n}function Of(n,e=!1){if(n=[].concat(n).flat(),n.length===1)return If(n[0],e);let t=n.map(s=>If(s,e)),i=Pf(t,!1);return t.forEach(s=>s.dispose()),i}function vi(n,e,t,i,s,r,a=0,o=0){let[l,c,h]=n,u=[[-e/2,0,-t/2],[e/2,0,-t/2],[e/2,0,t/2],[-e/2,0,t/2]],d=[[-i/2+a,r,-s/2+o],[i/2+a,r,-s/2+o],[i/2+a,r,s/2+o],[-i/2+a,r,s/2+o]],f=[...u,...d].map(g=>[g[0]+l,g[1]+c,g[2]+h]),p=[[0,1,2,3].reverse(),[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],_=[];for(let g of p)_.push(...f[g[0]],...f[g[1]],...f[g[2]],...f[g[0]],...f[g[2]],...f[g[3]]);let m=new St;return m.setAttribute("position",new Xe(_,3)),m.computeVertexNormals(),m}function wc(n,e,t=!1){let i=e[0].length,s=[],r=[];n.forEach((l,c)=>e[c].forEach(([h,u])=>s.push(l,h,u)));for(let l=0;l<n.length-1;l++)for(let c=0;c<i;c++){let h=l*i+c,u=l*i+(c+1)%i,d=h+i,f=u+i;r.push(h,d,u,u,d,f)}let a=(l,c)=>{let h=s.length/3,u=0,d=0;e[l].forEach(([f,p])=>{u+=f/i,d+=p/i}),s.push(n[l],u,d);for(let f=0;f<i;f++){let p=l*i+f,_=l*i+(f+1)%i;c?r.push(h,p,_):r.push(h,_,p)}};a(0,!1),a(n.length-1,!0);let o=new St;if(o.setAttribute("position",new Xe(s,3)),o.setIndex(r),t){let l=o.toNonIndexed();return l.computeVertexNormals(),l}return o.computeVertexNormals(),o.toNonIndexed()}function no(n,e,t,i="z"){let s=e*.62,r=[[s,-t/2],[e*.9,-t/2],[e,-t*.38],[e,t*.38],[e*.9,t/2],[s,t/2]],a=new cs(r.map(l=>new ne(l[0],l[1])),40),o=i==="z"?[Math.PI/2,0,0]:[0,0,Math.PI/2];return at(a,n,o)}function io(n,e,t,i="z"){let[s,r,a]=n,o=i==="z"?[[s,r,a-t*.42],[s,r,a+t*.42]]:[[s-t*.42,r,a],[s+t*.42,r,a]],l=[O(o[0],o[1],e*.6,24)],c=Math.sign(i==="z"?a||1:s||1),h=i==="z"?[[s,r,a+c*t*.42],[s,r,a+c*t*.52]]:[[s+c*t*.42,r,a],[s+c*t*.52,r,a]];return l.push(O(h[0],h[1],e*.25,16)),l}var so=class n extends yt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Ne(t.color):new Ne(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Rn,u=new C,d=new C,f=new C,p=new rt,_=new C(0,0,-1),m=new Bt,g=new C,v=new C,M=new Bt,y=new rt,A=new Nt(r,a,{samples:c,type:qt}),b=new Pt({name:l.name!==void 0?l.name:"unspecified",uniforms:xn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});b.uniforms.tDiffuse.value=A.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=y,this.material=b,this.onBeforeRender=function(x,S,P){let w=this.getReflectionCamera(P);if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(P.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(d,f),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(d),p.extractRotation(P.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(f),v.subVectors(d,_),v.reflect(u).negate(),v.add(d),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(u),w.lookAt(v),w.far=P.far,w.updateMatrixWorld(),w.projectionMatrix.copy(P.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(w.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=w.projectionMatrix;w.isOrthographicCamera?(M.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],M.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],M.z=-P.far,M.w=1):(M.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],M.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],M.z=-1,M.w=(1+U.elements[10])/U.elements[14]),m.multiplyScalar(2/m.dot(M)),U.elements[2]=m.x,U.elements[6]=m.y,w.isOrthographicCamera?(U.elements[10]=m.z-o,U.elements[14]=m.w-1):(U.elements[10]=m.z+1-o,U.elements[14]=m.w),i.visible=!1;let k=x.getRenderTarget(),I=x.xr.enabled,B=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(A),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,w),x.xr.enabled=I,x.shadowMap.autoUpdate=B,x.setRenderTarget(k);let X=P.viewport;X!==void 0&&x.state.viewport(X),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),i.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};so.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var ro={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ne},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new rt},cameraProjectionMatrixInverse:{value:new rt},cameraWorldMatrix:{value:new rt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ao={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ac={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Bf(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=z_(e),i=t.length,s=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=t[a],l=2*Math.PI*o/i,c=new C(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new Gi(s,e,e);return r.wrapS=ti,r.wrapT=ti,r.needsUpdate=!0,r}function z_(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=a++;r++,s--}return i}var oo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:su(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ne},cameraProjectionMatrixInverse:{value:new rt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function su(n,e,t){let i=k_(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let a=i[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<n-1?",":")"}`}return s}function k_(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,a=Math.pow(s/(n-1),t);i.push(new C(Math.cos(r),Math.sin(r),a))}return i}var Rc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=e-d,_=t-f,m,g;p>_?(m=1,g=0):(m=0,g=1);let v=p-m+h,M=_-g+h,y=p-1+2*h,A=_-1+2*h,b=l&255,x=c&255,S=this.perm[b+this.perm[x]]%12,P=this.perm[b+m+this.perm[x+g]]%12,w=this.perm[b+1+this.perm[x+1]]%12,D=.5-p*p-_*_;D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[S],p,_));let U=.5-v*v-M*M;U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[P],v,M));let k=.5-y*y-A*A;return k<0?r=0:(k*=k,r=k*k*this._dot(this.grad3[w],y,A)),70*(i+s+r)}noise3d(e,t,i){let s,r,a,o,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(i+c),f=1/6,p=(h+u+d)*f,_=h-p,m=u-p,g=d-p,v=e-_,M=t-m,y=i-g,A,b,x,S,P,w;v>=M?M>=y?(A=1,b=0,x=0,S=1,P=1,w=0):v>=y?(A=1,b=0,x=0,S=1,P=0,w=1):(A=0,b=0,x=1,S=1,P=0,w=1):M<y?(A=0,b=0,x=1,S=0,P=1,w=1):v<y?(A=0,b=1,x=0,S=0,P=1,w=1):(A=0,b=1,x=0,S=1,P=1,w=0);let D=v-A+f,U=M-b+f,k=y-x+f,I=v-S+2*f,B=M-P+2*f,X=y-w+2*f,G=v-1+3*f,re=M-1+3*f,H=y-1+3*f,Y=h&255,se=u&255,be=d&255,Be=this.perm[Y+this.perm[se+this.perm[be]]]%12,Z=this.perm[Y+A+this.perm[se+b+this.perm[be+x]]]%12,de=this.perm[Y+S+this.perm[se+P+this.perm[be+w]]]%12,Te=this.perm[Y+1+this.perm[se+1+this.perm[be+1]]]%12,Pe=.6-v*v-M*M-y*y;Pe<0?s=0:(Pe*=Pe,s=Pe*Pe*this._dot3(this.grad3[Be],v,M,y));let ve=.6-D*D-U*U-k*k;ve<0?r=0:(ve*=ve,r=ve*ve*this._dot3(this.grad3[Z],D,U,k));let Ie=.6-I*I-B*B-X*X;Ie<0?a=0:(Ie*=Ie,a=Ie*Ie*this._dot3(this.grad3[de],I,B,X));let pt=.6-G*G-re*re-H*H;return pt<0?o=0:(pt*=pt,o=pt*pt*this._dot3(this.grad3[Te],G,re,H)),32*(s+r+a+o)}noise4d(e,t,i,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,_=(e+t+i+s)*l,m=Math.floor(e+_),g=Math.floor(t+_),v=Math.floor(i+_),M=Math.floor(s+_),y=(m+g+v+M)*c,A=m-y,b=g-y,x=v-y,S=M-y,P=e-A,w=t-b,D=i-x,U=s-S,k=P>w?32:0,I=P>D?16:0,B=w>D?8:0,X=P>U?4:0,G=w>U?2:0,re=D>U?1:0,H=k+I+B+X+G+re,Y=a[H][0]>=3?1:0,se=a[H][1]>=3?1:0,be=a[H][2]>=3?1:0,Be=a[H][3]>=3?1:0,Z=a[H][0]>=2?1:0,de=a[H][1]>=2?1:0,Te=a[H][2]>=2?1:0,Pe=a[H][3]>=2?1:0,ve=a[H][0]>=1?1:0,Ie=a[H][1]>=1?1:0,pt=a[H][2]>=1?1:0,Ge=a[H][3]>=1?1:0,et=P-Y+c,it=w-se+c,Q=D-be+c,_e=U-Be+c,fe=P-Z+2*c,Ae=w-de+2*c,pe=D-Te+2*c,qe=U-Pe+2*c,De=P-ve+3*c,tt=w-Ie+3*c,st=D-pt+3*c,ot=U-Ge+3*c,L=P-1+4*c,Ft=w-1+4*c,$e=D-1+4*c,dt=U-1+4*c,ce=m&255,mt=g&255,Ue=v&255,Ve=M&255,R=o[ce+o[mt+o[Ue+o[Ve]]]]%32,E=o[ce+Y+o[mt+se+o[Ue+be+o[Ve+Be]]]]%32,z=o[ce+Z+o[mt+de+o[Ue+Te+o[Ve+Pe]]]]%32,le=o[ce+ve+o[mt+Ie+o[Ue+pt+o[Ve+Ge]]]]%32,ee=o[ce+1+o[mt+1+o[Ue+1+o[Ve+1]]]]%32,oe=.6-P*P-w*w-D*D-U*U;oe<0?h=0:(oe*=oe,h=oe*oe*this._dot4(r[R],P,w,D,U));let ge=.6-et*et-it*it-Q*Q-_e*_e;ge<0?u=0:(ge*=ge,u=ge*ge*this._dot4(r[E],et,it,Q,_e));let K=.6-fe*fe-Ae*Ae-pe*pe-qe*qe;K<0?d=0:(K*=K,d=K*K*this._dot4(r[z],fe,Ae,pe,qe));let te=.6-De*De-tt*tt-st*st-ot*ot;te<0?f=0:(te*=te,f=te*te*this._dot4(r[le],De,tt,st,ot));let me=.6-L*L-Ft*Ft-$e*$e-dt*dt;return me<0?p=0:(me*=me,p=me*me*this._dot4(r[ee],L,Ft,$e,dt)),27*(h+u+d+f+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var lo=class n extends Dn{constructor(e,t,i=512,s=512,r,a,o){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Bf(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Nt(this.width,this.height,{type:qt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Pt({defines:Object.assign({},ro.defines),uniforms:xn.clone(ro.uniforms),vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ea,this.normalMaterial.blending=fn,this.pdMaterial=new Pt({defines:Object.assign({},oo.defines),uniforms:xn.clone(oo.uniforms),vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Pt({defines:Object.assign({},ao.defines),uniforms:xn.clone(ao.uniforms),vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,blending:fn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Pt({uniforms:xn.clone(Ai.uniforms),vertexShader:Ai.vertexShader,fragmentShader:Ai.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:La,blendDst:Fs,blendEquation:si,blendSrcAlpha:Da,blendDstAlpha:Fs,blendEquationAlpha:si}),this.blendMaterial=new Pt({uniforms:xn.clone(Ac.uniforms),vertexShader:Ac.vertexShader,fragmentShader:Ac.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:wl,blendSrc:La,blendDst:Fs,blendEquation:si,blendSrcAlpha:Da,blendDstAlpha:Fs,blendEquationAlpha:si}),this._fsQuad=new Ri(null),this._originalClearColor=new Ne,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new pi;s.format=gi,s.type=Yi,this.normalRenderTarget=new Nt(this.width,this.height,{minFilter:$t,magFilter:$t,type:qt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=su(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Rc,i=e*e*4,s=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Gi(s,e,e,qn,Tn);return r.wrapS=ti,r.wrapT=ti,r.needsUpdate=!0,r}};lo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function H_(n,e){let t=new Float32Array(n*n),i=e>>>0;for(let s=0;s<t.length;s++)i=i*1664525+1013904223>>>0,t[s]=i/4294967296;return t}function G_(n,e,t,i,s){let r=Math.floor(i),a=Math.floor(s),o=i-r,l=s-a,c=o*o*(3-2*o),h=l*l*(3-2*l),u=(r%e+e)%e,d=(a%t+t)%t,f=(u+1)%e,p=(d+1)%t,_=n[d*e+u],m=n[d*e+f],g=n[p*e+u],v=n[p*e+f];return _+(m-_)*c+(g-_)*h+(_-m-g+v)*c*h}function Gs(n,e=4,t=5,i=1,s=1,r=1){let a=new Float32Array(n*n),o=[];for(let c=0;c<t;c++){let h=e*(1<<c);o.push(H_(Math.round(h*s)*Math.round(h*r),i+c*97))}let l=0;for(let c=0;c<t;c++)l+=Math.pow(.5,c);for(let c=0;c<n;c++)for(let h=0;h<n;h++){let u=0;for(let d=0;d<t;d++){let f=e*(1<<d),p=Math.round(f*s),_=Math.round(f*r);u+=Math.pow(.5,d)*G_(o[d],p,_,h/n*p,c/n*_)}a[c*n+h]=u/l}return a}function Zn(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d"),s=i.createImageData(n,n),r=s.data;for(let a=0;a<n*n;a++){let[o,l,c]=e(a);r[a*4]=o,r[a*4+1]=l,r[a*4+2]=c,r[a*4+3]=255}return i.putImageData(s,0,0),t}function Fn(n,e,t=1){let i=new As(n);return i.wrapS=i.wrapT=ti,i.repeat.set(t,t),i.anisotropy=8,i.colorSpace=e?un:_i,i.needsUpdate=!0,i}var pn=n=>[n>>16&255,n>>8&255,n&255],Pi=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),ru=n=>Math.max(0,Math.min(255,n));function zf(n=512){let e=Gs(n,4,5,3),t=Gs(n,8,4,11),i=Gs(n,2,4,21,1,24),s=Gs(n,2,3,41),r={};r.grainR=Fn(Zn(n,h=>{let u=150+(e[h]-.5)*120+(t[h]-.5)*60;return[u,u,u]}),!1,2),r.brushedR=Fn(Zn(n,h=>{let u=120+(i[h]-.5)*170+(t[h]-.5)*40;return[u,u,u]}),!1,1.5),r.brushedB=Fn(Zn(n,h=>{let u=128+(i[h]-.5)*220;return[u,u,u]}),!1,1.5),r.scaleC=Fn(Zn(n,h=>{let u=e[h],d=t[h],f=Pi(pn(4869970),pn(7172468),u),p=d>.62?Pi(f,pn(3817284),(d-.62)*2):f;return s[h]>.66?Pi(p,pn(6968386),(s[h]-.66)*1.6):p}),!0,1.2),r.bump=Fn(Zn(n,h=>{let u=128+(t[h]-.5)*200;return[u,u,u]}),!1,2),r.concreteC=Fn(Zn(n,h=>{let u=e[h]*.7+t[h]*.3,d=Pi(pn(10131084),pn(12104874),u);return t[h]>.74&&(d=Pi(d,pn(7301988),.55)),d}),!0,1),r.rustC=Fn(Zn(n,h=>{let u=e[h],d=Pi(pn(5978660),pn(9067059),u);return t[h]>.6&&(d=Pi(d,pn(3947064),(t[h]-.6)*2)),d}),!0,1.5),r.woodC=Fn(Zn(n,h=>{let u=Math.floor(h/n),d=h%n,f=Math.sin(u/n*60+i[h]*14)*.5+.5;return Pi(pn(8018489),pn(10517072),f*.7+t[h]*.3)}),!0,1),r.paintR=Fn(Zn(n,h=>{let u=95+(e[h]-.5)*50;return[u,u,u]}),!1,2);let a=Gs(n,3,4,77),o=Gs(n,3,4,131);r.camoC=Fn(Zn(n,h=>{let u=pn(5593391);return a[h]>.56&&(u=pn(3816740)),o[h]>.58&&(u=pn(6179379)),a[h]>.5&&o[h]<.36&&(u=pn(1908506)),Pi(u,[ru(u[0]+10),ru(u[1]+10),ru(u[2]+8)],t[h]*.5)}),!0,1),r.navalC=Fn(Zn(n,h=>{let u=e[h]*.5+i[h]*.5;return Pi(pn(8095628),pn(9411231),u)}),!0,1),r.treadB=Fn(Zn(n,h=>{let u=Math.floor(h/n),f=h%n/n*40,p=u/n,_=(f+Math.abs(p-.5)*3)%1<.45&&Math.abs(p-.5)<.42?255:60;return[_,_,_]}),!1,1);let l=Gs(n,6,5,501),c=Zn(n,h=>{let u=h%n,d=h/n|0,f=l[d*n+(u+1)%n]-l[d*n+(u-1+n)%n],p=l[(d+1)%n*n+u]-l[(d-1+n)%n*n+u],_=-f*6,m=-p*6,g=1,v=Math.hypot(_,m,g);return[(_/v*.5+.5)*255,(m/v*.5+.5)*255,(g/v*.5+.5)*255]});return r.waterN=Fn(c,!1,6),r.waterN2=Fn(c,!1,3),r}var bt=Math.PI;function zr(n,e,t,i,s="steel",r=0,a=0,o="yellow"){let l=[[0,0]];for(let c=0;c<6;c++)l.push([Math.cos(c*bt/3)*t*2.04,Math.sin(c*bt/3)*t*2.04]);if(e>7)for(let c=0;c<12;c++){let h=c*bt/6,u=c%2?2.04*1.732:4.08;l.push([Math.cos(h)*t*u,Math.sin(h)*t*u])}l.slice(0,e).forEach(([c,h],u)=>{n.part("Bar",O([-i/2,r+c,a+h],[i/2,r+c,a+h],t,28),s),n.part("Mill colour code",O([i/2,r+c,a+h],[i/2+.006,r+c,a+h],t*.995,28),u%3?o:"teal")})}function V_(n){for(let r of[-1,1]){n.part("Track",[he([0,.32,r],[3,.5,.5],.2)],"dark");for(let a of[-1.25,-.4,.4,1.25])n.part("Roller",O([a,.32,r-.28],[a,.32,r+.28],.2,16),"steel")}n.part("Track frame",J([0,.55,0],[1.4,.18,1.6]),"dark"),n.part("Slew ring",O([0,.62,0],[0,.74,0],.8,32),"steel"),n.part("Upper body",he([-.25,1.15,0],[2.3,.8,1.8],.12),"yellow",{xray:!0}),n.part("Counterweight",he([-1.5,1.12,0],[.45,.78,1.85],.15),"dark"),n.part("Cab",he([.55,1.98,-.5],[.85,.95,.75],.07),"glass",{xray:!0}),n.part("Engine",he([-.55,1.15,.2],[.9,.55,.9],.05),"dark");let e=[.9,1.3,.25],t=[2.55,3.05,.25],i=[3.55,1.05,.25];n.part("Boom",[Ht(e,t,.32,.36),Gt(t,.2)],"yellow"),n.part("Arm",Ht(t,i,.26,.3),"yellow"),n.part("Bucket",[Ut(Et([[0,0],[.55,.05],[.75,-.35],[.5,-.75],[.1,-.62],[.08,-.2]]),.6)].map(r=>at(r,[i[0]-.2,i[1]+.05,.25])),"dark");let s=(r,a,o,l,c)=>{let h=new C(...r),u=new C(...a),d=h.clone().lerp(u,.58).toArray();n.part(c+" barrel",O(r,d,o,20),"tealPaint",{focus:!0}),n.part(c+" rod",O(d,a,l,20),"chrome",{focus:!0})};s([.75,.92,.55],[2,2.45,.55],.11,.065,"Boom cylinder"),s([.75,.92,-.05],[2,2.45,-.05],.11,.065,"Boom cylinder"),s([2.2,2.9,.25],[3.05,3.35,.25],.09,.055,"Arm cylinder"),s([3,2.4,.25],[3.45,1.4,.25],.08,.05,"Bucket cylinder")}function kf(n=6.4,e=1.25,t=1.15){let r=[],a=[],o=u=>{let d=u/(n/2);return d>.35?e*Math.max(0,Math.cos((d-.35)/.65*bt/2))**.7:d<-.75?e*(.78+.22*(1-(-.75-d)/.25)):e},l=u=>{let d=u/(n/2);return d>.55?(d-.55)*1.4:0};for(let u=0;u<=48;u++){let d=-n/2+n*u/48,f=Math.max(.02,o(d)),p=l(d);for(let _=0;_<=18;_++){let m=bt*_/18,g=Math.cos(m),v=Math.sin(m);r.push(d,p+(t-p)*(1-Math.abs(v)**.28),f*Math.sign(g)*Math.abs(g)**.28)}}let c=19;for(let u=0;u<48;u++)for(let d=0;d<18;d++){let f=u*c+d,p=f+c;a.push(f,p,f+1,p,p+1,f+1)}for(let u=0;u<48;u++){let d=u*c,f=(u+1)*c;a.push(d,d+18,f,f,d+18,f+18)}let h=new St;return h.setAttribute("position",new Xe(r,3)),h.setIndex(a),h.computeVertexNormals(),h}function au(n,e=8,t=3.6){let i=a=>{let o=[];for(let l=0;l<=16;l++){let c=bt*l/16,h=Math.cos(c),u=Math.sin(c);o.push([(1.3-a)*Math.sign(h)*Math.abs(h)**.28,a+(1.5-a)*(1-Math.abs(u)**.28)])}return o},s=(a,o)=>Et([...i(a),...i(o).reverse()]),r=Ut(s(0,.05),t);n.part("Hull shell plating",r,"steel",{xray:!0});for(let a=0;a<e;a++){let o=-t/2+.2+a*(t-.4)/(e-1);n.part("Frame",at(Ut(s(.05,.22),.06),[0,0,o]),a===e>>1?"yellow":"tealPaint",{focus:a===e>>1})}n.part("Deck stringer",[J([-1.05,1.42,0],[.12,.08,t]),J([1.05,1.42,0],[.12,.08,t])],"dark"),n.part("Keel",J([0,.06,0],[.1,.12,t]),"dark")}function W_(n,e,t,i,s,r,a,o,l="Reinforcement cage",c=!1){let h=[];for(let[d,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])h.push(...Ji([e,i+d*r,s+f*r],[t,i+d*r,s+f*r],a,!0));n.part(l+" main bars",h,"rebar",{focus:c});let u=[];for(let d=e+.1;d<t;d+=o)u.push(...Or([d,i,s],[0,1,0],[0,0,1],r+a*.9,a*.5));n.part(l+" stirrups",u,"rebar")}function Hf(n,e=1.05,t=.95,i=0,s=3,r="Wire coil"){let a=[];for(let l=0;l<s;l++){let c=e-l*.09,h=34,u=[];for(let d=0;d<=h*24;d++){let f=d/24*2*bt;u.push([c*Math.cos(f),i+.03+(t-.06)*(d/(h*24)),c*Math.sin(f)])}a.push(Kt(u,.014,h*24,4))}n.part(r,a,"wire");let o=[];for(let l=0;l<4;l++){let c=l*bt/2+.4,h=Math.cos(c),u=Math.sin(c);o.push(J([(e+.02)*h,i+t/2,(e+.02)*u],[.012,t+.02,.07],[0,-c,0]),J([(e-(s-1)*.09-.03)*h,i+t/2,(e-(s-1)*.09-.03)*u],[.012,t+.02,.07],[0,-c,0]))}n.part("Strapping",o,"yellow")}function Gf(n,e){let r=bt*.025,a=bt*1.45;n.part("Mill shell (cut-away)",O([-4/2,1.55,0],[4/2,1.55,0],1.2,48,{open:!0,ts:r,tl:a}),"dark",{xray:!0,double:!0}),n.part("Mill heads",[ln([[0,-.02],[1.2,-.02],[1.2,.02],[0,.02]],[-4/2-.02,1.55,0],[-4/2+.02,1.55,0],48)],"tealPaint",{xray:!0}),n.part("Girth gear",ht([1.3,1.55,0],1.2+.08,.07,"x",8,64),"yellow"),n.part("Trunnions",[O([-4/2-.6,1.55,0],[-4/2,1.55,0],.35,24),O([4/2,1.55,0],[4/2+.6,1.55,0],.35,24)],"steel"),n.part("Bearings",[he([-4/2-.35,1.55*.5-.1,0],[.5,1.55-.2,.9],.05),he([4/2+.35,1.55*.5-.1,0],[.5,1.55-.2,.9],.05)],"tealPaint");let o=[];for(let d=0;d<14;d++){let f=r+bt/2+d*a/13;o.push(J([0,1.55+(1.2-.06)*Math.cos(f),(1.2-.06)*Math.sin(f)],[4-.1,.1,.07],[f,0,0]))}let l=n.part("Liners & lifters",o.map(d=>d),"steel"),c=Yn(11),h=[];for(let d=0;d<95;d++){let f=bt*(.75+c()*.5),p=(1.2-.2)*Math.sqrt(.3+c()*.7);h.push([(c()-.5)*(4-.3),1.55+p*Math.cos(f),p*Math.sin(f),.1+c()*.07])}let u=n.inst("Grinding balls",new gn(1,14,10),"chrome",h,{focus:!0});if(e){let d=[];for(let p=0;p<160;p++){let _=bt*(.7+c()*.6),m=(1.2-.15)*Math.sqrt(c());d.push([(c()-.5)*(4-.2),1.55+m*Math.cos(_),m*Math.sin(_),.03+c()*.05])}n.inst("Ore",new yr(1,0),"ore",d);let f=[];for(let p=0;p<120;p++){let _=c()*bt*2,m=Math.sqrt(c())*.7;f.push([4/2+1.1+Math.cos(_)*m,.05+(.7-m)*.5*c(),Math.sin(_)*m,.04+c()*.06])}n.inst("Ground ore",new yr(1,0),"ore",f)}n.tick(d=>{let f=Math.sin(d*.5)*.35;l.rotation.x=f,l.position.set(l.userData.base?.x||0,(l.userData.base?.y||0)+1.55-1.55*Math.cos(f),(l.userData.base?.z||0)-1.55*Math.sin(f)),u.rotation.x=Math.sin(d*1.3)*.04})}var Vt={PLATES:[n=>{for(let e=0;e<3;e++)n.part("Quarto plate",he([0,.07+e*.15,0],[5.2,.12,2.6],.02,[0,(e-1)*.04,0]),"plate");n.part("Plate marking",J([2.1,.37,.8],[.7,.004,.3],[0,.04,0]),"yellow"),n.part("Plate marking",J([2.1,.375,.4],[.4,.004,.08],[0,.04,0]),"tealPaint")},n=>{let e=Fr(new Dt(5.2,.1,2.6,60,1,1),3.2);n.part("Plate being formed",e,"plate",{focus:!0});let t=[n.part("Top roll",O([0,0,-1.6],[0,0,1.6],.32,40),"chrome",{pos:[0,.38,0]}),n.part("Lower roll",O([0,0,-1.6],[0,0,1.6],.3,40),"chrome",{pos:[-.78,-.26,0]}),n.part("Lower roll",O([0,0,-1.6],[0,0,1.6],.3,40),"chrome",{pos:[.78,-.26,0]})];n.part("Bending machine frame",[he([0,0,-1.75],[2.6,1.5,.25],.05),he([0,0,1.75],[2.6,1.5,.25],.05),J([0,-.7,0],[2.6,.2,3.7])],"tealPaint",{xray:!0}),n.tick(i=>t.forEach((s,r)=>s.rotation.z=(r?-1:1)*i*.8))},n=>au(n),n=>{n.part("Hull",kf(),"hull",{xray:!0,double:!0}),n.part("Boot-top",at(kf(6.42,1.262,.32),[0,-.002,0]),"tealPaint"),n.part("Deck",J([-.1,1.16,0],[5,.03,2.3]),"dark"),n.part("Superstructure",[he([-2.45,1.75,0],[.8,1.2,1.9],.04),J([-2.45,2.42,0],[.6,.14,2.3])],"white"),n.part("Bridge windows",J([-2.04,2.15,0],[.02,.16,1.5]),"glass"),n.part("Funnel",he([-2.85,2.25,0],[.35,.7,.45],.05),"tealPaint");let e=["tealPaint","yellow","steel","tealPaint","dark","yellow"],t=Yn(3);for(let i=0;i<6;i++)for(let s=-1;s<=1;s++)for(let r=0;r<2+(i%3===1);r++)n.part("Container",he([-1.6+i*.72,1.43+r*.5,s*.68],[.66,.48,.62],.02),e[Math.floor(t()*e.length)]);n.part("Hull steel plates (SIDENOR)",J([.8,.6,1.26],[2.4,.7,.01]),"plate",{focus:!0})}],ROUND_BARS:[n=>zr(n,7,.24,5.2),n=>{n.part("Raw bar",O([-2.6,.28,-.75],[2.6,.28,-.75],.25,32),"scale"),n.part("Machined & chromed rod",ln([[0,-2.55],[.13,-2.55],[.15,-2.48],[.15,-2.1],[.18,-2.05],[.2,-2],[.2,2.3],[.16,2.35],[.16,2.55],[0,2.55]],[-2.6,.3,.35],[2.6,.3,.35],48),"chrome",{focus:!0});let e=[];for(let t=2.25;t<2.58;t+=.035)e.push(ht([t,.3,.35],.16,.012,"x",4,24));n.part("Thread",e,"chrome")},n=>{n.part("Cylinder barrel",ln([[.42,-1.5],[.5,-1.5],[.5,1.5],[.42,1.5]],[-2.2,.5,0],[.8,.5,0],48),"tealPaint",{xray:!0,double:!0}),n.part("Piston",O([-.5,.5,0],[-.2,.5,0],.41,40),"dark"),n.part("Seals",[ht([-.44,.5,0],.41,.025,"x"),ht([-.26,.5,0],.41,.025,"x")],"yellow"),n.part("Piston rod (SBQ steel)",O([-.2,.5,0],[2.6,.5,0],.2,40),"chrome",{focus:!0}),n.part("End caps",[O([-2.35,.5,0],[-2.15,.5,0],.55,40),O([.75,.5,0],[1,.5,0],.55,40)],"steel"),n.part("Clevis eyes",[ht([-2.6,.5,0],.18,.08,"z",10,32),ht([2.8,.5,0],.16,.07,"z",10,32)],"steel"),n.part("Hydraulic ports",[O([-1.9,.5+.48,0],[-1.9,.5+.75,0],.07),O([.5,.5+.48,0],[.5,.5+.75,0],.07)],"yellow")},n=>V_(n)],REBAR:[n=>{for(let e=-2;e<=2;e++)n.part("SD rebar",Ji([-2.6,.16+(e%2?.2:0),e*.42],[2.6,.16+(e%2?.2:0),e*.42],.14),"rebar",{focus:e===0});n.part("Product tag",[he([2.75,.2,-.05],[.03,.34,.22],.01)],"tealPaint"),n.part("Tag stripe",J([2.77,.27,-.05],[.006,.07,.22]),"yellow")},n=>{W_(n,-2.5,2.5,.55,0,.38,.06,.28,"Beam cage",!0),n.part("Supports",[J([-1.8,.08,0],[.25,.16,1.2]),J([1.8,.08,0],[.25,.16,1.2])],"wood")},n=>{let e=[];for(let i of[-1.5,1.5])for(let s of[-1.05,1.05])e.push(...Ki(i,s,2.8,.17,0,.035,.24));n.part("Column cages",e,"rebar",{focus:!0});let t=[...iu(-1.7,1.7,2.62,-1.05,.14),...iu(-1.7,1.7,2.62,1.05,.14)];for(let i of[-1.5,1.5])for(let[s,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(O([i+s*.14,2.62+r*.14,-1.2],[i+s*.14,2.62+r*.14,1.2],.03,8));n.part("Beam cages",t,"rebar"),n.part("Slab mesh",xi(3.2,2.2,.2,.014,2.8),"rebar"),n.part("Footings",[-1.5,1.5].flatMap(i=>[-1.05,1.05].map(s=>J([i,.05,s],[.8,.1,.8]))),"concrete")},n=>{let t=[-1.6,0,1.6],i=[-1,1];for(let s=0;s<3;s++){let r=s*1.05;for(let a of t)for(let o of i){let l=s===2&&a===1.6&&o===1;l||n.part("Concrete column",J([a,r+1.05/2,o],[.28,1.05,.28]),"concrete",{xray:!0}),n.part("Column cage",Ki(a,o,1.05+(l?.25:0),.1,r,.02,.2),"rebar",{focus:l})}n.part("Concrete slab",J([0,r+1.05-.06,0],[3.8,.12,2.6]),"concrete",{xray:!0}),n.part("Slab mesh",xi(3.6,2.4,.3,.01,r+1.05-.08),"rebar")}n.part("Foundation",J([0,-.08,0],[4.2,.16,3]),"concrete"),n.part("Tower crane mast",[Ht([-2.6,0,-1.6],[-2.6,4.3,-1.6],.18,.18)],"yellow"),n.part("Crane jib",[Ht([-3.3,4.3,-1.6],[.9,4.3,-1.6],.14,.2),Ht([-2.6,4.3,-1.6],[-2.6,4.75,-1.6],.1,.1)],"yellow"),n.part("Counterweight",J([-3.15,4.15,-1.6],[.35,.3,.3]),"dark"),n.part("Hoist line",O([.3,4.2,-1.6],[.3,3.1,-1.6],.008,4),"dark"),n.part("Lifted cage",Ki(.3,-1.6,.9,.09,2.15,.02,.18),"rebar",{focus:!0})}],MESH:[n=>{for(let e=0;e<4;e++)n.part("Welded mesh sheet",xi(4.4,2.4,.2,.03,.2+e*.14).map(t=>at(t,[e*.05,0,e*.03])),"rebar",{focus:e===3});n.part("Bearers",[J([-1.5,.08,0],[.18,.16,2.8]),J([0,.08,0],[.18,.16,2.8]),J([1.5,.08,0],[.18,.16,2.8])],"wood")},n=>{n.part("Mesh",xi(4.2,2.8,.35,.045,.2),"rebar"),n.inst("Weld nodes",new gn(1,10,8),"hotSoft",Br(4.2,2.8,.35,.245).map(e=>[...e,.06]),{focus:!0}),n.part("Welding electrode bar",[he([0,.9,0],[4.6,.14,.22],.03),he([-2.4,.55,0],[.16,.8,.3],.03),he([2.4,.55,0],[.16,.8,.3],.03)],"tealPaint",{xray:!0})},n=>{n.part("Formwork",J([0,.05,0],[5,.1,3.4]),"wood"),n.part("Edge forms",[J([0,.3,1.72],[5,.5,.04]),J([0,.3,-1.72],[5,.5,.04]),J([2.52,.3,0],[.04,.5,3.4])],"wood");let e=[];for(let t of Br(4.4,3,.75,.1))e.push(O(t,[t[0],t[1]+.06,t[2]],.03,6));n.part("Spacers",e,"yellow"),n.part("Bottom mesh",xi(4.6,3.1,.25,.03,.19),"rebar",{focus:!0}),n.part("Top mesh",xi(4.6,3.1,.25,.03,.42),"rebar"),n.part("Fresh concrete (pour)",J([-1.6,.3,0],[1.7,.4,3.36]),"concrete",{xray:!0})},n=>{n.part("Industrial floor slab",J([0,.15,0],[5.4,.3,3.8]),"concrete",{xray:!0}),n.part("Mesh in slab",xi(5.2,3.6,.3,.02,.1),"rebar",{focus:!0}),n.part("Saw-cut joints",[J([0,.301,0],[5.4,.004,.03]),J([-1.35,.301,0],[.03,.004,3.8]),J([1.35,.301,0],[.03,.004,3.8])],"dark");let e=[],t=[];for(let r of[-2.2,-.8,.6,2])for(let a of[-1.5,-.9])e.push(J([r,1.3,a],[.08,2,.08]));for(let r of[.75,1.45,2.15])for(let a of[-1.5,-.9])t.push(J([-.1,r,a],[4.3,.1,.05]));n.part("Pallet racking uprights",e,"tealPaint"),n.part("Racking beams",t,"yellow");let i=[],s=Yn(5);for(let r of[.8,1.5])for(let a=-1.85;a<1.9;a+=.7)s()>.2&&i.push(he([a,r+.2,-1.2],[.55,.35,.5],.02));n.part("Pallets",i,"white")}],SYSTEMS:[n=>{let e=(t,i,s)=>{let r=[];for(let a of[-.25,.25])r.push(O([-1.6,0,a],[1.6,0,a],.035,8));for(let a=-1.5;a<=1.5;a+=.2)r.push(O([a,.04,-.3],[a,.04,.3],.018,6));return r.map(a=>at(a,s,i))};n.part("Column mesh panel",e(0,[0,0,0],[0,.06,0]),"rebar"),n.part("Column mesh panel",e(0,[0,.05,0],[.1,.16,.1]),"rebar"),n.part("SIDEFIT column mesh",e(0,[0,0,bt/2],[0,1.7,-.9]),"rebar",{focus:!0}),n.part("Bearers",[J([-1,.02,0],[.15,.04,1]),J([1,.02,0],[.15,.04,1])],"wood")},n=>{let e=(t,i)=>{let s=[];for(let r of[-.25,.25])s.push(O([r,0,0],[r,3,0],.03,8));for(let r=.1;r<3;r+=.2)s.push(O([-.28,r,0],[.28,r,0],.016,6));return s.map(r=>at(r,i,[0,t,0]))};n.part("Panel A",e(0,[0,0,-.28]),"rebar",{focus:!0}),n.part("Panel B",e(bt/2,[.28,0,0]),"rebar"),n.part("Panel C (opening)",e(.5,[-.55,0,.25]),"rebar"),n.part("Panel D (opening)",e(bt/2+.9,[.75,0,.7]),"rebar"),n.part("Assembly jig",J([0,.03,0],[1.6,.06,1.6]),"tealPaint")},n=>{n.part("Column cage",Ki(0,0,3.2,.26,.05,.04,.16,!0),"rebar",{focus:!0}),n.part("Starter bars",[-.26,.26].flatMap(e=>[-.26,.26].map(t=>O([e+.05,-.05,t],[e+.05,.7,t],.036,8))),"rebar"),n.part("Base plate",J([0,.02,0],[1,.04,1]),"dark")},n=>{n.part("Footing",J([0,.2,0],[1.8,.4,1.8]),"concrete"),n.part("Concrete column",J([0,2,0],[.7,3.2,.7]),"concrete",{xray:!0}),n.part("Column cage inside",Ki(0,0,3.35,.26,.3,.035,.16,!0),"rebar",{focus:!0}),n.part("Formwork panel (struck)",[he([1.25,1.4,.3],[.06,2.6,.8],.02,[0,0,-.25])],"tealPaint"),n.part("Formwork panel (struck)",[he([-1,1.4,1.05],[.8,2.6,.06],.02,[.2,0,0])],"tealPaint"),n.part("Props",[O([1,2.4,-.2],[1.7,0,-.4],.03,8),O([-.2,2.4,1],[-.4,0,1.6],.03,8)],"yellow")}],BLACK_WIRE:[n=>{Hf(n),n.part("Pallet",[J([0,-.04,0],[2.5,.08,2.5])],"wood")},n=>{Hf(n,.95,.8,0,2);let e=[[.95,.7,0],[1.4,1.2,.2],[2,1.4,.3],[2.6,1.2,.3]];n.part("Wire running out",Kt(e,.016,60,6),"wire",{focus:!0}),n.part("Coil dispenser",[O([0,-.1,0],[0,0,0],1.15,40),O([0,0,0],[0,1,0],.08,12)],"tealPaint"),n.part("Tying tool",[he([2.75,1.15,.3],[.5,.26,.16],.05),O([2.75,1.05,.3],[2.75,.7,.3],.06,12)],"yellow")},n=>{n.part("Rebar",Ji([-2.4,.3,0],[2.4,.3,0],.14),"rebar"),n.part("Rebar",Ji([0,.58,-2],[0,.58,2],.14),"rebar");let e=[];for(let i of[-1,1]){let s=[];for(let r=0;r<=60;r++){let a=r/60*bt*2;s.push([Math.cos(a)*.22*i*.7,.44+Math.sin(a)*.26,Math.cos(a)*.22*.7])}e.push(Kt(s,.022,60,6,!0))}let t=[];for(let i=0;i<=40;i++){let s=i/40*bt*6;t.push([.18+Math.cos(s)*.02,.75+i/40*.35,.16+Math.sin(s)*.02])}e.push(Kt(t,.022,80,6)),n.part("Black annealed tie wire",e,"wire",{focus:!0})},n=>{let e=[];for(let i=-3;i<=3;i++)e.push(...Ji([-2.4,.1,i*.4],[2.4,.1,i*.4],.055,!1));for(let i=-5;i<=5;i++)e.push(...Ji([i*.45,.21,-1.4],[i*.45,.21,1.4],.055,!1));n.part("Rebar mat",e,"rebar");let t=[];for(let i=-3;i<=3;i++)for(let s=-5;s<=5;s++)t.push(at(new Ei(.085,.016,5,14),[s*.45,.155,i*.4],[0,bt/4,0],[1,1.6,1]));n.part("Wire ties",t,"wire",{focus:!0}),n.part("Spacer blocks",Br(4.4,2.4,1.1,0).map(i=>J([i[0],.025,i[2]],[.08,.05,.08])),"concrete")}],BLOOMS:[n=>{for(let e=0;e<2;e++)for(let t=0;t<3-e;t++)n.part("Steel bloom",he([0,.25+e*.5,(t-(2-e)/2)*.52],[5,.48,.48],.05,[0,(e-.5)*.03,0]),"scale",{focus:e===1})},n=>{n.part("Reheating furnace",[he([0,.9,0],[4.6,1.8,2.2],.05)],"refractory",{xray:!0,double:!0,ghost:.32}),n.part("Furnace frame",[J([-2.32,.9,0],[.1,1.9,2.3]),J([2.32,.9,0],[.1,1.9,2.3]),J([0,1.85,0],[4.7,.1,2.3])],"tealPaint");for(let e=0;e<4;e++)n.part("Hot bloom",he([-1.2+e*.8,.55,0],[.45,.45,2],.04),"hot",{focus:!0});n.part("Burners",[-1.6,-.5,.6,1.6].map(e=>O([e,1.4,1.1],[e,1.4,1.45],.1,12)),"yellow"),n.part("Walking beams",[J([0,.28,-.6],[4.2,.1,.12]),J([0,.28,.6],[4.2,.1,.12])],"dark"),n.light([0,.9,0],16738842,3.5,4),n.tick(e=>n.hot(1.6+Math.sin(e*3)*.3))},n=>{let e=i=>(n.part("Roll stand housing",[he([i,1.1,-1.05],[.7,2.2,.3],.04),he([i,1.1,1.05],[.7,2.2,.3],.04),J([i,2.15,0],[.7,.2,2.4])],"tealPaint",{xray:!0}),[n.part("Work roll",O([0,0,-.9],[0,0,.9],.42,40),"chrome",{pos:[i,1.5,0]}),n.part("Work roll",O([0,0,-.9],[0,0,.9],.42,40),"chrome",{pos:[i,.6,0]})]),t=[...e(-.8),...e(.8)];n.part("Hot bloom entering",he([-2.2,1.05,0],[1.9,.44,.44],.04),"hot",{focus:!0}),n.part("Hot bar leaving",O([.8,1.05,0],[2.9,1.05,0],.16,24),"hot"),n.part("Roller table",[-2.6,-2,-1.4,1.6,2.2,2.8].map(i=>O([i,.72,-.4],[i,.72,.4],.1,14)),"steel"),n.tick(i=>{t.forEach((s,r)=>s.rotation.z=(r%2?1:-1)*i*1.6),n.hot(1.5+Math.sin(i*4)*.2)})},n=>{zr(n,19,.14,5,"steel",.62,0,"yellow"),n.part("Bundle straps",[-1.6,0,1.6].map(e=>ht([e,.62,0],.73,.025,"x",6,40)),"dark")}],BORON:[n=>{for(let e=0;e<3;e++)for(let t=0;t<2;t++)n.part("Boron flat bar",he([0,.09+e*.17,(t-.5)*.72],[5,.16,.66],.015,[0,(e-1)*.02,0]),"scale",{focus:e===2&&t===1})},n=>{let e=(i,s)=>at(Ut(Et([[-.55,-.3],[.55,-.3],[.55,.3],[-.55,.3]],[Ci(-.3,0,.06,16),Ci(.3,0,.06,16)]),.14),[i,.07,s],[bt/2,0,0]),t=[];for(let i=0;i<4;i++)for(let s of[-.45,.45])t.push(e(-1.8+i*1.2,s));n.part("Cut blanks",t,"steel"),n.part("Remaining flat",he([2.6,.08,0],[1.4,.16,.66],.015),"scale"),n.part("Laser / plasma head",[he([1.85,1.25,0],[.3,.5,.3],.04),O([1.85,1,0],[1.85,.85,0],.06,12,{r2:.02})],"tealPaint"),n.part("Gantry",[J([1.85,1.55,0],[.15,.1,2.6]),J([1.85,.8,-1.25],[.1,1.6,.1]),J([1.85,.8,1.25],[.1,1.6,.1])],"yellow"),n.part("Cutting arc",O([1.85,.85,0],[1.85,.16,0],.01,6),"hot",{focus:!0}),n.light([1.85,.4,0],8969727,2,2),n.tick(i=>n.hot(2+Math.sin(i*20)*.8))},n=>{let e=()=>{let t=Et([[-.9,0],[.6,0],[1.1,.2],[.7,.55],[-.9,.55]],[Ci(-.55,.27,.04,12),Ci(-.1,.27,.04,12)]),i=Ut(t,.07);return i.rotateX(-bt/2),i};for(let t=0;t<3;t++)n.part("Plough share (boron steel)",at(e(),[-1.4+t*1.4,.2+t*.04,(t-1)*.3],[0,.3-t*.3,.25]),"chrome",{focus:t===1});n.part("Display stands",[-1.4,0,1.4].map((t,i)=>O([t,0,(i-1)*.3],[t,.18,(i-1)*.3],.08,12)),"dark")},n=>{n.part("Plough frame",[Ht([-2.4,1.1,-1.2],[2,1.1,1],.2,.2),Ht([-2.4,1.1,-1.2],[-2.9,1,.2],.16,.16)],"tealPaint");let e=[],t=[];for(let i=0;i<4;i++){let s=.15+i*.25,r=-2.4+4.4*s,a=-1.2+2.2*s;e.push(Kt([[r,1.05,a],[r+.25,.6,a],[r+.45,.2,a]],.05,16,8));let o=Et([[-.35,0],[.3,0],[.55,.08],[.3,.22],[-.35,.22]]),l=Ut(o,.04);l.rotateX(-bt/2),t.push(at(l,[r+.55,.1,a],[0,.5,.3]))}n.part("Plough legs",e,"dark"),n.part("Boron steel shares",t,"chrome",{focus:!0}),n.part("Depth wheel",[ht([2.3,.45,1.15],.4,.1,"z",10,40),O([2.3,.45,1.05],[2.3,.45,1.25],.12,16)],"dark"),n.part("Hitch",[Ht([-2.9,1,.2],[-3.2,.8,.2],.2,.12)],"yellow"),n.part("Soil",J([0,-.03,0],[7,.06,3.6]),"soil")}],MINING:[n=>{n.part("Grinding ball \xD8 big",Gt([-.8,.85,0],.85,48,32),"chrome",{focus:!0}),n.part("Grinding ball \xD8 small",Gt([1.05,.5,.25],.5,40,28),"chrome"),n.part("Grinding ball",Gt([1.6,.28,-.7],.28,32,24),"chrome")},n=>{let e=Yn(9),t=[];for(let i=0;i<160;i++){let s=e()*bt*2,r=Math.sqrt(e())*1.5,a=Math.max(0,1.1-r*.7);t.push([Math.cos(s)*r*1.3,.15+e()*a,Math.sin(s)*r*.9,.13+e()*.08])}n.inst("Grinding balls",new gn(1,14,10),"chrome",t,{focus:!0}),n.part("Loading bucket",[ln([[1,.35],[.75,-.35],[.7,-.35]],[2.5,.9,-1.3],[2.5,1.6,-1.3],32)],"tealPaint",{double:!0,xray:!0}),n.part("Bucket rim",ht([2.5,1.6,-1.3],1,.04,"y"),"yellow")},n=>Gf(n,!1),n=>Gf(n,!0)],WELDING:[n=>{n.part("Spool flanges",[O([0,.7,-.5],[0,.7,-.45],.7,48),O([0,.7,.45],[0,.7,.5],.7,48)],"tealPaint"),n.part("Welding wire on spool",O([0,.7,-.45],[0,.7,.45],.58,48),"copper",{focus:!0}),n.part("Hub",O([0,.7,-.52],[0,.7,.52],.15,24),"dark");let e=[];for(let i=0;i<16;i++){let s=.07+i%4*.07,r=1.1+Math.floor(i/4)*.07;e.push(O([-1.8,s,r],[1.4,s,r],.028,8))}n.part("Coated electrodes",e,"flux");let t=[];for(let i=0;i<16;i++){let s=.07+i%4*.07,r=1.1+Math.floor(i/4)*.07;t.push(O([1.4,s,r],[1.7,s,r],.015,6))}n.part("Electrode cores",t,"steel"),n.part("Consumables pack",[he([1.7,.35,-.9],[1.1,.7,.6],.03)],"tealPaint"),n.part("Pack band",J([1.7,.5,-.59],[1.1,.12,.01]),"yellow")},n=>{let e=t=>{let i=t<0?Et([[-1.4,0],[-.04,0],[-.04,.04],[-.2,.2],[-1.4,.2]]):Et([[.04,0],[1.4,0],[1.4,.2],[.2,.2],[.04,.04]]);return Ut(i,4.4)};n.part("Plate A (bevelled)",at(e(-1),[0,0,0],[0,bt/2,0]),"plate"),n.part("Plate B (bevelled)",at(e(1),[0,0,0],[0,bt/2,0]),"plate"),n.part("V-groove",J([0,.205,0],[4.4,.004,.02]),"yellow",{focus:!0})},n=>{let e=t=>{let i=t<0?Et([[-1.4,0],[-.04,0],[-.04,.04],[-.2,.2],[-1.4,.2]]):Et([[.04,0],[1.4,0],[1.4,.2],[.2,.2],[.04,.04]]);return Ut(i,4.4)};n.part("Plate A",at(e(-1),[0,0,0],[0,bt/2,0]),"plate"),n.part("Plate B",at(e(1),[0,0,0],[0,bt/2,0]),"plate"),n.part("Weld bead",at(at(O([-2.2,0,0],[.6,0,0],.12,16),[0,0,0],[0,0,0],[1,.6,1]),[0,.19,0]),"steel",{focus:!0}),n.part("Molten pool",Gt([.65,.19,0],.1,16,12),"hot"),n.part("Torch",[O([.75,.28,0],[1.6,1.3,0],.07,16),O([1.6,1.3,0],[2.4,1.6,0],.1,16)],"tealPaint"),n.part("Nozzle",O([.68,.26,0],[.82,.36,0],.06,16,{r2:.08}),"copper"),n.light([.65,.4,0],10148095,3,2.5),n.tick(t=>n.hot(2.2+Math.sin(t*27)*.9+Math.sin(t*11)*.4))},n=>{n.part("Columns",[Tc([-1.8,0,0],[-1.8,2.6,0],.32,.22),Tc([1.8,0,0],[1.8,2.6,0],.32,.22)],"tealPaint"),n.part("Beam",Tc([-1.8,2.6+.16,0],[1.8,2.6+.16,0],.34,.2).rotateX(0),"tealPaint"),n.part("Bracing",[Ht([-1.7,.2,.05],[1.7,2.6-.1,.05],.06,.06),Ht([1.7,.2,-.05],[-1.7,2.6-.1,-.05],.06,.06)],"steel"),n.part("Base plates",[J([-1.8,.02,0],[.6,.04,.5]),J([1.8,.02,0],[.6,.04,.5])],"dark");let t=[ht([-1.8,.05,0],.2,.025,"y",6,24),ht([1.8,.05,0],.2,.025,"y",6,24),J([-1.63,2.6,0],[.04,.3,.24]),J([1.63,2.6,0],[.04,.3,.24])];n.part("Welded joints",t,"yellow",{focus:!0})}],PRODUCTION:[n=>{let e=Yn(21),t=[],i=[];for(let s=0;s<90;s++){let r=e()*bt*2,a=Math.sqrt(e())*1.8,o=Math.max(.05,(1.8-a)*.55)*e(),l=[Math.cos(r)*a,.05+o,Math.sin(r)*a*.8],c=[e()*3,e()*3,e()*3];(s%2?t:i).push(s%3?J(l,[.2+e()*.5,.04+e()*.08,.1+e()*.25],c):at(new nn(.03,.03,.5+e()*.8,8),l,c))}n.part("Steel scrap",t,"rust"),n.part("Steel scrap",i,"scale",{focus:!0}),n.part("Lifting magnet",[O([0,1.75,0],[0,2,0],.55,40),O([0,2,0],[0,2.9,0],.02,6)],"tealPaint")},n=>{n.part("EAF shell",ln([[1.15,-.7],[1.25,-.7],[1.3,.7],[1.2,.7],[1.1,-.6]],[0,.4,0],[0,1.8,0],48),"dark",{xray:!0,double:!0}),n.part("Hearth",ln([[0,-.25],[1.15,-.25],[1.15,.25],[0,.25]],[0,.1,0],[0,.6,0],48),"refractory"),n.part("Molten steel",O([0,.6,0],[0,.66,0],1.12,48),"hot",{focus:!0}),n.part("Roof",ln([[1.32,0],[1,.25],[.45,.35],[.45,.38],[1.35,.05]],[0,1.8,0],[0,2.2,0],48),"tealPaint",{xray:!0}),n.part("Graphite electrodes",[0,1,2].map(e=>{let t=e*bt*2/3;return O([Math.cos(t)*.32,.95,Math.sin(t)*.32],[Math.cos(t)*.32,3.4,Math.sin(t)*.32],.12,20)}),"graphite"),n.part("Electrode arms",[0,1,2].map(e=>{let t=e*bt*2/3;return Ht([Math.cos(t)*.32,3-e*.15,Math.sin(t)*.32],[-1.8,3-e*.15,Math.sin(t)*.32],.14,.14)}),"yellow"),n.part("Tilting cradle",[J([0,.12,-1.1],[2.4,.25,.25]),J([0,.12,1.1],[2.4,.25,.25])],"steel"),n.light([0,1,0],16742954,6,5),n.tick(e=>n.hot(2+Math.sin(e*9)*.5+Math.sin(e*23)*.3))},n=>{n.part("Ladle",ln([[.55,-.45],[.7,.45],[.78,.45],[.62,-.5],[0,-.5]],[-1.4,2.6,0],[-1.4,3.6,0],40),"tealPaint",{xray:!0,double:!0}),n.part("Ladle steel",O([-1.4,3.4,0],[-1.4,3.45,0],.66,40),"hot"),n.part("Shroud",O([-1.4,2,0],[-1.4,2.6,0],.06,12),"refractory"),n.part("Tundish",[he([-1,1.85,0],[1.6,.4,.9],.05)],"refractory",{xray:!0});let e=[];for(let i of[-.25,.25]){let s=[];for(let r=0;r<=20;r++){let a=r/20*bt/2;s.push([-.6+Math.sin(a)*1.6,1.65-(1-Math.cos(a))*1.6+0,i])}s.push([2.6,.05,i]),e.push(Kt(s,.09,40,4))}n.part("Hot strands",e,"hot",{focus:!0});let t=[];for(let i=1;i<10;i++){let s=i/10*bt/2;for(let r of[-1,1])t.push(O([-.6+Math.sin(s)*(1.6+r*.14),1.65-(1-Math.cos(s))*(1.6+r*.14),-.45],[-.6+Math.sin(s)*(1.6+r*.14),1.65-(1-Math.cos(s))*(1.6+r*.14),.45],.05,10))}n.part("Containment rolls",t,"steel"),n.light([.6,1,0],16742954,3,3),n.tick(i=>n.hot(1.8+Math.sin(i*5)*.3))},n=>{let e=[];for(let t of[-1.6,-.2,1.2])n.part("Roll stand",[he([t,.9,-.7],[.5,1.8,.2],.03),he([t,.9,.7],[.5,1.8,.2],.03)],"tealPaint",{xray:!0}),e.push(n.part("Roll",O([0,0,-.6],[0,0,.6],.3,32),"chrome",{pos:[t,1.15,0]}),n.part("Roll",O([0,0,-.6],[0,0,.6],.3,32),"chrome",{pos:[t,.55,0]}));n.part("Hot bar (reducing)",[he([-2.6,.85,0],[1.6,.3,.3],.03),O([-1.6,.85,0],[-.2,.85,0],.12,20),O([-.2,.85,0],[1.2,.85,0],.095,20),O([1.2,.85,0],[2.4,.85,0],.075,20)],"hot",{focus:!0}),n.part("Cooling bed bars",[0,1,2,3,4,5].map(t=>O([1,.18,-1.6+t*.12],[3.2,.18,-1.6+t*.12],.06,14)),"steel"),n.light([0,1.2,.5],16742954,2.5,3),n.tick(t=>{e.forEach((i,s)=>i.rotation.z=(s%2?1:-1)*t*1.8),n.hot(1.5+Math.sin(t*4)*.2)})}]};var Jn=Math.PI,It=(n,e)=>({el:n,en:e}),co=(n,e,t)=>n+(e-n)*Math.max(0,Math.min(1,t)),kr=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function X_(n){let e=[],t=[];for(let r=0;r<=40;r++){let a=-3.6+7.2*r/40,o=a/(7.2/2),l=.5;o>.3&&(l*=Math.max(.015,Math.cos((o-.3)/.7*Jn/2)**.8)),o<-.85&&(l*=.9);let c=1.02+Math.max(0,o-.35)*.22,h=Math.max(0,o-.72)*1.5+Math.max(0,-o-.9)*1.2,u=1+Math.max(0,o-.2)*.25,d=[[c,l*u],[c*.6,l],[.17+h*.5,l*.9],[.05+h,l*.42],[h,0]],f=[...d,...d.slice(0,4).reverse().map(([p,_])=>[p,-_])];e.push(a),t.push(f)}n.part("Hull (AH36/DH36 shipbuilding plates)",wc(e,t),"naval",{xray:!0,double:!0,focus:!1});let s=1.02;n.part("Boot-top",at(wc(e,t.map(r=>r.map(([a,o])=>[Math.min(a,.44),o*1.004]))),[0,-.001,0]),"navalDark"),n.part("Main deck",J([-.2,s+.01,0],[6.2,.02,.86]),"navalDark"),n.part("Forward superstructure",[vi([.85,s,0],1.5,.9,1.25,.7,.62),vi([1,s+.62,0],.8,.62,.6,.48,.34)],"naval"),n.part("Bridge windows",[J([1.36,s+.82,0],[.02,.1,.5],[0,0,.32])],"glass"),n.part("Integrated mast",[vi([.8,s+.96,0],.4,.38,.14,.14,1.35),O([.8,s+2,-.42],[.8,s+2,.42],.018,8),O([.8,s+1.6,-.32],[.8,s+1.6,.32],.018,8)],"naval"),n.part("Sensor panels",[[.85+.62,0,"x"],[.85-.62,0,"x"],[.85,.43,"z"],[.85,-.43,"z"]].map(([r,a,o])=>{let l=new nn(.16,.16,.02,8);return l.rotateZ(o==="x"?Jn/2:0),l.rotateX(o==="z"?Jn/2:0),l.translate(r,s+.36,a)}),"navalDark"),n.part("Radome",Gt([.8,s+2.42,0],.1,16,12),"white"),n.part("Funnel",[vi([-.55,s,0],.7,.55,.5,.42,.78),J([-.6,s+.8,0],[.46,.05,.38])],"naval"),n.part("Funnel cap",J([-.6,s+.84,0],[.4,.04,.32]),"navalDark"),n.part("Hangar",vi([-1.75,s,0],1.3,.88,1.2,.8,.55),"naval"),n.part("Flight deck",J([-2.95,s+.015,0],[1.3,.02,.84]),"navalDark"),n.part("Deck markings",[at(new Ei(.3,.008,4,48),[-2.95,s+.03,0],[Jn/2,0,0]),J([-2.95,s+.03,0],[1.2,.004,.012]),J([-2.35,s+.03,0],[.012,.004,.7])],"deckMark"),n.part("Boats",[he([-.15,s+.3,.5],[.55,.14,.2],.06),he([-.15,s+.3,-.5],[.55,.14,.2],.06)],"navalDark"),n.part("Navigation lights (port)",Gt([1.15,s+.9,-.36],.025,8,6),"redLight"),n.part("Navigation lights (starboard)",Gt([1.15,s+.9,.36],.025,8,6),"greenLight"),n.part("Rails",[O([2.7,s+.1,.3],[1.4,s+.06,.5],.006,4),O([2.7,s+.1,-.3],[1.4,s+.06,-.5],.006,4)],"steel"),n.label([1.6,.7,.55],It("\u0393\u03AC\u03C3\u03C4\u03C1\u03B1 \u03B1\u03C0\u03CC \u03BD\u03B1\u03C5\u03C0\u03B7\u03B3\u03B9\u03BA\u03AD\u03C2 \u03BB\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B5\u03C2","Hull from shipbuilding plates"),{focus:!0}),n.label([.8,s+2.1,0],It("\u0399\u03C3\u03C4\u03CC\u03C2 & \u03C5\u03C0\u03B5\u03C1\u03BA\u03B1\u03C4\u03B1\u03C3\u03BA\u03B5\u03C5\u03AE","Mast & superstructure")),n.label([-2.95,s+.05,0],It("\u039A\u03B1\u03C4\u03AC\u03C3\u03C4\u03C1\u03C9\u03BC\u03B1 \u03B5\u03BB\u03B9\u03BA\u03BF\u03C0\u03C4\u03AD\u03C1\u03BF\u03C5","Flight deck"))}function ou(n=1){let e=[-2.7,-2.55,-2.3,1.2,1.4,2,2.5,2.72],t=[];for(let i of e){let s=i<1.4?2.15:co(2.15,1.3,(i-1.4)/1.32),r=i>1.9?co(.48,.82,(i-1.9)/.82):i<-2.3?co(.48,.7,(-2.3-i)/.4):.48,a=i>2.4||i<-2.6?.93:1,o=Math.min(1.72,s-.22),l=Math.max(r+.2,.98),c=[[s,.8*a],[o,1*a],[l,1.07*a],[r+.16,.52*a],[r,0]];t.push([...c,...c.slice(0,4).reverse().map(([h,u])=>[h,-u])].map(([h,u])=>[h,u*n]))}return{xs:e,secs:t}}function Cc(n,e={}){let{xs:t,secs:i}=ou(),s=e.mat||"camo";if(n.part(e.hullName||"Protected hull (steel plates)",wc(t,i,!0),s,{xray:!!e.xray,ghost:e.ghost,double:!0,focus:!!e.focusHull}),e.bare)return;let r=[1.55,-.25,-1.75];for(let a of r)for(let o of[-1.28,1.28])n.part("Tyre",no([a,.56,o],.56,.42),"rubber",{uv:"keep"}),n.part("Wheel rim",io([a,.56,o],.56,.42),"olive");n.part("Wheel arches",r.flatMap(a=>[-1,1].map(o=>J([a,1.18,o*1.18],[1.3,.06,.5]))),"olive"),n.part("Windscreen",[-.38,.38].map(a=>at(new Dt(.62,.02,.62),[1.88,1.86,a],[0,0,-.6])),"glass"),n.part("Side vision blocks",[-1,1].flatMap(a=>[.6,-.4].map(o=>J([o,1.62,a*1.04],[.42,.24,.02],[a*.2,0,0]))),"glass"),n.part("Roof hatches",[O([.3,2.15,-.4],[.3,2.2,-.4],.24,20),O([.3,2.15,.4],[.3,2.2,.4],.24,20),he([-1.4,2.18,0],[.9,.06,.7],.02)],e.trim||"olive"),n.part("Rear door",he([-2.71,1.25,0],[.06,1.1,.8],.02),e.trim||"olive"),n.part("Headlights",[-1,1].map(a=>J([2.64,1.08,a*.7],[.05,.1,.18])),"hotSoft"),n.part("Stowage boxes",[-1,1].map(a=>he([-1,1.45,a*1.12],[1.5,.3,.14],.03)),e.trim||"olive"),n.part("Antennas",[O([-2.4,2.1,.65],[-2.4,3.3,.65],.012,6),O([-2.4,2.1,-.65],[-2.4,3,-.65],.012,6)],"dark"),n.part("Tow hooks",[-1,1].map(a=>ht([2.7,.9,a*.5],.07,.02,"z",6,16)),"dark")}function q_(n){let e=[1.55,-.25,-1.75];for(let r of e)n.part("Axle (SBQ steel)",O([r,.56,-1.1],[r,.56,1.1],.07,16),"chrome",{focus:!0}),n.part("Differential",Gt([r,.56,0],.2,20,14),"dark");n.part("Drive shafts (SBQ steel)",[O([1.55,.6,0],[-.25,.6,0],.05,12),O([-.25,.6,0],[-1.75,.6,0],.05,12),O([1.55,.6,0],[2.3,.75,0],.05,12)],"chrome",{focus:!0});let t=[];for(let r of e)for(let a of[-1,1]){let o=[];for(let l=0;l<=120;l++){let c=l/120*Jn*2*6;o.push([r+.22+Math.cos(c)*.11,.66+l/120*.55,a*.78+Math.sin(c)*.11])}t.push(Kt(o,.022,160,6))}n.part("Coil springs (spring steel)",t,"yellow");let i=[];for(let r of e)for(let a of[-1,1])i.push(O([r-.2,.62,a*.78],[r-.2,.95,a*.78],.05,12));n.part("Shock absorber bodies",i,"dark");let s=[];for(let r of e)for(let a of[-1,1])s.push(O([r-.2,.95,a*.78],[r-.2,1.25,a*.78],.025,10));n.part("Damper rods (chromed SBQ)",s,"chrome",{focus:!0});for(let r of e)for(let a of[-1.28,1.28])n.part("Tyre",no([r,.56,a],.56,.42),"rubber",{uv:"keep"}),n.part("Wheel rim",io([r,.56,a],.56,.42),"olive");n.part("Chassis frame",[J([0,.82,-.5],[4.6,.14,.1]),J([0,.82,.5],[4.6,.14,.1])],"dark")}function Vf(n,e,t,i,s=["olive","chrome"]){let r=n.part(e+" barrel",new nn(t,t,1,18).translate(0,.5,0),s[0],{focus:!0}),a=n.part(e+" rod",new nn(i,i,1,14).translate(0,.5,0),s[1],{focus:!0}),o=new C(0,1,0);return(l,c,h)=>{let u=on(l),d=on(c).sub(u),f=d.length();d.normalize();let p=new Jt().setFromUnitVectors(o,d);r.position.copy(u),r.quaternion.copy(p),r.scale.set(1,Math.min(h,f),1),a.position.copy(u.clone().addScaledVector(d,Math.min(h,f)*.9)),a.quaternion.copy(p),a.scale.set(1,Math.max(.01,f-Math.min(h,f)*.9),1)}}function Hr(n,e,t){let i=n.part("Outrigger beam",new Dt(1,.18,.16).translate(.5,0,0),"olive"),s=n.part("Outrigger foot pad",he([0,0,0],[.5,.07,.4],.02),"dark"),r=Vf(n,"Outrigger cylinder",.07,.045),a=new C(e,1.05,t*1),o=new C(1,0,0);return l=>{let c=new C(e,co(.95,.1,l),t*co(1.2,2.05,l)),h=c.clone().sub(a),u=h.length();h.normalize(),i.position.copy(a),i.quaternion.setFromUnitVectors(o,h),i.scale.set(u,1,1),s.position.set(c.x,c.y-.04,c.z),r([e,1.55,t*1.02],a.clone().lerp(c,.55).toArray(),.5)}}function Y_(n,e=!0){n.part("Cab",[he([3.45,1.62,0],[1.1,1.45,2.4],.12)],"camo"),n.part("Cab windscreen",J([4,1.95,0],[.03,.5,2],[0,0,.12]),"glass"),n.part("Chassis rails",[J([-.3,.98,-.5],[7.2,.2,.12]),J([-.3,.98,.5],[7.2,.2,.12])],"dark");let t=[2.65,1.45,-1.6,-2.8];for(let c of t)for(let h of[-1.1,1.1])n.part("Tyre",no([c,.58,h],.58,.44),"rubber",{uv:"keep"}),n.part("Wheel rim",io([c,.58,h],.58,.44),"olive");n.part("Fenders",t.flatMap(c=>[-1,1].map(h=>J([c,1.22,h*1.1],[1.2,.05,.52]))),"olive"),n.part("Platform deck",J([-.75,1.2,0],[6.3,.14,2.3]),"olive"),n.part("Equipment lockers",[-1,1].map(c=>he([.2,.85,c*1.05],[1.6,.55,.2],.03)),"camo");let i=new C(-3.75,1.38,0),s=n.part("Hydraulic erector frame",[J([2.6,0,-.75],[5.2,.16,.14]),J([2.6,0,.75],[5.2,.16,.14]),J([.4,0,0],[.16,.16,1.6]),J([4.8,0,0],[.16,.16,1.6])],"olive",{pos:i.toArray()}),r=n.part("Equipment module (generic)",[he([2.6,.55,0],[5,.9,1.9],.05),...[0,1,2,3,4,5].map(c=>J([.4+c*.88,.55,0],[.06,.96,1.96]))],"camo",{pos:i.toArray()}),a=Vf(n,"Erector cylinder",.12,.075),o=[Hr(n,2.05,1),Hr(n,2.05,-1),Hr(n,-2.2,1),Hr(n,-2.2,-1)],l=(c,h)=>{o.forEach(f=>f(c));let u=h*.78;s.rotation.z=u,r.rotation.z=u;let d=new C(2.3,-.05,0).applyAxisAngle(new C(0,0,1),u).add(i);a([-1.4,1.28,0],d.toArray(),2)};if(!e){l(1,.55);return}l(0,0),n.tick(c=>{let h=c%16,u=h<2?0:h<5?kr((h-2)/3):h<13?1:h<15.5?1-kr((h-13)/2.5):0,d=h<5?0:h<8.5?kr((h-5)/3.5):h<10.5?1:h<13?1-kr((h-10.5)/2.5):0;l(u,d)}),n.label([2.05,.3,2],It("\u03A3\u03C4\u03B1\u03B8\u03B5\u03C1\u03BF\u03C0\u03BF\u03B9\u03B7\u03C4\u03AD\u03C2 \u03BC\u03B5 \u03C5\u03B4\u03C1\u03B1\u03C5\u03BB\u03B9\u03BA\u03BF\u03CD\u03C2 \u03BA\u03C5\u03BB\u03AF\u03BD\u03B4\u03C1\u03BF\u03C5\u03C2","Outriggers with hydraulic cylinders"),{focus:!0}),n.label([-1.2,2,0],It("\u03A5\u03B4\u03C1\u03B1\u03C5\u03BB\u03B9\u03BA\u03CC\u03C2 \u03B1\u03BD\u03C5\u03C8\u03C9\u03C4\u03AE\u03C2 (SBQ)","Hydraulic erector (SBQ)"),{focus:!0})}function Z_(n,e=4.4,t=.4,i="plate"){let s=Et([[-1.5,0],[-.05,0],[-.05,.06],[-.28,t],[-1.5,t]]),r=Et([[.05,0],[1.5,0],[1.5,t],[.28,t],[.05,.06]]);n.part("Plate A (bevelled)",at(Ut(s,e),[0,0,0],[0,Jn/2,0]),i),n.part("Plate B (bevelled)",at(Ut(r,e),[0,0,0],[0,Jn/2,0]),i)}var ho={DEF_NAVAL:[n=>{for(let e=0;e<4;e++)n.part("Shipbuilding plate",he([0,.07+e*.15,0],[5.4,.12,2.5],.02,[0,(e-1.5)*.03,0]),"plate",{focus:e===3});n.part("Plate marking",[J([2,.58,.7],[.9,.004,.32],[0,.045,0]),J([2,.583,.3],[.5,.004,.08],[0,.045,0])],"yellow"),n.part("Lifting beam",[J([0,1.7,0],[4.4,.2,.2]),...[-1.6,-.5,.5,1.6].map(e=>O([e,1.6,0],[e,.7,0],.01,4)),...[-1.6,-.5,.5,1.6].map(e=>O([e,.7,0],[e,.62,0],.14,20))],"tealPaint"),n.label([2,.6,.7],It("\u039D\u03B1\u03C5\u03C0\u03B7\u03B3\u03B9\u03BA\u03BF\u03AF \u03C7\u03AC\u03BB\u03C5\u03B2\u03B5\u03C2 AH32/DH32/AH36/DH36","Shipbuilding grades AH32 / DH32 / AH36 / DH36"),{focus:!0}),n.label([-2.2,.6,-1.1],It("\u03A0\u03AC\u03C7\u03BF\u03C2 8\u201340 mm \xB7 \u03BC\u03AE\u03BA\u03BF\u03C2 \u03AD\u03C9\u03C2 12 m","Thickness 8\u201340 mm \xB7 length up to 12 m"))},n=>{n.part("Hull plate on cutting table",J([0,.55,0],[5,.1,2.6]),"plate"),n.part("Cutting table",[J([0,.25,0],[5.2,.5,2.8])],"dark");let e=[];for(let i=0;i<=60;i++){let s=i/60;e.push([-2.1+s*3.6,.61,-.6+Math.sin(s*Jn)*1])}n.part("Cut path (glowing kerf)",Kt(e,.012,80,4),"hot",{focus:!0}),n.part("Cut part",[Ut(Et([[-2.1,-.6],[1.5,-.6],[1.5,-.2],[-2.1,-1.1]]),.02)].map(i=>at(i.rotateX(Jn/2),[0,.61,0])),"steel");let t=1.5;n.part("Gantry",[J([t,1.75,0],[.25,.18,3.4]),J([t,1,-1.65],[.2,1.6,.2]),J([t,1,1.65],[.2,1.6,.2])],"yellow"),n.part("Plasma torch",[he([t,1.45,-.6+Math.sin(Jn)*1],[.22,.4,.22],.03),O([t,1.25,0],[t,.68,0],.03,12,{r2:.05})],"tealPaint"),n.sparks([t,.62,0],{n:260,dir:[0,-1,0],spread:2.4,speed:1.6,gravity:-5,life:.6,floor:.7}),n.light([t,.7,0],10476799,4,3),n.part("Formed plate (curved)",at(Fr(new Dt(3,.08,1.2,40,1,1),1.8),[-.5,1,-2.2]),"plate"),n.tick(i=>n.hot(1.6+Math.sin(i*30)*.6)),n.label([t,.65,0],It("\u039A\u03BF\u03C0\u03AE \u03C0\u03BB\u03AC\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2","Plasma cutting"),{focus:!0}),n.label([-.5,1.3,-2.2],It("\u0394\u03B9\u03B1\u03BC\u03CC\u03C1\u03C6\u03C9\u03C3\u03B7 \u03BA\u03B1\u03BC\u03C0\u03CD\u03BB\u03B7\u03C2 \u03B3\u03AC\u03C3\u03C4\u03C1\u03B1\u03C2","Forming hull curvature"))},n=>{au(n,9,4),n.sparks([0,1.42,1],{n:200,dir:[0,1,0],spread:2.2,speed:1.8,gravity:-6,life:.7,floor:1.4}),n.light([0,1.5,1],10476799,3,3),n.label([1.05,1.5,0],It("\u039D\u03BF\u03BC\u03B5\u03AF\u03C2 & \u03B5\u03BB\u03AC\u03C3\u03BC\u03B1\u03C4\u03B1","Frames & shell plating"),{focus:!0}),n.label([0,1.45,1],It("\u03A3\u03C5\u03B3\u03BA\u03CC\u03BB\u03BB\u03B7\u03C3\u03B7 block","Block welding"))},n=>{n.setEnv("sea",{waterline:.4}),X_(n)}],DEF_ARMOUR:[n=>{n.part("Source plate",J([0,.03,0],[5.6,.06,3]),"plate"),[Et([[-2.5,-1.2],[1.2,-1.2],[1.6,-.75],[1.6,-.3],[-2.5,-.3]]),Et([[-2.5,.1],[.9,.1],[1.6,.6],[1.6,1.2],[-2.5,1.2]]),Et([[1.9,-1.2],[2.6,-1.2],[2.6,1.2],[1.9,1.2]])].forEach((t,i)=>n.part("Cut hull panel",at(Ut(t,.06).rotateX(Jn/2),[0,.1+i*.002,0]),"steel",{focus:i===1})),n.part("Stacked panels",[0,1,2].map(t=>he([0,.2+t*.07,-2.3],[4,.06,1.1],.01,[0,t*.03,0])),"steel"),n.label([0,.15,.6],It("\u03A0\u03AC\u03BD\u03B5\u03BB \u03B3\u03AC\u03C3\u03C4\u03C1\u03B1\u03C2 \u03B1\u03C0\u03CC \u03BB\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B1","Hull panels cut from plate"),{focus:!0})},n=>{Cc(n,{mat:"plate",bare:!0,hullName:"Welded steel hull",focusHull:!1});let e=[],{xs:t,secs:i}=ou(1.003);for(let s of[0,1,2,3]){let r=t.map((o,l)=>[o,i[l][s][0],i[l][s][1]]);e.push(Kt(r,.018,60,5));let a=t.map((o,l)=>[o,i[l][8-s][0],i[l][8-s][1]]);e.push(Kt(a,.018,60,5))}n.part("Weld seams",e,"hotSoft",{focus:!0}),n.sparks([.2,1.72,1],{n:220,dir:[0,.4,1],spread:2,speed:1.8,gravity:-6,life:.7,floor:1.7}),n.light([.2,1.8,1.2],10476799,3,3),n.part("Assembly jig",[J([-1.5,.2,0],[.25,.4,2.4]),J([1.2,.2,0],[.25,.4,2.4])],"tealPaint"),n.label([.2,1.75,1],It("\u03A1\u03B1\u03C6\u03AD\u03C2 \u03C3\u03C5\u03B3\u03BA\u03CC\u03BB\u03BB\u03B7\u03C3\u03B7\u03C2","Weld seams"),{focus:!0}),n.label([-1.2,2.2,0],It("\u039C\u03BF\u03BD\u03BF\u03BA\u03CC\u03BA \u03B8\u03C9\u03C1\u03B1\u03BA\u03B9\u03C3\u03BC\u03AD\u03BD\u03B7 \u03B3\u03AC\u03C3\u03C4\u03C1\u03B1","Monocoque protected hull"))},n=>{Cc(n,{mat:"camo",bare:!0,ghost:.18,hullName:"Hull (ghosted)"}),q_(n),n.label([-.25,.56,1.1],It("\u0386\u03BE\u03BF\u03BD\u03B5\u03C2 & \u03B7\u03BC\u03B9\u03B1\u03BE\u03CC\u03BD\u03B9\u03B1 \u03B1\u03C0\u03CC \u03C7\u03AC\u03BB\u03C5\u03B2\u03B5\u03C2 SBQ","Axles & shafts from SBQ steels"),{focus:!0}),n.label([-1.95,1.25,.78],It("\u0391\u03C0\u03BF\u03C3\u03B2\u03B5\u03C3\u03C4\u03AE\u03C1\u03B5\u03C2 \u03BC\u03B5 \u03B5\u03C0\u03B9\u03C7\u03C1\u03C9\u03BC\u03B9\u03C9\u03BC\u03AD\u03BD\u03B1 \u03C3\u03C4\u03B5\u03BB\u03AD\u03C7\u03B7","Dampers with chromed rods"),{focus:!0})},n=>{Cc(n,{mat:"camo"}),n.label([0,1.5,1.08],It("\u0398\u03C9\u03C1\u03B1\u03BA\u03B9\u03C3\u03BC\u03AD\u03BD\u03B7 \u03B3\u03AC\u03C3\u03C4\u03C1\u03B1 \u03B1\u03C0\u03CC \u03C7\u03B1\u03BB\u03CD\u03B2\u03B4\u03B9\u03BD\u03B7 \u03BB\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B1","Protected hull from steel plate"),{focus:!0}),n.label([-1.75,.56,1.5],It("\u039A\u03AF\u03BD\u03B7\u03C3\u03B7 6\xD76","6\xD76 drivetrain"))}],DEF_MOBILE:[n=>{zr(n,19,.15,5.2,"chrome",.7,0,"yellow"),n.part("Humidity wrap",[-1.8,1.8].map(e=>ht([e,.7,0],.78,.03,"x",6,40)),"dark"),n.label([2.6,.7,0],It("\u03A0\u03B5\u03C0\u03BB\u03B1\u03C4\u03C5\u03C3\u03BC\u03AD\u03BD\u03B5\u03C2 & \u03B3\u03C5\u03B1\u03BB\u03B9\u03C3\u03BC\u03AD\u03BD\u03B5\u03C2 \u03C1\u03AC\u03B2\u03B4\u03BF\u03B9 (bright)","Bright bars - peeled & polished"),{focus:!0}),n.label([-1.2,1.5,0],It("\u0392\u03B1\u03C6\u03AE & \u03B5\u03C0\u03B1\u03BD\u03B1\u03C6\u03BF\u03C1\u03AC (Q&T) \xB7 \xD8 40\u2013120 mm","Quenched & tempered \xB7 \xD8 40\u2013120 mm"))},n=>{n.part("Cylinder barrel",[O([-2.2,.6,0],[.8,.6,0],.5,48,{open:!0}),O([-2.2,.6,0],[.8,.6,0],.42,48,{open:!0})],"olive",{xray:!0,double:!0}),n.part("Piston",O([-.6,.6,0],[-.25,.6,0],.41,40),"dark"),n.part("Seals",[ht([-.52,.6,0],.41,.025,"x"),ht([-.32,.6,0],.41,.025,"x")],"yellow"),n.part("Piston rod (Q&T SBQ, chromed)",O([-.25,.6,0],[2.7,.6,0],.21,40),"chrome",{focus:!0}),n.part("End caps",[O([-2.38,.6,0],[-2.15,.6,0],.56,40),O([.75,.6,0],[1.02,.6,0],.56,40)],"steel"),n.part("Clevis eyes",[ht([-2.65,.6,0],.18,.08,"z",10,32),ht([2.9,.6,0],.16,.07,"z",10,32)],"steel"),n.label([1.8,.6+.22,0],It("\u03A3\u03C4\u03AD\u03BB\u03B5\u03C7\u03BF\u03C2 \u03B5\u03BC\u03B2\u03CC\u03BB\u03BF\u03C5 \u03B1\u03C0\u03CC \u03C7\u03AC\u03BB\u03C5\u03B2\u03B1 SBQ","Piston rod from SBQ steel"),{focus:!0}),n.label([-.4,.6+.5,0],It("\u0391\u03BA\u03C4\u03AF\u03BD\u03B5\u03C2 \u03A7: \u03B4\u03B5\u03AF\u03C4\u03B5 \u03C4\u03BF \u03AD\u03BC\u03B2\u03BF\u03BB\u03BF","X-Ray: see the piston"))},n=>{n.part("Chassis section",[J([0,.98,-.5],[3,.2,.12]),J([0,.98,.5],[3,.2,.12]),J([0,1.2,0],[3,.14,2.3])],"olive");for(let i of[-1.1,1.1])n.part("Tyre",no([-1,.58,i],.58,.44),"rubber",{uv:"keep"}),n.part("Wheel rim",io([-1,.58,i],.58,.44),"olive");let e=Hr(n,.9,1),t=Hr(n,.9,-1);n.tick(i=>{let s=i%8,r=s<1?0:s<3.5?kr((s-1)/2.5):s<5.5?1:s<7.5?1-kr((s-5.5)/2):0;e(r),t(r)}),n.label([.9,1.4,1.2],It("\u03A5\u03B4\u03C1\u03B1\u03C5\u03BB\u03B9\u03BA\u03CC\u03C2 \u03BA\u03CD\u03BB\u03B9\u03BD\u03B4\u03C1\u03BF\u03C2 \u03C3\u03C4\u03B1\u03B8\u03B5\u03C1\u03BF\u03C0\u03BF\u03B9\u03B7\u03C4\u03AE","Outrigger hydraulic cylinder"),{focus:!0})},n=>Y_(n)],DEF_WELD:[n=>{let e=Yn(4),t=[];for(let s=0;s<70;s++){let r=e()*Jn*2,a=Math.sqrt(e())*.28;t.push(O([Math.cos(r)*a-.6,.05,Math.sin(r)*a],[Math.cos(r)*a+.9-.6,2.4,Math.sin(r)*a],.028,8))}n.part("Coated electrodes (Erlikon)",t,"flux",{focus:!0});let i=s=>{let r=[];for(let a of[-.42,.42])r.push(O([s,.75,a-.02],[s,.75,a+.02],.74,48));for(let a=0;a<18;a++){let o=a/18*Jn*2;for(let l of[-.47,.47])r.push(J([s+Math.cos(o)*.55,.75+Math.sin(o)*.55,l],[.04,.38,.03],[0,0,o]))}return r};n.part("Spool flanges",[...i(1.2),...i(2.4)],"dark"),n.part("MIG/MAG wire Carbofil (copper coated)",[O([1.2,.75,-.4],[1.2,.75,.4],.6,64),O([2.4,.75,-.4],[2.4,.75,.4],.6,64)],"copper",{focus:!0}),n.part("Hubs",[O([1.2,.75,-.5],[1.2,.75,.5],.14,20),O([2.4,.75,-.5],[2.4,.75,.5],.14,20)],"steel"),n.label([-.15,2.2,0],It("\u0397\u03BB\u03B5\u03BA\u03C4\u03C1\u03CC\u03B4\u03B9\u03B1 \u03B5\u03C0\u03AD\u03BD\u03B4\u03C5\u03C3\u03B7\u03C2","Coated electrodes"),{focus:!0}),n.label([1.8,1.5,0],It("\u03A3\u03CD\u03C1\u03BC\u03B1 MIG/MAG","MIG/MAG wire"))},n=>{Z_(n,4.6,.42);let e=-2.2,t=4.2,i=n.part("Weld bead (multi-pass)",at(O([0,0,0],[1,0,0],.2,18),[0,0,0],[0,0,0],[1,.55,1]),"steel",{focus:!0,pos:[e,.42,0]});n.part("Rail",[J([0,1.1,-.9],[5,.1,.14])],"dark");let s=n.part("Welding carriage",[he([0,1.25,-.9],[.5,.3,.4],.04),J([0,1.05,-.55],[.1,.1,.6])],"tealPaint"),r=n.part("Torch",[O([0,1,-.3],[0,.56,0],.045,14)],"yellow"),a=n.part("Arc & weld pool",Gt([0,0,0],.11,14,10),"hot"),o=n.sparks([e,.5,0],{n:260,dir:[0,1,0],spread:2.4,speed:1.9,gravity:-6.5,life:.65,floor:.8}),l=n.light([e,.7,0],10476799,4,3);n.tick(c=>{let h=c%9/9,u=e+t*h;i.scale.x=Math.max(.001,t*h),s.position.x=u,r.position.x=u,a.position.set(u,.48,0),o.P.set(u,.5,0),l.position.set(u,.7,0),n.hot(2+Math.sin(c*31)*.8)}),n.label([0,1.45,-.9],It("\u039C\u03B7\u03C7\u03B1\u03BD\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03B7 \u03C3\u03C5\u03B3\u03BA\u03CC\u03BB\u03BB\u03B7\u03C3\u03B7 MIG/MAG","Mechanised MIG/MAG welding"),{focus:!0})},n=>{let i=Et([[-1.6,0],[-.06,0],[-.06,.08],[-.36,.5],[-1.6,.5]]),s=Et([[.06,0],[1.6,0],[1.6,.5],[.36,.5],[.06,.08]]);n.part("Plate A (section)",Ut(i,1.4),"plate"),n.part("Plate B (section)",Ut(s,1.4),"plate");let r=(a,o,l,c)=>Ut(Et(Ci(a,o,1,24).map(([h,u])=>[a+(h-a)*l,o+(u-o)*c])),1.4-.02);n.part("Root pass",r(0,.06,.09,.06),"hotSoft",{focus:!0}),n.part("Fill passes",[r(-.08,.18,.13,.07),r(.08,.18,.13,.07),r(-.15,.31,.14,.07),r(0,.31,.12,.07),r(.15,.31,.14,.07)],"steel"),n.part("Cap pass",[r(-.2,.47,.2,.07),r(0,.48,.18,.08),r(.2,.47,.2,.07)],"copper"),n.label([0,.06,.7],It("\u03A1\u03AF\u03B6\u03B1","Root pass"),{focus:!0}),n.label([0,.25,.7],It("\u03A0\u03BB\u03B7\u03C1\u03C9\u03C4\u03B9\u03BA\u03AC \u03C0\u03B5\u03C1\u03AC\u03C3\u03BC\u03B1\u03C4\u03B1","Fill passes")),n.label([0,.55,.7],It("\u03A4\u03B5\u03BB\u03B9\u03BA\u03CC \u03C0\u03AD\u03C1\u03B1\u03C3\u03BC\u03B1","Cap pass"))},n=>{Cc(n,{mat:"plate",hullName:"Welded hull structure",trim:"dark"});let e=[],{xs:t,secs:i}=ou(1.004);for(let s of[0,1,2,3,5,6,7,8])e.push(Kt(t.map((r,a)=>[r,i[a][s][0],i[a][s][1]]),.02,60,5));n.part("Weld seams (Erlikon consumables)",e,"hotSoft",{focus:!0}),n.label([.3,1.72,1],It("\u03A1\u03B1\u03C6\u03AD\u03C2 \u03BC\u03B5 \u03B1\u03BD\u03B1\u03BB\u03CE\u03C3\u03B9\u03BC\u03B1 Erlikon","Seams welded with Erlikon consumables"),{focus:!0})}]};var J_=(n,e)=>({el:n,en:e}),oi=(n,e,t,i)=>s=>s.label(n,J_(e,t),{focus:i}),Wf={PLATES:{3:oi([.8,.6,1.27],"\u039B\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B5\u03C2 \u03B3\u03AC\u03C3\u03C4\u03C1\u03B1\u03C2 SIDENOR","SIDENOR hull plates",!0)},ROUND_BARS:{0:oi([2.6,.3,0],"\u039A\u03C9\u03B4\u03B9\u03BA\u03CC\u03C2 \u03C7\u03C1\u03CE\u03BC\u03B1\u03C4\u03BF\u03C2 \u03B3\u03B9\u03B1 \u03B9\u03C7\u03BD\u03B7\u03BB\u03B1\u03C3\u03B9\u03BC\u03CC\u03C4\u03B7\u03C4\u03B1","Colour code for traceability")},REBAR:{0:oi([0,.32,0],"\u039D\u03B5\u03C5\u03C1\u03CE\u03C3\u03B5\u03B9\u03C2 \u03C3\u03C5\u03BD\u03AC\u03C6\u03B5\u03B9\u03B1\u03C2","Bond ribs",!0)},MESH:{3:oi([0,.32,1.6],"\u03A0\u03BB\u03AD\u03B3\u03BC\u03B1 \u03BC\u03AD\u03C3\u03B1 \u03C3\u03C4\u03B7\u03BD \u03C0\u03BB\u03AC\u03BA\u03B1","Mesh inside the slab",!0)},SYSTEMS:{2:oi([0,3.3,0],"\u039A\u03BB\u03C9\u03B2\u03CC\u03C2 SIDEFIT","SIDEFIT cage",!0),3:oi([0,3.6,0],"\u039F\u03C0\u03BB\u03B9\u03C3\u03BC\u03CC\u03C2 \u03BC\u03AD\u03C3\u03B1 \u03C3\u03C4\u03BF \u03C5\u03C0\u03BF\u03C3\u03C4\u03CD\u03BB\u03C9\u03BC\u03B1","Cage inside the column",!0)},BLACK_WIRE:{2:oi([.18,1.05,.16],"\u0394\u03AD\u03C3\u03B7 \u03BC\u03B5 \u03BC\u03B1\u03CD\u03C1\u03BF \u03C3\u03CD\u03C1\u03BC\u03B1","Black wire tie",!0)},BLOOMS:{1:oi([0,.8,0],"Blooms \u03C3\u03B5 \u03B8\u03B5\u03C1\u03BC\u03BF\u03BA\u03C1\u03B1\u03C3\u03AF\u03B1 \u03AD\u03BB\u03B1\u03C3\u03B7\u03C2","Blooms at rolling temperature",!0)},BORON:{3:oi([.2,.2,0],"\u03A5\u03BD\u03B9\u03AC \u03B1\u03C0\u03CC \u03C7\u03AC\u03BB\u03C5\u03B2\u03B1 \u03B2\u03BF\u03C1\u03AF\u03BF\u03C5","Boron steel shares",!0)},MINING:{2:oi([0,1.1,.5],"\u03A3\u03C6\u03B1\u03AF\u03C1\u03B5\u03C2 \u03BB\u03B5\u03B9\u03BF\u03C4\u03C1\u03AF\u03B2\u03B7\u03C3\u03B7\u03C2","Grinding balls",!0)},PRODUCTION:{2:oi([1.6,.2,0],"\u03A3\u03C5\u03BD\u03B5\u03C7\u03AE\u03C2 \u03C7\u03CD\u03C4\u03B5\u03C5\u03C3\u03B7","Continuous casting",!0),3:oi([1.8,1,0],"\u0388\u03BB\u03B1\u03C3\u03B7","Rolling",!0)}};var jt=Math.PI,Kn=(n,e)=>({el:n,en:e}),K_=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)),lu=(n,e,t,i)=>[(1-i)**2*n[0]+2*(1-i)*i*e[0]+i*i*t[0],(1-i)**2*n[1]+2*(1-i)*i*e[1]+i*i*t[1]];function $_(n,e){let t=n[n.length-1][0],i=e%t,s=0;for(;s<n.length-2&&n[s+1][0]<=i;)s++;let r=n[s],a=n[s+1],o=K_((i-r[0])/(a[0]-r[0]));return r.slice(1).map((l,c)=>l+(a[c+1]-l)*o)}function Pc(n,e,t,i,s=["black","chrome"]){let r=n.part(e+" barrel",new nn(t,t,1,20).translate(0,.5,0),s[0]),a=n.part(e+" - chromed SBQ piston rod",new nn(i,i,1,18).translate(0,.5,0),s[1],{focus:!0}),o=new C(0,1,0);return(l,c,h)=>{let u=c.clone().sub(l),d=u.length();u.normalize();let f=new Jt().setFromUnitVectors(o,u),p=Math.min(h,d*.62);r.position.copy(l),r.quaternion.copy(f),r.scale.set(1,p,1),a.position.copy(l).addScaledVector(u,p*.92),a.quaternion.copy(f),a.scale.set(1,Math.max(.01,d-p*.92),1)}}function Xf(n,e,t,i,s,r=24){let a=[],o=[];for(let l=0;l<=r;l++){let c=l/r,h=lu(n,e,t,c),u=lu(n,e,t,Math.min(1,c+.01)),d=lu(n,e,t,Math.max(0,c-.01)),f=u[0]-d[0],p=u[1]-d[1],_=Math.hypot(f,p);f/=_,p/=_;let m=(i+(s-i)*c)/2;a.push([h[0]-p*m,h[1]+f*m]),o.push([h[0]+p*m,h[1]-f*m])}return Et([...a,...o.reverse()])}function qf(n,e=!0){n.setView(.42,.3,.8);for(let b of[-.98,.98]){n.part("Track frame",[he([0,.38,b],[3.1,.34,.42],.1)],"black");let x=[];for(let I=0;I<12;I++){let B=I/12*jt*2;x.push(J([1.5+Math.cos(B)*.4,.38+Math.sin(B)*.4,b],[.09,.09,.5],[0,0,B]))}n.part("Sprocket",[O([1.5,.38,b-.22],[1.5,.38,b+.22],.36,24),...x],"black"),n.part("Idler",O([-1.5,.38,b-.2],[-1.5,.38,b+.2],.34,28),"steel"),n.part("Track rollers",[-.9,-.3,.3,.9].map(I=>O([I,.14,b-.2],[I,.14,b+.2],.12,16)),"steel");let S=[],P=.4,w=1.5,D=2*w*2+2*jt*P,U=54;for(let I=0;I<U;I++){let B=I/U*D,X,G,re;if(B<2*w)X=-w+B,G=.38-P,re=0;else if(B<2*w+jt*P){let H=(B-2*w)/P;X=w+Math.sin(H)*P,G=.38-Math.cos(H)*P,re=H}else if(B<4*w+jt*P)X=w-(B-2*w-jt*P),G=.38+P,re=jt;else{let H=(B-4*w-jt*P)/P;X=-w-Math.sin(H)*P,G=.38+Math.cos(H)*P,re=jt+H}S.push([X-Math.sin(re)*.03,G-Math.cos(re)*.03,b,1,0,0,re])}let k=new Dt(.2,.05,.62);n.inst("Track shoes",k,"black",S)}n.part("Car body",[he([0,.52,0],[1.5,.3,1.5],.08)],"black");let t=new Lt;t.position.set(0,.82,0),n.g.add(t),t.name="Upper structure";let i=(b,x)=>(b.removeFromParent(),x.add(b),b.userData.noExplode=!0,b);i(n.part("Slew ring",O([0,-.12,0],[0,.02,0],.72,40),"black"),t),i(n.part("Upper frame",[he([-.25,.18,0],[2.6,.34,2.05],.06)],"cat"),t),i(n.part("Engine hood",[vi([-.95,.35,.1],1.5,1.7,1.35,1.5,.5)],"cat"),t),i(n.part("Counterweight",[he([-1.72,.55,0],[.55,.85,2.1],.22)],"cat"),t),i(n.part("Counterweight band",J([-2,.4,0],[.02,.1,1.9]),"black"),t),i(n.part("Cab frame",[he([.6,.95,-.58],[.92,1.1,.8],.06)],"black"),t),i(n.part("Cab glass",[he([.61,1.03,-.58],[.96,.82,.84],.05)],"glass"),t),i(n.part("Cab roof",he([.58,1.52,-.58],[.98,.06,.84],.02),"cat"),t),i(n.part("Hydraulic tank",he([.25,.62,.55],[.7,.55,.6],.05),"cat"),t),i(n.part("Exhaust",[O([-.7,.6,.55],[-.7,1.15,.55],.05,12)],"black"),t),i(n.part("Hand rails",[Kt([[-1.4,.65,.95],[-.6,.67,.98],[.3,.95,.98],[.7,.95,.98]],.018,24,6)],"cat"),t);let s=new C(.78,.45,.22),r=new Lt;r.position.copy(s),t.add(r);let a=[0,0],o=[1.25,1.35],l=[2.8,.55];i(n.part("Boom",Ut(Xf(a,o,l,.5,.32),.36),"cat"),r),i(n.part("Boom hoses",[Kt([[.3,.3,.2],[1.2,1.38,.2],[2.6,.78,.2]],.028,30,6),Kt([[.3,.3,-.2],[1.2,1.38,-.2],[2.6,.78,-.2]],.028,30,6)],"black"),r);let c=new Lt;c.position.set(2.8,.55,0),r.add(c),i(n.part("Arm (stick)",Ut(Xf([-.4,.35],[0,-.6],[.22,-2],.42,.26),.3),"cat"),c);let h=new Lt;h.position.set(.22,-2,0),c.add(h);let u=[];for(let b=0;b<=20;b++){let x=b/20,S=-jt*.1+x*jt*.95;u.push([Math.sin(S)*.62*(1+x*.15)-.05,-.35-Math.cos(S)*.62*(1-x*.1)+.35])}let d=u.map(([b,x])=>[b*.9,x*.9-.02]).reverse();i(n.part("Bucket shell (wear plates)",Ut(Et([...u,...d]),.9),"cat"),h),i(n.part("Bucket side plates",[-.45,.45].map(b=>at(Ut(Et([[0,0],...u]),.035),[0,0,b])),"cat"),h);let f=u[u.length-1];i(n.part("Bucket teeth",[-.34,-.17,0,.17,.34].map(b=>at(new ls(.05,.22,6).rotateZ(jt*.62),[f[0]+.06,f[1]+.07,b])),"black"),h);let p=i(n.part("Soil load",Gt([.25,-.25,0],.38,14,10).scale(1,.6,1.1),"soil"),h),_=Pc(n,"Boom cylinder",.12,.075),m=Pc(n,"Boom cylinder",.12,.075),g=Pc(n,"Arm cylinder",.11,.07),v=Pc(n,"Bucket cylinder",.095,.06);n.part("Dig face (soil)",ln([[1.25,-.27],[.95,-.03],[.5,.2],[0,.275]],[4,0,0],[4,.55,0],28),"soil",{double:!0}),n.part("Dump pile (soil)",ln([[.9,-.19],[.7,-.05],[.35,.14],[0,.2]],[1.2,0,-2.6],[1.2,.4,-2.6],24),"soil",{double:!0});let M=(b,x,S,P)=>n.g.worldToLocal(b.localToWorld(new C(x,S,P))),y=[[0,0,-.12,.55,.6],[1.6,0,-.45,.15,.25],[3,0,-.32,-.45,-1.15],[4.2,0,.22,-.32,-1.15],[5.6,1.25,.28,.18,-1.05],[6.7,1.25,.28,.38,.95],[8.2,.2,.05,.5,.55],[10,0,-.12,.55,.6]],A=(b,x,S,P,w)=>{t.rotation.y=b,r.rotation.z=x,c.rotation.z=S,h.rotation.z=P,p.visible=w===void 0?!1:w%10>3&&w%10<6.7,n.g.updateMatrixWorld(!0),_(M(t,.4,.25,.55),M(r,1.15,.55,.2),1.15),m(M(t,.4,.25,-.1),M(r,1.15,.55,-.2),1.15),g(M(r,1.45,1.42,0),M(c,-.42,.42,0),1),v(M(c,-.08,-.25,0),M(h,-.12,.12,0),.9)};A(0,-.12,.55,.6),e&&n.tick(b=>{let[x,S,P,w]=$_(y,b);A(x,S,P,w,b)}),n.label([2.3,1.95,.5],Kn("\u039A\u03CD\u03BB\u03B9\u03BD\u03B4\u03C1\u03BF\u03B9 \u03BC\u03C0\u03BF\u03CD\u03BC\u03B1\u03C2 - \u03C3\u03C4\u03B5\u03BB\u03AD\u03C7\u03B7 SIDENOR SBQ","Boom cylinders - SIDENOR SBQ piston rods"),{focus:!0}),n.label([3.4,2.6,0],Kn("\u039A\u03CD\u03BB\u03B9\u03BD\u03B4\u03C1\u03BF\u03C2 \u03B2\u03C1\u03B1\u03C7\u03AF\u03BF\u03BD\u03B1","Arm cylinder"),{focus:!0}),n.label([-1.5,.1,1.1],Kn("\u0395\u03C1\u03C0\u03CD\u03C3\u03C4\u03C1\u03B9\u03B5\u03C2 & \u03BA\u03CD\u03BB\u03B9\u03BD\u03B4\u03C1\u03BF\u03B9 \u03BA\u03CD\u03BB\u03B9\u03C3\u03B7\u03C2","Tracks & rollers"))}function j_(n=4,e=.55,t){let i={main:[],pins:[],webs:[],pinX:[],pinA:[]},s=.95,r=-s*n/2,a=[0,jt,jt,0,0,jt];for(let o=0;o<=n;o++)i.main.push(O([r+o*s-.14,0,0],[r+o*s+.14,0,0],.22,32));for(let o=0;o<n;o++){let l=r+(o+.5)*s,c=a[o],h=Math.cos(c)*e,u=Math.sin(c)*e;i.pins.push(O([l-.18,h,u],[l+.18,h,u],.19,28)),i.pinX.push(l),i.pinA.push(c);for(let d of[-1,1]){let f=[];for(let _=0;_<=12;_++){let m=_/12*jt;f.push([.28*Math.cos(m),e+.28*Math.sin(m)])}f.push([-.3,0]);for(let _=0;_<=14;_++){let m=jt+.55+_/14*(jt-1.1);f.push([.62*Math.cos(m),.62*Math.sin(m)])}f.push([.3,0]);let p=Ut(Et(f),.12);p.rotateY(jt/2),p.rotateX(c),p.translate(l+d*.27,0,0),i.webs.push(p)}}return i.main.push(O([r-.55,0,0],[r-.14,0,0],.15,24),O([r+n*s+.14,0,0],[r+n*s+.3,0,0],.5,40)),i}function cu(n,e="chrome",t=[0,0,0],i="Crankshaft (38MnVS6)",s=!0){let r=j_(),a=new Lt;a.position.set(...t),n.g.add(a),a.name=i;let o=n.part(i,[...r.main,...r.pins],e,{focus:s}),l=n.part("Crank webs & counterweights",r.webs,e==="hot"?"hot":"steel");for(let c of[o,l])c.removeFromParent(),a.add(c);return{G:a,pinX:r.pinX,pinA:r.pinA}}var uo={SBQ_CRANK:[n=>{n.part("Peeled round bar \xD8120 (38MnVS6)",O([-2.6,.62,0],[2.6,.62,0],.6,64),"steel",{focus:!0}),n.part("Bar end (cut face)",O([2.6,.62,0],[2.61,.62,0],.598,64),"plate"),n.part("V-blocks",[-1.6,1.6].map(e=>vi([e,0,0],.5,1.3,.5,.7,.25)),"tealPaint"),n.label([0,1.25,0],Kn("38MnVS6 \u03BC\u03B9\u03BA\u03C1\u03BF\u03BA\u03C1\u03B1\u03BC\u03B1\u03C4\u03C9\u03BC\u03AD\u03BD\u03BF\u03C2 \xB7 \xD8120 / \xD8117 rough peeled","38MnVS6 micro-alloy \xB7 \xD8120 / \xD8117 rough peeled"),{focus:!0})},n=>{cu(n,"hot",[0,1.1,0],"Forged crankshaft blank",!0).G.scale.set(1,1.08,1.08),n.part("Lower die",he([0,.35,0],[5.4,.6,2],.05),"dark"),n.part("Upper die (press)",he([0,2.35,0],[5.4,.6,2],.05),"dark"),n.part("Press columns",[-3,3].flatMap(t=>[-.9,.9].map(i=>O([t,0,i],[t,3,i],.12,16))),"tealPaint"),n.light([0,1.1,1.2],16742954,4,4),n.sparks([0,1.1,0],{n:140,color:16747050,dir:[0,1,0],spread:2,speed:1.2,gravity:-1.2,life:1.2,size:.03,floor:1.2}),n.tick(t=>n.hot(1.5+Math.sin(t*4)*.3)),n.label([0,1.85,.9],Kn("\u03A3\u03C6\u03C5\u03C1\u03B7\u03BB\u03AC\u03C4\u03B7\u03C3\u03B7 \u03B5\u03BD \u03B8\u03B5\u03C1\u03BC\u03CE","Hot forging"),{focus:!0})},n=>{let e=cu(n,"chrome",[0,1,0]);n.part("Lathe centres",[O([-3.3,1,0],[-2.55,1,0],.2,24,{r2:.05}),O([2.55,1,0],[3.3,1,0],.05,24,{r2:.2})],"steel"),n.part("Headstock & tailstock",[he([-3.6,.7,0],[.7,1.4,1.1],.05),he([3.6,.7,0],[.7,1.4,1.1],.05)],"tealPaint"),n.part("Lathe bed",he([0,.12,0],[8,.24,1.3],.04),"dark"),n.tick(t=>e.G.rotation.x=t*1.2),n.label([0,1.75,0],Kn("\u039A\u03B1\u03C4\u03B5\u03C1\u03B3\u03B1\u03C3\u03BC\u03AD\u03BD\u03BF\u03B9 \u03C3\u03C4\u03C1\u03BF\u03C6\u03B5\u03AF\u03C2 \u03AD\u03B4\u03C1\u03B1\u03C3\u03B7\u03C2 & \u03B4\u03B9\u03C9\u03C3\u03C4\u03AE\u03C1\u03C9\u03BD","Machined main & pin journals"),{focus:!0})},n=>{n.setView(.5,.32,.9);let e=1,t=cu(n,"chrome",[0,e,0]);n.part("Engine block (section)",[he([0,2.35,0],[4.3,2,1.25],.05)],"tealPaint",{xray:!0,ghost:.2,double:!0}),n.part("Crankcase",[he([0,.9,0],[4.3,1.1,1.6],.08)],"dark",{ghost:.22,double:!0}),n.part("Flywheel",O([2.25,e,0],[2.45,e,0],.95,64),"black"),n.part("Flywheel ring gear",ht([2.35,e,0],.95,.03,"x",6,96),"steel");let i=[],s=[],r=[],a=.55,o=1.45;t.pinX.forEach((l,c)=>{i.push(n.part("Piston",[O([0,-.25,0],[0,.25,0],.36,32),ht([0,.15,0],.36,.015,"y"),ht([0,.05,0],.36,.015,"y")],"steel",{pos:[l,0,0]})),s.push(n.part("Connecting rod",[Ht([0,0,0],[0,o,0],.1,.16),ht([0,0,0],.2,.05,"x",10,24)],"chrome",{pos:[l,0,0]})),r.push(n.part("Piston pin (16MnCr5)",O([-.2,0,0],[.2,0,0],.09,18),"chrome",{focus:!0,pos:[l,0,0]}))}),n.tick(l=>{let c=l*2.4;t.G.rotation.x=c,t.pinX.forEach((h,u)=>{let d=t.pinA[u]+c,f=e+Math.cos(d)*a,p=Math.sin(d)*a,_=f+Math.sqrt(o*o-p*p);i[u].position.set(h,_+.1,0),r[u].position.set(h,_,0),s[u].position.set(h,f,p),s[u].rotation.x=Math.atan2(-p,_-f)})}),n.label([0,e+.3,.7],Kn("\u03A3\u03C4\u03C1\u03BF\u03C6\u03B1\u03BB\u03BF\u03C6\u03CC\u03C1\u03BF\u03C2 \u03B1\u03C0\u03CC 38MnVS6","Crankshaft from 38MnVS6"),{focus:!0}),n.label([-1.4,2.7,.4],Kn("\u03A0\u03B5\u03AF\u03C1\u03BF\u03B9 \u03B5\u03BC\u03B2\u03CC\u03BB\u03C9\u03BD 16MnCr5 bright","Piston pins 16MnCr5 bright"),{focus:!0})}],SP_WIND:[n=>{for(let e=0;e<4;e++)n.part("Heavy plate",he([0,.07+e*.15,0],[5.4,.12,2.5],.02,[0,(e-1.5)*.025,0]),"plate",{focus:e===3});n.label([1.8,.7,.6],Kn("\u039B\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B5\u03C2 Quarto \u03B3\u03B9\u03B1 \u03C0\u03CD\u03C1\u03B3\u03BF\u03C5\u03C2 \u03B1\u03BD\u03B5\u03BC\u03BF\u03B3\u03B5\u03BD\u03BD\u03B7\u03C4\u03C1\u03B9\u03CE\u03BD","Quarto plates for wind towers"),{focus:!0})},n=>{let e=Fr(new Dt(5.4,.1,2.4,90,1,1),.86);n.part("Plate rolled into a can",e,"plate",{focus:!0});let t=[n.part("Top roll",O([0,0,-1.5],[0,0,1.5],.28,40),"chrome",{pos:[0,.34,0]}),n.part("Lower roll",O([0,0,-1.5],[0,0,1.5],.26,40),"chrome",{pos:[-.62,-.26,0]}),n.part("Lower roll",O([0,0,-1.5],[0,0,1.5],.26,40),"chrome",{pos:[.62,-.26,0]})];n.part("Roll bender frame",[he([0,0,-1.65],[2.2,1.6,.25],.05),he([0,0,1.65],[2.2,1.6,.25],.05),J([0,-.75,0],[2.4,.2,3.6])],"tealPaint",{xray:!0}),n.tick(i=>t.forEach((s,r)=>s.rotation.z=(r?-1:1)*i*.7)),n.label([0,1.85,0],Kn("\u039A\u03CD\u03BB\u03B9\u03BD\u03B4\u03C1\u03BF\u03C2 (can) \u03B1\u03C0\u03CC \u03BB\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B1","Plate rolled into a can"),{focus:!0})},n=>{let t=[[-2.4,-1],[-.95,.45],[.5,1.9]];t.forEach(([i,s],r)=>n.part("Tower can",O([i,.85+.05,0],[s,.85+.05,0],.85-r*.05,64,{open:!0}),"plate",{double:!0,focus:r===1})),n.part("Circumferential welds",t.flatMap(([i,s],r)=>[ht([i,.85+.05,0],.85-r*.05+.01,.025,"x",6,64),ht([s,.85+.05,0],.85-r*.05+.01,.025,"x",6,64)]),"hotSoft",{focus:!0}),n.part("Flange",ht([-2.42,.85+.05,0],.85-.02,.07,"x",8,64),"steel"),n.part("Roller beds",t.flatMap(([i,s])=>[i+.3,s-.3].flatMap(r=>[-.55,.55].map(a=>O([r-.15,.2,a],[r+.15,.2,a],.18,20)))),"tealPaint"),n.sparks([-.95,.85+.05+.85*.7,.85*.7],{n:200,dir:[0,1,1],spread:2,speed:1.6,gravity:-6,life:.6,floor:1.4}),n.light([-.95,1.8,1],10476799,3,3),n.label([-.95,2,.3],Kn("\u03A3\u03C5\u03B3\u03BA\u03CC\u03BB\u03BB\u03B7\u03C3\u03B7 \u03C4\u03BC\u03B7\u03BC\u03AC\u03C4\u03C9\u03BD \u03C0\u03CD\u03C1\u03B3\u03BF\u03C5","Welding tower sections"),{focus:!0})},n=>{n.setEnv("sea",{waterline:1.2}),n.setView(1.1,.18,.95),n.part("Monopile foundation",O([0,0,0],[0,1.7,0],.42,48),"black"),n.part("Transition piece",[O([0,1.7,0],[0,2.6,0],.44,48),O([0,2.6,0],[0,2.66,0],.9,48)],"yellow"),n.part("Boat landing",[O([.5,.8,-.15],[.5,2.5,-.15],.025,8),O([.5,.8,.15],[.5,2.5,.15],.025,8)],"yellow"),n.part("Tower (rolled plate cans)",[O([0,2.66,0],[0,9.8,0],.38,48,{r2:.24})],"white",{focus:!0}),n.part("Tower weld lines",[3.8,5,6.2,7.4,8.6].map(a=>ht([0,a,0],.38-(a-2.66)/7.14*.14+.004,.008,"y",4,48)),"steel");let e=new Lt;e.position.set(0,10,0),n.g.add(e);let t=n.part("Nacelle",[he([-.25,0,0],[1.7,.62,.62],.14)],"white");t.removeFromParent(),e.add(t);let i=new Lt;i.position.set(.72,0,0),e.add(i);let s=n.part("Hub & spinner",[Gt([0,0,0],.3,24,16).scale(1.25,1,1)],"white");s.removeFromParent(),i.add(s);let r=()=>{let a=Et([[0,-.13],[.25,-.24],[1.6,-.14],[4.2,-.05],[4.4,0],[4.2,.04],[1.6,.1],[.25,.2],[0,.13]]),o=Ut(a,.07);return o.rotateX(jt/2),o.rotateZ(jt/2),o};for(let a=0;a<3;a++){let o=n.part("Rotor blade",[r()],"white");o.removeFromParent(),o.rotation.x=a*jt*2/3,o.position.x=.1,i.add(o)}n.part("Aviation lights",[Gt([-.9,10.36,0],.05,8,6)],"redLight"),n.tick(a=>{i.rotation.x=a*.9}),n.label([0,6.2,.4],Kn("\u03A0\u03CD\u03C1\u03B3\u03BF\u03C2 \u03B1\u03C0\u03CC \u03BB\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B5\u03C2 STOMANA","Tower from STOMANA plates"),{focus:!0}),n.label([0,2.2,.5],Kn("\u0398\u03B5\u03BC\u03B5\u03BB\u03AF\u03C9\u03C3\u03B7 & transition piece","Foundation & transition piece"))}]};var Yf=[{c:"ctx",n:"Ukraine",p:[[29.602,45.6],[29.67,45.541],[29.727,45.343],[29.706,45.26],[29.652,45.314],[29.569,45.371],[29.403,45.42],[29.223,45.402],[29.029,45.321],[28.896,45.289],[28.824,45.31],[28.78,45.31],[28.766,45.286],[28.791,45.251],[28.762,45.234],[28.453,45.293],[28.316,45.347],[28.212,45.451],[28.266,45.484],[28.309,45.498],[28.471,45.506],[28.5,45.517],[28.514,45.572],[28.512,45.6]]},{c:"ctx",n:"Turkey",p:[[25.969,40.137],[25.738,40.106],[25.67,40.135],[25.742,40.196],[25.875,40.234],[25.918,40.238],[25.976,40.179]]},{c:"ctx",n:"Turkey",p:[[35.5,36.591],[35.394,36.575],[35.178,36.636],[34.944,36.726],[34.811,36.799],[34.703,36.816],[34.602,36.785],[34.299,36.604],[34.022,36.34],[33.954,36.295],[33.695,36.182],[33.522,36.144],[33.443,36.153],[33.101,36.103],[32.928,36.096],[32.795,36.037],[32.535,36.101],[32.377,36.184],[32.283,36.267],[32.132,36.45],[32.021,36.535],[31.779,36.613],[31.351,36.8],[31.239,36.821],[30.951,36.849],[30.645,36.866],[30.581,36.797],[30.559,36.526],[30.505,36.451],[30.483,36.311],[30.447,36.269],[30.386,36.243],[30.296,36.288],[30.231,36.307],[30.084,36.25],[29.788,36.169],[29.688,36.156],[29.349,36.259],[29.223,36.325],[29.144,36.398],[29.115,36.521],[29.065,36.59],[29.058,36.639],[29.04,36.693],[28.971,36.715],[28.896,36.674],[28.816,36.675],[28.719,36.701],[28.485,36.804],[28.305,36.813],[28.197,36.686],[28.111,36.646],[28.021,36.634],[28.014,36.67],[28.086,36.752],[27.805,36.736],[27.657,36.675],[27.542,36.684],[27.456,36.712],[27.466,36.747],[27.556,36.759],[27.632,36.787],[27.934,36.809],[28.006,36.832],[28.082,36.92],[28.226,36.997],[28.244,37.03],[28.132,37.03],[27.668,37.007],[27.348,37.019],[27.312,36.983],[27.261,36.976],[27.25,37.08],[27.301,37.127],[27.369,37.122],[27.535,37.163],[27.52,37.248],[27.402,37.307],[27.376,37.34],[27.29,37.349],[27.218,37.389],[27.204,37.491],[27.15,37.604],[27.067,37.658],[27.078,37.688],[27.225,37.726],[27.254,37.882],[27.232,37.979],[27.16,37.986],[26.944,38.063],[26.88,38.056],[26.808,38.139],[26.682,38.198],[26.62,38.177],[26.581,38.149],[26.523,38.161],[26.43,38.214],[26.332,38.243],[26.289,38.278],[26.343,38.37],[26.415,38.368],[26.43,38.441],[26.372,38.562],[26.379,38.625],[26.44,38.641],[26.512,38.63],[26.588,38.557],[26.61,38.486],[26.595,38.418],[26.642,38.352],[26.674,38.335],[26.696,38.406],[26.728,38.418],[26.772,38.389],[26.862,38.373],[27.099,38.415],[27.142,38.451],[26.97,38.448],[26.908,38.481],[26.836,38.557],[26.797,38.627],[26.786,38.66],[26.764,38.71],[26.79,38.736],[26.908,38.776],[27.013,38.887],[26.97,38.918],[26.919,38.934],[26.865,38.924],[26.815,38.962],[26.808,39.014],[26.851,39.057],[26.854,39.116],[26.718,39.26],[26.682,39.292],[26.71,39.34],[26.815,39.418],[26.912,39.517],[26.898,39.55],[26.826,39.562],[26.484,39.521],[26.35,39.484],[26.113,39.467],[26.095,39.521],[26.102,39.569],[26.156,39.656],[26.149,39.873],[26.181,39.989],[26.314,40.024],[26.476,40.198],[26.739,40.401],[27.013,40.396],[27.121,40.453],[27.283,40.456],[27.315,40.415],[27.333,40.377],[27.477,40.319],[27.729,40.328],[27.79,40.351],[27.848,40.382],[27.733,40.481],[27.769,40.51],[27.873,40.514],[27.988,40.489],[27.963,40.436],[27.927,40.38],[27.963,40.37],[28.287,40.403],[28.629,40.377],[28.737,40.39],[29.007,40.39],[29.054,40.423],[28.975,40.467],[28.896,40.482],[28.842,40.503],[28.788,40.535],[28.957,40.63],[29.054,40.649],[29.508,40.708],[29.846,40.738],[29.799,40.76],[29.364,40.809],[29.259,40.847],[29.115,40.937],[29.083,40.963],[29.047,41.007],[29.068,41.102],[29.094,41.177],[29.148,41.22],[29.32,41.227],[29.918,41.151],[30.347,41.198],[30.811,41.085],[31.254,41.107],[31.347,41.158],[31.459,41.319],[32.085,41.59],[32.305,41.729],[32.543,41.807],[32.946,41.892],[33.284,42.005],[33.381,42.017],[34.191,41.963],[34.749,41.956],[35.005,42.064],[35.156,42.028],[35.142,41.989],[35.113,41.956],[35.124,41.89],[35.21,41.795],[35.297,41.729],[35.5,41.655]]},{c:"ctx",n:"Turkey",p:[[28.014,41.969],[27.988,41.856],[28.05,41.729],[28.197,41.555],[28.345,41.467],[28.946,41.248],[29.058,41.229],[29.032,41.14],[28.996,41.061],[28.957,41.009],[28.78,40.974],[28.294,41.071],[28.172,41.081],[28.086,41.061],[27.924,40.991],[27.747,41.014],[27.499,40.974],[27.43,40.84],[27.258,40.687],[26.973,40.564],[26.772,40.498],[26.469,40.262],[26.329,40.123],[26.271,40.097],[26.203,40.075],[26.224,40.142],[26.26,40.203],[26.253,40.248],[26.253,40.314],[26.354,40.39],[26.448,40.444],[26.721,40.545],[26.793,40.627],[26.577,40.625],[26.361,40.606],[26.224,40.618],[26.106,40.611],[26.066,40.684],[26.037,40.727],[26.07,40.739],[26.109,40.75],[26.178,40.826],[26.242,40.884],[26.332,40.955],[26.354,40.996],[26.354,41.036],[26.332,41.064],[26.329,41.097],[26.325,41.144],[26.332,41.239],[26.538,41.344],[26.602,41.354],[26.624,41.403],[26.61,41.512],[26.581,41.6],[26.545,41.607],[26.494,41.633],[26.462,41.663],[26.412,41.696],[26.322,41.717],[26.318,41.745],[26.329,41.772],[26.361,41.802],[26.512,41.826],[26.53,41.847],[26.548,41.897],[26.581,41.948],[26.617,41.965],[26.678,41.963],[26.8,41.975],[26.883,41.991],[26.97,42.028],[27.013,42.059],[27.193,42.078],[27.243,42.094],[27.294,42.08],[27.362,42.026],[27.474,41.948],[27.535,41.922],[27.582,41.932],[27.661,41.962],[27.74,41.962],[27.801,41.956],[27.834,41.981],[27.88,41.986]]},{c:"ctx",n:"Serbia",p:[[22.704,44.237],[22.668,44.22],[22.628,44.194],[22.603,44.149],[22.599,44.076],[22.47,44.019],[22.419,44.007],[22.398,43.97],[22.365,43.862],[22.369,43.781],[22.387,43.741],[22.394,43.706],[22.437,43.666],[22.473,43.602],[22.498,43.519],[22.556,43.455],[22.696,43.39],[22.768,43.354],[22.819,43.3],[22.858,43.253],[22.977,43.187],[22.966,43.142],[22.941,43.097],[22.916,43.076],[22.858,43.019],[22.801,42.986],[22.707,42.883],[22.56,42.878],[22.524,42.869],[22.466,42.842],[22.441,42.791],[22.466,42.751],[22.462,42.71],[22.437,42.63],[22.473,42.543],[22.524,42.503],[22.524,42.441],[22.444,42.359],[22.423,42.33],[22.344,42.314],[22.318,42.321],[22.279,42.35],[22.239,42.357],[22.146,42.324],[22.052,42.305],[21.976,42.321],[21.904,42.323],[21.854,42.309],[21.814,42.304],[21.739,42.267],[21.62,42.243],[21.562,42.248],[21.541,42.281],[21.519,42.328],[21.53,42.35],[21.609,42.387],[21.62,42.423],[21.732,42.595],[21.753,42.651],[21.724,42.682],[21.663,42.682],[21.39,42.751],[21.404,42.831],[21.325,42.875],[21.238,42.913],[21.224,42.956],[21.127,43.043],[21.058,43.092],[20.968,43.116],[20.889,43.152],[20.846,43.173],[20.824,43.213],[20.799,43.262],[20.763,43.258],[20.702,43.227],[20.623,43.199],[20.608,43.179],[20.637,43.13],[20.659,43.1],[20.648,43.071],[20.623,43.034],[20.475,42.953],[20.457,42.925],[20.486,42.88],[20.468,42.857],[20.346,42.828],[20.338,42.892],[20.27,42.935],[20.169,42.968],[19.942,43.081],[19.86,43.097],[19.78,43.109],[19.672,43.165],[19.615,43.173],[19.55,43.211],[19.413,43.343],[19.298,43.415],[19.219,43.449],[19.197,43.486],[19.19,43.52],[19.255,43.585],[19.302,43.592],[19.359,43.593],[19.399,43.567],[19.453,43.562],[19.482,43.595],[19.496,43.642],[19.489,43.703],[19.363,43.845],[19.258,43.944],[19.244,43.965],[19.269,43.984],[19.305,43.993],[19.345,43.986],[19.449,43.979],[19.55,43.987],[19.582,44.012],[19.582,44.043],[19.546,44.074],[19.431,44.154],[19.338,44.225],[19.233,44.281],[19.15,44.302],[19.129,44.329],[19.118,44.361],[19.129,44.415],[19.132,44.484],[19.15,44.527],[19.222,44.609],[19.291,44.698],[19.334,44.781],[19.356,44.859],[19.312,44.897],[19.237,44.915],[19.132,44.899],[19.042,44.871],[19.006,44.869],[18.996,44.904],[19.039,44.918],[19.086,44.927],[19.1,44.974],[19.064,45.137],[19.129,45.152],[19.136,45.196],[19.204,45.168],[19.302,45.168],[19.388,45.173],[19.399,45.213],[19.381,45.23],[19.352,45.246],[19.33,45.269],[19.273,45.277],[19.093,45.336],[19.006,45.399],[19.006,45.467],[19.032,45.503],[19.064,45.515],[18.952,45.559],[18.917,45.6],[20.767,45.6],[20.785,45.536],[20.774,45.5],[20.796,45.468],[20.871,45.428],[20.943,45.366],[21.022,45.321],[21.102,45.293],[21.148,45.291],[21.228,45.241],[21.382,45.204],[21.433,45.192],[21.465,45.171],[21.49,45.147],[21.469,45.111],[21.433,45.076],[21.422,45.033],[21.397,45.022],[21.372,45.022],[21.357,44.991],[21.379,44.974],[21.411,44.958],[21.472,44.942],[21.534,44.918],[21.519,44.882],[21.444,44.873],[21.386,44.869],[21.357,44.862],[21.361,44.826],[21.523,44.79],[21.598,44.755],[21.634,44.71],[21.739,44.68],[21.908,44.666],[22.027,44.619],[22.092,44.541],[22.2,44.56],[22.351,44.677],[22.498,44.706],[22.642,44.651],[22.722,44.605],[22.736,44.571],[22.7,44.555],[22.621,44.562],[22.552,44.54],[22.502,44.489],[22.495,44.435],[22.531,44.378],[22.581,44.338],[22.65,44.316],[22.682,44.286],[22.689,44.248]]},{c:"ctx",n:"Romania",p:[[28.212,45.451],[28.316,45.347],[28.453,45.293],[28.762,45.234],[28.788,45.241],[28.77,45.267],[28.78,45.31],[28.824,45.31],[28.896,45.289],[29.029,45.321],[29.223,45.402],[29.403,45.42],[29.569,45.371],[29.652,45.314],[29.706,45.26],[29.688,45.194],[29.677,45.152],[29.634,44.98],[29.605,44.916],[29.558,44.843],[29.047,44.758],[29.079,44.798],[29.068,44.871],[29.047,44.925],[29.094,44.975],[28.982,44.993],[28.932,44.967],[28.892,44.918],[28.924,44.81],[28.87,44.75],[28.849,44.717],[28.845,44.637],[28.813,44.602],[28.806,44.566],[28.888,44.574],[28.852,44.507],[28.698,44.375],[28.644,44.296],[28.658,43.984],[28.59,43.798],[28.586,43.743],[28.424,43.741],[28.374,43.744],[28.222,43.772],[28.05,43.823],[27.949,43.918],[27.884,43.987],[27.74,43.956],[27.711,43.965],[27.672,43.998],[27.56,44.02],[27.427,44.02],[27.121,44.145],[27.088,44.168],[26.847,44.145],[26.491,44.085],[26.217,44.007],[25.933,43.871],[25.818,43.767],[25.684,43.711],[25.497,43.672],[25.159,43.687],[24.81,43.739],[24.432,43.795],[24.226,43.764],[23.949,43.786],[23.535,43.854],[23.226,43.875],[22.92,43.835],[22.869,43.864],[22.855,43.899],[22.869,43.948],[22.912,43.987],[22.984,44.017],[23.024,44.047],[23.028,44.078],[22.945,44.128],[22.776,44.196],[22.704,44.237],[22.682,44.286],[22.65,44.316],[22.581,44.338],[22.531,44.378],[22.495,44.435],[22.502,44.489],[22.552,44.54],[22.621,44.562],[22.7,44.555],[22.736,44.571],[22.722,44.605],[22.642,44.651],[22.498,44.706],[22.351,44.677],[22.2,44.56],[22.092,44.541],[22.027,44.619],[21.908,44.666],[21.739,44.68],[21.634,44.71],[21.598,44.755],[21.523,44.79],[21.361,44.826],[21.357,44.862],[21.386,44.869],[21.444,44.873],[21.519,44.882],[21.534,44.918],[21.472,44.942],[21.411,44.958],[21.379,44.974],[21.357,44.991],[21.372,45.022],[21.397,45.022],[21.422,45.033],[21.433,45.076],[21.469,45.111],[21.49,45.147],[21.465,45.171],[21.433,45.192],[21.382,45.204],[21.228,45.241],[21.148,45.291],[21.102,45.293],[21.022,45.321],[20.943,45.366],[20.871,45.428],[20.796,45.468],[20.774,45.484],[20.785,45.517],[20.767,45.597],[28.076,45.6],[28.111,45.569],[28.161,45.513]]},{c:"ctx",n:"Montenegro",p:[[19.194,43.533],[19.197,43.486],[19.219,43.449],[19.298,43.415],[19.413,43.343],[19.55,43.211],[19.615,43.173],[19.672,43.165],[19.78,43.109],[19.86,43.097],[19.942,43.081],[20.169,42.968],[20.27,42.935],[20.338,42.892],[20.349,42.852],[20.216,42.798],[20.191,42.755],[20.13,42.76],[20.054,42.76],[20.029,42.732],[20.065,42.685],[20.09,42.632],[20.072,42.557],[20.047,42.55],[19.939,42.507],[19.86,42.486],[19.788,42.475],[19.755,42.496],[19.737,42.526],[19.741,42.607],[19.726,42.635],[19.654,42.628],[19.597,42.566],[19.543,42.493],[19.464,42.415],[19.399,42.342],[19.33,42.25],[19.28,42.173],[19.33,42.13],[19.363,42.069],[19.352,42.024],[19.363,41.998],[19.345,41.918],[19.341,41.87],[19.186,41.949],[19.122,42.061],[18.895,42.25],[18.632,42.378],[18.618,42.399],[18.632,42.423],[18.592,42.444],[18.553,42.429],[18.517,42.434],[18.477,42.481],[18.438,42.522],[18.438,42.56],[18.481,42.58],[18.535,42.62],[18.546,42.642],[18.542,42.673],[18.466,42.777],[18.456,42.843],[18.445,42.968],[18.459,42.998],[18.488,43.012],[18.625,43.027],[18.621,43.125],[18.628,43.154],[18.657,43.194],[18.675,43.231],[18.751,43.284],[18.852,43.347],[18.895,43.349],[18.934,43.34],[18.978,43.286],[19.028,43.293],[19.035,43.357],[18.974,43.442],[18.942,43.496],[18.952,43.527],[18.974,43.543],[19.028,43.533],[19.078,43.517],[19.114,43.527],[19.165,43.536]]},{c:"ctx",n:"Moldova",p:[[28.512,45.6],[28.514,45.572],[28.503,45.541],[28.471,45.506],[28.309,45.498],[28.266,45.484],[28.212,45.451],[28.161,45.513],[28.111,45.569],[28.075,45.598]]},{c:"MK",n:"Macedonia",p:[[21.562,42.248],[21.62,42.243],[21.739,42.267],[21.814,42.304],[21.854,42.309],[21.904,42.323],[21.976,42.321],[22.052,42.305],[22.146,42.324],[22.239,42.357],[22.279,42.35],[22.318,42.321],[22.344,42.314],[22.498,42.165],[22.581,42.106],[22.682,42.059],[22.797,42.026],[22.837,41.993],[22.909,41.835],[22.945,41.776],[22.992,41.757],[23.006,41.717],[22.952,41.606],[22.93,41.356],[22.858,41.337],[22.783,41.331],[22.754,41.312],[22.725,41.179],[22.603,41.14],[22.495,41.118],[22.401,41.123],[22.239,41.154],[22.185,41.158],[22.138,41.14],[21.994,41.132],[21.93,41.107],[21.778,40.951],[21.627,40.896],[21.577,40.87],[21.458,40.904],[21.404,40.908],[21.325,40.868],[21.148,40.863],[21.102,40.856],[20.965,40.851],[20.932,40.903],[20.871,40.918],[20.742,40.906],[20.709,40.929],[20.655,41.062],[20.616,41.083],[20.569,41.128],[20.49,41.272],[20.486,41.337],[20.493,41.392],[20.45,41.521],[20.475,41.554],[20.515,41.574],[20.515,41.627],[20.504,41.706],[20.554,41.863],[20.58,41.866],[20.695,41.854],[20.724,41.873],[20.745,41.904],[20.749,42.019],[20.778,42.071],[21.058,42.172],[21.141,42.175],[21.206,42.128],[21.256,42.099],[21.285,42.1],[21.296,42.13],[21.332,42.187],[21.39,42.22]]},{c:"ctx",n:"Lebanon",p:[[35.5,33.3],[35.217,33.3],[35.25,33.393],[35.336,33.504],[35.5,33.854]]},{c:"ctx",n:"Kosovo",p:[[20.346,42.828],[20.468,42.857],[20.486,42.88],[20.457,42.925],[20.475,42.953],[20.623,43.034],[20.648,43.071],[20.659,43.1],[20.637,43.13],[20.608,43.179],[20.623,43.199],[20.702,43.227],[20.763,43.258],[20.799,43.262],[20.824,43.238],[20.846,43.173],[20.889,43.152],[20.968,43.116],[21.058,43.092],[21.127,43.043],[21.224,42.956],[21.238,42.913],[21.325,42.875],[21.404,42.831],[21.39,42.751],[21.663,42.682],[21.724,42.682],[21.753,42.67],[21.732,42.595],[21.62,42.423],[21.609,42.387],[21.53,42.35],[21.519,42.328],[21.541,42.281],[21.562,42.248],[21.39,42.22],[21.332,42.187],[21.296,42.13],[21.285,42.1],[21.256,42.099],[21.206,42.128],[21.141,42.175],[21.058,42.172],[20.778,42.071],[20.749,42.019],[20.745,41.904],[20.724,41.873],[20.695,41.854],[20.58,41.866],[20.583,41.918],[20.576,42.014],[20.522,42.172],[20.486,42.224],[20.407,42.276],[20.349,42.309],[20.241,42.338],[20.187,42.425],[20.104,42.524],[20.065,42.547],[20.09,42.632],[20.065,42.685],[20.029,42.732],[20.054,42.76],[20.13,42.76],[20.191,42.755],[20.216,42.798]]},{c:"ctx",n:"Italy",p:[[16.5,41.252],[16.551,41.232],[17.102,41.062],[17.275,40.976],[17.473,40.84],[17.955,40.654],[18.034,40.564],[18.33,40.371],[18.459,40.22],[18.484,40.104],[18.423,39.988],[18.394,39.904],[18.344,39.821],[18.218,39.852],[18.078,39.937],[17.865,40.279],[17.476,40.314],[17.397,40.34],[17.257,40.399],[17.25,40.437],[17.214,40.486],[17.181,40.503],[17.03,40.514],[16.929,40.458],[16.807,40.326],[16.67,40.137],[16.53,39.859],[16.522,39.748],[16.598,39.639],[16.825,39.578],[16.998,39.481],[17.113,39.38],[17.124,39.137],[17.174,38.998],[17.098,38.92],[16.951,38.939],[16.756,38.889],[16.616,38.8],[16.558,38.715],[16.573,38.493],[16.544,38.41],[16.5,38.383]]},{c:"GR",n:"Greece",p:[[27.859,36.554],[27.837,36.538],[27.787,36.583],[27.837,36.636],[27.862,36.641],[27.87,36.583]]},{c:"GR",n:"Greece",p:[[20.612,38.384],[20.626,38.267],[20.695,38.247],[20.788,38.142],[20.781,38.089],[20.76,38.071],[20.605,38.12],[20.569,38.097],[20.522,38.106],[20.497,38.165],[20.472,38.219],[20.392,38.189],[20.353,38.181],[20.353,38.222],[20.41,38.337],[20.436,38.356],[20.482,38.318],[20.518,38.332],[20.547,38.394],[20.551,38.457]]},{c:"GR",n:"Greece",p:[[20.889,37.806],[20.994,37.708],[20.911,37.733],[20.817,37.665],[20.706,37.743],[20.634,37.823],[20.619,37.854],[20.691,37.929],[20.76,37.852],[20.839,37.84]]},{c:"GR",n:"Greece",p:[[20.688,38.609],[20.648,38.601],[20.616,38.606],[20.583,38.602],[20.554,38.583],[20.558,38.661],[20.594,38.76],[20.634,38.818],[20.695,38.844],[20.72,38.799],[20.716,38.639]]},{c:"GR",n:"Greece",p:[[20.76,38.33],[20.709,38.319],[20.648,38.415],[20.623,38.481],[20.648,38.484],[20.673,38.476],[20.702,38.451],[20.702,38.425],[20.713,38.399],[20.738,38.366]]},{c:"GR",n:"Greece",p:[[20.079,39.432],[20.101,39.377],[19.975,39.411],[19.885,39.462],[19.809,39.585],[19.647,39.726],[19.647,39.767],[19.708,39.799],[19.838,39.819],[19.892,39.797],[19.924,39.774],[19.935,39.746],[19.863,39.693],[19.845,39.668],[19.903,39.62],[19.928,39.505],[19.957,39.47],[20.029,39.443]]},{c:"GR",n:"Greece",p:[[23.416,38.958],[23.47,38.851],[23.524,38.814],[23.636,38.771],[23.69,38.764],[23.877,38.686],[24.1,38.672],[24.129,38.649],[24.154,38.589],[24.201,38.542],[24.212,38.503],[24.187,38.464],[24.219,38.339],[24.277,38.22],[24.36,38.163],[24.464,38.146],[24.565,38.148],[24.59,38.123],[24.579,38.021],[24.536,37.979],[24.504,37.97],[24.471,37.981],[24.446,38.005],[24.417,38.017],[24.36,38.019],[24.316,38.061],[24.212,38.118],[24.194,38.151],[24.19,38.205],[24.144,38.243],[24.104,38.318],[24.064,38.337],[24.043,38.375],[23.884,38.401],[23.758,38.401],[23.65,38.443],[23.618,38.552],[23.553,38.582],[23.506,38.613],[23.467,38.656],[23.362,38.734],[23.251,38.802],[23.143,38.845],[23.028,38.873],[22.934,38.84],[22.88,38.847],[22.869,38.87],[22.988,38.917],[23.146,39.003],[23.258,39.031],[23.312,39.035]]},{c:"GR",n:"Greece",p:[[23.78,39.115],[23.737,39.08],[23.665,39.095],[23.593,39.208]]},{c:"GR",n:"Greece",p:[[23.888,39.158],[23.841,39.146],[23.888,39.226],[23.971,39.267],[23.938,39.201]]},{c:"GR",n:"Greece",p:[[24.676,38.809],[24.568,38.785],[24.54,38.788],[24.565,38.819],[24.46,38.889],[24.475,38.962],[24.565,38.943],[24.583,38.878]]},{c:"GR",n:"Greece",p:[[24.774,40.614],[24.648,40.58],[24.514,40.647],[24.518,40.687],[24.586,40.769],[24.622,40.793],[24.72,40.786],[24.774,40.731],[24.788,40.705],[24.77,40.66]]},{c:"GR",n:"Greece",p:[[23.55,37.925],[23.51,37.901],[23.467,37.903],[23.434,37.911],[23.438,37.941],[23.463,37.981],[23.517,37.986]]},{c:"GR",n:"Greece",p:[[23.053,36.189],[23.042,36.146],[22.941,36.175],[22.912,36.221],[22.905,36.32],[22.934,36.368],[22.999,36.328],[23.096,36.247]]},{c:"GR",n:"Greece",p:[[27.175,35.465],[27.139,35.41],[27.099,35.457],[27.117,35.511],[27.07,35.597],[27.157,35.726],[27.157,35.788],[27.222,35.821],[27.207,35.714],[27.157,35.629],[27.207,35.559],[27.232,35.479]]},{c:"GR",n:"Greece",p:[[27.02,36.958],[26.919,36.945],[26.937,37.024],[26.89,37.087],[26.966,37.052],[27.016,37.01],[27.042,37.002],[27.034,36.976]]},{c:"GR",n:"Greece",p:[[26.948,36.728],[26.919,36.726],[26.955,36.774],[27.06,36.84],[27.214,36.899],[27.265,36.905],[27.351,36.868],[27.193,36.809],[27.15,36.778],[27.034,36.771]]},{c:"GR",n:"Greece",p:[[25.548,36.967],[25.458,36.929],[25.396,36.984],[25.36,37.071],[25.526,37.196],[25.566,37.186],[25.587,37.153],[25.584,37.04]]},{c:"GR",n:"Greece",p:[[25.278,37.068],[25.198,36.991],[25.134,37],[25.105,37.035],[25.148,37.108],[25.234,37.149],[25.274,37.137],[25.27,37.083]]},{c:"GR",n:"Greece",p:[[25.483,36.392],[25.436,36.34],[25.371,36.359],[25.396,36.379],[25.414,36.405],[25.414,36.443],[25.396,36.465],[25.468,36.436]]},{c:"GR",n:"Greece",p:[[25.382,36.674],[25.288,36.722],[25.26,36.759],[25.296,36.79],[25.407,36.717]]},{c:"GR",n:"Greece",p:[[26.826,37.811],[26.948,37.778],[26.98,37.781],[27.038,37.771],[27.056,37.71],[26.977,37.7],[26.844,37.644],[26.79,37.656],[26.721,37.705],[26.613,37.71],[26.581,37.724],[26.638,37.781],[26.743,37.809]]},{c:"GR",n:"Greece",p:[[26.03,37.53],[25.983,37.526],[25.998,37.566],[26.088,37.635],[26.21,37.639],[26.325,37.674],[26.35,37.674],[26.296,37.62],[26.206,37.568]]},{c:"GR",n:"Greece",p:[[25.861,36.79],[25.771,36.783],[25.742,36.79],[25.796,36.807],[25.836,36.825],[25.854,36.847],[25.944,36.887],[26.001,36.938],[26.066,36.903],[25.983,36.88]]},{c:"GR",n:"Greece",p:[[26.462,36.585],[26.383,36.561],[26.332,36.511],[26.271,36.547],[26.271,36.596],[26.336,36.58],[26.383,36.608],[26.368,36.639],[26.422,36.623]]},{c:"GR",n:"Greece",p:[[24.356,37.576],[24.288,37.528],[24.277,37.601],[24.32,37.677],[24.378,37.682],[24.399,37.649]]},{c:"GR",n:"Greece",p:[[24.435,37.344],[24.378,37.314],[24.399,37.384],[24.37,37.42],[24.396,37.45],[24.432,37.476],[24.45,37.45],[24.482,37.408]]},{c:"GR",n:"Greece",p:[[24.536,36.764],[24.536,36.705],[24.327,36.656],[24.345,36.722],[24.356,36.745],[24.424,36.714],[24.45,36.729]]},{c:"GR",n:"Greece",p:[[24.943,37.493],[24.939,37.389],[24.91,37.391],[24.896,37.446],[24.907,37.509]]},{c:"GR",n:"Greece",p:[[24.993,37.76],[24.961,37.693],[24.885,37.771],[24.799,37.825],[24.766,37.872],[24.716,37.899],[24.702,37.962],[24.763,37.988],[24.792,37.99],[24.856,37.913],[24.957,37.905],[24.95,37.858],[24.979,37.797]]},{c:"GR",n:"Greece",p:[[25.256,37.599],[25.22,37.535],[25.155,37.545],[25.051,37.615],[25.015,37.646],[24.997,37.677],[25.04,37.681],[25.09,37.648],[25.224,37.63]]},{c:"GR",n:"Greece",p:[[24.72,36.922],[24.676,36.96],[24.669,36.998],[24.68,37.021],[24.716,37.024],[24.763,36.95]]},{c:"GR",n:"Greece",p:[[26.095,38.219],[25.998,38.161],[25.893,38.243],[25.875,38.269],[25.951,38.302],[25.99,38.354],[25.962,38.417],[25.85,38.509],[25.846,38.575],[26.012,38.602],[26.109,38.545],[26.16,38.54],[26.142,38.486],[26.156,38.302],[26.109,38.28],[26.102,38.234]]},{c:"GR",n:"Greece",p:[[26.412,39.33],[26.394,39.271],[26.53,39.172],[26.577,39.109],[26.595,39.049],[26.53,39.064],[26.487,39.075],[26.502,39.031],[26.548,38.995],[26.469,38.972],[26.39,38.974],[26.16,39.026],[26.109,39.082],[26.246,39.165],[26.275,39.198],[26.178,39.194],[26.073,39.095],[25.908,39.139],[25.857,39.179],[25.843,39.2],[25.911,39.288],[26.026,39.285],[26.088,39.304],[26.163,39.332],[26.167,39.373],[26.347,39.384]]},{c:"GR",n:"Greece",p:[[25.684,40.427],[25.573,40.401],[25.447,40.482],[25.569,40.515],[25.623,40.491],[25.663,40.463]]},{c:"GR",n:"Greece",p:[[25.436,39.983],[25.4,39.95],[25.371,39.891],[25.357,39.809],[25.299,39.805],[25.263,39.823],[25.252,39.854],[25.249,39.894],[25.224,39.892],[25.202,39.849],[25.184,39.83],[25.126,39.826],[25.062,39.852],[25.065,39.91],[25.051,39.976],[25.058,40],[25.234,40.005],[25.285,39.956],[25.35,39.984],[25.375,40.016],[25.45,40.035]]},{c:"GR",n:"Greece",p:[[25.404,37.418],[25.306,37.413],[25.314,37.49],[25.35,37.509],[25.461,37.471]]},{c:"GR",n:"Greece",p:[[24.525,37.125],[24.486,37.109],[24.424,37.132],[24.442,37.188],[24.482,37.21],[24.529,37.193],[24.536,37.168]]},{c:"GR",n:"Greece",p:[[27.844,35.929],[27.769,35.908],[27.715,35.957],[27.758,36.07],[27.718,36.141],[27.715,36.172],[27.776,36.214],[27.816,36.276],[27.913,36.346],[28.172,36.425],[28.233,36.434],[28.23,36.37],[28.143,36.21],[28.068,36.13],[28.089,36.066],[27.967,36.047]]},{c:"GR",n:"Greece",p:[[23.852,35.535],[23.92,35.528],[24.014,35.53],[24.093,35.594],[24.165,35.596],[24.198,35.537],[24.126,35.511],[24.122,35.483],[24.18,35.46],[24.255,35.469],[24.259,35.424],[24.273,35.386],[24.313,35.363],[24.352,35.36],[24.446,35.366],[24.536,35.38],[24.626,35.41],[24.72,35.426],[25.004,35.41],[25.105,35.347],[25.296,35.339],[25.476,35.306],[25.569,35.328],[25.731,35.349],[25.756,35.327],[25.735,35.184],[25.746,35.143],[25.792,35.123],[25.836,35.132],[25.893,35.179],[26.026,35.215],[26.167,35.215],[26.286,35.309],[26.322,35.314],[26.3,35.269],[26.282,35.16],[26.257,35.096],[26.246,35.045],[26.167,35.019],[26.048,35.014],[25.828,35.024],[25.612,35.007],[25.206,34.959],[24.799,34.934],[24.745,34.95],[24.745,35.014],[24.734,35.057],[24.709,35.089],[24.583,35.115],[24.464,35.16],[23.996,35.222],[23.884,35.247],[23.704,35.233],[23.64,35.235],[23.593,35.257],[23.56,35.295],[23.546,35.415],[23.571,35.535],[23.607,35.566],[23.625,35.53],[23.672,35.514],[23.715,35.551],[23.715,35.604],[23.737,35.655],[23.769,35.634],[23.794,35.556]]},{c:"GR",n:"Greece",p:[[26.322,41.717],[26.412,41.696],[26.462,41.663],[26.494,41.633],[26.545,41.607],[26.581,41.6],[26.61,41.512],[26.624,41.403],[26.602,41.354],[26.538,41.344],[26.332,41.239],[26.325,41.144],[26.329,41.097],[26.332,41.064],[26.354,41.036],[26.354,40.996],[26.332,40.955],[26.242,40.884],[26.178,40.826],[26.109,40.75],[26.07,40.739],[26.037,40.727],[26.012,40.769],[25.857,40.844],[25.497,40.887],[25.324,40.943],[25.249,40.932],[25.105,40.995],[25.004,40.967],[24.792,40.857],[24.68,40.87],[24.558,40.936],[24.478,40.948],[24.385,40.913],[24.234,40.786],[24.082,40.724],[23.946,40.748],[23.762,40.748],[23.744,40.677],[23.78,40.628],[23.877,40.545],[23.83,40.481],[23.866,40.418],[23.931,40.406],[24.032,40.41],[24.212,40.328],[24.291,40.241],[24.342,40.147],[24.234,40.215],[24.158,40.279],[24.057,40.304],[23.913,40.359],[23.823,40.368],[23.73,40.33],[23.719,40.286],[23.823,40.205],[23.917,40.154],[23.967,40.114],[24,40.024],[23.982,39.995],[23.946,39.965],[23.834,40.022],[23.665,40.224],[23.427,40.264],[23.388,40.222],[23.434,40.116],[23.467,40.075],[23.676,39.958],[23.658,39.934],[23.629,39.923],[23.395,39.989],[23.326,40.09],[23.312,40.217],[23.1,40.304],[22.898,40.399],[22.851,40.491],[22.894,40.524],[22.923,40.59],[22.812,40.578],[22.743,40.536],[22.628,40.496],[22.624,40.429],[22.642,40.366],[22.606,40.276],[22.57,40.12],[22.592,40.036],[22.837,39.8],[22.92,39.628],[22.977,39.564],[23.103,39.491],[23.233,39.359],[23.287,39.288],[23.326,39.175],[23.218,39.104],[23.154,39.101],[23.121,39.134],[23.168,39.21],[23.161,39.259],[22.992,39.332],[22.92,39.305],[22.84,39.259],[22.887,39.17],[22.938,39.111],[22.966,39.031],[23.067,39.038],[22.93,38.948],[22.804,38.901],[22.678,38.899],[22.596,38.891],[22.57,38.868],[22.635,38.851],[22.689,38.849],[22.776,38.8],[23.02,38.741],[23.139,38.668],[23.254,38.661],[23.37,38.526],[23.571,38.49],[23.683,38.352],[23.838,38.325],[23.967,38.274],[24.007,38.227],[24.025,38.141],[24.032,37.955],[24.061,37.818],[24.061,37.774],[24.054,37.71],[24.021,37.677],[23.971,37.677],[23.877,37.778],[23.733,37.884],[23.582,38.01],[23.539,38.033],[23.503,38.035],[23.42,37.991],[23.193,37.958],[23.089,37.913],[23.049,37.903],[23.035,37.878],[23.085,37.852],[23.146,37.795],[23.146,37.717],[23.197,37.62],[23.262,37.596],[23.348,37.597],[23.395,37.58],[23.409,37.542],[23.46,37.497],[23.492,37.464],[23.251,37.377],[23.204,37.349],[23.161,37.333],[23.1,37.365],[23.096,37.441],[23.017,37.481],[22.941,37.517],[22.851,37.533],[22.776,37.585],[22.725,37.542],[22.765,37.394],[22.851,37.29],[22.995,37.016],[23.06,36.854],[23.074,36.774],[23.042,36.644],[23.11,36.547],[23.161,36.448],[23.107,36.451],[23.06,36.486],[22.984,36.528],[22.833,36.688],[22.779,36.787],[22.718,36.793],[22.61,36.78],[22.488,36.568],[22.491,36.446],[22.426,36.476],[22.376,36.514],[22.38,36.646],[22.376,36.701],[22.232,36.882],[22.164,36.903],[22.135,36.964],[22.081,37.03],[22.012,37.016],[21.955,36.99],[21.94,36.892],[21.933,36.804],[21.894,36.738],[21.739,36.863],[21.584,37.082],[21.58,37.2],[21.692,37.309],[21.678,37.387],[21.57,37.542],[21.415,37.641],[21.328,37.67],[21.289,37.774],[21.206,37.828],[21.138,37.854],[21.123,37.892],[21.145,37.92],[21.307,38.028],[21.404,38.196],[21.451,38.205],[21.548,38.165],[21.66,38.175],[21.75,38.274],[21.825,38.328],[21.955,38.321],[22.243,38.189],[22.556,38.113],[22.711,38.047],[22.801,37.981],[22.848,37.967],[22.92,37.958],[22.916,38.007],[22.894,38.05],[22.956,38.075],[23.121,38.073],[23.154,38.097],[23.182,38.134],[23.15,38.175],[23.092,38.196],[23.035,38.201],[22.995,38.215],[22.934,38.201],[22.833,38.234],[22.783,38.262],[22.754,38.29],[22.585,38.345],[22.423,38.439],[22.387,38.385],[22.318,38.358],[22.228,38.352],[21.966,38.413],[21.804,38.366],[21.717,38.356],[21.649,38.354],[21.566,38.333],[21.472,38.321],[21.39,38.408],[21.357,38.476],[21.332,38.488],[21.328,38.424],[21.303,38.373],[21.184,38.345],[21.112,38.385],[21.058,38.503],[20.994,38.654],[20.875,38.776],[20.778,38.807],[20.767,38.875],[20.778,38.927],[20.893,38.941],[21.073,38.885],[21.112,38.896],[21.152,38.922],[21.145,38.979],[21.12,39.029],[21.069,39.033],[21.033,39.026],[20.922,39.036],[20.781,39.009],[20.713,39.035],[20.691,39.068],[20.572,39.148],[20.468,39.255],[20.302,39.326],[20.191,39.545],[20.101,39.641],[20,39.71],[20.061,39.7],[20.13,39.661],[20.205,39.653],[20.248,39.679],[20.274,39.701],[20.288,39.738],[20.295,39.783],[20.364,39.792],[20.382,39.842],[20.346,39.891],[20.31,39.951],[20.31,39.979],[20.338,39.991],[20.385,40.017],[20.407,40.05],[20.457,40.066],[20.526,40.069],[20.605,40.083],[20.659,40.118],[20.666,40.151],[20.698,40.246],[20.716,40.293],[20.752,40.335],[20.77,40.392],[20.806,40.446],[20.882,40.469],[20.95,40.495],[21.001,40.564],[21.03,40.623],[21.03,40.658],[20.986,40.719],[20.954,40.776],[20.965,40.851],[21.102,40.856],[21.148,40.863],[21.325,40.868],[21.404,40.908],[21.458,40.904],[21.577,40.87],[21.627,40.896],[21.778,40.951],[21.93,41.107],[21.994,41.132],[22.138,41.14],[22.185,41.158],[22.239,41.154],[22.401,41.123],[22.495,41.118],[22.603,41.14],[22.725,41.179],[22.754,41.312],[22.783,41.331],[22.858,41.337],[22.916,41.337],[23.024,41.326],[23.157,41.323],[23.24,41.385],[23.373,41.39],[23.434,41.399],[23.535,41.385],[23.636,41.387],[23.762,41.413],[23.881,41.456],[23.974,41.453],[24.01,41.46],[24.057,41.528],[24.23,41.531],[24.291,41.526],[24.388,41.524],[24.489,41.555],[24.518,41.552],[24.568,41.467],[24.597,41.443],[24.651,41.42],[24.774,41.356],[24.795,41.373],[24.846,41.394],[24.993,41.364],[25.134,41.316],[25.252,41.243],[25.382,41.264],[25.526,41.3],[25.623,41.311],[25.724,41.316],[25.785,41.33],[25.922,41.312],[26.066,41.35],[26.134,41.385],[26.156,41.436],[26.145,41.522],[26.113,41.607],[26.077,41.64],[26.066,41.673],[26.084,41.705],[26.106,41.725],[26.199,41.745]]},{c:"ctx",n:"N. Cyprus",p:[[34.004,35.064],[33.965,35.057],[33.903,35.085],[33.867,35.094],[33.831,35.068],[33.792,35.049],[33.756,35.04],[33.727,35.037],[33.677,35.018],[33.615,35.023],[33.525,35.038],[33.475,35],[33.457,35.101],[33.425,35.141],[33.385,35.163],[33.327,35.153],[33.248,35.156],[33.191,35.174],[33.079,35.146],[32.985,35.117],[32.921,35.087],[32.87,35.089],[32.784,35.117],[32.719,35.146],[32.712,35.17],[32.773,35.16],[32.881,35.181],[32.928,35.278],[32.942,35.391],[33.122,35.358],[33.309,35.342],[33.461,35.335],[33.608,35.354],[34.062,35.474],[34.191,35.545],[34.274,35.57],[34.411,35.629],[34.555,35.662],[34.465,35.594],[33.943,35.292],[33.907,35.202],[33.932,35.141]]},{c:"CY",n:"Cyprus",p:[[32.712,35.17],[32.719,35.146],[32.784,35.117],[32.87,35.089],[32.921,35.087],[32.985,35.117],[33.079,35.146],[33.191,35.174],[33.248,35.156],[33.327,35.153],[33.385,35.163],[33.425,35.141],[33.457,35.101],[33.464,35.005],[33.525,35.038],[33.615,35.023],[33.677,35.018],[33.727,35.037],[33.756,35.04],[33.792,35.049],[33.831,35.068],[33.867,35.094],[33.903,35.085],[33.965,35.057],[34.004,35.064],[34.022,35.045],[34.051,34.988],[33.936,34.971],[33.824,34.965],[33.759,34.972],[33.698,34.971],[33.515,34.806],[33.414,34.75],[33.295,34.717],[33.176,34.698],[33.115,34.696],[33.061,34.676],[33.025,34.637],[33.025,34.599],[33.007,34.57],[32.942,34.577],[32.913,34.636],[32.867,34.662],[32.751,34.648],[32.694,34.65],[32.507,34.707],[32.449,34.729],[32.413,34.778],[32.316,34.953],[32.301,35.084],[32.391,35.051],[32.474,35.09],[32.557,35.156],[32.654,35.182]]},{c:"ctx",n:"Croatia",p:[[16.5,45.6],[18.917,45.6],[18.952,45.559],[19.057,45.527],[19.032,45.503],[19.006,45.467],[19.006,45.399],[19.093,45.336],[19.273,45.277],[19.33,45.269],[19.352,45.246],[19.381,45.23],[19.399,45.213],[19.388,45.173],[19.302,45.168],[19.204,45.168],[19.136,45.196],[19.129,45.152],[19.064,45.137],[19.1,44.974],[19.086,44.927],[19.06,44.911],[19.01,44.92],[19.006,44.869],[18.942,44.866],[18.837,44.883],[18.787,44.915],[18.78,44.947],[18.78,44.977],[18.747,45.027],[18.664,45.078],[18.488,45.086],[18.423,45.102],[18.358,45.121],[18.286,45.135],[18.218,45.133],[18.139,45.119],[17.995,45.142],[17.948,45.112],[17.876,45.078],[17.811,45.078],[17.689,45.158],[17.653,45.163],[17.545,45.123],[17.502,45.121],[17.469,45.133],[17.325,45.164],[17.26,45.17],[17.21,45.156],[17.127,45.171],[16.918,45.277],[16.792,45.197],[16.53,45.217],[16.5,45.196],[16.5,43.982],[16.591,43.913],[16.688,43.816],[16.713,43.779],[16.9,43.649],[17.084,43.517],[17.25,43.47],[17.275,43.446],[17.275,43.343],[17.293,43.305],[17.401,43.199],[17.624,43.043],[17.649,43.007],[17.656,42.981],[17.642,42.96],[17.584,42.939],[17.538,42.962],[17.329,43.114],[17.131,43.211],[16.904,43.392],[16.602,43.463],[16.5,43.502]]},{c:"ctx",n:"Croatia",p:[[16.652,42.996],[16.836,42.968],[16.972,42.982],[17.095,42.965],[17.17,42.932],[17.088,42.915],[16.976,42.929],[16.85,42.896],[16.738,42.913],[16.695,42.934],[16.666,42.96]]},{c:"ctx",n:"Croatia",p:[[17.196,43.126],[17.124,43.116],[16.681,43.123],[16.551,43.144],[16.5,43.163],[16.5,43.226],[16.656,43.213],[16.699,43.175],[17.062,43.144]]},{c:"ctx",n:"Croatia",p:[[16.785,43.271],[16.627,43.269],[16.5,43.285],[16.5,43.385],[16.602,43.382],[16.836,43.35],[16.89,43.314]]},{c:"ctx",n:"Croatia",p:[[17.61,42.769],[17.743,42.701],[17.343,42.79],[17.39,42.798],[17.433,42.8]]},{c:"ctx",n:"Croatia",p:[[18.438,42.56],[18.438,42.522],[18.477,42.481],[18.517,42.434],[18.333,42.528],[18.16,42.633],[17.826,42.797],[17.584,42.837],[17.257,42.968],[17.044,43.015],[17.127,43.026],[17.221,43.026],[17.725,42.85],[17.667,42.897],[17.739,42.915],[17.8,42.902],[17.84,42.845],[17.919,42.807],[18.045,42.741],[18.124,42.691],[18.304,42.599],[18.348,42.587]]},{c:"BG",n:"Bulgaria",p:[[28.014,41.969],[27.88,41.986],[27.834,41.981],[27.801,41.956],[27.74,41.962],[27.661,41.962],[27.582,41.932],[27.535,41.922],[27.474,41.948],[27.362,42.026],[27.294,42.08],[27.243,42.094],[27.193,42.078],[27.013,42.059],[26.97,42.028],[26.883,41.991],[26.8,41.975],[26.678,41.963],[26.617,41.965],[26.581,41.948],[26.548,41.897],[26.53,41.847],[26.512,41.826],[26.361,41.802],[26.329,41.772],[26.318,41.745],[26.322,41.717],[26.199,41.745],[26.106,41.725],[26.084,41.705],[26.066,41.673],[26.077,41.64],[26.113,41.607],[26.145,41.522],[26.156,41.436],[26.134,41.385],[26.066,41.35],[25.922,41.312],[25.785,41.33],[25.724,41.316],[25.623,41.311],[25.526,41.3],[25.382,41.264],[25.252,41.243],[25.134,41.316],[24.993,41.364],[24.846,41.394],[24.795,41.373],[24.774,41.356],[24.651,41.42],[24.597,41.443],[24.568,41.467],[24.518,41.552],[24.489,41.555],[24.388,41.524],[24.291,41.526],[24.23,41.531],[24.057,41.528],[24.032,41.469],[23.974,41.453],[23.881,41.456],[23.762,41.413],[23.636,41.387],[23.535,41.385],[23.434,41.399],[23.373,41.39],[23.24,41.385],[23.157,41.323],[23.024,41.326],[22.916,41.337],[22.952,41.606],[23.006,41.717],[22.992,41.757],[22.945,41.776],[22.909,41.835],[22.837,41.993],[22.797,42.026],[22.682,42.059],[22.581,42.106],[22.498,42.165],[22.344,42.314],[22.423,42.33],[22.444,42.359],[22.524,42.441],[22.531,42.481],[22.473,42.543],[22.437,42.63],[22.462,42.71],[22.466,42.751],[22.441,42.791],[22.466,42.842],[22.524,42.869],[22.56,42.878],[22.707,42.883],[22.801,42.986],[22.858,43.019],[22.916,43.076],[22.941,43.097],[22.966,43.142],[22.977,43.187],[22.858,43.253],[22.819,43.3],[22.768,43.354],[22.696,43.39],[22.556,43.455],[22.498,43.519],[22.473,43.602],[22.437,43.666],[22.394,43.706],[22.387,43.741],[22.369,43.781],[22.365,43.862],[22.398,43.97],[22.419,44.007],[22.47,44.019],[22.599,44.076],[22.603,44.149],[22.628,44.194],[22.668,44.22],[22.704,44.237],[22.776,44.196],[22.945,44.128],[23.028,44.078],[23.024,44.047],[22.984,44.017],[22.912,43.987],[22.869,43.948],[22.855,43.899],[22.869,43.864],[22.92,43.835],[23.226,43.875],[23.535,43.854],[23.949,43.786],[24.226,43.764],[24.432,43.795],[24.81,43.739],[25.159,43.687],[25.497,43.672],[25.684,43.711],[25.818,43.767],[25.933,43.871],[26.217,44.007],[26.491,44.085],[26.847,44.145],[27.088,44.168],[27.121,44.145],[27.427,44.02],[27.56,44.02],[27.672,43.998],[27.711,43.965],[27.74,43.956],[27.884,43.987],[27.949,43.918],[28.05,43.823],[28.222,43.772],[28.374,43.744],[28.424,43.741],[28.586,43.743],[28.561,43.501],[28.464,43.389],[28.32,43.427],[28.132,43.396],[28.035,43.269],[27.978,43.231],[27.927,43.185],[27.895,43.021],[27.888,42.75],[27.819,42.717],[27.754,42.706],[27.484,42.468],[27.639,42.401],[27.708,42.35],[27.823,42.208],[27.981,42.047]]},{c:"ctx",n:"Bosnia and Herz.",p:[[19.194,43.533],[19.165,43.536],[19.114,43.527],[19.078,43.517],[19.028,43.533],[18.974,43.543],[18.952,43.527],[18.942,43.496],[18.974,43.442],[19.035,43.357],[19.028,43.293],[18.978,43.286],[18.934,43.34],[18.895,43.349],[18.852,43.347],[18.751,43.284],[18.675,43.231],[18.657,43.194],[18.628,43.154],[18.621,43.125],[18.625,43.027],[18.488,43.012],[18.459,42.998],[18.445,42.968],[18.456,42.843],[18.466,42.777],[18.542,42.673],[18.546,42.642],[18.535,42.62],[18.481,42.58],[18.456,42.564],[18.348,42.587],[18.304,42.599],[18.124,42.691],[18.045,42.741],[17.919,42.807],[17.84,42.845],[17.8,42.902],[17.739,42.915],[17.667,42.897],[17.584,42.939],[17.642,42.96],[17.656,42.981],[17.649,43.007],[17.624,43.043],[17.401,43.199],[17.293,43.305],[17.275,43.343],[17.275,43.446],[17.25,43.47],[17.084,43.517],[16.9,43.649],[16.713,43.779],[16.688,43.816],[16.591,43.913],[16.5,43.982],[16.5,45.196],[16.53,45.217],[16.792,45.197],[16.918,45.277],[17.127,45.171],[17.21,45.156],[17.26,45.17],[17.325,45.164],[17.469,45.133],[17.502,45.121],[17.545,45.123],[17.653,45.163],[17.689,45.158],[17.811,45.078],[17.876,45.078],[17.948,45.112],[17.995,45.142],[18.139,45.119],[18.218,45.133],[18.286,45.135],[18.358,45.121],[18.423,45.102],[18.488,45.086],[18.664,45.078],[18.747,45.027],[18.78,44.977],[18.78,44.947],[18.787,44.915],[18.837,44.883],[18.942,44.866],[19.006,44.869],[19.042,44.871],[19.132,44.899],[19.237,44.915],[19.312,44.897],[19.348,44.882],[19.334,44.781],[19.291,44.698],[19.222,44.609],[19.15,44.527],[19.132,44.484],[19.129,44.415],[19.118,44.361],[19.129,44.329],[19.15,44.302],[19.233,44.281],[19.338,44.225],[19.431,44.154],[19.546,44.074],[19.582,44.043],[19.582,44.012],[19.55,43.987],[19.449,43.979],[19.345,43.986],[19.305,43.993],[19.269,43.984],[19.244,43.965],[19.258,43.944],[19.363,43.845],[19.489,43.703],[19.496,43.642],[19.482,43.595],[19.453,43.562],[19.399,43.567],[19.359,43.593],[19.302,43.592],[19.255,43.585]]},{c:"ctx",n:"Albania",p:[[19.341,41.87],[19.345,41.918],[19.363,41.998],[19.352,42.024],[19.363,42.069],[19.33,42.13],[19.28,42.173],[19.33,42.25],[19.399,42.342],[19.464,42.415],[19.543,42.493],[19.597,42.566],[19.654,42.628],[19.705,42.647],[19.741,42.607],[19.737,42.526],[19.755,42.496],[19.788,42.475],[19.86,42.486],[19.939,42.507],[20.047,42.55],[20.104,42.524],[20.187,42.425],[20.241,42.338],[20.349,42.309],[20.407,42.276],[20.486,42.224],[20.522,42.172],[20.576,42.014],[20.583,41.918],[20.565,41.873],[20.504,41.706],[20.515,41.627],[20.515,41.574],[20.475,41.554],[20.45,41.521],[20.493,41.392],[20.486,41.337],[20.49,41.272],[20.569,41.128],[20.616,41.083],[20.655,41.062],[20.709,40.929],[20.742,40.906],[20.871,40.918],[20.932,40.903],[20.958,40.871],[20.954,40.776],[20.986,40.719],[21.03,40.658],[21.03,40.623],[21.001,40.564],[20.95,40.495],[20.882,40.469],[20.806,40.446],[20.77,40.392],[20.752,40.335],[20.716,40.293],[20.698,40.246],[20.666,40.151],[20.659,40.118],[20.605,40.083],[20.526,40.069],[20.457,40.066],[20.407,40.05],[20.385,40.017],[20.338,39.991],[20.31,39.979],[20.31,39.951],[20.346,39.891],[20.382,39.842],[20.382,39.802],[20.306,39.797],[20.288,39.738],[20.274,39.701],[20.248,39.679],[20.205,39.653],[20.13,39.661],[20.061,39.7],[20.022,39.71],[19.996,39.8],[19.964,39.871],[19.852,40.043],[19.485,40.21],[19.399,40.285],[19.359,40.347],[19.323,40.408],[19.359,40.41],[19.395,40.394],[19.442,40.375],[19.46,40.406],[19.438,40.47],[19.345,40.621],[19.338,40.663],[19.384,40.792],[19.46,40.934],[19.456,41.106],[19.482,41.236],[19.453,41.321],[19.442,41.425],[19.496,41.562],[19.546,41.597],[19.575,41.64],[19.579,41.788],[19.467,41.856]]}];var hu=Math.PI,On=(n,e)=>({el:n,en:e}),Zf=.95,Q_=Math.cos(39.5*hu/180),$f=(n,e)=>[(e-25.6)*Q_*Zf,(n-39.4)*Zf],Ic=(n,e)=>{let[t,i]=$f(n,e);return[t,0,-i]},Jf=[{n:On("SIDENOR \u0398\u03B5\u03C3\u03C3\u03B1\u03BB\u03BF\u03BD\u03AF\u03BA\u03B7 \xB7 800.000 t","SIDENOR Thessaloniki \xB7 800,000 t"),lat:40.64,lon:22.94,k:"steel",h:1.9,lz:.05},{n:On("SOVEL \u0391\u03BB\u03BC\u03C5\u03C1\u03CC\u03C2 \xB7 1.350.000 t","SOVEL Almyros \xB7 1,350,000 t"),lat:39.18,lon:22.76,k:"steel",h:1.3,lz:.15},{n:On("STOMANA \u03A0\u03AD\u03C1\u03BD\u03B9\u03BA \xB7 1.400.000 t","STOMANA Pernik \xB7 1,400,000 t"),lat:42.6,lon:23.03,k:"steel",h:1.5,lz:-.15},{n:On("DOJRAN STEEL \u039D\u03AF\u03BA\u03BF\u03BB\u03B9\u03C4\u03C2 \xB7 \u03AD\u03BB\u03B1\u03C3\u03B7","DOJRAN STEEL Nicolic \xB7 rolling"),lat:41.2,lon:22.72,k:"mill",h:1.15,lz:-.55,lx:-.1},{n:On("ERLIKON \u0398\u03B5\u03C3\u03C3\u03B1\u03BB\u03BF\u03BD\u03AF\u03BA\u03B7 \xB7 \u03C3\u03C5\u03B3\u03BA\u03BF\u03BB\u03BB\u03AE\u03C3\u03B5\u03B9\u03C2","ERLIKON Thessaloniki \xB7 welding"),lat:40.52,lon:23.25,k:"weld",h:.75,lz:.38,lx:.15}],ex={GR:On("\u0395\u039B\u039B\u0391\u0394\u0391","GREECE"),BG:On("\u0392\u039F\u03A5\u039B\u0393\u0391\u03A1\u0399\u0391","BULGARIA"),MK:On("\u0392. \u039C\u0391\u039A\u0395\u0394\u039F\u039D\u0399\u0391","N. MACEDONIA")},tx={GR:[37.7,21.6],BG:[42.55,26.6],MK:[41.75,21.2],CY:[35.25,33.6]},Kf={GR:1,BG:1,MK:1};function nx(n){let t=[],i={GR:[],BG:[],MK:[]};for(let s of Yf){let r=s.p.map(([l,c])=>$f(c,l));if(r.length<3)continue;let a=Et(r),o=new Ds(a,{depth:Kf[s.c]?.45:.1,bevelEnabled:!!Kf[s.c],bevelThickness:.02,bevelSize:.015,bevelSegments:1,curveSegments:1});o.rotateX(-hu/2),(i[s.c]?i[s.c]:t).push(o)}n.part("Sea",O([-.4,-.1,-.8],[-.4,-.02,-.8],5.6,96),"mapSea"),n.part("Neighbouring countries",t,"mapLand");for(let s of Object.keys(i))if(i[s].length){if(n.part("Country - "+s,i[s],"mapMain",{focus:!1}),s==="MK")continue;let[r,a]=tx[s],[o,,l]=Ic(r,a);n.label([o,.45+.25,l],ex[s])}return .45}var jf={MAP:[n=>{n.setView(.08,.9,.55);let e=nx(n),t=(u,d,f)=>{let p=f?1:.75,_=[he([u,e+.12*p,d],[.34*p,.2*p,.26*p],.02)];for(let m=0;m<3;m++)_.push(vi([u-.11*p+m*.11*p,e+.22*p,d],.1*p,.26*p,.02*p,.26*p,.08*p,.03*p,0));return f&&_.push(O([u+.12,e+.2,d-.07],[u+.12,e+.48,d-.07],.028,10)),_},i=Ic(38.05,23.8);n.part("Head office - Marousi",[O([i[0],e,i[2]],[i[0],e+.06,i[2]],.16,32),Gt([i[0],e+.2,i[2]],.1,20,14)],"yellow",{focus:!0});let s=[],r=[],a=[];Jf.forEach(u=>{let[d,,f]=Ic(u.lat,u.lon),p=u.k==="steel";s.push(O([d,e,f],[d,e+.04,f],.26,40)),r.push(...t(d,f,p));let _=new tn({color:15400765,transparent:!0,opacity:.6,depthWrite:!1});n.owned.push(_);let m=new yt(new Wi(.27,.31,48).rotateX(-hu/2),_);m.position.set(d,e+.045,f),m.name="fx",n.g.add(m),a.push(m),n.label([d+(u.lx||0),e+.3,f+(u.lz||0)],u.n,{focus:p})}),n.part("Plant sites",s,"yellow"),n.part("Plants",r,"white",{focus:!0});let o=Jf.map(u=>{let[d,,f]=Ic(u.lat,u.lon),p=new C((d+i[0])/2,e+.25+Math.hypot(d-i[0],f-i[2])*.07,(f+i[2])/2);return new Cs(new C(i[0],e+.2,i[2]),p,new C(d,e+.2,f))});n.part("Network",o.map(u=>new Ls(u,40,.01,5)),"hotSoft");let l=new tn({color:16771488});n.owned.push(l);let c=new ii(new gn(.035,10,8),l,o.length*3);c.name="fx",n.g.add(c);let h=new zt;n.label([i[0],e+.42,i[2]],On("\u0388\u03B4\u03C1\u03B1 - \u039C\u03B1\u03C1\u03BF\u03CD\u03C3\u03B9","Head office - Marousi")),n.tick(u=>{a.forEach((d,f)=>{let p=(u*.6+f*.17)%1;d.scale.setScalar(1+p*1.6),d.material.opacity=.65*(1-p)}),o.forEach((d,f)=>{for(let p=0;p<3;p++){let _=(u*.25+p/3+f*.07)%1;h.position.copy(d.getPoint(_)),h.updateMatrix(),c.setMatrixAt(f*3+p,h.matrix)}}),c.instanceMatrix.needsUpdate=!0})}],DEF_SHELL:[n=>{zr(n,19,.15,5.2,"scale",.7,0,"yellow"),n.part("Bundle straps",[-1.8,0,1.8].map(e=>ht([e,.7,0],.78,.03,"x",6,40)),"dark"),n.label([2.6,.7,0],On("\u03A1\u03AC\u03B2\u03B4\u03BF\u03B9 SBQ \u03B8\u03B5\u03C1\u03BC\u03AE\u03C2 \u03AD\u03BB\u03B1\u03C3\u03B7\u03C2 & peeled","Hot rolled & peeled SBQ bars"),{focus:!0})},n=>{let e=Yn(3),t=[];for(let i=0;i<18;i++){let s=-2+i%6*.8,r=-.6+Math.floor(i/6)*.6;t.push(O([s,.05,r],[s,.65,r],.2,32))}n.part("Cut billets",t,"scale",{focus:!0}),n.part("Saw table",he([0,.02,0],[5.4,.04,2.2],.02),"dark"),n.label([0,.9,0],On("\u039A\u03BF\u03BC\u03BC\u03AD\u03BD\u03B1 \u03C4\u03B5\u03BC\u03AC\u03C7\u03B9\u03B1 \u03B3\u03B9\u03B1 \u03C3\u03C6\u03C5\u03C1\u03B7\u03BB\u03B1\u03C3\u03AF\u03B1","Cut billets for forging"),{focus:!0})},n=>{let e=(t,i,s,r)=>n.part(r,[ln([[0,-.75],[.22,-.75],[.23,-.68],[.23,.15],[.2,.45],[.12,.7],[.05,.8],[0,.8]],[t,0,i],[t,1.55,i],40)],s,{focus:r.includes("machined")});for(let t=0;t<5;t++)e(-2+t*1,0,t<2?"scale":"steel",t<2?"Forged shell body":"Shell body - machined steel");n.part("Driving band (copper)",[2,3,4].map(t=>ht([-2+t,.35,0],.232,.025,"y",8,40)),"copper"),n.part("Inspection table",he([0,-.06,0],[5.6,.12,1.4],.03),"dark"),n.label([-1.5,1.7,0],On("\u03A3\u03C6\u03C5\u03C1\u03AE\u03BB\u03B1\u03C4\u03BF \u03C3\u03CE\u03BC\u03B1","Forged body"),{}),n.label([1,1.7,0],On("\u039A\u03B1\u03C4\u03B5\u03C1\u03B3\u03B1\u03C3\u03BC\u03AD\u03BD\u03BF \u03C3\u03CE\u03BC\u03B1 (\u03BA\u03B5\u03BD\u03CC)","Machined body (empty)"),{focus:!0})},n=>{let e=[],t=new Lt;for(let s=0;s<3;s++)for(let r=0;r<12;r++)e.push([-2.6+r*.47,1*s+.2,0,1]);let i=new cs([[0,0],[.2,0],[.21,.07],[.21,.85],[.18,1.1],[.1,1.32],[.03,1.42],[0,1.42]].map(s=>new ne(s[0],s[1]*.62)),32);n.inst("Shell bodies (empty, palletised)",i,"steel",e,{focus:!0}),n.part("Storage rack",[...[0,1,2].map(s=>J([0,s+.17,0],[6,.06,.7])),...[-3,3].flatMap(s=>[-.32,.32].map(r=>J([s,1.5,r],[.08,3,.08])))],"yellow"),n.part("Warehouse floor",J([0,-.02,0],[6.8,.04,2]),"concrete"),n.label([0,3.2,0],On("\u03A3\u03CE\u03BC\u03B1\u03C4\u03B1 \u03B2\u03BB\u03B7\u03BC\u03AC\u03C4\u03C9\u03BD \u03C3\u03B5 \u03C6\u03CD\u03BB\u03B1\u03BE\u03B7 (\u03C7\u03C9\u03C1\u03AF\u03C2 \u03B3\u03CC\u03BC\u03C9\u03C3\u03B7)","Shell bodies in storage (inert)"),{focus:!0})}]};var Ii=Math.PI,Bn=(n,e)=>({el:n,en:e});function ix(n){let e=Yn(31),t=[];for(let w=0;w<140;w++){let D=e()*Ii*2,U=Math.sqrt(e())*1.4;t.push([-5.2+Math.cos(D)*U,.05+Math.max(0,1.1-U*.8)*e(),Math.sin(D)*U*.8,.14+e()*.16,e()*3,e()*3,e()*3])}n.inst("Scrap yard",new Dt(1.6,.3,.7),"rust",t),n.part("Crane runway",[J([-4.2,3.6,-1.6],[4.4,.16,.16]),J([-4.2,3.6,1.6],[4.4,.16,.16]),...[-6.3,-2.1].flatMap(w=>[-1.6,1.6].map(D=>J([w,1.8,D],[.16,3.6,.16])))],"yellow");let i=n.part("Crane bridge",[J([0,0,0],[.25,.22,3.4])],"yellow",{pos:[-3,3.75,0]}),s=n.part("Hoist cable",[O([0,0,0],[0,-1,0],.012,6)],"dark",{pos:[-3,3.7,0]}),r=n.part("Lifting magnet",[O([0,-.12,0],[0,.12,0],.5,32),ht([0,.14,0],.4,.04,"y",6,32)],"dark",{pos:[-3,2.6,0]}),a=[-3.2,.75],o=[-.95,1.6];n.part("Charging conveyor",[Ht([a[0],a[1]-.1,0],[o[0],o[1]-.1,0],1,.12)],"dark"),n.part("Conveyor side walls",[Ht([a[0],a[1]+.12,.52],[o[0],o[1]+.12,.52],.05,.35),Ht([a[0],a[1]+.12,-.52],[o[0],o[1]+.12,-.52],.05,.35)],"steel"),n.part("Preheating tunnel",[Ht([-2.1,1.35,0],[o[0]+.05,o[1]+.35,0],1.12,.1)].map(w=>w.translate(0,.2,0)),"refractory",{xray:!0,ghost:.55}),n.part("Conveyor supports",[-2.9,-2.2,-1.5].map(w=>J([w,(a[1]+(w-a[0])/(o[0]-a[0])*(o[1]-a[1]))/2-.1,0],[.12,a[1]+(w-a[0])/(o[0]-a[0])*(o[1]-a[1])-.2,.9])),"dark");let l=.4,c=1;n.part("Furnace platform",[J([l,c/2,0],[3.2,c,2.8])],"concrete"),n.part("EAF shell",ln([[1.08,-.55],[1.2,-.55],[1.25,.55],[1.13,.55],[1.03,-.45]],[l,c,0],[l,c+1.1,0],48),"dark",{xray:!0,double:!0}),n.part("Water-cooled panels",[0,1,2,3,4].map(w=>ht([l,c+.2+w*.2,0],1.23,.025,"y",6,64)),"tealPaint"),n.part("Roof",ln([[1.26,0],[.95,.22],[.42,.32],[.42,.36],[1.3,.05]],[l,c+1.1,0],[l,c+1.46,0],48),"tealPaint",{xray:!0});let h=n.part("Graphite electrodes",[0,1,2].map(w=>{let D=w*Ii*2/3+.3;return O([l+Math.cos(D)*.3,c+.55,Math.sin(D)*.3],[l+Math.cos(D)*.3,c+2.9,Math.sin(D)*.3],.11,20)}),"graphite");n.part("Electrode arms",[0,1,2].map(w=>{let D=w*Ii*2/3+.3;return Ht([l+Math.cos(D)*.3,c+2.55-w*.14,Math.sin(D)*.3],[l+1.9,c+2.55-w*.14,Math.sin(D)*.3],.12,.12)}),"yellow");let u=n.part("Liquid steel",[O([l,c+.38,0],[l,c+.46,0],1.04,48)],"hot",{focus:!0}),d=n.light([l,c+.9,0],13625087,12,7);n.sparks([l,c+.5,0],{n:320,color:16757322,dir:[0,1,0],spread:2.2,speed:3.2,gravity:-5,life:1.1,size:.045,floor:1.2});let f=[l+1.15,c+.45,0],p=[l+1.75,c+.32,0];n.part("Tapping spout",[Ht(f,p,.28,.12)],"refractory");let _=l+2.25,m=.95;n.part("Ladle",ln([[.5,-.5],[.62,.5],[.7,.5],[.56,-.55],[0,-.55]],[_,0,0],[_,1,0],40),"tealPaint",{double:!0}),n.part("Ladle trunnions",[O([_,.78,-.78],[_,.78,.78],.06,12)],"dark");let g=n.part("Ladle steel",[O([0,0,0],[0,.04,0],.6,40)],"hot",{pos:[_,.55,0]}),v=new bn({color:5904898,emissive:16742938,emissiveIntensity:3.2,emissiveMap:n.M.hot.emissiveMap,roughness:.4});n.owned.push(v);let M=n.part("Tapping stream",[Kt([p,[p[0]+.3,p[1]-.05,0],[_-.05,.85,0],[_,.6,0]],.07,30,10)],v);n.sparks([_,.7,0],{n:220,color:16752704,dir:[0,1,0],spread:2.4,speed:2.4,gravity:-6,life:.8,size:.04,floor:.7}),n.light([_,1.3,.5],16742954,6,5);let y=84,A=new ii(new Dt(.32,.07,.16),n.mat("scale",{}),y);A.name="Scrap charge",A.castShadow=!0,n.g.add(A);let b=new zt,x=[],S=[];for(let w=0;w<y;w++)x.push(Math.floor(w/7)/(y/7)+w%7*.006),S.push([e()*6,e()*6,e()*6,(e()-.5)*.7]);let P=9;n.tick((w,D)=>{let U=.75+.25*Math.sin(w*37)*Math.sin(w*13.3);d.intensity=9+10*U,n.hot(2.2+.9*U),h.position.y=Math.sin(w*.7)*.05,n.M.hot.emissiveMap.offset.set(0,-w*.6),r.position.y=2.6+Math.sin(w*2)*.06,r.rotation.z=Math.sin(w*1.3)*.05,s.scale.y=1.1-Math.sin(w*2)*.06,g.position.y=.5+.3*(w%30/30),u.scale.y=1+.3*Math.sin(w*3);for(let k=0;k<y;k++){let I=(w/P+x[k])%1,B,X,G=S[k][3],re=1;if(I<.12){let Y=I/.12;B=-3+S[k][3]*.3,X=2.45-Y*Y*(2.45-a[1]-.1)}else if(I<.78){let Y=(I-.12)/.66;B=a[0]+.25+Y*(o[0]-a[0]-.25),X=a[1]+.08+Y*(o[1]-a[1])}else if(I<.88){let Y=(I-.78)/.1;B=o[0]+Y*.9,X=o[1]+.1-Y*Y*.9,re=1-Y*.5}else B=0,X=-5,re=.001;let H=I<.12||I>=.78?w*3:0;b.position.set(B,X,G*(I<.12?1.2:1)),b.rotation.set(S[k][0]+H,S[k][1],I<.12||I>=.78?S[k][2]+H:Math.atan2(o[1]-a[1],o[0]-a[0])),b.scale.setScalar(re),b.updateMatrix(),A.setMatrixAt(k,b.matrix)}A.instanceMatrix.needsUpdate=!0}),n.label([-3,2.25,.6],Bn("\u03A6\u03CC\u03C1\u03C4\u03C9\u03C3\u03B7 scrap","Scrap charging"),{focus:!0}),n.label([-1.9,1.65,.7],Bn("\u03A3\u03C5\u03BD\u03B5\u03C7\u03AE\u03C2 \u03C4\u03C1\u03BF\u03C6\u03BF\u03B4\u03BF\u03C3\u03AF\u03B1 Consteel (\u221215% \u03B5\u03BD\u03AD\u03C1\u03B3\u03B5\u03B9\u03B1)","Consteel continuous charging (\u221215% energy)")),n.label([l,c+1.75,.9],Bn("\u0397\u03BB\u03B5\u03BA\u03C4\u03C1\u03B9\u03BA\u03CC \u03C4\u03CC\u03BE\u03BF","Electric arc"),{focus:!0}),n.label([_,1.25,.7],Bn("\u03A5\u03B3\u03C1\u03CC\u03C2 \u03C7\u03AC\u03BB\u03C5\u03B2\u03B1\u03C2 \u03C3\u03C4\u03BF\u03BD \u03BA\u03AC\u03B4\u03BF","Liquid steel into the ladle"),{focus:!0})}function sx(n){n.setView(.2,.62,.8);let e=3.2;n.part("Loop track",[ht([0,.12,0],e,.07,"y",10,160)],"steel"),n.part("Loop glow",[ht([0,.02,0],e,.2,"y",6,160)].map(l=>l.scale(1,.08,1)),"hotSoft");let t=l=>{let c=l/6*Ii*2-Ii/2;return[Math.cos(c)*e,Math.sin(c)*e]},i=Yn(8);{let[l,c]=t(0),h=[];for(let u=0;u<40;u++)h.push([l+(i()-.5)*1.1,.1+i()*.5,c+(i()-.5)*.9,.1+i()*.1,i()*3,i()*3,i()*3]);n.inst("Scrap",new Dt(1.4,.3,.6),"rust",h),n.label([l,1,c],Bn("Scrap","Scrap"))}{let[l,c]=t(1);n.part("Electric arc furnace",[ln([[.55,-.4],[.62,.4],[0,.4]].map(h=>h),[l,.1,c],[l,.9,c],32),...[0,1,2].map(h=>O([l+Math.cos(h*2.1)*.15,.8,c+Math.sin(h*2.1)*.15],[l+Math.cos(h*2.1)*.15,1.6,c+Math.sin(h*2.1)*.15],.05,10))],"dark"),n.part("Melt",O([l,.78,c],[l,.82,c],.5,32),"hot",{focus:!0}),n.label([l,1.8,c],Bn("\u03A4\u03AE\u03BE\u03B7 \u03C3\u03B5 \u03B7\u03BB\u03B5\u03BA\u03C4\u03C1\u03B9\u03BA\u03CC \u03C4\u03CC\u03BE\u03BF","Electric arc melting"))}{let[l,c]=t(2);n.part("Billets",[0,1,2].flatMap(h=>[0,1,2].map(u=>he([l+(u-1)*.32,.17+h*.3,c],[.28,.28,1.4],.03,[0,.5,0]))),"scale"),n.label([l,1.2,c],Bn("\u0397\u03BC\u03B9\u03AD\u03C4\u03BF\u03B9\u03BC\u03B1","Billets"))}{let[l,c]=t(3),h=[];for(let u=0;u<14;u++)h.push(O([l-.7,.12+u%4*.1,c-.25+Math.floor(u/4)*.12],[l+.7,.12+u%4*.1,c-.25+Math.floor(u/4)*.12],.045,10));n.part("SD rebar",h,"rebar",{focus:!0}),n.label([l,.9,c],Bn("\u03A7\u03AC\u03BB\u03C5\u03B2\u03B1\u03C2 \u03BF\u03C0\u03BB\u03B9\u03C3\u03BC\u03BF\u03CD","Rebar"))}{let[l,c]=t(4);n.part("Building",[J([l,.05,c],[1.3,.1,1.1]),...[0,1,2].map(h=>J([l,.55+h*.5,c],[1.2,.08,1])),...[-1,1].flatMap(h=>[-1,1].map(u=>J([l+h*.5,.85,c+u*.4],[.1,1.5,.1])))],"concrete"),n.label([l,2,c],Bn("\u039A\u03C4\u03AF\u03C1\u03B9\u03B1 & \u03AD\u03C1\u03B3\u03B1 (\u03B4\u03B5\u03BA\u03B1\u03B5\u03C4\u03AF\u03B5\u03C2 \u03B6\u03C9\u03AE\u03C2)","Buildings & works (decades of life)"))}{let[l,c]=t(5),h=[];for(let u=0;u<3;u++){let d=u*2.09,f=[];for(let _=0;_<=14;_++){let m=d+_/14*1.7;f.push([l+Math.cos(m)*.55,.9+Math.sin(m)*.55,c])}h.push(Kt(f,.07,24,8));let p=d+1.75;h.push(at(new ls(.15,.3,12),[l+Math.cos(p)*.55,.9+Math.sin(p)*.55,c],[0,0,p]))}n.part("Recycling (100% recyclable steel)",h,"greenPaint",{focus:!0}),n.label([l,1.65,c],Bn("\u0391\u03BD\u03B1\u03BA\u03CD\u03BA\u03BB\u03C9\u03C3\u03B7 - \u03BE\u03B1\u03BD\u03AC scrap","Recycling - back to scrap"))}let s=36,r=new ii(new gn(.11,16,12),n.mat("hotSoft",{}),s);r.name="Material flow",n.g.add(r);let a=new zt;n.part("Centre plinth",[O([0,0,0],[0,.35,0],1.2,48)],"dark"),n.part("Centre emblem",[ht([0,1.15,0],.65,.08,"z",12,64)],"greenPaint",{focus:!0,pos:[0,0,0]});let o=n.g.children[n.g.children.length-1];n.label([0,2.05,0],Bn("\u039A\u03C5\u03BA\u03BB\u03B9\u03BA\u03AE \u03BF\u03B9\u03BA\u03BF\u03BD\u03BF\u03BC\u03AF\u03B1: 98% \u03B1\u03BD\u03B1\u03BA\u03C5\u03BA\u03BB\u03C9\u03BC\u03AD\u03BD\u03BF \u03C0\u03B5\u03C1\u03B9\u03B5\u03C7\u03CC\u03BC\u03B5\u03BD\u03BF","Circular economy: 98% recycled content"),{focus:!0}),n.tick(l=>{for(let c=0;c<s;c++){let h=c/s*Ii*2+l*.35;a.position.set(Math.cos(h)*e,.28,Math.sin(h)*e),a.scale.setScalar(.8+.3*Math.sin(l*3+c)),a.updateMatrix(),r.setMatrixAt(c,a.matrix)}r.instanceMatrix.needsUpdate=!0,o.rotation.y=l*.6})}function rx(n){let e=new Lt;e.name="Inspection robot DANY",e.scale.setScalar(1.5),n.g.add(e);let t=(h,u)=>(h.removeFromParent(),u.add(h),h);t(n.part("Robot body",[he([0,0,0],[1.05,.28,.48],.08)],"redPaint"),e),t(n.part("Robot covers",[he([0,.17,0],[.8,.06,.38],.03),he([.56,.02,0],[.1,.2,.4],.04),he([-.56,.02,0],[.1,.2,.4],.04)],"black"),e);let i=t(n.part("Inspection payload",[he([.3,.3,0],[.22,.2,.26],.05),O([.42,.32,-.07],[.46,.32,-.07],.05,16),O([.42,.32,.07],[.46,.32,.07],.05,16)],"black"),e);t(n.part("Sensor lenses",[Gt([.465,.32,-.07],.035,12,8),Gt([.465,.32,.07],.035,12,8)],"glass"),e);let s=new tn({color:3725055,transparent:!0,opacity:.14,depthWrite:!1,side:_n});n.owned.push(s);let r=new yt(new ls(.55,1.6,32,1,!0).rotateZ(Ii/2).translate(1.27,.32,0),s);r.name="fx",e.add(r);let a=[];for(let[h,u]of[[.42,.3],[.42,-.3],[-.42,.3],[-.42,-.3]]){let d=new Lt;d.position.set(h,-.06,u),e.add(d),t(n.part("Hip actuator",[O([0,0,-.07],[0,0,.07],.08,16)],"black"),d),t(n.part("Thigh",[Ht([0,0,0],[0,-.36,0],.09,.09)],"redPaint"),d);let f=new Lt;f.position.set(0,-.36,0),d.add(f),t(n.part("Knee",[Gt([0,0,0],.055,12,8)],"black"),f),t(n.part("Shin",[Ht([0,0,0],[0,-.36,0],.055,.055)],"black"),f),t(n.part("Foot",[Gt([0,-.37,0],.05,12,8)],"rubber"),f),a.push({hip:d,knee:f,front:h>0,ph:h>0==u>0?0:Ii})}n.part("Plant floor",J([0,-.03,0],[9,.06,6.5]),"concrete");let o=[];for(let h of[-1,1])o.push(J([0,.002,h*2.05],[7.2,.005,.08]),J([h*3.55,.002,0],[.08,.005,4.2]));n.part("Walkway markings",o,"yellow");let l=[[-2.4,-2.9,1.4],[0,-2.9,1],[2.4,-2.9,1.6],[-2.4,2.9,1.2],[2.2,2.9,1]];l.forEach(([h,u,d],f)=>{n.part("Equipment",[he([h,d/2,u],[1.6,d,1],.06)],f%2?"tealPaint":"steel"),n.part("Pipework",[O([h-.8,d*.7,u+(u>0?-.55:.55)],[h+.8,d*.7,u+(u>0?-.55:.55)],.07,12)],"yellow")});let c=l.map(([h,u,d])=>n.part("Inspection point",[O([0,0,0],[0,0,.04],.12,20)].map(f=>f.rotateX(u>0?0:Ii)),"greenLight",{double:!0,pos:[h,d*.55,u+(u>0?-.52:.52)]}));n.part("Safety barriers",[-3.6,3.6].flatMap(h=>[-1.2,0,1.2].map(u=>O([h,0,u],[h,.9,u],.04,10))),"yellow"),n.tick(h=>{let u=h*.32,d=2.9,f=1.45,p=Math.cos(u)*d,_=Math.sin(u)*f,m=-Math.sin(u)*d,g=Math.cos(u)*f;e.position.set(p,1.17+Math.abs(Math.sin(h*7))*.025,_),e.rotation.y=-Math.atan2(g,m);for(let v of a){let M=h*7+v.ph;v.hip.rotation.z=(v.front?.35:-.35)+.42*Math.sin(M),v.knee.rotation.z=(v.front?-.75:.75)+.3*Math.max(0,Math.sin(M+Ii/2))*(v.front?-1:1)}i.rotation.y=Math.sin(h*.9)*.25,r.rotation.y=i.rotation.y,s.opacity=.1+.06*Math.sin(h*6),c.forEach((v,M)=>{let[y,A]=[l[M][0],l[M][1]],b=Math.hypot(y-p,A-_);v.material.emissiveIntensity=b<2.2?3:.4})}),n.label([0,1.4,-1.6],Bn("DANY: 10.000 \u03B5\u03C0\u03B9\u03B8\u03B5\u03C9\u03C1\u03AE\u03C3\u03B5\u03B9\u03C2 / \u03BC\u03AE\u03BD\u03B1","DANY: 10,000 inspections / month"),{focus:!0}),n.label([2.6,1.2,1.6],Bn("\u22121.400 \u03CE\u03C1\u03B5\u03C2 \u03B5\u03C0\u03B9\u03BA\u03AF\u03BD\u03B4\u03C5\u03BD\u03B7\u03C2 \u03B5\u03C1\u03B3\u03B1\u03C3\u03AF\u03B1\u03C2 / \u03AD\u03C4\u03BF\u03C2","\u22121,400 hours of hazardous work / year")),n.label([-3.6,1.1,0],Bn("\u0394\u03B9\u03AC\u03B4\u03C1\u03BF\u03BC\u03BF\u03B9 & \u03C6\u03C1\u03AC\u03B3\u03BC\u03B1\u03C4\u03B1 \u03B1\u03C3\u03C6\u03B1\u03BB\u03B5\u03AF\u03B1\u03C2","Walkways & safety barriers"))}var uu={MELT:[n=>{n.setView(.55,.32,.72),ix(n)}],CIRCULAR:[n=>sx(n)],SAFETY:[n=>{n.setView(.6,.45,.85),rx(n)}]};var Dc=Math.PI,zn=(n,e)=>({el:n,en:e}),Lc=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)),Di=(n,e,t,i)=>Lc((n%e-t)/(i-t)),Gr=(n,e=40)=>new nn(n,n,1,e).rotateZ(-Dc/2).translate(.5,0,0);function ax(n,e,t){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=e[s*3],a=e[s*3+1],o=e[s*3+2];if(t>900){i.setXYZ(s,r,a,o);continue}let l=r/t;i.setXYZ(s,(t-a)*Math.sin(l),t-(t-a)*Math.cos(l),o)}i.needsUpdate=!0,n.computeVertexNormals()}function Qf(n,e,t,i,s,r,a,o={}){let l=new Dt(t,i,s,r,1,1),c=n.part(e,l,a,o);c.frustumCulled=!1;let h=Float32Array.from(c.geometry.attributes.position.array);return{m:c,set:u=>ax(c.geometry,h,u)}}function ep(n,e,t,i){n.part("Cylinder barrel",[O([-2.2,e,0],[.8,e,0],.5,48,{open:!0}),O([-2.2,e,0],[.8,e,0],.42,48,{open:!0})],t,{xray:!0,double:!0,ghost:.32}),n.part("End caps",[O([-2.38,e,0],[-2.15,e,0],.56,40),O([.75,e,0],[1.02,e,0],.56,40)],"steel"),n.part("Rear clevis",ht([-2.65,e,0],.18,.08,"z",10,32),"steel");let s=new bn({color:14260766,transparent:!0,opacity:.55,roughness:.2,emissive:6961664,emissiveIntensity:.4});n.owned.push(s);let r=n.part("Hydraulic oil (pressure side)",Gr(.4),s,{pos:[-2.15,e,0]}),a=n.part("Piston",[O([-.18,0,0],[.18,0,0],.41,40),ht([-.1,0,0],.41,.025,"x"),ht([.1,0,0],.41,.025,"x")],"dark",{pos:[-1.2,e,0]}),o=n.part("Piston rod - chromed SBQ",Gr(.21),"chrome",{focus:!0,pos:[-1.2,e,0]});o.scale.x=2.9;let l=n.part("Rod eye",ht([0,0,0],.16,.07,"z",10,32),"steel",{pos:[1.85,e,0]});n.part("Hydraulic ports & hoses",[O([-1.9,e+.48,0],[-1.9,e+.8,0],.07),O([.5,e+.48,0],[.5,e+.8,0],.07),Kt([[-1.9,e+.8,0],[-1.2,e+1.25,0],[-.2,e+1.25,0],[.5,e+.8,0]],.04,30,8)],"yellow"),n.tick(c=>{let h=.5-.5*Math.cos(c*1.1),u=-1.75+1.9*h;a.position.x=u,o.position.x=u,l.position.x=u+2.9+.15,r.scale.x=Math.max(.01,u-.18+2.15)}),n.label([.2,e+.3,0],i,{focus:!0}),n.label([-1.2,e+1.35,0],zn("\u03A0\u03AF\u03B5\u03C3\u03B7 \u03BB\u03B1\u03B4\u03B9\u03BF\u03CD \u03BA\u03B9\u03BD\u03B5\u03AF \u03C4\u03BF \u03AD\u03BC\u03B2\u03BF\u03BB\u03BF","Oil pressure drives the piston"))}var Ln={ROUND_BARS1:n=>{n.part("Lathe bed",he([0,.2,0],[6.6,.4,1.3],.04),"dark"),n.part("Headstock",he([-3,.8,0],[.8,1.2,1.1],.06),"tealPaint"),n.part("Tailstock",he([3,.7,0],[.6,1,.9],.06),"tealPaint");let s=n.part("Chuck",[O([-.2,0,0],[.2,0,0],.45,32),...[0,1,2].map(c=>J([0,Math.cos(c*2.09)*.38,Math.sin(c*2.09)*.38],[.3,.12,.12],[c*2.09,0,0]))],"steel",{pos:[-2.5,1,0]}),r=n.part("Machined & chromed rod",Gr(.2),"chrome",{focus:!0,pos:[-2.3,1,0]}),a=n.part("Rough SBQ bar",Gr(.25),"scale",{pos:[-2.3,1,0]}),o=n.part("Tool carriage",[he([0,.62,.55],[.5,.25,.7],.04),J([0,.85,.32],[.12,.1,.3])],"yellow",{pos:[0,0,0]}),l=n.sparks([0,1,.22],{n:160,color:13620954,dir:[0,.6,1],spread:1.6,speed:1.4,gravity:-5,life:.5,size:.025,floor:1});n.tick(c=>{let h=Di(c,9,.3,7.5),u=-2.3+(2.3- -2.3)*h;r.scale.x=Math.max(.01,u- -2.3),a.position.x=u,a.scale.x=Math.max(.01,2.3-u),r.rotation.x=a.rotation.x=s.rotation.x=c*9,o.position.x=u,l.P.set(u,1,.22)}),n.label([1.6,1+.35,0],zn("\u0391\u03BA\u03B1\u03C4\u03AD\u03C1\u03B3\u03B1\u03C3\u03C4\u03B7 \u03C1\u03AC\u03B2\u03B4\u03BF\u03C2 SBQ","Rough SBQ bar")),n.label([-1.6,1+.35,0],zn("\u03A4\u03BF\u03C1\u03BD\u03B5\u03C5\u03BC\u03AD\u03BD\u03BF & \u03B5\u03C0\u03B9\u03C7\u03C1\u03C9\u03BC\u03B9\u03C9\u03BC\u03AD\u03BD\u03BF \u03C3\u03C4\u03AD\u03BB\u03B5\u03C7\u03BF\u03C2","Turned & chromed rod"),{focus:!0})},ROUND_BARS2:n=>ep(n,.6,"tealPaint",zn("\u03A3\u03C4\u03AD\u03BB\u03B5\u03C7\u03BF\u03C2 \u03B5\u03BC\u03B2\u03CC\u03BB\u03BF\u03C5 \u03B1\u03C0\u03CC SBQ - \u03C3\u03B5 \u03BB\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1","SBQ piston rod - in action")),DEF_MOBILE1:n=>ep(n,.6,"olive",zn("\u03A3\u03C4\u03AD\u03BB\u03B5\u03C7\u03BF\u03C2 \u03B5\u03BC\u03B2\u03CC\u03BB\u03BF\u03C5 Q&T SBQ","Q&T SBQ piston rod")),PLATES1:n=>{let e=Qf(n,"Plate being formed",5.2,.1,2.6,70,"plate",{focus:!0}),t=[n.part("Top roll",O([0,0,-1.6],[0,0,1.6],.32,40),"chrome",{pos:[0,.38,0]}),n.part("Lower roll",O([0,0,-1.6],[0,0,1.6],.3,40),"chrome",{pos:[-.78,-.26,0]}),n.part("Lower roll",O([0,0,-1.6],[0,0,1.6],.3,40),"chrome",{pos:[.78,-.26,0]})];n.part("Bending machine frame",[he([0,0,-1.75],[2.6,1.5,.25],.05),he([0,0,1.75],[2.6,1.5,.25],.05),J([0,-.7,0],[2.6,.2,3.7])],"tealPaint",{xray:!0}),e.set(3.2),n.tick(i=>{let s=Di(i,8,.5,6.5);e.set(s<.02?1e3:3.2/Math.max(.02,s)),t.forEach((r,a)=>r.rotation.z=(a?-1:1)*i*1.2)}),n.label([0,1,1.3],zn("\u0397 \u03BB\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B1 \u03C0\u03B1\u03AF\u03C1\u03BD\u03B5\u03B9 \u03C4\u03B7\u03BD \u03BA\u03B1\u03BC\u03C0\u03C5\u03BB\u03CC\u03C4\u03B7\u03C4\u03B1 \u03C4\u03B7\u03C2 \u03B3\u03AC\u03C3\u03C4\u03C1\u03B1\u03C2","The plate takes the hull curvature"),{focus:!0})},SP_WIND1:n=>{let e=Qf(n,"Plate rolled into a can",5.4,.1,2.4,110,"plate",{focus:!0}),t=[n.part("Top roll",O([0,0,-1.5],[0,0,1.5],.28,40),"chrome",{pos:[0,.34,0]}),n.part("Lower roll",O([0,0,-1.5],[0,0,1.5],.26,40),"chrome",{pos:[-.62,-.26,0]}),n.part("Lower roll",O([0,0,-1.5],[0,0,1.5],.26,40),"chrome",{pos:[.62,-.26,0]})];n.part("Roll bender frame",[he([0,0,-1.65],[2.2,1.6,.25],.05),he([0,0,1.65],[2.2,1.6,.25],.05),J([0,-.75,0],[2.4,.2,3.6])],"tealPaint",{xray:!0}),e.set(.86),n.tick(i=>{let s=Di(i,9,.5,7);e.set(s<.02?1e3:.86/Math.max(.02,s)),t.forEach((r,a)=>r.rotation.z=(a?-1:1)*i*1.2)}),n.label([0,1.9,0],zn("\u039B\u03B1\u03BC\u03B1\u03C1\u03AF\u03BD\u03B1 \u2192 \u03B4\u03B1\u03BA\u03C4\u03CD\u03BB\u03B9\u03BF\u03C2 \u03C0\u03CD\u03C1\u03B3\u03BF\u03C5","Plate \u2192 tower can"),{focus:!0})},PLATES3:n=>e=>{n(e),e.tick(t=>{e.g.rotation.z=Math.sin(t*.7)*.012,e.g.rotation.x=Math.sin(t*.5)*.01})},REBAR1:n=>{let s=[];for(let[o,l]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(...Ji([-2.5,.6+o*.38,l*.38],[2.5,.6+o*.38,l*.38],.06,!0));n.part("Main bars (SD rebar)",s,"rebar",{focus:!0}),n.part("Supports",[J([-1.8,.1,0],[.25,.2,1.2]),J([1.8,.1,0],[.25,.2,1.2])],"wood");let r=17,a=[];for(let o=0;o<r;o++){let l=-2.4+o*.3;a.push(n.part("Stirrup",Or([0,.6,0],[0,1,0],[0,0,1],.38+.06*.9,.06*.5),"rebar",{pos:[l,0,0]})),a[o].userData.x=l}n.tick(o=>{let l=Di(o,10,.3,8);a.forEach((c,h)=>{let u=Math.max(0,Math.min(1,l*r-h));c.visible=u>0,c.position.x=3.4+(c.userData.x-3.4)*Lc(u),c.position.y=(1-Lc(u))*.5})}),n.label([0,.6+.7,0],zn("\u039F\u03B9 \u03C3\u03C5\u03BD\u03B4\u03B5\u03C4\u03AE\u03C1\u03B5\u03C2 \xAB\u03BA\u03BB\u03B5\u03AF\u03BD\u03BF\u03C5\u03BD\xBB \u03C4\u03BF\u03BD \u03BA\u03BB\u03C9\u03B2\u03CC","Stirrups close the cage"),{focus:!0})},REBAR3:n=>{let t=[-1.6,0,1.6],i=[-1,1],s=3,r=[];n.part("Foundation",J([0,-.08,0],[4.2,.16,3]),"concrete");for(let o=0;o<s;o++){let l=o*1.05,c=[],h=[];for(let _ of t)for(let m of i)c.push(...Ki(_,m,1.05+.2,.1,l,.02,.2)),h.push(J([_,l+1.05/2,m],[.28,1.05,.28]));let u=n.part("Column cages floor "+(o+1),c,"rebar",{focus:!0}),d=n.part("Concrete columns floor "+(o+1),h,"concrete",{xray:!0}),f=n.part("Slab mesh floor "+(o+1),xi(3.6,2.4,.3,.012,l+1.05-.1),"rebar"),p=n.part("Concrete slab floor "+(o+1),J([0,l+1.05-.06,0],[3.8,.12,2.6]),"concrete",{xray:!0});r.push(u,d,f,p)}n.part("Tower crane",[Ht([-2.6,0,-1.6],[-2.6,4.3,-1.6],.18,.18),Ht([-3.3,4.3,-1.6],[.9,4.3,-1.6],.14,.2)],"yellow");let a=n.part("Hoisted cage",[O([0,.9,0],[0,2.2,0],.008,4),...Ki(0,0,.9,.09,0,.02,.18)],"rebar",{pos:[.3,2,-1.6]});n.tick(o=>{let c=o%16/13;r.forEach((h,u)=>{let d=Math.max(0,Math.min(1,c*r.length-u));h.visible=d>0,h.position.y=(1-Lc(d))*.8}),a.position.y=2+Math.sin(o*.8)*.6,a.position.x=.3+Math.sin(o*.4)*.8}),n.label([1.6,2.6,1],zn("\u039F\u03C0\u03BB\u03B9\u03C3\u03BC\u03CC\u03C2 \u03C0\u03C1\u03CE\u03C4\u03B1 - \u03BC\u03B5\u03C4\u03AC \u03C3\u03BA\u03C5\u03C1\u03CC\u03B4\u03B5\u03BC\u03B1","Reinforcement first - then concrete"),{focus:!0})},SYSTEMS1:n=>{let e=()=>{let o=[];for(let l of[.04,.52])o.push(O([l,0,0],[l,3,0],.03,8));for(let l=.1;l<3;l+=.2)o.push(O([.02,l,0],[.54,l,0],.016,6));return o},t=new Lt;t.position.set(-.28,.05,-.28),n.g.add(t);let i=[t],s=o=>{let l=n.part("SIDEFIT panel",e(),"rebar",{focus:i.length===1});l.removeFromParent(),o.add(l)};s(t);let r=t;for(let o=0;o<3;o++){let l=new Lt;l.position.set(.56,0,0),r.add(l),s(l),i.push(l),r=l}n.part("Assembly jig",J([.6,.02,0],[3.2,.04,1.6]),"tealPaint");let a=o=>{for(let l=1;l<4;l++)i[l].rotation.y=-Dc/2*o};a(0),n.tick(o=>a(Di(o,9,1,4.5)*(1-Di(o,9,7,8.8)))),n.label([.8,3.2,0],zn("\u03A4\u03B1 \u03C0\u03AC\u03BD\u03B5\u03BB \u03B4\u03B9\u03C0\u03BB\u03CE\u03BD\u03BF\u03C5\u03BD \u03C3\u03B5 \u03BA\u03BB\u03C9\u03B2\u03CC \u03C5\u03C0\u03BF\u03C3\u03C4\u03C5\u03BB\u03CE\u03BC\u03B1\u03C4\u03BF\u03C2","Panels fold into a column cage"),{focus:!0})},BLOOMS2:n=>{let e=r=>(n.part("Roll stand housing",[he([r,1.1,-1.05],[.7,2.2,.3],.04),he([r,1.1,1.05],[.7,2.2,.3],.04),J([r,2.15,0],[.7,.2,2.4])],"tealPaint",{xray:!0}),[n.part("Work roll",O([0,0,-.9],[0,0,.9],.42,40),"chrome",{pos:[r,1.5,0]}),n.part("Work roll",O([0,0,-.9],[0,0,.9],.42,40),"chrome",{pos:[r,.6,0]})]),t=[...e(-.8),...e(.8)],i=n.part("Hot bloom",new Dt(1,.44,.44).translate(-.5,0,0),"hot",{focus:!0,pos:[-.8,1.05,0]}),s=n.part("Hot bar leaving",Gr(.16,24),"hot",{pos:[.8,1.05,0]});n.part("Roller table",[-3.2,-2.6,-2,-1.4,1.6,2.2,2.8,3.4].map(r=>O([r,.72,-.4],[r,.72,.4],.1,14)),"steel"),n.tick(r=>{let a=Di(r,7,.2,6);i.scale.x=Math.max(.02,2.4*(1-a)),s.scale.x=Math.max(.02,3*a),t.forEach((o,l)=>o.rotation.z=(l%2?1:-1)*r*2),n.hot(1.6+Math.sin(r*4)*.2)}),n.label([-.8,1.7,0],zn("\u03A4\u03BF bloom \u03BB\u03B5\u03C0\u03C4\u03B1\u03AF\u03BD\u03B5\u03B9 \u03C3\u03B5 \u03C1\u03AC\u03B2\u03B4\u03BF","The bloom is rolled into a bar"),{focus:!0})},WELDING2:n=>{let e=c=>{let h=c<0?Et([[-1.4,0],[-.04,0],[-.04,.04],[-.2,.2],[-1.4,.2]]):Et([[.04,0],[1.4,0],[1.4,.2],[.2,.2],[.04,.04]]);return at(Ut(h,4.4),[0,0,0],[0,Dc/2,0])};n.part("Plate A",e(-1),"plate"),n.part("Plate B",e(1),"plate");let t=-2.1,i=4.2,s=n.part("Weld bead",at(Gr(.12,16),[0,0,0],[0,0,0],[1,.6,1]),"steel",{focus:!0,pos:[t,.19,0]}),r=n.part("Torch",[O([.1,.1,0],[.9,1.1,0],.07,16),O([.9,1.1,0],[1.7,1.4,0],.1,16),O([0,0,0],[.12,.12,0],.06,16,{r2:.08})],"tealPaint"),a=n.part("Molten pool",Gt([0,0,0],.1,16,12),"hot"),o=n.sparks([t,.25,0],{n:240,dir:[0,1,0],spread:2.4,speed:1.9,gravity:-6.5,life:.6,floor:.4}),l=n.light([t,.4,0],10148095,3,2.5);n.tick(c=>{let h=Di(c,8,.2,7.2),u=t+i*h;s.scale.x=Math.max(.001,i*h),r.position.x=u+.05,r.position.y=.22,a.position.set(u,.19,0),o.P.set(u,.24,0),l.position.set(u,.4,0),n.hot(2.2+Math.sin(c*27)*.9)}),n.label([0,.5,.3],zn("\u0397 \u03C1\u03B1\u03C6\u03AE \xAB\u03BC\u03B5\u03B3\u03B1\u03BB\u03CE\u03BD\u03B5\u03B9\xBB \u03BA\u03B1\u03B8\u03CE\u03C2 \u03C0\u03C1\u03BF\u03C7\u03C9\u03C1\u03AC \u03C4\u03BF \u03C4\u03CC\u03BE\u03BF","The bead grows as the arc travels"),{focus:!0})},MESH1:n=>{n.part("Longitudinal & cross wires",xi(4.2,2.8,.35,.045,.2),"rebar");let e=Br(4.2,2.8,.35,.245),t=new tn({color:16777215});n.owned.push(t);let i=new ii(new gn(.06,10,8),t,e.length);i.name="Weld nodes";let s=new zt;e.forEach(([l,c,h],u)=>{s.position.set(l,c,h),s.updateMatrix(),i.setMatrixAt(u,s.matrix),i.setColorAt(u,new Ne(.45,.48,.5))}),n.g.add(i);let r=n.part("Welding electrode bar",[he([0,.9,0],[.22,.14,3.2],.03),he([0,.55,-1.65],[.3,.8,.16],.03),he([0,.55,1.65],[.3,.8,.16],.03)],"tealPaint",{pos:[-2.1,0,0]}),a=n.sparks([0,.3,0],{n:200,dir:[0,1,0],spread:2.4,speed:1.6,gravity:-6,life:.5,floor:.4}),o=new Ne;n.tick(l=>{let c=-2.1+4.2*Di(l,7,.2,6.5);r.position.x=c,a.P.set(c,.28,(Math.random()-.5)*2.6),e.forEach(([h],u)=>{Math.abs(h-c)<.2?o.setRGB(3,1.4,.4):h<c?o.setRGB(.75,.78,.8):o.setRGB(.38,.4,.42),i.setColorAt(u,o)}),i.instanceColor.needsUpdate=!0}),n.label([0,1.2,0],zn("\u039A\u03AC\u03B8\u03B5 \u03BA\u03CC\u03BC\u03B2\u03BF\u03C2 \u03B7\u03BB\u03B5\u03BA\u03C4\u03C1\u03BF\u03C3\u03C5\u03B3\u03BA\u03BF\u03BB\u03BB\u03AC\u03C4\u03B1\u03B9","Every node is resistance-welded"),{focus:!0})},BORON1:n=>{let e=(o,l)=>at(Ut(Et([[-.55,-.3],[.55,-.3],[.55,.3],[-.55,.3]],[Ci(-.3,0,.06,16),Ci(.3,0,.06,16)]),.14),[o,.07,l],[Dc/2,0,0]),t=[];for(let o=0;o<4;o++)for(let l of[-.45,.45])t.push(e(-1.8+o*1.2,l));n.part("Cut blanks",t,"steel",{focus:!0}),n.part("Cutting table",he([0,-.06,0],[5.4,.12,2.2],.02),"dark");let i=n.part("Laser / plasma head",[he([0,1.25,0],[.3,.5,.3],.04),O([0,1,0],[0,.85,0],.06,12,{r2:.02})],"tealPaint",{pos:[0,0,0]}),s=n.part("Gantry",[J([0,1.55,0],[.15,.1,2.6]),J([0,.8,-1.25],[.1,1.6,.1]),J([0,.8,1.25],[.1,1.6,.1])],"yellow"),r=n.part("Cutting arc",O([0,.85,0],[0,.16,0],.012,6),"hot",{focus:!0}),a=n.sparks([0,.16,0],{n:180,color:12576511,dir:[0,-1,0],spread:2.5,speed:1.5,gravity:-4,life:.4,floor:.3});n.tick(o=>{let l=Di(o,8,.2,7.6),c=-2.4+4.8*l,h=Math.sin(o*2.2)*.45;s.position.x=c,i.position.set(c,0,h),r.position.set(c,0,h),a.P.set(c,.16,h),n.hot(2+Math.sin(o*20)*.8)}),n.label([0,1.7,0],zn("\u039A\u03BF\u03C0\u03AE \u03C4\u03B5\u03BC\u03B1\u03C7\u03AF\u03C9\u03BD \u03B1\u03C0\u03CC \u03BB\u03AC\u03BC\u03B1 \u03B2\u03BF\u03C1\u03AF\u03BF\u03C5","Cutting blanks from boron flat"),{focus:!0})},PRODUCTION3:n=>e=>{n(e),e.tick(t=>{e.M.hot.emissiveMap.offset.set(-t*.9,0)})}};var $n={...Vt,...ho,...uo,...jf,...uu};$n.PRODUCTION=[Vt.PRODUCTION[0],uu.MELT[0],Vt.PRODUCTION[2],Ln.PRODUCTION3(Vt.PRODUCTION[3])];$n.ROUND_BARS=[Vt.ROUND_BARS[0],Ln.ROUND_BARS1,Ln.ROUND_BARS2,n=>qf(n)];$n.PLATES=[Vt.PLATES[0],Ln.PLATES1,Vt.PLATES[2],Ln.PLATES3(Vt.PLATES[3])];$n.REBAR=[Vt.REBAR[0],Ln.REBAR1,Vt.REBAR[2],Ln.REBAR3];$n.SYSTEMS=[Vt.SYSTEMS[0],Ln.SYSTEMS1,Vt.SYSTEMS[2],Vt.SYSTEMS[3]];$n.BLOOMS=[Vt.BLOOMS[0],Vt.BLOOMS[1],Ln.BLOOMS2,Vt.BLOOMS[3]];$n.WELDING=[Vt.WELDING[0],Vt.WELDING[1],Ln.WELDING2,Vt.WELDING[3]];$n.MESH=[Vt.MESH[0],Ln.MESH1,Vt.MESH[2],Vt.MESH[3]];$n.BORON=[Vt.BORON[0],Ln.BORON1,Vt.BORON[2],Vt.BORON[3]];$n.SP_WIND=[uo.SP_WIND[0],Ln.SP_WIND1,uo.SP_WIND[2],uo.SP_WIND[3]];$n.DEF_MOBILE=[ho.DEF_MOBILE[0],Ln.DEF_MOBILE1,ho.DEF_MOBILE[2],ho.DEF_MOBILE[3]];var Nc=28027,tp=14217244,np=9405544,Vr=n=>1-Math.pow(1-n,3),ox=n=>1+(1.4+1)*Math.pow(n-1,3)+1.4*Math.pow(n-1,2);function lx(n,e){let t=(r,a,o,l={})=>new bn({color:r,metalness:a,roughness:o,...l}),i=(r,a,o,l={})=>e?new Sa({color:r,metalness:a,roughness:o,...l}):t(r,a,o,Object.fromEntries(Object.entries(l).filter(([c])=>!/clearcoat|anisotropy|sheen|iridescence/.test(c)))),s=(r,a={})=>i(r,.25,.42,{roughnessMap:n.paintR,bumpMap:n.bump,bumpScale:.15,clearcoat:.3,clearcoatRoughness:.25,...a});return{steel:i(11844801,.92,.38,{roughnessMap:n.brushedR,bumpMap:n.brushedB,bumpScale:.25,anisotropy:.45}),plate:t(16777215,.72,.62,{map:n.scaleC,roughnessMap:n.grainR,bumpMap:n.bump,bumpScale:.35}),chrome:i(14673641,1,.14,{roughnessMap:n.brushedR,anisotropy:.6,clearcoat:.3,clearcoatRoughness:.05}),dark:t(3818828,.6,.5,{roughnessMap:n.paintR,bumpMap:n.bump,bumpScale:.1}),rebar:t(12895428,.75,.58,{map:n.scaleC,roughnessMap:n.grainR,bumpMap:n.bump,bumpScale:.4}),scale:t(16777215,.7,.62,{map:n.scaleC,roughnessMap:n.grainR,bumpMap:n.bump,bumpScale:.4}),rust:t(16777215,.35,.85,{map:n.rustC,bumpMap:n.bump,bumpScale:.6}),wire:t(2896180,.75,.4,{roughnessMap:n.grainR}),tealPaint:s(Nc),yellow:s(tp),white:s(15002090),olive:s(5067314,{roughness:.7,clearcoat:0}),khaki:s(np,{roughness:.7,clearcoat:0}),cat:s(15905280,{roughness:.38}),black:s(1513754,{roughness:.5}),redPaint:s(11542556),concrete:t(16777215,0,.92,{map:n.concreteC,bumpMap:n.bump,bumpScale:.7}),wood:t(16777215,0,.8,{map:n.woodC,bumpMap:n.bump,bumpScale:.3}),glass:i(864055,.6,.04,{transparent:!0,opacity:.72,clearcoat:1}),hull:t(2832962,.5,.5,{roughnessMap:n.paintR,bumpMap:n.bump,bumpScale:.1}),naval:t(16777215,.15,.6,{map:n.navalC,roughnessMap:n.paintR,bumpMap:n.bump,bumpScale:.12}),navalDark:s(4081484),camo:t(16777215,.12,.78,{map:n.camoC,roughnessMap:n.paintR,bumpMap:n.bump,bumpScale:.25}),rubber:t(1842719,0,.88,{bumpMap:n.treadB,bumpScale:2.5}),hot:t(4856325,.2,.55,{emissive:16734736,emissiveIntensity:1.8,emissiveMap:n.grainR}),hotSoft:t(16765562,.4,.4,{emissive:16742944,emissiveIntensity:.8}),refractory:t(9207668,0,.95,{bumpMap:n.bump,bumpScale:.8}),graphite:t(2763306,.3,.6,{roughnessMap:n.grainR}),copper:t(12745280,1,.28,{roughnessMap:n.brushedR}),flux:t(12432284,0,.85,{bumpMap:n.bump,bumpScale:.8}),ore:t(7232072,0,.95),soil:t(4864556,0,1,{bumpMap:n.bump,bumpScale:1}),deckMark:t(15921906,0,.6),greenPaint:s(6271802),mapSea:t(666166,.1,.35,{roughnessMap:n.grainR}),mapLand:t(2504253,.1,.8,{bumpMap:n.bump,bumpScale:.3}),mapMain:i(755095,.25,.35,{clearcoat:.6,clearcoatRoughness:.2,bumpMap:n.bump,bumpScale:.2}),redLight:t(3342336,0,.5,{emissive:16722474,emissiveIntensity:2}),greenLight:t(13056,0,.5,{emissive:2817898,emissiveIntensity:2})}}var du=class{constructor(e){this.M=e,this.g=new Lt,this.ticks=[],this.lights=[],this.focus=[],this.owned=[],this.labels=[],this.fx=[],this.env=null}mat(e,t){let i=typeof e=="string"?this.M[e]:e;return i||(i=this.M.steel),(t.xray||t.focus||t.double||t.ghost)&&(i=i.clone(),this.owned.push(i),t.double&&(i.side=_n),t.ghost&&(i.transparent=!0,i.opacity=t.ghost,i.depthWrite=!1),t.focus&&(i.userData.focus=!0,i.userData.pk=i.metalness>.9?.3:1,this.focus.push(i),!i.emissive||i.emissive.getHex()===0?(i.emissive=new Ne(Nc),i.userData.baseEm=0):i.userData.baseEm=i.emissiveIntensity)),i}part(e,t,i,s={}){let r=new yt(Of(t,s.uv==="keep"),this.mat(i,s));return r.name=e,r.userData.xray=!!s.xray,r.castShadow=!0,r.receiveShadow=!0,s.pos&&r.position.set(...s.pos),s.rot&&r.rotation.set(...s.rot),this.g.add(r),r}inst(e,t,i,s,r={}){let a=new ii(t,this.mat(i,r),s.length),o=new zt;return s.forEach(([l,c,h,u,d=0,f=0,p=0],_)=>{o.position.set(l,c,h),o.rotation.set(d,f,p),o.scale.setScalar(u),o.updateMatrix(),a.setMatrixAt(_,o.matrix)}),a.name=e,a.castShadow=!0,a.receiveShadow=!0,a.userData.xray=!!r.xray,this.g.add(a),a}light(e,t,i,s){let r=new Ra(t,i,s,1.6);return r.position.set(...e),this.g.add(r),this.lights.push(r),r}tick(e){this.ticks.push(e)}hot(e){this.M.hot.emissiveIntensity=e}label(e,t,i={}){this.labels.push({p:new C(...e),text:t,focus:!!i.focus})}sparks(e,t={}){let i=t.n||220,s=new Float32Array(i*3),r=new Float32Array(i*3),a=new Float32Array(i),o=new St;o.setAttribute("position",new Cn(s,3));let l=new mr({color:t.color||16757575,size:t.size||.035,transparent:!0,depthWrite:!1,blending:Us});this.owned.push(l);let c=new ha(o,l);c.frustumCulled=!1,c.name="fx",this.g.add(c);let h=new C(...e),u=new C(...t.dir||[0,1,0]).normalize(),d=t.spread??1.2,f=t.speed||2.2,p=t.gravity??-6,_=t.life||.7;for(let g=0;g<i;g++)a[g]=-Math.random()*_;let m={pts:c,P:h,update:g=>{for(let v=0;v<i;v++){a[v]+=g;let M=v*3;if(a[v]>_||a[v]>=0&&a[v]-g<0){a[v]=a[v]>_?-Math.random()*.15:a[v],s[M]=h.x,s[M+1]=h.y,s[M+2]=h.z;let y=new C(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(d).add(u).normalize().multiplyScalar(f*(.4+Math.random()*.8));r[M]=y.x,r[M+1]=y.y,r[M+2]=y.z}if(a[v]<0){s[M+1]=-999;continue}r[M+1]+=p*g,s[M]+=r[M]*g,s[M+1]+=r[M+1]*g,s[M+2]+=r[M+2]*g,s[M+1]<h.y-(t.floor??3)&&(s[M+1]=-999)}o.attributes.position.needsUpdate=!0}};return this.fx.push(m),m}setEnv(e,t={}){this.env={name:e,...t}}setView(e,t,i=1){this.view={az:e,elev:t,zoom:i}}};function cx(n,e){for(let t of e){let i=[];for(let c of t.f)for(let h=1;h+1<c.length;h++)for(let u of[c[0],c[h],c[h+1]]){let d=t.v[u];i.push(d[0],d[2],-d[1])}let s=new St;s.setAttribute("position",new Xe(i,3)),s.computeVertexNormals();let r=t.c||[150,160,165],a=new bn({color:new Ne(`rgb(${r[0]},${r[1]},${r[2]})`),metalness:.7,roughness:.38,roughnessMap:n.M.steel.roughnessMap});n.owned.push(a);let o=/concrete|barrel|hull|body|deck|shell|housing|furnace/i.test(t.name);o&&(a.side=_n);let l=new yt(s,a);l.name=t.name,l.userData.xray=o,l.castShadow=l.receiveShadow=!0,n.g.add(l)}}function Vs(n,e,t,i){let s=document.createElement("canvas");s.width=64,s.height=512;let r=s.getContext("2d"),a=i?r.createLinearGradient(0,0,0,512):r.createRadialGradient(32,200,0,32,260,380);a.addColorStop(0,n),a.addColorStop(.55,e),a.addColorStop(1,t),r.fillStyle=a,r.fillRect(0,0,64,512);let o=new As(s);return o.colorSpace=un,o}function ip(n={}){let e=!!n.lite,t=!e&&!!n.ultra;Ff(!e);let i=new mc({antialias:e,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n.preserve}),s=Math.min(window.devicePixelRatio||1,e?1.25:2);i.setPixelRatio(s),i.outputColorSpace=un,i.toneMapping=Os,i.toneMappingExposure=1,i.shadowMap.enabled=!e,i.shadowMap.type=Ns;let r=i.domElement;r.className="gl",r.style.touchAction="none";let a=zf(e?256:512),o=lx(a,!e),l=new Ts,c={light:Vs("#ffffff","#e6eef1","#c9d7dc"),lightDef:Vs("#f4f3ee","#e3e2d8","#c9c7b8"),blueprint:Vs("#f4fbff","#cfe6f6","#8ebfe0"),showroom:Vs("#1f4d59","#0d2128","#060f12"),defence:Vs("#2a3a2c","#101a14","#050a07"),sea:Vs("#2a4752","#35525d","#0b2129",!0),seaDef:Vs("#2e3c36","#3f4f49","#0d1814",!0)};l.background=c.showroom;let h=new Lr(i),u=new Ts;{u.add(new yt(new Dt(30,14,30),new tn({color:3817798,side:dn})));let j=(ae,ze,Je,je,xt,Nn=16777215)=>{let vt=new yt(new Vi(ae,ze),new tn({color:new Ne(Nn).multiplyScalar(xt),side:_n}));vt.position.set(...Je),vt.rotation.set(...je),u.add(vt)};j(14,5,[0,6.8,0],[Math.PI/2,0,0],2.4),j(1.2,9,[-14.5,3,-4],[0,Math.PI/2,0],3.6),j(1.2,9,[-14.5,3,5],[0,Math.PI/2,0],2.6),j(6,5,[14.5,3,0],[0,-Math.PI/2,0],2.2,16769728),j(10,2,[0,2,-14.5],[0,0,0],1.6,12577023),j(30,3,[0,-6.9,0],[Math.PI/2,0,0],.25,4872800)}let d=h.fromScene(u,.03).texture;l.environment=d,l.environmentIntensity=.75;let f=new Ts;f.add(new yt(new gn(50,32,16),new Pt({side:dn,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 vP; void main(){ float h = vP.y; vec3 top = vec3(.10,.20,.25), hor = vec3(.62,.70,.70), bot = vec3(.03,.07,.08); vec3 c = h > 0. ? mix(hor, top, pow(h, .45)) : mix(hor, bot, pow(-h, .3)); c += vec3(1.,.93,.8) * pow(max(dot(vP, normalize(vec3(.5,.35,.6))), 0.), 64.) * 3.; gl_FragColor = vec4(c, 1.); }"})));let p=h.fromScene(f,.02).texture,_=new En(32,16/9,.05,400);_.position.set(6,4,8);let m=new vc(_,r);Object.assign(m,{enableDamping:!0,dampingFactor:.08,enablePan:!1,rotateSpeed:.75,zoomSpeed:.9,maxPolarAngle:Math.PI*.495,autoRotateSpeed:.5}),l.add(new Ta(14677247,727584,.5));let g=new br(16774890,2.6);g.position.set(5,9,6),g.castShadow=!e,g.shadow.mapSize.set(2048,2048),g.shadow.bias=-3e-4,g.shadow.normalBias=.02,g.shadow.radius=3,l.add(g,g.target);let v=new br(8382194,1.3);v.position.set(-6,3,-5),l.add(v);let M=new Lt;l.add(M);let y=new bn({color:1057578,metalness:.05,roughness:.86,envMapIntensity:.22}),A=new yt(new nn(1,1.01,.03,128),y);A.position.y=-.015,A.receiveShadow=!0,M.add(A);let b=new tn({color:Nc}),x=new tn({color:2794419,transparent:!0,opacity:.18}),S=new yt(new Wi(.985,1,128),b);S.rotation.x=-Math.PI/2,S.position.y=.002,M.add(S);for(let j of[.5,.75]){let ae=new yt(new Wi(j-.003,j,128),x);ae.rotation.x=-Math.PI/2,ae.position.y=.002,M.add(ae)}let P=new tn({color:tp}),w=new yt(new Wi(1.01,1.035,64,1,0,Math.PI*.35),P);w.rotation.x=-Math.PI/2,w.position.y=.003,M.add(w),M.scale.setScalar(4);let D=null,U=null;e||(D=new so(new Rs(.985,96),{textureWidth:1024,textureHeight:1024,color:9083552,multisample:2}),D.rotation.x=-Math.PI/2,D.position.y=8e-4,M.add(D),U=new yt(new Rs(.985,96),new bn({color:991785,roughness:.5,metalness:.2,transparent:!0,opacity:.8,envMapIntensity:.3})),U.rotation.x=-Math.PI/2,U.position.y=.0014,M.add(U));let k=new Pa(2,28,2846627,6989519);k.material.transparent=!0,k.material.opacity=.55,k.position.y=.001,k.visible=!1,M.add(k);let I="real",B=new bn({color:8834303,metalness:0,roughness:.3,transparent:!0,opacity:.14,depthWrite:!1,side:_n,emissive:1929144,emissiveIntensity:.25});B.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 float fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
 gl_FragColor.rgb += vec3(.5,.8,1.0) * fr * .9; gl_FragColor.a = clamp(opacity + fr * .55, 0.0, .85);`)};let X=new bn({color:13899292,metalness:.5,roughness:.22,emissive:16719647,emissiveIntensity:.55}),G=new ws({color:2056079,transparent:!0,opacity:.5,depthWrite:!1});function re(j){j.traverse(ae=>{if(ae.isMesh)if(ae.userData.mat0===void 0&&(ae.userData.mat0=ae.material),I==="blueprint"){let ze=ae.userData.mat0.userData?.focus;if(ae.material=ze?X:B,ae.castShadow=!1,!ze&&!ae.isInstancedMesh&&!ae.userData.edges){let Je=new pr(new pa(ae.geometry,30),G);ae.add(Je),ae.userData.edges=Je}ae.userData.edges&&(ae.userData.edges.visible=!0)}else ae.material=ae.userData.mat0,ae.castShadow=!(ce&&ae.userData.xray),ae.userData.edges&&(ae.userData.edges.visible=!1)})}let H=new bn({color:335914,metalness:0,roughness:.42,envMapIntensity:.4,normalMap:a.waterN,normalScale:new ne(.7,.7)}),Y=new yt(new Rs(160,96),H);Y.rotation.x=-Math.PI/2,Y.receiveShadow=!0,Y.visible=!1,l.add(Y),a.waterN.repeat.set(26,26);let se=e?256:512,be=new Nt(se,se),Be=new Nt(se,se);be.texture.generateMipmaps=Be.texture.generateMipmaps=!1;let Z=new yt(new Vi(1,1).rotateX(Math.PI/2),new tn({map:be.texture,transparent:!0,opacity:.95,depthWrite:!1}));Z.scale.y=-1,Z.position.y=.004,Z.renderOrder=1,l.add(Z);let de=new Xi(-.5,.5,.5,-.5,0,3);de.rotation.x=Math.PI/2,l.add(de);let Te=new Sr;Te.userData.darkness={value:1.6},Te.depthTest=Te.depthWrite=!1,Te.onBeforeCompile=j=>{j.uniforms.darkness=Te.userData.darkness,j.fragmentShader=`uniform float darkness;
`+j.fragmentShader.replace("gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );","gl_FragColor = vec4( vec3( 0.0 ), ( 1.0 - fragCoordZ ) * darkness );")};let Pe=new yt(new Vi(1,1)),ve=new Pt(Af),Ie=new Pt(Rf);ve.depthTest=Ie.depthTest=!1;function pt(j){Pe.visible=!0,Pe.material=ve,ve.uniforms.tDiffuse.value=be.texture,ve.uniforms.h.value=j/256,i.setRenderTarget(Be),i.render(Pe,de),Pe.material=Ie,Ie.uniforms.tDiffuse.value=Be.texture,Ie.uniforms.v.value=j/256,i.setRenderTarget(be),i.render(Pe,de),Pe.visible=!1}Pe.position.y=.5,Pe.rotation.x=Math.PI/2;function Ge(){if(!Z.visible)return;let j=l.background;l.background=null;let ae=[M.visible,Z.visible,Y.visible];M.visible=Z.visible=Y.visible=!1,l.overrideMaterial=Te,i.setRenderTarget(be),i.setClearColor(0,0),i.clear(),i.render(l,de),l.overrideMaterial=null,pt(1.2),pt(.5),i.setRenderTarget(null),[M.visible,Z.visible,Y.visible]=ae,l.background=j}function et(){}function it(j){let ae=j*2.4;Z.scale.set(ae,-1,ae),de.left=de.bottom=-ae/2,de.right=de.top=ae/2,de.far=Math.max(2,(L?.userData.size.y||2)*.9),de.updateProjectionMatrix()}let Q=null,_e=null,fe=null,Ae=null;if(!e){Q=new Mc(i,new Nt(4,4,{type:qt,samples:4})),Q.addPass(new Sc(l,_)),t&&(fe=new lo(l,_,4,4),fe.blendIntensity=.85,fe.updateGtaoMaterial({radius:.45,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),fe.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),Q.addPass(fe)),_e=new Ur(new ne(256,256),.26,.35,4),Q.addPass(_e);let j=new Hs({uniforms:{tDiffuse:{value:null},time:{value:0},amt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float time, amt; varying vec2 vUv; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time) * 43758.5453); }
 void main(){ vec2 d = (vUv - .5) * .0006; vec3 c = vec3(texture2D(tDiffuse, vUv + d).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - d).b); c += (h(vUv * 1000.) - .5) * amt; gl_FragColor = vec4(c, 1.0); }`});Q.addPass(j),Ae=j;let ae=new Hs(wf);ae.uniforms.offset.value=.95,ae.uniforms.darkness.value=.75,Q.addPass(ae),Q.addPass(new Ec)}let pe=document.createElement("div");pe.className="lbls";let qe=n.labels!==!1,De=n.lang||"el",tt=[];function st(){pe.replaceChildren(),tt=(L?.userData.b.labels||[]).map(j=>{let ae=document.createElement("div");return ae.className="lbl"+(j.focus?" f":""),ae.innerHTML="<i></i><span></span>",ae.querySelector("span").textContent=j.text[De]||j.text.en||"",pe.append(ae),{l:j,d:ae}})}let ot="dark",L=null,Ft=null,$e=[],dt=0,ce=!1,mt=null,Ue=null,Ve=!0,R=performance.now(),E=R,z="showroom",le=0,ee=null,oe=null;function ge(j,ae,ze){$e.push({s:performance.now(),dur:j,fn:ae,done:ze})}function K(j){j.traverse(ae=>{ae.geometry&&ae.geometry.dispose()}),(j.userData.owned||[]).forEach(ae=>ae.dispose()),l.remove(j)}function te(j,ae){let ze=new du(o),Je=window.BLENDER_MODELS?.[j]?.[ae];if(Je?.length)cx(ze,Je),ze.source="blender";else{let At=$n[j]?.[ae];if(!At)throw new Error("No story "+j+" "+ae);At(ze),Wf[j]?.[ae]?.(ze),ze.source="builtin"}let je=ze.g,xt=new Lt;xt.add(je);let Nn=je.children.filter(At=>At.name==="fx");Nn.forEach(At=>je.remove(At));let vt=new Vn().setFromObject(je);Nn.forEach(At=>je.add(At));let Wt=vt.getCenter(new C),jn=ze.env?.waterline||0;je.position.set(-Wt.x,-vt.min.y-jn,-Wt.z);let kn=vt.getSize(new C);return xt.userData={b:ze,size:kn,radius:Math.max(.5,Math.hypot(kn.x,kn.y,kn.z)/2),owned:ze.owned,source:ze.source,env:ze.env?.name||"plinth"},je.children.forEach((At,$i)=>{if(At.userData.base=At.position.clone(),At.name==="fx"){At.userData.dir=new C,At.userData.s0=At.scale.clone();return}let ji=new Vn().setFromObject(At),Ws=(ji.isEmpty()?At.position.clone():ji.getCenter(new C)).sub(new C(Wt.x,vt.min.y+kn.y*.45,Wt.z));Ws.lengthSq()<1e-4&&Ws.set(0,1,0),Ws.y*=.6,At.userData.dir=Ws.multiplyScalar(.45),At.userData.i=$i,At.userData.s0=At.scale.clone()}),xt}function me(j){I==="real"&&j.traverse(ae=>{if(!ae.isMesh||!ae.userData.xray)return;let ze=ae.userData.mat0||ae.material;ze.userData.op0===void 0&&(ze.userData.op0=ze.opacity,ze.userData.t0=ze.transparent),ze.transparent=ce||ze.userData.t0,ze.opacity=ce?.13:ze.userData.op0,ze.depthWrite=!ce&&!ze.userData.t0,ae.castShadow=!ce,ze.needsUpdate=!0})}function N(j){let ae=I==="blueprint",ze=j.userData.env,Je=ze==="sea"&&!ae;if(Y.visible=Je,M.visible=!Je,Z.visible=!Je&&!ae,A.visible=S.visible=w.visible=!ae,k.visible=ae,D&&(D.visible=U.visible=!ae),ae){l.background=c.blueprint,l.fog=null,l.environment=d;return}l.environment=Je?p:d,l.environmentIntensity=Je?.6:.75,g.intensity=Je?1.3:2.6,l.background=Je?z==="defence"?c.seaDef:c.sea:ot==="light"?z==="defence"?c.lightDef:c.light:c[z],l.fog=Je?new oa(z==="defence"?4149065:3494493,j.userData.radius*7,j.userData.radius*26):null,H.color.set(z==="defence"?1323055:930624)}function ie(j,ae){let{size:ze,radius:Je}=j.userData,je=new C(0,ze.y*.46-(j.userData.b.env?.waterline||0),0),xt=_.fov*Math.PI/180,Nn=_.aspect,vt=Je/Math.sin(Math.min(xt,xt*Nn)/2)*(j.userData.env==="sea"?.82:1.16)*(j.userData.b.view?.zoom||1),Wt=_.position.clone().sub(m.target);Wt.y=0,Wt.lengthSq()<.01&&Wt.set(1,0,1),Wt.normalize();let jn=j.userData.b.view;jn?Wt.set(Math.sin(jn.az),0,Math.cos(jn.az)):ae||Wt.applyAxisAngle(new C(0,1,0),.42);let kn=jn?.elev??(j.userData.env==="sea"?.26:.42),At=je.clone().add(Wt.multiplyScalar(Math.cos(kn)*vt));At.y=je.y+Math.sin(kn)*vt,m.minDistance=vt*.3,m.maxDistance=vt*2.2,j.userData.home={pos:At.clone(),target:je.clone()},j.userData.home0={target:je.clone(),fit:vt};let $i=Math.max(Je*1.25,Math.max(ze.x,ze.z)*.62);if(it($i),ae){_.position.copy(At),m.target.copy(je),m.update(),M.scale.setScalar($i);return}ee={ps:_.position.clone(),ts:m.target.clone(),pos:At,target:je,s:performance.now(),dur:1400};let ji=M.scale.x;ge(900,Qi=>M.scale.setScalar(ji+($i-ji)*Vr(Qi)))}function $(j,ae,ze={}){let Je=L,je=te(j,ae);if(L=je,Ft={id:j,stage:ae},l.add(je),me(je),re(je),N(je),st(),dt&&Me(je,dt),ze.instant)return ie(je,!0),pe.classList.add("on"),Je&&K(Je),je.userData.source;let xt=je.children[0].children,Nn=xt.length;if(xt.forEach((vt,Wt)=>{if(vt.isLight||vt.name==="fx")return;vt.scale.setScalar(.001);let jn=Math.min(Wt*(750/Math.max(Nn,1)),750);setTimeout(()=>ge(560,kn=>vt.scale.copy(vt.userData.s0).multiplyScalar(Math.max(.001,ox(kn)))),jn)}),pe.classList.remove("on"),setTimeout(()=>pe.classList.add("on"),1300),Je){let vt=Je.scale.x;ge(380,Wt=>{Je.scale.setScalar(vt*(1-.25*Vr(Wt))),Je.position.y=-Vr(Wt)*Je.userData.size.y*.3},()=>K(Je))}return ie(je,!1),je.userData.source}function Me(j,ae){j.children[0].children.forEach(ze=>{ze.userData.base&&ze.position.copy(ze.userData.base).addScaledVector(ze.userData.dir,ae)})}function xe(){if(!L)return;let j=dt,ae=j>.5?0:1;return ge(700,ze=>{dt=j+(ae-j)*Vr(ze),Me(L,dt)}),ae>0}function ye(){return ce=!ce,L&&me(L),ce}function He(j){let ae=_.position.clone().sub(m.target),ze=Ir.clamp(ae.length()*j,m.minDistance,m.maxDistance);ee={ps:_.position.clone(),ts:m.target.clone(),pos:m.target.clone().add(ae.setLength(ze)),target:m.target.clone(),s:performance.now(),dur:450}}function lt(){if(!L)return;dt&&xe(),ce&&ye();let j=L.userData.home;ee={ps:_.position.clone(),ts:m.target.clone(),pos:j.pos,target:j.target,s:performance.now(),dur:900}}m.addEventListener("start",()=>{ee=null,n.onInteract?.()});function ue(){if(!mt)return;let j=mt.clientWidth,ae=mt.clientHeight;!j||!ae||(i.setSize(j,ae,!1),_.aspect=j/ae,_.updateProjectionMatrix(),Q&&(Q.setPixelRatio(s),Q.setSize(j,ae),_e.resolution.set(j/2,ae/2)))}function We(j){mt=j,j.prepend(r),j.append(pe),Ue?.disconnect(),Ue=new ResizeObserver(ue),Ue.observe(j),ue()}let Ze=new C;function we(){if(!mt||!L)return;let j=mt.clientWidth,ae=mt.clientHeight,ze=L.children[0];if(pe.style.display=qe?"":"none",!!qe)for(let{l:Je,d:je}of tt){Ze.copy(Je.p),ze.localToWorld(Ze),Ze.project(_);let xt=Ze.z<1&&Math.abs(Ze.x)<1.1&&Math.abs(Ze.y)<1.1;je.style.opacity=xt?"":0,je.style.transform=`translate(${(Ze.x*.5+.5)*j}px,${(-Ze.y*.5+.5)*ae}px)`}}function Tt(j){if(requestAnimationFrame(Tt),!Ve||document.hidden||!mt)return;let ae=Math.min(.05,(j-E)/1e3);E=j;let ze=(j-R)/1e3;if(le++,$e=$e.filter(Je=>{let je=Math.min(1,(j-Je.s)/Je.dur);return Je.fn(je),je>=1?(Je.done?.(),!1):!0}),oe&&L){let Je=Math.min(1,(j-oe.s)/oe.dur),je=oe.ease?Vr(Je):Je,xt=L.userData.home0;oe.target&&(xt={target:L.children[0].localToWorld(new C(...oe.target)),fit:oe.dist||4});let Nn=oe.az0+(oe.az1-oe.az0)*je,vt=oe.el0+(oe.el1-oe.el0)*je,Wt=oe.z0+(oe.z1-oe.z0)*je;_.position.set(xt.target.x+Math.sin(Nn)*Math.cos(vt)*xt.fit*Wt,xt.target.y+Math.sin(vt)*xt.fit*Wt+(oe.dy||0)*je,xt.target.z+Math.cos(Nn)*Math.cos(vt)*xt.fit*Wt),m.target.copy(xt.target),_.lookAt(xt.target)}if(Ae&&(Ae.uniforms.time.value=ze%10),ee){let Je=Math.min(1,(j-ee.s)/ee.dur),je=Vr(Je);_.position.lerpVectors(ee.ps,ee.pos,je),m.target.lerpVectors(ee.ts,ee.target,je),Je>=1&&(ee=null)}if(L){let Je=L.userData.b;Je.ticks.forEach(xt=>xt(ze,ae)),Je.fx.forEach(xt=>xt.update(ae));let je=.3+.3*Math.sin(ze*2.4);Je.focus.forEach(xt=>xt.emissiveIntensity=(xt.userData.baseEm||0)+(n.highlight===!1?0:je*(xt.userData.pk||1)*(xt.userData.baseEm?.25:.38)))}Y.visible&&a.waterN.offset.set(ze*.006,ze*.011),w.rotation.z=ze*.25,oe||m.update(),(!e||le%3===0)&&Ge(),Q?Q.render():i.render(l,_),we()}return requestAnimationFrame(Tt),{canvas:r,attach:We,show:$,toggleExplode:xe,toggleXray:ye,zoom:He,reset:lt,resize:ue,setAutoRotate:j=>{m.autoRotate=j},setActive:j=>{Ve=j,E=performance.now()},setAppearance:j=>{ot=j==="light"?"light":"dark";let ae=ot==="light";y.color.set(ae?14673898:1057578),U&&(U.material.color.set(ae?15331313:991785),U.material.opacity=ae?.86:.8),x.opacity=ae?.35:.18,v.intensity=ae?.6:1.3,L?N(L):l.background=ae?c.light:c.showroom,pe.classList.toggle("lt",ae)},setTheme:j=>{z=j==="defence"?"defence":"showroom",U&&U.material.color.set(ot==="light"?z==="defence"?15526626:15331313:z==="defence"?1449238:991785),b.color.set(z==="defence"?np:Nc),y.color.set(ot==="light"?14673898:z==="defence"?1581081:1057578),L?N(L):l.background=c[z]},setLang:j=>{De=j,st()},cinematic:j=>{oe=j?{s:performance.now(),dur:4e3,az0:0,az1:.5,el0:.3,el1:.3,z0:1,z1:.8,ease:!0,...j}:null,j||m.update()},setMode:j=>{I=j==="blueprint"?"blueprint":"real",L&&(re(L),I==="real"&&me(L),N(L)),pe.classList.toggle("bp",I==="blueprint")},get mode(){return I},setLabels:j=>{qe=j},get labels(){return qe},get state(){return{...Ft,explode:dt>.5,xray:ce,source:L?.userData.source,labels:qe,blueprint:I==="blueprint"}},parts:()=>L?L.children[0].children.map(j=>j.name):[],snapshot:(j="image/jpeg",ae=.86)=>(Ge(),Q?Q.render():i.render(l,_),r.toDataURL(j,ae)),info:()=>i.info,lite:e,get root(){return L}}}var sp=Object.fromEntries(Object.entries($n).map(([n,e])=>[n,e.length]));window.SteelStage={create:ip,stories:sp,version:"V12"};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
