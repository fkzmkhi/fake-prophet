import{s as Yd,d as qd,w as uc,a as Zd,B as La,D as Kd,i as Jd,n as $d}from"./index-C5BiWujS.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tl="188",Qd=0,dc=1,jd=2,ar=1,ef=2,er=3,Wi=0,Qt=1,Fn=2,Ss=0,or=1,va=2,fc=3,pc=4,tf=5,gs=100,nf=101,sf=102,rf=103,af=104,of=200,lf=201,cf=202,hf=203,ru=204,au=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,xf=212,_f=213,vf=214,Co=0,Po=1,Lo=2,fr=3,Do=4,Io=5,No=6,Uo=7,ou=0,Mf=1,Sf=2,ai=0,lu=1,cu=2,hu=3,uu=4,du=5,fu=6,Al=7,pu=300,Ai=301,Xi=302,ha=303,ua=304,Ts=1e3,ii=1001,Oo=1002,yt=1003,Ba=1004,mc=1005,tn=1006,yf=1007,As=1008,un=1009,mu=1010,gu=1011,pr=1012,Rl=1013,Gn=1014,dn=1015,Vn=1016,Cl=1017,Pl=1018,Rs=1020,xu=35902,_u=35899,vu=1021,Mu=1022,zn=1023,ci=1026,ni=1027,Ll=1028,Dl=1029,Yi=1030,Il=1031,Nl=1033,da=33776,fa=33777,pa=33778,ma=33779,Fo=35840,ko=35841,zo=35842,Bo=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,Xo=37489,Ma=37490,Yo=37491,qo=37808,Zo=37809,Ko=37810,Jo=37811,$o=37812,Qo=37813,jo=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Sa=36285,dl=36286,Ef=3200,fl=0,bf=1,kn="",en="srgb",ya="srgb-linear",Ea="linear",ut="srgb",Ha=7680,wf=519,Tf=512,Af=513,Rf=514,Su=515,Cf=516,Pf=517,yu=518,Eu=519,Lf=35044,bu=35048,gc="300 es",Cn=2e3,mr=2001;function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){const i=ba("canvas");return i.style.display="block",i}const xc={};function _c(...i){const e="THREE."+i.shift();console.log(e,...i)}function wu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=wu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=wu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pn(...i){const e=i.join(" ");e in xc||(xc[e]=!0,Ge(...i))}function Nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Uf={[Co]:Co,[Lo]:No,[Do]:Do,[fr]:Io,[Po]:Po,[No]:Lo,[Uo]:Uo,[Io]:fr};class $i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vc=1234567;const lr=Math.PI/180,Cs=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Ul(i,e){return(i%e+e)%e}function Of(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ff(i,e,t){return i!==e?(t-i)/(e-i):0}function cr(i,e,t){return(1-t)*i+t*e}function kf(i,e,t,n){return cr(i,e,1-Math.exp(-t*n))}function zf(i,e=1){return e-Math.abs(Ul(i,e*2)-e)}function Bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vf(i,e){return i+Math.random()*(e-i)}function Wf(i){return i*(.5-Math.random())}function Xf(i){i!==void 0&&(vc=i);let e=vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yf(i){return i*lr}function qf(i){return i*Cs}function Zf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function wa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jf(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),u=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*h,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Au(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const kt={DEG2RAD:lr,RAD2DEG:Cs,generateUUID:Qi,clamp:Ze,euclideanModulo:Ul,mapLinear:Of,inverseLerp:Ff,lerp:cr,damp:kf,pingpong:zf,smoothstep:Bf,smootherstep:Hf,randInt:Gf,randFloat:Vf,randFloatSpread:Wf,seededRandom:Xf,degToRad:Yf,radToDeg:qf,isPowerOfTwo:Zf,ceilPowerOfTwo:Kf,floorPowerOfTwo:wa,setQuaternionFromProperEuler:Jf,normalize:Au,denormalize:Tu};class re{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ji{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==u||h!==p){let g=l*d+c*u+h*p+f*_;g<0&&(d=-d,u=-u,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,f=f*m+_*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,f=f*m+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*u-c*d,e[t+1]=l*p+h*d+c*f-o*u,e[t+2]=c*p+h*u+o*d-l*f,e[t+3]=h*p-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new U,Mc=new ji;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],b=s[4],S=s[7],T=s[2],w=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*g+o*b+l*w,r[6]=a*m+o*S+l*x,r[1]=c*_+h*v+f*T,r[4]=c*g+h*b+f*w,r[7]=c*m+h*S+f*x,r[2]=d*_+u*v+p*T,r[5]=d*g+u*b+p*w,r[8]=d*m+u*S+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=t*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Va.makeScale(e,t)),this}rotate(e){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Va.makeRotation(-e)),this}translate(e,t){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new We,Sc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){const i={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ya]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:Sc,fromXYZ:yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Sc,fromXYZ:yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const it=$f();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class Qf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=ba("canvas")),es.width=e.width,es.height=e.height;const s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ba("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jf=0;class Fl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wa(s[a].image)):r.push(Wa(s[a]))}else r=Wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let ep=0;const Xa=new U;class Bt extends $i{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=ii,s=ii,r=tn,a=As,o=zn,l=un,c=Bt.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Qi(),this.name="",this.source=new Fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=pu;Bt.DEFAULT_ANISOTROPY=1;class xt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ze(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(u+1)/2,T=(m+1)/2,w=(h+d)/4,x=(f+_)/4,y=(p+g)/4;return b>S&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=x/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tp extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends tp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ru extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class np extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ye{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,p,_,g)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=a*h,u=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,u=l*f,p=c*h,_=c*f;t[0]=d+_*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,u=l*f,p=c*h,_=c*f;t[0]=d-_*o,t[4]=-a*f,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,u=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=p*c-u,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*f,t[8]=p*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+p,t[10]=d-_*f}else if(e.order==="XZY"){const d=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=a*h,t[9]=u*f-p,t[2]=p*f-u,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,n){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),di.crossVectors(n,an),di.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),di.crossVectors(n,an)),di.normalize(),Pr.crossVectors(an,di),s[0]=di.x,s[4]=Pr.x,s[8]=an.x,s[1]=di.y,s[5]=Pr.y,s[9]=an.y,s[2]=di.z,s[6]=Pr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],b=n[7],S=n[11],T=n[15],w=s[0],x=s[4],y=s[8],P=s[12],R=s[1],N=s[5],L=s[9],C=s[13],D=s[2],k=s[6],W=s[10],z=s[14],Z=s[3],X=s[7],$=s[11],ae=s[15];return r[0]=a*w+o*R+l*D+c*Z,r[4]=a*x+o*N+l*k+c*X,r[8]=a*y+o*L+l*W+c*$,r[12]=a*P+o*C+l*z+c*ae,r[1]=h*w+f*R+d*D+u*Z,r[5]=h*x+f*N+d*k+u*X,r[9]=h*y+f*L+d*W+u*$,r[13]=h*P+f*C+d*z+u*ae,r[2]=p*w+_*R+g*D+m*Z,r[6]=p*x+_*N+g*k+m*X,r[10]=p*y+_*L+g*W+m*$,r[14]=p*P+_*C+g*z+m*ae,r[3]=v*w+b*R+S*D+T*Z,r[7]=v*x+b*N+S*k+T*X,r[11]=v*y+b*L+S*W+T*$,r[15]=v*P+b*C+S*z+T*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*u-c*d,b=o*u-c*f,S=o*d-l*f,T=a*u-c*h,w=a*d-l*h,x=a*f-o*h;return t*(_*v-g*b+m*S)-n*(p*v-g*T+m*w)+s*(p*b-_*T+m*x)-r*(p*S-_*w+g*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*o-n*a,b=t*l-s*a,S=t*c-r*a,T=n*l-s*o,w=n*c-r*o,x=s*c-r*l,y=h*_-f*p,P=h*g-d*p,R=h*m-u*p,N=f*g-d*_,L=f*m-u*_,C=d*m-u*g,D=v*C-b*L+S*N+T*R-w*P+x*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/D;return e[0]=(o*C-l*L+c*N)*k,e[1]=(s*L-n*C-r*N)*k,e[2]=(_*x-g*w+m*T)*k,e[3]=(d*w-f*x-u*T)*k,e[4]=(l*R-a*C-c*P)*k,e[5]=(t*C-s*R+r*P)*k,e[6]=(g*S-p*x-m*b)*k,e[7]=(h*x-d*S+u*b)*k,e[8]=(a*L-o*R+c*y)*k,e[9]=(n*R-t*L-r*y)*k,e[10]=(p*w-_*S+m*v)*k,e[11]=(f*S-h*w-u*v)*k,e[12]=(o*P-a*N-l*y)*k,e[13]=(t*N-n*P+s*y)*k,e[14]=(_*b-p*T-g*v)*k,e[15]=(h*T-f*b+d*v)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,p=r*f,_=a*h,g=a*f,m=o*f,v=l*c,b=l*h,S=l*f,T=n.x,w=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(u+S)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(u-S)*w,s[5]=(1-(d+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+b)*x,s[9]=(g-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ts.set(s[0],s[1],s[2]).length();const o=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yn.copy(this);const c=1/a,h=1/o,f=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,t.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Cn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===mr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Cn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===mr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ts=new U,yn=new Ye,ip=new U(0,0,0),sp=new U(1,1,1),di=new U,Pr=new U,an=new U,Ec=new Ye,bc=new ji;class Ri{constructor(e=0,t=0,n=0,s=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ec,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class kl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rp=0;const wc=new U,ns=new ji,qn=new Ye,Lr=new U,Xs=new U,ap=new U,op=new ji,Tc=new U(1,0,0),Ac=new U(0,1,0),Rc=new U(0,0,1),Cc={type:"added"},lp={type:"removed"},is={type:"childadded",child:null},Ya={type:"childremoved",child:null};let qa=!0,Za=!0;class sn extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new U,t=new Ri,n=new ji,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new We}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=qa,this.matrixWorldAutoUpdate=Za,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(Rc,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(Rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Xs,Lr,this.up):qn.lookAt(Lr,Xs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(qn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),is.child=e,this.dispatchEvent(is),is.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Za}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Za=e}}sn.DEFAULT_UP=new U(0,1,0);class vt extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cp={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Di={h:0,s:0,l:0};function Ja(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Ul(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ja(a,r,e+1/3),this.g=Ja(a,r,e),this.b=Ja(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return it.workingToColorSpace(Xt.copy(this),e),Math.round(Ze(Xt.r*255,0,255))*65536+Math.round(Ze(Xt.g*255,0,255))*256+Math.round(Ze(Xt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Xt.copy(this),t);const n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=en){it.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,n=Xt.g,s=Xt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Di),En.s===0&&(En.h=Di.h),Di.s===0&&(Di.h=En.h);const n=cr(En.h,Di.h,t),s=cr(En.s,Di.s,t),r=cr(En.l,Di.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new Ne;Ne.NAMES=Cu;class zl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new zl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Pu extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bn=new U,Zn=new U,$a=new U,Kn=new U,ss=new U,rs=new U,Pc=new U,Qa=new U,ja=new U,eo=new U,to=new xt,no=new xt,io=new xt;class bi{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Zn.subVectors(n,t),$a.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(Zn),l=bn.dot($a),c=Zn.dot(Zn),h=Zn.dot($a),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return to.setScalar(0),no.setScalar(0),io.setScalar(0),to.fromBufferAttribute(e,t),no.fromBufferAttribute(e,n),io.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(to,r.x),a.addScaledVector(no,r.y),a.addScaledVector(io,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Zn.subVectors(e,t),bn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ss.subVectors(s,n),rs.subVectors(r,n),Qa.subVectors(e,n);const l=ss.dot(Qa),c=rs.dot(Qa);if(l<=0&&c<=0)return t.copy(n);ja.subVectors(e,s);const h=ss.dot(ja),f=rs.dot(ja);if(h>=0&&f<=h)return t.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ss,a);eo.subVectors(e,r);const u=ss.dot(eo),p=rs.dot(eo);if(p>=0&&u<=p)return t.copy(r);const _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rs,o);const g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return Pc.subVectors(r,s),o=(f-h)/(f-h+(u-p)),t.copy(s).addScaledVector(Pc,o);const m=1/(g+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class hi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ys),Ir.subVectors(this.max,Ys),as.subVectors(e.a,Ys),os.subVectors(e.b,Ys),ls.subVectors(e.c,Ys),!so(hp,as,os,ls,Ir)))return!1;fi.subVectors(os,as),pi.subVectors(ls,os),Ii.subVectors(as,ls);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ii.z,Ii.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ii.z,0,-Ii.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ii.y,Ii.x,0];return so(t,as,os,ls,Ir)?(Nr.crossVectors(fi,pi),t=[Nr.x,Nr.y,Nr.z],so(t,as,os,ls,Ir)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Jn=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,Dr=new hi,as=new U,os=new U,ls=new U,fi=new U,pi=new U,Ii=new U,Ys=new U,Ir=new U,Nr=new U,Ni=new U,hp=[1,0,0,0,1,0,0,0,1];function so(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Tt=new U,Ur=new re;let up=0;class Yt extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?Ol(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Au(e,this.array)}}class Lu extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Du extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const dp=new hi,qs=new U,ro=new U;class br{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);const t=qs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(ro)),this.expandByPoint(qs.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fp=0;const gn=new Ye,ao=new sn,cs=new U,on=new hi,Zs=new hi,In=new U,Or=new U,Fr=new U;class Ft extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?Du:Lu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,on.min),Fr.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Or),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Or.addVectors(on.min,Zs.min),Fr.addVectors(on.max,Zs.max),on.expandByPoint(Or),on.expandByPoint(Fr)):(on.expandByPoint(Zs.min),on.expandByPoint(Zs.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)In.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(e,c),In.add(cs)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;const h=new U,f=new U,d=new U,u=new re,p=new re,_=new re,g=new U,m=new U;function v(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),f.sub(h),d.sub(h),p.sub(u),_.sub(u);const L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(L),o[P].add(g),o[R].add(g),o[N].add(g),l[P].add(m),l[R].add(m),l[N].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,R=b.length;P<R;++P){const N=b[P],L=N.start,C=N.count;for(let D=L,k=Math.min(e.count,L+C);D<k;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new U,T=new U,w=new U,x=new U;function y(P){w.fromBufferAttribute(s,P),x.copy(w);const R=o[P];S.copy(R),S.sub(w.multiplyScalar(w.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),T.crossVectors(x,R);const L=T.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,L)}for(let P=0,R=n.count;P<R;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let d=0,u=e.count;d<u;d+=3){const p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let u=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new Yt(d,h,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oo=new U,pp=new U,mp=new We;class yi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=oo.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mp.getNormalMatrix(e),s=this.coplanarPoint(oo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gp=0;class wr extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=or,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const $n=new U,lo=new U,kr=new U,zr=new U;class gr{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lo.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(lo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(kr),o=zr.dot(this.direction),l=-zr.dot(kr),c=zr.lengthSq(),h=Math.abs(1-a*a);let f,d,u,p;if(h>0)if(f=a*l-o,d=a*o-l,p=r*h,f>=0)if(d>=-p)if(d<=p){const _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lo).addScaledVector(kr,d),u}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,b=n.z-a.z,S=Math.abs(l),T=Math.abs(c),w=Math.abs(h);let x,y,P,R,N,L,C,D,k,W,z,Z;if(S>=T&&S>=w?(P=l,L=f,k=p,Z=m,l>=0?(x=c,y=h,R=d,N=u,C=_,D=g,W=v,z=b):(x=h,y=c,R=u,N=d,C=g,D=_,W=b,z=v)):T>=w?(P=c,L=d,k=_,Z=v,c>=0?(x=h,y=l,R=u,N=f,C=g,D=p,W=b,z=m):(x=l,y=h,R=f,N=u,C=p,D=g,W=m,z=b)):(P=h,L=u,k=g,Z=b,h>=0?(x=l,y=c,R=f,N=d,C=p,D=_,W=m,z=v):(x=c,y=l,R=d,N=f,C=_,D=p,W=v,z=m)),P===0)return null;const X=x/P,$=y/P,ae=1/P,_e=R-X*L,j=N-$*L,B=C-X*k,se=D-$*k,Me=W-X*Z,De=z-$*Z,le=Me*se-De*B,Pe=_e*De-j*Me,dt=B*j-se*_e;if(s){if(le<0||Pe<0||dt<0)return null}else if((le<0||Pe<0||dt<0)&&(le>0||Pe>0||dt>0))return null;const Ue=le+Pe+dt;if(Ue===0)return null;const Xe=ae*(le*L+Pe*k+dt*Z);return(Ue>0?Xe<0:Xe>0)?null:this.at(Xe/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pn extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lc=new Ye,Ui=new gr,Br=new br,Dc=new U,Hr=new U,Gr=new U,Vr=new U,Ic=new U,Nc=new U,Uc=new U,Wr=new re,Xr=new re,Yr=new re,co=new xt,qr=new xt,Oc=new U,Zr=new U;class rt extends sn{constructor(e=new Ft,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){qr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const f=l[c];f!==0&&(co.fromBufferAttribute(a[c],t),o?qr.addScaledVector(co,f):qr.addScaledVector(co.sub(n),f))}n.add(qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(Br.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Br,Dc)===null||Ui.origin.distanceToSquared(Dc)>(e.far-e.near)**2))&&(Lc.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,T=b;S<T;S+=3){const w=o.getX(S),x=o.getX(S+1),y=o.getX(S+2);s=Kr(this,m,e,n,c,h,f,w,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){const v=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=Kr(this,a,e,n,c,h,f,v,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,T=b;S<T;S+=3){const w=S,x=S+1,y=S+2;s=Kr(this,m,e,n,c,h,f,w,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){const v=g,b=g+1,S=g+2;s=Kr(this,a,e,n,c,h,f,v,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function xp(i,e,t,n,s,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Wi,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:i}}function Kr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Hr),i.getVertexAttribute("position",l,Gr),i.getVertexAttribute("position",c,Vr);const h=xp(i,e,t,n,Hr,Gr,Vr,Oc);if(h){const f=new U;bi.getBarycoord(Oc,Hr,Gr,Vr,f),s&&(i.getVertexAttribute("uv",o,Wr),i.getVertexAttribute("uv",l,Xr),i.getVertexAttribute("uv",c,Yr),h.uv=new re().addScaledVector(Wr,f.x).addScaledVector(Xr,f.y).addScaledVector(Yr,f.z)),r&&(i.getVertexAttribute("uv1",o,Wr),i.getVertexAttribute("uv1",l,Xr),i.getVertexAttribute("uv1",c,Yr),h.uv1=new re().addScaledVector(Wr,f.x).addScaledVector(Xr,f.y).addScaledVector(Yr,f.z)),a&&(i.getVertexAttribute("normal",o,Ic),i.getVertexAttribute("normal",l,Nc),i.getVertexAttribute("normal",c,Uc),h.normal=new U().addScaledVector(Ic,f.x).addScaledVector(Nc,f.y).addScaledVector(Uc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new U,materialIndex:0};bi.getNormal(Hr,Gr,Vr,d.normal),h.face=d,h.barycoord=f}return h}class Iu extends Bt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,h=yt,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fc extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const hs=new Ye,kc=new Ye,Jr=[],zc=new hi,_p=new Ye,Ks=new rt,Js=new br;class Nu extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_p)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),zc.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(zc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Js.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),kc.multiplyMatrices(n,hs),Ks.matrixWorld=kc,Ks.raycast(e,Jr);for(let a=0,o=Jr.length;a<o;a++){const l=Jr[a];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Iu(new Float32Array(s*this.count),s,this.count,Ll,dn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Oi=new br,vp=new re(.5,.5),$r=new U;class xr{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],b=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,m-p,T-v).normalize(),s[1].setComponents(c+a,u+h,m+p,T+v).normalize(),s[2].setComponents(c+o,u+f,m+_,T+b).normalize(),s[3].setComponents(c-o,u-f,m-_,T-b).normalize(),n)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(c-l,u-d,m-g,T-S).normalize();else if(s[4].setComponents(c-l,u-d,m-g,T-S).normalize(),t===Cn)s[5].setComponents(c+l,u+d,m+g,T+S).normalize();else if(t===mr)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);const t=vp.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if($r.x=s.normal.x>0?e.max.x:e.min.x,$r.y=s.normal.y>0?e.max.y:e.min.y,$r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bc=new Ye;class Bl{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xr),n[s].setFromProjectionMatrix(Bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Bl().copy(this)}}class Uu extends Bt{constructor(e=[],t=Ai,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mp extends Bt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ps extends Bt{constructor(e,t,n=Gn,s,r,a,o=yt,l=yt,c,h=ci,f=1){if(h!==ci&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ou extends Ps{constructor(e,t=Gn,n=Ai,s,r,a=yt,o=yt,l,c=ci){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Fu extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Lt extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,u=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2));function p(_,g,m,v,b,S,T,w,x,y,P){const R=S/x,N=T/y,L=S/2,C=T/2,D=w/2,k=x+1,W=y+1;let z=0,Z=0;const X=new U;for(let $=0;$<W;$++){const ae=$*N-C;for(let _e=0;_e<k;_e++){const j=_e*R-L;X[_]=j*v,X[g]=ae*b,X[m]=D,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(_e/x),f.push(1-$/y),z+=1}}for(let $=0;$<y;$++)for(let ae=0;ae<x;ae++){const _e=d+ae+k*$,j=d+ae+k*($+1),B=d+(ae+1)+k*($+1),se=d+(ae+1)+k*$;l.push(_e,j,se),l.push(j,B,se),Z+=6}o.addGroup(u,Z,P),u+=Z,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fs extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new U,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const u=n+f/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wn extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let p=0;const _=[],g=n/2;let m=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(u,2));function v(){const S=new U,T=new U;let w=0;const x=(t-e)/n;for(let y=0;y<=r;y++){const P=[],R=y/r,N=R*(t-e)+e;for(let L=0;L<=s;L++){const C=L/s,D=C*l+o,k=Math.sin(D),W=Math.cos(D);T.x=N*k,T.y=-R*n+g,T.z=N*W,f.push(T.x,T.y,T.z),S.set(k,x,W).normalize(),d.push(S.x,S.y,S.z),u.push(C,1-R),P.push(p++)}_.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){const R=_[P][y],N=_[P+1][y],L=_[P+1][y+1],C=_[P][y+1];(e>0||P!==0)&&(h.push(R,N,C),w+=3),(t>0||P!==r-1)&&(h.push(N,L,C),w+=3)}c.addGroup(m,w,0),m+=w}function b(S){const T=p,w=new re,x=new U;let y=0;const P=S===!0?e:t,R=S===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*R,0),d.push(0,R,0),u.push(.5,.5),p++;const N=p;for(let L=0;L<=s;L++){const D=L/s*l+o,k=Math.cos(D),W=Math.sin(D);x.x=P*W,x.y=g*R,x.z=P*k,f.push(x.x,x.y,x.z),d.push(0,R,0),w.x=k*.5+.5,w.y=W*.5*R+.5,u.push(w.x,w.y),p++}for(let L=0;L<s;L++){const C=T+L,D=N+L;S===!0?h.push(D,D+1,C):h.push(D+1,D,C),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],a=[],o=new U,l=new Ye;for(let u=0;u<=e;u++){const p=u/e;s[u]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Ze(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Ze(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Hl extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sp extends Hl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Hc=new U,Gc=new U,ho=new Gl,uo=new Gl,fo=new Gl;class ku extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gc.subVectors(s[0],s[1]).add(s[0]),c=Gc);const f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),ho.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,_,g),uo.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,_,g),fo.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(ho.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),uo.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),fo.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(ho.calc(l),uo.calc(l),fo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function yp(i,e){const t=1-i;return t*t*e}function Ep(i,e){return 2*(1-i)*i*e}function bp(i,e){return i*i*e}function hr(i,e,t,n){return yp(i,e)+Ep(i,t)+bp(i,n)}function wp(i,e){const t=1-i;return t*t*t*e}function Tp(i,e){const t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Rp(i,e){return i*i*i*e}function ur(i,e,t,n,s){return wp(i,e)+Tp(i,t)+Ap(i,n)+Rp(i,s)}class zu extends Xn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cp extends Xn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y),ur(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bu extends Xn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pp extends Xn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hu extends Xn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gu extends Xn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y),hr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vu extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Vc(o,l.x,c.x,h.x,f.x),Vc(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new re().fromArray(s))}return this}}var Ta=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:ku,CubicBezierCurve:zu,CubicBezierCurve3:Cp,EllipseCurve:Hl,LineCurve:Bu,LineCurve3:Pp,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:Gu,SplineCurve:Vu});class Lp extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ta[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Wc extends Lp{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Bu(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Hu(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new zu(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Vu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Hl(e,t,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ks extends Wc{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Wc().fromJSON(s))}return this}}function Dp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Wu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Fp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){const u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return _r(r,a,t,o,l,c,0),a}function Wu(i,e,t,n,s){let r;if(s===Zp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Xc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Xc(a/n|0,i[a],i[a+1],r);return r&&Ls(r,r.next)&&(Mr(r),r=r.next),r}function qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||_t(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _r(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Gp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Np(i,n,s,r):Ip(i)){e.push(l.i,i.i,c.i),Mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Up(qi(i),e),_r(i,e,t,n,s,r,2)):a===2&&Op(i,e,t,n,s,r):_r(qi(i),e,t,n,s,r,1);break}}}function Ip(i){const e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&tr(s,o,r,l,a,c,p.x,p.y)&&_t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Np(i,e,t,n){const s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,f,d),_=Math.max(o,l,c),g=Math.max(h,f,d),m=pl(u,p,e,t,n),v=pl(_,g,e,t,n);let b=i.prevZ,S=i.nextZ;for(;b&&b.z>=m&&S&&S.z<=v;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&tr(o,h,l,f,c,d,b.x,b.y)&&_t(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=u&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&tr(o,h,l,f,c,d,S.x,S.y)&&_t(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=m;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&tr(o,h,l,f,c,d,b.x,b.y)&&_t(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&tr(o,h,l,f,c,d,S.x,S.y)&&_t(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Up(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ls(n,s)&&Yu(n,t,t.next,s)&&vr(n,s)&&vr(s,n)&&(e.push(n.i,t.i,s.i),Mr(t),Mr(t.next),t=i=s),t=t.next}while(t!==i);return qi(t)}function Op(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xp(a,o)){let l=qu(a,o);a=qi(a,a.next),l=qi(l,l.next),_r(a,e,t,n,s,r,0),_r(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fp(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Wu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wp(c))}s.sort(kp);for(let r=0;r<s.length;r++)t=zp(s[r],t);return t}function kp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function zp(i,e){const t=Bp(i,e);if(!t)return e;const n=qu(t,i);return qi(n,n.next),qi(t,t.next)}function Bp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ls(i,t))return t;do{if(Ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Xu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);vr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Hp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Hp(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function Gp(i,e,t,n){let s=i;do s.z===0&&(s.z=pl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function pl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function tr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Xu(i,e,t,n,s,r,a,o)}function Xp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yp(i,e)&&(vr(i,e)&&vr(e,i)&&qp(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||Ls(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ls(i,e){return i.x===e.x&&i.y===e.y}function Yu(i,e,t,n){const s=jr(_t(i,e,t)),r=jr(_t(i,e,n)),a=jr(_t(t,n,i)),o=jr(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&Qr(i,t,e)||r===0&&Qr(i,n,e)||a===0&&Qr(t,i,n)||o===0&&Qr(t,e,n))}function Qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jr(i){return i>0?1:i<0?-1:0}function Yp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vr(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function qp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qu(i,e){const t=ml(i.i,i.x,i.y),n=ml(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xc(i,e,t,n){const s=ml(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ml(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Kp{static triangulate(e,t,n=2){return Dp(e,t,n)}}class si{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return si.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Yc(e),qc(n,e);let a=e.length;t.forEach(Yc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,qc(n,t[l]);const o=Kp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Yc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Tr extends Ft{constructor(e=new ks([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Jp;let b,S=!1,T,w,x,y;if(m){b=m.getSpacedPoints(h),S=!0,d=!1;const ee=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,ee),w=new U,x=new U,y=new U}d||(g=0,u=0,p=0,_=0);const P=o.extractPoints(c);let R=P.shape;const N=P.holes;!si.isClockWise(R)&&(R=R.reverse());for(let ee=0,de=N.length;ee<de;ee++){const ce=N[ee];si.isClockWise(ce)&&(N[ee]=ce.reverse())}function C(ee){const ce=10000000000000001e-36;let we=ee[0];for(let xe=1;xe<=ee.length;xe++){const Ve=xe%ee.length,Ie=ee[Ve],$e=Ie.x-we.x,et=Ie.y-we.y,lt=$e*$e+et*et,F=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(we.x),Math.abs(we.y)),bt=ce*F*F;if(lt<=bt){ee.splice(Ve,1),xe--;continue}we=Ie}}C(R),N.forEach(C);const D=N.length,k=R;for(let ee=0;ee<D;ee++){const de=N[ee];R=R.concat(de)}function W(ee,de,ce){return de||ot("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,ce)}const z=R.length;function Z(ee,de,ce){let we,xe,Ve;const Ie=ee.x-de.x,$e=ee.y-de.y,et=ce.x-ee.x,lt=ce.y-ee.y,F=Ie*Ie+$e*$e,bt=Ie*lt-$e*et;if(Math.abs(bt)>Number.EPSILON){const Qe=Math.sqrt(F),ft=Math.sqrt(et*et+lt*lt),he=de.x-$e/Qe,Mt=de.y+Ie/Qe,ke=ce.x-lt/ft,He=ce.y+et/ft,A=((ke-he)*lt-(He-Mt)*et)/(Ie*lt-$e*et);we=he+Ie*A-ee.x,xe=Mt+$e*A-ee.y;const M=we*we+xe*xe;if(M<=2)return new re(we,xe);Ve=Math.sqrt(M/2)}else{let Qe=!1;Ie>Number.EPSILON?et>Number.EPSILON&&(Qe=!0):Ie<-Number.EPSILON?et<-Number.EPSILON&&(Qe=!0):Math.sign($e)===Math.sign(lt)&&(Qe=!0),Qe?(we=-$e,xe=Ie,Ve=Math.sqrt(F)):(we=Ie,xe=$e,Ve=Math.sqrt(F/2))}return new re(we/Ve,xe/Ve)}const X=[];for(let ee=0,de=k.length,ce=de-1,we=ee+1;ee<de;ee++,ce++,we++)ce===de&&(ce=0),we===de&&(we=0),X[ee]=Z(k[ee],k[ce],k[we]);const $=[];let ae,_e=X.concat();for(let ee=0,de=D;ee<de;ee++){const ce=N[ee];ae=[];for(let we=0,xe=ce.length,Ve=xe-1,Ie=we+1;we<xe;we++,Ve++,Ie++)Ve===xe&&(Ve=0),Ie===xe&&(Ie=0),ae[we]=Z(ce[we],ce[Ve],ce[Ie]);$.push(ae),_e=_e.concat(ae)}let j;if(g===0)j=si.triangulateShape(k,N);else{const ee=[],de=[];for(let ce=0;ce<g;ce++){const we=ce/g,xe=u*Math.cos(we*Math.PI/2),Ve=p*Math.sin(we*Math.PI/2)+_;for(let Ie=0,$e=k.length;Ie<$e;Ie++){const et=W(k[Ie],X[Ie],Ve);Pe(et.x,et.y,-xe),we===0&&ee.push(et)}for(let Ie=0,$e=D;Ie<$e;Ie++){const et=N[Ie];ae=$[Ie];const lt=[];for(let F=0,bt=et.length;F<bt;F++){const Qe=W(et[F],ae[F],Ve);Pe(Qe.x,Qe.y,-xe),we===0&&lt.push(Qe)}we===0&&de.push(lt)}}j=si.triangulateShape(ee,de)}const B=j.length,se=p+_;for(let ee=0;ee<z;ee++){const de=d?W(R[ee],_e[ee],se):R[ee];S?(x.copy(T.normals[0]).multiplyScalar(de.x),w.copy(T.binormals[0]).multiplyScalar(de.y),y.copy(b[0]).add(x).add(w),Pe(y.x,y.y,y.z)):Pe(de.x,de.y,0)}for(let ee=1;ee<=h;ee++)for(let de=0;de<z;de++){const ce=d?W(R[de],_e[de],se):R[de];S?(x.copy(T.normals[ee]).multiplyScalar(ce.x),w.copy(T.binormals[ee]).multiplyScalar(ce.y),y.copy(b[ee]).add(x).add(w),Pe(y.x,y.y,y.z)):Pe(ce.x,ce.y,f/h*ee)}for(let ee=g-1;ee>=0;ee--){const de=ee/g,ce=u*Math.cos(de*Math.PI/2),we=p*Math.sin(de*Math.PI/2)+_;for(let xe=0,Ve=k.length;xe<Ve;xe++){const Ie=W(k[xe],X[xe],we);Pe(Ie.x,Ie.y,f+ce)}for(let xe=0,Ve=N.length;xe<Ve;xe++){const Ie=N[xe];ae=$[xe];for(let $e=0,et=Ie.length;$e<et;$e++){const lt=W(Ie[$e],ae[$e],we);S?Pe(lt.x,lt.y+b[h-1].y,b[h-1].x+ce):Pe(lt.x,lt.y,f+ce)}}}Me(),De();function Me(){const ee=s.length/3;if(d){let de=0,ce=z*de;for(let we=0;we<B;we++){const xe=j[we];dt(xe[2]+ce,xe[1]+ce,xe[0]+ce)}de=h+g*2,ce=z*de;for(let we=0;we<B;we++){const xe=j[we];dt(xe[0]+ce,xe[1]+ce,xe[2]+ce)}}else{for(let de=0;de<B;de++){const ce=j[de];dt(ce[2],ce[1],ce[0])}for(let de=0;de<B;de++){const ce=j[de];dt(ce[0]+z*h,ce[1]+z*h,ce[2]+z*h)}}n.addGroup(ee,s.length/3-ee,0)}function De(){const ee=s.length/3;let de=0;le(k,de),de+=k.length;for(let ce=0,we=N.length;ce<we;ce++){const xe=N[ce];le(xe,de),de+=xe.length}n.addGroup(ee,s.length/3-ee,1)}function le(ee,de){let ce=ee.length;for(;--ce>=0;){const we=ce;let xe=ce-1;xe<0&&(xe=ee.length-1);for(let Ve=0,Ie=h+g*2;Ve<Ie;Ve++){const $e=z*Ve,et=z*(Ve+1),lt=de+we+$e,F=de+xe+$e,bt=de+xe+et,Qe=de+we+et;Ue(lt,F,bt,Qe)}}}function Pe(ee,de,ce){l.push(ee),l.push(de),l.push(ce)}function dt(ee,de,ce){Xe(ee),Xe(de),Xe(ce);const we=s.length/3,xe=v.generateTopUV(n,s,we-3,we-2,we-1);st(xe[0]),st(xe[1]),st(xe[2])}function Ue(ee,de,ce,we){Xe(ee),Xe(de),Xe(we),Xe(de),Xe(ce),Xe(we);const xe=s.length/3,Ve=v.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);st(Ve[0]),st(Ve[1]),st(Ve[3]),st(Ve[1]),st(Ve[2]),st(Ve[3])}function Xe(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function st(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $p(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ta[s.type]().fromJSON(s)),new Tr(n,e.options)}}const Jp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-f),new re(d,1-p),new re(_,1-m)]:[new re(o,1-l),new re(h,1-f),new re(u,1-p),new re(g,1-m)]}};function $p(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Vl extends Ft{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,f=new U,d=new re,u=new U,p=new U,_=new U;let g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-g,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(p)}for(let v=0;v<=t;v++){const b=n+v*h*s,S=Math.sin(b),T=Math.cos(b);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*S,f.y=e[w].y,f.z=e[w].x*T,a.push(f.x,f.y,f.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);const x=l[3*w+0]*S,y=l[3*w+1],P=l[3*w+0]*T;c.push(x,y,P)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){const S=b+v*e.length,T=S,w=S+e.length,x=S+e.length+1,y=S+1;r.push(T,w,y),r.push(x,y,w)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.points,e.segments,e.phiStart,e.phiLength)}}class zt extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const v=m*d-a;for(let b=0;b<c;b++){const S=b*f-r;p.push(S,-v,0),_.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const b=v+c*m,S=v+c*(m+1),T=v+1+c*(m+1),w=v+1+c*m;u.push(b,S,w),u.push(S,T,w)}this.setIndex(u),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Sr extends Ft{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=e;const d=(t-e)/s,u=new U,p=new re;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const m=r+g/n*a;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,h.push(p.x,p.y)}f+=d}for(let _=0;_<s;_++){const g=_*(n+1);for(let m=0;m<n;m++){const v=m+g,b=v,S=v+n+1,T=v+n+2,w=v+1;o.push(b,S,w),o.push(S,T,w)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wl extends Ft{constructor(e=new ks([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(a,2));function c(h){const f=s.length/3,d=h.extractPoints(t);let u=d.shape;const p=d.holes;si.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=p.length;g<m;g++){const v=p[g];si.isClockWise(v)===!0&&(p[g]=v.reverse())}const _=si.triangulateShape(u,p);for(let g=0,m=p.length;g<m;g++){const v=p[g];u=u.concat(v)}for(let g=0,m=u.length;g<m;g++){const v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){const v=_[g],b=v[0]+f,S=v[1]+f,T=v[2]+f;n.push(b,S,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Qp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Wl(n,e.curveSegments)}}function Qp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Xl extends Ft{constructor(e=new Gu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new re;let h=new U;const f=[],d=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(u,2));function _(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),v(),m()}function g(b){h=e.getPointAt(b/t,h);const S=a.normals[b],T=a.binormals[b];for(let w=0;w<=s;w++){const x=w/s*Math.PI*2,y=Math.sin(x),P=-Math.cos(x);l.x=P*S.x+y*T.x,l.y=P*S.y+y*T.y,l.z=P*S.z+y*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let S=1;S<=s;S++){const T=(s+1)*(b-1)+(S-1),w=(s+1)*b+(S-1),x=(s+1)*b+S,y=(s+1)*(b-1)+S;p.push(T,w,y),p.push(w,x,y)}}function v(){for(let b=0;b<=t;b++)for(let S=0;S<=s;S++)c.x=b/t,c.y=S/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xl(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Zc(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=Ds(i[t]);for(const s in n)e[s]=n[s]}return e}function Zc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const em={clone:Ds,merge:Zt};var tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class im extends Zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vn extends wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ht extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sm extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rm extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ku extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const po=new Ye,Kc=new U,Jc=new U;class Ju{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kc),Jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(po,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ea=new U,ta=new ji,Nn=new U;class $u extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ea,ta,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Nn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const mi=new U,$c=new re,Qc=new re;class hn extends $u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Qc),t.subVectors(Qc,$c)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class am extends Ju{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class om extends Ku{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new am}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Qu extends $u{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lm extends Ju{constructor(){super(new Qu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mo extends Ku{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new lm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const us=-90,ds=1;class Yl extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(us,ds,e,t);s.layers=this.layers,this.add(s);const r=new hn(us,ds,e,t);r.layers=this.layers,this.add(r);const a=new hn(us,ds,e,t);a.layers=this.layers,this.add(a);const o=new hn(us,ds,e,t);o.layers=this.layers,this.add(o);const l=new hn(us,ds,e,t);l.layers=this.layers,this.add(l);const c=new hn(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class cm extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const jc=new Ye;class ju{constructor(e,t,n=0,s=1/0){this.ray=new gr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(e,t=!0,n=[]){return gl(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gl(e[s],this,n,t);return n.sort(eh),n}}function eh(i,e){return i.distance-e.distance}function gl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)gl(r[a],e,t,!0)}}function th(i,e,t,n){const s=hm(n);switch(t){case vu:return i*e;case Ll:return i*e/s.components*s.byteLength;case Dl:return i*e/s.components*s.byteLength;case Yi:return i*e*2/s.components*s.byteLength;case Il:return i*e*2/s.components*s.byteLength;case Mu:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Nl:return i*e*4/s.components*s.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:case Bo:return Math.max(i,16)*Math.max(e,8)/4;case Fo:case zo:return Math.max(i,8)*Math.max(e,8)/2;case Ho:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ma:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(i){switch(i){case un:case mu:return{byteLength:1,components:1};case pr:case gu:case Vn:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case Gn:case Rl:case dn:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ed(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function um(i){const e=new WeakMap;function t(l,c){const h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){const f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){const _=d[u],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){const g=d[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ANISOTROPY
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#endif`,c0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ug=`varying vec2 vUv;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,kg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:_m,aomap_pars_fragment:vm,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:ym,beginnormal_vertex:Em,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Im,color_vertex:Nm,common:Um,defaultnormal_vertex:Om,displacementmap_pars_vertex:Fm,displacementmap_vertex:km,emissivemap_fragment:zm,emissivemap_pars_fragment:Bm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Vm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:i0,envmap_vertex:qm,fog_vertex:Zm,fog_pars_vertex:Km,fog_fragment:Jm,fog_pars_fragment:$m,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:jm,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:a0,lights_phong_pars_fragment:o0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:d0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:_0,map_pars_fragment:v0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:E0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:I0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:B0,premultiplied_alpha_fragment:H0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Z0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:Q0,skinning_vertex:j0,skinnormal_vertex:eg,specularmap_fragment:tg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:dg,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:_g,distance_vert:vg,distance_frag:Mg,equirect_vert:Sg,equirect_frag:yg,linedashed_vert:Eg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Pg,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ig,meshphong_frag:Ng,meshphysical_vert:Ug,meshphysical_frag:Og,meshtoon_vert:Fg,meshtoon_frag:kg,points_vert:zg,points_frag:Bg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Vg,sprite_frag:Wg};class ql extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Ss});r.uniforms.tEquirect.value=t;const a=new rt(s,r),o=t.minFilter;return t.minFilter===As&&(t.minFilter=tn),new Yl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class td{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yl(1,10,null),this._boxMesh=new rt(new Lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ai||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Aa(i,e,t){return new ql(i,{minFilter:As,generateMipmaps:e,type:Vn,colorSpace:ya,depthBuffer:t})}function zs(i,e,t){return new Zi({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Qt,blending:Ss,depthTest:!1,depthWrite:!1})}function nh(i){return zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ih(i){return zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Xg=256,sh=256,Yg=512;class qg{constructor(e){this._cubeMapGenerator=new td(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wa(6/r),16),Xg),o=Math.min(2*a,sh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Aa(a,!1,!1),n.texture.minFilter=tn);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zg());const d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ai||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wa(s),sh),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Aa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Zg(){return zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ee={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},On={basic:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Zt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Zt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Zt([Ee.points,Ee.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Zt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Zt([Ee.common,Ee.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Zt([Ee.sprite,Ee.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Zt([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Zt([Ee.lights,Ee.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};On.physical={uniforms:Zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const na={r:0,b:0,g:0},Kg=new Ye,nd=new We;nd.set(-1,0,0,0,1,0,0,0,1);function Jg(i,e,t,n,s,r){const a=new Ne(0);let o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const x=w.mapping;(x===Ai||x===Xi||x===ha||x===ua)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=e.get(w)}return w}function g(T){const w=T.background;let x=u.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(T,x));const y=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==y){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new qg(i)),x.renderTarget=p.fromTexture(w,y,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(T){let w=!1;const x=_(T);x===null?b(a,o):x&&x.isColor&&(b(x,1),w=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){const x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new rt(new Lt(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:Ds(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nd),c.material.toneMapped=it.getTransfer(x.colorSpace)!==ut,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new rt(new zt(2,2),new Zi({name:"BackgroundMaterial",uniforms:Ds(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,w){T.getRGB(na,Zu(i)),t.buffers.color.setClear(na.r,na.g,na.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:m,addToRenderList:v,dispose:S}}function $g(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(N,L,C,D,k){let W=!1;const z=f(N,D,C,L);r!==z&&(r=z,c(r.object)),W=u(N,D,C,k),W&&p(N,D,C,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,S(N,L,C,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,L,C,D){const k=D.wireframe===!0;let W=n[L.id];W===void 0&&(W={},n[L.id]=W);const z=N.isInstancedMesh===!0?N.id:0;let Z=W[z];Z===void 0&&(Z={},W[z]=Z);let X=Z[C.id];X===void 0&&(X={},Z[C.id]=X);let $=X[k];return $===void 0&&($=d(l()),X[k]=$),$}function d(N){const L=[],C=[],D=[];for(let k=0;k<t;k++)L[k]=0,C[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:D,object:N,attributes:{},index:null}}function u(N,L,C,D){const k=r.attributes,W=L.attributes;let z=0;const Z=C.getAttributes();for(const X in Z)if(Z[X].location>=0){const ae=k[X];let _e=W[X];if(_e===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),ae===void 0||ae.attribute!==_e||_e&&ae.data!==_e.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(N,L,C,D){const k={},W=L.attributes;let z=0;const Z=C.getAttributes();for(const X in Z)if(Z[X].location>=0){let ae=W[X];ae===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor));const _e={};_e.attribute=ae,ae&&ae.data&&(_e.data=ae.data),k[X]=_e,z++}r.attributes=k,r.attributesNum=z,r.index=D}function _(){const N=r.newAttributes;for(let L=0,C=N.length;L<C;L++)N[L]=0}function g(N){m(N,0)}function m(N,L){const C=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;C[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),k[N]!==L&&(i.vertexAttribDivisor(N,L),k[N]=L)}function v(){const N=r.newAttributes,L=r.enabledAttributes;for(let C=0,D=L.length;C<D;C++)L[C]!==N[C]&&(i.disableVertexAttribArray(C),L[C]=0)}function b(N,L,C,D,k,W,z){z===!0?i.vertexAttribIPointer(N,L,C,k,W):i.vertexAttribPointer(N,L,C,D,k,W)}function S(N,L,C,D){_();const k=D.attributes,W=C.getAttributes(),z=L.defaultAttributeValues;for(const Z in W){const X=W[Z];if(X.location>=0){let $=k[Z];if($===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){const ae=$.normalized,_e=$.itemSize,j=e.get($);if(j===void 0)continue;const B=j.buffer,se=j.type,Me=j.bytesPerElement,De=se===i.INT||se===i.UNSIGNED_INT||$.gpuType===Rl;if($.isInterleavedBufferAttribute){const le=$.data,Pe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,dt=$.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ue=0;Ue<X.locationSize;Ue++)m(X.location+Ue,le.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)g(X.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Ue=0;Ue<X.locationSize;Ue++)b(X.location+Ue,_e/X.locationSize,se,ae,Pe*Me,(dt+_e/X.locationSize*Ue)*Me,De)}else{if($.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)m(X.location+le,$.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let le=0;le<X.locationSize;le++)g(X.location+le);i.bindBuffer(i.ARRAY_BUFFER,B);for(let le=0;le<X.locationSize;le++)b(X.location+le,_e/X.locationSize,se,ae,_e*Me,_e/X.locationSize*le*Me,De)}}else if(z!==void 0){const ae=z[Z];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(X.location,ae);break;case 3:i.vertexAttrib3fv(X.location,ae);break;case 4:i.vertexAttrib4fv(X.location,ae);break;default:i.vertexAttrib1fv(X.location,ae)}}}}v()}function T(){P();for(const N in n){const L=n[N];for(const C in L){const D=L[C];for(const k in D){const W=D[k];for(const z in W)h(W[z].object),delete W[z];delete D[k]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const L=n[N.id];for(const C in L){const D=L[C];for(const k in D){const W=D[k];for(const z in W)h(W[z].object),delete W[z];delete D[k]}}delete n[N.id]}function x(N){for(const L in n){const C=n[L];for(const D in C){const k=C[D];if(k[N.id]===void 0)continue;const W=k[N.id];for(const z in W)h(W[z].object),delete W[z];delete k[N.id]}}}function y(N){for(const L in n){const C=n[L],D=N.isInstancedMesh===!0?N.id:0,k=C[D];if(k!==void 0){for(const W in k){const z=k[W];for(const Z in z)h(z[Z].object),delete z[Z];delete k[W]}delete C[D],Object.keys(C).length===0&&delete n[L]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Qg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const y=x===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==un&&x!==dn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:w}}function ex(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new yi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){const p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const v=r?0:n,b=v*4;let S=m.clippingState||null;l.value=S,S=h(p,d,b,u);for(let T=0;T!==b;++T)S[T]=t[T];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,p){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=u+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=u;b!==_;++b,S+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const rh=256,tx=3,nx=20,id=256,sd=16,ix=3,sx=new U,rx=new Ne;class yr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new td(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=sx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(rx));const g=new Yl(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rh,wa(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===Xi?this._setSize(e.image.length===0?rh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Aa(e,!1,!1),n=Math.log2(e)-tx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Aa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sd);for(let a=0;a<=n;a++){const o=yr.lodToRoughness(a,n);if(a>n-ix)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(id*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function ax(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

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
	`)}function ox(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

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
	`)}function lx(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function cx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===ha||u===ua)if(e.has(d)){const p=e.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new ql(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,p=u===ha||u===ua,_=u===Ai||u===Xi;if(p||_){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new yr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new yr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,u){return u===ha?d.mapping=Ai:u===ua&&(d.mapping=Xi),d}function l(d){let u=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){const u=d.target;u.removeEventListener("dispose",c);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(d){const u=d.target;u.removeEventListener("dispose",h);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Pn("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const g in _)e.update(_[g],i.ARRAY_BUFFER)}function f(p){const _=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const v=_!==null?_.count:g.count-1,b=g.count>=65535?Du:Lu,S=new b(Math.ceil(v/3)*6,1),T=S.array;if(_!==null){const x=_.array;m=_.version;for(let y=0,P=0;y<v;y+=3){const R=x[y+0],N=x[y+1],L=x[y+2];T[P++]=R,T[P++]=N,T[P++]=N,T[P++]=L,T[P++]=L,T[P++]=R}}else{m=g.version;for(let x=0,y=0;x<v;x+=3){const P=x+0,R=x+1,N=x+2;T[y++]=P,T[y++]=R,T[y++]=R,T[y++]=N,T[y++]=N,T[y++]=P}}S.version=m;const w=r.get(p);w&&e.remove(w),r.set(p,S)}function d(p){const _=r.get(p);if(_){const g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function u(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function dx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let g=0;g<u;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function px(i,e,t){const n=new WeakMap,s=new xt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();const u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let b=0;u===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let S=o.attributes.position.count*b,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const w=new Float32Array(S*T*4*f),x=new Ru(w,S,T,f);x.type=dn,x.needsUpdate=!0;const y=b*4;for(let R=0;R<f;R++){const N=g[R],L=m[R],C=v[R],D=S*T*4*R;for(let k=0;k<N.count;k++){const W=k*y;u===!0&&(s.fromBufferAttribute(N,k),w[D+W+0]=s.x,w[D+W+1]=s.y,w[D+W+2]=s.z,w[D+W+3]=0),p===!0&&(s.fromBufferAttribute(L,k),w[D+W+4]=s.x,w[D+W+5]=s.y,w[D+W+6]=s.z,w[D+W+7]=0),_===!0&&(s.fromBufferAttribute(C,k),w[D+W+8]=s.x,w[D+W+9]=s.y,w[D+W+10]=s.z,w[D+W+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new re(S,T)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mx(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const gx={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function xx(i,e,t,n,s,r){const a=new Hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ft;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));const f=new im({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new rt(h,f),u=new Qu(-1,1,1,-1,0,1);let p=null,_=null,g=!1,m,v=null,b=[],S=!1,T=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let y=0;y<b.length;y++){const P=b[y];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){b=w,S=b.length>0&&b[0].isRenderPass===!0;const x=a.width,y=a.height;b.length>0&&o===null&&(o=new Hn(x,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(x,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&b.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ps(x,y),r===!0&&(c.format=ni,c.type=Rs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<b.length;R++){const N=b[R];N.setSize&&N.setSize(x,y),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===ai&&b.length===0)return!1;if(v=x,x!==null){const y=x.width,P=x.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ai,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,g=!0;const x=performance.now(),y=(x-T)/1e3;T=x;let P=a,R=o;for(let N=0;N<b.length;N++){const L=b[N];L.enabled!==!1&&(L.render(w,R,P,y),L.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,f.defines={},it.getTransfer(p)===ut&&(f.defines.SRGB_TRANSFER="");const N=gx[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(v),w.render(d,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const rd=new Bt,ad=new Ps(1,1),od=new Ou(1),ld=new Ru,cd=new np,hd=new Uu,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function Bs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Da(i,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _x(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function yx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),It(t,n)}}function Ex(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),It(t,n)}}function bx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),It(t,n)}}function wx(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Cx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Ia(i){return i.version===0&&(i.compareFunction=Eu,i.needsUpdate=!0),i}function Ix(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ia(ad):r=rd,t.setTexture2D(e||r,s)}function Nx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cd,s)}function Ux(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ia(od):r=hd,t.setTextureCube(e||r,s)}function Ox(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ld,s)}function Fx(i){switch(i){case 5126:return _x;case 35664:return vx;case 35665:return Mx;case 35666:return Sx;case 35674:return yx;case 35675:return Ex;case 35676:return bx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Ox}}function kx(i,e){i.uniform1fv(this.addr,e)}function zx(i,e){const t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Bx(i,e){const t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Hx(i,e){const t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Gx(i,e){const t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vx(i,e){const t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wx(i,e){const t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xx(i,e){i.uniform1iv(this.addr,e)}function Yx(i,e){i.uniform2iv(this.addr,e)}function qx(i,e){i.uniform3iv(this.addr,e)}function Zx(i,e){i.uniform4iv(this.addr,e)}function Kx(i,e){i.uniform1uiv(this.addr,e)}function Jx(i,e){i.uniform2uiv(this.addr,e)}function $x(i,e){i.uniform3uiv(this.addr,e)}function Qx(i,e){i.uniform4uiv(this.addr,e)}function jx(i,e,t){const n=this.cache,s=e.length,r=Da(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ia(ad):a=rd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function e_(i,e,t){const n=this.cache,s=e.length,r=Da(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cd,r[a])}function t_(i,e,t){const n=this.cache,s=e.length,r=Da(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ia(od):a=hd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function n_(i,e,t){const n=this.cache,s=e.length,r=Da(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ld,r[a])}function i_(i){switch(i){case 5126:return kx;case 35664:return zx;case 35665:return Bx;case 35666:return Hx;case 35674:return Gx;case 35675:return Vx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return Yx;case 35668:case 35672:return qx;case 35669:case 35673:return Zx;case 5125:return Kx;case 36294:return Jx;case 36295:return $x;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}class s_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fx(t.type)}}class r_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i_(t.type)}}class a_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const go=/(\w+)(\])?(\[|\.)?/g;function uh(i,e){i.seq.push(e),i.map[e.id]=e}function o_(i,e,t){const n=i.name,s=n.length;for(go.lastIndex=0;;){const r=go.exec(n),a=go.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uh(t,c===void 0?new s_(o,i,e):new r_(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new a_(o),uh(t,f)),t=f}}}class ga{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);o_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function dh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const l_=37297;let c_=0;function h_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const fh=new We;function u_(i){it._getMatrix(fh,it.workingColorSpace,i);const e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ph(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),o)}else return r}function d_(i,e){const t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const f_={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[fu]:"AgX",[Al]:"Neutral",[du]:"Custom"};function p_(i,e){const t=f_[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ia=new U;function m_(){it.getLuminanceCoefficients(ia);const i=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function x_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function __(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function nr(i){return i!==""}function mh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(v_,M_)}function M_(i,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xl(t)}const S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(S_,y_)}function y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const E_={[ar]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function b_(i){return E_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const w_={[Xi]:"ENVMAP_MODE_REFRACTION"};function T_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const A_={[ou]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function R_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=b_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=T_(t),f=R_(t),d=g_(t),u=x_(r),p=s.createProgram();let _,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(nr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(nr).join(`
`),g.length>0&&(g+=`
`)):(_=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),g=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Je.tonemapping_pars_fragment:"",t.toneMapping!==ai?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=xl(a),a=mh(a,t),a=gh(a,t),o=xl(o),o=mh(o,t),o=gh(o,t),a=xh(a),o=xh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+_+a,b=m+g+o,S=dh(s,s.VERTEX_SHADER,v),T=dh(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(T)||"",D=N.trim(),k=L.trim(),W=C.trim();let z=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{const X=ph(s,S,"vertex"),$=ph(s,T,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+X+`
`+$)}else D!==""?Ge("WebGLProgram: Program Info Log:",D):(k===""||W==="")&&(Z=!1);Z&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:k,prefix:_},fragmentShader:{log:W,prefix:g}})}s.deleteShader(S),s.deleteShader(T),x=new ga(s,p),y=__(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,l_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}let P_=0;class L_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new D_(e),t.set(e,n)),n}}class D_{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}}function I_(i){return i===Yi||i===Ma||i===Sa}function N_(i,e,t,n,s,r){const a=new kl,o=new L_,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,P,R,N,L){const C=R.fog,D=N.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||k,W),Z=d[x.type];let X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));const $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ae=$!==void 0?$.length:0;let _e=0;D.morphAttributes.position!==void 0&&(_e=1),D.morphAttributes.normal!==void 0&&(_e=2),D.morphAttributes.color!==void 0&&(_e=3);let j,B,se,Me;if(Z){const ye=On[Z];j=ye.vertexShader,B=ye.fragmentShader}else{j=x.vertexShader,B=x.fragmentShader;const ye=o.getVertexShaderStage(x),Ke=o.getFragmentShaderStage(x);o.update(x,ye,Ke),se=ye.id,Me=Ke.id}const De=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Pe=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,Ue=!!x.map,Xe=!!x.matcap,st=!!z,ee=st&&z.isPMREMTexture===!0,de=!!x.aoMap,ce=!!x.lightMap,we=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Ve=!!x.displacementMap,Ie=!!x.emissiveMap,$e=!!x.metalnessMap,et=!!x.roughnessMap,lt=x.anisotropy>0,F=x.clearcoat>0,bt=x.diffuseRoughness>0,Qe=x.dispersion>0,ft=x.retroreflectivity>0,he=x.iridescence>0,Mt=x.sheen>0,ke=x.transmission>0,He=lt&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,te=bt&&!!x.diffuseRoughnessMap,Q=he&&!!x.iridescenceMap,ue=he&&!!x.iridescenceThicknessMap,pe=Mt&&!!x.sheenColorMap,K=Mt&&!!x.sheenRoughnessMap,J=!!x.specularMap,fe=!!x.specularColorMap,Te=!!x.specularIntensityMap,I=ke&&!!x.transmissionMap,q=ke&&!!x.thicknessMap,ne=!!x.gradientMap,oe=!!x.alphaMap,ve=x.alphaTest>0,Se=!!x.alphaHash,ze=!!x.extensions;let ie=ai;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ie=i.toneMapping);const qe=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Le={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:B,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&N.instanceColor!==null,instancingMorph:Pe&&N.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:Xe,envMap:st,envMapMode:st&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?qe.length-1:null,envMapSize:ee?qe[0].width:null,aoMap:de,lightMap:ce,bumpMap:we,normalMap:xe,displacementMap:Ve,emissiveMap:Ie,normalMapObjectSpace:xe&&x.normalMapType===bf,normalMapTangentSpace:xe&&x.normalMapType===fl,packedNormalMap:xe&&x.normalMapType===fl&&I_(x.normalMap.format),metalnessMap:$e,roughnessMap:et,anisotropy:lt,anisotropyMap:He,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:bt,diffuseRoughnessMap:te,dispersion:Qe,retroreflection:ft,iridescence:he,iridescenceMap:Q,iridescenceThicknessMap:ue,sheen:Mt,sheenColorMap:pe,sheenRoughnessMap:K,specularMap:J,specularColorMap:fe,specularIntensityMap:Te,transmission:ke,transmissionMap:I,thicknessMap:q,gradientMap:ne,opaque:x.transparent===!1&&x.blending===or&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:Se,combine:x.combine,mapUv:Ue&&u(x.map.channel),aoMapUv:de&&u(x.aoMap.channel),lightMapUv:ce&&u(x.lightMap.channel),bumpMapUv:we&&u(x.bumpMap.channel),normalMapUv:xe&&u(x.normalMap.channel),displacementMapUv:Ve&&u(x.displacementMap.channel),emissiveMapUv:Ie&&u(x.emissiveMap.channel),metalnessMapUv:$e&&u(x.metalnessMap.channel),roughnessMapUv:et&&u(x.roughnessMap.channel),anisotropyMapUv:He&&u(x.anisotropyMap.channel),clearcoatMapUv:A&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(x.sheenRoughnessMap.channel),specularMapUv:J&&u(x.specularMap.channel),specularColorMapUv:fe&&u(x.specularColorMap.channel),specularIntensityMapUv:Te&&u(x.specularIntensityMap.channel),transmissionMapUv:I&&u(x.transmissionMap.channel),thicknessMapUv:q&&u(x.thicknessMap.channel),alphaMapUv:oe&&u(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xe||lt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ue||oe),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:_e,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fn,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function _(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)y.push(P),y.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const y=d[x.type];let P;if(y){const R=On[y];P=em.clone(R.uniforms)}else P=x.uniforms;return P}function b(x,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new C_(i,y,x,s),c.push(P),h.set(y,P)),P}function S(x){if(--x.usedTimes===0){const y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:w}}function U_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,_,g,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,u,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);const b=o(d,u,p,_,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,u,p,_,g,m){const v=o(d,u,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,u){t.length>1&&t.sort(d||O_),n.length>1&&n.sort(u||vh),s.length>1&&s.sort(u||vh)}function f(){for(let d=e,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function F_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Mh,i.set(n,[a])):s>=r.length?(a=new Mh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function k_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ne};break;case"SpotLight":t={position:new U,direction:new U,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function z_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let B_=0;function H_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G_(i){const e=new k_,t=z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ye,a=new Ye;function o(c){let h=0,f=0,d=0,u=0,p=0,_=0,g=0,m=0,v=0,b=0,S=0,T=0,w=0,x=0,y=0,P=0;c.sort(H_);for(let N=0,L=c.length;N<L;N++){const C=c[N],D=C.color,k=C.intensity,W=C.distance;let z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Yi?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*k,f+=D.g*k,d+=D.b*k;else if(C.isSunLight){const Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=z;const ae=X.getViewportCount();for(let _e=0;_e<ae;_e++)n.sunShadowMatrix[_+_e]=X.getMatrix(_e),n.sunShadowCascade[_+_e]=X._cascadeData[_e];_+=ae,p++}n.sun[u]=Z,u++}else if(C.isDirectionalLight){const Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=C.shadow.matrix,T++}n.directional[g]=Z,g++}else if(C.isSpotLight){const Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(D).multiplyScalar(k),Z.distance=W,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,n.spot[v]=Z;const X=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,X.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[v]=X.matrix,C.castShadow){const $=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=z,x++}v++}else if(C.isRectAreaLight){const Z=e.get(C);Z.color.copy(D).multiplyScalar(k),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=Z,b++}else if(C.isPointLight){const Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){const X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=Z,m++}else if(C.isHemisphereLight){const Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(k),Z.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[S]=Z,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const R=n.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==y)&&(n.sun.length=u,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,R.sunLength=u,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=y,n.version=B_++)}function l(c,h){let f=0,d=0,u=0,p=0,_=0,g=0;const m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){const S=c[v];if(S.isSunLight){const T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),f++}else if(S.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(S.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Sh(i){const e=new G_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function V_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Sh(i),e.set(s,[o])):r>=a.length?(o=new Sh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],q_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],yh=new Ye,$s=new U,xo=new U;function Z_(i,e,t){let n=new xr;const s=new re,r=new re,a=new xt,o=new sm,l=new rm,c={},h=t.maxTextureSize,f={[Wi]:Qt,[Qt]:Wi,[Fn]:Fn},d=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const p=new Ft;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let m=this.type;this.render=function(w,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===ef&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const C=m!==this.type;C&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=w.length;D<k;D++){const W=w[D],z=W.shadow;if(z===void 0){Ge("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===er){if(W.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Hn(s.x,s.y,{format:Yi,type:Vn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Ps(s.x,s.y,dn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else W.isPointLight?(z.map=new ql(s.x),z.map.depthTexture=new Ou(s.x,Gn)):(z.map=new Hn(s.x,s.y),z.map.depthTexture=new Ps(s.x,s.y,Gn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=ci,this.type===ar?(z.map.depthTexture.compareFunction=X?yu:Su,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,y);const ae=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let _e=0;_e<$;_e++){const j=z.getCamera(_e);if(W.isPointLight){const B=z.camera,se=z.matrix,Me=W.distance||B.far;Me!==B.far&&(B.far=Me,B.updateProjectionMatrix()),$s.setFromMatrixPosition(W.matrixWorld),B.position.copy($s),xo.copy(B.position),xo.add(Y_[_e]),B.up.copy(q_[_e]),B.lookAt(xo),B.updateMatrixWorld(),se.makeTranslation(-$s.x,-$s.y,-$s.z),yh.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),z._frustum.setFromProjectionMatrix(yh,B.coordinateSystem,B.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(z.map),i.clear());const B=z.getViewport(_e);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),L.viewport(a)}n=z.getFrustum(_e),S(x,y,j,W,ae,this.type)}z.isPointLightShadow!==!0&&this.type===er&&v(z,y),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,N)};function v(w,x){const y=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Hn(s.x,s.y,{format:Yi,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,y,u,_,null)}function b(w,x,y,P){let R=null;const N=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const L=R.uuid,C=x.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let k=D[C];k===void 0&&(k=R.clone(),D[C]=k,x.addEventListener("dispose",T)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,P===er?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=i.properties.get(R);L.light=y}return R}function S(w,x,y,P,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===er)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const D=e.update(w),k=w.material;if(Array.isArray(k)){const W=D.groups;for(let z=0,Z=W.length;z<Z;z++){const X=W[z],$=k[X.materialIndex];if($&&$.visible){const ae=b(w,$,P,N);w.onBeforeShadow(i,w,x,y,D,ae,X),i.renderBufferDirect(y,null,D,ae,w,X),w.onAfterShadow(i,w,x,y,D,ae,X)}}}else if(k.visible){const W=b(w,k,P,N);w.onBeforeShadow(i,w,x,y,D,W,null),i.renderBufferDirect(y,null,D,W,w,null),w.onAfterShadow(i,w,x,y,D,W,null)}}const C=w.children;for(let D=0,k=C.length;D<k;D++)S(C[D],x,y,P,R,N)}function T(w){w.target.removeEventListener("dispose",T);for(const y in c){const P=c[y],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function K_(i,e){function t(){let I=!1;const q=new xt;let ne=null;const oe=new xt(0,0,0,0);return{setMask:function(ve){ne!==ve&&!I&&(i.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){I=ve},setClear:function(ve,Se,ze,ie,qe){qe===!0&&(ve*=ie,Se*=ie,ze*=ie),q.set(ve,Se,ze,ie),oe.equals(q)===!1&&(i.clearColor(ve,Se,ze,ie),oe.copy(q))},reset:function(){I=!1,ne=null,oe.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,ne=null,oe=null,ve=null;return{setReversed:function(Se){if(q!==Se){const ze=e.get("EXT_clip_control");Se?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),q=Se;const ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return q},setTest:function(Se){Se?le(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(Se){ne!==Se&&!I&&(i.depthMask(Se),ne=Se)},setFunc:function(Se){if(q&&(Se=Uf[Se]),oe!==Se){switch(Se){case Co:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Se}},setLocked:function(Se){I=Se},setClear:function(Se){ve!==Se&&(ve=Se,q&&(Se=1-Se),i.clearDepth(Se))},reset:function(){I=!1,ne=null,oe=null,ve=null,q=!1}}}function s(){let I=!1,q=null,ne=null,oe=null,ve=null,Se=null,ze=null,ie=null,qe=null;return{setTest:function(Le){I||(Le?le(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Le){q!==Le&&!I&&(i.stencilMask(Le),q=Le)},setFunc:function(Le,ye,Ke){(ne!==Le||oe!==ye||ve!==Ke)&&(i.stencilFunc(Le,ye,Ke),ne=Le,oe=ye,ve=Ke)},setOp:function(Le,ye,Ke){(Se!==Le||ze!==ye||ie!==Ke)&&(i.stencilOp(Le,ye,Ke),Se=Le,ze=ye,ie=Ke)},setLocked:function(Le){I=Le},setClear:function(Le){qe!==Le&&(i.clearStencil(Le),qe=Le)},reset:function(){I=!1,q=null,ne=null,oe=null,ve=null,Se=null,ze=null,ie=null,qe=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},f={},d={},u=new WeakMap,p=[],_=null,g=!1,m=null,v=null,b=null,S=null,T=null,w=null,x=null,y=new Ne(0,0,0),P=0,R=!1,N=null,L=null,C=null,D=null,k=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Z=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Z>=2);let $=null,ae={};const _e=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),B=new xt().fromArray(_e),se=new xt().fromArray(j);function Me(I,q,ne,oe){const ve=new Uint8Array(4),Se=i.createTexture();i.bindTexture(I,Se),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ne;ze++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(q+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Se}const De={};De[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(fr),xe(!1),Ve(dc),le(i.CULL_FACE),ce(Ss);function le(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Pe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function dt(I,q){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[I]===q?!1:(i.bindFramebuffer(I,q),d[I]=q,!0)}function Ue(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Xe(I,q){let ne=p,oe=!1;if(I){ne=u.get(q),ne===void 0&&(ne=[],u.set(q,ne));const ve=I.textures;if(ne.length!==ve.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,ze=ve.length;Se<ze;Se++)ne[Se]=i.COLOR_ATTACHMENT0+Se;ne.length=ve.length,oe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ne)}function st(I){return _!==I?(i.useProgram(I),_=I,!0):!1}const ee={[gs]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};ee[rf]=i.MIN,ee[af]=i.MAX;const de={[of]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[au]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(I,q,ne,oe,ve,Se,ze,ie,qe,Le){if(I===Ss){g===!0&&(Pe(i.BLEND),g=!1);return}if(g===!1&&(le(i.BLEND),g=!0),I!==tf){if(I!==m||Le!==R){if((v!==gs||T!==gs)&&(i.blendEquation(i.FUNC_ADD),v=gs,T=gs),Le)switch(I){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",I);break}else switch(I){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",I);break}b=null,S=null,w=null,x=null,y.set(0,0,0),P=0,m=I,R=Le}return}ve=ve||q,Se=Se||ne,ze=ze||oe,(q!==v||ve!==T)&&(i.blendEquationSeparate(ee[q],ee[ve]),v=q,T=ve),(ne!==b||oe!==S||Se!==w||ze!==x)&&(i.blendFuncSeparate(de[ne],de[oe],de[Se],de[ze]),b=ne,S=oe,w=Se,x=ze),(ie.equals(y)===!1||qe!==P)&&(i.blendColor(ie.r,ie.g,ie.b,qe),y.copy(ie),P=qe),m=I,R=!1}function we(I,q){I.side===Fn?Pe(i.CULL_FACE):le(i.CULL_FACE);let ne=I.side===Qt;q&&(ne=!ne),xe(ne),I.blending===or&&I.transparent===!1?ce(Ss):ce(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$e(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function Ve(I){I!==Qd?(le(i.CULL_FACE),I!==L&&(I===dc?i.cullFace(i.BACK):I===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),L=I}function Ie(I){I!==C&&(z&&i.lineWidth(I),C=I)}function $e(I,q,ne){I?(le(i.POLYGON_OFFSET_FILL),(D!==q||k!==ne)&&(D=q,k=ne,a.getReversed()&&(q=-q,ne=-ne),i.polygonOffset(q,ne))):Pe(i.POLYGON_OFFSET_FILL)}function et(I){I?le(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+W-1),$!==I&&(i.activeTexture(I),$=I)}function F(I,q,ne){ne===void 0&&($===null?ne=i.TEXTURE0+W-1:ne=$);let oe=ae[ne];oe===void 0&&(oe={type:void 0,texture:void 0},ae[ne]=oe),(oe.type!==I||oe.texture!==q)&&($!==ne&&(i.activeTexture(ne),$=ne),i.bindTexture(I,q||De[I]),oe.type=I,oe.texture=q)}function bt(){const I=ae[$];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function he(){try{i.texSubImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function A(){try{i.texStorage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function M(){try{i.texStorage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function H(){try{i.texImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function Q(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function ue(I,q){f[I]!==q&&(i.pixelStorei(I,q),f[I]=q)}function pe(I){B.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),B.copy(I))}function K(I){se.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),se.copy(I))}function J(I,q){let ne=c.get(q);ne===void 0&&(ne=new WeakMap,c.set(q,ne));let oe=ne.get(I);oe===void 0&&(oe=i.getUniformBlockIndex(q,I.name),i.uniformBlockBinding(q,oe,oe),ne.set(I,oe))}function fe(I,q,ne){const ve=c.get(q).get(I);l[ve]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,ae={},d={},l={},u=new WeakMap,p=[],_=null,g=!1,m=null,v=null,b=null,S=null,T=null,w=null,x=null,y=new Ne(0,0,0),P=0,R=!1,N=null,L=null,C=null,D=null,k=null,B.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Pe,bindFramebuffer:dt,getBoundFramebuffer:Ue,drawBuffers:Xe,useProgram:st,setBlending:ce,setMaterial:we,setFlipSided:xe,setCullFace:Ve,setLineWidth:Ie,setPolygonOffset:$e,setScissorTest:et,activeTexture:lt,bindTexture:F,unbindTexture:bt,compressedTexImage2D:Qe,compressedTexImage3D:ft,texImage2D:H,texImage3D:te,pixelStorei:ue,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:fe,texStorage2D:A,texStorage3D:M,texSubImage2D:he,texSubImage3D:Mt,compressedTexSubImage2D:ke,compressedTexSubImage3D:He,scissor:pe,viewport:K,reset:Te}}function J_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,f=new Set;let d;const u=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return g?new OffscreenCanvas(A,M):ba("canvas")}function v(A,M,H){let te=1;const Q=He(A);if((Q.width>H||Q.height>H)&&(te=H/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ue=Math.floor(te*Q.width),pe=Math.floor(te*Q.height);d===void 0&&(d=m(ue,pe));const K=M?m(ue,pe):d;return K.width=ue,K.height=pe,K.getContext("2d").drawImage(A,0,0,ue,pe),Ge("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+pe+")."),K}else return"data"in A&&Ge("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function b(A){return A.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,M,H,te,Q,ue=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;te&&(pe=e.get("EXT_texture_norm16"),pe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8),H===i.UNSIGNED_SHORT&&pe&&(K=pe.R16_EXT),H===i.SHORT&&pe&&(K=pe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),M===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8),H===i.UNSIGNED_SHORT&&pe&&(K=pe.RG16_EXT),H===i.SHORT&&pe&&(K=pe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&pe&&(K=pe.RGB16_EXT),H===i.SHORT&&pe&&(K=pe.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){const J=ue?Ea:it.getTransfer(Q);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=J===ut?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&pe&&(K=pe.RGBA16_EXT),H===i.SHORT&&pe&&(K=pe.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(A,M){let H;return A?M===null||M===Gn||M===Rs?H=i.DEPTH24_STENCIL8:M===dn?H=i.DEPTH32F_STENCIL8:M===pr&&(H=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gn||M===Rs?H=i.DEPTH_COMPONENT24:M===dn?H=i.DEPTH_COMPONENT32F:M===pr&&(H=i.DEPTH_COMPONENT16),H}function y(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==yt&&A.minFilter!==tn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){const M=new WeakRef(A);n.get(A).__ref=M,p.add(M),_.register(A,M,M)}function R(A){const M=n.get(A).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function N(A){C(A.target)}function L(A){D(A.target)}function C(A){A.removeEventListener("dispose",N),R(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function D(A){A.removeEventListener("dispose",L),R(A),Z(A)}function k(){for(const A of p){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):C(M))}p.clear(),f.clear()}function W(A){const M=n.get(A);if(M.__webglInit===void 0)return;const H=A.source,te=u.get(H);if(te){const Q=te[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(A),Object.keys(te).length===0&&u.delete(H)}n.remove(A)}function z(A){const M=n.get(A);i.deleteTexture(M.__webglTexture);const H=A.source,te=u.get(H);delete te[M.__cacheKey],a.memory.textures--}function Z(A){const M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const H=A.depthTexture;if(H&&H.renderTarget===A&&C(H),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ue=0;ue<M.__webglFramebuffer[Q].length;ue++)i.deleteFramebuffer(M.__webglFramebuffer[Q][ue]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const te=A.textures;for(let Q=0,ue=te.length;Q<ue;Q++){const pe=n.get(te[Q]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(te[Q])}n.remove(A)}let X=0;function $(){X=0}function ae(){return X}function _e(A){X=A}function j(){const A=X;return A>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function B(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function se(A,M){const H=n.get(A);if(A.isVideoTexture&&Mt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){const te=A.image;if(te===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(H,A,M);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function Me(A,M){const H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ce(H,A,M);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function De(A,M){const H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ce(H,A,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function le(A,M){const H=n.get(A);if(A.version>0&&H.__version!==A.version){we(H,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const Pe={[Ts]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},dt={[yt]:i.NEAREST,[Ba]:i.NEAREST_MIPMAP_NEAREST,[mc]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[yf]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Ue={[Tf]:i.NEVER,[Eu]:i.ALWAYS,[Af]:i.LESS,[Su]:i.LEQUAL,[Rf]:i.EQUAL,[yu]:i.GEQUAL,[Cf]:i.GREATER,[Pf]:i.NOTEQUAL};function Xe(A,M){let H=M.magFilter,te=M.minFilter;if(M.type===dn&&M.format!==ci&&M.format!==ni&&e.has("OES_texture_float_linear")===!1&&((H!==yt||te!==yt&&te!==Ba)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=yt,te=te!==yt&&te!==tn&&M.mipmaps.length>0?Ba:yt),i.texParameteri(A,i.TEXTURE_WRAP_S,Pe[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Pe[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Pe[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,dt[H]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,dt[te]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yt||M.minFilter!==mc&&M.minFilter!==As||M.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function st(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),P(M));const te=M.source;let Q=u.get(te);Q===void 0&&(Q={},u.set(te,Q));const ue=B(M);if(ue!==A.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ue].usedTimes++;const pe=Q[A.__cacheKey];pe!==void 0&&(Q[A.__cacheKey].usedTimes--,pe.usedTimes===0&&z(M)),A.__cacheKey=ue,A.__webglTexture=Q[ue].texture}return H}function ee(A,M,H){return Math.floor(Math.floor(A/H)/M)}function de(A,M,H,te){const ue=A.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,te,M.data);else{ue.sort((Te,I)=>Te.start-I.start);let pe=0;for(let Te=1;Te<ue.length;Te++){const I=ue[pe],q=ue[Te],ne=I.start+I.count,oe=ee(q.start,M.width,4),ve=ee(I.start,M.width,4);q.start<=ne+1&&oe===ve&&ee(q.start+q.count-1,M.width,4)===oe?I.count=Math.max(I.count,q.start+q.count-I.start):(++pe,ue[pe]=q)}ue.length=pe+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Te=0,I=ue.length;Te<I;Te++){const q=ue[Te],ne=Math.floor(q.start/4),oe=Math.ceil(q.count/4),ve=ne%M.width,Se=Math.floor(ne/M.width),ze=oe,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,ve,Se,ze,ie,H,te,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ce(A,M,H){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);const Q=st(A,M),ue=M.source;t.bindTexture(te,A.__webglTexture,i.TEXTURE0+H);const pe=n.get(ue);if(ue.version!==pe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ie=it.getPrimaries(it.workingColorSpace),qe=M.colorSpace===kn?null:it.getPrimaries(M.colorSpace),Le=M.colorSpace===kn||ie===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=v(M.image,!1,s.maxTextureSize);J=ke(M,J);const fe=r.convert(M.format,M.colorSpace),Te=r.convert(M.type);let I=w(M.internalFormat,fe,Te,M.normalized,M.colorSpace,M.isVideoTexture);Xe(te,M);let q;const ne=M.mipmaps,oe=M.isVideoTexture!==!0,ve=pe.__version===void 0||Q===!0,Se=ue.dataReady,ze=y(M,J);if(M.isDepthTexture)I=x(M.format===ni,M.type),ve&&(oe?t.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,fe,Te,null));else if(M.isDataTexture)if(ne.length>0){oe&&ve&&t.texStorage2D(i.TEXTURE_2D,ze,I,ne[0].width,ne[0].height);for(let ie=0,qe=ne.length;ie<qe;ie++)q=ne[ie],oe?Se&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,fe,Te,q.data):t.texImage2D(i.TEXTURE_2D,ie,I,q.width,q.height,0,fe,Te,q.data);M.generateMipmaps=!1}else oe?(ve&&t.texStorage2D(i.TEXTURE_2D,ze,I,J.width,J.height),Se&&de(M,J,fe,Te)):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,fe,Te,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,I,ne[0].width,ne[0].height,J.depth);for(let ie=0,qe=ne.length;ie<qe;ie++)if(q=ne[ie],M.format!==zn)if(fe!==null)if(oe){if(Se)if(M.layerUpdates.size>0){const Le=th(q.width,q.height,M.format,M.type);for(const ye of M.layerUpdates){const Ke=q.data.subarray(ye*Le/q.data.BYTES_PER_ELEMENT,(ye+1)*Le/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ye,q.width,q.height,1,fe,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,J.depth,fe,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,I,q.width,q.height,J.depth,0,q.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,J.depth,fe,Te,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,I,q.width,q.height,J.depth,0,fe,Te,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{oe&&ve&&t.texStorage2D(i.TEXTURE_2D,ze,I,ne[0].width,ne[0].height);for(let ie=0,qe=ne.length;ie<qe;ie++)q=ne[ie],M.format!==zn?fe!==null?oe?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,fe,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,I,q.width,q.height,0,q.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Se&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,fe,Te,q.data):t.texImage2D(i.TEXTURE_2D,ie,I,q.width,q.height,0,fe,Te,q.data)}else if(M.isDataArrayTexture)if(oe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,I,J.width,J.height,J.depth),Se)if(M.layerUpdates.size>0){const ie=th(J.width,J.height,M.format,M.type);for(const qe of M.layerUpdates){const Le=J.data.subarray(qe*ie/J.data.BYTES_PER_ELEMENT,(qe+1)*ie/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,J.width,J.height,1,fe,Te,Le)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,Te,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,fe,Te,J.data);else if(M.isData3DTexture)oe?(ve&&t.texStorage3D(i.TEXTURE_3D,ze,I,J.width,J.height,J.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,Te,J.data)):t.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,fe,Te,J.data);else if(M.isFramebufferTexture){if(ve)if(oe)t.texStorage2D(i.TEXTURE_2D,ze,I,J.width,J.height);else{let ie=J.width,qe=J.height;for(let Le=0;Le<ze;Le++)t.texImage2D(i.TEXTURE_2D,Le,I,ie,qe,0,fe,Te,null),ie>>=1,qe>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ie){ie.appendChild(J),f.add(M),ie.onpaint=Ke=>{const wt=Ke.changedElements;for(const Mn of f)wt.includes(Mn.image)&&(Mn.needsUpdate=!0)},ie.requestPaint();return}let qe;try{qe=ie.getElementImageDefaultSize(J)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ie.requestPaint();return}const Le=Math.ceil(qe.width),ye=Math.ceil(qe.height);if(Le===0||ye===0)return;(ve||A.__width!==Le||A.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Le,A.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Le,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&ve){const ie=He(ne[0]);t.texStorage2D(i.TEXTURE_2D,ze,I,ie.width,ie.height)}for(let ie=0,qe=ne.length;ie<qe;ie++)q=ne[ie],oe?Se&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,fe,Te,q):t.texImage2D(i.TEXTURE_2D,ie,I,fe,Te,q);M.generateMipmaps=!1}else if(oe){if(ve){const ie=He(J);t.texStorage2D(i.TEXTURE_2D,ze,I,ie.width,ie.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Te,J)}else t.texImage2D(i.TEXTURE_2D,0,I,fe,Te,J);b(M)&&M.mipmapsAutoUpdate===!0&&S(te),pe.__version=ue.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function we(A,M,H){if(M.image.length!==6)return;const te=st(A,M),Q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const ue=n.get(Q);if(Q.version!==ue.__version||te===!0){t.activeTexture(i.TEXTURE0+H);const pe=it.getPrimaries(it.workingColorSpace),K=M.colorSpace===kn?null:it.getPrimaries(M.colorSpace),J=M.colorSpace===kn||pe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const fe=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++)!fe&&!Te?I[ye]=v(M.image[ye],!0,s.maxCubemapSize):I[ye]=Te?M.image[ye].image:M.image[ye],I[ye]=ke(M,I[ye]);const q=I[0],ne=r.convert(M.format,M.colorSpace),oe=r.convert(M.type);let ve=w(M.internalFormat,ne,oe,M.normalized,M.colorSpace);const Se=M.isVideoTexture!==!0,ze=ue.__version===void 0||te===!0,ie=Q.dataReady;let qe=y(M,q);Xe(i.TEXTURE_CUBE_MAP,M);let Le;if(M.isDepthTexture){if(ve=x(M.format===ni,M.type),ze)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,q.width,q.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,q.width,q.height,0,ne,oe,null)}else if(fe){Se&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,ve,q.width,q.height);for(let ye=0;ye<6;ye++){Le=I[ye].mipmaps;for(let Ke=0;Ke<Le.length;Ke++){const wt=Le[Ke];M.format!==zn?ne!==null?Se?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,wt.width,wt.height,ne,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,ve,wt.width,wt.height,0,wt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,wt.width,wt.height,ne,oe,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,ve,wt.width,wt.height,0,ne,oe,wt.data)}}}else{if(Le=M.mipmaps,Se&&ze){Le.length>0&&qe++;const ye=He(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Te){Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,ne,oe,I[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,I[ye].width,I[ye].height,0,ne,oe,I[ye].data);for(let Ke=0;Ke<Le.length;Ke++){const Mn=Le[Ke].image[ye].image;Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,Mn.width,Mn.height,ne,oe,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,ve,Mn.width,Mn.height,0,ne,oe,Mn.data)}}else{Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne,oe,I[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,ne,oe,I[ye]);for(let Ke=0;Ke<Le.length;Ke++){const wt=Le[Ke];Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,ne,oe,wt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,ve,ne,oe,wt.image[ye])}}}b(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ue.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function xe(A,M,H,te,Q,ue){const pe=r.convert(H.format,H.colorSpace),K=r.convert(H.type),J=w(H.internalFormat,pe,K,H.normalized,H.colorSpace),fe=n.get(M),Te=n.get(H);if(Te.__renderTarget=M,!fe.__hasExternalTextures){const I=Math.max(1,M.width>>ue),q=Math.max(1,M.height>>ue);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,J,I,q,M.depth,0,pe,K,null):t.texImage2D(Q,ue,J,I,q,0,pe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),he(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,Te.__webglTexture,0,ft(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,Te.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(A,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){const te=M.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ue=x(M.stencilBuffer,Q),pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(M),ue,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(M),ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ue,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,A)}else{const te=M.textures;for(let Q=0;Q<te.length;Q++){const ue=te[Q],pe=r.convert(ue.format,ue.colorSpace),K=r.convert(ue.type),J=w(ue.internalFormat,pe,K,ue.normalized,ue.colorSpace);he(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(M),J,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(A,M,H){const te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(M.depthTexture);Q.__renderTarget=M;const ue=te?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ue.width!==M.width||ue.height!==M.height)&&(ue.width=M.width,ue.height=M.height,M.depthTexture.needsUpdate=!0),te?le(M.depthTexture,0):se(M.depthTexture,0);const pe=Q.__webglTexture,K=ft(M),J=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,fe=M.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ci)he(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,pe,0);else if(M.depthTexture.format===ni)he(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(A){const M=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const te=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=te}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)Ie(M.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?Ie(M.__webglFramebuffer[0],A,0):Ie(M.__webglFramebuffer,A,0);else if(H){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),Ve(M.__webglDepthbuffer[te],A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ue)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ve(M.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(A,M,H){const te=n.get(A);M!==void 0&&xe(te.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&$e(A)}function lt(A){const M=A.texture,H=n.get(A),te=n.get(M);A.addEventListener("dispose",L),P(A);const Q=A.textures,ue=A.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,a.memory.textures++),ue){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[K][J]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(pe)for(let K=0,J=Q.length;K<J;K++){const fe=n.get(Q[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&he(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){const J=Q[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);const fe=r.convert(J.format,J.colorSpace),Te=r.convert(J.type),I=w(J.internalFormat,fe,Te,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),q=ft(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)xe(H.__webglFramebuffer[K][J],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else xe(H.__webglFramebuffer[K],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let K=0,J=Q.length;K<J;K++){const fe=Q[K],Te=n.get(fe);let I=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Te.__webglTexture),Xe(I,fe),xe(H.__webglFramebuffer,A,fe,i.COLOR_ATTACHMENT0+K,I,0),b(fe)&&S(I)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),Xe(K,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)xe(H.__webglFramebuffer[J],A,M,i.COLOR_ATTACHMENT0,K,J);else xe(H.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,K,0);b(M)?S(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&$e(A)}function F(A){const M=A.textures;for(let H=0,te=M.length;H<te;H++){const Q=M[H];if(b(Q)&&Q.mipmapsAutoUpdate===!0){const ue=T(A),pe=n.get(Q).__webglTexture;t.bindTexture(ue,pe),S(ue),t.unbindTexture()}}}const bt=[];function Qe(A){if(A.samples>0){if(he(A)===!1){const M=A.textures,H=A.width,te=A.height;let Q=i.COLOR_BUFFER_BIT;const ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(A),K=M.length>1;if(K)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);const Te=n.get(M[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,H,te,0,0,H,te,Q,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&bt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);const Te=n.get(M[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ft(A){return Math.min(s.maxSamples,A.samples)}function he(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Mt(A){const M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function ke(A,M){const H=A.colorSpace,te=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==ya&&H!==kn&&(it.getTransfer(H)===ut?(te!==zn||Q!==un)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",H)),M}function He(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=$,this.getTextureUnits=ae,this.setTextureUnits=_e,this.setTexture2D=se,this.setTexture2DArray=Me,this.setTexture3D=De,this.setTextureCube=le,this.rebindTextures=et,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=he,this.dispose=k}function $_(i,e){function t(n,s=kn){let r;const a=it.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===zn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===ko||n===zo||n===Bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===Ma||n===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Go)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Zo||n===Ko||n===Jo||n===$o||n===Qo||n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Sa||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`;class ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Fu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zi({vertexShader:Q_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tv extends $i{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null;const _=typeof XRWebGLBinding<"u",g=new ev,m={},v=t.getContextAttributes();let b=null,S=null;const T=[],w=[],x=new re;let y=null,P=null;const R=new hn;R.viewport=new xt;const N=new hn;N.viewport=new xt;const L=[R,N],C=new cm;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let se=T[B];return se===void 0&&(se=new Ka,T[B]=se),se.getTargetRaySpace()},this.getControllerGrip=function(B){let se=T[B];return se===void 0&&(se=new Ka,T[B]=se),se.getGripSpace()},this.getHand=function(B){let se=T[B];return se===void 0&&(se=new Ka,T[B]=se),se.getHandSpace()};function W(B){const se=w.indexOf(B.inputSource);if(se===-1)return;const Me=T[se];Me!==void 0&&(Me.update(B.inputSource,B.frame,c||a),Me.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let B=0;B<T.length;B++){const se=w[B];se!==null&&(w[B]=null,T[B].disconnect(se))}D=null,k=null,g.reset();for(const B in m)delete m[B];if(e.setRenderTarget(b),u=null,d=null,f=null,s=null,S=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),P!==null){const B=P.camera;B.fov=P.fov,B.zoom=P.zoom,B.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,De=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?ni:ci,De=v.stencil?Rs:Gn);const Pe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Hn(d.textureWidth,d.textureHeight,{format:zn,type:un,depthTexture:new Ps(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Hn(u.framebufferWidth,u.framebufferHeight,{format:zn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(B){for(let se=0;se<B.removed.length;se++){const Me=B.removed[se],De=w.indexOf(Me);De>=0&&(w[De]=null,T[De].disconnect(Me))}for(let se=0;se<B.added.length;se++){const Me=B.added[se];let De=w.indexOf(Me);if(De===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=w.length){w.push(Me),De=Pe;break}else if(w[Pe]===null){w[Pe]=Me,De=Pe;break}if(De===-1)break}const le=T[De];le&&le.connect(Me)}}function X(B,se){se===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(se.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let se=B.near,Me=B.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),C.near=N.near=R.near=se,C.far=N.far=R.far=Me,(D!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,k=C.far),C.layers.mask=B.layers.mask|6,R.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;const De=B.parent,le=C.cameras;X(C,De);for(let Pe=0;Pe<le.length;Pe++)X(le[Pe],De);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&B.isPerspectiveCamera&&(P={camera:B,fov:B.fov,zoom:B.zoom}),$(B,C,De)};function $(B,se,Me){Me===null?B.matrix.copy(se.matrixWorld):(B.matrix.copy(Me.matrixWorld),B.matrix.invert(),B.matrix.multiply(se.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(se.projectionMatrix),B.projectionMatrixInverse.copy(se.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Cs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(B){return m[B]};let ae=null;function _e(B,se){if(h=se.getViewerPose(c||a),p=se,h!==null){const Me=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let De=!1;Me.length!==C.cameras.length&&(C.cameras.length=0,De=!0);for(let Ue=0;Ue<Me.length;Ue++){const Xe=Me[Ue];let st=null;if(u!==null)st=u.getViewport(Xe);else{const de=f.getViewSubImage(d,Xe);st=de.viewport,Ue===0&&(e.setRenderTargetTextures(S,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(S))}let ee=L[Ue];ee===void 0&&(ee=new hn,ee.layers.enable(Ue),ee.viewport=new xt,L[Ue]=ee),ee.matrix.fromArray(Xe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Xe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(st.x,st.y,st.width,st.height),Ue===0&&(C.matrix.copy(ee.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),De===!0&&C.cameras.push(ee)}const le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const Ue=f.getDepthInformation(Me[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<Me.length;Ue++){const Xe=Me[Ue].camera;if(Xe){let st=m[Xe];st||(st=new Fu,m[Xe]=st);const ee=f.getCameraImage(Xe);st.sourceTexture=ee}}}}for(let Me=0;Me<T.length;Me++){const De=w[Me],le=T[Me];De!==null&&le!==void 0&&le.update(De,se,c||a)}ae&&ae(B,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}const j=new ed;j.setAnimationLoop(_e),this.setAnimationLoop=function(B){ae=B},this.dispose=function(){}}}const nv=new Ye,ud=new We;ud.set(-1,0,0,0,1,0,0,0,1);function iv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Zu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=e.get(m),b=v.envMap,S=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ud),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sv(i,e,t,n){let s={},r={};function a(v,b){const S=b.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,b){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));const T=b.program;n.updateUBOMapping(v,T);const w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){const b=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){const b=s[v.id],S=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,x=S.length;w<x;w++){const y=S[w];if(Array.isArray(y))for(let P=0,R=y.length;P<R;P++)h(y[P],w,P,T);else h(y,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,S,T){if(d(v,b,S,T)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let P=0;P<x.length;P++){const R=x[P],N=_(R,!0);f(R,v.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function d(v,b,S,T){const w=v.value,x=b+"_"+S;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);const y=T[x];let P=!1;for(let R=0;R<w.length;R++)u(w[R],y,R)===!0&&(P=!0);return P}return u(w,T,x)}function u(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{const T=b[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const b=v.uniforms;let S=0;const T=16;for(let x=0,y=b.length;x<y;x++){const P=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,N=P.length;R<N;R++){const L=P[R],C=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(b[x])||Array.isArray(L.value);let k=S;for(let z=0,Z=C.length;z<Z;z++){const X=C[z],$=_(X,D),ae=S%T,_e=ae%$.boundary,j=ae+_e;S+=_e,j!==0&&T-j<$.storage&&(S+=T-j),z===0&&(k=S),S+=$.storage}const W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((S-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}const w=S%T;return w>0&&(S+=T-w),v.__size=S,v.__cache={},this}function _(v,b){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const b=v.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function av(){return Un===null&&(Un=new Iu(rv,16,16,Yi,Vn),Un.name="DFG_LUT",Un.minFilter=tn,Un.magFilter=tn,Un.wrapS=ii,Un.wrapT=ii,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class ov{constructor(e={}){const{canvas:t=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=un}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=u,g=new Set([Nl,Il,Dl]),m=new Set([un,Gn,pr,Rs,Cl,Pl]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,w=null;const x=[],y=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,L=null,C=null,D=null,k=null;this._outputColorSpace=en;let W=0,z=0,Z=null,X=-1,$=null;const ae=new xt,_e=new xt;let j=null;const B=new Ne(0);let se=0,Me=t.width,De=t.height,le=1,Pe=null,dt=null;const Ue=new xt(0,0,Me,De),Xe=new xt(0,0,Me,De);let st=!1;const ee=new xr,de=new Bl;let ce=!1,we=!1;const xe=new Ye,Ve=new U,Ie=new xt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function lt(){return Z===null?le:1}let F=n;function bt(E,O){return t.getContext(E,O)}let Qe,ft,he,Mt,ke,He,A,M,H,te,Q,ue,pe,K,J,fe,Te,I,q,ne,oe,ve,Se;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ye,!1),F===null){const O="webgl2";if(F=bt(O,E),F===null)throw bt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(E){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ot("WebGLRenderer: "+E.message),E}function ze(){Qe=new hx(F),Qe.init(),oe=new $_(F,Qe),ft=new jg(F,Qe,e,oe),he=new K_(F,Qe),ft.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),C=F.createFramebuffer(),D=F.createFramebuffer(),k=F.createFramebuffer(),Mt=new fx(F),ke=new U_,He=new J_(F,Qe,he,ke,ft,oe,Mt),A=new cx(R),M=new um(F),ve=new $g(F,M),H=new ux(F,M,Mt,ve),te=new mx(F,H,M,ve,Mt),I=new px(F,ft,He),J=new ex(ke),Q=new N_(R,A,Qe,ft,ve,J),ue=new iv(R,ke),pe=new F_,K=new V_(Qe),Te=new Jg(R,A,he,te,p,l),fe=new Z_(R,te,ft),Se=new sv(F,Mt,ft,he),q=new Qg(F,Qe,Mt),ne=new dx(F,Qe,Mt),Mt.programs=Q.programs,R.capabilities=ft,R.extensions=Qe,R.properties=ke,R.renderLists=pe,R.shadowMap=fe,R.state=he,R.info=Mt}_!==un&&(P=new xx(_,t.width,t.height,o,s,r));const ie=new tv(R,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=Qe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Qe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(E){E===void 0||E===le||(le=E,this.setSize(Me,De,!1))},this.getSize=function(E){return E.set(Me,De)},this.setSize=function(E,O,Y=!0){if(ie.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=E,De=O,t.width=Math.floor(E*le),t.height=Math.floor(O*le),Y===!0&&(t.style.width=E+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Me*le,De*le).floor()},this.setDrawingBufferSize=function(E,O,Y){Me=E,De=O,le=Y,t.width=Math.floor(E*Y),t.height=Math.floor(O*Y),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(_===un){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ae)},this.getViewport=function(E){return E.copy(Ue)},this.setViewport=function(E,O,Y,G){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,O,Y,G),he.viewport(ae.copy(Ue).multiplyScalar(lt()).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,O,Y,G){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,O,Y,G),he.scissor(_e.copy(Xe).multiplyScalar(lt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(E){he.setScissorTest(st=E)},this.setOpaqueSort=function(E){Pe=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Y=!0){let G=0;if(E){let V=!1;if(Z!==null){const me=Z.texture.format;V=g.has(me)}if(V){const me=Z.texture.type,Ae=m.has(me),ge=Te.getClearColor(),be=Te.getClearAlpha(),Oe=ge.r,Be=ge.g,tt=ge.b;Ae?(v[0]=Oe,v[1]=Be,v[2]=tt,v[3]=be,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Oe,b[1]=Be,b[2]=tt,b[3]=be,F.clearBufferiv(F.COLOR,0,b))}else G|=F.COLOR_BUFFER_BIT}O&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),P!==null&&P.dispose(),Te.dispose(),pe.dispose(),K.dispose(),He.dispose(),ke.dispose(),A.dispose(),te.dispose(),H.dispose(),ve.dispose(),Se.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",tc),ie.removeEventListener("sessionend",nc),Ci.stop()};function qe(E){E.preventDefault(),_c("WebGLRenderer: Context Lost."),N=!0}function Le(){_c("WebGLRenderer: Context Restored."),N=!1;const E=Mt.autoReset,O=fe.enabled,Y=fe.autoUpdate,G=fe.needsUpdate,V=fe.type;ze(),Mt.autoReset=E,fe.enabled=O,fe.autoUpdate=Y,fe.needsUpdate=G,fe.type=V}function ye(E){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ke(E){const O=E.target;O.removeEventListener("dispose",Ke),wt(O)}function wt(E){Mn(E),ke.remove(E)}function Mn(E){const O=ke.get(E).programs;O!==void 0&&(O.forEach(function(Y){Q.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Y,G,V,me){O===null&&(O=$e);const Ae=V.isMesh&&V.matrixWorld.determinantAffine()<0,ge=Vd(E,O,Y,G,V);he.setMaterial(G,Ae);let be=Y.index,Oe=1;if(G.wireframe===!0){if(be=H.getWireframeAttribute(Y),be===void 0)return;Oe=2}const Be=Y.drawRange,tt=Y.attributes.position;let Ce=Be.start*Oe,je=(Be.start+Be.count)*Oe;me!==null&&(Ce=Math.max(Ce,me.start*Oe),je=Math.min(je,(me.start+me.count)*Oe)),be!==null?(Ce=Math.max(Ce,0),je=Math.min(je,be.count)):tt!=null&&(Ce=Math.max(Ce,0),je=Math.min(je,tt.count));const St=je-Ce;if(St<0||St===1/0)return;ve.setup(V,G,ge,Y,be);let mt,pt=q;if(be!==null&&(mt=M.get(be),pt=ne,pt.setIndex(mt)),V.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*lt()),pt.setMode(F.LINES)):pt.setMode(F.TRIANGLES);else if(V.isLine){let Gt=G.linewidth;Gt===void 0&&(Gt=1),he.setLineWidth(Gt*lt()),V.isLineSegments?pt.setMode(F.LINES):V.isLineLoop?pt.setMode(F.LINE_LOOP):pt.setMode(F.LINE_STRIP)}else V.isPoints?pt.setMode(F.POINTS):V.isSprite&&pt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Gt=V._multiDrawStarts,Re=V._multiDrawCounts,qt=V._multiDrawCount,ct=be?M.get(be).bytesPerElement:1,Pi=ke.get(G).currentProgram.getUniforms();for(let Vt=0;Vt<qt;Vt++)Pi.setValue(F,"_gl_DrawID",Vt),pt.render(Gt[Vt]/ct,Re[Vt])}else if(V.isInstancedMesh)pt.renderInstances(Ce,St,V.count);else if(Y.isInstancedBufferGeometry){const Gt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,Gt);pt.renderInstances(Ce,St,Re)}else pt.render(Ce,St)};function ec(E,O,Y,G){L!==null&&E.isNodeMaterial&&L.setObject(G,E),ce===!0&&J.setState(E,Y,!1),E.transparent===!0&&E.side===Fn&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,Ws(E,O,G),E.side=Wi,E.needsUpdate=!0,Ws(E,O,G),E.side=Fn):Ws(E,O,G)}this.compile=function(E,O,Y=null){Y===null&&(Y=E),L!==null&&L.renderStart(E,O,Y),w=K.get(Y),w.init(O),y.push(w),Y.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),we=this.localClippingEnabled,ce=J.init(this.clippingPlanes,we),ce===!0&&J.setGlobalState(this.clippingPlanes,O),L!==null&&fe.render(w.state.shadowsArray,Y,O);const G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const me=V.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){const ge=me[Ae];ec(ge,Y,O,V),G.add(ge)}else ec(me,Y,O,V),G.add(me)}),w=y.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(E,O,Y=null){const G=this.compile(E,O,Y);return new Promise(V=>{function me(){if(G.forEach(function(Ae){const be=ke.get(Ae).currentProgram;(be===void 0||be.isReady())&&G.delete(Ae)}),G.size===0){V(E);return}setTimeout(me,10)}Qe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ka=null;function Hd(E){ka&&ka(E)}function tc(){Ci.stop()}function nc(){Ci.start()}const Ci=new ed;Ci.setAnimationLoop(Hd),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(E){ka=E,ie.setAnimationLoop(E),E===null?Ci.stop():Ci.start()},ie.addEventListener("sessionstart",tc),ie.addEventListener("sessionend",nc),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(E,O);const Y=ie.enabled===!0&&ie.isPresenting===!0,G=P!==null&&(Z===null||Y)&&P.begin(R,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,O,Z),w=K.get(E,y.length),w.init(O),w.state.textureUnits=He.getTextureUnits(),y.push(w),xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):ee.setFromProjectionMatrix(xe,Cn,O.reversedDepth),we=this.localClippingEnabled,ce=J.init(this.clippingPlanes,we),T=pe.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Ae=R.xr.getDepthSensingMesh();Ae!==null&&za(Ae,O,-1/0,R.sortObjects)}za(E,O,0,R.sortObjects),T.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Pe,dt),et=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,et&&Te.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ce===!0&&J.beginShadows();const V=w.state.shadowsArray;if(fe.render(V,E,O),ce===!0&&J.endShadows(),(G&&P.hasRenderPass())===!1){const Ae=T.opaque,ge=T.transmissive;if(w.setupLights(),O.isArrayCamera){const be=O.cameras;if(ge.length>0)for(let Oe=0,Be=be.length;Oe<Be;Oe++){const tt=be[Oe];sc(Ae,ge,E,tt)}et&&Te.render(E);for(let Oe=0,Be=be.length;Oe<Be;Oe++){const tt=be[Oe];ic(T,E,tt,tt.viewport)}}else ge.length>0&&sc(Ae,ge,E,O),et&&Te.render(E),ic(T,E,O)}Z!==null&&z===0&&(He.updateMultisampleRenderTarget(Z),He.updateRenderTargetMipmap(Z)),G&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,O),ve.resetDefaultState(),X=-1,$=null,y.pop(),y.length>0?(w=y[y.length-1],He.setTextureUnits(w.state.textureUnits),ce===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,L!==null&&L.renderEnd()};function za(E,O,Y,G){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const Ae=O.isArrayCamera?de:ee;if(!E.frustumCulled||E.intersectsFrustum(Ae)){G&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);const ge=te.update(E),be=E.material;be.visible&&T.push(E,ge,be,Y,Ie.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){const Ae=O.isArrayCamera?de:ee;if(!E.frustumCulled||E.intersectsFrustum(Ae)){const ge=te.update(E),be=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ie.copy(ge.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(be)){const Oe=ge.groups;for(let Be=0,tt=Oe.length;Be<tt;Be++){const Ce=Oe[Be],je=be[Ce.materialIndex];je&&je.visible&&T.push(E,ge,je,Y,Ie.z,Ce,O)}}else be.visible&&T.push(E,ge,be,Y,Ie.z,null,O)}}}const me=E.children;for(let Ae=0,ge=me.length;Ae<ge;Ae++)za(me[Ae],O,Y,G)}function ic(E,O,Y,G){const{opaque:V,transmissive:me,transparent:Ae}=E;w.setupLightsView(Y),ce===!0&&J.setGlobalState(R.clippingPlanes,Y),G&&he.viewport(ae.copy(G)),V.length>0&&Rr(V,O,Y),me.length>0&&Rr(me,O,Y),Ae.length>0&&Rr(Ae,O,Y),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function sc(E,O,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){const Ce=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Hn(1,1,{generateMipmaps:!0,type:Ce?Vn:un,minFilter:As,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const me=w.state.transmissionRenderTarget[G.id],Ae=G.viewport||ae;me.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);const ge=R.getRenderTarget(),be=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(B),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),et&&Te.render(Y);const Be=R.toneMapping;R.toneMapping=ai;const tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ce===!0&&J.setGlobalState(R.clippingPlanes,G),Rr(E,Y,G),He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let je=0,St=O.length;je<St;je++){const mt=O[je],{object:pt,geometry:Gt,material:Re,group:qt}=mt;if(Re.side===Fn&&pt.layers.test(G.layers)){const ct=Re.side;Re.side=Qt,Re.needsUpdate=!0,rc(pt,Y,G,Gt,Re,qt),Re.side=ct,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me))}R.setRenderTarget(ge,be,Oe),R.setClearColor(B,se),tt!==void 0&&(G.viewport=tt),R.toneMapping=Be}function Rr(E,O,Y){const G=O.isScene===!0?O.overrideMaterial:null;for(let V=0,me=E.length;V<me;V++){const Ae=E[V],{object:ge,geometry:be,group:Oe}=Ae;let Be=Ae.material;Be.allowOverride===!0&&G!==null&&(Be=G),ge.layers.test(Y.layers)&&rc(ge,O,Y,be,Be,Oe)}}function rc(E,O,Y,G,V,me){L!==null&&V.isNodeMaterial&&L.setObject(E,V),E.onBeforeRender(R,O,Y,G,V,me),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(R,O,Y,G,E,me),V.transparent===!0&&V.side===Fn&&V.forceSinglePass===!1?(V.side=Qt,V.needsUpdate=!0,R.renderBufferDirect(Y,O,G,V,E,me),V.side=Wi,V.needsUpdate=!0,R.renderBufferDirect(Y,O,G,V,E,me),V.side=Fn):R.renderBufferDirect(Y,O,G,V,E,me),E.onAfterRender(R,O,Y,G,V,me)}function ac(E){let O=0;for(const Y of E)Y.texture!==null&&O++;return O}function Ws(E,O,Y){O.isScene!==!0&&(O=$e);const G=ke.get(E),V=w.state.lights,me=w.state.shadowsArray,Ae=V.state.version,ge=Q.getParameters(E,V.state,me,O,Y,w.state.lightProbeGridArray),be=Q.getProgramCacheKey(ge);let Oe=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;const Be=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=A.get(E.envMap||G.environment,Be),G.envMapRotation=G.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",Ke),Oe=new Map,G.programs=Oe,G.programVariants=new Map);let tt=Oe.get(be);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Ae)return lc(E,ge),tt}else ge.uniforms=Q.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,Y,ge),E.onBeforeCompile(ge,R),tt=Q.acquireProgram(ge,be),Oe.set(be,tt),G.uniforms=ge.uniforms;const Ce=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=J.uniform),lc(E,ge),G.needsLights=Xd(E),G.lightsStateVersion=Ae,G.needsLights&&(Ce.ambientLightColor.value=V.state.ambient,Ce.sunLights.value=V.state.sun,Ce.sunLightShadows.value=V.state.sunShadow,Ce.directionalLights.value=V.state.directional,Ce.directionalLightShadows.value=V.state.directionalShadow,Ce.spotLights.value=V.state.spot,Ce.spotLightShadows.value=V.state.spotShadow,Ce.rectAreaLights.value=V.state.rectArea,Ce.ltc_1.value=V.state.rectAreaLTC1,Ce.ltc_2.value=V.state.rectAreaLTC2,Ce.pointLights.value=V.state.point,Ce.pointLightShadows.value=V.state.pointShadow,Ce.hemisphereLights.value=V.state.hemi,Ce.sunShadowMatrix.value=V.state.sunShadowMatrix,Ce.sunShadowCascade.value=V.state.sunShadowCascade,Ce.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ce.spotLightMatrix.value=V.state.spotLightMatrix,Ce.spotLightMap.value=V.state.spotLightMap,Ce.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=ac(w.state.lightProbeGridArray),G.currentProgram=tt,G.uniformsList=null,tt}function Gd(E,O,Y,G,V){const me=ke.get(E),Ae=me.currentProgram.id+","+G+","+V;let ge=me.programVariants.get(Ae);return ge===void 0?(ge=Ws(E,O,Y),me.programVariants.set(Ae,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=V),ge}function oc(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=ga.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function lc(E,O){const Y=ke.get(E);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Vd(E,O,Y,G,V){O.isScene!==!0&&(O=$e),He.resetTextureUnits();const me=O.fog,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,ge=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:it.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Oe=A.get(G.envMap||Ae,be),Be=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,tt=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!Y.morphAttributes.position,je=!!Y.morphAttributes.normal,St=!!Y.morphAttributes.color;let mt=ai;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(mt=R.toneMapping);const pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Gt=pt!==void 0?pt.length:0,Re=ke.get(G),qt=w.state.lights;if(ce===!0&&(we===!0||E!==$)){const gt=E===$&&G.id===X;J.setState(G,E,gt)}let ct=!1,Pi=!1;G.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==qt.state.version||V.isBatchedMesh&&Re.batching===!1||!V.isBatchedMesh&&Re.batching===!0||V.isBatchedMesh&&Re.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Re.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Re.instancing===!1||!V.isInstancedMesh&&Re.instancing===!0||V.isSkinnedMesh&&Re.skinning===!1||!V.isSkinnedMesh&&Re.skinning===!0||V.isInstancedMesh&&Re.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Re.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Re.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Re.instancingMorph===!1&&V.morphTexture!==null||Re.envMap!==Oe||G.fog===!0&&Re.fog!==me||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==J.numPlanes||Re.numIntersection!==J.numIntersection)||Re.vertexAlphas!==Be||Re.vertexTangents!==tt||Re.morphTargets!==Ce||Re.morphNormals!==je||Re.morphColors!==St||Re.morphTargetsCount!==Gt||Re.numLightProbeGrids!==ac(w.state.lightProbeGridArray)?ct=!0:(Re.outputColorSpace!==ge||Re.toneMapping!==mt)&&(Pi=!0):(ct=!0,Re.__version=G.version);let Vt=Re.currentProgram;(ct===!0||Pi===!0)&&(Vt=Pi===!0?Gd(G,O,V,ge,mt):Ws(G,O,V),L&&G.isNodeMaterial&&L.onUpdateProgram(G,Vt,Re));let Cr=!1,ui=!1,Li=!1;const at=Vt.getUniforms(),Nt=Re.uniforms;if(he.useProgram(Vt.program)&&(Cr=!0,ui=!0,Li=!0),G.id!==X&&(X=G.id,ui=!0),Cr||$!==E){he.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",E.projectionMatrix),at.setValue(F,"viewMatrix",E.matrixWorldInverse);const Rt=at.map.cameraPosition;Rt!==void 0&&Rt.setValue(F,Ve.setFromMatrixPosition(E.matrixWorld)),ft.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&at.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,ui=!0,Li=!0)}if(Re.needsLights&&(qt.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",qt.state.sunShadowMap,He),qt.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",qt.state.directionalShadowMap,He),qt.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",qt.state.spotShadowMap,He),qt.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",qt.state.pointShadowMap,He)),V.isSkinnedMesh){at.setOptional(F,V,"bindMatrix"),at.setOptional(F,V,"bindMatrixInverse");const gt=V.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),at.setValue(F,"boneTexture",gt.boneTexture,He))}V.isBatchedMesh&&(at.setOptional(F,V,"batchingTexture"),at.setValue(F,"batchingTexture",V._matricesTexture,He),at.setOptional(F,V,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",V._indirectTexture,He),at.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",V._colorsTexture,He));const Sn=Y.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&I.update(V,Y,Vt),(ui||Re.receiveShadow!==V.receiveShadow)&&(Re.receiveShadow=V.receiveShadow,at.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(Nt.envMapIntensity.value=O.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=av()),ui){if(at.setValue(F,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Wd(Nt,Li),me&&G.fog===!0&&ue.refreshFogUniforms(Nt,me),ue.refreshMaterialUniforms(Nt,G,le,De,w.state.transmissionRenderTarget[E.id]),Re.needsLights&&Re.numLightProbeGrids>0){const gt=S;let Rt=0;for(const Dn of w.state.lightProbeGridArray)Dn.texture!==null&&(gt.textures[Rt]=Dn.texture,gt.min[Rt]=Dn.boundingBox.min,gt.max[Rt]=Dn.boundingBox.max,gt.resolution[Rt]=Dn.resolution,gt.intensity[Rt]=Dn.intensity,Rt++);for(const Dn in gt)gt[Dn].length=Rt;Nt.probesSH.value=gt.textures,Nt.probesMin.value=gt.min,Nt.probesMax.value=gt.max,Nt.probesResolution.value=gt.resolution,Nt.probesIntensity.value=gt.intensity}ga.upload(F,oc(Re),Nt,He)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ga.upload(F,oc(Re),Nt,He),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&at.setValue(F,"center",V.center),at.setValue(F,"modelViewMatrix",V.modelViewMatrix),at.setValue(F,"normalMatrix",V.normalMatrix),at.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const gt=G.uniformsGroups;for(let Rt=0,Dn=gt.length;Rt<Dn;Rt++){const hc=gt[Rt];Se.update(hc,Vt),Se.bind(hc,Vt)}}return Vt}function Wd(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Xd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,O,Y){const G=ke.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=O,ke.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const Y=ke.get(E);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Y=0){Z=E,W=O,z=Y;let G=null,V=!1,me=!1;if(E){const ge=ke.get(E);if(ge.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,ge.__webglFramebuffer),ae.copy(E.viewport),_e.copy(E.scissor),j=E.scissorTest,he.viewport(ae),he.scissor(_e),he.setScissorTest(j),X=-1;return}else if(ge.__webglFramebuffer===void 0)He.setupRenderTarget(E);else if(ge.__hasExternalTextures)He.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Be=E.depthTexture;if(ge.__boundDepthTexture!==Be){if(Be!==null&&ke.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(E)}}const be=E.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);const Oe=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?G=Oe[O][Y]:G=Oe[O],V=!0):E.samples>0&&He.useMultisampledRTT(E)===!1?G=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?G=Oe[Y]:G=Oe,ae.copy(E.viewport),_e.copy(E.scissor),j=E.scissorTest}else ae.copy(Ue).multiplyScalar(le).round(),_e.copy(Xe).multiplyScalar(le).round(),j=st;if(Y!==0&&(G=C),he.bindFramebuffer(F.FRAMEBUFFER,G)&&he.drawBuffers(E,G),he.viewport(ae),he.scissor(_e),he.setScissorTest(j),V){const ge=ke.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,Y)}else if(me){const ge=O;for(let be=0;be<E.textures.length;be++){const Oe=ke.get(E.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,Oe.__webglTexture,Y,ge)}}else if(E!==null&&Y!==0){const ge=ke.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,Y)}X=-1};function cc(E){const O=ke.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=ft.textureFormatReadable(E.format),O.__typeReadable=ft.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Y,G,V,me,Ae,ge=0){if(!(E&&E.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be){const Oe=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,be);try{const Be=E.textures[ge],tt=Be.format,Ce=Be.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ge);const je=cc(Be);if(je.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-G&&Y>=0&&Y<=E.height-V&&F.readPixels(O,Y,G,V,oe.convert(tt),oe.convert(Ce),me)}finally{he.bindFramebuffer(F.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,O,Y,G,V,me,Ae,ge=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be)if(O>=0&&O<=E.width-G&&Y>=0&&Y<=E.height-V){const Oe=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,be);const Be=E.textures[ge],tt=Be.format,Ce=Be.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ge);const je=cc(Be);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(O,Y,G,V,oe.convert(tt),oe.convert(Ce),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(F.READ_FRAMEBUFFER,Oe);const mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nf(F,mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(St),F.deleteSync(mt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Y=0){const G=Math.pow(2,-Y),V=Math.floor(E.image.width*G),me=Math.floor(E.image.height*G),Ae=O!==null?O.x:0,ge=O!==null?O.y:0;He.setTexture2D(E,0),he.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Ae,ge,V,me),he.unbindTexture()},this.copyTextureToTexture=function(E,O,Y=null,G=null,V=0,me=0){let Ae,ge,be,Oe,Be,tt,Ce,je,St;const mt=E.isCompressedTexture?E.mipmaps[me]:E.image;if(Y!==null)Ae=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,be=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,Be=Y.min.y,tt=Y.isBox3?Y.min.z:0;else{const at=Math.pow(2,-V);Ae=Math.floor(E.width*at),ge=Math.floor(E.height*at),E.isDataArrayTexture?be=mt.depth:E.isData3DTexture?be=Math.floor(mt.depth*at):be=1,Oe=0,Be=0,tt=0}G!==null?(Ce=G.x,je=G.y,St=G.z):(Ce=0,je=0,St=0);const pt=oe.convert(O.format),Gt=oe.convert(O.type);let Re;O.isData3DTexture?(He.setTexture3D(O,0),Re=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(He.setTexture2DArray(O,0),Re=F.TEXTURE_2D_ARRAY):(He.setTexture2D(O,0),Re=F.TEXTURE_2D),he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const qt=he.getParameter(F.UNPACK_ROW_LENGTH),ct=he.getParameter(F.UNPACK_IMAGE_HEIGHT),Pi=he.getParameter(F.UNPACK_SKIP_PIXELS),Vt=he.getParameter(F.UNPACK_SKIP_ROWS),Cr=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Oe),he.pixelStorei(F.UNPACK_SKIP_ROWS,Be),he.pixelStorei(F.UNPACK_SKIP_IMAGES,tt);const ui=E.isDataArrayTexture||E.isData3DTexture,Li=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const at=ke.get(E),Nt=ke.get(O),Sn=ke.get(at.__renderTarget),gt=ke.get(Nt.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,Sn.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Rt=0;Rt<be;Rt++)ui&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,V,tt+Rt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(O).__webglTexture,me,St+Rt)),F.blitFramebuffer(Oe,Be,Oe+Ae,Be+ge,Ce,je,Ce+Ae,je+ge,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||ke.has(E)){const at=ke.get(E),Nt=ke.get(O);he.bindFramebuffer(F.READ_FRAMEBUFFER,D),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Sn=0;Sn<be;Sn++)ui?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,V,tt+Sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,V),Li?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.__webglTexture,me,St+Sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,me),V!==0?F.blitFramebuffer(Oe,Be,Oe+Ae,Be+ge,Ce,je,Ce+Ae,je+ge,F.COLOR_BUFFER_BIT,F.NEAREST):Li?F.copyTexSubImage3D(Re,me,Ce,je,St+Sn,Oe,Be,Ae,ge):F.copyTexSubImage2D(Re,me,Ce,je,Oe,Be,Ae,ge);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Li?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Re,me,Ce,je,St,Ae,ge,be,pt,Gt,mt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,me,Ce,je,St,mt.width,mt.height,be,pt,mt.data):F.texSubImage3D(Re,me,Ce,je,St,Ae,ge,be,pt,Gt,mt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,me,Ce,je,Ae,ge,pt,Gt,mt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,me,Ce,je,mt.width,mt.height,pt,mt.data):F.texSubImage2D(F.TEXTURE_2D,me,Ce,je,Ae,ge,pt,Gt,mt);he.pixelStorei(F.UNPACK_ROW_LENGTH,qt),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Pi),he.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),he.pixelStorei(F.UNPACK_SKIP_IMAGES,Cr),me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Re),he.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&He.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?He.setTextureCube(E,0):E.isData3DTexture?He.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?He.setTexture2DArray(E,0):He.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){W=0,z=0,Z=null,he.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const lv=120,cv=200,hv=350,uv=6,xs=(i,e)=>i===e||!!i&&!!e&&i.kind===e.kind&&(i.kind==="key"?i.midi===e.midi:i.id===e.id&&(i.kind!=="option"||i.index===e.index));class dv{constructor(e){this.d=e;const{canvas:t}=e,{signal:n}=this.abort;t.addEventListener("pointerdown",s=>this.down(s),{signal:n}),t.addEventListener("pointermove",s=>this.moveTo(s),{signal:n}),t.addEventListener("pointerup",s=>this.up(s,!0),{signal:n}),t.addEventListener("pointercancel",s=>this.up(s,!1),{signal:n}),t.addEventListener("lostpointercapture",s=>this.up(s,!1),{signal:n}),t.addEventListener("pointerleave",()=>this.leave(),{signal:n}),t.addEventListener("wheel",s=>this.wheel(s),{passive:!1,signal:n}),t.addEventListener("contextmenu",s=>s.preventDefault(),{signal:n}),window.addEventListener("blur",()=>this.cancelAll(),{signal:n})}hover=null;active=null;pointers=new Map;raycaster=new ju;abort=new AbortController;mouse=null;hoverStale=!1;lastTap=null;scroll=null;scrollEnd=null;updateHover(e){if(!this.hoverStale&&!e)return;this.hoverStale=!1;const t=this.mouse&&this.pointers.size===0?this.hit(this.mouse.x,this.mouse.y):null;xs(t,this.hover)||this.d.hw.setHover(t),this.hover=t,this.paintCursor()}cancelAll(){for(const e of[...this.pointers.keys()])this.finish(e,!1);this.endScroll(),this.leave()}dispose(){this.cancelAll(),this.abort.abort()}hit(e,t){return this.d.hw.hitTest(this.d.rig.rayAt(e,t,this.raycaster))}controlOf(e){return e.kind==="key"?void 0:this.d.ui.controls.get(e.id)}get playing(){return[...this.pointers.values()].some(e=>e.gesture.kind==="part")}down(e){if(this.pointers.has(e.pointerId)||e.button>2||e.button===1)return;const{canvas:t,rig:n}=this.d;try{t.setPointerCapture(e.pointerId)}catch{}e.pointerType==="mouse"&&(this.mouse={x:e.clientX,y:e.clientY});const s={x:e.clientX,y:e.clientY,travel:0,gesture:{kind:"idle"}};if(this.pointers.set(e.pointerId,s),this.hoverStale=!0,e.button===2||e.pointerType==="mouse"&&e.ctrlKey)s.gesture={kind:"pan"};else{const r=this.hit(e.clientX,e.clientY);if(r&&this.start(e,r)){s.gesture={kind:"part",target:r,inside:!0},n.stop();for(const a of this.pointers.values())a.gesture.kind!=="part"&&(a.gesture={kind:"idle"})}else!r&&!this.playing&&(s.gesture={kind:"rotate"})}this.paintCursor(),this.d.wake()}start(e,t){const{ui:n,hw:s}=this.d;if(t.kind==="key")return n.keyboard.press(e.pointerId,t.midi,Yd(t.depth)),!0;for(const a of this.pointers.values())if(a.gesture.kind==="part"&&xs(a.gesture.target,t))return!1;const r=this.controlOf(t);return r?(this.endScroll(),r.kind==="knob"&&(r.endNudge(),n.display.show(r.label,r.text())),s.setPressed(t,!0),this.active={target:t,touch:e.pointerType==="touch"},!0):!1}moveTo(e){e.pointerType==="mouse"&&(this.mouse={x:e.clientX,y:e.clientY}),this.hoverStale=!0,this.d.wake();const t=this.pointers.get(e.pointerId);if(!t)return;const n=e.clientX-t.x,s=e.clientY-t.y;t.travel+=Math.abs(n)+Math.abs(s);const r=t.gesture;if(r.kind==="part")this.drag(e,r,s);else if(r.kind==="pan")this.d.rig.pan(n,s);else if(r.kind==="rotate"){const a=[...this.pointers.values()].find(o=>o!==t&&o.gesture.kind==="rotate");if(!a)this.d.rig.rotate(n,s);else{const o=Math.hypot(t.x-a.x,t.y-a.y),l=Math.hypot(e.clientX-a.x,e.clientY-a.y);this.d.rig.pan(n/2,s/2),o>1&&l>1&&this.d.rig.zoom(o/l,(e.clientX+a.x)/2,(e.clientY+a.y)/2)}}t.x=e.clientX,t.y=e.clientY}drag(e,t,n){const{target:s}=t;if(s.kind==="key"){const a=e.getCoalescedEvents?.()??[];for(const o of a.length>0?a:[e]){const l=this.hit(o.clientX,o.clientY);this.d.ui.keyboard.move(e.pointerId,l?.kind==="key"?l.midi:-1)}return}const r=this.controlOf(s);if(r.kind==="knob")r.nudge(qd(n,e.shiftKey));else if(r.kind==="wheel")r.nudge(-n/lv*(r.bipolar?2:1));else{const a=xs(this.hit(e.clientX,e.clientY),s);a!==t.inside&&this.d.hw.setPressed(s,a),t.inside=a}}up(e,t){const n=this.pointers.get(e.pointerId);n&&(this.finish(e.pointerId,t),t&&this.tap(e,n))}finish(e,t){const n=this.pointers.get(e);if(this.pointers.delete(e),this.hoverStale=!0,this.d.wake(),n.gesture.kind==="part"){const{target:s,inside:r}=n.gesture;if(s.kind==="key")this.d.ui.keyboard.release(e);else{this.d.hw.setPressed(s,!1),xs(this.active?.target??null,s)&&(this.active=null);const a=this.controlOf(s);a.kind==="knob"?a.endNudge():a.kind==="wheel"?a.release():t&&r&&(a.kind==="button"?a.press():s.kind==="option"&&a.pick(s.index))}}this.paintCursor()}tap(e,t){const n=t.gesture;if(t.travel>uv||n.kind!=="rotate"&&!(n.kind==="part"&&n.target.kind==="knob")){this.lastTap=null;return}const s=n.kind==="part"?n.target:null,r=this.lastTap;if(this.lastTap={target:s,time:e.timeStamp,x:e.clientX,y:e.clientY},!r||e.timeStamp-r.time>hv||!xs(r.target,s)||Math.hypot(e.clientX-r.x,e.clientY-r.y)>24)return;if(this.lastTap=null,!s)return this.d.onHome();const a=this.controlOf(s);a?.kind==="knob"&&a.reset()}leave(){this.mouse=null,this.hoverStale=!0,this.d.wake()}wheel(e){e.preventDefault();const{rig:t}=this.d,n=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:1,s=l=>{this.playing||t.zoom(Math.exp((e.deltaY||e.deltaX)*n*l),e.clientX,e.clientY)};if(e.ctrlKey)return s(.01);const r=!this.scroll||e.timeStamp-this.scroll.time>cv;this.scroll={target:r?this.hit(e.clientX,e.clientY):this.scroll.target,time:e.timeStamp};const{target:a}=this.scroll,o=a?this.controlOf(a):void 0;if(o?.kind!=="knob"&&o?.kind!=="wheel")return s(.0012);uc(e)&&(t.stop(),this.scrollEnd&&this.scrollEnd.control!==o&&this.endScroll(),o.kind==="knob"?o.nudge(Zd(e)):o.nudge(uc(e)*.05),clearTimeout(this.scrollEnd?.timer),this.scrollEnd={control:o,timer:window.setTimeout(()=>this.endScroll(),250)})}endScroll(){if(!this.scrollEnd)return;const{control:e,timer:t}=this.scrollEnd;clearTimeout(t),this.scrollEnd=null,![...this.pointers.values()].some(s=>s.gesture.kind==="part"&&this.controlOf(s.gesture.target)===e)&&(e.kind==="knob"?e.endNudge():e.kind==="wheel"&&e.release())}paintCursor(){let e="grab";const t=this.active?.target??this.hover,n=[...this.pointers.values()].find(r=>r.gesture.kind!=="idle")?.gesture.kind;n==="rotate"||n==="pan"?e="grabbing":n==="part"&&!this.active?e="pointer":t&&(e=t.kind==="knob"||t.kind==="wheel"?"ns-resize":"pointer");const{style:s}=this.d.canvas;s.cursor!==e&&(s.cursor=e)}}const Ct={innerW:62,woodT:2.2,totalW:66.4,footH:.8,frontZ:20.6,backZ:-18.6},Kt={x:0,w:62,h:24.2,tiltDeg:14,thickness:.3,frontEdgeY:7.2,frontEdgeZ:5.2,originY:7.2+24.2/2*Math.sin(14*Math.PI/180),originZ:5.2-24.2/2*Math.cos(14*Math.PI/180)},Fe={low:48,count:37,x0:-21.7,pitch:2.35,whiteW:2.25,whiteTopY:5.8,whiteH:2,backZ:6.2,frontZ:19.6,blackW:1.3,blackTopW:1,blackLen:8.6,blackH:1.1,pivotY:4.8,pivotZ:0,whitePressDeg:2.4,blackPressDeg:2.8},fv={1:-.18,3:.18,6:-.24,8:0,10:.24},Si={y:7.22,z:5.72,w:.8,d:.24,h:.06},_o={r:.16,whiteZ:17.4,blackZ:13.6},_l={size:.62,z:18.5,color:"#6f6a60"},_n={x:-26.4,y:6,z:13.4,w:9.2,d:14.4},Ot={wheelPitch:{x:-28.4,z:12.6,label:"PITCH",labelZ:17.4},wheelMod:{x:-24.6,z:12.6,label:"MOD",labelZ:17.4},radius:3.4,width:1.5,axisY:3.8,slotW:1.9,slotLen:6.4,throwDeg:45,labelSize:.55},$t={knob:{sm:{r:.78,h:1.1},md:{r:.95,h:1.25},lg:{r:1.3,h:1.25},tickIn:.14,tickOut:.32,tickW:.05,sweepDeg:270,hitScale:1.3},button:{w:1.1,d:.6,h:.38,press:.16,ledW:.5,ledD:.13,ledDy:.13,hitW:1.5,hitD:1.35,hitDy:-.225},buttonLg:{w:2.6,d:.95,h:.42,press:.16,ledW:1.2,ledD:.14,ledDy:.22,hitW:3.6,hitD:1.9,hitDy:-.35},bezel:{r:.24,h:.03},pad:{h:.45,press:.14,radius:.16,ledW:2.2,ledD:.16,ledDy:.45,nameW:4.1},selectLed:{r:.14}},pv=[{id:"header",title:"",x:0,y:9.95,w:61,h:3.5},{id:"voice",title:"VOICE",x:-23.613,y:5.775,w:13.775,h:4.45},{id:"osc1",title:"OSCILLATOR 1",x:-9.438,y:5.775,w:14.175,h:4.45},{id:"osc2",title:"OSCILLATOR 2",x:7.038,y:5.775,w:18.375,h:4.45},{id:"mixer",title:"MIXER",x:23.462,y:5.775,w:14.075,h:4.45},{id:"lpf",title:"LOW-PASS FILTER",x:-20.988,y:1.125,w:19.025,h:4.45},{id:"hpf",title:"HIGH-PASS FILTER",x:-5.563,y:1.125,w:11.425,h:4.45},{id:"filterEnv",title:"FILTER ENVELOPE",x:7.063,y:1.125,w:13.425,h:4.45},{id:"ampEnv",title:"AMPLIFIER ENVELOPE",x:22.237,y:1.125,w:16.525,h:4.45},{id:"lfo",title:"LFO",x:-19.833,y:-3.85,w:21.333,h:5.1},{id:"polyMod",title:"POLY MOD",x:-2.1,y:-3.85,w:13.733,h:5.1},{id:"chord",title:"CHORD",x:17.733,y:-3.85,w:25.533,h:5.1},{id:"effects",title:"EFFECTS",x:-13.25,y:-9.15,w:34.5,h:5.1},{id:"arp",title:"ARPEGGIATOR",x:17.35,y:-9.15,w:26.3,h:5.1}],dd={display:{section:"header",kind:"window",x:0,y:10.02,w:26,h:2.5},hold:{section:"header",kind:"button",x:21.2,y:10.2,color:"blue",momentary:!1,label:"HOLD"},master:{section:"header",kind:"knob",x:26.6,y:10.04,size:"lg",ticks:11,label:"MASTER"},unison:{section:"voice",kind:"button",x:-28.313,y:6.55,color:"blue",momentary:!1,label:"UNISON"},glideOn:{section:"voice",kind:"button",x:-28.313,y:4.95,color:"blue",momentary:!1,label:"GLIDE"},unisonDetune:{section:"voice",kind:"knob",x:-25.113,y:5.45,size:"sm",ticks:11,label:"DETUNE"},glideRate:{section:"voice",kind:"knob",x:-22.212,y:5.45,size:"sm",ticks:11,label:"GLIDE"},slop:{section:"voice",kind:"knob",x:-19.313,y:5.45,size:"sm",ticks:11,label:"SLOP"},osc1Freq:{section:"osc1",kind:"knob",x:-14.238,y:5.45,size:"md",ticks:11,label:"FREQ"},osc1Shape:{section:"osc1",kind:"knob",x:-11.038,y:5.45,size:"md",ticks:11,label:"SHAPE"},osc1Pw:{section:"osc1",kind:"knob",x:-7.837,y:5.45,size:"md",ticks:11,label:"PULSE W"},osc1Sync:{section:"osc1",kind:"button",x:-4.738,y:5.75,color:"blue",momentary:!1,label:"SYNC"},osc2Freq:{section:"osc2",kind:"knob",x:.137,y:5.45,size:"md",ticks:11,label:"FREQ"},osc2Fine:{section:"osc2",kind:"knob",x:3.337,y:5.45,size:"md",ticks:11,label:"FINE"},osc2Shape:{section:"osc2",kind:"knob",x:6.538,y:5.45,size:"md",ticks:11,label:"SHAPE"},osc2Pw:{section:"osc2",kind:"knob",x:9.737,y:5.45,size:"md",ticks:11,label:"PULSE W"},osc2LowFreq:{section:"osc2",kind:"button",x:13.438,y:6.55,color:"blue",momentary:!1,label:"LOW FREQ"},osc2KeyTrack:{section:"osc2",kind:"button",x:13.438,y:4.95,color:"blue",momentary:!1,label:"KEY TRACK"},mixOsc1:{section:"mixer",kind:"knob",x:18.712,y:5.45,size:"md",ticks:11,label:"OSC 1"},mixOsc2:{section:"mixer",kind:"knob",x:21.813,y:5.45,size:"md",ticks:11,label:"OSC 2"},mixSub:{section:"mixer",kind:"knob",x:24.913,y:5.45,size:"md",ticks:11,label:"SUB OSC"},mixNoise:{section:"mixer",kind:"knob",x:28.013,y:5.45,size:"md",ticks:11,label:"NOISE"},lpfCutoff:{section:"lpf",kind:"knob",x:-27.988,y:.8,size:"lg",ticks:11,label:"CUTOFF"},lpfRes:{section:"lpf",kind:"knob",x:-24.288,y:.8,size:"md",ticks:11,label:"RESONANCE"},lpfEnvAmt:{section:"lpf",kind:"knob",x:-20.887,y:.8,size:"md",ticks:11,label:"ENV AMT"},lpfVelocity:{section:"lpf",kind:"button",x:-17.587,y:1.1,color:"blue",momentary:!1,label:"VELOCITY"},lpfKeyTrack:{section:"lpf",kind:"select",x:-15.387,y:2.1,label:"KEY AMT",options:[{value:"off",text:"OFF",x:-15.227,y:1.36,hit:{x:-13.988,y:1.36,w:2.8,h:.7}},{value:"half",text:"HALF",x:-15.227,y:.66,hit:{x:-13.988,y:.66,w:2.8,h:.7}},{value:"full",text:"FULL",x:-15.227,y:-.04,hit:{x:-13.988,y:-.04,w:2.8,h:.7}}]},hpfCutoff:{section:"hpf",kind:"knob",x:-8.963,y:.8,size:"md",ticks:11,label:"CUTOFF"},hpfRes:{section:"hpf",kind:"knob",x:-5.563,y:.8,size:"md",ticks:11,label:"RESONANCE"},hpfEnvAmt:{section:"hpf",kind:"knob",x:-2.163,y:.8,size:"md",ticks:11,label:"ENV AMT"},fAttack:{section:"filterEnv",kind:"knob",x:2.563,y:.8,size:"md",ticks:11,label:"ATTACK"},fDecay:{section:"filterEnv",kind:"knob",x:5.563,y:.8,size:"md",ticks:11,label:"DECAY"},fSustain:{section:"filterEnv",kind:"knob",x:8.563,y:.8,size:"md",ticks:11,label:"SUSTAIN"},fRelease:{section:"filterEnv",kind:"knob",x:11.563,y:.8,size:"md",ticks:11,label:"RELEASE"},aAttack:{section:"ampEnv",kind:"knob",x:16.188,y:.8,size:"md",ticks:11,label:"ATTACK"},aDecay:{section:"ampEnv",kind:"knob",x:19.188,y:.8,size:"md",ticks:11,label:"DECAY"},aSustain:{section:"ampEnv",kind:"knob",x:22.188,y:.8,size:"md",ticks:11,label:"SUSTAIN"},aRelease:{section:"ampEnv",kind:"knob",x:25.188,y:.8,size:"md",ticks:11,label:"RELEASE"},aVelocity:{section:"ampEnv",kind:"button",x:28.087,y:1.1,color:"blue",momentary:!1,label:"VELOCITY"},lfoFreq:{section:"lfo",kind:"knob",x:-28.433,y:-4.05,size:"md",ticks:11,label:"FREQUENCY"},lfoAmt:{section:"lfo",kind:"knob",x:-25.133,y:-4.05,size:"md",ticks:11,label:"INIT AMT"},lfoShape:{section:"lfo",kind:"select",x:-23.333,y:-2.5,label:"SHAPE",options:[{value:"tri",text:"TRI",x:-23.173,y:-3.24,hit:{x:-21.833,y:-3.24,w:3,h:.7}},{value:"revsaw",text:"REV SAW",x:-23.173,y:-3.94,hit:{x:-21.833,y:-3.94,w:3,h:.7}},{value:"saw",text:"SAW",x:-23.173,y:-4.64,hit:{x:-21.833,y:-4.64,w:3,h:.7}},{value:"square",text:"SQUARE",x:-23.173,y:-5.34,hit:{x:-21.833,y:-5.34,w:3,h:.7}},{value:"random",text:"RANDOM",x:-23.173,y:-6.04,hit:{x:-21.833,y:-6.04,w:3,h:.7}}]},lfoOsc1:{section:"lfo",kind:"button",x:-18.233,y:-3.35,color:"blue",momentary:!1,label:"OSC1 FREQ"},lfoOsc2:{section:"lfo",kind:"button",x:-14.833,y:-3.35,color:"blue",momentary:!1,label:"OSC2 FREQ"},lfoPw:{section:"lfo",kind:"button",x:-11.433,y:-3.35,color:"blue",momentary:!1,label:"PULSE W"},lfoLpf:{section:"lfo",kind:"button",x:-18.233,y:-5.05,color:"blue",momentary:!1,label:"LOW-PASS"},lfoHpf:{section:"lfo",kind:"button",x:-14.833,y:-5.05,color:"blue",momentary:!1,label:"HIGH-PASS"},lfoAmp:{section:"lfo",kind:"button",x:-11.433,y:-5.05,color:"blue",momentary:!1,label:"AMP"},pmFEnvAmt:{section:"polyMod",kind:"knob",x:-7.2,y:-4.05,size:"md",ticks:11,label:"FILT ENV"},pmOsc2Amt:{section:"polyMod",kind:"knob",x:-4.4,y:-4.05,size:"md",ticks:11,label:"OSC 2"},pmOsc1Freq:{section:"polyMod",kind:"button",x:-1.2,y:-3.35,color:"blue",momentary:!1,label:"OSC1 FREQ"},pmOsc1Shape:{section:"polyMod",kind:"button",x:2.5,y:-3.35,color:"blue",momentary:!1,label:"OSC1 SHAPE"},pmLpf:{section:"polyMod",kind:"button",x:-1.2,y:-5.05,color:"blue",momentary:!1,label:"LOW-PASS"},pmHpf:{section:"polyMod",kind:"button",x:2.5,y:-5.05,color:"blue",momentary:!1,label:"HIGH-PASS"},chordOn:{section:"chord",kind:"button",x:7.233,y:-3.75,color:"blue",momentary:!1,label:"CHORD ON"},chordType:{section:"chord",kind:"select",x:9.833,y:-2.65,label:"TYPE",options:[{value:"scale",text:"SCALE",x:9.993,y:-3.39,hit:{x:11.533,y:-3.39,w:3.4,h:1.15}},{value:"maj",text:"MAJ",x:13.493,y:-3.39,hit:{x:15.033,y:-3.39,w:3.4,h:1.15}},{value:"min",text:"MIN",x:16.993,y:-3.39,hit:{x:18.533,y:-3.39,w:3.4,h:1.15}},{value:"7th",text:"7TH",x:20.493,y:-3.39,hit:{x:22.033,y:-3.39,w:3.4,h:1.15}},{value:"maj7",text:"MAJ7",x:9.993,y:-4.54,hit:{x:11.533,y:-4.54,w:3.4,h:1.15}},{value:"min7",text:"MIN7",x:13.493,y:-4.54,hit:{x:15.033,y:-4.54,w:3.4,h:1.15}},{value:"sus4",text:"SUS4",x:16.993,y:-4.54,hit:{x:18.533,y:-4.54,w:3.4,h:1.15}},{value:"add9",text:"ADD9",x:20.493,y:-4.54,hit:{x:22.033,y:-4.54,w:3.4,h:1.15}}]},chordInv:{section:"chord",kind:"knob",x:27.033,y:-4.05,size:"md",ticks:4,label:"INVERSION"},fxOn:{section:"effects",kind:"button",x:-29.4,y:-9.05,color:"blue",momentary:!1,label:"ON"},distortion:{section:"effects",kind:"knob",x:-27.1,y:-9.35,size:"md",ticks:11,label:"DISTORTION"},fx1Type:{section:"effects",kind:"select",x:-25.15,y:-7.8,label:"FX 1",options:[{value:"off",text:"OFF",x:-24.99,y:-8.54,hit:{x:-23.625,y:-8.54,w:3.05,h:.7}},{value:"bbd",text:"BBD DLY",x:-21.84,y:-8.54,hit:{x:-20.475,y:-8.54,w:3.05,h:.7}},{value:"ddl",text:"DIG DLY",x:-24.99,y:-9.24,hit:{x:-23.625,y:-9.24,w:3.05,h:.7}},{value:"chorus",text:"CHORUS",x:-21.84,y:-9.24,hit:{x:-20.475,y:-9.24,w:3.05,h:.7}},{value:"phaser",text:"PHASER",x:-24.99,y:-9.94,hit:{x:-23.625,y:-9.94,w:3.05,h:.7}},{value:"ringmod",text:"RING MOD",x:-21.84,y:-9.94,hit:{x:-20.475,y:-9.94,w:3.05,h:.7}},{value:"hall",text:"HALL",x:-24.99,y:-10.64,hit:{x:-23.625,y:-10.64,w:3.05,h:.7}},{value:"room",text:"ROOM",x:-21.84,y:-10.64,hit:{x:-20.475,y:-10.64,w:3.05,h:.7}},{value:"plate",text:"PLATE",x:-24.99,y:-11.34,hit:{x:-23.625,y:-11.34,w:3.05,h:.7}},{value:"spring",text:"SPRING",x:-21.84,y:-11.34,hit:{x:-20.475,y:-11.34,w:3.05,h:.7}}]},fx1Mix:{section:"effects",kind:"knob",x:-17.55,y:-9.35,size:"sm",ticks:11,label:"MIX"},fx1P1:{section:"effects",kind:"knob",x:-14.87,y:-9.35,size:"sm",ticks:11,label:"PARAM 1"},fx1P2:{section:"effects",kind:"knob",x:-12.19,y:-9.35,size:"sm",ticks:11,label:"PARAM 2"},fx2Type:{section:"effects",kind:"select",x:-10.45,y:-7.8,label:"FX 2",options:[{value:"off",text:"OFF",x:-10.29,y:-8.54,hit:{x:-8.925,y:-8.54,w:3.05,h:.7}},{value:"bbd",text:"BBD DLY",x:-7.14,y:-8.54,hit:{x:-5.775,y:-8.54,w:3.05,h:.7}},{value:"ddl",text:"DIG DLY",x:-10.29,y:-9.24,hit:{x:-8.925,y:-9.24,w:3.05,h:.7}},{value:"chorus",text:"CHORUS",x:-7.14,y:-9.24,hit:{x:-5.775,y:-9.24,w:3.05,h:.7}},{value:"phaser",text:"PHASER",x:-10.29,y:-9.94,hit:{x:-8.925,y:-9.94,w:3.05,h:.7}},{value:"ringmod",text:"RING MOD",x:-7.14,y:-9.94,hit:{x:-5.775,y:-9.94,w:3.05,h:.7}},{value:"hall",text:"HALL",x:-10.29,y:-10.64,hit:{x:-8.925,y:-10.64,w:3.05,h:.7}},{value:"room",text:"ROOM",x:-7.14,y:-10.64,hit:{x:-5.775,y:-10.64,w:3.05,h:.7}},{value:"plate",text:"PLATE",x:-10.29,y:-11.34,hit:{x:-8.925,y:-11.34,w:3.05,h:.7}},{value:"spring",text:"SPRING",x:-7.14,y:-11.34,hit:{x:-5.775,y:-11.34,w:3.05,h:.7}}]},fx2Mix:{section:"effects",kind:"knob",x:-2.85,y:-9.35,size:"sm",ticks:11,label:"MIX"},fx2P1:{section:"effects",kind:"knob",x:-.17,y:-9.35,size:"sm",ticks:11,label:"PARAM 1"},fx2P2:{section:"effects",kind:"knob",x:2.51,y:-9.35,size:"sm",ticks:11,label:"PARAM 2"},arpOn:{section:"arp",kind:"button",x:6.1,y:-9.05,color:"blue",momentary:!1,label:"ARP ON"},arpMode:{section:"arp",kind:"select",x:8.5,y:-7.8,label:"MODE",options:[{value:"up",text:"UP",x:8.66,y:-8.54,hit:{x:10.25,y:-8.54,w:3.5,h:.7}},{value:"down",text:"DOWN",x:8.66,y:-9.24,hit:{x:10.25,y:-9.24,w:3.5,h:.7}},{value:"updown",text:"UP+DOWN",x:8.66,y:-9.94,hit:{x:10.25,y:-9.94,w:3.5,h:.7}},{value:"random",text:"RANDOM",x:8.66,y:-10.64,hit:{x:10.25,y:-10.64,w:3.5,h:.7}},{value:"assign",text:"ASSIGN",x:8.66,y:-11.34,hit:{x:10.25,y:-11.34,w:3.5,h:.7}}]},arpRange:{section:"arp",kind:"select",x:13.2,y:-7.8,label:"RANGE",options:[{value:1,text:"1 OCT",x:13.36,y:-8.54,hit:{x:14.6,y:-8.54,w:2.8,h:.7}},{value:2,text:"2 OCT",x:13.36,y:-9.24,hit:{x:14.6,y:-9.24,w:2.8,h:.7}},{value:3,text:"3 OCT",x:13.36,y:-9.94,hit:{x:14.6,y:-9.94,w:2.8,h:.7}}]},bpm:{section:"arp",kind:"knob",x:18.9,y:-9.35,size:"md",ticks:11,label:"BPM"},timeDiv:{section:"arp",kind:"select",x:22.5,y:-7.8,label:"TIME",options:[{value:"1/4",text:"1/4",x:22.66,y:-8.54,hit:{x:23.95,y:-8.54,w:2.9,h:.7}},{value:"1/8",text:"1/8",x:25.66,y:-8.54,hit:{x:26.95,y:-8.54,w:2.9,h:.7}},{value:"1/8T",text:"1/8T",x:22.66,y:-9.24,hit:{x:23.95,y:-9.24,w:2.9,h:.7}},{value:"1/16",text:"1/16",x:25.66,y:-9.24,hit:{x:26.95,y:-9.24,w:2.9,h:.7}},{value:"1/16T",text:"1/16T",x:22.66,y:-9.94,hit:{x:23.95,y:-9.94,w:2.9,h:.7}},{value:"1/32",text:"1/32",x:25.66,y:-9.94,hit:{x:26.95,y:-9.94,w:2.9,h:.7}}]}},mv=[{text:La,x:-29.9,y:10.5,size:1.75,weight:700,track:.06,align:"left",color:"cream"},{text:"SIX-VOICE POLYSYNTH",x:-29.85,y:9.05,size:.545,weight:600,track:.12,align:"left",color:"creamDim"},{text:"POWER",x:16.6,y:8.44,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"HOLD",x:21.2,y:9.56,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"MASTER",x:26.6,y:8.44,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"VOICE",x:-30.15,y:7.6,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"UNISON",x:-28.313,y:5.91,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"GLIDE",x:-28.313,y:4.31,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DETUNE",x:-25.113,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"GLIDE",x:-22.212,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SLOP",x:-19.313,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSCILLATOR 1",x:-16.175,y:7.6,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"FREQ",x:-14.238,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SHAPE",x:-11.038,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PULSE W",x:-7.837,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SYNC",x:-4.738,y:5.11,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSCILLATOR 2",x:-1.8,y:7.6,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"FREQ",x:.137,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"FINE",x:3.337,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SHAPE",x:6.538,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PULSE W",x:9.737,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LOW FREQ",x:13.438,y:5.91,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"KEY TRACK",x:13.438,y:4.31,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"MIXER",x:16.775,y:7.6,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"OSC 1",x:18.712,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSC 2",x:21.813,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SUB OSC",x:24.913,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"NOISE",x:28.013,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LOW-PASS FILTER",x:-30.15,y:2.95,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"CUTOFF",x:-27.988,y:-.8,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"RESONANCE",x:-24.288,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"ENV AMT",x:-20.887,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"VELOCITY",x:-17.587,y:.46,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"KEY AMT",x:-15.387,y:2.1,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"OFF",x:-14.907,y:1.36,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"HALF",x:-14.907,y:.66,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"FULL",x:-14.907,y:-.04,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"HIGH-PASS FILTER",x:-10.925,y:2.95,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"CUTOFF",x:-8.963,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"RESONANCE",x:-5.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"ENV AMT",x:-2.163,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"FILTER ENVELOPE",x:.7,y:2.95,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"ATTACK",x:2.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DECAY",x:5.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SUSTAIN",x:8.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"RELEASE",x:11.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"AMPLIFIER ENVELOPE",x:14.325,y:2.95,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"ATTACK",x:16.188,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DECAY",x:19.188,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SUSTAIN",x:22.188,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"RELEASE",x:25.188,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"VELOCITY",x:28.087,y:.46,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LFO",x:-30.15,y:-1.7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"FREQUENCY",x:-28.433,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"INIT AMT",x:-25.133,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SHAPE",x:-23.333,y:-2.5,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"TRI",x:-22.853,y:-3.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"REV SAW",x:-22.853,y:-3.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SAW",x:-22.853,y:-4.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SQUARE",x:-22.853,y:-5.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RANDOM",x:-22.853,y:-6.04,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"DESTINATION",x:-14.783,y:-2.5,size:.545,weight:600,track:.08,align:"center",color:"creamDim"},{text:"OSC1 FREQ",x:-18.233,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSC2 FREQ",x:-14.833,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PULSE W",x:-11.433,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LOW-PASS",x:-18.233,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"HIGH-PASS",x:-14.833,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"AMP",x:-11.433,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"POLY MOD",x:-8.617,y:-1.7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"FILT ENV",x:-7.2,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSC 2",x:-4.4,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DESTINATION",x:.75,y:-2.5,size:.545,weight:600,track:.08,align:"center",color:"creamDim"},{text:"OSC1 FREQ",x:-1.2,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSC1 SHAPE",x:2.5,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LOW-PASS",x:-1.2,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"HIGH-PASS",x:2.5,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"CHORD",x:5.317,y:-1.7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"CHORD ON",x:7.233,y:-4.39,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"TYPE",x:9.833,y:-2.65,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"SCALE",x:10.313,y:-3.39,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MAJ",x:13.813,y:-3.39,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MIN",x:17.313,y:-3.39,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"7TH",x:20.813,y:-3.39,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MAJ7",x:10.313,y:-4.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MIN7",x:13.813,y:-4.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SUS4",x:17.313,y:-4.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"ADD9",x:20.813,y:-4.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"INVERSION",x:27.033,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"EFFECTS",x:-30.15,y:-7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"ON",x:-29.4,y:-9.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DISTORTION",x:-27.1,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"FX 1",x:-25.15,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"OFF",x:-24.67,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"BBD DLY",x:-21.52,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"DIG DLY",x:-24.67,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"CHORUS",x:-21.52,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"PHASER",x:-24.67,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RING MOD",x:-21.52,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"HALL",x:-24.67,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"ROOM",x:-21.52,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"PLATE",x:-24.67,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SPRING",x:-21.52,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MIX",x:-17.55,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PARAM 1",x:-14.87,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PARAM 2",x:-12.19,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"FX 2",x:-10.45,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"OFF",x:-9.97,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"BBD DLY",x:-6.82,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"DIG DLY",x:-9.97,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"CHORUS",x:-6.82,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"PHASER",x:-9.97,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RING MOD",x:-6.82,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"HALL",x:-9.97,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"ROOM",x:-6.82,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"PLATE",x:-9.97,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SPRING",x:-6.82,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MIX",x:-2.85,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PARAM 1",x:-.17,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PARAM 2",x:2.51,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"ARPEGGIATOR",x:4.55,y:-7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"ARP ON",x:6.1,y:-9.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"MODE",x:8.5,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"UP",x:8.98,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"DOWN",x:8.98,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"UP+DOWN",x:8.98,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RANDOM",x:8.98,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"ASSIGN",x:8.98,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RANGE",x:13.2,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"1 OCT",x:13.68,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"2 OCT",x:13.68,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"3 OCT",x:13.68,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"BPM",x:18.9,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"TIME",x:22.5,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"1/4",x:22.98,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/8",x:25.98,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/8T",x:22.98,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/16",x:25.98,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/16T",x:22.98,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/32",x:25.98,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"}],gv=[[-19.833,-2.5,-17.076,-2.5],[-12.491,-2.5,-9.733,-2.5],[-2.8,-2.5,-1.543,-2.5],[3.043,-2.5,4.3,-2.5]],nt={id:"power",x:16.6,y:10.42,ringR:1.18,ringH:.14,gapR:.775,capR:.7,capH:.44,label:{text:"POWER",y:8.44,size:.545},plate:{x:16.6,y:8.7,w:7.2,h:6.6}},Eh={id:"synth",panel:Kt,sections:pv,controls:dd,prints:mv,printLines:gv},Jt={x:4,w:58,h:12.4,tiltDeg:34,thickness:.3,frontEdgeY:7,frontEdgeZ:-25.5,originY:7+12.4/2*Math.sin(34*Math.PI/180),originZ:-25.5-12.4/2*Math.cos(34*Math.PI/180)},vl={id:"seq",panel:Jt,sections:[{id:"link",title:"",x:-26.75,y:0,w:3.5,h:11.6},{id:"steps",title:"",x:-5,y:1.8,w:39.6,h:8},{id:"slots",title:"",x:-5,y:-4.05,w:39.6,h:3.5},{id:"transport",title:"TRANSPORT",x:21.75,y:3.25,w:13.5,h:5.1},{id:"clock",title:"CLOCK",x:21.75,y:-2.65,w:13.5,h:6.3}],controls:{steps:{section:"steps",kind:"window",x:-5,y:1.15,w:39,h:6.2,cols:16,rows:4,padX:.2,padY:.2},seqSlot:{section:"slots",kind:"select",x:-24.6,y:-3.35,label:"PATTERN",pad:{w:3.85,h:1.6},options:[{value:"user",text:"USER",x:-22.422,y:-3.35,hit:{x:-22.422,y:-3.725,w:4.25,h:2.55}},{value:"bass",text:"RUBBER BASS",x:-18.067,y:-3.35,hit:{x:-18.067,y:-3.725,w:4.25,h:2.55}},{value:"stairs",text:"GLASS STAIRS",x:-13.711,y:-3.35,hit:{x:-13.711,y:-3.725,w:4.25,h:2.55}},{value:"pads",text:"SLOW TIDE",x:-9.356,y:-3.35,hit:{x:-9.356,y:-3.725,w:4.25,h:2.55}},{value:"pulse",text:"CITY PULSE",x:-5,y:-3.35,hit:{x:-5,y:-3.725,w:4.25,h:2.55}},{value:"lanes",text:"THREE LANES",x:-.644,y:-3.35,hit:{x:-.644,y:-3.725,w:4.25,h:2.55}},{value:"breath",text:"HOLD BREATH",x:3.711,y:-3.35,hit:{x:3.711,y:-3.725,w:4.25,h:2.55}},{value:"koto",text:"WINTER KOTO",x:8.067,y:-3.35,hit:{x:8.067,y:-3.725,w:4.25,h:2.55}},{value:"spark",text:"SPARK RUN",x:12.422,y:-3.35,hit:{x:12.422,y:-3.725,w:4.25,h:2.55}}]},seqPlay:{section:"transport",kind:"button",x:17.35,y:4.15,color:"blue",momentary:!1,label:"PLAY",cap:"lg"},seqRec:{section:"transport",kind:"button",x:21.75,y:4.15,color:"red",momentary:!1,label:"RECORD",cap:"lg"},seqClear:{section:"transport",kind:"button",x:26.15,y:4.15,color:"amber",momentary:!0,label:"CLEAR",cap:"lg"},seqRest:{section:"transport",kind:"button",x:17.35,y:2.15,color:"blue",momentary:!0,label:"REST",cap:"lg"},seqTie:{section:"transport",kind:"button",x:21.75,y:2.15,color:"blue",momentary:!0,label:"TIE",cap:"lg"},seqTempo:{section:"clock",kind:"knob",x:18.1,y:-2.6,size:"lg",ticks:11,label:"TEMPO"},seqTime:{section:"clock",kind:"select",x:21.7,y:-1.05,label:"TIME",options:[{value:"1/4",text:"1/4",x:21.86,y:-1.79,hit:{x:23.25,y:-1.79,w:3.1,h:1.05}},{value:"1/8",text:"1/8",x:25.06,y:-1.79,hit:{x:26.45,y:-1.79,w:3.1,h:1.05}},{value:"1/8T",text:"1/8T",x:21.86,y:-2.84,hit:{x:23.25,y:-2.84,w:3.1,h:1.05}},{value:"1/16",text:"1/16",x:25.06,y:-2.84,hit:{x:26.45,y:-2.84,w:3.1,h:1.05}},{value:"1/16T",text:"1/16T",x:21.86,y:-3.89,hit:{x:23.25,y:-3.89,w:3.1,h:1.05}},{value:"1/32",text:"1/32",x:25.06,y:-3.89,hit:{x:26.45,y:-3.89,w:3.1,h:1.05}}]}},prints:[{text:`${La} STEP`,x:-24.5,y:5.15,size:.95,weight:700,track:.08,align:"left",color:"ink"},{text:"64-STEP SEQUENCER",x:8.175,y:5.1,size:.5,weight:600,track:.12,align:"left",color:"inkDim"},{text:"OUT",x:-26.75,y:.35,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"USER",x:-22.422,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:0},{text:"RUBBER BASS",x:-18.067,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:1},{text:"GLASS STAIRS",x:-13.711,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:2},{text:"SLOW TIDE",x:-9.356,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:3},{text:"CITY PULSE",x:-5,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:4},{text:"THREE LANES",x:-.644,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:5},{text:"HOLD BREATH",x:3.711,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:6},{text:"WINTER KOTO",x:8.067,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:7},{text:"SPARK RUN",x:12.422,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:8},{text:"TRANSPORT",x:15.35,y:5.4,size:.56,weight:700,track:.1,align:"left",color:"inkDim"},{text:"PLAY",x:17.35,y:3.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"RECORD",x:21.75,y:3.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"CLEAR",x:26.15,y:3.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"REST",x:17.35,y:1.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"TIE",x:21.75,y:1.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"CLOCK",x:15.35,y:.1,size:.56,weight:700,track:.1,align:"left",color:"inkDim"},{text:"TEMPO",x:18.1,y:-4.45,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"TIME",x:21.7,y:-1.05,size:.56,weight:600,track:.08,align:"left",color:"inkDim"},{text:"1/4",x:22.28,y:-1.79,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/8",x:25.48,y:-1.79,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/8T",x:22.28,y:-2.84,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/16",x:25.48,y:-2.84,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/16T",x:22.28,y:-3.89,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/32",x:25.48,y:-3.89,size:.56,weight:600,track:0,align:"left",color:"ink"}],printLines:[]},fd={out:{x:-26.75,y:1.9},outLed:{x:-26.75,y:3.65}},xv={depth:2.6,radius:.35,legX:21,legT:2.2},xa={radius:.3,plug:{r:.8,len:2.2,collarR:.95,collarLen:.5,bootR:.45,bootLen:1.1},synthIn:{x:10.5,y:7,z:-18.98,dir:[0,0,-1]},path:[[-22.75,15.1,-29.85],[-23.6,16.4,-29.2],[-26,15.9,-28.9],[-28.7,11,-28.4],[-29.8,4.6,-27.4],[-28.8,.6,-25.6],[-24,.3,-23.9],[-12,.3,-23.3],[-2,.3,-23.8],[4,.7,-24.4],[7.6,2.8,-25.1],[9.7,5.5,-25.3],[10.45,6.9,-24.4],[10.5,7,-22.9]]},Qs=new U;function xn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qs.copy(e),Qs[n]=0,Qs.normalize();const c=.5*a/(a+o),h=1-Qs.angleTo(i)/l;return Math.sign(Qs[t])===1?h*c:o/(a+o)+c+c*(1-h)}class fn extends Lt{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,_=new U,g=.5/a;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),u[v+0]=xn(_,c,"z","y",r,n),u[v+1]=1-xn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[v+0]=1-xn(_,c,"z","y",r,n),u[v+1]=1-xn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[v+0]=1-xn(_,c,"x","z",r,e),u[v+1]=xn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[v+0]=1-xn(_,c,"x","z",r,e),u[v+1]=1-xn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[v+0]=1-xn(_,c,"x","y",r,e),u[v+1]=1-xn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[v+0]=xn(_,c,"x","y",r,e),u[v+1]=1-xn(_,c,"y","x",r,t);break}}static fromJSON(e){return new fn(e.width,e.height,e.depth,e.segments,e.radius)}}function Na(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let d=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const f=[];for(let d=0;d<i.length;++d){const u=i[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(const h in r){const f=bh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][d]);const p=bh(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function bh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=h.isInterleavedBufferAttribute?dn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Yt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/t;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<t;p++){const _=h.getComponent(d,p);o.setComponent(d+f,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const _v=new Float64Array(1);new Int32Array(_v.buffer);function vv(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);const n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count;let a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let T=0;T<r;T++)a[3*T+0]=s.getX(T),a[3*T+1]=s.getY(T),a[3*T+2]=s.getZ(T)}const o=Math.cos(e),l=(1+1e-10)/t,c=r/3,h=new Float64Array(c*3);for(let T=0;T<c;T++){const w=9*T,x=a[w+0],y=a[w+1],P=a[w+2],R=a[w+3],N=a[w+4],L=a[w+5],C=a[w+6],D=a[w+7],k=a[w+8],W=C-R,z=D-N,Z=k-L,X=x-R,$=y-N,ae=P-L,_e=z*ae-Z*$,j=Z*X-W*ae,B=W*$-z*X,se=1/(Math.sqrt(_e*_e+j*j+B*B)||1);h[3*T+0]=_e*se,h[3*T+1]=j*se,h[3*T+2]=B*se}const f=new Int32Array(r),d=new Float64Array(r*3);let u=1;for(;u<r*2;)u<<=1;const p=u-1,_=new Int32Array(u);let g=0;for(let T=0;T<r;T++){const w=3*T,x=Math.trunc(a[w+0]*l),y=Math.trunc(a[w+1]*l),P=Math.trunc(a[w+2]*l);let R=(Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(P,83492791))&p;for(;;){const N=_[R];if(N===0){const C=3*g;d[C+0]=x,d[C+1]=y,d[C+2]=P,_[R]=g+1,f[T]=g++;break}const L=3*(N-1);if(d[L+0]===x&&d[L+1]===y&&d[L+2]===P){f[T]=N-1;break}R=R+1&p}}const m=new Int32Array(g+1);for(let T=0;T<r;T++)m[f[T]+1]++;for(let T=0;T<g;T++)m[T+1]+=m[T];const v=new Int32Array(r),b=m.slice(0,g);for(let T=0;T<c;T++){const w=3*T;v[b[f[w+0]]++]=T,v[b[f[w+1]]++]=T,v[b[f[w+2]]++]=T}const S=new Float32Array(r*3);for(let T=0;T<c;T++){const w=3*T,x=h[w+0],y=h[w+1],P=h[w+2];for(let R=0;R<3;R++){const N=w+R,L=f[N];let C=0,D=0,k=0;for(let z=m[L],Z=m[L+1];z<Z;z++){const X=3*v[z],$=h[X+0],ae=h[X+1],_e=h[X+2];x*$+y*ae+P*_e>o&&(C+=$,D+=ae,k+=_e)}const W=1/(Math.sqrt(C*C+D*D+k*k)||1);S[3*N+0]=C*W,S[3*N+1]=D*W,S[3*N+2]=k*W}}return n.setAttribute("normal",new Yt(S,3,!1)),n}const At=1,Ua=2,Yn=4,Hs=kt.degToRad,Mv=i=>Hs(-135+270*i),Sv={blue:"#2f7bff"},Hi=(i,e)=>new Ne(i).multiplyScalar(e);function Zl(i,e,t,n,s=.001){const r=e+(i-e)*Math.exp(-t/n);return Math.abs(r-e)<s?e:r}function Ki(i,e,t,n){const s=t/n;return i<e?Math.min(e,i+s):Math.max(e,i-s)}function rn(i,e){const t=document.createElement("canvas");t.width=Math.round(i),t.height=Math.round(e);const n=t.getContext("2d");return{canvas:t,ctx:n}}function mn(i,e){const t=new Mp(i);return t.colorSpace=en,t.anisotropy=e,t}function nn(i,e){const t=i.index?i.toNonIndexed():i;t!==i&&i.dispose();const n=new Ne(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)n.toArray(r,a*3);return t.setAttribute("color",new Yt(r,3)),t.deleteAttribute("uv"),t}function Rn(i,e=!1){const t=i.map(s=>{const r=s.index?s.toNonIndexed():s;return r!==s&&s.dispose(),e||r.deleteAttribute("uv"),r}),n=Na(t);for(const s of t)s.dispose();return n}function Ut(i,e=!0,t=!0){return i.castShadow=e,i.receiveShadow=t,i}function Bn(i,e,t){const n=new Nu(i,e,t);return n.instanceMatrix.setUsage(bu),n.frustumCulled=!1,n}const Gs='Inter, "Helvetica Neue", Arial, sans-serif',Ml={cream:"#e8e2d0",creamDim:"#b3ac9c",ink:"#2a2826",inkDim:"#5f594f"},yv={synth:{ground:"#302f2d",marks:Ml.cream,rule:"#77726a",knobShade:.5,logoW:14.7},seq:{ground:null,marks:Ml.ink,rule:"#8f8779",knobShade:.35,logoW:30}},Ev=new Set(["pmFEnvAmt","osc2Fine","lpfEnvAmt","hpfEnvAmt"]),Oa=.3635,bv=i=>i.slot===void 0||i.slot===0?i.text:Kd[i.slot-1]?.name??"";function wh({device:i},e){const t=i.prints.find(s=>s.text===e&&s.weight===600);if(!t)return 0;const{ctx:n}=rn(1,1);return n.font=`${t.weight} 100px ${Gs}`,(n.measureText(e).width/100+t.track*(e.length-1))*t.size}function pd({device:i},e){const{panel:t,controls:n,sections:s,prints:r,printLines:a}=i,o=yv[i.id],l=4096,c=l/t.w,{canvas:h,ctx:f}=rn(l,t.h*c),{height:d}=h,u=m=>(m+t.w/2)*c,p=m=>(t.h/2-m)*c,_=(m,v,b,S,T,w)=>{f.strokeStyle=w,f.lineWidth=T*c,f.beginPath(),f.moveTo(u(m),p(v)),f.lineTo(u(b),p(S)),f.stroke()},g=(m,v=m.size)=>{f.font=`${m.weight} ${v*c}px ${Gs}`,f.letterSpacing=`${m.track*v*c}px`};if(o.ground){f.fillStyle=o.ground,f.fillRect(0,0,l,d);for(let m=0;m<6e4;m++)f.fillStyle=Math.random()<.5?"rgba(255,255,255,.018)":"rgba(0,0,0,.05)",f.fillRect(Math.random()*l,Math.random()*d,2,2)}for(const m of s){const v=m.title&&r.find(S=>S.weight===700&&S.text===m.title);if(!v)continue;g(v);const b=v.x+f.measureText(v.text).width/c;_(b+.25,v.y,m.x+m.w/2-.25,v.y,.045,o.rule)}for(const[m,v,b,S]of a)_(m,v,b,S,.04,o.rule);for(const[m,v]of Object.entries(n)){if(v.kind!=="knob")continue;const{r:b}=$t.knob[v.size],{tickIn:S,tickOut:T}=$t.knob;for(let x=0;x<v.ticks;x++){const y=Hs(-135+270*x/(v.ticks-1)),P=x===0||x===v.ticks-1||x*2===v.ticks-1,R=Math.sin(y),N=Math.cos(y);_(v.x+R*(b+S),v.y+N*(b+S),v.x+R*(b+T),v.y+N*(b+T),P?.07:.045,o.marks)}Ev.has(m)&&(f.fillStyle=o.marks,f.beginPath(),f.arc(u(v.x),p(v.y+b+.42),.05*c,0,Math.PI*2),f.fill());const w=f.createRadialGradient(u(v.x),p(v.y),b*.9*c,u(v.x),p(v.y),(b+.13)*c);w.addColorStop(0,`rgba(0,0,0,${o.knobShade})`),w.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=w,f.beginPath(),f.arc(u(v.x),p(v.y),(b+.13)*c,0,Math.PI*2),f.fill()}f.textBaseline="alphabetic";for(const m of r){const v=bv(m);let{size:b}=m;const S=()=>(g(m,b),f.measureText(v).width/c-m.track*b);let T=S();const w=m.slot!==void 0?$t.pad.nameW:m.text.startsWith(La)?o.logoW:1/0;T>w&&(b*=w/T,T=S()),f.fillStyle=Ml[m.color],f.fillText(v,u(m.x-(m.align==="center"?T/2:0)),p(m.y)+Oa*b*c)}return mn(h,e)}const Is='"IBM Plex Mono", Menlo, monospace',md="#e8e2d0";function wv(i){const{canvas:e,ctx:t}=rn(2048,512);t.fillStyle="#5f3d29",t.fillRect(0,0,2048,512);for(let s=0;s<240;s++){const r=Math.random()*512,a=3+Math.random()*9,o=1+Math.random()*1.4,l=Math.random()*6;t.strokeStyle=Math.random()<.6?`rgba(38,20,10,${.06+Math.random()*.2})`:`rgba(178,120,78,${.05+Math.random()*.12})`,t.lineWidth=.6+Math.random()*3,t.beginPath();for(let c=0;c<=2048;c+=32)t.lineTo(c,r+Math.sin(c/2048*Math.PI*o+l)*a+Math.sin(c/140+l)*1.2);t.stroke()}t.fillStyle="rgba(25,12,5,.28)";for(let s=0;s<5e3;s++)t.fillRect(Math.random()*2048,Math.random()*512,6+Math.random()*22,1);const n=mn(e,i);return n.wrapS=n.wrapT=Ts,n.repeat.set(1/42,1/14),n}function Tv(){const{canvas:i,ctx:e}=rn(128,128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,.8)"),t.addColorStop(.3,"rgba(255,255,255,.26)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),mn(i,1)}function gd(){const{canvas:i,ctx:e}=rn(256,256);return e.filter="blur(12px)",e.fillStyle="rgba(20,14,8,.85)",e.fillRect(36,36,184,184),mn(i,1)}function xd(i,e,t,n,s){const{canvas:r,ctx:a}=rn(e.w*i.length,e.h);return a.font=t,a.fillStyle=n,a.textAlign="center",a.textBaseline="alphabetic",i.forEach((o,l)=>{const c=a.measureText("H");a.fillText(o,(l+.5)*e.w,e.h/2+c.actualBoundingBoxAscent/2)}),mn(r,s)}const ri={w:3.2,h:1,px:80},_d=i=>`600 ${i*ri.px}px ${Gs}`,vd={w:ri.w*ri.px,h:ri.h*ri.px},Av=i=>xd([Ot.wheelPitch.label,Ot.wheelMod.label],vd,_d(Ot.labelSize),md,i),Rv=(i,e)=>xd(i,vd,_d(_l.size),_l.color,e);function Cv(i,e,t){const{canvas:s,ctx:r}=rn(e.w*40,e.h*40);r.font=`600 ${.42*40}px ${Gs}`,r.fillStyle=md,r.textAlign="center";for(const[a,o]of i)r.fillText(a,(e.x+e.w/2-o)*40,(e.h/2+Oa*.42)*40);return mn(s,t)}const sa=(i,e,t)=>({led:Hi(i,e),halo:new Ne(t)}),Md=new Ne(0),ra=i=>({led:new Ne(i),halo:Md}),li={blue:sa("#2f7bff",1.5,"#3d82ff"),red:sa("#ff3a28",1.5,"#ff4030"),amber:sa("#ff9620",1.4,"#ff9c28"),auto:sa("#ff8a1c",1.4,"#ff8a1c"),held:{led:Hi("#2f7bff",.2),halo:Md}},Ji={blue:ra("#1c2028"),red:ra("#3a1c18"),amber:ra("#3a2a18"),lamp:ra("#2b2a28")},gi={start:.35,end:1,step:.02,flash:.1},Pv=new Ye().makeScale(0,0,0),aa=(i,e)=>Math.abs(i.r-e.r)+Math.abs(i.g-e.g)+Math.abs(i.b-e.b)>.004;class Lv{constructor(e){this.ctx=e}object=new vt;leds=[];halos;stale=!0;sweep=-1;powered=!1;add(e){const t=e.halo.elements,n=(t[12]+31)/62*.6+(t[14]+36)/42*.4,s=(gi.end-gi.start-gi.flash)/gi.step;return this.leds.push({...e,target:e.off,bright:!1,led:e.off.led.clone(),glow:new Ne(0),delay:gi.start+Math.round(kt.clamp(n,0,1)*s)*gi.step}),this.leds.length-1}build(){const e=new pn({map:Tv(),transparent:!0,depthWrite:!1,blending:va,fog:!1});this.halos=Bn(new zt(1,1),e,this.leds.length),this.halos.renderOrder=5,this.leds.forEach((t,n)=>this.write(t,n)),this.object.add(this.halos)}set(e,t,n){const s=this.leds[e];s.target!==t&&(s.target=t,s.bright=n,this.stale=!0)}setPowered(e,t){this.powered=e,this.sweep=e&&t?0:-1,this.stale=!0}update(e){if(!this.stale)return 0;this.stale=!1,this.sweep>=0&&(this.sweep+=e),(this.sweep>=gi.end||this.ctx.motion.reduced)&&(this.sweep=-1);const t=this.sweep;let n=0;return this.leds.forEach((s,r)=>{let{target:a,bright:o}=s;this.powered?t>=0&&!(s.live&&s.bright)&&(o=t>=s.delay&&t<s.delay+gi.flash,a=o?s.flash:s.off):(o=!1,a=s.off);const l=aa(s.led,a.led),c=aa(s.glow,a.halo);if(!l&&!c)return;const h=o||this.ctx.motion.reduced?1:1-Math.exp(-3.5*e/s.fade);s.led.lerp(a.led,h),s.glow.lerp(a.halo,h),aa(s.led,a.led)?this.stale=!0:s.led.copy(a.led),aa(s.glow,a.halo)?this.stale=!0:s.glow.copy(a.halo),this.write(s,r),n|=At}),this.sweep>=0&&(this.stale=!0),this.stale?n|Yn:n}write(e,t){e.mesh.setColorAt(e.index,e.led),e.mesh.instanceColor.needsUpdate=!0;const n=this.halos;n.setColorAt(t,e.glow),n.setMatrixAt(t,e.glow.r+e.glow.g+e.glow.b>0?e.halo:Pv),n.instanceColor.needsUpdate=n.instanceMatrix.needsUpdate=!0}}const Kl=()=>new pn({fog:!1}),Sd=i=>new Ye().makeRotationX(-Hs(90-i.tiltDeg)).setPosition(i.x,i.originY,i.originZ),Pt={device:Eh,matrix:Sd(Eh.panel),marks:{hover:"#e8e2d0",focus:"#fff8e6",edge:"#141312"}},Ln={device:vl,matrix:Sd(vl.panel),marks:{hover:"#2a2826",focus:"#2a2826",edge:"#fff8e6"}},Ra=[Pt,Ln],Dv=Ra.flatMap(i=>Object.entries(i.device.controls).map(([e,t])=>({...t,id:e,unit:i}))),Fa=i=>Dv.filter(e=>e.kind===i),Er=Fa("knob"),Jl=Fa("button"),Ar=Fa("select"),Iv=Fa("window"),Ns=Ar.flatMap(i=>i.options.map((e,t)=>({...e,id:i.id,unit:i.unit,index:t,pad:i.pad}))),{button:ir,buttonLg:sr,pad:oa}=$t,Th=Ar.find(i=>i.pad)?.pad??{w:1,h:1},Gi={small:{...ir,radius:.09,led:{w:ir.ledW,d:ir.ledD,dy:ir.ledDy}},large:{...sr,radius:.09,led:{w:sr.ledW,d:sr.ledD,dy:sr.ledDy}},pad:{...oa,w:Th.w,d:Th.h,led:{w:oa.ledW,d:oa.ledD,dy:oa.ledDy}}},Ca=[...Jl.map(i=>({id:i.id,index:void 0,unit:i.unit,x:i.x,y:i.y,color:i.color,style:i.cap==="lg"?"large":"small"})),...Ns.filter(i=>i.pad).map(i=>({id:i.id,index:i.index,unit:i.unit,x:i.x,y:i.y,color:"blue",style:"pad"}))],yd=i=>{const e=i.cap==="lg"?sr:ir;return{x:i.x,y:i.y+e.hitDy,w:e.hitW,h:e.hitD}},Ah=.2,Rh={small:{roughness:.6,segments:3,halo:[1.7,1.1]},large:{roughness:.62,segments:2,halo:[2.8,1.2]},pad:{roughness:.75,segments:2,halo:[4,1.5]}},Nv=i=>i.style==="small"?"#5a5751":i.style==="large"?"#33312e":i.index===0?"#6a655c":"#4a4742",Ed=(i,e,t,n,s,r)=>new Ye().makeScale(s,r,1).setPosition(e,t,n).premultiply(i.matrix);function bd(i,e,t,n){const s=i.ui.controls.get(t),r=Ar.find(l=>l.id===t)?.options;if(s?.kind!=="select"||!r)return;const a=s.options.map(l=>r.findIndex(c=>c.value===l.value)),o=()=>{const l=a[s.index()];n.forEach((c,h)=>e.set(c,h===l?li.blue:Ji.blue,h===l))};o(),i.onDispose(s.subscribe(o))}function Uv(i,e){const t=new vt,n={};for(const f of Object.keys(Gi)){const d=Ca.filter(w=>w.style===f).length,{w:u,d:p,h:_,radius:g,led:m}=Gi[f],{roughness:v,segments:b}=Rh[f],S=Ut(Bn(new fn(u,p,_+Ah,b,g),new Ht({roughness:v}),d)),T=Bn(new fn(m.w,m.d,.06,2,.03),Kl(),d);n[f]={caps:S,windows:T},t.add(S,T)}const s=new Ne,r={small:0,large:0,pad:0},a=Ca.map(f=>{const d=r[f.style]++,{caps:u,windows:p}=n[f.style],{led:_,h:g}=Gi[f.style],[m,v]=Rh[f.style].halo,b=e.add({mesh:p,index:d,off:Ji[f.color],flash:li[f.color],halo:Ed(f.unit,f.x,f.y+_.dy,g+.05,m,v),fade:.08,live:!1}),S=new Ne(Nv(f));u.setColorAt(d,S);const T=i.ui.controls.get(f.id);if(T?.kind==="button"){const w=()=>{const x=T.isOn();e.set(b,x?li[f.color]:Ji[f.color],x)};w(),i.onDispose(T.subscribe(w))}return{...f,slot:d,caps:u,windows:p,led:b,base:S,travel:-1,held:!1,tapped:!1,hover:0,hovered:!1}});for(const f of Ar)f.pad&&bd(i,e,f.id,a.filter(d=>d.id===f.id).map(d=>d.led));let o=!0;const l=new Ye,c=(f,d,u,p)=>{f.setMatrixAt(d.slot,l.makeTranslation(d.x,d.y+u,p).premultiply(d.unit.matrix)),f.instanceMatrix.needsUpdate=!0},h=(f,d)=>d?.kind==="button"&&d.id===f.id||d?.kind==="option"&&d.id===f.id&&d.index===f.index;return{object:t,setHover(f){for(const d of a)d.hovered=h(d,f);o=!0},setPressed(f,d){for(const u of a)h(u,f)&&(u.held=d,d&&(u.tapped=!0));o=!0},update(f){if(!o)return 0;o=!1;let d=0;for(const u of a){const p=u.held||u.tapped?1:0;if(u.travel!==p){i.motion.reduced?u.travel=p:u.travel=u.travel<0?0:Ki(u.travel,p,f,p?.06:.11),u.travel===1&&(u.tapped=!1);const{h:g,press:m,led:v}=Gi[u.style],b=u.travel*m;c(u.caps,u,0,(g-Ah)/2-b),c(u.windows,u,v.dy,g+.01-b),d|=At|Ua}const _=u.hovered?1:0;u.hover!==_&&(u.hover=Ki(u.hover,_,f,.12),u.caps.setColorAt(u.slot,s.copy(u.base).multiplyScalar(1+.25*u.hover)),u.caps.instanceColor.needsUpdate=!0,d|=At),(u.travel!==(u.held||u.tapped?1:0)||u.hover!==_)&&(o=!0)}return o?d|Yn:d}}}function Ov(i,e,t){const n=Ns.filter(u=>!u.pad),s=[...n.map(u=>({unit:u.unit,x:u.x,y:u.y,scale:1,color:"blue",halo:u.unit===Ln?.9:1.1})),...t],{r}=$t.selectLed,a=Bn(new Wn(r*.82,r,.1,16).rotateX(Math.PI/2),Kl(),s.length),o=s.filter(u=>u.unit===Ln),l=Ut(Bn(new Wn($t.bezel.r,$t.bezel.r,$t.bezel.h,24).rotateX(Math.PI/2),new Ht({color:"#33312e",roughness:.62}),o.length),!1),c=new Ye,h=(u,p,_,g)=>u.setMatrixAt(p,c.makeScale(_.scale,_.scale,1).setPosition(_.x,_.y,g).premultiply(_.unit.matrix));o.forEach((u,p)=>h(l,p,u,.012));const f=s.map((u,p)=>(h(a,p,u,.04),e.add({mesh:a,index:p,off:Ji[u.color],flash:li[u.color],halo:Ed(u.unit,u.x,u.y,.12,u.halo,u.halo),fade:.08,live:!1})));for(const u of Ar)u.pad||bd(i,e,u.id,f.filter((p,_)=>n[_]?.id===u.id));const d=new vt;return d.add(a,l),{object:d,extra:f.slice(n.length)}}const Ti=[{id:"pitch",...Ot.wheelPitch},{id:"mod",...Ot.wheelMod}],Ch=Kt.tiltDeg*Math.PI/180,Es={y:Kt.frontEdgeY+Kt.h*Math.sin(Ch),z:Kt.frontEdgeZ-Kt.h*Math.cos(Ch)};function wd(){const e=Es.y,{frontEdgeY:t,frontEdgeZ:n}=Kt,s=new ks;return s.moveTo(-21.1+1.2,.4),s.lineTo(19-.8,.4),s.quadraticCurveTo(19,.4,19,1.2),s.lineTo(19,e-.2),s.quadraticCurveTo(19,e+.9,19-1.1,e+.9),s.lineTo(-n-.6,t+.95),s.quadraticCurveTo(-n-2.2,t+.6,-n-3.6,t+.35),s.lineTo(-21.1+1.6,6.9),s.quadraticCurveTo(-21.1,6.7,-21.1,5.2),s.lineTo(-21.1,1.6),s.quadraticCurveTo(-21.1,.4,-21.1+1.2,.4),s}const xi=Ct.innerW,zi=Es.z-.7,ln=7,Et=(i,e,t,n)=>i.translate(e,t,n),Td=()=>new Ht({color:"#2b2a28",roughness:.6}),Fv=i=>new Ht({map:wv(i),vertexColors:!0,roughness:.48,clearcoat:.35,clearcoatRoughness:.35});function kv(i,e){const t=new vt,n=(u,p,_=!0,g=!0)=>{const m=Ut(new rt(u,p),_,g);return t.add(m),m},s=_n.d-1,r=_n.z-.5,a=Es.y-.8;n(Rn([Et(new Lt(xi,3,39),0,2.3,1),Et(new fn(xi,5,1,3,.25),0,3.5,Ct.frontZ-.5),Et(new fn(xi,a,.6,2,.08),0,a/2+.8,zi+.3),Et(new Lt(xi,.3,1),0,Si.y-.17,5.7),Et(new Lt(xi,.9,.3),0,6.6,6.05),Et(new fn(_n.w,.6,s,2,.08),_n.x,_n.y-.3,r),Et(new Lt(_n.w,3,.2),_n.x,4.4,6.3),Et(new fn(1,.8,s,2,.08),30.5,5.7,r)]),Td());const o=[-1,1].flatMap(u=>{const p=new Tr(wd(),{depth:Ct.woodT-.3,bevelSize:.15,bevelThickness:.15,bevelSegments:3,curveSegments:10});p.rotateY(Math.PI/2),p.translate(u<0?-xi/2-Ct.woodT+.15:xi/2+.15,0,0);const _=[-10,12].map(g=>{const m=new Wn(.45,.45,.06,24);return m.rotateZ(Math.PI/2),Et(m,u*(xi/2+Ct.woodT+.02),4.2,g)});return[Ph(p,"#ffffff"),..._.map(g=>Ph(g,"#5a4a40"))]});n(Rn(o,!0),e);const{metal:l,plastic:c}=Hv();for(const u of[-28,28])for(const p of[-16,16])c.push(nn(Et(new Wn(1.1,1.1,Ct.footH,24),u,Ct.footH/2,p),"#0c0c0c"));n(Rn(l),new vn({color:"#6b6761",roughness:.35,metalness:1}),!1),n(Rn(c),new vn({vertexColors:!0,roughness:.5}),!1);const h={x:3,w:50,h:1},f=new zt(h.w,h.h).rotateY(Math.PI);n(Et(f,h.x,8.75,zi-.01),new vn({map:Cv(Bv,h,i),transparent:!0,roughness:.6}),!1),n(Rn(Ti.map(u=>Et(new zt(Ot.slotW,Ot.slotLen).rotateX(-Math.PI/2),u.x,_n.y+.01,u.z))),new pn({color:"#050505"}),!1,!1),n(Rn(Ti.map((u,p)=>{const _=new zt(ri.w,ri.h).rotateX(-Math.PI/2),g=_.attributes.uv;for(let m=0;m<g.count;m++)g.setX(m,(g.getX(m)+p)/Ti.length);return Et(_,u.x,_n.y+.02,u.labelZ)}),!0),new vn({map:Av(i),transparent:!0,roughness:.6}),!1);const d=n(Et(new zt(Ct.totalW*1.39,41*1.39).rotateX(-Math.PI/2),0,.03,1),new pn({map:gd(),transparent:!0,depthWrite:!1,toneMapped:!1}),!1,!1);return d.renderOrder=-1,t}function Ph(i,e){const t=new Ne(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)t.toArray(s,r*3);return i.setAttribute("color",new Yt(s,3)),i}function zv(i,e){const t=new vt;t.matrixAutoUpdate=!1,t.matrix.copy(Pt.matrix);const n=Ut(new rt(new fn(Kt.w,Kt.h,Kt.thickness,2,.06),e));n.position.z=-Kt.thickness/2-.004;const s=Ut(new rt(new zt(Kt.w,Kt.h),new Ht({map:pd(Pt,i),roughness:.58})),!1),r=Rn([-30.55,30.55].flatMap(a=>[-11.6,11.6].flatMap((o,l)=>{const c=new Wn(.22,.25,.12,24).rotateX(Math.PI/2),h=new Fs(.09,6).rotateZ(a+l);return[nn(Et(c,a,o,.06),"#6b6761"),nn(Et(h,a,o,.123),"#060606")]})));return t.add(n,s,Ut(new rt(r,new vn({vertexColors:!0,metalness:1,roughness:.35})),!1)),t}const Bv=[["AC IN",24],["POWER",20],["USB",14.5],["MIDI IN",10.5],["OUT",7.5],["THRU",4.5],["PEDAL",-3],["SUSTAIN",-6],["CV",-9],["R",-14],["L/MONO",-17],["PHONES",-20]];function Hv(){const i=[],e=[],t=(r,a,o,l,c,h,f=0)=>e.push(nn(Et(new Lt(r,a,o),l,c,zi-o/2-f),h)),n=(r,a,o,l,c,h=0)=>Et(new Wn(r,r,a,c).rotateX(Math.PI/2),o,l,zi-a/2-h),s=r=>(r.deleteAttribute("uv"),r);t(2.8,2.2,.14,24,ln,"#0c0c0c"),t(2.1,1.5,.02,24,ln,"#020202",.14);for(const r of[-.55,0,.55])i.push(s(Et(new Lt(.16,.5,.12),24+r,ln+(r?-.1:.15),zi-.2)));t(1.3,2,.12,20,ln,"#0c0c0c"),e.push(nn(Et(new Lt(.95,1.6,.16).rotateX(.14),20,ln,zi-.16),"#2a2927")),i.push(s(Et(new Lt(1.2,1.1,.1),14.5,ln,zi-.05))),t(.85,.75,.02,14.5,ln,"#050505",.1);for(const r of[10.5,7.5,4.5]){i.push(s(n(.85,.1,r,ln,32))),e.push(nn(n(.7,.03,r,ln,32,.1),"#0a0a0a"));for(let a=0;a<5;a++){const o=Math.PI*(a/4);i.push(s(n(.055,.04,r+Math.cos(o)*.42,ln-.1+Math.sin(o)*.42,8,.12)))}}for(const r of[-3,-6,-9,-14,-17,-20])i.push(s(n(.75,.22,r,ln,6))),i.push(s(n(.5,.3,r,ln,24))),e.push(nn(n(.32,.02,r,ln,24,.3),"#030303"));for(const r of[-4.8,0,4.8])for(let a=0;a<4;a++)t(4,.25,.01,r,9.95+a*.7,"#040404");return{metal:i,plastic:e}}const Vi=(()=>{const i=[];let e=0;for(let t=Fe.low;t<Fe.low+Fe.count;t++)Jd(t)?i.push({midi:t,black:!0,x:Fe.x0+e*Fe.pitch+fv[t%12]}):i.push({midi:t,black:!1,x:Fe.x0+(e+++.5)*Fe.pitch});return i})(),Sl=Vi.filter(i=>!i.black),$l=Vi.filter(i=>i.black),Ad=i=>i?Fe.blackLen:Fe.frontZ-Fe.backZ,Rd=i=>Fe.whiteTopY+(i?Fe.blackH:0),Us=1e-9,bs=(i,e)=>({min:i,max:e}),yl=i=>Math.min(1,Math.max(0,i));function la(i,e,t){let n=0,s=1/0;for(let r=0;r<3;r++){const a=i.getComponent(r),o=e.getComponent(r);if(Math.abs(o)<Us){if(a<t.min[r]||a>t.max[r])return 1/0;continue}const l=(t.min[r]-a)/o,c=(t.max[r]-a)/o;n=Math.max(n,Math.min(l,c)),s=Math.min(s,Math.max(l,c))}return n<=s?n:1/0}function vo(i,e,t,n,s,r){const a=i.x-t,o=i.y-n;if(Math.abs(e.z)>Us){const u=(r-i.z)/e.z;if(u>0&&(a+e.x*u)**2+(o+e.y*u)**2<=s*s)return u}const l=e.x*e.x+e.y*e.y;if(l<Us)return 1/0;const c=a*e.x+o*e.y,h=c*c-l*(a*a+o*o-s*s);if(h<0)return 1/0;const f=(-c-Math.sqrt(h))/l,d=i.z+e.z*f;return f>0&&d>=0&&d<=r?f:1/0}const Lh=(i,e,t)=>Math.abs(i-t.x)<=t.w/2&&Math.abs(e-t.y)<=t.h/2,Mo=Ra.map(i=>({unit:i,panel:i.device.panel,knobs:Er.filter(e=>e.unit===i).map(e=>({...e,...$t.knob[e.size]})),caps:Ca.filter(e=>e.unit===i).map(e=>{const{w:t,d:n,h:s}=Gi[e.style];return{...e,box:bs([e.x-t/2,e.y-n/2,0],[e.x+t/2,e.y+n/2,s])}}),buttons:Jl.filter(e=>e.unit===i).map(e=>({id:e.id,area:yd(e)})),options:Ns.filter(e=>e.unit===i)})),Gv=i=>i.index===void 0?{kind:"button",id:i.id}:{kind:"option",id:i.id,index:i.index},Dh=$l.map(i=>bs([i.x-Fe.blackW/2,Fe.whiteTopY,Fe.backZ],[i.x+Fe.blackW/2,Fe.whiteTopY+Fe.blackH,Fe.backZ+Fe.blackLen])),Cd=Ot.axisY+Ot.radius,Ih=Math.sqrt(Ot.radius**2-(_n.y-Ot.axisY)**2),Nh=Ti.map(i=>bs([i.x-Ot.slotW/2,_n.y,i.z-Ih],[i.x+Ot.slotW/2,Cd,i.z+Ih])),Ei=Ct.innerW/2,Vv=[bs([-Ei,1,Ct.frontZ-1],[Ei,6,Ct.frontZ]),bs([-Ei,.8,Es.z-.7],[Ei,Es.y,Es.z]),bs([-Ei,6.15,Kt.frontEdgeZ],[Ei,Kt.frontEdgeY,Fe.backZ])],rr=wd().getPoints(8),Wv=Math.max(...rr.map(i=>i.y)),Uh=10;function Xv(i,e){const t=-i;let n=!1;for(let s=0,r=rr.length-1;s<rr.length;r=s++){const a=rr[s],o=rr[r];a.y>e!=o.y>e&&t<(o.x-a.x)*(e-a.y)/(o.y-a.y)+a.x&&(n=!n)}return n}function Yv(i,e,t){if(Math.abs(e.x)<Us)return!1;for(let n=-1;n<=1;n+=2){const s=(n*Ei-i.x)/e.x,r=(n*(Ei+Ct.woodT)-i.x)/e.x,a=Math.max(0,Math.min(s,r)),o=Math.min(t,Math.max(s,r));if(!(a>=o||Math.min(i.y+e.y*a,i.y+e.y*o)>Wv))for(let l=0;l<=Uh;l++){const c=a+(o-a)*l/Uh;if(Xv(i.z+e.z*c,i.y+e.y*c))return!0}}return!1}function qv(i,e,t){for(const n of i.buttons)if(Lh(e,t,n.area))return{kind:"button",id:n.id};for(const n of i.options)if(Lh(e,t,n.hit))return{kind:"option",id:n.id,index:n.index};for(const n of i.knobs){const s=n.r*$t.knob.hitScale;if((e-n.x)**2+(t-n.y)**2<=s*s)return{kind:"knob",id:n.id}}return null}function Zv(i){const e=Mo.map(r=>r.unit.matrix.clone().invert()),t=new Ye,n=new gr,s=new gr;return r=>{n.copy(r.ray).applyMatrix4(t.copy(i.matrixWorld).invert());const{origin:a,direction:o}=n,{origin:l,direction:c}=s;let h=1/0,f=null;for(let u=0;u<Mo.length;u++){const p=Mo[u];s.copy(n).applyMatrix4(e[u]);const _=Math.abs(c.z)>Us?-l.z/c.z:-1,g=l.x+c.x*_,m=l.y+c.y*_,v=_>0&&Math.abs(g)<=p.panel.w/2&&Math.abs(m)<=p.panel.h/2;if(l.z>0){for(const b of p.knobs){const S=vo(l,c,b.x,b.y,b.r,b.h);S>=h||(h=S,f={kind:"knob",id:b.id})}if(p.unit===Pt){const b=Math.min(vo(l,c,nt.x,nt.y,nt.ringR,nt.ringH),vo(l,c,nt.x,nt.y,nt.capR,nt.capH));b<h&&(h=b,f={kind:"button",id:nt.id})}for(const b of p.caps){const S=la(l,c,b.box);S>=h||(h=S,f=Gv(b))}}v&&_<h&&(h=_,f=l.z>0?qv(p,g,m):null)}let d=!1;for(let u=0;u<Dh.length;u++){const p=la(a,o,Dh[u]);p>=h||(h=p,d=!0,f={kind:"key",midi:$l[u].midi,depth:yl((a.z+o.z*p-Fe.backZ)/Fe.blackLen)})}if(!d&&o.y<-Us){const u=(Fe.whiteTopY-a.y)/o.y,p=a.z+o.z*u,_=Math.floor((a.x+o.x*u-Fe.x0)/Fe.pitch);u>0&&u<h&&_>=0&&_<Sl.length&&p>=Fe.backZ&&p<=Fe.frontZ&&(h=u,f={kind:"key",midi:Sl[_].midi,depth:yl((p-Fe.backZ)/Ad(!1))})}for(let u=0;u<Nh.length;u++){const p=la(a,o,Nh[u]);p>=h||(h=p,f={kind:"wheel",id:Ti[u].id})}if(!f)return null;for(const u of Vv)if(la(a,o,u)<h-.001)return null;return Yv(a,o,h-.001)?null:f}}function Kv(i,e){e.set(0,0,0);const t=(n,s,r,a)=>e.set(s,r,a).applyMatrix4(n.matrix);switch(i.kind){case"knob":{const n=Er.find(s=>s.id===i.id);return n?t(n.unit,n.x,n.y,$t.knob[n.size].h):e}case"button":{if(i.id===nt.id)return t(Pt,nt.x,nt.y,nt.capH);const n=Ca.find(s=>s.id===i.id);return n?t(n.unit,n.x,n.y,Gi[n.style].h):e}case"option":{const n=Ns.find(s=>s.id===i.id&&s.index===i.index);return n?n.pad?t(n.unit,n.x,n.y,Gi.pad.h):t(n.unit,n.hit.x,n.hit.y,0):e}case"wheel":{const n=Ti.find(s=>s.id===i.id);return n?e.set(n.x,Cd,n.z):e}case"key":{const n=Vi.find(s=>s.midi===i.midi);return n?e.set(n.x,Rd(n.black),Fe.backZ+yl(i.depth)*Ad(n.black)):e}}}const vs=(i,e)=>({white:new Ne(i),black:new Ne(e)}),Jv={off:vs("#f0ece3","#171615"),human:vs("#a9c6ff","#2450a8"),auto:vs("#ffc98a","#a85410"),held:vs("#dce6fb","#1c2b49")},$v={off:Ji.lamp,human:li.blue,auto:li.auto,held:li.held},Qv={note:vs("#a39b8b","#8d8778"),root:vs("#c9781a","#d98a2b")},Pd=.8;function jv(){const i=Fe.blackH+Pd,e=new fn(Fe.blackW,i,Fe.blackLen,3,.12),t=e.attributes.position;for(let n=0;n<t.count;n++){const s=(t.getY(n)+i/2)/i;t.setX(n,t.getX(n)*(1-s*(1-Fe.blackTopW/Fe.blackW))),t.getZ(n)>0&&t.setZ(n,t.getZ(n)-s*.9)}return e.computeVertexNormals(),e}function eM(i,e){const{notes:t,scale:n}=i.ui,s=Ut(Bn(new fn(Fe.whiteW,Fe.whiteH,Fe.frontZ-Fe.backZ,3,.12),new Ht({roughness:.28,clearcoat:.5,clearcoatRoughness:.2}),Sl.length)),r=Ut(Bn(jv(),new Ht({roughness:.45,clearcoat:.25,clearcoatRoughness:.4}),$l.length)),a=Bn(new Lt(Si.w,Si.h,Si.d),Kl(),Vi.length),o=Ut(Bn(new Fs(_o.r,20).rotateX(-Math.PI/2),new vn({roughness:.8}),Vi.length),!1),l=Vi.filter(x=>x.midi%12===0),c=new Ft;c.setAttribute("position",new Yt(new Float32Array(l.length*12),3).setUsage(bu)),c.setAttribute("normal",new Yt(new Float32Array(l.length*12).map((x,y)=>y%3===1?1:0),3)),c.setAttribute("uv",new Yt(new Float32Array(l.flatMap((x,y)=>[y,1,y+1,1,y,0,y+1,0].map((P,R)=>R%2?P:P/l.length))),2)),c.setIndex(l.flatMap((x,y)=>[0,2,1,2,3,1].map(P=>P+y*4)));const h=Ut(new rt(c,new vn({map:Rv(l.map(x=>$d(x.midi)),i.maxAnisotropy),transparent:!0,depthWrite:!1,roughness:.5})),!1);h.frustumCulled=!1;const f=new vt;f.add(s,r,a,o,h);const d=new Ye,u=new Ye().makeRotationX(-Math.PI/2),p={white:0,black:0},_=Vi.map((x,y)=>{a.setMatrixAt(y,d.makeTranslation(x.x,Si.y,Si.z));const P=e.add({mesh:a,index:y,off:Ji.lamp,flash:li.blue,halo:new Ye().makeTranslation(x.x,Si.y+.06,Si.z).multiply(u).scale(new U(2.2,1.5,1)),fade:.09,live:!0});return{...x,led:P,index:x.black?p.black++:p.white++,name:l.indexOf(x),state:void 0,angle:NaN,moving:!0,inScale:!1}});let g=!0,m=!0,v=!0;i.onDispose(t.subscribe(()=>g=!0)),i.onDispose(n.onChange(()=>m=!0));const b=new Ye,S=new Ye,T=new U,w=(x,y)=>{b.makeTranslation(0,Fe.pivotY,Fe.pivotZ).multiply(S.makeRotationX(x.angle)).multiply(S.makeTranslation(0,-4.8,-0));const P=x.black?r:s;if(x.black?S.makeTranslation(x.x,Fe.whiteTopY+(Fe.blackH-Pd)/2,Fe.backZ+Fe.blackLen/2):S.makeTranslation(x.x,Fe.whiteTopY-Fe.whiteH/2,(Fe.frontZ+Fe.backZ)/2),P.setMatrixAt(x.index,d.multiplyMatrices(b,S)),P.instanceMatrix.needsUpdate=!0,S.makeTranslation(x.x,Rd(x.black)+.012,x.black?_o.blackZ:_o.whiteZ),x.inScale||S.scale(T.setScalar(0)),o.setMatrixAt(y,d.multiplyMatrices(b,S)),o.instanceMatrix.needsUpdate=!0,x.name>=0){const R=c.attributes.position;for(let N=0;N<4;N++)T.set(x.x+(N%2?.5:-.5)*ri.w,Fe.whiteTopY+.014,_l.z+(N<2?-.5:.5)*ri.h),R.setXYZ(x.name*4+N,...T.applyMatrix4(b).toArray());R.needsUpdate=!0}};return{object:f,update(x){if(!g&&!m&&!v)return 0;let y=0;if(g){g=!1;for(const P of _){const R=t.stateOf(P.midi);if(R===P.state)continue;P.state=R,P.moving=v=!0;const N=P.black?r:s;N.setColorAt(P.index,Jv[R][P.black?"black":"white"]),N.instanceColor.needsUpdate=!0,e.set(P.led,$v[R],R==="human"||R==="auto"),y|=At}}return m&&(m=!1,_.forEach((P,R)=>{P.inScale=n.inScale(P.midi),o.setColorAt(R,Qv[n.isRoot(P.midi)?"root":"note"][P.black?"black":"white"]),Number.isNaN(P.angle)||w(P,R)}),o.instanceColor.needsUpdate=!0,y|=At),v&&(v=!1,_.forEach((P,R)=>{if(!P.moving)return;const N=P.state==="human"||P.state==="auto",L=N?Hs(P.black?Fe.blackPressDeg:Fe.whitePressDeg):0;P.angle=i.motion.reduced||Number.isNaN(P.angle)?L:Zl(P.angle,L,x,N?.012:.035,2e-4),P.moving=P.angle!==L,w(P,R),y|=At|Ua,P.moving&&(v=!0)})),v?y|Yn:y}}}const fs=72,tM=.055;function nM(i,e){const t=[[1,0,!1],[1,.1,!1],[.98,.14,!1],[.93,.19,!1],[.9,.24,!0],[.86,e-.12,!0],[.845,e-.05,!1],[.8,e,!1],[.72,e,!1],[.7,e-.04,!1]],n=([d,u,p],_)=>{const g=_/fs*Math.PI*2,m=i*d-(p&&_%3===0?tM:0);return[Math.sin(g)*m,Math.cos(g)*m,u]},s=[];for(let d=0;d<t.length-1;d++)for(let u=0;u<fs;u++){const p=n(t[d],u),_=n(t[d],u+1===fs?0:u+1),g=n(t[d+1],u),m=n(t[d+1],u+1===fs?0:u+1);s.push(...p,...g,..._,..._,...g,...m)}const r=t[t.length-1];for(let d=0;d<fs;d++)s.push(...n(r,d),0,0,r[1],...n(r,d+1===fs?0:d+1));const a=new Ft;a.setAttribute("position",new ht(s,3));const o=vv(a,.6),l=new Lt(.13,i*.62,.05).translate(0,i*.52,e),c=new Lt(.13,.05,e-.34).rotateX(.03).translate(0,i*.885,e/2+.05),h=[nn(o,"#1f1e1d"),nn(l,"#efe8d6"),nn(c,"#efe8d6")],f=Na(h);for(const d of h)d.dispose();return f}function iM(i){const e=new vt,t=new Ht({vertexColors:!0,roughness:.42,clearcoat:.15,clearcoatRoughness:.5}),n={};for(const h of["sm","md","lg"]){const{r:f,h:d}=$t.knob[h];n[h]=Ut(Bn(nM(f,d),t,Er.filter(u=>u.size===h).length)),e.add(n[h])}const s={sm:0,md:0,lg:0};let r,a=!0;const o=Er.flatMap(h=>{const f=s[h.size]++,d=i.ui.controls.get(h.id),u=d?.kind==="knob"?d:void 0,p={...h,mesh:n[h.size],index:f,control:u,shown:NaN,moving:!0,hover:0,hovered:!1,pressed:!1};return u&&i.onDispose(u.subscribe(()=>{p.moving=a=!0,r?.(h.id)})),[p]}),l=new Ye,c=new Ne;return{object:e,onChange:h=>r=h,setHover(h){for(const f of o)f.hovered=f.id===h;a=!0},setPressed(h,f){for(const d of o)d.id===h&&(d.pressed=f)},update(h){if(!a)return 0;a=!1;let f=0;for(const d of o){if(d.moving){const p=d.control?.norm()??0,_=d.pressed||i.motion.reduced||Number.isNaN(d.shown);d.shown=_?p:Zl(d.shown,p,h,.04),d.moving=d.shown!==p,d.mesh.setMatrixAt(d.index,l.makeRotationZ(-Mv(d.shown)).setPosition(d.x,d.y,0).premultiply(d.unit.matrix)),d.mesh.instanceMatrix.needsUpdate=!0,f|=At}const u=d.hovered?1:0;(d.hover!==u||!d.mesh.instanceColor)&&(d.hover=Ki(d.hover,u,h,.12),d.mesh.setColorAt(d.index,c.setScalar(1+.25*d.hover)),d.mesh.instanceColor.needsUpdate=!0,f|=At),(d.moving||d.hover!==u)&&(a=!0)}return a?f|Yn:f}}}const ps=.03,sM=["sm","md","lg"],An={segments:270,hold:.5,fade:.2,opacity:1},So=i=>Object.fromEntries(sM.map(e=>[e,i($t.knob[e].r)]));function yo(i,e){return new pn({color:i,transparent:!0,opacity:e,depthWrite:!1,fog:!1})}function rM(i){const{tickIn:e,tickOut:t}=$t.knob,n=[],s=[];for(let a=0;a<=An.segments;a++){const o=kt.degToRad(-135+270*a/An.segments);for(const l of[i+e,i+t])n.push(Math.sin(o)*l,Math.cos(o)*l,0);a<An.segments&&s.push(a*2,a*2+2,a*2+1,a*2+1,a*2+2,a*2+3)}const r=new Ft;return r.setAttribute("position",new ht(n,3)),r.setIndex(s),r}const El=(i,e)=>new Sr(i,e,72,1,kt.degToRad(-50),kt.degToRad(280));function Oh(i,e,t){const n=new ks,[s,r]=[i/2,e/2];return n.moveTo(-s+t,-r),n.lineTo(s-t,-r).absarc(s-t,-r+t,t,-Math.PI/2,0,!1),n.lineTo(s,r-t).absarc(s-t,r-t,t,0,Math.PI/2,!1),n.lineTo(-s+t,r).absarc(-s+t,r-t,t,Math.PI/2,Math.PI,!1),n.lineTo(-s,-r+t).absarc(-s+t,-r+t,t,Math.PI,Math.PI*1.5,!1),n}const Ms={line:.14,edge:.08};function Ld({marks:i},e,t){const n=[nn(e,i.focus),nn(t,i.edge)],s=Na(n);for(const r of n)r.dispose();return s}function Fh(i,e){const t=e+.36,n=t+Ms.line;return Ld(i,El(t,n),El(n,n+Ms.edge))}function kh(i,e,t){const n=(s,r)=>{const a=Oh(e+r*2,t+r*2,.15+r);return a.holes.push(Oh(e+s*2,t+s*2,.15+s)),new Wl(a,6)};return Ld(i,n(0,Ms.line),n(Ms.line,Ms.line+Ms.edge))}const aM=.32;function oM(i){const e=new vt,t=new Map(Ra.map(L=>{const C=new vt;return C.matrixAutoUpdate=!1,C.matrix.copy(L.matrix),e.add(C),[L,C]})),n=L=>t.get(L),s=So(L=>El(L+.38,L+.44)),r=new rt(s.md,yo("#e8e2d0",0)),a=new rt(new zt(1,1),yo("#e8e2d0",0)),o={knob:!1,row:!1},l=So(rM),c=new rt(l.md,yo(Hi(Sv.blue,1.2),0));let h=null,f=0,d=!1;const u=new Map(Ra.map(L=>[L,So(C=>Fh(L,C))])),p=Fh(Pt,nt.ringR-.3),_=kh(Pt,Ot.slotW+.3,Ot.slotLen+.3),g=new Map,m=(L,C,D)=>{const k=`${L.device.id} ${C.toFixed(2)}x${D}`;let W=g.get(k);return W||g.set(k,W=kh(L,C,D)),W},v=new pn({vertexColors:!0,fog:!1,toneMapped:!1}),b=new rt(_,v);b.visible=!1;let S=null,T=null;const w=new Set;let x=!1,y=!1;for(const L of[r,a,c])L.visible=!1;a.position.z=r.position.z=c.position.z=b.position.z=ps,a.renderOrder=1,r.renderOrder=c.renderOrder=2,n(Pt).add(r,a,c,b);const P=L=>Er.find(C=>C.id===L),R=(L,C)=>{const D=P(L);D&&(h=L,f=C,n(D.unit).add(c),c.geometry=l[D.size],c.position.set(D.x,D.y,ps),d=x=!0)},N=()=>{const L=h?i.ui.controls.get(h):void 0;if(L?.kind!=="knob")return;const C=Math.round(L.norm()*An.segments),D=L.bipolar?An.segments/2:0;c.geometry.setDrawRange(Math.min(D,C)*6,Math.abs(C-D)*6)};return{object:e,setHover(L){if(S=L&&L.kind!=="key"?L.id:null,o.knob=L?.kind==="knob",o.row=!1,L?.kind==="knob"){const C=P(L.id);C&&(n(C.unit).add(r),r.material.color.set(C.unit.marks.hover),r.geometry=s[C.size],r.position.set(C.x,C.y,ps))}else if(L?.kind==="option"){const C=Ns.find(D=>D.id===L.id&&D.index===L.index);C&&!C.pad&&(o.row=!0,n(C.unit).add(a),a.material.color.set(C.unit.marks.hover),a.scale.set(C.hit.w,C.hit.h,1),a.position.set(C.hit.x,C.hit.y,ps/2))}x=y=!0},setFocus(L){T=L&&L.kind!=="key"?L.id:null,b.visible=!1,b.rotation.x=0;const C=(D,k,W,z)=>{D.add(b),b.geometry=k,b.position.set(W,z,ps),b.visible=!0};if(L?.kind==="knob"){const D=P(L.id);D&&C(n(D.unit),u.get(D.unit)[D.size],D.x,D.y)}else if(L?.kind==="button"&&L.id===nt.id)C(n(Pt),p,nt.x,nt.y);else if(L?.kind==="button"){const D=Jl.find(k=>k.id===L.id);if(D){const k=yd(D),W=Math.max(k.w,wh(D.unit,D.label)+.3);C(n(D.unit),m(D.unit,W,k.h),k.x,k.y)}}else if(L?.kind==="option"){const D=Ns.find(k=>k.id===L.id&&k.index===L.index);if(D?.pad)C(n(D.unit),m(D.unit,D.hit.w,D.hit.h),D.hit.x,D.hit.y);else if(D){const k=D.hit.x-D.hit.w/2,W=Math.max(k+D.hit.w,D.x+aM+wh(D.unit,D.text)+.12);C(n(D.unit),m(D.unit,W-k,D.hit.h-.12),(k+W)/2,D.hit.y)}}else if(L?.kind==="wheel"){const D=Ti.find(k=>k.id===L.id);D&&(C(e,_,0,0),b.rotation.x=-Math.PI/2,b.position.set(D.x,_n.y+ps,D.z))}x=y=!0},setPressed(L,C){C?w.add(L):w.delete(L),C?R(L,1/0):h===L&&(f=An.hold+An.fade),x=!0},knobChanged(L){w.has(L)?d=x=!0:(L===S||L===T)&&R(L,An.hold+An.fade)},update(L){if(!x)return 0;x=!1;let C=y?At:0;y=!1;for(const[D,k,W]of[[r,o.knob,.55],[a,o.row,.1]]){const z=k?W:0,Z=D.material;Z.opacity!==z&&(Z.opacity=Ki(Z.opacity/W,k?1:0,L,.12)*W,Math.abs(Z.opacity-z)<.001?Z.opacity=z:x=!0,D.visible=Z.opacity>0,C|=At)}if(h){d&&(d=!1,N(),C|=At),f!==1/0&&(f-=L,f>0&&(x=!0));const D=kt.clamp(f/An.fade,0,1)*An.opacity;D!==c.material.opacity&&(c.material.opacity=D,C|=At),c.visible=D>0,f<=0&&(h=null)}return x?C|Yn:C},dispose(){for(const L of[s,l,...u.values()])for(const C of Object.values(L))C.dispose();for(const L of g.values())L.dispose();_.dispose()}}}const{ringR:Bi,gapR:ki,capR:ti,ringH:_i,capH:dr}=nt,Dd=.075,Fi=.125,Id="#e8e2d0",zh={on:.15,off:.25},Bh={down:.08,up:.14},vi={amber:new Ne("#ff9620"),lampOff:new Ne("#3a2412"),lampOn:Hi("#ff9620",1.15),lampHot:Hi("#ffd9a0",1.7),rimOff:new Ne("#0a0705"),rimOn:Hi("#ff9620",1.4),rimHot:Hi("#ffd9a0",1.5)},_a=(i,e=128)=>new Vl(i.map(([t,n])=>new re(t,n)),e).rotateX(Math.PI/2);function lM(i){const{canvas:t,ctx:n}=rn(1024,1024),s=1024/(2*Bi),r=.215,a=.11*r,o=(ki+Bi)/2-r*Oa;n.translate(1024/2,1024/2),n.fillStyle=Id,n.font=`600 ${r*s}px ${Gs}`,n.textAlign="center";const l=[...La].map(h=>({text:h,w:n.measureText(h).width/s}));let c=-(l.reduce((h,f)=>h+f.w+a,0)-a)/2;for(const{text:h,w:f}of l)n.save(),n.rotate((c+f/2)/o),n.fillText(h,0,-o*s),n.restore(),c+=f+a;return mn(t,i)}function cM(i){const{canvas:t,ctx:n}=rn(1024,1024);n.fillStyle="#808080",n.fillRect(0,0,1024,1024),n.lineWidth=.8;for(let r=2;r<1024/2;r+=.7){n.strokeStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.22})`,n.beginPath();const a=Math.random()*Math.PI*2;n.arc(1024/2,1024/2,r,a,a+2+Math.random()*4.2),n.stroke()}const s=mn(t,i);return s.colorSpace=kn,s}function hM(){const i=[[ti,-.4],[ti,dr-.1]];for(let s=1;s<=8;s++){const r=s/8*Math.PI/2;i.push([ti-.1+.1*Math.cos(r),dr-.1+.1*Math.sin(r)])}for(let s=1;s<=20;s++){const r=1-s/20;i.push([(ti-.1)*r,dr-Dd*(1-r*r)**2])}const e=_a(i),{position:t,uv:n}=e.attributes;for(let s=0;s<n.count;s++)n.setXY(s,t.getX(s)/(2*ti)+.5,t.getY(s)/(2*ti)+.5);return e}function Hh(i,e,t,n){const r=256/i,{canvas:a,ctx:o}=rn(256,256),l=o.createRadialGradient(256/2,256/2,e*r,256/2,256/2,t*r);for(const[h,f]of n)l.addColorStop(h,`rgba(255,255,255,${f})`);o.fillStyle=l,o.fillRect(0,0,256,256),e>0&&(o.globalCompositeOperation="destination-out",o.beginPath(),o.arc(256/2,256/2,e*r,0,Math.PI*2),o.fill());const c=new rt(new zt(i,i),new pn({map:mn(a,1),color:0,transparent:!0,depthWrite:!1,blending:va,fog:!1}));return c.renderOrder=5,c}function uM(i){const{x:e,y:t,w:n,h:s}=nt.plate,r=280,{canvas:a,ctx:o}=rn(n*r,s*r);o.fillStyle="#302f2d",o.fillRect(0,0,a.width,a.height),o.globalCompositeOperation="destination-in";for(const[_,g,m]of[[a.width,0,n],[0,a.height,s]]){const v=o.createLinearGradient(0,0,_,g),b=.3/m;v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(b,"#000"),v.addColorStop(1-b,"#000"),v.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=v,o.fillRect(0,0,a.width,a.height)}o.globalCompositeOperation="source-over";const{text:l,size:c}=nt.label,h=c*r;o.fillStyle=Id,o.font=`600 ${h}px ${Gs}`,o.letterSpacing=`${.02*h}px`,o.textAlign="center",o.fillText(l,(nt.x-e+n/2)*r,(s/2-(nt.label.y-t))*r+Oa*h);const f=rn(512,512),d=f.ctx.createImageData(512,512);for(let _=0;_<d.data.length;_+=4)d.data.fill(90+Math.random()*90,_,_+3),d.data[_+3]=255;f.ctx.putImageData(d,0,0),f.ctx.filter="blur(1px)",f.ctx.drawImage(f.canvas,0,0);const u=mn(f.canvas,i);u.colorSpace=kn,u.wrapS=u.wrapT=Ts,u.repeat.set(n/1.3,s/1.3);const p=new rt(new zt(n,s),new vn({map:mn(a,i),transparent:!0,roughness:.62,bumpMap:u,bumpScale:1.4}));return p.position.set(e,t,.004),p.receiveShadow=!0,p.renderOrder=1,p}function dM({maxAnisotropy:i,motion:e}){const t=new vt;t.matrixAutoUpdate=!1,t.matrix.copy(Pt.matrix);const n=new vt;n.position.set(nt.x,nt.y,0);const s=new vt,r=uM(i);t.add(n,r);const a=Ut(new rt(_a([[Bi,-.05],[Bi,_i-.05],[Bi-.015,_i-.018],[Bi-.05,_i],[ki+.05,_i],[ki+.012,_i-.012],[ki,_i-.05],[ki,-.4]]),new Ht({color:"#1d1c1b",roughness:.42,clearcoat:.25,clearcoatRoughness:.4}))),o=Ut(new rt(new Fs(Bi,96).translate(0,0,_i+.002),new vn({map:lM(i),transparent:!0,roughness:.55})),!1),l=new rt(new Sr(ti-.1,ki,96).translate(0,0,.02),new pn({color:"#060505"})),c=new rt(new Sr(ti+.012,ki-.004,96).translate(0,0,.03),new pn({fog:!1})),h=Hh(5,ti,2.4,[[0,.55],[.18,.22],[.5,.06],[1,0]]);h.position.z=_i+.012,n.add(a,o,l,c,h,s);const f=Ut(new rt(hM(),new Ht({color:"#c9c1b3",metalness:1,roughness:.36,bumpMap:cM(i),bumpScale:.35}))),d=dr-Dd,u=Ut(new rt(_a([[Fi+.045,d-.02],[Fi+.045,d+.012],[Fi+.03,d+.022],[Fi,d+.012]],48),new Ht({color:"#17120d",roughness:.4})),!1),p=new rt(_a([[Fi,d],[Fi*.92,d+.022],[Fi*.6,d+.042],[0,d+.05]],48),new pn({fog:!1})),_=Hh(1.25,0,.625,Array.from({length:11},(x,y)=>[y/10,.75*(1-y/10)**2.6]));_.position.z=dr+.012,s.add(f,u,p,_);let g={lamp:0,rim:0,press:0,white:0,plate:0},m=!1,v=!1,b=0,S=0,T=-1,w=!0;return{object:t,set(x){Object.keys(x).every(y=>x[y]===g[y])||(g=x,w=!0)},setHover(x){x!==m&&(m=x,w=!0)},setPressed(x){x!==v&&(v=x,w=!0)},update(x){if(!w)return 0;const y=m||v?1:0,P=v?1:0;b=e.reduced?y:Ki(b,y,x,y?zh.on:zh.off),S=e.reduced?P:Ki(S,P,x,P?Bh.down:Bh.up),w=b!==y||S!==P;const{white:R}=g,N=Math.max(g.lamp,b),L=Math.max(g.rim,b);p.material.color.copy(vi.lampOff).lerp(vi.lampOn,N).lerp(vi.lampHot,R),_.material.color.copy(vi.amber).multiplyScalar(N*.6+R*.7),c.material.color.copy(vi.rimOff).lerp(vi.rimOn,L).lerp(vi.rimHot,R*.6),h.material.color.copy(vi.amber).multiplyScalar(L*.36+R*.25),r.visible=g.plate>0,r.material.opacity=g.plate;let C=At;const D=-.2*Math.max(g.press,S);return D!==T&&(T=s.position.z=D,C|=Ua),w?C|Yn:C}}}const ca=64,fM="#0d0a07",Gh=1.35,Eo=.12,Vh={start:.25,ramp:.15},Ql=i=>Iv.find(e=>e.id===i);function Wh(i,e,t,n){const{x:s,y:r,w:a,h:o,unit:l}=Ql(e),{canvas:c,ctx:h}=rn(a*ca,o*ca),f=mn(c,t),d=Ut(new rt(new fn(a+.3,o+.3,Eo+.1,3,.07),new Ht({color:"#0c0c0c",roughness:.35})));d.position.set(s,r,(Eo-.1)/2);const u=new Ht({color:"#000000",emissive:"#ffffff",emissiveMap:f,emissiveIntensity:Gh,roughness:.12,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.6}),p=new rt(new zt(a,o),u);p.position.set(s,r,Eo+.006),p.receiveShadow=!0;const _=new vt;return _.matrixAutoUpdate=!1,_.matrix.copy(l.matrix),_.add(d,p),i.add(_),{redraw(){h.fillStyle=fM,h.fillRect(0,0,c.width,c.height),h.save(),h.scale(ca,ca),n(h),h.restore(),f.needsUpdate=!0},setBrightness:g=>u.emissiveIntensity=Gh*g}}const js=.8;function pM(i,e,t){const{w:n,h:s}=Ql("display");i.textBaseline="alphabetic",i.textAlign="left",i.fillStyle="#b9782c",i.font=`500 0.62px ${Is}`;const r=e.toUpperCase();i.fillText(r,js,s/2+.22);const a=r?js+i.measureText(r).width+.6:js,o=n-js-a,l=f=>i.font=`600 ${f}px ${Is}`;l(1.35);const c=Math.max(.8,Math.min(1.35,1.35*o/Math.max(i.measureText(t).width,.01)));l(c);let h=t;for(;h.length>1&&i.measureText(h).width>o;)h=`${h.slice(0,-2).trimEnd()}…`;i.textAlign="right",i.fillStyle="#ffb347",i.fillText(h,n-js,s/2+c*.35)}function mM(i,e){const{w:t,h:n,cols:s=16,rows:r=4,padX:a=0,padY:o=0}=Ql("steps"),l=(t-2*a)/s,c=(n-2*o)/r;i.textBaseline="alphabetic",e.slice(0,s*r).forEach((h,f)=>{const d=a+f%s*l,u=o+Math.floor(f/s)*c;i.fillStyle=h.play?"#1d3f86":h.kind==="empty"?"#150f09":"#2a1c0c",i.beginPath(),i.roundRect(d+.06,u+.06,l-.12,c-.12,.1),i.fill(),f%4===0&&(i.fillStyle="#5a4526",i.fillRect(d+.06,u+.16,.06,c-.32)),i.textAlign="left",i.fillStyle=h.play?"#9dbfff":"#8a6a3a",i.font=`500 0.48px ${Is}`,i.fillText(String(f+1),d+.22,u+.5),h.text&&(i.textAlign="center",i.fillStyle=h.play?"#e4eeff":h.kind==="rest"?"#b9782c":h.kind==="tie"?"#6fa2ff":"#ffb347",i.font=`600 0.72px ${Is}`,i.fillText(h.text,d+l/2,u+c-.24,l-.2)),h.next&&(i.strokeStyle="#ff5a4a",i.lineWidth=.06,i.beginPath(),i.roundRect(d+.09,u+.09,l-.18,c-.18,.08),i.stroke())})}function gM(i){const{display:e,seqView:t}=i.ui,n=new vt,s=Wh(n,"display",i.maxAnisotropy,f=>{const{name:d,value:u}=e.get();pM(f,d,u)}),r=Wh(n,"steps",i.maxAnisotropy,f=>mM(f,t.cells()));let a=!0,o=!0,l="",c=1/0,h=!1;return i.onDispose(e.subscribe(()=>a=!0)),i.onDispose(t.subscribe(()=>o=!0)),{object:n,setPowered(f,d){f!==h&&(h=f,c=d?0:1/0)},update(f){let d=0;if(a&&(a=!1,s.redraw(),d|=At),o){o=!1;const u=t.cells().map(p=>`${p.text}${p.play?">":""}${p.next?"<":""}`).join("|");u!==l&&(l=u,r.redraw(),d|=At)}if(c>=0){c+=f;const u=i.motion.reduced?1:Math.min(1,Math.max(0,(c-(h?Vh.start:0))/Vh.ramp)),p=u===1,_=h?u:1-u;s.setBrightness(_),r.setBrightness(_),c=p?-1:c,d|=p?At:At|Yn}return d}}}const{legX:Xh,legT:Yh,depth:Pa,radius:xM}=xv;function _M(){const i=Hs(Jt.tiltDeg),e=r=>({x:-(Jt.frontEdgeZ-r*Math.cos(i)-Pa*Math.sin(i)),y:Jt.frontEdgeY+r*Math.sin(i)-Pa*Math.cos(i)}),t=e(1.2),n=e(11.2),s=new ks;return s.moveTo(t.x+.2,0),s.lineTo(n.x,0),s.quadraticCurveTo(n.x+.5,0,n.x+.45,.6),s.lineTo(n.x,n.y+.12),s.lineTo(t.x,t.y+.12),s.quadraticCurveTo(t.x-.5,t.y-.6,t.x-.3,.5),s.quadraticCurveTo(t.x-.2,0,t.x+.2,0),s}function qh(){const{r:i,len:e,collarR:t,collarLen:n,bootR:s,bootLen:r}=xa.plug;let a=.1;const o=(h,f,d)=>{const u=new Wn(f,h,d,24).translate(0,a+d/2,0);return a+=d,u},l=[o(.7,.7,.3)];a-=.1;const c=[o(t,t,n),o(i,i-.06,e),o(s+.05,.36,r)];return{metal:l,black:c}}function vM(i,e){const t=new vt,n=(m,v,b=!0,S=!0)=>{const T=Ut(new rt(m,v),b,S);return t.add(T),T};n(new fn(Jt.w,Jt.h,Pa,4,xM).translate(0,0,-Pa/2).applyMatrix4(Ln.matrix),new Ht({color:"#dcd5c7",roughness:.5,clearcoat:.12,clearcoatRoughness:.5}));const s=n(new zt(Jt.w,Jt.h).translate(0,0,.004).applyMatrix4(Ln.matrix),new Ht({map:pd(Ln,e),transparent:!0,depthWrite:!1,roughness:.5}),!1);s.renderOrder=1;const r=[-1,1].map(m=>new Tr(_M(),{depth:Yh-.3,bevelSize:.12,bevelThickness:.15,bevelSegments:3}).rotateY(Math.PI/2).translate(Jt.x+m*Xh-(Yh-.3)/2,.12,0)),a=Rn(r,!0);a.setAttribute("color",new Yt(new Float32Array(a.attributes.position.count*3).fill(1),3)),n(a,i);const o=new U(0,1,0),{out:l}=fd,{synthIn:c}=xa,h=qh(),f=qh(),d=new Ye().makeRotationX(Math.PI/2).setPosition(l.x,l.y,0).premultiply(Ln.matrix),u=new Ye().makeRotationFromQuaternion(new ji().setFromUnitVectors(o,new U(...c.dir))).setPosition(c.x,c.y,c.z),p=new Wn(1.05,1.05,.12,32).translate(0,.06,0);for(const m of[p,...h.metal,...h.black])m.applyMatrix4(d);for(const m of[...f.metal,...f.black])m.applyMatrix4(u);const _=new ku(xa.path.map(m=>new U(...m)),!1,"centripetal");n(Rn([p,...h.metal,...f.metal]),new vn({color:"#8d8880",metalness:1,roughness:.35})),n(Rn([...h.black,...f.black,new Xl(_,160,xa.radius,10)]),new Ht({color:"#1b1a19",roughness:.55}));const g=n(Rn([-1,1].map(m=>new zt(5.5,18).rotateX(-Math.PI/2).translate(Jt.x+m*Xh,.035,-32.3)),!0),new pn({map:gd(),transparent:!0,depthWrite:!1,toneMapped:!1}),!1,!1);return g.renderOrder=-1,t}const MM={unit:Ln,...fd.outLed,scale:1.28,color:"amber",halo:1.5};function SM(i,e,t){const{seqView:n}=i.ui,s=()=>n.cells().findIndex(c=>c.play);let r=s(),a=!0,o=!1;i.onDispose(n.subscribe(()=>a=!0));const l=c=>{o=c,e.set(t,c?li.amber:Ji.amber,c)};return{object:new vt,update(){if(o&&!i.motion.reduced&&l(!1),a){a=!1;const c=s();i.motion.reduced?l(c>=0):c>=0&&c!==r&&n.cells()[c].kind==="note"&&l(!0),r=c}return o&&!i.motion.reduced?Yn:0}}}const Zh=30;function yM(){const{radius:i,width:e}=Ot,t=Array.from({length:Zh*4},(o,l)=>{const c=l/(Zh*4)*Math.PI*2,h=i-(l%4<2?0:.07);return new re(Math.cos(c)*h,Math.sin(c)*h)}),n=new Tr(new ks(t),{depth:e-.2,bevelSize:.1,bevelOffset:-.1,bevelThickness:.1,bevelSegments:2});n.translate(0,0,-1.3/2).rotateY(Math.PI/2);const s=new Lt(e-.16,.06,.22).translate(0,i,0),r=[nn(n,"#1f1e1d"),nn(s,"#efe8d6")],a=Na(r);for(const o of r)o.dispose();return a}function EM(i){const e=new vt,t=yM();let n=!0;const s=Ti.map(r=>{const a=new Ht({vertexColors:!0,roughness:.6}),o=Ut(new rt(t,a));o.position.set(r.x,Ot.axisY,r.z),e.add(o);const l=i.ui.controls.get(r.id),c=l?.kind==="wheel"?l:void 0,h={id:r.id,mesh:o,control:c,position:NaN,moving:!0,hover:0,hovered:!1,pressed:!1};return c&&i.onDispose(c.subscribe(()=>{h.moving=n=!0})),h});return{object:e,setHover(r){for(const a of s)a.hovered=a.id===r;n=!0},setPressed(r,a){for(const o of s)o.id===r&&(o.pressed=a)},update(r){if(!n)return 0;n=!1;let a=0;for(const o of s){if(o.moving){const c=o.control?.value()??0,h=o.control&&!o.control.bipolar?c*2-1:c,f=o.pressed||i.motion.reduced||Number.isNaN(o.position);o.position=f?h:Zl(o.position,h,r,.045),o.moving=o.position!==h,o.mesh.rotation.x=-Hs(Ot.throwDeg)*o.position,a|=At}const l=o.hovered?1:0;o.hover!==l&&(o.hover=Ki(o.hover,l,r,.12),o.mesh.material.color.setScalar(1+.25*o.hover),a|=At),(o.moving||o.hover!==l)&&(n=!0)}return n?a|Yn:a}}}const bM=.05;function wM(i,e){const t=[],n={ui:i,maxAnisotropy:e.maxAnisotropy,motion:{reduced:!1},onDispose:v=>t.push(v)},s=new vt;s.name="synth";const r=new Lv(n),a=iM(n),o=Uv(n,r),l=Ov(n,r,[MM]),c=SM(n,r,l.extra[0]),h=eM(n,r),f=EM(n),d=gM(n),u=dM(n),p=oM(n);r.build(),a.onChange(p.knobChanged);const{maxAnisotropy:_}=n,g=Fv(_);s.add(kv(_,g),zv(_,Td()),vM(g,_),d.object,l.object,o.object,a.object,h.object,f.object,u.object,p.object,r.object),s.updateMatrixWorld(!0);const m=[a,o,h,f,d,u,p,c,r];return{root:s,hitTest:Zv(s),anchorOf:(v,b)=>Kv(v,b).applyMatrix4(s.matrixWorld),setHover(v){a.setHover(v?.kind==="knob"?v.id:null),o.setHover(v),f.setHover(v?.kind==="wheel"?v.id:null),u.setHover(v?.kind==="button"&&v.id===nt.id),p.setHover(v)},setFocus:p.setFocus,setPressed(v,b){v.kind==="knob"?(a.setPressed(v.id,b),p.setPressed(v.id,b)):v.kind==="wheel"?f.setPressed(v.id,b):v.kind==="button"&&v.id===nt.id?u.setPressed(b):o.setPressed(v,b)},setReducedMotion(v){n.motion.reduced=v},setPowered(v,b=!0){r.setPowered(v,b&&!n.motion.reduced),d.setPowered(v,b&&!n.motion.reduced)},setPower:u.set,update(v){const b=Math.min(v,bM);let S=0;for(const T of m)S|=T.update(b);return{dirty:(S&At)!==0,shadow:(S&Ua)!==0,active:(S&Yn)!==0}},dispose(){for(const v of t)v();s.removeFromParent(),p.dispose(),s.traverse(v=>{if(v instanceof rt){v instanceof Nu&&v.dispose(),v.geometry.dispose();for(const b of[v.material].flat()){for(const S of Object.values(b))S instanceof Bt&&S.dispose();b.dispose()}}})}}}const ws=24,Nd={...dd,...vl.controls},TM=2*Jt.originZ-Jt.frontEdgeZ,Qn={elevation:[8,86],distance:[28,260],distancePortrait:480,target:new hi(new U(-32,0,-40),new U(32,14,22)),keepOut:new hi(new U(-66.4/2-4,-1,TM-4),new U(Ct.totalW/2+4,18,Ct.frontZ+4))},bl=(i,e,t,n,s,r)=>[i,e].flatMap(a=>[t,n].flatMap(o=>[s,r].map(l=>new U(a,o,l)))),Ud=(i,e,t=0)=>[-.5,.5].flatMap(n=>[-.5,.5].map(s=>new U(e.x+n*e.w,e.y+s*e.h,t).applyMatrix4(i.matrix))),Od=(i,e)=>i.device.sections.filter(t=>!e||e.includes(t.id)).flatMap(t=>Ud(i,t)),Kh=Ct.totalW/2,Fd=Ud(Ln,{x:0,y:0,w:Jt.w,h:Jt.h},Jt.thickness),AM={az:-7,el:47,margin:.965,points:[...bl(-Kh,Kh,0,7,Ct.backZ,Ct.frontZ),...Fd]},wi=(i,e,t,n=.97)=>({az:0,el:e,margin:n,points:Od(i,t),sections:t}),RM=["voice","osc1","osc2","mixer","lpf","hpf","filterEnv","ampEnv"],CM=["effects","arp","chord"],Jh=[wi(Pt,70,["effects"]),wi(Pt,70,["arp","chord"])],$h=[wi(Ln,58,["steps","slots"]),wi(Ln,58,["transport","clock"])],Vs=[{id:"overview",name:"全体",frames:[AM]},{id:"panel",name:"パネル",frames:[{az:0,el:74,margin:.985,points:Od(Pt)}]},{id:"keys",name:"鍵盤",frames:[{az:0,el:54,margin:.97,points:bl(-31,31,6,7.2,5.2,Ct.frontZ)}],portrait:[{az:0,el:54,margin:.98,points:bl(-21.7,1.8,5.8,7,6.2,Ct.frontZ),bottomAlign:!0}]},{id:"sound",name:"音作り",frames:[wi(Pt,70,RM,.985),wi(Pt,70,["voice","osc1","lpf","hpf"]),wi(Pt,70,["osc2","mixer","filterEnv","ampEnv"])]},{id:"fx",name:"FX・コード",frames:[wi(Pt,70,CM,.985),...Jh],portrait:Jh},{id:"seq",name:"シーケンサー",frames:[{az:0,el:58,margin:.97,points:Fd,sections:["steps","slots","transport","clock"]},...$h],portrait:$h}],Os=i=>Math.max(0,Vs.findIndex(e=>e.id===i));function jl(i,e){const{frames:t,portrait:n}=Vs[i];return n&&kd(e)?n:t}function PM(i,e){const t=Nd[i]?.section;if(!t)return{preset:Os(i==="pitch"||i==="mod"?"keys":"overview"),step:0};for(let n=0;n<Vs.length;n++){const s=jl(n,e).findIndex(r=>r.sections?.includes(t));if(s>=0)return{preset:n,step:s}}return{preset:Os("panel"),step:0}}function Qh(i,e,t){const n=jl(i,t);return LM(n[Math.min(e,n.length-1)],t)}const kd=i=>i.width/i.height<.8,_s=Math.PI/180;function zd(i,e,t=new U){return t.set(Math.sin(i*_s)*Math.cos(e*_s),Math.sin(e*_s),Math.cos(i*_s)*Math.cos(e*_s))}function LM(i,e){const t=e.width/e.height,n=new hn(ws,t,1,1e3),s=zd(i.az,i.el),r=i.points.reduce((p,_)=>p.add(_),new U).divideScalar(i.points.length),a=Math.min(.5,e.bottom/e.height),o=2*i.margin,l=2*i.margin*(1-a),c=new U,h=new U,f=new U;let d=100;const u=()=>{n.position.copy(r).addScaledVector(s,d),n.lookAt(r),n.updateMatrixWorld()};for(let p=0;p<60;p++){u();let _=1/0,g=-1/0,m=1/0,v=-1/0;for(const T of i.points)f.copy(T).project(n),_=Math.min(_,f.x),g=Math.max(g,f.x),m=Math.min(m,f.y),v=Math.max(v,f.y);d*=Math.max((g-_)/o,(v-m)/l)**.8;const b=i.bottomAlign?-1+2*a+.03+(v-m)/2:a,S=d*Math.tan(ws/2*_s)*.8;c.setFromMatrixColumn(n.matrixWorld,0),h.setFromMatrixColumn(n.matrixWorld,1),r.addScaledVector(c,(_+g)/2*S*t).addScaledVector(h,((m+v)/2-b)*S)}return{az:i.az,el:i.el,dist:d,target:r}}const cn={sink:[0,.08],rise:[.08,.22],flash:[.04,.1],flashFade:[.16,.7],electronics:.1,view:[.12,1.6],plate:[.2,.6],light:[.2,1.3],rim:[.5,1.3],bar:1.3,end:1.6},Mi={rim:[0,.3],light:[.1,1],view:[.05,1.2],plate:[.75,1.15],end:1.2},bo=.28,ms={low:.35,high:.75,period:3.5,still:.75},DM=30,IM=200,Bd=i=>Math.min(1,Math.max(0,i)),Tn=(i,[e,t])=>Bd((i-e)/(t-e)),jh=i=>1-(1-i)**3,eu=i=>i<.5?4*i**3:1-(2-2*i)**3/2,jn=kt.lerp,wl=(i,e,t)=>new U(nt.x+i,nt.y+e,t).applyMatrix4(Pt.matrix);function wo({width:i,height:e}){const t=i<e,s=Math.max(4.2,(t?2.7:2.95)/(i/e));return{az:-3,el:t?66:60,dist:s/(2*Math.tan(kt.degToRad(ws/2))),target:wl(0,t?Math.min(-.7,1.35-s/2):-.45,.1)}}class NM{constructor(e){this.d=e,e.studio.setDaylight(0)}phase="standby";time=0;pointer=null;attended=!1;hovered=!1;light=0;plate=1;from={light:0,plate:1};sinceDrawn=0;centre=wl(0,0,nt.ringH);edge=wl(nt.ringR,0,nt.ringH);get powered(){return this.phase==="opening"||this.phase==="on"}point(e){this.pointer=e,this.d.wake()}attend(e){this.attended=e,this.d.wake()}setPowered(e,t){const{hw:n,rig:s}=this.d;e===this.powered&&t||(this.from={light:this.light,plate:this.plate},this.time=0,this.phase=e?"opening":"closing",this.pointer=null,this.d.onChrome(!1),this.setHover(!1),e||n.setPowered(!1),(!t||s.reducedMotion)&&this.finish(t),this.d.wake())}resize(){if(this.powered)return;const e=this.phase==="closing"?Math.max(0,Mi.view[1]-this.time):0;this.d.rig.moveTo(wo(this.d.rig.viewport),e*1e3)}update(e){const t=this.time;this.time+=e;const n=s=>t<s&&this.time>=s;switch(this.phase){case"standby":return this.standBy(e);case"opening":this.open(n);break;case"closing":this.close(t);break}return this.phase!=="on"}standBy(e){const{hw:t,rig:n}=this.d,s=n.reducedMotion,r=this.nearness();if(this.setHover(this.attended||r>=1),this.sinceDrawn+=e,!s&&r===0&&this.sinceDrawn<.9/DM)return!0;this.sinceDrawn=0;const a=.5-.5*Math.cos(this.time/ms.period*Math.PI*2),o=s?ms.still:jn(ms.low,ms.high,a);return t.setPower({lamp:jn(o,1,kt.smoothstep(r,0,1)),rim:0,press:0,white:0,plate:1}),!s}setHover(e){e!==this.hovered&&(this.hovered=e,this.d.hw.setHover(e?{kind:"button",id:nt.id}:null))}nearness(){const{rig:e}=this.d,t=e.toScreen(this.centre),n=e.toScreen(this.edge);if(!this.pointer||!t||!n)return 0;const s=Math.hypot(n.x-t.x,n.y-t.y);return Bd((3*s-Math.hypot(this.pointer.x-t.x,this.pointer.y-t.y))/(2*s))}open(e){const{hw:t,rig:n}=this.d,s=this.time;e(cn.electronics)&&t.setPowered(!0),e(cn.view[0])&&n.goTo(Os("overview"),{ms:(cn.view[1]-cn.view[0])*1e3}),e(cn.bar)&&this.d.onChrome(!0),this.show({lamp:1,rim:jn(1,bo,Tn(s,cn.rim)),press:Tn(s,cn.sink)-jh(Tn(s,cn.rise)),white:Tn(s,cn.flash)*(1-jh(Tn(s,cn.flashFade))),plate:jn(this.from.plate,0,Tn(s,cn.plate)),light:jn(this.from.light,1,eu(Tn(s,cn.light)))}),s>=cn.end&&(this.phase="on")}close(e){const{rig:t}=this.d,n=this.time;e===0&&t.moveTo(wo(t.viewport),(Mi.view[1]-Mi.view[0])*1e3),this.show({lamp:jn(1,ms.low,Tn(n,Mi.rim)),rim:jn(bo,0,Tn(n,Mi.rim)),press:0,white:0,plate:jn(this.from.plate,1,Tn(n,Mi.plate)),light:jn(this.from.light,0,eu(Tn(n,Mi.light)))}),!(n<Mi.end)&&(this.phase="standby",this.time=0)}finish(e){const{hw:t,rig:n,canvas:s}=this.d,r=this.phase==="opening";r?(t.setPowered(!0,!1),n.goTo(Os("overview"),{animate:!1,step:0}),this.d.onChrome(!0)):n.moveTo(wo(n.viewport),0),this.show({lamp:r?1:ms.still,rim:r?bo:0,press:0,white:0,plate:r?0:1,light:r?1:0}),this.phase=r?"on":"standby",this.time=0,e&&s.animate([{opacity:0},{opacity:1}],IM)}show({light:e,...t}){this.light=e,this.plate=t.plate,this.d.hw.setPower(t),this.d.studio.setDaylight(e)}}const tu=120,To=12;function jt(i,e="",t=""){const n=document.createElement(i);return e&&(n.className=e),n.textContent=t,n}function Ao(i,e){const t=jt("button","stage-btn",i);return t.type="button",t.addEventListener("click",e),t}function UM(i){const e=i.el.getAttribute("aria-label")??i.label;return e.startsWith(`${i.section} `)?i.label:e}function OM(i,e){if(e.kind==="key")return null;const t=i.controls.get(e.id);if(!t)return null;const n=UM(t);switch(t.kind){case"knob":return{name:n,value:t.text()};case"wheel":return{name:n,value:t.el.getAttribute("aria-valuetext")??""};case"button":return{name:n,value:t.momentary?"":t.isOn()?"ON":"OFF"};case"select":return{name:n,value:e.kind==="option"?t.options[e.index].label:""}}}const FM=[["つまみ","上下にドラッグ、またはホイール。Shiftで微調整、ダブルクリックで初期値"],["鍵盤","押すと発音。手前ほど強く、滑らせるとグリッサンド"],["PCキー","A〜' が鍵盤、Z / X でオクターブ"],["視点","余白をドラッグで回転、右ドラッグか2本指で移動、ホイールかピンチで拡大"],[`1〜${Vs.length}`,"視点の切り替え。4〜6は繰り返し押すと半分ずつ拡大"],["電源","もう一度押すと切れて、最初の画面に戻る。設定と録音は残る"],["全体に戻る","余白をダブルクリック"],["Tab","部品を順に選ぶ。矢印キーで値を変更"]];class kM{constructor(e,t,n){this.ui=e,this.wake=n;const s=jt("div","stage-views");s.setAttribute("role","group"),s.setAttribute("aria-label","視点"),this.presetButtons=Vs.map(({name:u},p)=>{const _=Ao("",()=>t.onPreset(p));return _.append(jt("span","stage-key",String(p+1)),u),_.setAttribute("aria-label",`視点 ${u}`),_.setAttribute("aria-keyshortcuts",String(p+1)),s.append(_),_});const r=jt("div","stage-help");r.hidden=!0;const a=jt("dl");for(const[u,p]of FM)a.append(jt("dt","",u),jt("dd","",p));r.append(a);const o=new Map,l=u=>{const p=this.el.dataset.open===u?"":u;this.el.dataset.open=p,r.hidden=p!=="help";for(const[_,g]of o)g.setAttribute("aria-expanded",String(p===_))},c=(u,p)=>{const _=Ao(p,()=>l(u));return _.setAttribute("aria-expanded","false"),o.set(u,_),_},h=jt("div","stage-tabs");h.append(c("midi","MIDI"),c("scale","Scale"),c("views","視点"));const f=c("help","?");f.setAttribute("aria-label","操作ヘルプ"),this.el.addEventListener("keydown",u=>{const p=this.el.dataset.open;u.key!=="Escape"||!p||(l(p),o.get(p).focus())});const d=Ao("2D",t.on2d);d.setAttribute("aria-label","2D表示に切り替え"),d.setAttribute("data-to-2d",""),this.bar.append(this.slot,s,h,d,f),this.tip.hidden=!0,this.tip.setAttribute("aria-hidden","true"),this.tip.append(this.tipName,this.tipValue),this.el.append(this.tip,r,this.bar)}el=jt("div","stage-ui");bar=jt("div","stage-bar");slot=jt("div","stage-slot");tip=jt("div","stage-tip");tipName=jt("span");tipValue=jt("b");presetButtons;tipSince=0;tipSize={w:0,h:0};tipTimer;adopt(e){this.slot.append(e)}setShown(e){this.el.classList.toggle("dark",!e),this.el.inert=!e,!e&&this.el.dataset.open&&this.el.querySelector("[aria-expanded=true]")?.click()}get inset(){return this.bar.offsetHeight+To}onResize(e){const t=new ResizeObserver(e);return t.observe(this.bar),()=>t.disconnect()}setPreset(e){this.presetButtons.forEach((t,n)=>t.setAttribute("aria-pressed",String(n===e)))}setTooltip(e,t,n,s){const r=e&&OM(this.ui,e);if(!r){this.tipSince=0,clearTimeout(this.tipTimer),this.tip.hidden=!0;return}if(this.tipSince||(this.tipSince=n,this.tipTimer=window.setTimeout(this.wake,tu+5)),this.tip.hidden&&!s&&n-this.tipSince<tu)return;(this.tip.hidden||this.tipName.textContent!==r.name||this.tipValue.textContent!==r.value)&&(this.tip.hidden=!1,this.tipName.textContent=r.name,this.tipValue.textContent=r.value,this.tipSize={w:this.tip.offsetWidth,h:this.tip.offsetHeight});const{w:a,h:o}=this.tipSize,l=Math.min(innerWidth-a-8,Math.max(8,(t?.x??innerWidth/2)-a/2)),c=t?Math.max(8,t.y-To-o):To;this.tip.style.transform=`translate(${Math.round(l)}px, ${Math.round(c)}px)`}}const zM=.08,BM=600,ei=i=>({...i,target:i.target.clone()}),HM=i=>i<.5?4*i**3:1-(2-2*i)**3/2;class GM{constructor(e){this.wake=e}camera=new hn(ws,1,5,900);reducedMotion=!1;onPreset=()=>{};vp={width:1,height:1,bottom:0};pose={az:0,el:50,dist:120,target:new U};goal=ei(this.pose);move=null;preset=null;step=0;moved=!0;dir=new U;ray=new gr;hit=new U;raycaster=new ju;ndc=new re;get currentPreset(){return this.preset}get presetStep(){return this.step}get current(){return this.pose}get destination(){return this.goal}get viewport(){return this.vp}resize(e){if(this.vp=e,this.camera.aspect=e.width/e.height,this.preset!==null){const t=Qh(this.preset,this.step,e);this.move?(this.move.to=t,this.goal=ei(t)):this.jump(t)}this.moved=!0,this.wake()}goTo(e,{animate:t=!0,step:n,ms:s=BM}={}){this.step=n??(e===this.preset?(this.step+1)%jl(e,this.vp).length:0),this.preset=e,this.onPreset(e);const r=Qh(e,this.step,this.vp);t&&!this.reducedMotion?this.animate(this.pose,r,s):this.jump(r),this.wake()}moveTo(e,t){this.leavePreset(),t>0&&!this.reducedMotion?this.animate(this.pose,e,t):this.jump(e),this.wake()}stop(){this.move&&this.leavePreset(),this.move=null,this.goal=ei(this.pose)}rotate(e,t){this.free();const n=220/this.vp.height;this.goal.az-=e*n,this.goal.el=kt.clamp(this.goal.el+t*n,...Qn.elevation),this.wake()}pan(e,t){this.free();const n=this.goal,s=2*n.dist*Math.tan(kt.degToRad(ws/2))/this.vp.height,r=kt.degToRad(n.az),a=kt.degToRad(n.el),o=-e*s,l=-t*s/Math.max(.35,Math.sin(a));n.target.x+=o*Math.cos(r)+l*Math.sin(r),n.target.z+=-o*Math.sin(r)+l*Math.cos(r),Qn.target.clampPoint(n.target,n.target),this.wake()}zoom(e,t,n){this.free();const s=this.goal,[r,a]=Qn.distance,o=kt.clamp(s.dist*e,r,kd(this.vp)?Qn.distancePortrait:a),l=o/s.dist;s.dist=o,this.rayAt(t,n,this.raycaster);const{origin:c,direction:h}=this.raycaster.ray,f=(s.target.y-c.y)/h.y;f>0&&f<600&&(Qn.target.clampPoint(this.hit.copy(h).multiplyScalar(f).add(c),this.hit),s.target.x+=(this.hit.x-s.target.x)*(1-l),s.target.z+=(this.hit.z-s.target.z)*(1-l),Qn.target.clampPoint(s.target,s.target)),this.wake()}rayAt(e,t,n){return this.ndc.set(e/this.vp.width*2-1,1-t/this.vp.height*2),n.setFromCamera(this.ndc,this.camera),n}toScreen(e,t=!1){return t&&this.apply(this.goal),this.hit.copy(e).project(this.camera),t&&this.apply(this.pose),this.hit.z>1?null:{x:(this.hit.x+1)/2*this.vp.width,y:(1-this.hit.y)/2*this.vp.height}}get pixelsPerUnit(){return this.vp.height/(2*this.pose.dist*Math.tan(kt.degToRad(ws/2)))}update(e){let t=this.moved,n=!1;if(this.moved=!1,this.move){const s=this.move;s.t=Math.min(1,s.t+e*1e3/s.ms);const r=HM(s.t),{from:a,to:o}=s;this.pose.az=a.az+(o.az-a.az)*r,this.pose.el=a.el+(o.el-a.el)*r,this.pose.dist=a.dist*(o.dist/a.dist)**r;const l=o.dist-a.dist;this.pose.target.lerpVectors(a.target,o.target,Math.abs(l)>.01?(this.pose.dist-a.dist)/l:r),s.t===1&&(this.move=null),t=!0}else{const{pose:s,goal:r}=this,a=Math.abs(r.az-s.az)+Math.abs(r.el-s.el)+Math.abs(r.dist-s.dist)+r.target.distanceTo(s.target);if(a>0){if(a<.01||this.reducedMotion)this.pose=ei(r);else{const o=1-(1-zM)**(e*60);s.az+=(r.az-s.az)*o,s.el+=(r.el-s.el)*o,s.dist+=(r.dist-s.dist)*o,s.target.lerp(r.target,o),n=!0}t=!0}}return t&&this.apply(this.pose),{changed:t,active:this.move!==null||n}}free(){this.move&&this.stop(),this.leavePreset()}leavePreset(){this.preset!==null&&(this.preset=null,this.onPreset(null))}animate(e,t,n){e=ei(e),e.az=t.az+kt.euclideanModulo(e.az-t.az+180,360)-180,this.goal=ei(t),this.move={from:e,to:ei(t),t:0,ms:n}}jump(e){this.move=null,this.pose=ei(e),this.goal=ei(e),this.moved=!0}apply(e){const{camera:t,dir:n,ray:s}=this;zd(e.az,e.el,n),t.position.copy(e.target).addScaledVector(n,e.dist),Qn.keepOut.containsPoint(t.position)&&(s.origin.copy(e.target).addScaledVector(n,200),s.direction.copy(n).negate(),s.intersectBox(Qn.keepOut,t.position)),t.lookAt(e.target),t.near=Math.max(e.dist<Qn.distance[0]?3:4,e.dist-95),t.far=Math.max(420,e.dist*2.8),t.updateProjectionMatrix(),t.updateMatrixWorld()}}const nu="#b9b4ab",Ro={lights:.3,environment:.55/.85,background:.5},iu=1400,VM=89;function WM(i){const e=new Pu,t=(a,o,l,c)=>{const h=new rt(a,new pn({color:new Ne(o).multiplyScalar(l),side:c}));return e.add(h),h},n=(a,o,l,c,h,f,d)=>{const u=t(new zt(a,o),l,c,Fn);u.position.set(h,f,d),u.lookAt(0,0,0)};t(new Lt(20,12,20),"#a09c96",.9,Qt),n(7,3,"#fff6ea",9,-5,5.5,-4),n(3,5,"#dfe9ff",4,8,3,2),n(8,1.2,"#ffffff",3,0,5.8,5);const s=new yr(i),r=s.fromScene(e,.03);s.dispose();for(const a of e.children)a.geometry.dispose(),a.material.dispose();return r}function XM(i){const{canvas:e,ctx:t}=rn(1024,1024);t.fillStyle="#a8a198",t.fillRect(0,0,1024,1024);for(let r=0;r<26e3;r++){t.fillStyle=Math.random()<.5?"rgba(255,248,235,.05)":"rgba(60,45,30,.05)";const a=Math.random()*1024,o=1+Math.random()*26,l=Math.random()*1024;t.fillRect(a,l,o,1),a+o>1024&&t.fillRect(a-1024,l,o,1)}const n=mn(e,i);n.wrapS=n.wrapT=Ts,n.repeat.setScalar(2*iu/VM);const s=new rt(new Fs(iu,64),new vn({map:n,roughness:.82}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.name="desk",s}function YM(){const i=(t,n,s)=>new U(nt.x+t,nt.y+n,s).applyMatrix4(Pt.matrix),e=new om("#fff3e4",0,0,kt.degToRad(24),1,2);return e.position.copy(i(-11,9,9)),e.target.position.copy(i(.2,-.3,0)),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),Object.assign(e.shadow.camera,{near:4,far:40}),e.shadow.radius=6,e.shadow.bias=-6e-4,e.shadow.normalBias=.01,e.shadow.autoUpdate=!1,e.shadow.needsUpdate=!0,e}const qM=1500;function ZM(i){i.toneMapping=Al,i.toneMappingExposure=1,i.outputColorSpace=en,i.shadowMap.enabled=!0,i.shadowMap.type=ar,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;const e=new Ne(nu),t=new zl(e.clone(),170,330),n=WM(i),s=.85,r=new mo("#fff4e6",2.1);r.position.set(-55,90,-33),r.target.position.set(0,4,-8),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:50,bottom:-50,near:20,far:220}),r.shadow.bias=-4e-4,r.shadow.normalBias=.06,r.shadow.radius=5;const a=new mo("#eaf0ff",1.3);a.position.set(40,18,90);const o=new mo("#eaf0ff",1.2);o.position.set(-30,14,-90);const l=XM(i.capabilities.getMaxAnisotropy()),c=new vt;c.name="studio",c.add(l,r,r.target,a,a.target,o,o.target);const h=YM();c.add(h,h.target);const f=[r,a,o].map(p=>({light:p,full:p.intensity})),d=new Ne(nu);let u=null;return{background:e,environment:n.texture,environmentIntensity:s,fog:t,root:c,attach(p){u=p,u.background=e,u.environment=n.texture,u.environmentIntensity=s,u.fog=t,u.add(c)},setViewDistance(p){t.near=Math.max(170,p*1.3),t.far=Math.max(330,p*2.6)},setDaylight(p){const _=g=>g+(1-g)*p;for(const{light:g,full:m}of f)g.intensity=m*_(Ro.lights);h.intensity=qM*(1-p),u&&(u.environmentIntensity=s*_(Ro.environment)),e.copy(d).multiplyScalar(_(Ro.background)),t.color.copy(e)},refreshShadows(){i.shadowMap.needsUpdate=!0,h.intensity>0&&(h.shadow.needsUpdate=!0)},setShadowSize(p){r.shadow.mapSize.x!==p&&(r.shadow.mapSize.set(p,p),r.shadow.map?.dispose(),r.shadow.map=null,i.shadowMap.needsUpdate=!0)},dispose(){c.removeFromParent(),n.dispose(),l.geometry.dispose(),l.material.map?.dispose(),l.material.dispose(),r.dispose(),a.dispose(),o.dispose(),h.dispose()}}}const KM=25,JM=45,su=[2,1.5,1],$M=["500 20px Inter","600 20px Inter","700 20px Inter",`500 20px ${Is}`,`600 20px ${Is}`],QM=2500;async function eS(i,e){const t=document.createElement("div");t.className="stage";const n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),t.append(n);let s;try{s=new ov({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch(j){throw Object.assign(new Error("WebGL unavailable",{cause:j}),{name:"NoWebGL"})}await Promise.race([Promise.all($M.map(j=>document.fonts.load(j))).catch(()=>{}),new Promise(j=>setTimeout(j,QM))]);const r=new Pu,a=ZM(s);a.attach(r);const o=wM(i,{maxAnisotropy:s.capabilities.getMaxAnisotropy()});r.add(o.root);let l=!1,c=0,h=0,f=!0;const d=()=>{l&&!c&&(c=requestAnimationFrame(S))},u=new GM(d),p=new dv({canvas:n,ui:i,hw:o,rig:u,wake:d,onHome:()=>u.goTo(Os("overview"))}),_=new kM(i,{onPreset:j=>u.goTo(j),on2d:e.on2d},d);u.onPreset=j=>_.setPreset(j),t.append(_.el);const g=new NM({rig:u,hw:o,studio:a,canvas:n,onChrome:j=>_.setShown(j),wake:d});_.setShown(!1);const m={at:1/0};let v=null;const b=new U,S=j=>{c=0;const B=h>0,se=B?j-h:1e3/60;h=j;const Me=g.phase==="opening"&&g.time>=m.at?0:Math.min(.1,se/1e3);i.notes.update();const De=g.update(Me),le=u.update(Me);p.updateHover(le.changed);const Pe=o.update(Me);Pe.shadow&&a.refreshShadows(),le.changed&&a.setViewDistance(u.current.dist),(f||le.changed||Pe.dirty)&&(f=!1,s.render(r,u.camera),B&&L(se,j)),T(j),(De||le.active||Pe.active||!i.notes.idle)&&d(),c||(h=0)},T=j=>{const B=p.hover?.kind==="key"?null:p.hover,se=p.active?.target??B??v;if(!se)return _.setTooltip(null,null,j,!1);_.setTooltip(se,p.active?.touch?null:w(se),j,!!p.active)},w=j=>{const B=u.toScreen(o.anchorOf(j,b));if(!B)return null;const se=j.kind==="knob"?Nd[j.id]:void 0,Me=se?.kind==="knob"?$t.knob[se.size].r:j.kind==="button"&&j.id===nt.id?nt.ringR:.4;return{x:B.x,y:B.y-Me*u.pixelsPerUnit}};let x=0,y=0,P=0,R=0;const N=()=>Math.min(devicePixelRatio,su[x]),L=(j,B)=>{if(B<y||j>250||(R+=j,++P<JM))return;const se=R/P;if(R=P=0,se<=KM)return;const Me=N();for(;x<su.length-1&&N()===Me;)x++;N()===Me&&a.setShadowSize(1024),y=B+500,C()},C=()=>{if(!l)return;const j=innerWidth,B=innerHeight;s.setPixelRatio(N()),s.setSize(j,B,!1),u.resize({width:j,height:B,bottom:_.inset}),g.resize(),f=!0,d()},D=new AbortController,{signal:k}=D,W=[_.onResize(C),i.display.subscribe(d),i.seqView.subscribe(d),i.notes.subscribe(d),...[...i.controls.values()].map(j=>j.subscribe(d))];i.scale.onChange(d),window.addEventListener("resize",C,{signal:k}),document.fonts.addEventListener("loadingdone",()=>setTimeout(d,50),{signal:k});const z=matchMedia("(prefers-reduced-motion: reduce)"),Z=()=>{u.reducedMotion=z.matches,o.setReducedMotion(z.matches),d()};z.addEventListener("change",Z,{signal:k}),Z(),window.addEventListener("keydown",j=>{if(!l||!g.powered||j.repeat||j.metaKey||j.ctrlKey||j.altKey||j.target instanceof Element&&j.target.matches("input, select, textarea"))return;const B=/^[1-9]$/.test(j.key)?Number(j.key)-1:-1;B in Vs&&u.goTo(B)},{signal:k});const X=j=>{for(const B of i.controls.values())if(B.el.contains(j))return B.kind!=="select"?{kind:B.kind,id:B.id}:{kind:"option",id:B.id,index:Math.max(0,[...B.el.querySelectorAll("[role=radio]")].indexOf(j))};return null},$=j=>{xs(j,v)||(v=j,o.setFocus(j),j&&ae(j),d())},ae=j=>{if(j.kind==="key")return;const B=u.toScreen(o.anchorOf(j,b),!0),{width:se,height:Me,bottom:De}=u.viewport,le=24,Pe=B&&B.x>le&&B.x<se-le&&B.y>le&&B.y<Me-De-le,dt=Math.cos(u.destination.az*Math.PI/180)>0||u.destination.el>45;if(Pe&&dt)return;const{preset:Ue,step:Xe}=PM(j.id,u.viewport);Ue===u.currentPreset&&Xe===u.presetStep?u.goTo(Os("overview")):u.goTo(Ue,{step:Xe})};document.addEventListener("focusin",j=>{const B=j.target;$(l&&B.matches(":focus-visible")?X(B):null)},{signal:k}),document.addEventListener("focusout",j=>{j.relatedTarget||$(null)},{signal:k}),n.addEventListener("webglcontextlost",()=>e.onLost(),{signal:k}),await s.compileAsync(r,u.camera);const _e={el:t,standby:g,show(j){l=!0,_.adopt(j),C(),y=performance.now()+1500,d()},setPowered(j,B){p.cancelAll(),$(null),y=performance.now()+2e3,g.setPowered(j,B)},hide(){p.cancelAll(),i.keyboard.releaseAll(),$(null),l=!1,cancelAnimationFrame(c),c=h=0},dispose(){_e.hide(),D.abort();for(const j of W)j();p.dispose(),o.dispose(),a.dispose(),s.dispose(),t.remove()}};return _e}export{eS as createStage};
