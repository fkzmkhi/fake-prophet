import{s as Yd,d as qd,w as hc,a as Zd,B as Pa,D as Kd,i as Jd,n as $d}from"./index-YwsLJ-dB.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wl="188",Qd=0,uc=1,jd=2,ar=1,ef=2,er=3,Wi=0,Qt=1,Fn=2,Ss=0,or=1,_a=2,dc=3,fc=4,tf=5,gs=100,nf=101,sf=102,rf=103,af=104,of=200,lf=201,cf=202,hf=203,ru=204,au=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,xf=212,_f=213,vf=214,Ro=0,Co=1,Po=2,fr=3,Lo=4,Do=5,Io=6,No=7,ou=0,Mf=1,Sf=2,ai=0,lu=1,cu=2,hu=3,uu=4,du=5,fu=6,Tl=7,pu=300,Ai=301,Xi=302,ca=303,ha=304,Ts=1e3,ii=1001,Uo=1002,yt=1003,za=1004,pc=1005,tn=1006,yf=1007,As=1008,un=1009,mu=1010,gu=1011,pr=1012,Al=1013,Gn=1014,dn=1015,Vn=1016,Rl=1017,Cl=1018,Rs=1020,xu=35902,_u=35899,vu=1021,Mu=1022,zn=1023,ci=1026,ni=1027,Pl=1028,Ll=1029,Yi=1030,Dl=1031,Il=1033,ua=33776,da=33777,fa=33778,pa=33779,Oo=35840,Fo=35841,ko=35842,zo=35843,Bo=36196,Ho=37492,Go=37496,Vo=37488,Wo=37489,va=37490,Xo=37491,Yo=37808,qo=37809,Zo=37810,Ko=37811,Jo=37812,$o=37813,Qo=37814,jo=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,cl=36283,hl=36284,Ma=36285,ul=36286,Ef=3200,dl=0,bf=1,kn="",en="srgb",Sa="srgb-linear",ya="linear",ut="srgb",Ba=7680,wf=519,Tf=512,Af=513,Rf=514,Su=515,Cf=516,Pf=517,yu=518,Eu=519,Lf=35044,bu=35048,mc="300 es",Cn=2e3,mr=2001;function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){const i=Ea("canvas");return i.style.display="block",i}const gc={};function xc(...i){const e="THREE."+i.shift();console.log(e,...i)}function wu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=wu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=wu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pn(...i){const e=i.join(" ");e in gc||(gc[e]=!0,Xe(...i))}function Nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Uf={[Ro]:Ro,[Po]:Io,[Lo]:Lo,[fr]:Do,[Co]:Co,[Io]:Po,[No]:No,[Do]:fr};class $i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _c=1234567;const lr=Math.PI/180,Cs=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Nl(i,e){return(i%e+e)%e}function Of(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ff(i,e,t){return i!==e?(t-i)/(e-i):0}function cr(i,e,t){return(1-t)*i+t*e}function kf(i,e,t,n){return cr(i,e,1-Math.exp(-t*n))}function zf(i,e=1){return e-Math.abs(Nl(i,e*2)-e)}function Bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vf(i,e){return i+Math.random()*(e-i)}function Wf(i){return i*(.5-Math.random())}function Xf(i){i!==void 0&&(_c=i);let e=_c+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yf(i){return i*lr}function qf(i){return i*Cs}function Zf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ba(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jf(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*h,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ul(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Au(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const kt={DEG2RAD:lr,RAD2DEG:Cs,generateUUID:Qi,clamp:Ke,euclideanModulo:Nl,mapLinear:Of,inverseLerp:Ff,lerp:cr,damp:kf,pingpong:zf,smoothstep:Bf,smootherstep:Hf,randInt:Gf,randFloat:Vf,randFloatSpread:Wf,seededRandom:Xf,degToRad:Yf,radToDeg:qf,isPowerOfTwo:Zf,ceilPowerOfTwo:Kf,floorPowerOfTwo:ba,setQuaternionFromProperEuler:Jf,normalize:Au,denormalize:Tu};class ae{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ji{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*_;m<0&&(f=-f,u=-u,p=-p,_=-_,m=-m);let x=1-o;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);x=Math.sin(x*v)/M,o=Math.sin(o*v)/M,l=l*x+f*o,c=c*x+u*o,h=h*x+p*o,d=d*x+_*o}else{l=l*x+f*o,c=c*x+u*o,h=h*x+p*o,d=d*x+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*u-c*f,e[t+1]=l*p+h*f+c*d-o*u,e[t+2]=c*p+h*u+o*f-l*d,e[t+3]=h*p-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ha.copy(this).projectOnVector(e),this.sub(Ha)}reflect(e){return this.sub(Ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new U,vc=new ji;class Ye{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],_=s[0],m=s[3],x=s[6],v=s[1],M=s[4],S=s[7],T=s[2],w=s[5],g=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*m+o*M+l*w,r[6]=a*x+o*S+l*g,r[1]=c*_+h*v+d*T,r[4]=c*m+h*M+d*w,r[7]=c*x+h*S+d*g,r[2]=f*_+u*v+p*T,r[5]=f*m+u*M+p*w,r[8]=f*x+u*S+p*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=t*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new Ye,Mc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){const i={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sa]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const st=$f();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class Qf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=Ea("canvas")),es.width=e.width,es.height=e.height;const s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jf=0;class Ol{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let ep=0;const Wa=new U;class Bt extends $i{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=ii,s=ii,r=tn,a=As,o=zn,l=un,c=Bt.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Qi(),this.name="",this.source=new Ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=pu;Bt.DEFAULT_ANISOTROPY=1;class xt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ke(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(u+1)/2,T=(x+1)/2,w=(h+f)/4,g=(d+_)/4,E=(p+m)/4;return M>S&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=g/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tp extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ol(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends tp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ru extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class np extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class qe{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,f,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,u,p,_,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,u,p,_,m){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,u=a*d,p=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,u=l*d,p=c*h,_=c*d;t[0]=f+_*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-p,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,u=l*d,p=c*h,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,u=a*d,p=o*h,_=o*d;t[0]=l*h,t[4]=p*c-u,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-f*d,t[8]=p*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+p,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=a*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=o*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,n){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),di.crossVectors(n,an),di.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),di.crossVectors(n,an)),di.normalize(),Pr.crossVectors(an,di),s[0]=di.x,s[4]=Pr.x,s[8]=an.x,s[1]=di.y,s[5]=Pr.y,s[9]=an.y,s[2]=di.z,s[6]=Pr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],_=n[6],m=n[10],x=n[14],v=n[3],M=n[7],S=n[11],T=n[15],w=s[0],g=s[4],E=s[8],P=s[12],R=s[1],N=s[5],L=s[9],C=s[13],D=s[2],k=s[6],V=s[10],z=s[14],Z=s[3],W=s[7],j=s[11],re=s[15];return r[0]=a*w+o*R+l*D+c*Z,r[4]=a*g+o*N+l*k+c*W,r[8]=a*E+o*L+l*V+c*j,r[12]=a*P+o*C+l*z+c*re,r[1]=h*w+d*R+f*D+u*Z,r[5]=h*g+d*N+f*k+u*W,r[9]=h*E+d*L+f*V+u*j,r[13]=h*P+d*C+f*z+u*re,r[2]=p*w+_*R+m*D+x*Z,r[6]=p*g+_*N+m*k+x*W,r[10]=p*E+_*L+m*V+x*j,r[14]=p*P+_*C+m*z+x*re,r[3]=v*w+M*R+S*D+T*Z,r[7]=v*g+M*N+S*k+T*W,r[11]=v*E+M*L+S*V+T*j,r[15]=v*P+M*C+S*z+T*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],p=e[3],_=e[7],m=e[11],x=e[15],v=l*u-c*f,M=o*u-c*d,S=o*f-l*d,T=a*u-c*h,w=a*f-l*h,g=a*d-o*h;return t*(_*v-m*M+x*S)-n*(p*v-m*T+x*w)+s*(p*M-_*T+x*g)-r*(p*S-_*w+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],p=e[12],_=e[13],m=e[14],x=e[15],v=t*o-n*a,M=t*l-s*a,S=t*c-r*a,T=n*l-s*o,w=n*c-r*o,g=s*c-r*l,E=h*_-d*p,P=h*m-f*p,R=h*x-u*p,N=d*m-f*_,L=d*x-u*_,C=f*x-u*m,D=v*C-M*L+S*N+T*R-w*P+g*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/D;return e[0]=(o*C-l*L+c*N)*k,e[1]=(s*L-n*C-r*N)*k,e[2]=(_*g-m*w+x*T)*k,e[3]=(f*w-d*g-u*T)*k,e[4]=(l*R-a*C-c*P)*k,e[5]=(t*C-s*R+r*P)*k,e[6]=(m*S-p*g-x*M)*k,e[7]=(h*g-f*S+u*M)*k,e[8]=(a*L-o*R+c*E)*k,e[9]=(n*R-t*L-r*E)*k,e[10]=(p*w-_*S+x*v)*k,e[11]=(d*S-h*w-u*v)*k,e[12]=(o*P-a*N-l*E)*k,e[13]=(t*N-n*P+s*E)*k,e[14]=(_*M-p*T-m*v)*k,e[15]=(h*T-d*M+f*v)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,_=a*h,m=a*d,x=o*d,v=l*c,M=l*h,S=l*d,T=n.x,w=n.y,g=n.z;return s[0]=(1-(_+x))*T,s[1]=(u+S)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(u-S)*w,s[5]=(1-(f+x))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+M)*g,s[9]=(m-v)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ts.set(s[0],s[1],s[2]).length();const o=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yn.copy(this);const c=1/a,h=1/o,d=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Cn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===mr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Cn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===mr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ts=new U,yn=new qe,ip=new U(0,0,0),sp=new U(1,1,1),di=new U,Pr=new U,an=new U,yc=new qe,Ec=new ji;class Ri{constructor(e=0,t=0,n=0,s=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Fl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rp=0;const bc=new U,ns=new ji,qn=new qe,Lr=new U,Xs=new U,ap=new U,op=new ji,wc=new U(1,0,0),Tc=new U(0,1,0),Ac=new U(0,0,1),Rc={type:"added"},lp={type:"removed"},is={type:"childadded",child:null},Xa={type:"childremoved",child:null};let Ya=!0,qa=!0;class sn extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new U,t=new Ri,n=new ji,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ye}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Ya,this.matrixWorldAutoUpdate=qa,this.matrixWorldNeedsUpdate=!1,this.layers=new Fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(wc,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wc,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Xs,Lr,this.up):qn.lookAt(Lr,Xs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(qn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),is.child=e,this.dispatchEvent(is),is.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ya}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ya=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa=e}}sn.DEFAULT_UP=new U(0,1,0);class vt extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cp={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Di={h:0,s:0,l:0};function Ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Nl(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ka(a,r,e+1/3),this.g=Ka(a,r,e),this.b=Ka(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return st.workingToColorSpace(Xt.copy(this),e),Math.round(Ke(Xt.r*255,0,255))*65536+Math.round(Ke(Xt.g*255,0,255))*256+Math.round(Ke(Xt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Xt.copy(this),t);const n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=en){st.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,n=Xt.g,s=Xt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Di),En.s===0&&(En.h=Di.h),Di.s===0&&(Di.h=En.h);const n=cr(En.h,Di.h,t),s=cr(En.s,Di.s,t),r=cr(En.l,Di.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new Oe;Oe.NAMES=Cu;class kl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new kl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Pu extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bn=new U,Zn=new U,Ja=new U,Kn=new U,ss=new U,rs=new U,Cc=new U,$a=new U,Qa=new U,ja=new U,eo=new xt,to=new xt,no=new xt;class bi{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Zn.subVectors(n,t),Ja.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(Zn),l=bn.dot(Ja),c=Zn.dot(Zn),h=Zn.dot(Ja),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,n),no.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(eo,r.x),a.addScaledVector(to,r.y),a.addScaledVector(no,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Zn.subVectors(e,t),bn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ss.subVectors(s,n),rs.subVectors(r,n),$a.subVectors(e,n);const l=ss.dot($a),c=rs.dot($a);if(l<=0&&c<=0)return t.copy(n);Qa.subVectors(e,s);const h=ss.dot(Qa),d=rs.dot(Qa);if(h>=0&&d<=h)return t.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ss,a);ja.subVectors(e,r);const u=ss.dot(ja),p=rs.dot(ja);if(p>=0&&u<=p)return t.copy(r);const _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rs,o);const m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Cc.subVectors(r,s),o=(d-h)/(d-h+(u-p)),t.copy(s).addScaledVector(Cc,o);const x=1/(m+_+f);return a=_*x,o=f*x,t.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class hi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ys),Ir.subVectors(this.max,Ys),as.subVectors(e.a,Ys),os.subVectors(e.b,Ys),ls.subVectors(e.c,Ys),!io(hp,as,os,ls,Ir)))return!1;fi.subVectors(os,as),pi.subVectors(ls,os),Ii.subVectors(as,ls);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ii.z,Ii.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ii.z,0,-Ii.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ii.y,Ii.x,0];return io(t,as,os,ls,Ir)?(Nr.crossVectors(fi,pi),t=[Nr.x,Nr.y,Nr.z],io(t,as,os,ls,Ir)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Jn=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,Dr=new hi,as=new U,os=new U,ls=new U,fi=new U,pi=new U,Ii=new U,Ys=new U,Ir=new U,Nr=new U,Ni=new U,hp=[1,0,0,0,1,0,0,0,1];function io(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Tt=new U,Ur=new ae;let up=0;class Yt extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?Ul(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Au(e,this.array)}}class Lu extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Du extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const dp=new hi,qs=new U,so=new U;class br{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);const t=qs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(so)),this.expandByPoint(qs.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fp=0;const gn=new qe,ro=new sn,cs=new U,on=new hi,Zs=new hi,In=new U,Or=new U,Fr=new U;class Ft extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?Du:Lu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,on.min),Fr.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Or),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Or.addVectors(on.min,Zs.min),Fr.addVectors(on.max,Zs.max),on.expandByPoint(Or),on.expandByPoint(Fr)):(on.expandByPoint(Zs.min),on.expandByPoint(Zs.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)In.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(e,c),In.add(cs)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;const h=new U,d=new U,f=new U,u=new ae,p=new ae,_=new ae,m=new U,x=new U;function v(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),d.sub(h),f.sub(h),p.sub(u),_.sub(u);const L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(L),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(L),o[P].add(m),o[R].add(m),o[N].add(m),l[P].add(x),l[R].add(x),l[N].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,R=M.length;P<R;++P){const N=M[P],L=N.start,C=N.count;for(let D=L,k=Math.min(e.count,L+C);D<k;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new U,T=new U,w=new U,g=new U;function E(P){w.fromBufferAttribute(s,P),g.copy(w);const R=o[P];S.copy(R),S.sub(w.multiplyScalar(w.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),T.crossVectors(g,R);const L=T.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,L)}for(let P=0,R=n.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){const p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let x=0;x<h;x++)f[p++]=c[u++]}return new Yt(f,h,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ao=new U,pp=new U,mp=new Ye;class yi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ao.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ao),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mp.getNormalMatrix(e),s=this.coplanarPoint(ao).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gp=0;class wr extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=or,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const $n=new U,oo=new U,kr=new U,zr=new U;class gr{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oo.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(oo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(kr),o=zr.dot(this.direction),l=-zr.dot(kr),c=zr.lengthSq(),h=Math.abs(1-a*a);let d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){const _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oo).addScaledVector(kr,f),u}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,u=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,x=n.x-a.x,v=n.y-a.y,M=n.z-a.z,S=Math.abs(l),T=Math.abs(c),w=Math.abs(h);let g,E,P,R,N,L,C,D,k,V,z,Z;if(S>=T&&S>=w?(P=l,L=d,k=p,Z=x,l>=0?(g=c,E=h,R=f,N=u,C=_,D=m,V=v,z=M):(g=h,E=c,R=u,N=f,C=m,D=_,V=M,z=v)):T>=w?(P=c,L=f,k=_,Z=v,c>=0?(g=h,E=l,R=u,N=d,C=m,D=p,V=M,z=x):(g=l,E=h,R=d,N=u,C=p,D=m,V=x,z=M)):(P=h,L=u,k=m,Z=M,h>=0?(g=l,E=c,R=d,N=f,C=p,D=_,V=x,z=v):(g=c,E=l,R=f,N=d,C=_,D=p,V=v,z=x)),P===0)return null;const W=g/P,j=E/P,re=1/P,_e=R-W*L,Ie=N-j*L,Y=C-W*k,ce=D-j*k,Te=V-W*Z,Ne=z-j*Z,pe=Te*ce-Ne*Y,Ue=_e*Ne-Ie*Te,dt=Y*Ie-ce*_e;if(s){if(pe<0||Ue<0||dt<0)return null}else if((pe<0||Ue<0||dt<0)&&(pe>0||Ue>0||dt>0))return null;const Q=pe+Ue+dt;if(Q===0)return null;const Me=re*(pe*L+Ue*k+dt*Z);return(Q>0?Me<0:Me>0)?null:this.at(Me/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pn extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pc=new qe,Ui=new gr,Br=new br,Lc=new U,Hr=new U,Gr=new U,Vr=new U,Dc=new U,Ic=new U,Nc=new U,Wr=new ae,Xr=new ae,Yr=new ae,lo=new xt,qr=new xt,Uc=new U,Zr=new U;class rt extends sn{constructor(e=new Ft,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){qr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=l[c];d!==0&&(lo.fromBufferAttribute(a[c],t),o?qr.addScaledVector(lo,d):qr.addScaledVector(lo.sub(n),d))}n.add(qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(Br.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Br,Lc)===null||Ui.origin.distanceToSquared(Lc)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const m=f[p],x=a[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=v,T=M;S<T;S+=3){const w=o.getX(S),g=o.getX(S+1),E=o.getX(S+2);s=Kr(this,x,e,n,c,h,d,w,g,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=p,x=_;m<x;m+=3){const v=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);s=Kr(this,a,e,n,c,h,d,v,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const m=f[p],x=a[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=v,T=M;S<T;S+=3){const w=S,g=S+1,E=S+2;s=Kr(this,x,e,n,c,h,d,w,g,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=p,x=_;m<x;m+=3){const v=m,M=m+1,S=m+2;s=Kr(this,a,e,n,c,h,d,v,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function xp(i,e,t,n,s,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Wi,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:i}}function Kr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Hr),i.getVertexAttribute("position",l,Gr),i.getVertexAttribute("position",c,Vr);const h=xp(i,e,t,n,Hr,Gr,Vr,Uc);if(h){const d=new U;bi.getBarycoord(Uc,Hr,Gr,Vr,d),s&&(i.getVertexAttribute("uv",o,Wr),i.getVertexAttribute("uv",l,Xr),i.getVertexAttribute("uv",c,Yr),h.uv=new ae().addScaledVector(Wr,d.x).addScaledVector(Xr,d.y).addScaledVector(Yr,d.z)),r&&(i.getVertexAttribute("uv1",o,Wr),i.getVertexAttribute("uv1",l,Xr),i.getVertexAttribute("uv1",c,Yr),h.uv1=new ae().addScaledVector(Wr,d.x).addScaledVector(Xr,d.y).addScaledVector(Yr,d.z)),a&&(i.getVertexAttribute("normal",o,Dc),i.getVertexAttribute("normal",l,Ic),i.getVertexAttribute("normal",c,Nc),h.normal=new U().addScaledVector(Dc,d.x).addScaledVector(Ic,d.y).addScaledVector(Nc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};bi.getNormal(Hr,Gr,Vr,f.normal),h.face=f,h.barycoord=d}return h}class Iu extends Bt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,h=yt,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oc extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const hs=new qe,Fc=new qe,Jr=[],kc=new hi,_p=new qe,Ks=new rt,Js=new br;class Nu extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_p)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),kc.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(kc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Js.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Fc.multiplyMatrices(n,hs),Ks.matrixWorld=Fc,Ks.raycast(e,Jr);for(let a=0,o=Jr.length;a<o;a++){const l=Jr[a];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Iu(new Float32Array(s*this.count),s,this.count,Pl,dn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Oi=new br,vp=new ae(.5,.5),$r=new U;class xr{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],_=r[9],m=r[10],x=r[11],v=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,x-p,T-v).normalize(),s[1].setComponents(c+a,u+h,x+p,T+v).normalize(),s[2].setComponents(c+o,u+d,x+_,T+M).normalize(),s[3].setComponents(c-o,u-d,x-_,T-M).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,u-f,x-m,T-S).normalize();else if(s[4].setComponents(c-l,u-f,x-m,T-S).normalize(),t===Cn)s[5].setComponents(c+l,u+f,x+m,T+S).normalize();else if(t===mr)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);const t=vp.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if($r.x=s.normal.x>0?e.max.x:e.min.x,$r.y=s.normal.y>0?e.max.y:e.min.y,$r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const zc=new qe;class zl{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xr),n[s].setFromProjectionMatrix(zc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new zl().copy(this)}}class Uu extends Bt{constructor(e=[],t=Ai,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mp extends Bt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ps extends Bt{constructor(e,t,n=Gn,s,r,a,o=yt,l=yt,c,h=ci,d=1){if(h!==ci&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ou extends Ps{constructor(e,t=Gn,n=Ai,s,r,a=yt,o=yt,l,c=ci){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Fu extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Lt extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function p(_,m,x,v,M,S,T,w,g,E,P){const R=S/g,N=T/E,L=S/2,C=T/2,D=w/2,k=g+1,V=E+1;let z=0,Z=0;const W=new U;for(let j=0;j<V;j++){const re=j*N-C;for(let _e=0;_e<k;_e++){const Ie=_e*R-L;W[_]=Ie*v,W[m]=re*M,W[x]=D,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[x]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(_e/g),d.push(1-j/E),z+=1}}for(let j=0;j<E;j++)for(let re=0;re<g;re++){const _e=f+re+k*j,Ie=f+re+k*(j+1),Y=f+(re+1)+k*(j+1),ce=f+(re+1)+k*j;l.push(_e,Ie,ce),l.push(Ie,Y,ce),Z+=6}o.addGroup(u,Z,P),u+=Z,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fs extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new U,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const u=n+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wn extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let p=0;const _=[],m=n/2;let x=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(u,2));function v(){const S=new U,T=new U;let w=0;const g=(t-e)/n;for(let E=0;E<=r;E++){const P=[],R=E/r,N=R*(t-e)+e;for(let L=0;L<=s;L++){const C=L/s,D=C*l+o,k=Math.sin(D),V=Math.cos(D);T.x=N*k,T.y=-R*n+m,T.z=N*V,d.push(T.x,T.y,T.z),S.set(k,g,V).normalize(),f.push(S.x,S.y,S.z),u.push(C,1-R),P.push(p++)}_.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){const R=_[P][E],N=_[P+1][E],L=_[P+1][E+1],C=_[P][E+1];(e>0||P!==0)&&(h.push(R,N,C),w+=3),(t>0||P!==r-1)&&(h.push(N,L,C),w+=3)}c.addGroup(x,w,0),x+=w}function M(S){const T=p,w=new ae,g=new U;let E=0;const P=S===!0?e:t,R=S===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*R,0),f.push(0,R,0),u.push(.5,.5),p++;const N=p;for(let L=0;L<=s;L++){const D=L/s*l+o,k=Math.cos(D),V=Math.sin(D);g.x=P*V,g.y=m*R,g.z=P*k,d.push(g.x,g.y,g.z),f.push(0,R,0),w.x=k*.5+.5,w.y=V*.5*R+.5,u.push(w.x,w.y),p++}for(let L=0;L<s;L++){const C=T+L,D=N+L;S===!0?h.push(D,D+1,C):h.push(D+1,D,C),E+=3}c.addGroup(x,E,S===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],a=[],o=new U,l=new qe;for(let u=0;u<=e;u++){const p=u/e;s[u]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Ke(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Ke(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Bl extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sp extends Bl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Hl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Bc=new U,Hc=new U,co=new Hl,ho=new Hl,uo=new Hl;class ku extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Hc.subVectors(s[0],s[1]).add(s[0]),c=Hc);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),co.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,_,m),ho.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,_,m),uo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(co.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ho.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),uo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(co.calc(l),ho.calc(l),uo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function yp(i,e){const t=1-i;return t*t*e}function Ep(i,e){return 2*(1-i)*i*e}function bp(i,e){return i*i*e}function hr(i,e,t,n){return yp(i,e)+Ep(i,t)+bp(i,n)}function wp(i,e){const t=1-i;return t*t*t*e}function Tp(i,e){const t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Rp(i,e){return i*i*i*e}function ur(i,e,t,n,s){return wp(i,e)+Tp(i,t)+Ap(i,n)+Rp(i,s)}class zu extends Xn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cp extends Xn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y),ur(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bu extends Xn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pp extends Xn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hu extends Xn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gu extends Xn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,s.x,r.x,a.x),hr(e,s.y,r.y,a.y),hr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vu extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Gc(o,l.x,c.x,h.x,d.x),Gc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ae().fromArray(s))}return this}}var wa=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:ku,CubicBezierCurve:zu,CubicBezierCurve3:Cp,EllipseCurve:Bl,LineCurve:Bu,LineCurve3:Pp,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:Gu,SplineCurve:Vu});class Lp extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new wa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Vc extends Lp{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Bu(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Hu(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new zu(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Vu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Bl(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ks extends Vc{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Vc().fromJSON(s))}return this}}function Dp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Wu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Fp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let f=t;f<s;f+=t){const u=i[f],p=i[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return _r(r,a,t,o,l,c,0),a}function Wu(i,e,t,n,s){let r;if(s===Zp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Wc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Wc(a/n|0,i[a],i[a+1],r);return r&&Ls(r,r.next)&&(Mr(r),r=r.next),r}function qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||_t(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _r(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Gp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Np(i,n,s,r):Ip(i)){e.push(l.i,i.i,c.i),Mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Up(qi(i),e),_r(i,e,t,n,s,r,2)):a===2&&Op(i,e,t,n,s,r):_r(qi(i),e,t,n,s,r,1);break}}}function Ip(i){const e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&tr(s,o,r,l,a,c,p.x,p.y)&&_t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Np(i,e,t,n){const s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),_=Math.max(o,l,c),m=Math.max(h,d,f),x=fl(u,p,e,t,n),v=fl(_,m,e,t,n);let M=i.prevZ,S=i.nextZ;for(;M&&M.z>=x&&S&&S.z<=v;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&tr(o,h,l,d,c,f,M.x,M.y)&&_t(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=u&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&tr(o,h,l,d,c,f,S.x,S.y)&&_t(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=x;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&tr(o,h,l,d,c,f,M.x,M.y)&&_t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&tr(o,h,l,d,c,f,S.x,S.y)&&_t(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Up(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ls(n,s)&&Yu(n,t,t.next,s)&&vr(n,s)&&vr(s,n)&&(e.push(n.i,t.i,s.i),Mr(t),Mr(t.next),t=i=s),t=t.next}while(t!==i);return qi(t)}function Op(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xp(a,o)){let l=qu(a,o);a=qi(a,a.next),l=qi(l,l.next),_r(a,e,t,n,s,r,0),_r(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fp(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Wu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wp(c))}s.sort(kp);for(let r=0;r<s.length;r++)t=zp(s[r],t);return t}function kp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function zp(i,e){const t=Bp(i,e);if(!t)return e;const n=qu(t,i);return qi(n,n.next),qi(t,t.next)}function Bp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ls(i,t))return t;do{if(Ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Xu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);vr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Hp(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Hp(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function Gp(i,e,t,n){let s=i;do s.z===0&&(s.z=fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function tr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Xu(i,e,t,n,s,r,a,o)}function Xp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yp(i,e)&&(vr(i,e)&&vr(e,i)&&qp(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||Ls(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ls(i,e){return i.x===e.x&&i.y===e.y}function Yu(i,e,t,n){const s=jr(_t(i,e,t)),r=jr(_t(i,e,n)),a=jr(_t(t,n,i)),o=jr(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&Qr(i,t,e)||r===0&&Qr(i,n,e)||a===0&&Qr(t,i,n)||o===0&&Qr(t,e,n))}function Qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jr(i){return i>0?1:i<0?-1:0}function Yp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vr(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function qp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qu(i,e){const t=pl(i.i,i.x,i.y),n=pl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wc(i,e,t,n){const s=pl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Kp{static triangulate(e,t,n=2){return Dp(e,t,n)}}class si{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return si.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Xc(e),Yc(n,e);let a=e.length;t.forEach(Xc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Yc(n,t[l]);const o=Kp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Xc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Tr extends Ft{constructor(e=new ks([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Jp;let M,S=!1,T,w,g,E;if(x){M=x.getSpacedPoints(h),S=!0,f=!1;const $=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,$),w=new U,g=new U,E=new U}f||(m=0,u=0,p=0,_=0);const P=o.extractPoints(c);let R=P.shape;const N=P.holes;!si.isClockWise(R)&&(R=R.reverse());for(let $=0,le=N.length;$<le;$++){const se=N[$];si.isClockWise(se)&&(N[$]=se.reverse())}function C($){const se=10000000000000001e-36;let we=$[0];for(let de=1;de<=$.length;de++){const Ve=de%$.length,Pe=$[Ve],Qe=Pe.x-we.x,tt=Pe.y-we.y,lt=Qe*Qe+tt*tt,F=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(we.x),Math.abs(we.y)),bt=se*F*F;if(lt<=bt){$.splice(Ve,1),de--;continue}we=Pe}}C(R),N.forEach(C);const D=N.length,k=R;for(let $=0;$<D;$++){const le=N[$];R=R.concat(le)}function V($,le,se){return le||ot("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(le,se)}const z=R.length;function Z($,le,se){let we,de,Ve;const Pe=$.x-le.x,Qe=$.y-le.y,tt=se.x-$.x,lt=se.y-$.y,F=Pe*Pe+Qe*Qe,bt=Pe*lt-Qe*tt;if(Math.abs(bt)>Number.EPSILON){const je=Math.sqrt(F),ft=Math.sqrt(tt*tt+lt*lt),he=le.x-Qe/je,Mt=le.y+Pe/je,Be=se.x-lt/ft,We=se.y+tt/ft,A=((Be-he)*lt-(We-Mt)*tt)/(Pe*lt-Qe*tt);we=he+Pe*A-$.x,de=Mt+Qe*A-$.y;const y=we*we+de*de;if(y<=2)return new ae(we,de);Ve=Math.sqrt(y/2)}else{let je=!1;Pe>Number.EPSILON?tt>Number.EPSILON&&(je=!0):Pe<-Number.EPSILON?tt<-Number.EPSILON&&(je=!0):Math.sign(Qe)===Math.sign(lt)&&(je=!0),je?(we=-Qe,de=Pe,Ve=Math.sqrt(F)):(we=Pe,de=Qe,Ve=Math.sqrt(F/2))}return new ae(we/Ve,de/Ve)}const W=[];for(let $=0,le=k.length,se=le-1,we=$+1;$<le;$++,se++,we++)se===le&&(se=0),we===le&&(we=0),W[$]=Z(k[$],k[se],k[we]);const j=[];let re,_e=W.concat();for(let $=0,le=D;$<le;$++){const se=N[$];re=[];for(let we=0,de=se.length,Ve=de-1,Pe=we+1;we<de;we++,Ve++,Pe++)Ve===de&&(Ve=0),Pe===de&&(Pe=0),re[we]=Z(se[we],se[Ve],se[Pe]);j.push(re),_e=_e.concat(re)}let Ie;if(m===0)Ie=si.triangulateShape(k,N);else{const $=[],le=[];for(let se=0;se<m;se++){const we=se/m,de=u*Math.cos(we*Math.PI/2),Ve=p*Math.sin(we*Math.PI/2)+_;for(let Pe=0,Qe=k.length;Pe<Qe;Pe++){const tt=V(k[Pe],W[Pe],Ve);Ue(tt.x,tt.y,-de),we===0&&$.push(tt)}for(let Pe=0,Qe=D;Pe<Qe;Pe++){const tt=N[Pe];re=j[Pe];const lt=[];for(let F=0,bt=tt.length;F<bt;F++){const je=V(tt[F],re[F],Ve);Ue(je.x,je.y,-de),we===0&&lt.push(je)}we===0&&le.push(lt)}}Ie=si.triangulateShape($,le)}const Y=Ie.length,ce=p+_;for(let $=0;$<z;$++){const le=f?V(R[$],_e[$],ce):R[$];S?(g.copy(T.normals[0]).multiplyScalar(le.x),w.copy(T.binormals[0]).multiplyScalar(le.y),E.copy(M[0]).add(g).add(w),Ue(E.x,E.y,E.z)):Ue(le.x,le.y,0)}for(let $=1;$<=h;$++)for(let le=0;le<z;le++){const se=f?V(R[le],_e[le],ce):R[le];S?(g.copy(T.normals[$]).multiplyScalar(se.x),w.copy(T.binormals[$]).multiplyScalar(se.y),E.copy(M[$]).add(g).add(w),Ue(E.x,E.y,E.z)):Ue(se.x,se.y,d/h*$)}for(let $=m-1;$>=0;$--){const le=$/m,se=u*Math.cos(le*Math.PI/2),we=p*Math.sin(le*Math.PI/2)+_;for(let de=0,Ve=k.length;de<Ve;de++){const Pe=V(k[de],W[de],we);Ue(Pe.x,Pe.y,d+se)}for(let de=0,Ve=N.length;de<Ve;de++){const Pe=N[de];re=j[de];for(let Qe=0,tt=Pe.length;Qe<tt;Qe++){const lt=V(Pe[Qe],re[Qe],we);S?Ue(lt.x,lt.y+M[h-1].y,M[h-1].x+se):Ue(lt.x,lt.y,d+se)}}}Te(),Ne();function Te(){const $=s.length/3;if(f){let le=0,se=z*le;for(let we=0;we<Y;we++){const de=Ie[we];dt(de[2]+se,de[1]+se,de[0]+se)}le=h+m*2,se=z*le;for(let we=0;we<Y;we++){const de=Ie[we];dt(de[0]+se,de[1]+se,de[2]+se)}}else{for(let le=0;le<Y;le++){const se=Ie[le];dt(se[2],se[1],se[0])}for(let le=0;le<Y;le++){const se=Ie[le];dt(se[0]+z*h,se[1]+z*h,se[2]+z*h)}}n.addGroup($,s.length/3-$,0)}function Ne(){const $=s.length/3;let le=0;pe(k,le),le+=k.length;for(let se=0,we=N.length;se<we;se++){const de=N[se];pe(de,le),le+=de.length}n.addGroup($,s.length/3-$,1)}function pe($,le){let se=$.length;for(;--se>=0;){const we=se;let de=se-1;de<0&&(de=$.length-1);for(let Ve=0,Pe=h+m*2;Ve<Pe;Ve++){const Qe=z*Ve,tt=z*(Ve+1),lt=le+we+Qe,F=le+de+Qe,bt=le+de+tt,je=le+we+tt;Q(lt,F,bt,je)}}}function Ue($,le,se){l.push($),l.push(le),l.push(se)}function dt($,le,se){Me($),Me(le),Me(se);const we=s.length/3,de=v.generateTopUV(n,s,we-3,we-2,we-1);ze(de[0]),ze(de[1]),ze(de[2])}function Q($,le,se,we){Me($),Me(le),Me(we),Me(le),Me(se),Me(we);const de=s.length/3,Ve=v.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);ze(Ve[0]),ze(Ve[1]),ze(Ve[3]),ze(Ve[1]),ze(Ve[2]),ze(Ve[3])}function Me($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function ze($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $p(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wa[s.type]().fromJSON(s)),new Tr(n,e.options)}}const Jp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],u=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-d),new ae(f,1-p),new ae(_,1-x)]:[new ae(o,1-l),new ae(h,1-d),new ae(u,1-p),new ae(m,1-x)]}};function $p(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gl extends Ft{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,d=new U,f=new ae,u=new U,p=new U,_=new U;let m=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,u.x=x*1,u.y=-m,u.z=x*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,u.x=x*1,u.y=-m,u.z=x*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(p)}for(let v=0;v<=t;v++){const M=n+v*h*s,S=Math.sin(M),T=Math.cos(M);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*S,d.y=e[w].y,d.z=e[w].x*T,a.push(d.x,d.y,d.z),f.x=v/t,f.y=w/(e.length-1),o.push(f.x,f.y);const g=l[3*w+0]*S,E=l[3*w+1],P=l[3*w+0]*T;c.push(g,E,P)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){const S=M+v*e.length,T=S,w=S+e.length,g=S+e.length+1,E=S+1;r.push(T,w,E),r.push(g,E,w)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.points,e.segments,e.phiStart,e.phiLength)}}class zt extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,u=[],p=[],_=[],m=[];for(let x=0;x<h;x++){const v=x*f-a;for(let M=0;M<c;M++){const S=M*d-r;p.push(S,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){const M=v+c*x,S=v+c*(x+1),T=v+1+c*(x+1),w=v+1+c*x;u.push(M,S,w),u.push(S,T,w)}this.setIndex(u),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Sr extends Ft{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const f=(t-e)/s,u=new U,p=new ae;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const x=r+m/n*a;u.x=d*Math.cos(x),u.y=d*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,h.push(p.x,p.y)}d+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let x=0;x<n;x++){const v=x+m,M=v,S=v+n+1,T=v+n+2,w=v+1;o.push(M,S,w),o.push(S,T,w)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Vl extends Ft{constructor(e=new ks([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(a,2));function c(h){const d=s.length/3,f=h.extractPoints(t);let u=f.shape;const p=f.holes;si.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,x=p.length;m<x;m++){const v=p[m];si.isClockWise(v)===!0&&(p[m]=v.reverse())}const _=si.triangulateShape(u,p);for(let m=0,x=p.length;m<x;m++){const v=p[m];u=u.concat(v)}for(let m=0,x=u.length;m<x;m++){const v=u[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,x=_.length;m<x;m++){const v=_[m],M=v[0]+d,S=v[1]+d,T=v[2]+d;n.push(M,S,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Qp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Vl(n,e.curveSegments)}}function Qp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Wl extends Ft{constructor(e=new Gu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new ae;let h=new U;const d=[],f=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(u,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),x()}function m(M){h=e.getPointAt(M/t,h);const S=a.normals[M],T=a.binormals[M];for(let w=0;w<=s;w++){const g=w/s*Math.PI*2,E=Math.sin(g),P=-Math.cos(g);l.x=P*S.x+E*T.x,l.y=P*S.y+E*T.y,l.z=P*S.z+E*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let M=1;M<=t;M++)for(let S=1;S<=s;S++){const T=(s+1)*(M-1)+(S-1),w=(s+1)*M+(S-1),g=(s+1)*M+S,E=(s+1)*(M-1)+S;p.push(T,w,E),p.push(w,g,E)}}function v(){for(let M=0;M<=t;M++)for(let S=0;S<=s;S++)c.x=M/t,c.y=S/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wl(new wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(qc(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=Ds(i[t]);for(const s in n)e[s]=n[s]}return e}function qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const em={clone:Ds,merge:Zt};var tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class im extends Zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vn extends wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ht extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sm extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rm extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ku extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const fo=new qe,Zc=new U,Kc=new U;class Ju{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zc),Kc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ea=new U,ta=new ji,Nn=new U;class $u extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ea,ta,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Nn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const mi=new U,Jc=new ae,$c=new ae;class hn extends $u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,$c),t.subVectors($c,Jc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class am extends Ju{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class om extends Ku{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new am}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Qu extends $u{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lm extends Ju{constructor(){super(new Qu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class po extends Ku{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new lm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const us=-90,ds=1;class Xl extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(us,ds,e,t);s.layers=this.layers,this.add(s);const r=new hn(us,ds,e,t);r.layers=this.layers,this.add(r);const a=new hn(us,ds,e,t);a.layers=this.layers,this.add(a);const o=new hn(us,ds,e,t);o.layers=this.layers,this.add(o);const l=new hn(us,ds,e,t);l.layers=this.layers,this.add(l);const c=new hn(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class cm extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Qc=new qe;class ju{constructor(e,t,n=0,s=1/0){this.ray=new gr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qc),this}intersectObject(e,t=!0,n=[]){return ml(e,this,n,t),n.sort(jc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ml(e[s],this,n,t);return n.sort(jc),n}}function jc(i,e){return i.distance-e.distance}function ml(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ml(r[a],e,t,!0)}}function eh(i,e,t,n){const s=hm(n);switch(t){case vu:return i*e;case Pl:return i*e/s.components*s.byteLength;case Ll:return i*e/s.components*s.byteLength;case Yi:return i*e*2/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case Mu:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Il:return i*e*4/s.components*s.byteLength;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:case zo:return Math.max(i,16)*Math.max(e,8)/4;case Oo:case ko:return Math.max(i,8)*Math.max(e,8)/2;case Bo:case Ho:case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case va:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(i){switch(i){case un:case mu:return{byteLength:1,components:1};case pr:case gu:case Vn:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case Gn:case Al:case dn:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ed(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function um(i){const e=new WeakMap;function t(l,c){const h=l.array,d=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let p=1;p<f.length;p++){const _=f[u],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++u,f[u]=m)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){const m=f[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dm=`#ifdef USE_ALPHAHASH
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
}`,$e={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:_m,aomap_pars_fragment:vm,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:ym,beginnormal_vertex:Em,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Im,color_vertex:Nm,common:Um,defaultnormal_vertex:Om,displacementmap_pars_vertex:Fm,displacementmap_vertex:km,emissivemap_fragment:zm,emissivemap_pars_fragment:Bm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Vm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:i0,envmap_vertex:qm,fog_vertex:Zm,fog_pars_vertex:Km,fog_fragment:Jm,fog_pars_fragment:$m,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:jm,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:a0,lights_phong_pars_fragment:o0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:d0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:_0,map_pars_fragment:v0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:E0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:I0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:B0,premultiplied_alpha_fragment:H0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Z0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:Q0,skinning_vertex:j0,skinnormal_vertex:eg,specularmap_fragment:tg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:dg,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:_g,distance_vert:vg,distance_frag:Mg,equirect_vert:Sg,equirect_frag:yg,linedashed_vert:Eg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Pg,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ig,meshphong_frag:Ng,meshphysical_vert:Ug,meshphysical_frag:Og,meshtoon_vert:Fg,meshtoon_frag:kg,points_vert:zg,points_frag:Bg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Vg,sprite_frag:Wg};class Yl extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Ss});r.uniforms.tEquirect.value=t;const a=new rt(s,r),o=t.minFilter;return t.minFilter===As&&(t.minFilter=tn),new Xl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class td{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xl(1,10,null),this._boxMesh=new rt(new Lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ai||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=th(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ta(i,e,t){return new Yl(i,{minFilter:As,generateMipmaps:e,type:Vn,colorSpace:Sa,depthBuffer:t})}function zs(i,e,t){return new Zi({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Qt,blending:Ss,depthTest:!1,depthWrite:!1})}function th(i){return zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nh(i){return zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Xg=256,ih=256,Yg=512;class qg{constructor(e){this._cubeMapGenerator=new td(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ba(6/r),16),Xg),o=Math.min(2*a,ih),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ta(a,!1,!1),n.texture.minFilter=tn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zg());const f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ai||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ba(s),ih),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ta(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Zg(){return zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ee={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},On={basic:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Zt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Zt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Zt([Ee.points,Ee.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Zt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Zt([Ee.common,Ee.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Zt([Ee.sprite,Ee.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Zt([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Zt([Ee.lights,Ee.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};On.physical={uniforms:Zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const na={r:0,b:0,g:0},Kg=new qe,nd=new Ye;nd.set(-1,0,0,0,1,0,0,0,1);function Jg(i,e,t,n,s,r){const a=new Oe(0);let o=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,p=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const g=w.mapping;(g===Ai||g===Xi||g===ca||g===ha)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=e.get(w)}return w}function m(T){const w=T.background;let g=u.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(T,g));const E=T.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==E){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new qg(i)),g.renderTarget=p.fromTexture(w,E,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function x(T){let w=!1;const g=_(T);g===null?M(a,o):g&&g.isColor&&(M(g,1),w=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){const g=_(w);g&&g.isCubeTexture?(c===void 0&&(c=new rt(new Lt(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:Ds(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nd),c.material.toneMapped=st.getTransfer(g.colorSpace)!==ut,(h!==g||d!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new rt(new zt(2,2),new Zi({name:"BackgroundMaterial",uniforms:Ds(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=st.getTransfer(g.colorSpace)!==ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,w){T.getRGB(na,Zu(i)),t.buffers.color.setClear(na.r,na.g,na.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:x,addToRenderList:v,dispose:S}}function $g(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(N,L,C,D,k){let V=!1;const z=d(N,D,C,L);r!==z&&(r=z,c(r.object)),V=u(N,D,C,k),V&&p(N,D,C,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(N,L,C,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,L,C,D){const k=D.wireframe===!0;let V=n[L.id];V===void 0&&(V={},n[L.id]=V);const z=N.isInstancedMesh===!0?N.id:0;let Z=V[z];Z===void 0&&(Z={},V[z]=Z);let W=Z[C.id];W===void 0&&(W={},Z[C.id]=W);let j=W[k];return j===void 0&&(j=f(l()),W[k]=j),j}function f(N){const L=[],C=[],D=[];for(let k=0;k<t;k++)L[k]=0,C[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:D,object:N,attributes:{},index:null}}function u(N,L,C,D){const k=r.attributes,V=L.attributes;let z=0;const Z=C.getAttributes();for(const W in Z)if(Z[W].location>=0){const re=k[W];let _e=V[W];if(_e===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),re===void 0||re.attribute!==_e||_e&&re.data!==_e.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(N,L,C,D){const k={},V=L.attributes;let z=0;const Z=C.getAttributes();for(const W in Z)if(Z[W].location>=0){let re=V[W];re===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(re=N.instanceColor));const _e={};_e.attribute=re,re&&re.data&&(_e.data=re.data),k[W]=_e,z++}r.attributes=k,r.attributesNum=z,r.index=D}function _(){const N=r.newAttributes;for(let L=0,C=N.length;L<C;L++)N[L]=0}function m(N){x(N,0)}function x(N,L){const C=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;C[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),k[N]!==L&&(i.vertexAttribDivisor(N,L),k[N]=L)}function v(){const N=r.newAttributes,L=r.enabledAttributes;for(let C=0,D=L.length;C<D;C++)L[C]!==N[C]&&(i.disableVertexAttribArray(C),L[C]=0)}function M(N,L,C,D,k,V,z){z===!0?i.vertexAttribIPointer(N,L,C,k,V):i.vertexAttribPointer(N,L,C,D,k,V)}function S(N,L,C,D){_();const k=D.attributes,V=C.getAttributes(),z=L.defaultAttributeValues;for(const Z in V){const W=V[Z];if(W.location>=0){let j=k[Z];if(j===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){const re=j.normalized,_e=j.itemSize,Ie=e.get(j);if(Ie===void 0)continue;const Y=Ie.buffer,ce=Ie.type,Te=Ie.bytesPerElement,Ne=ce===i.INT||ce===i.UNSIGNED_INT||j.gpuType===Al;if(j.isInterleavedBufferAttribute){const pe=j.data,Ue=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,dt=j.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)x(W.location+Q,pe.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Q=0;Q<W.locationSize;Q++)M(W.location+Q,_e/W.locationSize,ce,re,Ue*Te,(dt+_e/W.locationSize*Q)*Te,Ne)}else{if(j.isInstancedBufferAttribute){for(let pe=0;pe<W.locationSize;pe++)x(W.location+pe,j.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<W.locationSize;pe++)m(W.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pe=0;pe<W.locationSize;pe++)M(W.location+pe,_e/W.locationSize,ce,re,_e*Te,_e/W.locationSize*pe*Te,Ne)}}else if(z!==void 0){const re=z[Z];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(W.location,re);break;case 3:i.vertexAttrib3fv(W.location,re);break;case 4:i.vertexAttrib4fv(W.location,re);break;default:i.vertexAttrib1fv(W.location,re)}}}}v()}function T(){P();for(const N in n){const L=n[N];for(const C in L){const D=L[C];for(const k in D){const V=D[k];for(const z in V)h(V[z].object),delete V[z];delete D[k]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const L=n[N.id];for(const C in L){const D=L[C];for(const k in D){const V=D[k];for(const z in V)h(V[z].object),delete V[z];delete D[k]}}delete n[N.id]}function g(N){for(const L in n){const C=n[L];for(const D in C){const k=C[D];if(k[N.id]===void 0)continue;const V=k[N.id];for(const z in V)h(V[z].object),delete V[z];delete k[N.id]}}}function E(N){for(const L in n){const C=n[L],D=N.isInstancedMesh===!0?N.id:0,k=C[D];if(k!==void 0){for(const V in k){const z=k[V];for(const Z in z)h(z[Z].object),delete z[Z];delete k[V]}delete C[D],Object.keys(C).length===0&&delete n[L]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Qg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==zn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const E=g===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==un&&g!==dn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:w}}function ex(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new yi,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,M=v*4;let S=x.clippingState||null;l.value=S,S=h(p,f,M,u);for(let T=0;T!==M;++T)S[T]=t[T];x.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,p){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const x=u+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let M=0,S=u;M!==_;++M,S+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const sh=256,tx=3,nx=20,id=256,sd=16,ix=3,sx=new U,rx=new Oe;class yr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new td(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=sx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(rx));const m=new Xl(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sh,ba(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===Xi?this._setSize(e.image.length===0?sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ta(e,!1,!1),n=Math.log2(e)-tx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ta(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sd);for(let a=0;a<=n;a++){const o=yr.lodToRoughness(a,n);if(a>n-ix)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(id*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function ax(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function cx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===ca||u===ha)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const _=new Yl(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,p=u===ca||u===ha,_=u===Ai||u===Xi;if(p||_){let m=t.get(f);const x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new yr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new yr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===ca?f.mapping=Ai:u===ha&&(f.mapping=Xi),f}function l(f){let u=0;const p=6;for(let _=0;_<p;_++)f[_]!==void 0&&u++;return u===p}function c(f){const u=f.target;u.removeEventListener("dispose",c);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function hx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Pn("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(p){const _=p.index,m=p.attributes.position;let x=0;if(m===void 0)return;const v=_!==null?_.count:m.count-1,M=m.count>=65535?Du:Lu,S=new M(Math.ceil(v/3)*6,1),T=S.array;if(_!==null){const g=_.array;x=_.version;for(let E=0,P=0;E<v;E+=3){const R=g[E+0],N=g[E+1],L=g[E+2];T[P++]=R,T[P++]=N,T[P++]=N,T[P++]=L,T[P++]=L,T[P++]=R}}else{x=m.version;for(let g=0,E=0;g<v;g+=3){const P=g+0,R=g+1,N=g+2;T[E++]=P,T[E++]=R,T[E++]=R,T[E++]=N,T[E++]=N,T[E++]=P}}S.version=x;const w=r.get(p);w&&e.remove(w),r.set(p,S)}function f(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function dx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let _=0;for(let m=0;m<u;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function px(i,e,t){const n=new WeakMap,s=new xt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let P=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();const u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;u===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const w=new Float32Array(S*T*4*d),g=new Ru(w,S,T,d);g.type=dn,g.needsUpdate=!0;const E=M*4;for(let R=0;R<d;R++){const N=m[R],L=x[R],C=v[R],D=S*T*4*R;for(let k=0;k<N.count;k++){const V=k*E;u===!0&&(s.fromBufferAttribute(N,k),w[D+V+0]=s.x,w[D+V+1]=s.y,w[D+V+2]=s.z,w[D+V+3]=0),p===!0&&(s.fromBufferAttribute(L,k),w[D+V+4]=s.x,w[D+V+5]=s.y,w[D+V+6]=s.z,w[D+V+7]=0),_===!0&&(s.fromBufferAttribute(C,k),w[D+V+8]=s.x,w[D+V+9]=s.y,w[D+V+10]=s.z,w[D+V+11]=C.itemSize===4?s.w:1)}}f={count:d,texture:g,size:new ae(S,T)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mx(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const gx={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[Tl]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function xx(i,e,t,n,s,r){const a=new Hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ft;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));const d=new im({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new rt(h,d),u=new Qu(-1,1,1,-1,0,1);let p=null,_=null,m=!1,x,v=null,M=[],S=!1,T=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let E=0;E<M.length;E++){const P=M[E];P.setSize&&P.setSize(w,g)}},this.setEffects=function(w){M=w,S=M.length>0&&M[0].isRenderPass===!0;const g=a.width,E=a.height;M.length>0&&o===null&&(o=new Hn(g,E,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(g,E,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&M.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ps(g,E),r===!0&&(c.format=ni,c.type=Rs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<M.length;R++){const N=M[R];N.setSize&&N.setSize(g,E),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===ai&&M.length===0)return!1;if(v=g,g!==null){const E=g.width,P=g.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return S===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=ai,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=x,m=!0;const g=performance.now(),E=(g-T)/1e3;T=g;let P=a,R=o;for(let N=0;N<M.length;N++){const L=M[N];L.enabled!==!1&&(L.render(w,R,P,E),L.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,d.defines={},st.getTransfer(p)===ut&&(d.defines.SRGB_TRANSFER="");const N=gx[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(v),w.render(f,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const rd=new Bt,ad=new Ps(1,1),od=new Ou(1),ld=new Ru,cd=new np,hd=new Uu,rh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function Bs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function La(i,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _x(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function yx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),It(t,n)}}function Ex(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;lh.set(n),i.uniformMatrix3fv(this.addr,!1,lh),It(t,n)}}function bx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;oh.set(n),i.uniformMatrix4fv(this.addr,!1,oh),It(t,n)}}function wx(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Cx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Da(i){return i.version===0&&(i.compareFunction=Eu,i.needsUpdate=!0),i}function Ix(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Da(ad):r=rd,t.setTexture2D(e||r,s)}function Nx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cd,s)}function Ux(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Da(od):r=hd,t.setTextureCube(e||r,s)}function Ox(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ld,s)}function Fx(i){switch(i){case 5126:return _x;case 35664:return vx;case 35665:return Mx;case 35666:return Sx;case 35674:return yx;case 35675:return Ex;case 35676:return bx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Ox}}function kx(i,e){i.uniform1fv(this.addr,e)}function zx(i,e){const t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Bx(i,e){const t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Hx(i,e){const t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Gx(i,e){const t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vx(i,e){const t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wx(i,e){const t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xx(i,e){i.uniform1iv(this.addr,e)}function Yx(i,e){i.uniform2iv(this.addr,e)}function qx(i,e){i.uniform3iv(this.addr,e)}function Zx(i,e){i.uniform4iv(this.addr,e)}function Kx(i,e){i.uniform1uiv(this.addr,e)}function Jx(i,e){i.uniform2uiv(this.addr,e)}function $x(i,e){i.uniform3uiv(this.addr,e)}function Qx(i,e){i.uniform4uiv(this.addr,e)}function jx(i,e,t){const n=this.cache,s=e.length,r=La(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Da(ad):a=rd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function e_(i,e,t){const n=this.cache,s=e.length,r=La(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cd,r[a])}function t_(i,e,t){const n=this.cache,s=e.length,r=La(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Da(od):a=hd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function n_(i,e,t){const n=this.cache,s=e.length,r=La(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ld,r[a])}function i_(i){switch(i){case 5126:return kx;case 35664:return zx;case 35665:return Bx;case 35666:return Hx;case 35674:return Gx;case 35675:return Vx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return Yx;case 35668:case 35672:return qx;case 35669:case 35673:return Zx;case 5125:return Kx;case 36294:return Jx;case 36295:return $x;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}class s_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fx(t.type)}}class r_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i_(t.type)}}class a_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function hh(i,e){i.seq.push(e),i.map[e.id]=e}function o_(i,e,t){const n=i.name,s=n.length;for(mo.lastIndex=0;;){const r=mo.exec(n),a=mo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hh(t,c===void 0?new s_(o,i,e):new r_(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new a_(o),hh(t,d)),t=d}}}class ma{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);o_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function uh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const l_=37297;let c_=0;function h_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const dh=new Ye;function u_(i){st._getMatrix(dh,st.workingColorSpace,i);const e=`mat3( ${dh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),o)}else return r}function d_(i,e){const t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const f_={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[fu]:"AgX",[Tl]:"Neutral",[du]:"Custom"};function p_(i,e){const t=f_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ia=new U;function m_(){st.getLuminanceCoefficients(ia);const i=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function x_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function __(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function nr(i){return i!==""}function ph(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(v_,M_)}function M_(i,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gl(t)}const S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(i){return i.replace(S_,y_)}function y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const E_={[ar]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function b_(i){return E_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const w_={[Xi]:"ENVMAP_MODE_REFRACTION"};function T_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const A_={[ou]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function R_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=b_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=T_(t),d=R_(t),f=g_(t),u=x_(r),p=s.createProgram();let _,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(nr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(nr).join(`
`),m.length>0&&(m+=`
`)):(_=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),m=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?$e.tonemapping_pars_fragment:"",t.toneMapping!==ai?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=gl(a),a=ph(a,t),a=mh(a,t),o=gl(o),o=ph(o,t),o=mh(o,t),a=gh(a),o=gh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=x+_+a,M=x+m+o,S=uh(s,s.VERTEX_SHADER,v),T=uh(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(T)||"",D=N.trim(),k=L.trim(),V=C.trim();let z=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{const W=fh(s,S,"vertex"),j=fh(s,T,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+W+`
`+j)}else D!==""?Xe("WebGLProgram: Program Info Log:",D):(k===""||V==="")&&(Z=!1);Z&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(T),g=new ma(s,p),E=__(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,l_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}let P_=0;class L_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new D_(e),t.set(e,n)),n}}class D_{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}}function I_(i){return i===Yi||i===va||i===Ma}function N_(i,e,t,n,s,r){const a=new Fl,o=new L_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,E,P,R,N,L){const C=R.fog,D=N.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||k,V),Z=f[g.type];let W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Xe("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));const j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,re=j!==void 0?j.length:0;let _e=0;D.morphAttributes.position!==void 0&&(_e=1),D.morphAttributes.normal!==void 0&&(_e=2),D.morphAttributes.color!==void 0&&(_e=3);let Ie,Y,ce,Te;if(Z){const ye=On[Z];Ie=ye.vertexShader,Y=ye.fragmentShader}else{Ie=g.vertexShader,Y=g.fragmentShader;const ye=o.getVertexShaderStage(g),Je=o.getFragmentShaderStage(g);o.update(g,ye,Je),ce=ye.id,Te=Je.id}const Ne=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,Q=!!g.map,Me=!!g.matcap,ze=!!z,$=ze&&z.isPMREMTexture===!0,le=!!g.aoMap,se=!!g.lightMap,we=!!g.bumpMap&&g.wireframe===!1,de=!!g.normalMap,Ve=!!g.displacementMap,Pe=!!g.emissiveMap,Qe=!!g.metalnessMap,tt=!!g.roughnessMap,lt=g.anisotropy>0,F=g.clearcoat>0,bt=g.diffuseRoughness>0,je=g.dispersion>0,ft=g.retroreflectivity>0,he=g.iridescence>0,Mt=g.sheen>0,Be=g.transmission>0,We=lt&&!!g.anisotropyMap,A=F&&!!g.clearcoatMap,y=F&&!!g.clearcoatNormalMap,B=F&&!!g.clearcoatRoughnessMap,te=bt&&!!g.diffuseRoughnessMap,ee=he&&!!g.iridescenceMap,ue=he&&!!g.iridescenceThicknessMap,me=Mt&&!!g.sheenColorMap,K=Mt&&!!g.sheenRoughnessMap,J=!!g.specularMap,fe=!!g.specularColorMap,Ae=!!g.specularIntensityMap,I=Be&&!!g.transmissionMap,q=Be&&!!g.thicknessMap,ne=!!g.gradientMap,oe=!!g.alphaMap,ve=g.alphaTest>0,Se=!!g.alphaHash,He=!!g.extensions;let ie=ai;g.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ie=i.toneMapping);const Ze=$?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,De={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:Ie,fragmentShader:Y,defines:g.defines,customVertexShaderID:ce,customFragmentShaderID:Te,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Q,matcap:Me,envMap:ze,envMapMode:ze&&z.mapping,envMapPMREM:$,envMapMaxLod:$?Ze.length-1:null,envMapSize:$?Ze[0].width:null,aoMap:le,lightMap:se,bumpMap:we,normalMap:de,displacementMap:Ve,emissiveMap:Pe,normalMapObjectSpace:de&&g.normalMapType===bf,normalMapTangentSpace:de&&g.normalMapType===dl,packedNormalMap:de&&g.normalMapType===dl&&I_(g.normalMap.format),metalnessMap:Qe,roughnessMap:tt,anisotropy:lt,anisotropyMap:We,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:bt,diffuseRoughnessMap:te,dispersion:je,retroreflection:ft,iridescence:he,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:Mt,sheenColorMap:me,sheenRoughnessMap:K,specularMap:J,specularColorMap:fe,specularIntensityMap:Ae,transmission:Be,transmissionMap:I,thicknessMap:q,gradientMap:ne,opaque:g.transparent===!1&&g.blending===or&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:Se,combine:g.combine,mapUv:Q&&u(g.map.channel),aoMapUv:le&&u(g.aoMap.channel),lightMapUv:se&&u(g.lightMap.channel),bumpMapUv:we&&u(g.bumpMap.channel),normalMapUv:de&&u(g.normalMap.channel),displacementMapUv:Ve&&u(g.displacementMap.channel),emissiveMapUv:Pe&&u(g.emissiveMap.channel),metalnessMapUv:Qe&&u(g.metalnessMap.channel),roughnessMapUv:tt&&u(g.roughnessMap.channel),anisotropyMapUv:We&&u(g.anisotropyMap.channel),clearcoatMapUv:A&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(g.sheenRoughnessMap.channel),specularMapUv:J&&u(g.specularMap.channel),specularColorMapUv:fe&&u(g.specularColorMap.channel),specularIntensityMapUv:Ae&&u(g.specularIntensityMap.channel),transmissionMapUv:I&&u(g.transmissionMap.channel),thicknessMapUv:q&&u(g.thicknessMap.channel),alphaMapUv:oe&&u(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||lt),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Q||oe),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&de===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:_e,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Q&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===ut,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&st.getTransfer(g.emissiveMap.colorSpace)===ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Fn,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:He&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&g.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const P in g.defines)E.push(P),E.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(E,g),x(E,g)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function x(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){const E=f[g.type];let P;if(E){const R=On[E];P=em.clone(R.uniforms)}else P=g.uniforms;return P}function M(g,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new C_(i,E,g,s),c.push(P),h.set(E,P)),P}function S(g){if(--g.usedTimes===0){const E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:w}}function U_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,_,m,x){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},i[e]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=p,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=x),e++,v}function l(f,u,p,_,m,x,v){v.reversedDepth===!0&&(m=-m);const M=o(f,u,p,_,m,x);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,u,p,_,m,x){const v=o(f,u,p,_,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,u){t.length>1&&t.sort(f||O_),n.length>1&&n.sort(u||_h),s.length>1&&s.sort(u||_h)}function d(){for(let f=e,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function F_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new vh,i.set(n,[a])):s>=r.length?(a=new vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function k_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Oe};break;case"SpotLight":t={position:new U,direction:new U,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function z_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let B_=0;function H_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G_(i){const e=new k_,t=z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new qe,a=new qe;function o(c){let h=0,d=0,f=0,u=0,p=0,_=0,m=0,x=0,v=0,M=0,S=0,T=0,w=0,g=0,E=0,P=0;c.sort(H_);for(let N=0,L=c.length;N<L;N++){const C=c[N],D=C.color,k=C.intensity,V=C.distance;let z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Yi?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*k,d+=D.g*k,f+=D.b*k;else if(C.isSunLight){const Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,j=t.get(C);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=z;const re=W.getViewportCount();for(let _e=0;_e<re;_e++)n.sunShadowMatrix[_+_e]=W.getMatrix(_e),n.sunShadowCascade[_+_e]=W._cascadeData[_e];_+=re,p++}n.sun[u]=Z,u++}else if(C.isDirectionalLight){const Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,j=t.get(C);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=C.shadow.matrix,T++}n.directional[m]=Z,m++}else if(C.isSpotLight){const Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(D).multiplyScalar(k),Z.distance=V,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,n.spot[v]=Z;const W=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,W.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[v]=W.matrix,C.castShadow){const j=t.get(C);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=z,g++}v++}else if(C.isRectAreaLight){const Z=e.get(C);Z.color.copy(D).multiplyScalar(k),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=Z,M++}else if(C.isPointLight){const Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){const W=C.shadow,j=t.get(C);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=C.shadow.matrix,w++}n.point[x]=Z,x++}else if(C.isHemisphereLight){const Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(k),Z.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[S]=Z,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const R=n.hash;(R.sunLength!==u||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==g||R.numSpotMaps!==E)&&(n.sun.length=u,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,R.sunLength=u,R.directionalLength=m,R.pointLength=x,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=g,R.numSpotMaps=E,n.version=B_++)}function l(c,h){let d=0,f=0,u=0,p=0,_=0,m=0;const x=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const S=c[v];if(S.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),d++}else if(S.isDirectionalLight){const T=n.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(S.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(S.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),u++}else if(S.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Mh(i){const e=new G_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function V_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Mh(i),e.set(s,[o])):r>=a.length?(o=new Mh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const W_=`void main() {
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
}`,Y_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],q_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Sh=new qe,$s=new U,go=new U;function Z_(i,e,t){let n=new xr;const s=new ae,r=new ae,a=new xt,o=new sm,l=new rm,c={},h=t.maxTextureSize,d={[Wi]:Qt,[Qt]:Wi,[Fn]:Fn},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new Ft;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let x=this.type;this.render=function(w,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===ef&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const C=x!==this.type;C&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=w.length;D<k;D++){const V=w[D],z=V.shadow;if(z===void 0){Xe("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===er){if(V.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Hn(s.x,s.y,{format:Yi,type:Vn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Ps(s.x,s.y,dn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else V.isPointLight?(z.map=new Yl(s.x),z.map.depthTexture=new Ou(s.x,Gn)):(z.map=new Hn(s.x,s.y),z.map.depthTexture=new Ps(s.x,s.y,Gn)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=ci,this.type===ar?(z.map.depthTexture.compareFunction=W?yu:Su,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,E);const re=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let _e=0;_e<j;_e++){const Ie=z.getCamera(_e);if(V.isPointLight){const Y=z.camera,ce=z.matrix,Te=V.distance||Y.far;Te!==Y.far&&(Y.far=Te,Y.updateProjectionMatrix()),$s.setFromMatrixPosition(V.matrixWorld),Y.position.copy($s),go.copy(Y.position),go.add(Y_[_e]),Y.up.copy(q_[_e]),Y.lookAt(go),Y.updateMatrixWorld(),ce.makeTranslation(-$s.x,-$s.y,-$s.z),Sh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Sh,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(z.map),i.clear());const Y=z.getViewport(_e);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(a)}n=z.getFrustum(_e),S(g,E,Ie,V,re,this.type)}z.isPointLightShadow!==!0&&this.type===er&&v(z,E),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,N)};function v(w,g){const E=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Hn(s.x,s.y,{format:Yi,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,E,f,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,E,u,_,null)}function M(w,g,E,P){let R=null;const N=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=R.uuid,C=g.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let k=D[C];k===void 0&&(k=R.clone(),D[C]=k,g.addEventListener("dispose",T)),R=k}if(R.visible=g.visible,R.wireframe=g.wireframe,P===er?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=i.properties.get(R);L.light=E}return R}function S(w,g,E,P,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===er)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const D=e.update(w),k=w.material;if(Array.isArray(k)){const V=D.groups;for(let z=0,Z=V.length;z<Z;z++){const W=V[z],j=k[W.materialIndex];if(j&&j.visible){const re=M(w,j,P,N);w.onBeforeShadow(i,w,g,E,D,re,W),i.renderBufferDirect(E,null,D,re,w,W),w.onAfterShadow(i,w,g,E,D,re,W)}}}else if(k.visible){const V=M(w,k,P,N);w.onBeforeShadow(i,w,g,E,D,V,null),i.renderBufferDirect(E,null,D,V,w,null),w.onAfterShadow(i,w,g,E,D,V,null)}}const C=w.children;for(let D=0,k=C.length;D<k;D++)S(C[D],g,E,P,R,N)}function T(w){w.target.removeEventListener("dispose",T);for(const E in c){const P=c[E],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function K_(i,e){function t(){let I=!1;const q=new xt;let ne=null;const oe=new xt(0,0,0,0);return{setMask:function(ve){ne!==ve&&!I&&(i.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){I=ve},setClear:function(ve,Se,He,ie,Ze){Ze===!0&&(ve*=ie,Se*=ie,He*=ie),q.set(ve,Se,He,ie),oe.equals(q)===!1&&(i.clearColor(ve,Se,He,ie),oe.copy(q))},reset:function(){I=!1,ne=null,oe.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,ne=null,oe=null,ve=null;return{setReversed:function(Se){if(q!==Se){const He=e.get("EXT_clip_control");Se?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),q=Se;const ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return q},setTest:function(Se){Se?pe(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(Se){ne!==Se&&!I&&(i.depthMask(Se),ne=Se)},setFunc:function(Se){if(q&&(Se=Uf[Se]),oe!==Se){switch(Se){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Se}},setLocked:function(Se){I=Se},setClear:function(Se){ve!==Se&&(ve=Se,q&&(Se=1-Se),i.clearDepth(Se))},reset:function(){I=!1,ne=null,oe=null,ve=null,q=!1}}}function s(){let I=!1,q=null,ne=null,oe=null,ve=null,Se=null,He=null,ie=null,Ze=null;return{setTest:function(De){I||(De?pe(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(De){q!==De&&!I&&(i.stencilMask(De),q=De)},setFunc:function(De,ye,Je){(ne!==De||oe!==ye||ve!==Je)&&(i.stencilFunc(De,ye,Je),ne=De,oe=ye,ve=Je)},setOp:function(De,ye,Je){(Se!==De||He!==ye||ie!==Je)&&(i.stencilOp(De,ye,Je),Se=De,He=ye,ie=Je)},setLocked:function(De){I=De},setClear:function(De){Ze!==De&&(i.clearStencil(De),Ze=De)},reset:function(){I=!1,q=null,ne=null,oe=null,ve=null,Se=null,He=null,ie=null,Ze=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],_=null,m=!1,x=null,v=null,M=null,S=null,T=null,w=null,g=null,E=new Oe(0,0,0),P=0,R=!1,N=null,L=null,C=null,D=null,k=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Z=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Z>=2);let j=null,re={};const _e=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Y=new xt().fromArray(_e),ce=new xt().fromArray(Ie);function Te(I,q,ne,oe){const ve=new Uint8Array(4),Se=i.createTexture();i.bindTexture(I,Se),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ne;He++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(q+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Se}const Ne={};Ne[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(fr),de(!1),Ve(uc),pe(i.CULL_FACE),se(Ss);function pe(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ue(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function dt(I,q){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===q&&f[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),f[i.DRAW_FRAMEBUFFER]=q,f[i.READ_FRAMEBUFFER]=q,!0):f[I]===q?!1:(i.bindFramebuffer(I,q),f[I]=q,!0)}function Q(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function Me(I,q){let ne=p,oe=!1;if(I){ne=u.get(q),ne===void 0&&(ne=[],u.set(q,ne));const ve=I.textures;if(ne.length!==ve.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,He=ve.length;Se<He;Se++)ne[Se]=i.COLOR_ATTACHMENT0+Se;ne.length=ve.length,oe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ne)}function ze(I){return _!==I?(i.useProgram(I),_=I,!0):!1}const $={[gs]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};$[rf]=i.MIN,$[af]=i.MAX;const le={[of]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[au]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function se(I,q,ne,oe,ve,Se,He,ie,Ze,De){if(I===Ss){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(pe(i.BLEND),m=!0),I!==tf){if(I!==x||De!==R){if((v!==gs||T!==gs)&&(i.blendEquation(i.FUNC_ADD),v=gs,T=gs),De)switch(I){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _a:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",I);break}else switch(I){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",I);break}M=null,S=null,w=null,g=null,E.set(0,0,0),P=0,x=I,R=De}return}ve=ve||q,Se=Se||ne,He=He||oe,(q!==v||ve!==T)&&(i.blendEquationSeparate($[q],$[ve]),v=q,T=ve),(ne!==M||oe!==S||Se!==w||He!==g)&&(i.blendFuncSeparate(le[ne],le[oe],le[Se],le[He]),M=ne,S=oe,w=Se,g=He),(ie.equals(E)===!1||Ze!==P)&&(i.blendColor(ie.r,ie.g,ie.b,Ze),E.copy(ie),P=Ze),x=I,R=!1}function we(I,q){I.side===Fn?Ue(i.CULL_FACE):pe(i.CULL_FACE);let ne=I.side===Qt;q&&(ne=!ne),de(ne),I.blending===or&&I.transparent===!1?se(Ss):se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Qe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function Ve(I){I!==Qd?(pe(i.CULL_FACE),I!==L&&(I===uc?i.cullFace(i.BACK):I===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),L=I}function Pe(I){I!==C&&(z&&i.lineWidth(I),C=I)}function Qe(I,q,ne){I?(pe(i.POLYGON_OFFSET_FILL),(D!==q||k!==ne)&&(D=q,k=ne,a.getReversed()&&(q=-q,ne=-ne),i.polygonOffset(q,ne))):Ue(i.POLYGON_OFFSET_FILL)}function tt(I){I?pe(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+V-1),j!==I&&(i.activeTexture(I),j=I)}function F(I,q,ne){ne===void 0&&(j===null?ne=i.TEXTURE0+V-1:ne=j);let oe=re[ne];oe===void 0&&(oe={type:void 0,texture:void 0},re[ne]=oe),(oe.type!==I||oe.texture!==q)&&(j!==ne&&(i.activeTexture(ne),j=ne),i.bindTexture(I,q||Ne[I]),oe.type=I,oe.texture=q)}function bt(){const I=re[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function he(){try{i.texSubImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function A(){try{i.texStorage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function B(){try{i.texImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function ee(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function ue(I,q){d[I]!==q&&(i.pixelStorei(I,q),d[I]=q)}function me(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function K(I){ce.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function J(I,q){let ne=c.get(q);ne===void 0&&(ne=new WeakMap,c.set(q,ne));let oe=ne.get(I);oe===void 0&&(oe=i.getUniformBlockIndex(q,I.name),i.uniformBlockBinding(q,oe,oe),ne.set(I,oe))}function fe(I,q,ne){const ve=c.get(q).get(I);l[ve]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,re={},f={},l={},u=new WeakMap,p=[],_=null,m=!1,x=null,v=null,M=null,S=null,T=null,w=null,g=null,E=new Oe(0,0,0),P=0,R=!1,N=null,L=null,C=null,D=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ue,bindFramebuffer:dt,getBoundFramebuffer:Q,drawBuffers:Me,useProgram:ze,setBlending:se,setMaterial:we,setFlipSided:de,setCullFace:Ve,setLineWidth:Pe,setPolygonOffset:Qe,setScissorTest:tt,activeTexture:lt,bindTexture:F,unbindTexture:bt,compressedTexImage2D:je,compressedTexImage3D:ft,texImage2D:B,texImage3D:te,pixelStorei:ue,getParameter:ee,updateUBOMapping:J,uniformBlockBinding:fe,texStorage2D:A,texStorage3D:y,texSubImage2D:he,texSubImage3D:Mt,compressedTexSubImage2D:Be,compressedTexSubImage3D:We,scissor:me,viewport:K,reset:Ae}}function J_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d=new Set;let f;const u=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,y){return m?new OffscreenCanvas(A,y):Ea("canvas")}function v(A,y,B){let te=1;const ee=We(A);if((ee.width>B||ee.height>B)&&(te=B/Math.max(ee.width,ee.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ue=Math.floor(te*ee.width),me=Math.floor(te*ee.height);f===void 0&&(f=x(ue,me));const K=y?x(ue,me):f;return K.width=ue,K.height=me,K.getContext("2d").drawImage(A,0,0,ue,me),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+me+")."),K}else return"data"in A&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function M(A){return A.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,y,B,te,ee,ue=!1){if(A!==null){if(i[A]!==void 0)return i[A];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;te&&(me=e.get("EXT_texture_norm16"),me||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8),B===i.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),B===i.SHORT&&me&&(K=me.R16_SNORM_EXT)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),y===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8),B===i.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),B===i.SHORT&&me&&(K=me.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),B===i.SHORT&&me&&(K=me.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),y===i.RGBA){const J=ue?ya:st.getTransfer(ee);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=J===ut?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),B===i.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(A,y){let B;return A?y===null||y===Gn||y===Rs?B=i.DEPTH24_STENCIL8:y===dn?B=i.DEPTH32F_STENCIL8:y===pr&&(B=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gn||y===Rs?B=i.DEPTH_COMPONENT24:y===dn?B=i.DEPTH_COMPONENT32F:y===pr&&(B=i.DEPTH_COMPONENT16),B}function E(A,y){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==yt&&A.minFilter!==tn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function P(A){const y=new WeakRef(A);n.get(A).__ref=y,p.add(y),_.register(A,y,y)}function R(A){const y=n.get(A).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function N(A){C(A.target)}function L(A){D(A.target)}function C(A){A.removeEventListener("dispose",N),R(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function D(A){A.removeEventListener("dispose",L),R(A),Z(A)}function k(){for(const A of p){const y=A.deref();y!==void 0&&(y.isRenderTarget===!0?D(y):C(y))}p.clear(),d.clear()}function V(A){const y=n.get(A);if(y.__webglInit===void 0)return;const B=A.source,te=u.get(B);if(te){const ee=te[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(A),Object.keys(te).length===0&&u.delete(B)}n.remove(A)}function z(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const B=A.source,te=u.get(B);delete te[y.__cacheKey],a.memory.textures--}function Z(A){const y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();const B=A.depthTexture;if(B&&B.renderTarget===A&&C(B),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let ue=0;ue<y.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(y.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[ee]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const te=A.textures;for(let ee=0,ue=te.length;ee<ue;ee++){const me=n.get(te[ee]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(te[ee])}n.remove(A)}let W=0;function j(){W=0}function re(){return W}function _e(A){W=A}function Ie(){const A=W;return A>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Y(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ce(A,y){const B=n.get(A);if(A.isVideoTexture&&Mt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){const te=A.image;if(te===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{se(B,A,y);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function Te(A,y){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){se(B,A,y);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Ne(A,y){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){se(B,A,y);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function pe(A,y){const B=n.get(A);if(A.version>0&&B.__version!==A.version){we(B,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}const Ue={[Ts]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},dt={[yt]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[pc]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[yf]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Q={[Tf]:i.NEVER,[Eu]:i.ALWAYS,[Af]:i.LESS,[Su]:i.LEQUAL,[Rf]:i.EQUAL,[yu]:i.GEQUAL,[Cf]:i.GREATER,[Pf]:i.NOTEQUAL};function Me(A,y){let B=y.magFilter,te=y.minFilter;if(y.type===dn&&y.format!==ci&&y.format!==ni&&e.has("OES_texture_float_linear")===!1&&((B!==yt||te!==yt&&te!==za)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=yt,te=te!==yt&&te!==tn&&y.mipmaps.length>0?za:yt),i.texParameteri(A,i.TEXTURE_WRAP_S,Ue[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ue[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ue[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,dt[B]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,dt[te]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Q[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===yt||y.minFilter!==pc&&y.minFilter!==As||y.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ze(A,y){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),P(y));const te=y.source;let ee=u.get(te);ee===void 0&&(ee={},u.set(te,ee));const ue=Y(y);if(ue!==A.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[ue].usedTimes++;const me=ee[A.__cacheKey];me!==void 0&&(ee[A.__cacheKey].usedTimes--,me.usedTimes===0&&z(y)),A.__cacheKey=ue,A.__webglTexture=ee[ue].texture}return B}function $(A,y,B){return Math.floor(Math.floor(A/B)/y)}function le(A,y,B,te){const ue=A.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,te,y.data);else{ue.sort((Ae,I)=>Ae.start-I.start);let me=0;for(let Ae=1;Ae<ue.length;Ae++){const I=ue[me],q=ue[Ae],ne=I.start+I.count,oe=$(q.start,y.width,4),ve=$(I.start,y.width,4);q.start<=ne+1&&oe===ve&&$(q.start+q.count-1,y.width,4)===oe?I.count=Math.max(I.count,q.start+q.count-I.start):(++me,ue[me]=q)}ue.length=me+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ae=0,I=ue.length;Ae<I;Ae++){const q=ue[Ae],ne=Math.floor(q.start/4),oe=Math.ceil(q.count/4),ve=ne%y.width,Se=Math.floor(ne/y.width),He=oe,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,ve,Se,He,ie,B,te,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function se(A,y,B){let te=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=i.TEXTURE_3D);const ee=ze(A,y),ue=y.source;t.bindTexture(te,A.__webglTexture,i.TEXTURE0+B);const me=n.get(ue);if(ue.version!==me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ie=st.getPrimaries(st.workingColorSpace),Ze=y.colorSpace===kn?null:st.getPrimaries(y.colorSpace),De=y.colorSpace===kn||ie===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=v(y.image,!1,s.maxTextureSize);J=Be(y,J);const fe=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type);let I=w(y.internalFormat,fe,Ae,y.normalized,y.colorSpace,y.isVideoTexture);Me(te,y);let q;const ne=y.mipmaps,oe=y.isVideoTexture!==!0,ve=me.__version===void 0||ee===!0,Se=ue.dataReady,He=E(y,J);if(y.isDepthTexture)I=g(y.format===ni,y.type),ve&&(oe?t.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,fe,Ae,null));else if(y.isDataTexture)if(ne.length>0){oe&&ve&&t.texStorage2D(i.TEXTURE_2D,He,I,ne[0].width,ne[0].height);for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],oe?Se&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,fe,Ae,q.data):t.texImage2D(i.TEXTURE_2D,ie,I,q.width,q.height,0,fe,Ae,q.data);y.generateMipmaps=!1}else oe?(ve&&t.texStorage2D(i.TEXTURE_2D,He,I,J.width,J.height),Se&&le(y,J,fe,Ae)):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,fe,Ae,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){oe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,I,ne[0].width,ne[0].height,J.depth);for(let ie=0,Ze=ne.length;ie<Ze;ie++)if(q=ne[ie],y.format!==zn)if(fe!==null)if(oe){if(Se)if(y.layerUpdates.size>0){const De=eh(q.width,q.height,y.format,y.type);for(const ye of y.layerUpdates){const Je=q.data.subarray(ye*De/q.data.BYTES_PER_ELEMENT,(ye+1)*De/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ye,q.width,q.height,1,fe,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,J.depth,fe,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,I,q.width,q.height,J.depth,0,q.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,J.depth,fe,Ae,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,I,q.width,q.height,J.depth,0,fe,Ae,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{oe&&ve&&t.texStorage2D(i.TEXTURE_2D,He,I,ne[0].width,ne[0].height);for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],y.format!==zn?fe!==null?oe?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,fe,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,I,q.width,q.height,0,q.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Se&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,fe,Ae,q.data):t.texImage2D(i.TEXTURE_2D,ie,I,q.width,q.height,0,fe,Ae,q.data)}else if(y.isDataArrayTexture)if(oe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,I,J.width,J.height,J.depth),Se)if(y.layerUpdates.size>0){const ie=eh(J.width,J.height,y.format,y.type);for(const Ze of y.layerUpdates){const De=J.data.subarray(Ze*ie/J.data.BYTES_PER_ELEMENT,(Ze+1)*ie/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,J.width,J.height,1,fe,Ae,De)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,Ae,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,fe,Ae,J.data);else if(y.isData3DTexture)oe?(ve&&t.texStorage3D(i.TEXTURE_3D,He,I,J.width,J.height,J.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,Ae,J.data)):t.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,fe,Ae,J.data);else if(y.isFramebufferTexture){if(ve)if(oe)t.texStorage2D(i.TEXTURE_2D,He,I,J.width,J.height);else{let ie=J.width,Ze=J.height;for(let De=0;De<He;De++)t.texImage2D(i.TEXTURE_2D,De,I,ie,Ze,0,fe,Ae,null),ie>>=1,Ze>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ie){ie.appendChild(J),d.add(y),ie.onpaint=Je=>{const wt=Je.changedElements;for(const Mn of d)wt.includes(Mn.image)&&(Mn.needsUpdate=!0)},ie.requestPaint();return}let Ze;try{Ze=ie.getElementImageDefaultSize(J)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ie.requestPaint();return}const De=Math.ceil(Ze.width),ye=Math.ceil(Ze.height);if(De===0||ye===0)return;(ve||A.__width!==De||A.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=De,A.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:De,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&ve){const ie=We(ne[0]);t.texStorage2D(i.TEXTURE_2D,He,I,ie.width,ie.height)}for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],oe?Se&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,fe,Ae,q):t.texImage2D(i.TEXTURE_2D,ie,I,fe,Ae,q);y.generateMipmaps=!1}else if(oe){if(ve){const ie=We(J);t.texStorage2D(i.TEXTURE_2D,He,I,ie.width,ie.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ae,J)}else t.texImage2D(i.TEXTURE_2D,0,I,fe,Ae,J);M(y)&&y.mipmapsAutoUpdate===!0&&S(te),me.__version=ue.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function we(A,y,B){if(y.image.length!==6)return;const te=ze(A,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);const ue=n.get(ee);if(ee.version!==ue.__version||te===!0){t.activeTexture(i.TEXTURE0+B);const me=st.getPrimaries(st.workingColorSpace),K=y.colorSpace===kn?null:st.getPrimaries(y.colorSpace),J=y.colorSpace===kn||me===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const fe=y.isCompressedTexture||y.image[0].isCompressedTexture,Ae=y.image[0]&&y.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++)!fe&&!Ae?I[ye]=v(y.image[ye],!0,s.maxCubemapSize):I[ye]=Ae?y.image[ye].image:y.image[ye],I[ye]=Be(y,I[ye]);const q=I[0],ne=r.convert(y.format,y.colorSpace),oe=r.convert(y.type);let ve=w(y.internalFormat,ne,oe,y.normalized,y.colorSpace);const Se=y.isVideoTexture!==!0,He=ue.__version===void 0||te===!0,ie=ee.dataReady;let Ze=E(y,q);Me(i.TEXTURE_CUBE_MAP,y);let De;if(y.isDepthTexture){if(ve=g(y.format===ni,y.type),He)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,q.width,q.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,q.width,q.height,0,ne,oe,null)}else if(fe){Se&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ve,q.width,q.height);for(let ye=0;ye<6;ye++){De=I[ye].mipmaps;for(let Je=0;Je<De.length;Je++){const wt=De[Je];y.format!==zn?ne!==null?Se?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,0,0,wt.width,wt.height,ne,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,ve,wt.width,wt.height,0,wt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,0,0,wt.width,wt.height,ne,oe,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,ve,wt.width,wt.height,0,ne,oe,wt.data)}}}else{if(De=y.mipmaps,Se&&He){De.length>0&&Ze++;const ye=We(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ae){Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,ne,oe,I[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,I[ye].width,I[ye].height,0,ne,oe,I[ye].data);for(let Je=0;Je<De.length;Je++){const Mn=De[Je].image[ye].image;Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,0,0,Mn.width,Mn.height,ne,oe,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,ve,Mn.width,Mn.height,0,ne,oe,Mn.data)}}else{Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne,oe,I[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,ne,oe,I[ye]);for(let Je=0;Je<De.length;Je++){const wt=De[Je];Se?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,0,0,ne,oe,wt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,ve,ne,oe,wt.image[ye])}}}M(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ue.__version=ee.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function de(A,y,B,te,ee,ue){const me=r.convert(B.format,B.colorSpace),K=r.convert(B.type),J=w(B.internalFormat,me,K,B.normalized,B.colorSpace),fe=n.get(y),Ae=n.get(B);if(Ae.__renderTarget=y,!fe.__hasExternalTextures){const I=Math.max(1,y.width>>ue),q=Math.max(1,y.height>>ue);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,J,I,q,y.depth,0,me,K,null):t.texImage2D(ee,ue,J,I,q,0,me,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),he(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ee,Ae.__webglTexture,0,ft(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ee,Ae.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(A,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const te=y.depthTexture,ee=te&&te.isDepthTexture?te.type:null,ue=g(y.stencilBuffer,ee),me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(y),ue,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(y),ue,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ue,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,A)}else{const te=y.textures;for(let ee=0;ee<te.length;ee++){const ue=te[ee],me=r.convert(ue.format,ue.colorSpace),K=r.convert(ue.type),J=w(ue.internalFormat,me,K,ue.normalized,ue.colorSpace);he(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(y),J,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(A,y,B){const te=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(y.depthTexture);ee.__renderTarget=y;const ue=te?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||ue.width!==y.width||ue.height!==y.height)&&(ue.width=y.width,ue.height=y.height,y.depthTexture.needsUpdate=!0),te?pe(y.depthTexture,0):ce(y.depthTexture,0);const me=ee.__webglTexture,K=ft(y),J=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,fe=y.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ci)he(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,me,0);else if(y.depthTexture.format===ni)he(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(A){const y=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const te=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",ee)};te.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=te}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)Pe(y.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?Pe(y.__webglFramebuffer[0],A,0):Pe(y.__webglFramebuffer,A,0);else if(B){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=i.createRenderbuffer(),Ve(y.__webglDepthbuffer[te],A,!1);else{const ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ve(y.__webglDepthbuffer,A,!1);else{const ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(A,y,B){const te=n.get(A);y!==void 0&&de(te.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Qe(A)}function lt(A){const y=A.texture,B=n.get(A),te=n.get(y);A.addEventListener("dispose",L),P(A);const ee=A.textures,ue=A.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=y.version,a.memory.textures++),ue){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let J=0;J<y.mipmaps.length;J++)B.__webglFramebuffer[K][J]=i.createFramebuffer()}else B.__webglFramebuffer[K]=i.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)B.__webglFramebuffer[K]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(me)for(let K=0,J=ee.length;K<J;K++){const fe=n.get(ee[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&he(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){const J=ee[K];B.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[K]);const fe=r.convert(J.format,J.colorSpace),Ae=r.convert(J.type),I=w(J.internalFormat,fe,Ae,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),q=ft(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,B.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Me(i.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)de(B.__webglFramebuffer[K][J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else de(B.__webglFramebuffer[K],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(me){for(let K=0,J=ee.length;K<J;K++){const fe=ee[K],Ae=n.get(fe);let I=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ae.__webglTexture),Me(I,fe),de(B.__webglFramebuffer,A,fe,i.COLOR_ATTACHMENT0+K,I,0),M(fe)&&S(I)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),Me(K,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)de(B.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,K,J);else de(B.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,K,0);M(y)?S(K):y.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Qe(A)}function F(A){const y=A.textures;for(let B=0,te=y.length;B<te;B++){const ee=y[B];if(M(ee)&&ee.mipmapsAutoUpdate===!0){const ue=T(A),me=n.get(ee).__webglTexture;t.bindTexture(ue,me),S(ue),t.unbindTexture()}}}const bt=[];function je(A){if(A.samples>0){if(he(A)===!1){const y=A.textures,B=A.width,te=A.height;let ee=i.COLOR_BUFFER_BIT;const ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(A),K=y.length>1;if(K)for(let fe=0;fe<y.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);const Ae=n.get(y[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,B,te,0,0,B,te,ee,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&bt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<y.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);const Ae=n.get(y[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ft(A){return Math.min(s.maxSamples,A.samples)}function he(A){const y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mt(A){const y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Be(A,y){const B=A.colorSpace,te=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Sa&&B!==kn&&(st.getTransfer(B)===ut?(te!==zn||ee!==un)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",B)),y}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=j,this.getTextureUnits=re,this.setTextureUnits=_e,this.setTexture2D=ce,this.setTexture2DArray=Te,this.setTexture3D=Ne,this.setTextureCube=pe,this.rebindTextures=tt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=he,this.dispose=k}function $_(i,e){function t(n,s=kn){let r;const a=st.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===zn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===ua||n===da||n===fa||n===pa)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Fo||n===ko||n===zo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bo||n===Ho||n===Go||n===Vo||n===Wo||n===va||n===Xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bo||n===Ho)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vo)return r.COMPRESSED_R11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===qo||n===Zo||n===Ko||n===Jo||n===$o||n===Qo||n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===Ma||n===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Q_=`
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

}`;class ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Fu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zi({vertexShader:Q_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tv extends $i{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null;const _=typeof XRWebGLBinding<"u",m=new ev,x={},v=t.getContextAttributes();let M=null,S=null;const T=[],w=[],g=new ae;let E=null,P=null;const R=new hn;R.viewport=new xt;const N=new hn;N.viewport=new xt;const L=[R,N],C=new cm;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=T[Y];return ce===void 0&&(ce=new Za,T[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=T[Y];return ce===void 0&&(ce=new Za,T[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=T[Y];return ce===void 0&&(ce=new Za,T[Y]=ce),ce.getHandSpace()};function V(Y){const ce=w.indexOf(Y.inputSource);if(ce===-1)return;const Te=T[ce];Te!==void 0&&(Te.update(Y.inputSource,Y.frame,c||a),Te.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<T.length;Y++){const ce=w[Y];ce!==null&&(w[Y]=null,T[Y].disconnect(ce))}D=null,k=null,m.reset();for(const Y in x)delete x[Y];if(e.setRenderTarget(M),u=null,f=null,d=null,s=null,S=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),P!==null){const Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ne=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?ni:ci,Ne=v.stencil?Rs:Gn);const Ue={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Hn(f.textureWidth,f.textureHeight,{format:zn,type:un,depthTexture:new Ps(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Hn(u.framebufferWidth,u.framebufferHeight,{format:zn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Y){for(let ce=0;ce<Y.removed.length;ce++){const Te=Y.removed[ce],Ne=w.indexOf(Te);Ne>=0&&(w[Ne]=null,T[Ne].disconnect(Te))}for(let ce=0;ce<Y.added.length;ce++){const Te=Y.added[ce];let Ne=w.indexOf(Te);if(Ne===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=w.length){w.push(Te),Ne=Ue;break}else if(w[Ue]===null){w[Ue]=Te,Ne=Ue;break}if(Ne===-1)break}const pe=T[Ne];pe&&pe.connect(Te)}}function W(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ce=Y.near,Te=Y.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),C.near=N.near=R.near=ce,C.far=N.far=R.far=Te,(D!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,k=C.far),C.layers.mask=Y.layers.mask|6,R.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;const Ne=Y.parent,pe=C.cameras;W(C,Ne);for(let Ue=0;Ue<pe.length;Ue++)W(pe[Ue],Ne);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,C,Ne)};function j(Y,ce,Te){Te===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(Te.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Cs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Y){return x[Y]};let re=null;function _e(Y,ce){if(h=ce.getViewerPose(c||a),p=ce,h!==null){const Te=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let Ne=!1;Te.length!==C.cameras.length&&(C.cameras.length=0,Ne=!0);for(let Q=0;Q<Te.length;Q++){const Me=Te[Q];let ze=null;if(u!==null)ze=u.getViewport(Me);else{const le=d.getViewSubImage(f,Me);ze=le.viewport,Q===0&&(e.setRenderTargetTextures(S,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(S))}let $=L[Q];$===void 0&&($=new hn,$.layers.enable(Q),$.viewport=new xt,L[Q]=$),$.matrix.fromArray(Me.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Me.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ze.x,ze.y,ze.width,ze.height),Q===0&&(C.matrix.copy($.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ne===!0&&C.cameras.push($)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Q=d.getDepthInformation(Te[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Q=0;Q<Te.length;Q++){const Me=Te[Q].camera;if(Me){let ze=x[Me];ze||(ze=new Fu,x[Me]=ze);const $=d.getCameraImage(Me);ze.sourceTexture=$}}}}for(let Te=0;Te<T.length;Te++){const Ne=w[Te],pe=T[Te];Ne!==null&&pe!==void 0&&pe.update(Ne,ce,c||a)}re&&re(Y,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}const Ie=new ed;Ie.setAnimationLoop(_e),this.setAnimationLoop=function(Y){re=Y},this.dispose=function(){}}}const nv=new qe,ud=new Ye;ud.set(-1,0,0,0,1,0,0,0,1);function iv(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Zu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,M,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&u(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,M):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Qt&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Qt&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);const v=e.get(x),M=v.envMap,S=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ud),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,M){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=M*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Qt&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){const v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sv(i,e,t,n){let s={},r={};function a(v,M){const S=M.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,M){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(v,T);const w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){const M=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){const M=s[v.id],S=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,g=S.length;w<g;w++){const E=S[w];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)h(E[P],w,P,T);else h(E,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,S,T){if(f(v,M,S,T)===!0){const w=v.__offset,g=v.value;if(Array.isArray(g)){let E=0;for(let P=0;P<g.length;P++){const R=g[P],N=_(R,!0);d(R,v.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function d(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function f(v,M,S,T){const w=v.value,g=M+"_"+S;if(Array.isArray(w)){T[g]===void 0&&(T[g]=[]);const E=T[g];let P=!1;for(let R=0;R<w.length;R++)u(w[R],E,R)===!0&&(P=!0);return P}return u(w,T,g)}function u(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{const T=M[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let S=0;const T=16;for(let g=0,E=M.length;g<E;g++){const P=Array.isArray(M[g])?M[g]:[M[g]];for(let R=0,N=P.length;R<N;R++){const L=P[R],C=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(M[g])||Array.isArray(L.value);let k=S;for(let z=0,Z=C.length;z<Z;z++){const W=C[z],j=_(W,D),re=S%T,_e=re%j.boundary,Ie=re+_e;S+=_e,Ie!==0&&T-Ie<j.storage&&(S+=T-Ie),z===0&&(k=S),S+=j.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((S-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}const w=S%T;return w>0&&(S+=T-w),v.__size=S,v.__cache={},this}function _(v,M){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){const M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}const rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function av(){return Un===null&&(Un=new Iu(rv,16,16,Yi,Vn),Un.name="DFG_LUT",Un.minFilter=tn,Un.magFilter=tn,Un.wrapS=ii,Un.wrapT=ii,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class ov{constructor(e={}){const{canvas:t=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=un}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=u,m=new Set([Il,Dl,Ll]),x=new Set([un,Gn,pr,Rs,Rl,Cl]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,w=null;const g=[],E=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,L=null,C=null,D=null,k=null;this._outputColorSpace=en;let V=0,z=0,Z=null,W=-1,j=null;const re=new xt,_e=new xt;let Ie=null;const Y=new Oe(0);let ce=0,Te=t.width,Ne=t.height,pe=1,Ue=null,dt=null;const Q=new xt(0,0,Te,Ne),Me=new xt(0,0,Te,Ne);let ze=!1;const $=new xr,le=new zl;let se=!1,we=!1;const de=new qe,Ve=new U,Pe=new xt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function lt(){return Z===null?pe:1}let F=n;function bt(b,O){return t.getContext(b,O)}let je,ft,he,Mt,Be,We,A,y,B,te,ee,ue,me,K,J,fe,Ae,I,q,ne,oe,ve,Se;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wl}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ye,!1),F===null){const O="webgl2";if(F=bt(O,b),F===null)throw bt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(b){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ot("WebGLRenderer: "+b.message),b}function He(){je=new hx(F),je.init(),oe=new $_(F,je),ft=new jg(F,je,e,oe),he=new K_(F,je),ft.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),C=F.createFramebuffer(),D=F.createFramebuffer(),k=F.createFramebuffer(),Mt=new fx(F),Be=new U_,We=new J_(F,je,he,Be,ft,oe,Mt),A=new cx(R),y=new um(F),ve=new $g(F,y),B=new ux(F,y,Mt,ve),te=new mx(F,B,y,ve,Mt),I=new px(F,ft,We),J=new ex(Be),ee=new N_(R,A,je,ft,ve,J),ue=new iv(R,Be),me=new F_,K=new V_(je),Ae=new Jg(R,A,he,te,p,l),fe=new Z_(R,te,ft),Se=new sv(F,Mt,ft,he),q=new Qg(F,je,Mt),ne=new dx(F,je,Mt),Mt.programs=ee.programs,R.capabilities=ft,R.extensions=je,R.properties=Be,R.renderLists=me,R.shadowMap=fe,R.state=he,R.info=Mt}_!==un&&(P=new xx(_,t.width,t.height,o,s,r));const ie=new tv(R,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=je.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=je.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(b){b===void 0||b===pe||(pe=b,this.setSize(Te,Ne,!1))},this.getSize=function(b){return b.set(Te,Ne)},this.setSize=function(b,O,X=!0){if(ie.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=b,Ne=O,t.width=Math.floor(b*pe),t.height=Math.floor(O*pe),X===!0&&(t.style.width=b+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(Te*pe,Ne*pe).floor()},this.setDrawingBufferSize=function(b,O,X){Te=b,Ne=O,pe=X,t.width=Math.floor(b*X),t.height=Math.floor(O*X),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(_===un){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(Q)},this.setViewport=function(b,O,X,H){b.isVector4?Q.set(b.x,b.y,b.z,b.w):Q.set(b,O,X,H),he.viewport(re.copy(Q).multiplyScalar(lt()).round())},this.getScissor=function(b){return b.copy(Me)},this.setScissor=function(b,O,X,H){b.isVector4?Me.set(b.x,b.y,b.z,b.w):Me.set(b,O,X,H),he.scissor(_e.copy(Me).multiplyScalar(lt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(b){he.setScissorTest(ze=b)},this.setOpaqueSort=function(b){Ue=b},this.setTransparentSort=function(b){dt=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,X=!0){let H=0;if(b){let G=!1;if(Z!==null){const ge=Z.texture.format;G=m.has(ge)}if(G){const ge=Z.texture.type,Re=x.has(ge),xe=Ae.getClearColor(),be=Ae.getClearAlpha(),Fe=xe.r,Ge=xe.g,nt=xe.b;Re?(v[0]=Fe,v[1]=Ge,v[2]=nt,v[3]=be,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Fe,M[1]=Ge,M[2]=nt,M[3]=be,F.clearBufferiv(F.COLOR,0,M))}else H|=F.COLOR_BUFFER_BIT}O&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),P!==null&&P.dispose(),Ae.dispose(),me.dispose(),K.dispose(),We.dispose(),Be.dispose(),A.dispose(),te.dispose(),B.dispose(),ve.dispose(),Se.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ec),ie.removeEventListener("sessionend",tc),Ci.stop()};function Ze(b){b.preventDefault(),xc("WebGLRenderer: Context Lost."),N=!0}function De(){xc("WebGLRenderer: Context Restored."),N=!1;const b=Mt.autoReset,O=fe.enabled,X=fe.autoUpdate,H=fe.needsUpdate,G=fe.type;He(),Mt.autoReset=b,fe.enabled=O,fe.autoUpdate=X,fe.needsUpdate=H,fe.type=G}function ye(b){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Je(b){const O=b.target;O.removeEventListener("dispose",Je),wt(O)}function wt(b){Mn(b),Be.remove(b)}function Mn(b){const O=Be.get(b).programs;O!==void 0&&(O.forEach(function(X){ee.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,X,H,G,ge){O===null&&(O=Qe);const Re=G.isMesh&&G.matrixWorld.determinantAffine()<0,xe=Vd(b,O,X,H,G);he.setMaterial(H,Re);let be=X.index,Fe=1;if(H.wireframe===!0){if(be=B.getWireframeAttribute(X),be===void 0)return;Fe=2}const Ge=X.drawRange,nt=X.attributes.position;let Le=Ge.start*Fe,et=(Ge.start+Ge.count)*Fe;ge!==null&&(Le=Math.max(Le,ge.start*Fe),et=Math.min(et,(ge.start+ge.count)*Fe)),be!==null?(Le=Math.max(Le,0),et=Math.min(et,be.count)):nt!=null&&(Le=Math.max(Le,0),et=Math.min(et,nt.count));const St=et-Le;if(St<0||St===1/0)return;ve.setup(G,H,xe,X,be);let mt,pt=q;if(be!==null&&(mt=y.get(be),pt=ne,pt.setIndex(mt)),G.isMesh)H.wireframe===!0?(he.setLineWidth(H.wireframeLinewidth*lt()),pt.setMode(F.LINES)):pt.setMode(F.TRIANGLES);else if(G.isLine){let Gt=H.linewidth;Gt===void 0&&(Gt=1),he.setLineWidth(Gt*lt()),G.isLineSegments?pt.setMode(F.LINES):G.isLineLoop?pt.setMode(F.LINE_LOOP):pt.setMode(F.LINE_STRIP)}else G.isPoints?pt.setMode(F.POINTS):G.isSprite&&pt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(je.get("WEBGL_multi_draw"))pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Gt=G._multiDrawStarts,Ce=G._multiDrawCounts,qt=G._multiDrawCount,ct=be?y.get(be).bytesPerElement:1,Pi=Be.get(H).currentProgram.getUniforms();for(let Vt=0;Vt<qt;Vt++)Pi.setValue(F,"_gl_DrawID",Vt),pt.render(Gt[Vt]/ct,Ce[Vt])}else if(G.isInstancedMesh)pt.renderInstances(Le,St,G.count);else if(X.isInstancedBufferGeometry){const Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,Gt);pt.renderInstances(Le,St,Ce)}else pt.render(Le,St)};function jl(b,O,X,H){L!==null&&b.isNodeMaterial&&L.setObject(H,b),se===!0&&J.setState(b,X,!1),b.transparent===!0&&b.side===Fn&&b.forceSinglePass===!1?(b.side=Qt,b.needsUpdate=!0,Ws(b,O,H),b.side=Wi,b.needsUpdate=!0,Ws(b,O,H),b.side=Fn):Ws(b,O,H)}this.compile=function(b,O,X=null){X===null&&(X=b),L!==null&&L.renderStart(b,O,X),w=K.get(X),w.init(O),E.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),b!==X&&b.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),we=this.localClippingEnabled,se=J.init(this.clippingPlanes,we),se===!0&&J.setGlobalState(this.clippingPlanes,O),L!==null&&fe.render(w.state.shadowsArray,X,O);const H=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ge=G.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){const xe=ge[Re];jl(xe,X,O,G),H.add(xe)}else jl(ge,X,O,G),H.add(ge)}),w=E.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(b,O,X=null){const H=this.compile(b,O,X);return new Promise(G=>{function ge(){if(H.forEach(function(Re){const be=Be.get(Re).currentProgram;(be===void 0||be.isReady())&&H.delete(Re)}),H.size===0){G(b);return}setTimeout(ge,10)}je.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Fa=null;function Hd(b){Fa&&Fa(b)}function ec(){Ci.stop()}function tc(){Ci.start()}const Ci=new ed;Ci.setAnimationLoop(Hd),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(b){Fa=b,ie.setAnimationLoop(b),b===null?Ci.stop():Ci.start()},ie.addEventListener("sessionstart",ec),ie.addEventListener("sessionend",tc),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(b,O);const X=ie.enabled===!0&&ie.isPresenting===!0,H=P!==null&&(Z===null||X)&&P.begin(R,Z);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,O,Z),w=K.get(b,E.length),w.init(O),w.state.textureUnits=We.getTextureUnits(),E.push(w),de.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?le.setFromArrayCamera(O):$.setFromProjectionMatrix(de,Cn,O.reversedDepth),we=this.localClippingEnabled,se=J.init(this.clippingPlanes,we),T=me.get(b,g.length),T.init(),g.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Re=R.xr.getDepthSensingMesh();Re!==null&&ka(Re,O,-1/0,R.sortObjects)}ka(b,O,0,R.sortObjects),T.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Ue,dt),tt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,tt&&Ae.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),se===!0&&J.beginShadows();const G=w.state.shadowsArray;if(fe.render(G,b,O),se===!0&&J.endShadows(),(H&&P.hasRenderPass())===!1){const Re=T.opaque,xe=T.transmissive;if(w.setupLights(),O.isArrayCamera){const be=O.cameras;if(xe.length>0)for(let Fe=0,Ge=be.length;Fe<Ge;Fe++){const nt=be[Fe];ic(Re,xe,b,nt)}tt&&Ae.render(b);for(let Fe=0,Ge=be.length;Fe<Ge;Fe++){const nt=be[Fe];nc(T,b,nt,nt.viewport)}}else xe.length>0&&ic(Re,xe,b,O),tt&&Ae.render(b),nc(T,b,O)}Z!==null&&z===0&&(We.updateMultisampleRenderTarget(Z),We.updateRenderTargetMipmap(Z)),H&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,O),ve.resetDefaultState(),W=-1,j=null,E.pop(),E.length>0?(w=E[E.length-1],We.setTextureUnits(w.state.textureUnits),se===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,L!==null&&L.renderEnd()};function ka(b,O,X,H){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Re=O.isArrayCamera?le:$;if(!b.frustumCulled||b.intersectsFrustum(Re)){H&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(de);const xe=te.update(b),be=b.material;be.visible&&T.push(b,xe,be,X,Pe.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){const Re=O.isArrayCamera?le:$;if(!b.frustumCulled||b.intersectsFrustum(Re)){const xe=te.update(b),be=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Pe.copy(xe.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(de)),Array.isArray(be)){const Fe=xe.groups;for(let Ge=0,nt=Fe.length;Ge<nt;Ge++){const Le=Fe[Ge],et=be[Le.materialIndex];et&&et.visible&&T.push(b,xe,et,X,Pe.z,Le,O)}}else be.visible&&T.push(b,xe,be,X,Pe.z,null,O)}}}const ge=b.children;for(let Re=0,xe=ge.length;Re<xe;Re++)ka(ge[Re],O,X,H)}function nc(b,O,X,H){const{opaque:G,transmissive:ge,transparent:Re}=b;w.setupLightsView(X),se===!0&&J.setGlobalState(R.clippingPlanes,X),H&&he.viewport(re.copy(H)),G.length>0&&Rr(G,O,X),ge.length>0&&Rr(ge,O,X),Re.length>0&&Rr(Re,O,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ic(b,O,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){const Le=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Hn(1,1,{generateMipmaps:!0,type:Le?Vn:un,minFilter:As,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const ge=w.state.transmissionRenderTarget[H.id],Re=H.viewport||re;ge.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);const xe=R.getRenderTarget(),be=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(Y),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),tt&&Ae.render(X);const Ge=R.toneMapping;R.toneMapping=ai;const nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),se===!0&&J.setGlobalState(R.clippingPlanes,H),Rr(b,X,H),We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge),je.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let et=0,St=O.length;et<St;et++){const mt=O[et],{object:pt,geometry:Gt,material:Ce,group:qt}=mt;if(Ce.side===Fn&&pt.layers.test(H.layers)){const ct=Ce.side;Ce.side=Qt,Ce.needsUpdate=!0,sc(pt,X,H,Gt,Ce,qt),Ce.side=ct,Ce.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge))}R.setRenderTarget(xe,be,Fe),R.setClearColor(Y,ce),nt!==void 0&&(H.viewport=nt),R.toneMapping=Ge}function Rr(b,O,X){const H=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ge=b.length;G<ge;G++){const Re=b[G],{object:xe,geometry:be,group:Fe}=Re;let Ge=Re.material;Ge.allowOverride===!0&&H!==null&&(Ge=H),xe.layers.test(X.layers)&&sc(xe,O,X,be,Ge,Fe)}}function sc(b,O,X,H,G,ge){L!==null&&G.isNodeMaterial&&L.setObject(b,G),b.onBeforeRender(R,O,X,H,G,ge),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(R,O,X,H,b,ge),G.transparent===!0&&G.side===Fn&&G.forceSinglePass===!1?(G.side=Qt,G.needsUpdate=!0,R.renderBufferDirect(X,O,H,G,b,ge),G.side=Wi,G.needsUpdate=!0,R.renderBufferDirect(X,O,H,G,b,ge),G.side=Fn):R.renderBufferDirect(X,O,H,G,b,ge),b.onAfterRender(R,O,X,H,G,ge)}function rc(b){let O=0;for(const X of b)X.texture!==null&&O++;return O}function Ws(b,O,X){O.isScene!==!0&&(O=Qe);const H=Be.get(b),G=w.state.lights,ge=w.state.shadowsArray,Re=G.state.version,xe=ee.getParameters(b,G.state,ge,O,X,w.state.lightProbeGridArray),be=ee.getProgramCacheKey(xe);let Fe=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const Ge=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=A.get(b.envMap||H.environment,Ge),H.envMapRotation=H.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",Je),Fe=new Map,H.programs=Fe,H.programVariants=new Map);let nt=Fe.get(be);if(nt!==void 0){if(H.currentProgram===nt&&H.lightsStateVersion===Re)return oc(b,xe),nt}else xe.uniforms=ee.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,X,xe),b.onBeforeCompile(xe,R),nt=ee.acquireProgram(xe,be),Fe.set(be,nt),H.uniforms=xe.uniforms;const Le=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=J.uniform),oc(b,xe),H.needsLights=Xd(b),H.lightsStateVersion=Re,H.needsLights&&(Le.ambientLightColor.value=G.state.ambient,Le.sunLights.value=G.state.sun,Le.sunLightShadows.value=G.state.sunShadow,Le.directionalLights.value=G.state.directional,Le.directionalLightShadows.value=G.state.directionalShadow,Le.spotLights.value=G.state.spot,Le.spotLightShadows.value=G.state.spotShadow,Le.rectAreaLights.value=G.state.rectArea,Le.ltc_1.value=G.state.rectAreaLTC1,Le.ltc_2.value=G.state.rectAreaLTC2,Le.pointLights.value=G.state.point,Le.pointLightShadows.value=G.state.pointShadow,Le.hemisphereLights.value=G.state.hemi,Le.sunShadowMatrix.value=G.state.sunShadowMatrix,Le.sunShadowCascade.value=G.state.sunShadowCascade,Le.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Le.spotLightMatrix.value=G.state.spotLightMatrix,Le.spotLightMap.value=G.state.spotLightMap,Le.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=rc(w.state.lightProbeGridArray),H.currentProgram=nt,H.uniformsList=null,nt}function Gd(b,O,X,H,G){const ge=Be.get(b),Re=ge.currentProgram.id+","+H+","+G;let xe=ge.programVariants.get(Re);return xe===void 0?(xe=Ws(b,O,X),ge.programVariants.set(Re,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=H,ge.toneMapping=G),xe}function ac(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=ma.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function oc(b,O){const X=Be.get(b);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Vd(b,O,X,H,G){O.isScene!==!0&&(O=Qe),We.resetTextureUnits();const ge=O.fog,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,xe=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:st.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Fe=A.get(H.envMap||Re,be),Ge=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,nt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,St=!!X.morphAttributes.color;let mt=ai;H.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(mt=R.toneMapping);const pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Gt=pt!==void 0?pt.length:0,Ce=Be.get(H),qt=w.state.lights;if(se===!0&&(we===!0||b!==j)){const gt=b===j&&H.id===W;J.setState(H,b,gt)}let ct=!1,Pi=!1;H.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==qt.state.version||G.isBatchedMesh&&Ce.batching===!1||!G.isBatchedMesh&&Ce.batching===!0||G.isBatchedMesh&&Ce.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ce.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ce.instancing===!1||!G.isInstancedMesh&&Ce.instancing===!0||G.isSkinnedMesh&&Ce.skinning===!1||!G.isSkinnedMesh&&Ce.skinning===!0||G.isInstancedMesh&&Ce.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ce.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ce.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ce.instancingMorph===!1&&G.morphTexture!==null||Ce.envMap!==Fe||H.fog===!0&&Ce.fog!==ge||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection)||Ce.vertexAlphas!==Ge||Ce.vertexTangents!==nt||Ce.morphTargets!==Le||Ce.morphNormals!==et||Ce.morphColors!==St||Ce.morphTargetsCount!==Gt||Ce.numLightProbeGrids!==rc(w.state.lightProbeGridArray)?ct=!0:(Ce.outputColorSpace!==xe||Ce.toneMapping!==mt)&&(Pi=!0):(ct=!0,Ce.__version=H.version);let Vt=Ce.currentProgram;(ct===!0||Pi===!0)&&(Vt=Pi===!0?Gd(H,O,G,xe,mt):Ws(H,O,G),L&&H.isNodeMaterial&&L.onUpdateProgram(H,Vt,Ce));let Cr=!1,ui=!1,Li=!1;const at=Vt.getUniforms(),Nt=Ce.uniforms;if(he.useProgram(Vt.program)&&(Cr=!0,ui=!0,Li=!0),H.id!==W&&(W=H.id,ui=!0),Cr||j!==b){he.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",b.projectionMatrix),at.setValue(F,"viewMatrix",b.matrixWorldInverse);const Rt=at.map.cameraPosition;Rt!==void 0&&Rt.setValue(F,Ve.setFromMatrixPosition(b.matrixWorld)),ft.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&at.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,ui=!0,Li=!0)}if(Ce.needsLights&&(qt.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",qt.state.sunShadowMap,We),qt.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",qt.state.directionalShadowMap,We),qt.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",qt.state.spotShadowMap,We),qt.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",qt.state.pointShadowMap,We)),G.isSkinnedMesh){at.setOptional(F,G,"bindMatrix"),at.setOptional(F,G,"bindMatrixInverse");const gt=G.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),at.setValue(F,"boneTexture",gt.boneTexture,We))}G.isBatchedMesh&&(at.setOptional(F,G,"batchingTexture"),at.setValue(F,"batchingTexture",G._matricesTexture,We),at.setOptional(F,G,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",G._indirectTexture,We),at.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",G._colorsTexture,We));const Sn=X.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&I.update(G,X,Vt),(ui||Ce.receiveShadow!==G.receiveShadow)&&(Ce.receiveShadow=G.receiveShadow,at.setValue(F,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Nt.envMapIntensity.value=O.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=av()),ui){if(at.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Wd(Nt,Li),ge&&H.fog===!0&&ue.refreshFogUniforms(Nt,ge),ue.refreshMaterialUniforms(Nt,H,pe,Ne,w.state.transmissionRenderTarget[b.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const gt=S;let Rt=0;for(const Dn of w.state.lightProbeGridArray)Dn.texture!==null&&(gt.textures[Rt]=Dn.texture,gt.min[Rt]=Dn.boundingBox.min,gt.max[Rt]=Dn.boundingBox.max,gt.resolution[Rt]=Dn.resolution,gt.intensity[Rt]=Dn.intensity,Rt++);for(const Dn in gt)gt[Dn].length=Rt;Nt.probesSH.value=gt.textures,Nt.probesMin.value=gt.min,Nt.probesMax.value=gt.max,Nt.probesResolution.value=gt.resolution,Nt.probesIntensity.value=gt.intensity}ma.upload(F,ac(Ce),Nt,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ma.upload(F,ac(Ce),Nt,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&at.setValue(F,"center",G.center),at.setValue(F,"modelViewMatrix",G.modelViewMatrix),at.setValue(F,"normalMatrix",G.normalMatrix),at.setValue(F,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){const gt=H.uniformsGroups;for(let Rt=0,Dn=gt.length;Rt<Dn;Rt++){const cc=gt[Rt];Se.update(cc,Vt),Se.bind(cc,Vt)}}return Vt}function Wd(b,O){b.ambientLightColor.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Xd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(b,O,X){const H=Be.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=O,Be.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const X=Be.get(b);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,X=0){Z=b,V=O,z=X;let H=null,G=!1,ge=!1;if(b){const xe=Be.get(b);if(xe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),re.copy(b.viewport),_e.copy(b.scissor),Ie=b.scissorTest,he.viewport(re),he.scissor(_e),he.setScissorTest(Ie),W=-1;return}else if(xe.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(xe.__hasExternalTextures)We.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ge=b.depthTexture;if(xe.__boundDepthTexture!==Ge){if(Ge!==null&&Be.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}const be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);const Fe=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?H=Fe[O][X]:H=Fe[O],G=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?H=Be.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[X]:H=Fe,re.copy(b.viewport),_e.copy(b.scissor),Ie=b.scissorTest}else re.copy(Q).multiplyScalar(pe).round(),_e.copy(Me).multiplyScalar(pe).round(),Ie=ze;if(X!==0&&(H=C),he.bindFramebuffer(F.FRAMEBUFFER,H)&&he.drawBuffers(b,H),he.viewport(re),he.scissor(_e),he.setScissorTest(Ie),G){const xe=Be.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,X)}else if(ge){const xe=O;for(let be=0;be<b.textures.length;be++){const Fe=Be.get(b.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,Fe.__webglTexture,X,xe)}}else if(b!==null&&X!==0){const xe=Be.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,X)}W=-1};function lc(b){const O=Be.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=ft.textureFormatReadable(b.format),O.__typeReadable=ft.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,X,H,G,ge,Re,xe=0){if(!(b&&b.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re]),Array.isArray(be)&&(be=be[0]),be){const Fe=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,be);try{const Ge=b.textures[xe],nt=Ge.format,Le=Ge.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);const et=lc(Ge);if(et.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-H&&X>=0&&X<=b.height-G&&F.readPixels(O,X,H,G,oe.convert(nt),oe.convert(Le),ge)}finally{he.bindFramebuffer(F.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,O,X,H,G,ge,Re,xe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re]),Array.isArray(be)&&(be=be[0]),be)if(O>=0&&O<=b.width-H&&X>=0&&X<=b.height-G){const Fe=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,be);const Ge=b.textures[xe],nt=Ge.format,Le=Ge.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);const et=lc(Ge);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),F.readPixels(O,X,H,G,oe.convert(nt),oe.convert(Le),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(F.READ_FRAMEBUFFER,Fe);const mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nf(F,mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(St),F.deleteSync(mt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,X=0){const H=Math.pow(2,-X),G=Math.floor(b.image.width*H),ge=Math.floor(b.image.height*H),Re=O!==null?O.x:0,xe=O!==null?O.y:0;We.setTexture2D(b,0),he.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Re,xe,G,ge),he.unbindTexture()},this.copyTextureToTexture=function(b,O,X=null,H=null,G=0,ge=0){let Re,xe,be,Fe,Ge,nt,Le,et,St;const mt=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(X!==null)Re=X.max.x-X.min.x,xe=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Fe=X.min.x,Ge=X.min.y,nt=X.isBox3?X.min.z:0;else{const at=Math.pow(2,-G);Re=Math.floor(b.width*at),xe=Math.floor(b.height*at),b.isDataArrayTexture?be=mt.depth:b.isData3DTexture?be=Math.floor(mt.depth*at):be=1,Fe=0,Ge=0,nt=0}H!==null?(Le=H.x,et=H.y,St=H.z):(Le=0,et=0,St=0);const pt=oe.convert(O.format),Gt=oe.convert(O.type);let Ce;O.isData3DTexture?(We.setTexture3D(O,0),Ce=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),Ce=F.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),Ce=F.TEXTURE_2D),he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const qt=he.getParameter(F.UNPACK_ROW_LENGTH),ct=he.getParameter(F.UNPACK_IMAGE_HEIGHT),Pi=he.getParameter(F.UNPACK_SKIP_PIXELS),Vt=he.getParameter(F.UNPACK_SKIP_ROWS),Cr=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Fe),he.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),he.pixelStorei(F.UNPACK_SKIP_IMAGES,nt);const ui=b.isDataArrayTexture||b.isData3DTexture,Li=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const at=Be.get(b),Nt=Be.get(O),Sn=Be.get(at.__renderTarget),gt=Be.get(Nt.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,Sn.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Rt=0;Rt<be;Rt++)ui&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,G,nt+Rt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(O).__webglTexture,ge,St+Rt)),F.blitFramebuffer(Fe,Ge,Fe+Re,Ge+xe,Le,et,Le+Re,et+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Be.has(b)){const at=Be.get(b),Nt=Be.get(O);he.bindFramebuffer(F.READ_FRAMEBUFFER,D),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Sn=0;Sn<be;Sn++)ui?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,G,nt+Sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,G),Li?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.__webglTexture,ge,St+Sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,ge),G!==0?F.blitFramebuffer(Fe,Ge,Fe+Re,Ge+xe,Le,et,Le+Re,et+xe,F.COLOR_BUFFER_BIT,F.NEAREST):Li?F.copyTexSubImage3D(Ce,ge,Le,et,St+Sn,Fe,Ge,Re,xe):F.copyTexSubImage2D(Ce,ge,Le,et,Fe,Ge,Re,xe);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Li?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ce,ge,Le,et,St,Re,xe,be,pt,Gt,mt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,ge,Le,et,St,mt.width,mt.height,be,pt,mt.data):F.texSubImage3D(Ce,ge,Le,et,St,Re,xe,be,pt,Gt,mt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ge,Le,et,Re,xe,pt,Gt,mt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ge,Le,et,mt.width,mt.height,pt,mt.data):F.texSubImage2D(F.TEXTURE_2D,ge,Le,et,Re,xe,pt,Gt,mt);he.pixelStorei(F.UNPACK_ROW_LENGTH,qt),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Pi),he.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),he.pixelStorei(F.UNPACK_SKIP_IMAGES,Cr),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Ce),he.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),he.unbindTexture()},this.resetState=function(){V=0,z=0,Z=null,he.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const lv=120,cv=200,hv=350,uv=6,xs=(i,e)=>i===e||!!i&&!!e&&i.kind===e.kind&&(i.kind==="key"?i.midi===e.midi:i.id===e.id&&(i.kind!=="option"||i.index===e.index));class dv{constructor(e){this.d=e;const{canvas:t}=e,{signal:n}=this.abort;t.addEventListener("pointerdown",s=>this.down(s),{signal:n}),t.addEventListener("pointermove",s=>this.moveTo(s),{signal:n}),t.addEventListener("pointerup",s=>this.up(s,!0),{signal:n}),t.addEventListener("pointercancel",s=>this.up(s,!1),{signal:n}),t.addEventListener("lostpointercapture",s=>this.up(s,!1),{signal:n}),t.addEventListener("pointerleave",()=>this.leave(),{signal:n}),t.addEventListener("wheel",s=>this.wheel(s),{passive:!1,signal:n}),t.addEventListener("contextmenu",s=>s.preventDefault(),{signal:n}),window.addEventListener("blur",()=>this.cancelAll(),{signal:n})}hover=null;active=null;pointers=new Map;raycaster=new ju;abort=new AbortController;mouse=null;hoverStale=!1;lastTap=null;scroll=null;scrollEnd=null;updateHover(e){if(!this.hoverStale&&!e)return;this.hoverStale=!1;const t=this.mouse&&this.pointers.size===0?this.hit(this.mouse.x,this.mouse.y):null;xs(t,this.hover)||this.d.hw.setHover(t),this.hover=t,this.paintCursor()}cancelAll(){for(const e of[...this.pointers.keys()])this.finish(e,!1);this.endScroll(),this.leave()}dispose(){this.cancelAll(),this.abort.abort()}hit(e,t){return this.d.hw.hitTest(this.d.rig.rayAt(e,t,this.raycaster))}controlOf(e){return e.kind==="key"?void 0:this.d.ui.controls.get(e.id)}get playing(){return[...this.pointers.values()].some(e=>e.gesture.kind==="part")}down(e){if(this.pointers.has(e.pointerId)||e.button>2||e.button===1)return;const{canvas:t,rig:n}=this.d;try{t.setPointerCapture(e.pointerId)}catch{}e.pointerType==="mouse"&&(this.mouse={x:e.clientX,y:e.clientY});const s={x:e.clientX,y:e.clientY,travel:0,gesture:{kind:"idle"}};if(this.pointers.set(e.pointerId,s),this.hoverStale=!0,e.button===2||e.pointerType==="mouse"&&e.ctrlKey)s.gesture={kind:"pan"};else{const r=this.hit(e.clientX,e.clientY);if(r&&this.start(e,r)){s.gesture={kind:"part",target:r,inside:!0},n.stop();for(const a of this.pointers.values())a.gesture.kind!=="part"&&(a.gesture={kind:"idle"})}else!r&&!this.playing&&(s.gesture={kind:"rotate"})}this.paintCursor(),this.d.wake()}start(e,t){const{ui:n,hw:s}=this.d;if(t.kind==="key")return n.keyboard.press(e.pointerId,t.midi,Yd(t.depth)),!0;for(const a of this.pointers.values())if(a.gesture.kind==="part"&&xs(a.gesture.target,t))return!1;const r=this.controlOf(t);return r?(this.endScroll(),r.kind==="knob"&&(r.endNudge(),n.display.show(r.label,r.text())),s.setPressed(t,!0),this.active={target:t,touch:e.pointerType==="touch"},!0):!1}moveTo(e){e.pointerType==="mouse"&&(this.mouse={x:e.clientX,y:e.clientY}),this.hoverStale=!0,this.d.wake();const t=this.pointers.get(e.pointerId);if(!t)return;const n=e.clientX-t.x,s=e.clientY-t.y;t.travel+=Math.abs(n)+Math.abs(s);const r=t.gesture;if(r.kind==="part")this.drag(e,r,s);else if(r.kind==="pan")this.d.rig.pan(n,s);else if(r.kind==="rotate"){const a=[...this.pointers.values()].find(o=>o!==t&&o.gesture.kind==="rotate");if(!a)this.d.rig.rotate(n,s);else{const o=Math.hypot(t.x-a.x,t.y-a.y),l=Math.hypot(e.clientX-a.x,e.clientY-a.y);this.d.rig.pan(n/2,s/2),o>1&&l>1&&this.d.rig.zoom(o/l,(e.clientX+a.x)/2,(e.clientY+a.y)/2)}}t.x=e.clientX,t.y=e.clientY}drag(e,t,n){const{target:s}=t;if(s.kind==="key"){const a=e.getCoalescedEvents?.()??[];for(const o of a.length>0?a:[e]){const l=this.hit(o.clientX,o.clientY);this.d.ui.keyboard.move(e.pointerId,l?.kind==="key"?l.midi:-1)}return}const r=this.controlOf(s);if(r.kind==="knob")r.nudge(qd(n,e.shiftKey));else if(r.kind==="wheel")r.nudge(-n/lv*(r.bipolar?2:1));else{const a=xs(this.hit(e.clientX,e.clientY),s);a!==t.inside&&this.d.hw.setPressed(s,a),t.inside=a}}up(e,t){const n=this.pointers.get(e.pointerId);n&&(this.finish(e.pointerId,t),t&&this.tap(e,n))}finish(e,t){const n=this.pointers.get(e);if(this.pointers.delete(e),this.hoverStale=!0,this.d.wake(),n.gesture.kind==="part"){const{target:s,inside:r}=n.gesture;if(s.kind==="key")this.d.ui.keyboard.release(e);else{this.d.hw.setPressed(s,!1),xs(this.active?.target??null,s)&&(this.active=null);const a=this.controlOf(s);a.kind==="knob"?a.endNudge():a.kind==="wheel"?a.release():t&&r&&(a.kind==="button"?a.press():s.kind==="option"&&a.pick(s.index))}}this.paintCursor()}tap(e,t){const n=t.gesture;if(t.travel>uv||n.kind!=="rotate"&&!(n.kind==="part"&&n.target.kind==="knob")){this.lastTap=null;return}const s=n.kind==="part"?n.target:null,r=this.lastTap;if(this.lastTap={target:s,time:e.timeStamp,x:e.clientX,y:e.clientY},!r||e.timeStamp-r.time>hv||!xs(r.target,s)||Math.hypot(e.clientX-r.x,e.clientY-r.y)>24)return;if(this.lastTap=null,!s)return this.d.onHome();const a=this.controlOf(s);a?.kind==="knob"&&a.reset()}leave(){this.mouse=null,this.hoverStale=!0,this.d.wake()}wheel(e){e.preventDefault();const{rig:t}=this.d,n=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:1,s=l=>{this.playing||t.zoom(Math.exp((e.deltaY||e.deltaX)*n*l),e.clientX,e.clientY)};if(e.ctrlKey)return s(.01);const r=!this.scroll||e.timeStamp-this.scroll.time>cv;this.scroll={target:r?this.hit(e.clientX,e.clientY):this.scroll.target,time:e.timeStamp};const{target:a}=this.scroll,o=a?this.controlOf(a):void 0;if(o?.kind!=="knob"&&o?.kind!=="wheel")return s(.0012);hc(e)&&(t.stop(),this.scrollEnd&&this.scrollEnd.control!==o&&this.endScroll(),o.kind==="knob"?o.nudge(Zd(e)):o.nudge(hc(e)*.05),clearTimeout(this.scrollEnd?.timer),this.scrollEnd={control:o,timer:window.setTimeout(()=>this.endScroll(),250)})}endScroll(){if(!this.scrollEnd)return;const{control:e,timer:t}=this.scrollEnd;clearTimeout(t),this.scrollEnd=null,![...this.pointers.values()].some(s=>s.gesture.kind==="part"&&this.controlOf(s.gesture.target)===e)&&(e.kind==="knob"?e.endNudge():e.kind==="wheel"&&e.release())}paintCursor(){let e="grab";const t=this.active?.target??this.hover,n=[...this.pointers.values()].find(r=>r.gesture.kind!=="idle")?.gesture.kind;n==="rotate"||n==="pan"?e="grabbing":n==="part"&&!this.active?e="pointer":t&&(e=t.kind==="knob"||t.kind==="wheel"?"ns-resize":"pointer");const{style:s}=this.d.canvas;s.cursor!==e&&(s.cursor=e)}}const Ct={innerW:62,woodT:2.2,totalW:66.4,footH:.8,frontZ:20.6,backZ:-18.6},Kt={x:0,w:62,h:24.2,tiltDeg:14,thickness:.3,frontEdgeY:7.2,frontEdgeZ:5.2,originY:7.2+24.2/2*Math.sin(14*Math.PI/180),originZ:5.2-24.2/2*Math.cos(14*Math.PI/180)},ke={low:48,count:37,x0:-21.7,pitch:2.35,whiteW:2.25,whiteTopY:5.8,whiteH:2,backZ:6.2,frontZ:19.6,blackW:1.3,blackTopW:1,blackLen:8.6,blackH:1.1,pivotY:4.8,pivotZ:0,whitePressDeg:2.4,blackPressDeg:2.8},fv={1:-.18,3:.18,6:-.24,8:0,10:.24},Si={y:7.22,z:5.72,w:.8,d:.24,h:.06},xo={r:.16,whiteZ:17.4,blackZ:13.6},xl={size:.62,z:18.5,color:"#6f6a60"},_n={x:-26.4,y:6,z:13.4,w:9.2,d:14.4},Ot={wheelPitch:{x:-28.4,z:12.6,label:"PITCH",labelZ:17.4},wheelMod:{x:-24.6,z:12.6,label:"MOD",labelZ:17.4},radius:3.4,width:1.5,axisY:3.8,slotW:1.9,slotLen:6.4,throwDeg:45,labelSize:.55},$t={knob:{sm:{r:.78,h:1.1},md:{r:.95,h:1.25},lg:{r:1.3,h:1.25},tickIn:.14,tickOut:.32,tickW:.05,sweepDeg:270,hitScale:1.3},button:{w:1.1,d:.6,h:.38,press:.16,ledW:.5,ledD:.13,ledDy:.13,hitW:1.5,hitD:1.35,hitDy:-.225},buttonLg:{w:2.6,d:.95,h:.42,press:.16,ledW:1.2,ledD:.14,ledDy:.22,hitW:3.6,hitD:1.9,hitDy:-.35},bezel:{r:.24,h:.03},pad:{h:.45,press:.14,radius:.16,ledW:2.2,ledD:.16,ledDy:.45,nameW:4.1},selectLed:{r:.14}},pv=[{id:"header",title:"",x:0,y:9.95,w:61,h:3.5},{id:"voice",title:"VOICE",x:-23.613,y:5.775,w:13.775,h:4.45},{id:"osc1",title:"OSCILLATOR 1",x:-9.438,y:5.775,w:14.175,h:4.45},{id:"osc2",title:"OSCILLATOR 2",x:7.038,y:5.775,w:18.375,h:4.45},{id:"mixer",title:"MIXER",x:23.462,y:5.775,w:14.075,h:4.45},{id:"lpf",title:"LOW-PASS FILTER",x:-20.988,y:1.125,w:19.025,h:4.45},{id:"hpf",title:"HIGH-PASS FILTER",x:-5.563,y:1.125,w:11.425,h:4.45},{id:"filterEnv",title:"FILTER ENVELOPE",x:7.063,y:1.125,w:13.425,h:4.45},{id:"ampEnv",title:"AMPLIFIER ENVELOPE",x:22.237,y:1.125,w:16.525,h:4.45},{id:"lfo",title:"LFO",x:-19.833,y:-3.85,w:21.333,h:5.1},{id:"polyMod",title:"POLY MOD",x:-2.1,y:-3.85,w:13.733,h:5.1},{id:"chord",title:"CHORD",x:17.733,y:-3.85,w:25.533,h:5.1},{id:"effects",title:"EFFECTS",x:-13.25,y:-9.15,w:34.5,h:5.1},{id:"arp",title:"ARPEGGIATOR",x:17.35,y:-9.15,w:26.3,h:5.1}],dd={display:{section:"header",kind:"window",x:0,y:10.02,w:26,h:2.5},hold:{section:"header",kind:"button",x:21.2,y:10.2,color:"blue",momentary:!1,label:"HOLD"},master:{section:"header",kind:"knob",x:26.6,y:10.04,size:"lg",ticks:11,label:"MASTER"},unison:{section:"voice",kind:"button",x:-28.313,y:6.55,color:"blue",momentary:!1,label:"UNISON"},glideOn:{section:"voice",kind:"button",x:-28.313,y:4.95,color:"blue",momentary:!1,label:"GLIDE"},unisonDetune:{section:"voice",kind:"knob",x:-25.113,y:5.45,size:"sm",ticks:11,label:"DETUNE"},glideRate:{section:"voice",kind:"knob",x:-22.212,y:5.45,size:"sm",ticks:11,label:"GLIDE"},slop:{section:"voice",kind:"knob",x:-19.313,y:5.45,size:"sm",ticks:11,label:"SLOP"},osc1Freq:{section:"osc1",kind:"knob",x:-14.238,y:5.45,size:"md",ticks:11,label:"FREQ"},osc1Shape:{section:"osc1",kind:"knob",x:-11.038,y:5.45,size:"md",ticks:11,label:"SHAPE"},osc1Pw:{section:"osc1",kind:"knob",x:-7.837,y:5.45,size:"md",ticks:11,label:"PULSE W"},osc1Sync:{section:"osc1",kind:"button",x:-4.738,y:5.75,color:"blue",momentary:!1,label:"SYNC"},osc2Freq:{section:"osc2",kind:"knob",x:.137,y:5.45,size:"md",ticks:11,label:"FREQ"},osc2Fine:{section:"osc2",kind:"knob",x:3.337,y:5.45,size:"md",ticks:11,label:"FINE"},osc2Shape:{section:"osc2",kind:"knob",x:6.538,y:5.45,size:"md",ticks:11,label:"SHAPE"},osc2Pw:{section:"osc2",kind:"knob",x:9.737,y:5.45,size:"md",ticks:11,label:"PULSE W"},osc2LowFreq:{section:"osc2",kind:"button",x:13.438,y:6.55,color:"blue",momentary:!1,label:"LOW FREQ"},osc2KeyTrack:{section:"osc2",kind:"button",x:13.438,y:4.95,color:"blue",momentary:!1,label:"KEY TRACK"},mixOsc1:{section:"mixer",kind:"knob",x:18.712,y:5.45,size:"md",ticks:11,label:"OSC 1"},mixOsc2:{section:"mixer",kind:"knob",x:21.813,y:5.45,size:"md",ticks:11,label:"OSC 2"},mixSub:{section:"mixer",kind:"knob",x:24.913,y:5.45,size:"md",ticks:11,label:"SUB OSC"},mixNoise:{section:"mixer",kind:"knob",x:28.013,y:5.45,size:"md",ticks:11,label:"NOISE"},lpfCutoff:{section:"lpf",kind:"knob",x:-27.988,y:.8,size:"lg",ticks:11,label:"CUTOFF"},lpfRes:{section:"lpf",kind:"knob",x:-24.288,y:.8,size:"md",ticks:11,label:"RESONANCE"},lpfEnvAmt:{section:"lpf",kind:"knob",x:-20.887,y:.8,size:"md",ticks:11,label:"ENV AMT"},lpfVelocity:{section:"lpf",kind:"button",x:-17.587,y:1.1,color:"blue",momentary:!1,label:"VELOCITY"},lpfKeyTrack:{section:"lpf",kind:"select",x:-15.387,y:2.1,label:"KEY AMT",options:[{value:"off",text:"OFF",x:-15.227,y:1.36,hit:{x:-13.988,y:1.36,w:2.8,h:.7}},{value:"half",text:"HALF",x:-15.227,y:.66,hit:{x:-13.988,y:.66,w:2.8,h:.7}},{value:"full",text:"FULL",x:-15.227,y:-.04,hit:{x:-13.988,y:-.04,w:2.8,h:.7}}]},hpfCutoff:{section:"hpf",kind:"knob",x:-8.963,y:.8,size:"md",ticks:11,label:"CUTOFF"},hpfRes:{section:"hpf",kind:"knob",x:-5.563,y:.8,size:"md",ticks:11,label:"RESONANCE"},hpfEnvAmt:{section:"hpf",kind:"knob",x:-2.163,y:.8,size:"md",ticks:11,label:"ENV AMT"},fAttack:{section:"filterEnv",kind:"knob",x:2.563,y:.8,size:"md",ticks:11,label:"ATTACK"},fDecay:{section:"filterEnv",kind:"knob",x:5.563,y:.8,size:"md",ticks:11,label:"DECAY"},fSustain:{section:"filterEnv",kind:"knob",x:8.563,y:.8,size:"md",ticks:11,label:"SUSTAIN"},fRelease:{section:"filterEnv",kind:"knob",x:11.563,y:.8,size:"md",ticks:11,label:"RELEASE"},aAttack:{section:"ampEnv",kind:"knob",x:16.188,y:.8,size:"md",ticks:11,label:"ATTACK"},aDecay:{section:"ampEnv",kind:"knob",x:19.188,y:.8,size:"md",ticks:11,label:"DECAY"},aSustain:{section:"ampEnv",kind:"knob",x:22.188,y:.8,size:"md",ticks:11,label:"SUSTAIN"},aRelease:{section:"ampEnv",kind:"knob",x:25.188,y:.8,size:"md",ticks:11,label:"RELEASE"},aVelocity:{section:"ampEnv",kind:"button",x:28.087,y:1.1,color:"blue",momentary:!1,label:"VELOCITY"},lfoFreq:{section:"lfo",kind:"knob",x:-28.433,y:-4.05,size:"md",ticks:11,label:"FREQUENCY"},lfoAmt:{section:"lfo",kind:"knob",x:-25.133,y:-4.05,size:"md",ticks:11,label:"INIT AMT"},lfoShape:{section:"lfo",kind:"select",x:-23.333,y:-2.5,label:"SHAPE",options:[{value:"tri",text:"TRI",x:-23.173,y:-3.24,hit:{x:-21.833,y:-3.24,w:3,h:.7}},{value:"revsaw",text:"REV SAW",x:-23.173,y:-3.94,hit:{x:-21.833,y:-3.94,w:3,h:.7}},{value:"saw",text:"SAW",x:-23.173,y:-4.64,hit:{x:-21.833,y:-4.64,w:3,h:.7}},{value:"square",text:"SQUARE",x:-23.173,y:-5.34,hit:{x:-21.833,y:-5.34,w:3,h:.7}},{value:"random",text:"RANDOM",x:-23.173,y:-6.04,hit:{x:-21.833,y:-6.04,w:3,h:.7}}]},lfoOsc1:{section:"lfo",kind:"button",x:-18.233,y:-3.35,color:"blue",momentary:!1,label:"OSC1 FREQ"},lfoOsc2:{section:"lfo",kind:"button",x:-14.833,y:-3.35,color:"blue",momentary:!1,label:"OSC2 FREQ"},lfoPw:{section:"lfo",kind:"button",x:-11.433,y:-3.35,color:"blue",momentary:!1,label:"PULSE W"},lfoLpf:{section:"lfo",kind:"button",x:-18.233,y:-5.05,color:"blue",momentary:!1,label:"LOW-PASS"},lfoHpf:{section:"lfo",kind:"button",x:-14.833,y:-5.05,color:"blue",momentary:!1,label:"HIGH-PASS"},lfoAmp:{section:"lfo",kind:"button",x:-11.433,y:-5.05,color:"blue",momentary:!1,label:"AMP"},pmFEnvAmt:{section:"polyMod",kind:"knob",x:-7.2,y:-4.05,size:"md",ticks:11,label:"FILT ENV"},pmOsc2Amt:{section:"polyMod",kind:"knob",x:-4.4,y:-4.05,size:"md",ticks:11,label:"OSC 2"},pmOsc1Freq:{section:"polyMod",kind:"button",x:-1.2,y:-3.35,color:"blue",momentary:!1,label:"OSC1 FREQ"},pmOsc1Shape:{section:"polyMod",kind:"button",x:2.5,y:-3.35,color:"blue",momentary:!1,label:"OSC1 SHAPE"},pmLpf:{section:"polyMod",kind:"button",x:-1.2,y:-5.05,color:"blue",momentary:!1,label:"LOW-PASS"},pmHpf:{section:"polyMod",kind:"button",x:2.5,y:-5.05,color:"blue",momentary:!1,label:"HIGH-PASS"},chordOn:{section:"chord",kind:"button",x:7.233,y:-3.75,color:"blue",momentary:!1,label:"CHORD ON"},chordType:{section:"chord",kind:"select",x:9.833,y:-2.65,label:"TYPE",options:[{value:"scale",text:"SCALE",x:9.993,y:-3.39,hit:{x:11.533,y:-3.39,w:3.4,h:1.15}},{value:"maj",text:"MAJ",x:13.493,y:-3.39,hit:{x:15.033,y:-3.39,w:3.4,h:1.15}},{value:"min",text:"MIN",x:16.993,y:-3.39,hit:{x:18.533,y:-3.39,w:3.4,h:1.15}},{value:"7th",text:"7TH",x:20.493,y:-3.39,hit:{x:22.033,y:-3.39,w:3.4,h:1.15}},{value:"maj7",text:"MAJ7",x:9.993,y:-4.54,hit:{x:11.533,y:-4.54,w:3.4,h:1.15}},{value:"min7",text:"MIN7",x:13.493,y:-4.54,hit:{x:15.033,y:-4.54,w:3.4,h:1.15}},{value:"sus4",text:"SUS4",x:16.993,y:-4.54,hit:{x:18.533,y:-4.54,w:3.4,h:1.15}},{value:"add9",text:"ADD9",x:20.493,y:-4.54,hit:{x:22.033,y:-4.54,w:3.4,h:1.15}}]},chordInv:{section:"chord",kind:"knob",x:27.033,y:-4.05,size:"md",ticks:4,label:"INVERSION"},fxOn:{section:"effects",kind:"button",x:-29.4,y:-9.05,color:"blue",momentary:!1,label:"ON"},distortion:{section:"effects",kind:"knob",x:-27.1,y:-9.35,size:"md",ticks:11,label:"DISTORTION"},fx1Type:{section:"effects",kind:"select",x:-25.15,y:-7.8,label:"FX 1",options:[{value:"off",text:"OFF",x:-24.99,y:-8.54,hit:{x:-23.625,y:-8.54,w:3.05,h:.7}},{value:"bbd",text:"BBD DLY",x:-21.84,y:-8.54,hit:{x:-20.475,y:-8.54,w:3.05,h:.7}},{value:"ddl",text:"DIG DLY",x:-24.99,y:-9.24,hit:{x:-23.625,y:-9.24,w:3.05,h:.7}},{value:"chorus",text:"CHORUS",x:-21.84,y:-9.24,hit:{x:-20.475,y:-9.24,w:3.05,h:.7}},{value:"phaser",text:"PHASER",x:-24.99,y:-9.94,hit:{x:-23.625,y:-9.94,w:3.05,h:.7}},{value:"ringmod",text:"RING MOD",x:-21.84,y:-9.94,hit:{x:-20.475,y:-9.94,w:3.05,h:.7}},{value:"hall",text:"HALL",x:-24.99,y:-10.64,hit:{x:-23.625,y:-10.64,w:3.05,h:.7}},{value:"room",text:"ROOM",x:-21.84,y:-10.64,hit:{x:-20.475,y:-10.64,w:3.05,h:.7}},{value:"plate",text:"PLATE",x:-24.99,y:-11.34,hit:{x:-23.625,y:-11.34,w:3.05,h:.7}},{value:"spring",text:"SPRING",x:-21.84,y:-11.34,hit:{x:-20.475,y:-11.34,w:3.05,h:.7}}]},fx1Mix:{section:"effects",kind:"knob",x:-17.55,y:-9.35,size:"sm",ticks:11,label:"MIX"},fx1P1:{section:"effects",kind:"knob",x:-14.87,y:-9.35,size:"sm",ticks:11,label:"PARAM 1"},fx1P2:{section:"effects",kind:"knob",x:-12.19,y:-9.35,size:"sm",ticks:11,label:"PARAM 2"},fx2Type:{section:"effects",kind:"select",x:-10.45,y:-7.8,label:"FX 2",options:[{value:"off",text:"OFF",x:-10.29,y:-8.54,hit:{x:-8.925,y:-8.54,w:3.05,h:.7}},{value:"bbd",text:"BBD DLY",x:-7.14,y:-8.54,hit:{x:-5.775,y:-8.54,w:3.05,h:.7}},{value:"ddl",text:"DIG DLY",x:-10.29,y:-9.24,hit:{x:-8.925,y:-9.24,w:3.05,h:.7}},{value:"chorus",text:"CHORUS",x:-7.14,y:-9.24,hit:{x:-5.775,y:-9.24,w:3.05,h:.7}},{value:"phaser",text:"PHASER",x:-10.29,y:-9.94,hit:{x:-8.925,y:-9.94,w:3.05,h:.7}},{value:"ringmod",text:"RING MOD",x:-7.14,y:-9.94,hit:{x:-5.775,y:-9.94,w:3.05,h:.7}},{value:"hall",text:"HALL",x:-10.29,y:-10.64,hit:{x:-8.925,y:-10.64,w:3.05,h:.7}},{value:"room",text:"ROOM",x:-7.14,y:-10.64,hit:{x:-5.775,y:-10.64,w:3.05,h:.7}},{value:"plate",text:"PLATE",x:-10.29,y:-11.34,hit:{x:-8.925,y:-11.34,w:3.05,h:.7}},{value:"spring",text:"SPRING",x:-7.14,y:-11.34,hit:{x:-5.775,y:-11.34,w:3.05,h:.7}}]},fx2Mix:{section:"effects",kind:"knob",x:-2.85,y:-9.35,size:"sm",ticks:11,label:"MIX"},fx2P1:{section:"effects",kind:"knob",x:-.17,y:-9.35,size:"sm",ticks:11,label:"PARAM 1"},fx2P2:{section:"effects",kind:"knob",x:2.51,y:-9.35,size:"sm",ticks:11,label:"PARAM 2"},arpOn:{section:"arp",kind:"button",x:6.1,y:-9.05,color:"blue",momentary:!1,label:"ARP ON"},arpMode:{section:"arp",kind:"select",x:8.5,y:-7.8,label:"MODE",options:[{value:"up",text:"UP",x:8.66,y:-8.54,hit:{x:10.25,y:-8.54,w:3.5,h:.7}},{value:"down",text:"DOWN",x:8.66,y:-9.24,hit:{x:10.25,y:-9.24,w:3.5,h:.7}},{value:"updown",text:"UP+DOWN",x:8.66,y:-9.94,hit:{x:10.25,y:-9.94,w:3.5,h:.7}},{value:"random",text:"RANDOM",x:8.66,y:-10.64,hit:{x:10.25,y:-10.64,w:3.5,h:.7}},{value:"assign",text:"ASSIGN",x:8.66,y:-11.34,hit:{x:10.25,y:-11.34,w:3.5,h:.7}}]},arpRange:{section:"arp",kind:"select",x:13.2,y:-7.8,label:"RANGE",options:[{value:1,text:"1 OCT",x:13.36,y:-8.54,hit:{x:14.6,y:-8.54,w:2.8,h:.7}},{value:2,text:"2 OCT",x:13.36,y:-9.24,hit:{x:14.6,y:-9.24,w:2.8,h:.7}},{value:3,text:"3 OCT",x:13.36,y:-9.94,hit:{x:14.6,y:-9.94,w:2.8,h:.7}}]},bpm:{section:"arp",kind:"knob",x:18.9,y:-9.35,size:"md",ticks:11,label:"BPM"},timeDiv:{section:"arp",kind:"select",x:22.5,y:-7.8,label:"TIME",options:[{value:"1/4",text:"1/4",x:22.66,y:-8.54,hit:{x:23.95,y:-8.54,w:2.9,h:.7}},{value:"1/8",text:"1/8",x:25.66,y:-8.54,hit:{x:26.95,y:-8.54,w:2.9,h:.7}},{value:"1/8T",text:"1/8T",x:22.66,y:-9.24,hit:{x:23.95,y:-9.24,w:2.9,h:.7}},{value:"1/16",text:"1/16",x:25.66,y:-9.24,hit:{x:26.95,y:-9.24,w:2.9,h:.7}},{value:"1/16T",text:"1/16T",x:22.66,y:-9.94,hit:{x:23.95,y:-9.94,w:2.9,h:.7}},{value:"1/32",text:"1/32",x:25.66,y:-9.94,hit:{x:26.95,y:-9.94,w:2.9,h:.7}}]}},mv=[{text:Pa,x:-29.9,y:10.5,size:1.75,weight:700,track:.06,align:"left",color:"cream"},{text:"SIX-VOICE POLYSYNTH",x:-29.85,y:9.05,size:.545,weight:600,track:.12,align:"left",color:"creamDim"},{text:"POWER",x:16.6,y:8.44,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"HOLD",x:21.2,y:9.56,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"MASTER",x:26.6,y:8.44,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"VOICE",x:-30.15,y:7.6,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"UNISON",x:-28.313,y:5.91,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"GLIDE",x:-28.313,y:4.31,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DETUNE",x:-25.113,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"GLIDE",x:-22.212,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SLOP",x:-19.313,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSCILLATOR 1",x:-16.175,y:7.6,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"FREQ",x:-14.238,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SHAPE",x:-11.038,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PULSE W",x:-7.837,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SYNC",x:-4.738,y:5.11,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSCILLATOR 2",x:-1.8,y:7.6,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"FREQ",x:.137,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"FINE",x:3.337,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SHAPE",x:6.538,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PULSE W",x:9.737,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LOW FREQ",x:13.438,y:5.91,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"KEY TRACK",x:13.438,y:4.31,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"MIXER",x:16.775,y:7.6,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"OSC 1",x:18.712,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSC 2",x:21.813,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SUB OSC",x:24.913,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"NOISE",x:28.013,y:4.02,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LOW-PASS FILTER",x:-30.15,y:2.95,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"CUTOFF",x:-27.988,y:-.8,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"RESONANCE",x:-24.288,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"ENV AMT",x:-20.887,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"VELOCITY",x:-17.587,y:.46,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"KEY AMT",x:-15.387,y:2.1,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"OFF",x:-14.907,y:1.36,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"HALF",x:-14.907,y:.66,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"FULL",x:-14.907,y:-.04,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"HIGH-PASS FILTER",x:-10.925,y:2.95,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"CUTOFF",x:-8.963,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"RESONANCE",x:-5.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"ENV AMT",x:-2.163,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"FILTER ENVELOPE",x:.7,y:2.95,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"ATTACK",x:2.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DECAY",x:5.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SUSTAIN",x:8.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"RELEASE",x:11.563,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"AMPLIFIER ENVELOPE",x:14.325,y:2.95,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"ATTACK",x:16.188,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DECAY",x:19.188,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SUSTAIN",x:22.188,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"RELEASE",x:25.188,y:-.63,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"VELOCITY",x:28.087,y:.46,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LFO",x:-30.15,y:-1.7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"FREQUENCY",x:-28.433,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"INIT AMT",x:-25.133,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"SHAPE",x:-23.333,y:-2.5,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"TRI",x:-22.853,y:-3.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"REV SAW",x:-22.853,y:-3.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SAW",x:-22.853,y:-4.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SQUARE",x:-22.853,y:-5.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RANDOM",x:-22.853,y:-6.04,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"DESTINATION",x:-14.783,y:-2.5,size:.545,weight:600,track:.08,align:"center",color:"creamDim"},{text:"OSC1 FREQ",x:-18.233,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSC2 FREQ",x:-14.833,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PULSE W",x:-11.433,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LOW-PASS",x:-18.233,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"HIGH-PASS",x:-14.833,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"AMP",x:-11.433,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"POLY MOD",x:-8.617,y:-1.7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"FILT ENV",x:-7.2,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSC 2",x:-4.4,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DESTINATION",x:.75,y:-2.5,size:.545,weight:600,track:.08,align:"center",color:"creamDim"},{text:"OSC1 FREQ",x:-1.2,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"OSC1 SHAPE",x:2.5,y:-3.99,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"LOW-PASS",x:-1.2,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"HIGH-PASS",x:2.5,y:-5.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"CHORD",x:5.317,y:-1.7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"CHORD ON",x:7.233,y:-4.39,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"TYPE",x:9.833,y:-2.65,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"SCALE",x:10.313,y:-3.39,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MAJ",x:13.813,y:-3.39,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MIN",x:17.313,y:-3.39,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"7TH",x:20.813,y:-3.39,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MAJ7",x:10.313,y:-4.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MIN7",x:13.813,y:-4.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SUS4",x:17.313,y:-4.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"ADD9",x:20.813,y:-4.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"INVERSION",x:27.033,y:-5.55,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"EFFECTS",x:-30.15,y:-7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"ON",x:-29.4,y:-9.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"DISTORTION",x:-27.1,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"FX 1",x:-25.15,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"OFF",x:-24.67,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"BBD DLY",x:-21.52,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"DIG DLY",x:-24.67,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"CHORUS",x:-21.52,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"PHASER",x:-24.67,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RING MOD",x:-21.52,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"HALL",x:-24.67,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"ROOM",x:-21.52,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"PLATE",x:-24.67,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SPRING",x:-21.52,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MIX",x:-17.55,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PARAM 1",x:-14.87,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PARAM 2",x:-12.19,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"FX 2",x:-10.45,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"OFF",x:-9.97,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"BBD DLY",x:-6.82,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"DIG DLY",x:-9.97,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"CHORUS",x:-6.82,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"PHASER",x:-9.97,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RING MOD",x:-6.82,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"HALL",x:-9.97,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"ROOM",x:-6.82,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"PLATE",x:-9.97,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"SPRING",x:-6.82,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"MIX",x:-2.85,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PARAM 1",x:-.17,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"PARAM 2",x:2.51,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"ARPEGGIATOR",x:4.55,y:-7,size:.545,weight:700,track:.1,align:"left",color:"creamDim"},{text:"ARP ON",x:6.1,y:-9.69,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"MODE",x:8.5,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"UP",x:8.98,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"DOWN",x:8.98,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"UP+DOWN",x:8.98,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RANDOM",x:8.98,y:-10.64,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"ASSIGN",x:8.98,y:-11.34,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"RANGE",x:13.2,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"1 OCT",x:13.68,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"2 OCT",x:13.68,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"3 OCT",x:13.68,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"BPM",x:18.9,y:-10.85,size:.545,weight:600,track:.02,align:"center",color:"cream"},{text:"TIME",x:22.5,y:-7.8,size:.545,weight:600,track:.08,align:"left",color:"creamDim"},{text:"1/4",x:22.98,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/8",x:25.98,y:-8.54,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/8T",x:22.98,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/16",x:25.98,y:-9.24,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/16T",x:22.98,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"},{text:"1/32",x:25.98,y:-9.94,size:.545,weight:600,track:0,align:"left",color:"cream"}],gv=[[-19.833,-2.5,-17.076,-2.5],[-12.491,-2.5,-9.733,-2.5],[-2.8,-2.5,-1.543,-2.5],[3.043,-2.5,4.3,-2.5]],it={id:"power",x:16.6,y:10.42,ringR:1.18,ringH:.14,gapR:.775,capR:.7,capH:.44,label:{text:"POWER",y:8.44,size:.545},plate:{x:16.6,y:8.7,w:7.2,h:6.6}},yh={id:"synth",panel:Kt,sections:pv,controls:dd,prints:mv,printLines:gv},Jt={x:4,w:58,h:12.4,tiltDeg:34,thickness:.3,frontEdgeY:7,frontEdgeZ:-25.5,originY:7+12.4/2*Math.sin(34*Math.PI/180),originZ:-25.5-12.4/2*Math.cos(34*Math.PI/180)},_l={id:"seq",panel:Jt,sections:[{id:"link",title:"",x:-26.75,y:0,w:3.5,h:11.6},{id:"steps",title:"",x:-5,y:1.8,w:39.6,h:8},{id:"slots",title:"",x:-5,y:-4.05,w:39.6,h:3.5},{id:"transport",title:"TRANSPORT",x:21.75,y:3.25,w:13.5,h:5.1},{id:"clock",title:"CLOCK",x:21.75,y:-2.65,w:13.5,h:6.3}],controls:{steps:{section:"steps",kind:"window",x:-5,y:1.15,w:39,h:6.2,cols:16,rows:4,padX:.2,padY:.2},seqSlot:{section:"slots",kind:"select",x:-24.6,y:-3.35,label:"PATTERN",pad:{w:3.85,h:1.6},options:[{value:"user",text:"USER",x:-22.422,y:-3.35,hit:{x:-22.422,y:-3.725,w:4.25,h:2.55}},{value:"bass",text:"RUBBER BASS",x:-18.067,y:-3.35,hit:{x:-18.067,y:-3.725,w:4.25,h:2.55}},{value:"stairs",text:"GLASS STAIRS",x:-13.711,y:-3.35,hit:{x:-13.711,y:-3.725,w:4.25,h:2.55}},{value:"pads",text:"SLOW TIDE",x:-9.356,y:-3.35,hit:{x:-9.356,y:-3.725,w:4.25,h:2.55}},{value:"pulse",text:"CITY PULSE",x:-5,y:-3.35,hit:{x:-5,y:-3.725,w:4.25,h:2.55}},{value:"lanes",text:"THREE LANES",x:-.644,y:-3.35,hit:{x:-.644,y:-3.725,w:4.25,h:2.55}},{value:"breath",text:"HOLD BREATH",x:3.711,y:-3.35,hit:{x:3.711,y:-3.725,w:4.25,h:2.55}},{value:"koto",text:"WINTER KOTO",x:8.067,y:-3.35,hit:{x:8.067,y:-3.725,w:4.25,h:2.55}},{value:"spark",text:"SPARK RUN",x:12.422,y:-3.35,hit:{x:12.422,y:-3.725,w:4.25,h:2.55}}]},seqPlay:{section:"transport",kind:"button",x:17.35,y:4.15,color:"blue",momentary:!1,label:"PLAY",cap:"lg"},seqRec:{section:"transport",kind:"button",x:21.75,y:4.15,color:"red",momentary:!1,label:"RECORD",cap:"lg"},seqClear:{section:"transport",kind:"button",x:26.15,y:4.15,color:"amber",momentary:!0,label:"CLEAR",cap:"lg"},seqRest:{section:"transport",kind:"button",x:17.35,y:2.15,color:"blue",momentary:!0,label:"REST",cap:"lg"},seqTie:{section:"transport",kind:"button",x:21.75,y:2.15,color:"blue",momentary:!0,label:"TIE",cap:"lg"},seqTempo:{section:"clock",kind:"knob",x:18.1,y:-2.6,size:"lg",ticks:11,label:"TEMPO"},seqTime:{section:"clock",kind:"select",x:21.7,y:-1.05,label:"TIME",options:[{value:"1/4",text:"1/4",x:21.86,y:-1.79,hit:{x:23.25,y:-1.79,w:3.1,h:1.05}},{value:"1/8",text:"1/8",x:25.06,y:-1.79,hit:{x:26.45,y:-1.79,w:3.1,h:1.05}},{value:"1/8T",text:"1/8T",x:21.86,y:-2.84,hit:{x:23.25,y:-2.84,w:3.1,h:1.05}},{value:"1/16",text:"1/16",x:25.06,y:-2.84,hit:{x:26.45,y:-2.84,w:3.1,h:1.05}},{value:"1/16T",text:"1/16T",x:21.86,y:-3.89,hit:{x:23.25,y:-3.89,w:3.1,h:1.05}},{value:"1/32",text:"1/32",x:25.06,y:-3.89,hit:{x:26.45,y:-3.89,w:3.1,h:1.05}}]}},prints:[{text:`${Pa} STEP`,x:-24.5,y:5.15,size:.95,weight:700,track:.08,align:"left",color:"ink"},{text:"64-STEP SEQUENCER",x:8.175,y:5.1,size:.5,weight:600,track:.12,align:"left",color:"inkDim"},{text:"OUT",x:-26.75,y:.35,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"USER",x:-22.422,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:0},{text:"RUBBER BASS",x:-18.067,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:1},{text:"GLASS STAIRS",x:-13.711,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:2},{text:"SLOW TIDE",x:-9.356,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:3},{text:"CITY PULSE",x:-5,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:4},{text:"THREE LANES",x:-.644,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:5},{text:"HOLD BREATH",x:3.711,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:6},{text:"WINTER KOTO",x:8.067,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:7},{text:"SPARK RUN",x:12.422,y:-4.7,size:.47,weight:600,track:0,align:"center",color:"ink",slot:8},{text:"TRANSPORT",x:15.35,y:5.4,size:.56,weight:700,track:.1,align:"left",color:"inkDim"},{text:"PLAY",x:17.35,y:3.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"RECORD",x:21.75,y:3.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"CLEAR",x:26.15,y:3.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"REST",x:17.35,y:1.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"TIE",x:21.75,y:1.27,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"CLOCK",x:15.35,y:.1,size:.56,weight:700,track:.1,align:"left",color:"inkDim"},{text:"TEMPO",x:18.1,y:-4.45,size:.56,weight:600,track:.02,align:"center",color:"ink"},{text:"TIME",x:21.7,y:-1.05,size:.56,weight:600,track:.08,align:"left",color:"inkDim"},{text:"1/4",x:22.28,y:-1.79,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/8",x:25.48,y:-1.79,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/8T",x:22.28,y:-2.84,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/16",x:25.48,y:-2.84,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/16T",x:22.28,y:-3.89,size:.56,weight:600,track:0,align:"left",color:"ink"},{text:"1/32",x:25.48,y:-3.89,size:.56,weight:600,track:0,align:"left",color:"ink"}],printLines:[]},fd={out:{x:-26.75,y:1.9},outLed:{x:-26.75,y:3.65}},xv={depth:2.6,radius:.35,legX:21,legT:2.2},ga={radius:.3,plug:{r:.8,len:2.2,collarR:.95,collarLen:.5,bootR:.45,bootLen:1.1},synthIn:{x:10.5,y:7,z:-18.98,dir:[0,0,-1]},path:[[-22.75,15.1,-29.85],[-23.6,16.4,-29.2],[-26,15.9,-28.9],[-28.7,11,-28.4],[-29.8,4.6,-27.4],[-28.8,.6,-25.6],[-24,.3,-23.9],[-12,.3,-23.3],[-2,.3,-23.8],[4,.7,-24.4],[7.6,2.8,-25.1],[9.7,5.5,-25.3],[10.45,6.9,-24.4],[10.5,7,-22.9]]},Qs=new U;function xn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qs.copy(e),Qs[n]=0,Qs.normalize();const c=.5*a/(a+o),h=1-Qs.angleTo(i)/l;return Math.sign(Qs[t])===1?h*c:o/(a+o)+c+c*(1-h)}class fn extends Lt{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,_=new U,m=.5/a;for(let x=0,v=0;x<d.length;x+=3,v+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/p)){case 0:_.set(1,0,0),u[v+0]=xn(_,c,"z","y",r,n),u[v+1]=1-xn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[v+0]=1-xn(_,c,"z","y",r,n),u[v+1]=1-xn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[v+0]=1-xn(_,c,"x","z",r,e),u[v+1]=xn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[v+0]=1-xn(_,c,"x","z",r,e),u[v+1]=1-xn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[v+0]=1-xn(_,c,"x","y",r,e),u[v+1]=1-xn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[v+0]=xn(_,c,"x","y",r,e),u[v+1]=1-xn(_,c,"y","x",r,t);break}}static fromJSON(e){return new fn(e.width,e.height,e.depth,e.segments,e.radius)}}function Ia(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0,u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Eh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][f]);const p=Eh(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Eh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=h.isInterleavedBufferAttribute?dn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Yt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<t;p++){const _=h.getComponent(f,p);o.setComponent(f+d,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const _v=new Float64Array(1);new Int32Array(_v.buffer);function vv(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);const n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count;let a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let T=0;T<r;T++)a[3*T+0]=s.getX(T),a[3*T+1]=s.getY(T),a[3*T+2]=s.getZ(T)}const o=Math.cos(e),l=(1+1e-10)/t,c=r/3,h=new Float64Array(c*3);for(let T=0;T<c;T++){const w=9*T,g=a[w+0],E=a[w+1],P=a[w+2],R=a[w+3],N=a[w+4],L=a[w+5],C=a[w+6],D=a[w+7],k=a[w+8],V=C-R,z=D-N,Z=k-L,W=g-R,j=E-N,re=P-L,_e=z*re-Z*j,Ie=Z*W-V*re,Y=V*j-z*W,ce=1/(Math.sqrt(_e*_e+Ie*Ie+Y*Y)||1);h[3*T+0]=_e*ce,h[3*T+1]=Ie*ce,h[3*T+2]=Y*ce}const d=new Int32Array(r),f=new Float64Array(r*3);let u=1;for(;u<r*2;)u<<=1;const p=u-1,_=new Int32Array(u);let m=0;for(let T=0;T<r;T++){const w=3*T,g=Math.trunc(a[w+0]*l),E=Math.trunc(a[w+1]*l),P=Math.trunc(a[w+2]*l);let R=(Math.imul(g,73856093)^Math.imul(E,19349663)^Math.imul(P,83492791))&p;for(;;){const N=_[R];if(N===0){const C=3*m;f[C+0]=g,f[C+1]=E,f[C+2]=P,_[R]=m+1,d[T]=m++;break}const L=3*(N-1);if(f[L+0]===g&&f[L+1]===E&&f[L+2]===P){d[T]=N-1;break}R=R+1&p}}const x=new Int32Array(m+1);for(let T=0;T<r;T++)x[d[T]+1]++;for(let T=0;T<m;T++)x[T+1]+=x[T];const v=new Int32Array(r),M=x.slice(0,m);for(let T=0;T<c;T++){const w=3*T;v[M[d[w+0]]++]=T,v[M[d[w+1]]++]=T,v[M[d[w+2]]++]=T}const S=new Float32Array(r*3);for(let T=0;T<c;T++){const w=3*T,g=h[w+0],E=h[w+1],P=h[w+2];for(let R=0;R<3;R++){const N=w+R,L=d[N];let C=0,D=0,k=0;for(let z=x[L],Z=x[L+1];z<Z;z++){const W=3*v[z],j=h[W+0],re=h[W+1],_e=h[W+2];g*j+E*re+P*_e>o&&(C+=j,D+=re,k+=_e)}const V=1/(Math.sqrt(C*C+D*D+k*k)||1);S[3*N+0]=C*V,S[3*N+1]=D*V,S[3*N+2]=k*V}}return n.setAttribute("normal",new Yt(S,3,!1)),n}const At=1,Na=2,Yn=4,Hs=kt.degToRad,Mv=i=>Hs(-135+270*i),Sv={blue:"#2f7bff"},Hi=(i,e)=>new Oe(i).multiplyScalar(e);function ql(i,e,t,n,s=.001){const r=e+(i-e)*Math.exp(-t/n);return Math.abs(r-e)<s?e:r}function Ki(i,e,t,n){const s=t/n;return i<e?Math.min(e,i+s):Math.max(e,i-s)}function rn(i,e){const t=document.createElement("canvas");t.width=Math.round(i),t.height=Math.round(e);const n=t.getContext("2d");return{canvas:t,ctx:n}}function mn(i,e){const t=new Mp(i);return t.colorSpace=en,t.anisotropy=e,t}function nn(i,e){const t=i.index?i.toNonIndexed():i;t!==i&&i.dispose();const n=new Oe(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)n.toArray(r,a*3);return t.setAttribute("color",new Yt(r,3)),t.deleteAttribute("uv"),t}function Rn(i,e=!1){const t=i.map(s=>{const r=s.index?s.toNonIndexed():s;return r!==s&&s.dispose(),e||r.deleteAttribute("uv"),r}),n=Ia(t);for(const s of t)s.dispose();return n}function Ut(i,e=!0,t=!0){return i.castShadow=e,i.receiveShadow=t,i}function Bn(i,e,t){const n=new Nu(i,e,t);return n.instanceMatrix.setUsage(bu),n.frustumCulled=!1,n}const Gs='Inter, "Helvetica Neue", Arial, sans-serif',vl={cream:"#e8e2d0",creamDim:"#b3ac9c",ink:"#2a2826",inkDim:"#5f594f"},yv={synth:{ground:"#302f2d",marks:vl.cream,rule:"#77726a",knobShade:.5,logoW:14.7},seq:{ground:null,marks:vl.ink,rule:"#8f8779",knobShade:.35,logoW:30}},Ev=new Set(["pmFEnvAmt","osc2Fine","lpfEnvAmt","hpfEnvAmt"]),Ua=.3635,bv=i=>i.slot===void 0||i.slot===0?i.text:Kd[i.slot-1]?.name??"";function bh({device:i},e){const t=i.prints.find(s=>s.text===e&&s.weight===600);if(!t)return 0;const{ctx:n}=rn(1,1);return n.font=`${t.weight} 100px ${Gs}`,(n.measureText(e).width/100+t.track*(e.length-1))*t.size}function pd({device:i},e){const{panel:t,controls:n,sections:s,prints:r,printLines:a}=i,o=yv[i.id],l=6144,c=l/t.w,{canvas:h,ctx:d}=rn(l,t.h*c),{height:f}=h,u=v=>(v+t.w/2)*c,p=v=>(t.h/2-v)*c,_=(v,M,S,T,w,g)=>{d.strokeStyle=g,d.lineWidth=w*c,d.beginPath(),d.moveTo(u(v),p(M)),d.lineTo(u(S),p(T)),d.stroke()},m=(v,M=v.size)=>{d.font=`${v.weight} ${M*c}px ${Gs}`,d.letterSpacing=`${v.track*M*c}px`};if(o.ground){d.fillStyle=o.ground,d.fillRect(0,0,l,f);const v=l/2048;for(let M=0;M<6e4;M++)d.fillStyle=Math.random()<.5?"rgba(255,255,255,.018)":"rgba(0,0,0,.05)",d.fillRect(Math.random()*l,Math.random()*f,v,v)}for(const v of s){const M=v.title&&r.find(T=>T.weight===700&&T.text===v.title);if(!M)continue;m(M);const S=M.x+d.measureText(M.text).width/c;_(S+.25,M.y,v.x+v.w/2-.25,M.y,.045,o.rule)}for(const[v,M,S,T]of a)_(v,M,S,T,.04,o.rule);for(const[v,M]of Object.entries(n)){if(M.kind!=="knob")continue;const{r:S}=$t.knob[M.size],{tickIn:T,tickOut:w}=$t.knob;for(let E=0;E<M.ticks;E++){const P=Hs(-135+270*E/(M.ticks-1)),R=E===0||E===M.ticks-1||E*2===M.ticks-1,N=Math.sin(P),L=Math.cos(P);_(M.x+N*(S+T),M.y+L*(S+T),M.x+N*(S+w),M.y+L*(S+w),R?.07:.045,o.marks)}Ev.has(v)&&(d.fillStyle=o.marks,d.beginPath(),d.arc(u(M.x),p(M.y+S+.42),.05*c,0,Math.PI*2),d.fill());const g=d.createRadialGradient(u(M.x),p(M.y),S*.9*c,u(M.x),p(M.y),(S+.13)*c);g.addColorStop(0,`rgba(0,0,0,${o.knobShade})`),g.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=g,d.beginPath(),d.arc(u(M.x),p(M.y),(S+.13)*c,0,Math.PI*2),d.fill()}d.textBaseline="alphabetic";for(const v of r){const M=bv(v);let{size:S}=v;const T=()=>(m(v,S),d.measureText(M).width/c-v.track*S);let w=T();const g=v.slot!==void 0?$t.pad.nameW:v.text.startsWith(Pa)?o.logoW:1/0;w>g&&(S*=g/w,w=T()),d.fillStyle=vl[v.color],d.fillText(M,u(v.x-(v.align==="center"?w/2:0)),p(v.y)+Ua*S*c)}const x=mn(h,e);return x.onUpdate=()=>{h.width=h.height=0},x}const Is='"IBM Plex Mono", Menlo, monospace',md="#e8e2d0";function wv(i){const{canvas:e,ctx:t}=rn(2048,512);t.fillStyle="#5f3d29",t.fillRect(0,0,2048,512);for(let s=0;s<240;s++){const r=Math.random()*512,a=3+Math.random()*9,o=1+Math.random()*1.4,l=Math.random()*6;t.strokeStyle=Math.random()<.6?`rgba(38,20,10,${.06+Math.random()*.2})`:`rgba(178,120,78,${.05+Math.random()*.12})`,t.lineWidth=.6+Math.random()*3,t.beginPath();for(let c=0;c<=2048;c+=32)t.lineTo(c,r+Math.sin(c/2048*Math.PI*o+l)*a+Math.sin(c/140+l)*1.2);t.stroke()}t.fillStyle="rgba(25,12,5,.28)";for(let s=0;s<5e3;s++)t.fillRect(Math.random()*2048,Math.random()*512,6+Math.random()*22,1);const n=mn(e,i);return n.wrapS=n.wrapT=Ts,n.repeat.set(1/42,1/14),n}function Tv(){const{canvas:i,ctx:e}=rn(128,128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,.8)"),t.addColorStop(.3,"rgba(255,255,255,.26)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),mn(i,1)}function gd(){const{canvas:i,ctx:e}=rn(256,256);return e.filter="blur(12px)",e.fillStyle="rgba(20,14,8,.85)",e.fillRect(36,36,184,184),mn(i,1)}function xd(i,e,t,n,s){const{canvas:r,ctx:a}=rn(e.w*i.length,e.h);return a.font=t,a.fillStyle=n,a.textAlign="center",a.textBaseline="alphabetic",i.forEach((o,l)=>{const c=a.measureText("H");a.fillText(o,(l+.5)*e.w,e.h/2+c.actualBoundingBoxAscent/2)}),mn(r,s)}const ri={w:3.2,h:1,px:144},_d=i=>`600 ${i*ri.px}px ${Gs}`,vd={w:ri.w*ri.px,h:ri.h*ri.px},Av=i=>xd([Ot.wheelPitch.label,Ot.wheelMod.label],vd,_d(Ot.labelSize),md,i),Rv=(i,e)=>xd(i,vd,_d(xl.size),xl.color,e);function Cv(i,e,t){const{canvas:s,ctx:r}=rn(e.w*40,e.h*40);r.font=`600 ${.42*40}px ${Gs}`,r.fillStyle=md,r.textAlign="center";for(const[a,o]of i)r.fillText(a,(e.x+e.w/2-o)*40,(e.h/2+Ua*.42)*40);return mn(s,t)}const sa=(i,e,t)=>({led:Hi(i,e),halo:new Oe(t)}),Md=new Oe(0),ra=i=>({led:new Oe(i),halo:Md}),li={blue:sa("#2f7bff",1.5,"#3d82ff"),red:sa("#ff3a28",1.5,"#ff4030"),amber:sa("#ff9620",1.4,"#ff9c28"),auto:sa("#ff8a1c",1.4,"#ff8a1c"),held:{led:Hi("#2f7bff",.2),halo:Md}},Ji={blue:ra("#1c2028"),red:ra("#3a1c18"),amber:ra("#3a2a18"),lamp:ra("#2b2a28")},gi={start:.35,end:1,step:.02,flash:.1},Pv=new qe().makeScale(0,0,0),aa=(i,e)=>Math.abs(i.r-e.r)+Math.abs(i.g-e.g)+Math.abs(i.b-e.b)>.004;class Lv{constructor(e){this.ctx=e}object=new vt;leds=[];halos;stale=!0;sweep=-1;powered=!1;add(e){const t=e.halo.elements,n=(t[12]+31)/62*.6+(t[14]+36)/42*.4,s=(gi.end-gi.start-gi.flash)/gi.step;return this.leds.push({...e,target:e.off,bright:!1,led:e.off.led.clone(),glow:new Oe(0),delay:gi.start+Math.round(kt.clamp(n,0,1)*s)*gi.step}),this.leds.length-1}build(){const e=new pn({map:Tv(),transparent:!0,depthWrite:!1,blending:_a,fog:!1});this.halos=Bn(new zt(1,1),e,this.leds.length),this.halos.renderOrder=5,this.leds.forEach((t,n)=>this.write(t,n)),this.object.add(this.halos)}set(e,t,n){const s=this.leds[e];s.target!==t&&(s.target=t,s.bright=n,this.stale=!0)}setPowered(e,t){this.powered=e,this.sweep=e&&t?0:-1,this.stale=!0}update(e){if(!this.stale)return 0;this.stale=!1,this.sweep>=0&&(this.sweep+=e),(this.sweep>=gi.end||this.ctx.motion.reduced)&&(this.sweep=-1);const t=this.sweep;let n=0;return this.leds.forEach((s,r)=>{let{target:a,bright:o}=s;this.powered?t>=0&&!(s.live&&s.bright)&&(o=t>=s.delay&&t<s.delay+gi.flash,a=o?s.flash:s.off):(o=!1,a=s.off);const l=aa(s.led,a.led),c=aa(s.glow,a.halo);if(!l&&!c)return;const h=o||this.ctx.motion.reduced?1:1-Math.exp(-3.5*e/s.fade);s.led.lerp(a.led,h),s.glow.lerp(a.halo,h),aa(s.led,a.led)?this.stale=!0:s.led.copy(a.led),aa(s.glow,a.halo)?this.stale=!0:s.glow.copy(a.halo),this.write(s,r),n|=At}),this.sweep>=0&&(this.stale=!0),this.stale?n|Yn:n}write(e,t){e.mesh.setColorAt(e.index,e.led),e.mesh.instanceColor.needsUpdate=!0;const n=this.halos;n.setColorAt(t,e.glow),n.setMatrixAt(t,e.glow.r+e.glow.g+e.glow.b>0?e.halo:Pv),n.instanceColor.needsUpdate=n.instanceMatrix.needsUpdate=!0}}const Zl=()=>new pn({fog:!1}),Sd=i=>new qe().makeRotationX(-Hs(90-i.tiltDeg)).setPosition(i.x,i.originY,i.originZ),Pt={device:yh,matrix:Sd(yh.panel),marks:{hover:"#e8e2d0",focus:"#fff8e6",edge:"#141312"}},Ln={device:_l,matrix:Sd(_l.panel),marks:{hover:"#2a2826",focus:"#2a2826",edge:"#fff8e6"}},Aa=[Pt,Ln],Dv=Aa.flatMap(i=>Object.entries(i.device.controls).map(([e,t])=>({...t,id:e,unit:i}))),Oa=i=>Dv.filter(e=>e.kind===i),Er=Oa("knob"),Kl=Oa("button"),Ar=Oa("select"),Iv=Oa("window"),Ns=Ar.flatMap(i=>i.options.map((e,t)=>({...e,id:i.id,unit:i.unit,index:t,pad:i.pad}))),{button:ir,buttonLg:sr,pad:oa}=$t,wh=Ar.find(i=>i.pad)?.pad??{w:1,h:1},Gi={small:{...ir,radius:.09,led:{w:ir.ledW,d:ir.ledD,dy:ir.ledDy}},large:{...sr,radius:.09,led:{w:sr.ledW,d:sr.ledD,dy:sr.ledDy}},pad:{...oa,w:wh.w,d:wh.h,led:{w:oa.ledW,d:oa.ledD,dy:oa.ledDy}}},Ra=[...Kl.map(i=>({id:i.id,index:void 0,unit:i.unit,x:i.x,y:i.y,color:i.color,style:i.cap==="lg"?"large":"small"})),...Ns.filter(i=>i.pad).map(i=>({id:i.id,index:i.index,unit:i.unit,x:i.x,y:i.y,color:"blue",style:"pad"}))],yd=i=>{const e=i.cap==="lg"?sr:ir;return{x:i.x,y:i.y+e.hitDy,w:e.hitW,h:e.hitD}},Th=.2,Ah={small:{roughness:.6,segments:3,halo:[1.7,1.1]},large:{roughness:.62,segments:2,halo:[2.8,1.2]},pad:{roughness:.75,segments:2,halo:[4,1.5]}},Nv=i=>i.style==="small"?"#5a5751":i.style==="large"?"#33312e":i.index===0?"#6a655c":"#4a4742",Ed=(i,e,t,n,s,r)=>new qe().makeScale(s,r,1).setPosition(e,t,n).premultiply(i.matrix);function bd(i,e,t,n){const s=i.ui.controls.get(t),r=Ar.find(l=>l.id===t)?.options;if(s?.kind!=="select"||!r)return;const a=s.options.map(l=>r.findIndex(c=>c.value===l.value)),o=()=>{const l=a[s.index()];n.forEach((c,h)=>e.set(c,h===l?li.blue:Ji.blue,h===l))};o(),i.onDispose(s.subscribe(o))}function Uv(i,e){const t=new vt,n={};for(const d of Object.keys(Gi)){const f=Ra.filter(w=>w.style===d).length,{w:u,d:p,h:_,radius:m,led:x}=Gi[d],{roughness:v,segments:M}=Ah[d],S=Ut(Bn(new fn(u,p,_+Th,M,m),new Ht({roughness:v}),f)),T=Bn(new fn(x.w,x.d,.06,2,.03),Zl(),f);n[d]={caps:S,windows:T},t.add(S,T)}const s=new Oe,r={small:0,large:0,pad:0},a=Ra.map(d=>{const f=r[d.style]++,{caps:u,windows:p}=n[d.style],{led:_,h:m}=Gi[d.style],[x,v]=Ah[d.style].halo,M=e.add({mesh:p,index:f,off:Ji[d.color],flash:li[d.color],halo:Ed(d.unit,d.x,d.y+_.dy,m+.05,x,v),fade:.08,live:!1}),S=new Oe(Nv(d));u.setColorAt(f,S);const T=i.ui.controls.get(d.id);if(T?.kind==="button"){const w=()=>{const g=T.isOn();e.set(M,g?li[d.color]:Ji[d.color],g)};w(),i.onDispose(T.subscribe(w))}return{...d,slot:f,caps:u,windows:p,led:M,base:S,travel:-1,held:!1,tapped:!1,hover:0,hovered:!1}});for(const d of Ar)d.pad&&bd(i,e,d.id,a.filter(f=>f.id===d.id).map(f=>f.led));let o=!0;const l=new qe,c=(d,f,u,p)=>{d.setMatrixAt(f.slot,l.makeTranslation(f.x,f.y+u,p).premultiply(f.unit.matrix)),d.instanceMatrix.needsUpdate=!0},h=(d,f)=>f?.kind==="button"&&f.id===d.id||f?.kind==="option"&&f.id===d.id&&f.index===d.index;return{object:t,setHover(d){for(const f of a)f.hovered=h(f,d);o=!0},setPressed(d,f){for(const u of a)h(u,d)&&(u.held=f,f&&(u.tapped=!0));o=!0},update(d){if(!o)return 0;o=!1;let f=0;for(const u of a){const p=u.held||u.tapped?1:0;if(u.travel!==p){i.motion.reduced?u.travel=p:u.travel=u.travel<0?0:Ki(u.travel,p,d,p?.06:.11),u.travel===1&&(u.tapped=!1);const{h:m,press:x,led:v}=Gi[u.style],M=u.travel*x;c(u.caps,u,0,(m-Th)/2-M),c(u.windows,u,v.dy,m+.01-M),f|=At|Na}const _=u.hovered?1:0;u.hover!==_&&(u.hover=Ki(u.hover,_,d,.12),u.caps.setColorAt(u.slot,s.copy(u.base).multiplyScalar(1+.25*u.hover)),u.caps.instanceColor.needsUpdate=!0,f|=At),(u.travel!==(u.held||u.tapped?1:0)||u.hover!==_)&&(o=!0)}return o?f|Yn:f}}}function Ov(i,e,t){const n=Ns.filter(u=>!u.pad),s=[...n.map(u=>({unit:u.unit,x:u.x,y:u.y,scale:1,color:"blue",halo:u.unit===Ln?.9:1.1})),...t],{r}=$t.selectLed,a=Bn(new Wn(r*.82,r,.1,16).rotateX(Math.PI/2),Zl(),s.length),o=s.filter(u=>u.unit===Ln),l=Ut(Bn(new Wn($t.bezel.r,$t.bezel.r,$t.bezel.h,24).rotateX(Math.PI/2),new Ht({color:"#33312e",roughness:.62}),o.length),!1),c=new qe,h=(u,p,_,m)=>u.setMatrixAt(p,c.makeScale(_.scale,_.scale,1).setPosition(_.x,_.y,m).premultiply(_.unit.matrix));o.forEach((u,p)=>h(l,p,u,.012));const d=s.map((u,p)=>(h(a,p,u,.04),e.add({mesh:a,index:p,off:Ji[u.color],flash:li[u.color],halo:Ed(u.unit,u.x,u.y,.12,u.halo,u.halo),fade:.08,live:!1})));for(const u of Ar)u.pad||bd(i,e,u.id,d.filter((p,_)=>n[_]?.id===u.id));const f=new vt;return f.add(a,l),{object:f,extra:d.slice(n.length)}}const Ti=[{id:"pitch",...Ot.wheelPitch},{id:"mod",...Ot.wheelMod}],Rh=Kt.tiltDeg*Math.PI/180,Es={y:Kt.frontEdgeY+Kt.h*Math.sin(Rh),z:Kt.frontEdgeZ-Kt.h*Math.cos(Rh)};function wd(){const e=Es.y,{frontEdgeY:t,frontEdgeZ:n}=Kt,s=new ks;return s.moveTo(-21.1+1.2,.4),s.lineTo(19-.8,.4),s.quadraticCurveTo(19,.4,19,1.2),s.lineTo(19,e-.2),s.quadraticCurveTo(19,e+.9,19-1.1,e+.9),s.lineTo(-n-.6,t+.95),s.quadraticCurveTo(-n-2.2,t+.6,-n-3.6,t+.35),s.lineTo(-21.1+1.6,6.9),s.quadraticCurveTo(-21.1,6.7,-21.1,5.2),s.lineTo(-21.1,1.6),s.quadraticCurveTo(-21.1,.4,-21.1+1.2,.4),s}const xi=Ct.innerW,zi=Es.z-.7,ln=7,Et=(i,e,t,n)=>i.translate(e,t,n),Td=()=>new Ht({color:"#2b2a28",roughness:.6}),Fv=i=>new Ht({map:wv(i),vertexColors:!0,roughness:.48,clearcoat:.35,clearcoatRoughness:.35});function kv(i,e){const t=new vt,n=(u,p,_=!0,m=!0)=>{const x=Ut(new rt(u,p),_,m);return t.add(x),x},s=_n.d-1,r=_n.z-.5,a=Es.y-.8;n(Rn([Et(new Lt(xi,3,39),0,2.3,1),Et(new fn(xi,5,1,3,.25),0,3.5,Ct.frontZ-.5),Et(new fn(xi,a,.6,2,.08),0,a/2+.8,zi+.3),Et(new Lt(xi,.3,1),0,Si.y-.17,5.7),Et(new Lt(xi,.9,.3),0,6.6,6.05),Et(new fn(_n.w,.6,s,2,.08),_n.x,_n.y-.3,r),Et(new Lt(_n.w,3,.2),_n.x,4.4,6.3),Et(new fn(1,.8,s,2,.08),30.5,5.7,r)]),Td());const o=[-1,1].flatMap(u=>{const p=new Tr(wd(),{depth:Ct.woodT-.3,bevelSize:.15,bevelThickness:.15,bevelSegments:3,curveSegments:10});p.rotateY(Math.PI/2),p.translate(u<0?-xi/2-Ct.woodT+.15:xi/2+.15,0,0);const _=[-10,12].map(m=>{const x=new Wn(.45,.45,.06,24);return x.rotateZ(Math.PI/2),Et(x,u*(xi/2+Ct.woodT+.02),4.2,m)});return[Ch(p,"#ffffff"),..._.map(m=>Ch(m,"#5a4a40"))]});n(Rn(o,!0),e);const{metal:l,plastic:c}=Hv();for(const u of[-28,28])for(const p of[-16,16])c.push(nn(Et(new Wn(1.1,1.1,Ct.footH,24),u,Ct.footH/2,p),"#0c0c0c"));n(Rn(l),new vn({color:"#6b6761",roughness:.35,metalness:1}),!1),n(Rn(c),new vn({vertexColors:!0,roughness:.5}),!1);const h={x:3,w:50,h:1},d=new zt(h.w,h.h).rotateY(Math.PI);n(Et(d,h.x,8.75,zi-.01),new vn({map:Cv(Bv,h,i),transparent:!0,roughness:.6}),!1),n(Rn(Ti.map(u=>Et(new zt(Ot.slotW,Ot.slotLen).rotateX(-Math.PI/2),u.x,_n.y+.01,u.z))),new pn({color:"#050505"}),!1,!1),n(Rn(Ti.map((u,p)=>{const _=new zt(ri.w,ri.h).rotateX(-Math.PI/2),m=_.attributes.uv;for(let x=0;x<m.count;x++)m.setX(x,(m.getX(x)+p)/Ti.length);return Et(_,u.x,_n.y+.02,u.labelZ)}),!0),new vn({map:Av(i),transparent:!0,roughness:.6}),!1);const f=n(Et(new zt(Ct.totalW*1.39,41*1.39).rotateX(-Math.PI/2),0,.03,1),new pn({map:gd(),transparent:!0,depthWrite:!1,toneMapped:!1}),!1,!1);return f.renderOrder=-1,t}function Ch(i,e){const t=new Oe(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)t.toArray(s,r*3);return i.setAttribute("color",new Yt(s,3)),i}function zv(i,e){const t=new vt;t.matrixAutoUpdate=!1,t.matrix.copy(Pt.matrix);const n=Ut(new rt(new fn(Kt.w,Kt.h,Kt.thickness,2,.06),e));n.position.z=-Kt.thickness/2-.004;const s=Ut(new rt(new zt(Kt.w,Kt.h),new Ht({map:pd(Pt,i),roughness:.58})),!1),r=Rn([-30.55,30.55].flatMap(a=>[-11.6,11.6].flatMap((o,l)=>{const c=new Wn(.22,.25,.12,24).rotateX(Math.PI/2),h=new Fs(.09,6).rotateZ(a+l);return[nn(Et(c,a,o,.06),"#6b6761"),nn(Et(h,a,o,.123),"#060606")]})));return t.add(n,s,Ut(new rt(r,new vn({vertexColors:!0,metalness:1,roughness:.35})),!1)),t}const Bv=[["AC IN",24],["POWER",20],["USB",14.5],["MIDI IN",10.5],["OUT",7.5],["THRU",4.5],["PEDAL",-3],["SUSTAIN",-6],["CV",-9],["R",-14],["L/MONO",-17],["PHONES",-20]];function Hv(){const i=[],e=[],t=(r,a,o,l,c,h,d=0)=>e.push(nn(Et(new Lt(r,a,o),l,c,zi-o/2-d),h)),n=(r,a,o,l,c,h=0)=>Et(new Wn(r,r,a,c).rotateX(Math.PI/2),o,l,zi-a/2-h),s=r=>(r.deleteAttribute("uv"),r);t(2.8,2.2,.14,24,ln,"#0c0c0c"),t(2.1,1.5,.02,24,ln,"#020202",.14);for(const r of[-.55,0,.55])i.push(s(Et(new Lt(.16,.5,.12),24+r,ln+(r?-.1:.15),zi-.2)));t(1.3,2,.12,20,ln,"#0c0c0c"),e.push(nn(Et(new Lt(.95,1.6,.16).rotateX(.14),20,ln,zi-.16),"#2a2927")),i.push(s(Et(new Lt(1.2,1.1,.1),14.5,ln,zi-.05))),t(.85,.75,.02,14.5,ln,"#050505",.1);for(const r of[10.5,7.5,4.5]){i.push(s(n(.85,.1,r,ln,32))),e.push(nn(n(.7,.03,r,ln,32,.1),"#0a0a0a"));for(let a=0;a<5;a++){const o=Math.PI*(a/4);i.push(s(n(.055,.04,r+Math.cos(o)*.42,ln-.1+Math.sin(o)*.42,8,.12)))}}for(const r of[-3,-6,-9,-14,-17,-20])i.push(s(n(.75,.22,r,ln,6))),i.push(s(n(.5,.3,r,ln,24))),e.push(nn(n(.32,.02,r,ln,24,.3),"#030303"));for(const r of[-4.8,0,4.8])for(let a=0;a<4;a++)t(4,.25,.01,r,9.95+a*.7,"#040404");return{metal:i,plastic:e}}const Vi=(()=>{const i=[];let e=0;for(let t=ke.low;t<ke.low+ke.count;t++)Jd(t)?i.push({midi:t,black:!0,x:ke.x0+e*ke.pitch+fv[t%12]}):i.push({midi:t,black:!1,x:ke.x0+(e+++.5)*ke.pitch});return i})(),Ml=Vi.filter(i=>!i.black),Jl=Vi.filter(i=>i.black),Ad=i=>i?ke.blackLen:ke.frontZ-ke.backZ,Rd=i=>ke.whiteTopY+(i?ke.blackH:0),Us=1e-9,bs=(i,e)=>({min:i,max:e}),Sl=i=>Math.min(1,Math.max(0,i));function la(i,e,t){let n=0,s=1/0;for(let r=0;r<3;r++){const a=i.getComponent(r),o=e.getComponent(r);if(Math.abs(o)<Us){if(a<t.min[r]||a>t.max[r])return 1/0;continue}const l=(t.min[r]-a)/o,c=(t.max[r]-a)/o;n=Math.max(n,Math.min(l,c)),s=Math.min(s,Math.max(l,c))}return n<=s?n:1/0}function _o(i,e,t,n,s,r){const a=i.x-t,o=i.y-n;if(Math.abs(e.z)>Us){const u=(r-i.z)/e.z;if(u>0&&(a+e.x*u)**2+(o+e.y*u)**2<=s*s)return u}const l=e.x*e.x+e.y*e.y;if(l<Us)return 1/0;const c=a*e.x+o*e.y,h=c*c-l*(a*a+o*o-s*s);if(h<0)return 1/0;const d=(-c-Math.sqrt(h))/l,f=i.z+e.z*d;return d>0&&f>=0&&f<=r?d:1/0}const Ph=(i,e,t)=>Math.abs(i-t.x)<=t.w/2&&Math.abs(e-t.y)<=t.h/2,vo=Aa.map(i=>({unit:i,panel:i.device.panel,knobs:Er.filter(e=>e.unit===i).map(e=>({...e,...$t.knob[e.size]})),caps:Ra.filter(e=>e.unit===i).map(e=>{const{w:t,d:n,h:s}=Gi[e.style];return{...e,box:bs([e.x-t/2,e.y-n/2,0],[e.x+t/2,e.y+n/2,s])}}),buttons:Kl.filter(e=>e.unit===i).map(e=>({id:e.id,area:yd(e)})),options:Ns.filter(e=>e.unit===i)})),Gv=i=>i.index===void 0?{kind:"button",id:i.id}:{kind:"option",id:i.id,index:i.index},Lh=Jl.map(i=>bs([i.x-ke.blackW/2,ke.whiteTopY,ke.backZ],[i.x+ke.blackW/2,ke.whiteTopY+ke.blackH,ke.backZ+ke.blackLen])),Cd=Ot.axisY+Ot.radius,Dh=Math.sqrt(Ot.radius**2-(_n.y-Ot.axisY)**2),Ih=Ti.map(i=>bs([i.x-Ot.slotW/2,_n.y,i.z-Dh],[i.x+Ot.slotW/2,Cd,i.z+Dh])),Ei=Ct.innerW/2,Vv=[bs([-Ei,1,Ct.frontZ-1],[Ei,6,Ct.frontZ]),bs([-Ei,.8,Es.z-.7],[Ei,Es.y,Es.z]),bs([-Ei,6.15,Kt.frontEdgeZ],[Ei,Kt.frontEdgeY,ke.backZ])],rr=wd().getPoints(8),Wv=Math.max(...rr.map(i=>i.y)),Nh=10;function Xv(i,e){const t=-i;let n=!1;for(let s=0,r=rr.length-1;s<rr.length;r=s++){const a=rr[s],o=rr[r];a.y>e!=o.y>e&&t<(o.x-a.x)*(e-a.y)/(o.y-a.y)+a.x&&(n=!n)}return n}function Yv(i,e,t){if(Math.abs(e.x)<Us)return!1;for(let n=-1;n<=1;n+=2){const s=(n*Ei-i.x)/e.x,r=(n*(Ei+Ct.woodT)-i.x)/e.x,a=Math.max(0,Math.min(s,r)),o=Math.min(t,Math.max(s,r));if(!(a>=o||Math.min(i.y+e.y*a,i.y+e.y*o)>Wv))for(let l=0;l<=Nh;l++){const c=a+(o-a)*l/Nh;if(Xv(i.z+e.z*c,i.y+e.y*c))return!0}}return!1}function qv(i,e,t){for(const n of i.buttons)if(Ph(e,t,n.area))return{kind:"button",id:n.id};for(const n of i.options)if(Ph(e,t,n.hit))return{kind:"option",id:n.id,index:n.index};for(const n of i.knobs){const s=n.r*$t.knob.hitScale;if((e-n.x)**2+(t-n.y)**2<=s*s)return{kind:"knob",id:n.id}}return null}function Zv(i){const e=vo.map(r=>r.unit.matrix.clone().invert()),t=new qe,n=new gr,s=new gr;return r=>{n.copy(r.ray).applyMatrix4(t.copy(i.matrixWorld).invert());const{origin:a,direction:o}=n,{origin:l,direction:c}=s;let h=1/0,d=null;for(let u=0;u<vo.length;u++){const p=vo[u];s.copy(n).applyMatrix4(e[u]);const _=Math.abs(c.z)>Us?-l.z/c.z:-1,m=l.x+c.x*_,x=l.y+c.y*_,v=_>0&&Math.abs(m)<=p.panel.w/2&&Math.abs(x)<=p.panel.h/2;if(l.z>0){for(const M of p.knobs){const S=_o(l,c,M.x,M.y,M.r,M.h);S>=h||(h=S,d={kind:"knob",id:M.id})}if(p.unit===Pt){const M=Math.min(_o(l,c,it.x,it.y,it.ringR,it.ringH),_o(l,c,it.x,it.y,it.capR,it.capH));M<h&&(h=M,d={kind:"button",id:it.id})}for(const M of p.caps){const S=la(l,c,M.box);S>=h||(h=S,d=Gv(M))}}v&&_<h&&(h=_,d=l.z>0?qv(p,m,x):null)}let f=!1;for(let u=0;u<Lh.length;u++){const p=la(a,o,Lh[u]);p>=h||(h=p,f=!0,d={kind:"key",midi:Jl[u].midi,depth:Sl((a.z+o.z*p-ke.backZ)/ke.blackLen)})}if(!f&&o.y<-Us){const u=(ke.whiteTopY-a.y)/o.y,p=a.z+o.z*u,_=Math.floor((a.x+o.x*u-ke.x0)/ke.pitch);u>0&&u<h&&_>=0&&_<Ml.length&&p>=ke.backZ&&p<=ke.frontZ&&(h=u,d={kind:"key",midi:Ml[_].midi,depth:Sl((p-ke.backZ)/Ad(!1))})}for(let u=0;u<Ih.length;u++){const p=la(a,o,Ih[u]);p>=h||(h=p,d={kind:"wheel",id:Ti[u].id})}if(!d)return null;for(const u of Vv)if(la(a,o,u)<h-.001)return null;return Yv(a,o,h-.001)?null:d}}function Kv(i,e){e.set(0,0,0);const t=(n,s,r,a)=>e.set(s,r,a).applyMatrix4(n.matrix);switch(i.kind){case"knob":{const n=Er.find(s=>s.id===i.id);return n?t(n.unit,n.x,n.y,$t.knob[n.size].h):e}case"button":{if(i.id===it.id)return t(Pt,it.x,it.y,it.capH);const n=Ra.find(s=>s.id===i.id);return n?t(n.unit,n.x,n.y,Gi[n.style].h):e}case"option":{const n=Ns.find(s=>s.id===i.id&&s.index===i.index);return n?n.pad?t(n.unit,n.x,n.y,Gi.pad.h):t(n.unit,n.hit.x,n.hit.y,0):e}case"wheel":{const n=Ti.find(s=>s.id===i.id);return n?e.set(n.x,Cd,n.z):e}case"key":{const n=Vi.find(s=>s.midi===i.midi);return n?e.set(n.x,Rd(n.black),ke.backZ+Sl(i.depth)*Ad(n.black)):e}}}const vs=(i,e)=>({white:new Oe(i),black:new Oe(e)}),Jv={off:vs("#f0ece3","#171615"),human:vs("#a9c6ff","#2450a8"),auto:vs("#ffc98a","#a85410"),held:vs("#dce6fb","#1c2b49")},$v={off:Ji.lamp,human:li.blue,auto:li.auto,held:li.held},Qv={note:vs("#a39b8b","#8d8778"),root:vs("#c9781a","#d98a2b")},Pd=.8;function jv(){const i=ke.blackH+Pd,e=new fn(ke.blackW,i,ke.blackLen,3,.12),t=e.attributes.position;for(let n=0;n<t.count;n++){const s=(t.getY(n)+i/2)/i;t.setX(n,t.getX(n)*(1-s*(1-ke.blackTopW/ke.blackW))),t.getZ(n)>0&&t.setZ(n,t.getZ(n)-s*.9)}return e.computeVertexNormals(),e}function eM(i,e){const{notes:t,scale:n}=i.ui,s=Ut(Bn(new fn(ke.whiteW,ke.whiteH,ke.frontZ-ke.backZ,3,.12),new Ht({roughness:.28,clearcoat:.5,clearcoatRoughness:.2}),Ml.length)),r=Ut(Bn(jv(),new Ht({roughness:.45,clearcoat:.25,clearcoatRoughness:.4}),Jl.length)),a=Bn(new Lt(Si.w,Si.h,Si.d),Zl(),Vi.length),o=Ut(Bn(new Fs(xo.r,20).rotateX(-Math.PI/2),new vn({roughness:.8}),Vi.length),!1),l=Vi.filter(g=>g.midi%12===0),c=new Ft;c.setAttribute("position",new Yt(new Float32Array(l.length*12),3).setUsage(bu)),c.setAttribute("normal",new Yt(new Float32Array(l.length*12).map((g,E)=>E%3===1?1:0),3)),c.setAttribute("uv",new Yt(new Float32Array(l.flatMap((g,E)=>[E,1,E+1,1,E,0,E+1,0].map((P,R)=>R%2?P:P/l.length))),2)),c.setIndex(l.flatMap((g,E)=>[0,2,1,2,3,1].map(P=>P+E*4)));const h=Ut(new rt(c,new vn({map:Rv(l.map(g=>$d(g.midi)),i.maxAnisotropy),transparent:!0,depthWrite:!1,roughness:.5})),!1);h.frustumCulled=!1;const d=new vt;d.add(s,r,a,o,h);const f=new qe,u=new qe().makeRotationX(-Math.PI/2),p={white:0,black:0},_=Vi.map((g,E)=>{a.setMatrixAt(E,f.makeTranslation(g.x,Si.y,Si.z));const P=e.add({mesh:a,index:E,off:Ji.lamp,flash:li.blue,halo:new qe().makeTranslation(g.x,Si.y+.06,Si.z).multiply(u).scale(new U(2.2,1.5,1)),fade:.09,live:!0});return{...g,led:P,index:g.black?p.black++:p.white++,name:l.indexOf(g),state:void 0,angle:NaN,moving:!0,inScale:!1}});let m=!0,x=!0,v=!0;i.onDispose(t.subscribe(()=>m=!0)),i.onDispose(n.onChange(()=>x=!0));const M=new qe,S=new qe,T=new U,w=(g,E)=>{M.makeTranslation(0,ke.pivotY,ke.pivotZ).multiply(S.makeRotationX(g.angle)).multiply(S.makeTranslation(0,-4.8,-0));const P=g.black?r:s;if(g.black?S.makeTranslation(g.x,ke.whiteTopY+(ke.blackH-Pd)/2,ke.backZ+ke.blackLen/2):S.makeTranslation(g.x,ke.whiteTopY-ke.whiteH/2,(ke.frontZ+ke.backZ)/2),P.setMatrixAt(g.index,f.multiplyMatrices(M,S)),P.instanceMatrix.needsUpdate=!0,S.makeTranslation(g.x,Rd(g.black)+.012,g.black?xo.blackZ:xo.whiteZ),g.inScale||S.scale(T.setScalar(0)),o.setMatrixAt(E,f.multiplyMatrices(M,S)),o.instanceMatrix.needsUpdate=!0,g.name>=0){const R=c.attributes.position;for(let N=0;N<4;N++)T.set(g.x+(N%2?.5:-.5)*ri.w,ke.whiteTopY+.014,xl.z+(N<2?-.5:.5)*ri.h),R.setXYZ(g.name*4+N,...T.applyMatrix4(M).toArray());R.needsUpdate=!0}};return{object:d,update(g){if(!m&&!x&&!v)return 0;let E=0;if(m){m=!1;for(const P of _){const R=t.stateOf(P.midi);if(R===P.state)continue;P.state=R,P.moving=v=!0;const N=P.black?r:s;N.setColorAt(P.index,Jv[R][P.black?"black":"white"]),N.instanceColor.needsUpdate=!0,e.set(P.led,$v[R],R==="human"||R==="auto"),E|=At}}return x&&(x=!1,_.forEach((P,R)=>{P.inScale=n.inScale(P.midi),o.setColorAt(R,Qv[n.isRoot(P.midi)?"root":"note"][P.black?"black":"white"]),Number.isNaN(P.angle)||w(P,R)}),o.instanceColor.needsUpdate=!0,E|=At),v&&(v=!1,_.forEach((P,R)=>{if(!P.moving)return;const N=P.state==="human"||P.state==="auto",L=N?Hs(P.black?ke.blackPressDeg:ke.whitePressDeg):0;P.angle=i.motion.reduced||Number.isNaN(P.angle)?L:ql(P.angle,L,g,N?.012:.035,2e-4),P.moving=P.angle!==L,w(P,R),E|=At|Na,P.moving&&(v=!0)})),v?E|Yn:E}}}const fs=72,tM=.055;function nM(i,e){const t=[[1,0,!1],[1,.1,!1],[.98,.14,!1],[.93,.19,!1],[.9,.24,!0],[.86,e-.12,!0],[.845,e-.05,!1],[.8,e,!1],[.72,e,!1],[.7,e-.04,!1]],n=([f,u,p],_)=>{const m=_/fs*Math.PI*2,x=i*f-(p&&_%3===0?tM:0);return[Math.sin(m)*x,Math.cos(m)*x,u]},s=[];for(let f=0;f<t.length-1;f++)for(let u=0;u<fs;u++){const p=n(t[f],u),_=n(t[f],u+1===fs?0:u+1),m=n(t[f+1],u),x=n(t[f+1],u+1===fs?0:u+1);s.push(...p,...m,..._,..._,...m,...x)}const r=t[t.length-1];for(let f=0;f<fs;f++)s.push(...n(r,f),0,0,r[1],...n(r,f+1===fs?0:f+1));const a=new Ft;a.setAttribute("position",new ht(s,3));const o=vv(a,.6),l=new Lt(.13,i*.62,.05).translate(0,i*.52,e),c=new Lt(.13,.05,e-.34).rotateX(.03).translate(0,i*.885,e/2+.05),h=[nn(o,"#1f1e1d"),nn(l,"#efe8d6"),nn(c,"#efe8d6")],d=Ia(h);for(const f of h)f.dispose();return d}function iM(i){const e=new vt,t=new Ht({vertexColors:!0,roughness:.42,clearcoat:.15,clearcoatRoughness:.5}),n={};for(const h of["sm","md","lg"]){const{r:d,h:f}=$t.knob[h];n[h]=Ut(Bn(nM(d,f),t,Er.filter(u=>u.size===h).length)),e.add(n[h])}const s={sm:0,md:0,lg:0};let r,a=!0;const o=Er.flatMap(h=>{const d=s[h.size]++,f=i.ui.controls.get(h.id),u=f?.kind==="knob"?f:void 0,p={...h,mesh:n[h.size],index:d,control:u,shown:NaN,moving:!0,hover:0,hovered:!1,pressed:!1};return u&&i.onDispose(u.subscribe(()=>{p.moving=a=!0,r?.(h.id)})),[p]}),l=new qe,c=new Oe;return{object:e,onChange:h=>r=h,setHover(h){for(const d of o)d.hovered=d.id===h;a=!0},setPressed(h,d){for(const f of o)f.id===h&&(f.pressed=d)},update(h){if(!a)return 0;a=!1;let d=0;for(const f of o){if(f.moving){const p=f.control?.norm()??0,_=f.pressed||i.motion.reduced||Number.isNaN(f.shown);f.shown=_?p:ql(f.shown,p,h,.04),f.moving=f.shown!==p,f.mesh.setMatrixAt(f.index,l.makeRotationZ(-Mv(f.shown)).setPosition(f.x,f.y,0).premultiply(f.unit.matrix)),f.mesh.instanceMatrix.needsUpdate=!0,d|=At}const u=f.hovered?1:0;(f.hover!==u||!f.mesh.instanceColor)&&(f.hover=Ki(f.hover,u,h,.12),f.mesh.setColorAt(f.index,c.setScalar(1+.25*f.hover)),f.mesh.instanceColor.needsUpdate=!0,d|=At),(f.moving||f.hover!==u)&&(a=!0)}return a?d|Yn:d}}}const ps=.03,sM=["sm","md","lg"],An={segments:270,hold:.5,fade:.2,opacity:1},Mo=i=>Object.fromEntries(sM.map(e=>[e,i($t.knob[e].r)]));function So(i,e){return new pn({color:i,transparent:!0,opacity:e,depthWrite:!1,fog:!1})}function rM(i){const{tickIn:e,tickOut:t}=$t.knob,n=[],s=[];for(let a=0;a<=An.segments;a++){const o=kt.degToRad(-135+270*a/An.segments);for(const l of[i+e,i+t])n.push(Math.sin(o)*l,Math.cos(o)*l,0);a<An.segments&&s.push(a*2,a*2+2,a*2+1,a*2+1,a*2+2,a*2+3)}const r=new Ft;return r.setAttribute("position",new ht(n,3)),r.setIndex(s),r}const yl=(i,e)=>new Sr(i,e,72,1,kt.degToRad(-50),kt.degToRad(280));function Uh(i,e,t){const n=new ks,[s,r]=[i/2,e/2];return n.moveTo(-s+t,-r),n.lineTo(s-t,-r).absarc(s-t,-r+t,t,-Math.PI/2,0,!1),n.lineTo(s,r-t).absarc(s-t,r-t,t,0,Math.PI/2,!1),n.lineTo(-s+t,r).absarc(-s+t,r-t,t,Math.PI/2,Math.PI,!1),n.lineTo(-s,-r+t).absarc(-s+t,-r+t,t,Math.PI,Math.PI*1.5,!1),n}const Ms={line:.14,edge:.08};function Ld({marks:i},e,t){const n=[nn(e,i.focus),nn(t,i.edge)],s=Ia(n);for(const r of n)r.dispose();return s}function Oh(i,e){const t=e+.36,n=t+Ms.line;return Ld(i,yl(t,n),yl(n,n+Ms.edge))}function Fh(i,e,t){const n=(s,r)=>{const a=Uh(e+r*2,t+r*2,.15+r);return a.holes.push(Uh(e+s*2,t+s*2,.15+s)),new Vl(a,6)};return Ld(i,n(0,Ms.line),n(Ms.line,Ms.line+Ms.edge))}const aM=.32;function oM(i){const e=new vt,t=new Map(Aa.map(L=>{const C=new vt;return C.matrixAutoUpdate=!1,C.matrix.copy(L.matrix),e.add(C),[L,C]})),n=L=>t.get(L),s=Mo(L=>yl(L+.38,L+.44)),r=new rt(s.md,So("#e8e2d0",0)),a=new rt(new zt(1,1),So("#e8e2d0",0)),o={knob:!1,row:!1},l=Mo(rM),c=new rt(l.md,So(Hi(Sv.blue,1.2),0));let h=null,d=0,f=!1;const u=new Map(Aa.map(L=>[L,Mo(C=>Oh(L,C))])),p=Oh(Pt,it.ringR-.3),_=Fh(Pt,Ot.slotW+.3,Ot.slotLen+.3),m=new Map,x=(L,C,D)=>{const k=`${L.device.id} ${C.toFixed(2)}x${D}`;let V=m.get(k);return V||m.set(k,V=Fh(L,C,D)),V},v=new pn({vertexColors:!0,fog:!1,toneMapped:!1}),M=new rt(_,v);M.visible=!1;let S=null,T=null;const w=new Set;let g=!1,E=!1;for(const L of[r,a,c])L.visible=!1;a.position.z=r.position.z=c.position.z=M.position.z=ps,a.renderOrder=1,r.renderOrder=c.renderOrder=2,n(Pt).add(r,a,c,M);const P=L=>Er.find(C=>C.id===L),R=(L,C)=>{const D=P(L);D&&(h=L,d=C,n(D.unit).add(c),c.geometry=l[D.size],c.position.set(D.x,D.y,ps),f=g=!0)},N=()=>{const L=h?i.ui.controls.get(h):void 0;if(L?.kind!=="knob")return;const C=Math.round(L.norm()*An.segments),D=L.bipolar?An.segments/2:0;c.geometry.setDrawRange(Math.min(D,C)*6,Math.abs(C-D)*6)};return{object:e,setHover(L){if(S=L&&L.kind!=="key"?L.id:null,o.knob=L?.kind==="knob",o.row=!1,L?.kind==="knob"){const C=P(L.id);C&&(n(C.unit).add(r),r.material.color.set(C.unit.marks.hover),r.geometry=s[C.size],r.position.set(C.x,C.y,ps))}else if(L?.kind==="option"){const C=Ns.find(D=>D.id===L.id&&D.index===L.index);C&&!C.pad&&(o.row=!0,n(C.unit).add(a),a.material.color.set(C.unit.marks.hover),a.scale.set(C.hit.w,C.hit.h,1),a.position.set(C.hit.x,C.hit.y,ps/2))}g=E=!0},setFocus(L){T=L&&L.kind!=="key"?L.id:null,M.visible=!1,M.rotation.x=0;const C=(D,k,V,z)=>{D.add(M),M.geometry=k,M.position.set(V,z,ps),M.visible=!0};if(L?.kind==="knob"){const D=P(L.id);D&&C(n(D.unit),u.get(D.unit)[D.size],D.x,D.y)}else if(L?.kind==="button"&&L.id===it.id)C(n(Pt),p,it.x,it.y);else if(L?.kind==="button"){const D=Kl.find(k=>k.id===L.id);if(D){const k=yd(D),V=Math.max(k.w,bh(D.unit,D.label)+.3);C(n(D.unit),x(D.unit,V,k.h),k.x,k.y)}}else if(L?.kind==="option"){const D=Ns.find(k=>k.id===L.id&&k.index===L.index);if(D?.pad)C(n(D.unit),x(D.unit,D.hit.w,D.hit.h),D.hit.x,D.hit.y);else if(D){const k=D.hit.x-D.hit.w/2,V=Math.max(k+D.hit.w,D.x+aM+bh(D.unit,D.text)+.12);C(n(D.unit),x(D.unit,V-k,D.hit.h-.12),(k+V)/2,D.hit.y)}}else if(L?.kind==="wheel"){const D=Ti.find(k=>k.id===L.id);D&&(C(e,_,0,0),M.rotation.x=-Math.PI/2,M.position.set(D.x,_n.y+ps,D.z))}g=E=!0},setPressed(L,C){C?w.add(L):w.delete(L),C?R(L,1/0):h===L&&(d=An.hold+An.fade),g=!0},knobChanged(L){w.has(L)?f=g=!0:(L===S||L===T)&&R(L,An.hold+An.fade)},update(L){if(!g)return 0;g=!1;let C=E?At:0;E=!1;for(const[D,k,V]of[[r,o.knob,.55],[a,o.row,.1]]){const z=k?V:0,Z=D.material;Z.opacity!==z&&(Z.opacity=Ki(Z.opacity/V,k?1:0,L,.12)*V,Math.abs(Z.opacity-z)<.001?Z.opacity=z:g=!0,D.visible=Z.opacity>0,C|=At)}if(h){f&&(f=!1,N(),C|=At),d!==1/0&&(d-=L,d>0&&(g=!0));const D=kt.clamp(d/An.fade,0,1)*An.opacity;D!==c.material.opacity&&(c.material.opacity=D,C|=At),c.visible=D>0,d<=0&&(h=null)}return g?C|Yn:C},dispose(){for(const L of[s,l,...u.values()])for(const C of Object.values(L))C.dispose();for(const L of m.values())L.dispose();_.dispose()}}}const{ringR:Bi,gapR:ki,capR:ti,ringH:_i,capH:dr}=it,Dd=.075,Fi=.125,Id="#e8e2d0",kh={on:.15,off:.25},zh={down:.08,up:.14},vi={amber:new Oe("#ff9620"),lampOff:new Oe("#3a2412"),lampOn:Hi("#ff9620",1.15),lampHot:Hi("#ffd9a0",1.7),rimOff:new Oe("#0a0705"),rimOn:Hi("#ff9620",1.4),rimHot:Hi("#ffd9a0",1.5)},xa=(i,e=128)=>new Gl(i.map(([t,n])=>new ae(t,n)),e).rotateX(Math.PI/2);function lM(i){const{canvas:t,ctx:n}=rn(1024,1024),s=1024/(2*Bi),r=.215,a=.11*r,o=(ki+Bi)/2-r*Ua;n.translate(1024/2,1024/2),n.fillStyle=Id,n.font=`600 ${r*s}px ${Gs}`,n.textAlign="center";const l=[...Pa].map(h=>({text:h,w:n.measureText(h).width/s}));let c=-(l.reduce((h,d)=>h+d.w+a,0)-a)/2;for(const{text:h,w:d}of l)n.save(),n.rotate((c+d/2)/o),n.fillText(h,0,-o*s),n.restore(),c+=d+a;return mn(t,i)}function cM(i){const{canvas:t,ctx:n}=rn(1024,1024);n.fillStyle="#808080",n.fillRect(0,0,1024,1024),n.lineWidth=.8;for(let r=2;r<1024/2;r+=.7){n.strokeStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.22})`,n.beginPath();const a=Math.random()*Math.PI*2;n.arc(1024/2,1024/2,r,a,a+2+Math.random()*4.2),n.stroke()}const s=mn(t,i);return s.colorSpace=kn,s}function hM(){const i=[[ti,-.4],[ti,dr-.1]];for(let s=1;s<=8;s++){const r=s/8*Math.PI/2;i.push([ti-.1+.1*Math.cos(r),dr-.1+.1*Math.sin(r)])}for(let s=1;s<=20;s++){const r=1-s/20;i.push([(ti-.1)*r,dr-Dd*(1-r*r)**2])}const e=xa(i),{position:t,uv:n}=e.attributes;for(let s=0;s<n.count;s++)n.setXY(s,t.getX(s)/(2*ti)+.5,t.getY(s)/(2*ti)+.5);return e}function Bh(i,e,t,n){const r=256/i,{canvas:a,ctx:o}=rn(256,256),l=o.createRadialGradient(256/2,256/2,e*r,256/2,256/2,t*r);for(const[h,d]of n)l.addColorStop(h,`rgba(255,255,255,${d})`);o.fillStyle=l,o.fillRect(0,0,256,256),e>0&&(o.globalCompositeOperation="destination-out",o.beginPath(),o.arc(256/2,256/2,e*r,0,Math.PI*2),o.fill());const c=new rt(new zt(i,i),new pn({map:mn(a,1),color:0,transparent:!0,depthWrite:!1,blending:_a,fog:!1}));return c.renderOrder=5,c}function uM(i){const{x:e,y:t,w:n,h:s}=it.plate,r=280,{canvas:a,ctx:o}=rn(n*r,s*r);o.fillStyle="#302f2d",o.fillRect(0,0,a.width,a.height),o.globalCompositeOperation="destination-in";for(const[_,m,x]of[[a.width,0,n],[0,a.height,s]]){const v=o.createLinearGradient(0,0,_,m),M=.3/x;v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(M,"#000"),v.addColorStop(1-M,"#000"),v.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=v,o.fillRect(0,0,a.width,a.height)}o.globalCompositeOperation="source-over";const{text:l,size:c}=it.label,h=c*r;o.fillStyle=Id,o.font=`600 ${h}px ${Gs}`,o.letterSpacing=`${.02*h}px`,o.textAlign="center",o.fillText(l,(it.x-e+n/2)*r,(s/2-(it.label.y-t))*r+Ua*h);const d=rn(512,512),f=d.ctx.createImageData(512,512);for(let _=0;_<f.data.length;_+=4)f.data.fill(90+Math.random()*90,_,_+3),f.data[_+3]=255;d.ctx.putImageData(f,0,0),d.ctx.filter="blur(1px)",d.ctx.drawImage(d.canvas,0,0);const u=mn(d.canvas,i);u.colorSpace=kn,u.wrapS=u.wrapT=Ts,u.repeat.set(n/1.3,s/1.3);const p=new rt(new zt(n,s),new vn({map:mn(a,i),transparent:!0,roughness:.62,bumpMap:u,bumpScale:1.4}));return p.position.set(e,t,.004),p.receiveShadow=!0,p.renderOrder=1,p}function dM({maxAnisotropy:i,motion:e}){const t=new vt;t.matrixAutoUpdate=!1,t.matrix.copy(Pt.matrix);const n=new vt;n.position.set(it.x,it.y,0);const s=new vt,r=uM(i);t.add(n,r);const a=Ut(new rt(xa([[Bi,-.05],[Bi,_i-.05],[Bi-.015,_i-.018],[Bi-.05,_i],[ki+.05,_i],[ki+.012,_i-.012],[ki,_i-.05],[ki,-.4]]),new Ht({color:"#1d1c1b",roughness:.42,clearcoat:.25,clearcoatRoughness:.4}))),o=Ut(new rt(new Fs(Bi,96).translate(0,0,_i+.002),new vn({map:lM(i),transparent:!0,roughness:.55})),!1),l=new rt(new Sr(ti-.1,ki,96).translate(0,0,.02),new pn({color:"#060505"})),c=new rt(new Sr(ti+.012,ki-.004,96).translate(0,0,.03),new pn({fog:!1})),h=Bh(5,ti,2.4,[[0,.55],[.18,.22],[.5,.06],[1,0]]);h.position.z=_i+.012,n.add(a,o,l,c,h,s);const d=Ut(new rt(hM(),new Ht({color:"#c9c1b3",metalness:1,roughness:.36,bumpMap:cM(i),bumpScale:.35}))),f=dr-Dd,u=Ut(new rt(xa([[Fi+.045,f-.02],[Fi+.045,f+.012],[Fi+.03,f+.022],[Fi,f+.012]],48),new Ht({color:"#17120d",roughness:.4})),!1),p=new rt(xa([[Fi,f],[Fi*.92,f+.022],[Fi*.6,f+.042],[0,f+.05]],48),new pn({fog:!1})),_=Bh(1.25,0,.625,Array.from({length:11},(g,E)=>[E/10,.75*(1-E/10)**2.6]));_.position.z=dr+.012,s.add(d,u,p,_);let m={lamp:0,rim:0,press:0,white:0,plate:0},x=!1,v=!1,M=0,S=0,T=-1,w=!0;return{object:t,set(g){Object.keys(g).every(E=>g[E]===m[E])||(m=g,w=!0)},setHover(g){g!==x&&(x=g,w=!0)},setPressed(g){g!==v&&(v=g,w=!0)},update(g){if(!w)return 0;const E=x||v?1:0,P=v?1:0;M=e.reduced?E:Ki(M,E,g,E?kh.on:kh.off),S=e.reduced?P:Ki(S,P,g,P?zh.down:zh.up),w=M!==E||S!==P;const{white:R}=m,N=Math.max(m.lamp,M),L=Math.max(m.rim,M);p.material.color.copy(vi.lampOff).lerp(vi.lampOn,N).lerp(vi.lampHot,R),_.material.color.copy(vi.amber).multiplyScalar(N*.6+R*.7),c.material.color.copy(vi.rimOff).lerp(vi.rimOn,L).lerp(vi.rimHot,R*.6),h.material.color.copy(vi.amber).multiplyScalar(L*.36+R*.25),r.visible=m.plate>0,r.material.opacity=m.plate;let C=At;const D=-.2*Math.max(m.press,S);return D!==T&&(T=s.position.z=D,C|=Na),w?C|Yn:C}}}const fM={display:128,steps:64},pM="#0d0a07",Hh=1.35,yo=.12,Gh={start:.25,ramp:.15},$l=i=>Iv.find(e=>e.id===i);function Vh(i,e,t,n){const{x:s,y:r,w:a,h:o,unit:l}=$l(e),c=fM[e],{canvas:h,ctx:d}=rn(a*c,o*c),f=mn(h,t),u=Ut(new rt(new fn(a+.3,o+.3,yo+.1,3,.07),new Ht({color:"#0c0c0c",roughness:.35})));u.position.set(s,r,(yo-.1)/2);const p=new Ht({color:"#000000",emissive:"#ffffff",emissiveMap:f,emissiveIntensity:Hh,roughness:.12,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.6}),_=new rt(new zt(a,o),p);_.position.set(s,r,yo+.006),_.receiveShadow=!0;const m=new vt;return m.matrixAutoUpdate=!1,m.matrix.copy(l.matrix),m.add(u,_),i.add(m),{redraw(){d.fillStyle=pM,d.fillRect(0,0,h.width,h.height),d.save(),d.scale(c,c),n(d),d.restore(),f.needsUpdate=!0},setBrightness:x=>p.emissiveIntensity=Hh*x}}const js=.8;function mM(i,e,t){const{w:n,h:s}=$l("display");i.textBaseline="alphabetic",i.textAlign="left",i.fillStyle="#b9782c",i.font=`500 0.62px ${Is}`;const r=e.toUpperCase();i.fillText(r,js,s/2+.22);const a=r?js+i.measureText(r).width+.6:js,o=n-js-a,l=d=>i.font=`600 ${d}px ${Is}`;l(1.35);const c=Math.max(.8,Math.min(1.35,1.35*o/Math.max(i.measureText(t).width,.01)));l(c);let h=t;for(;h.length>1&&i.measureText(h).width>o;)h=`${h.slice(0,-2).trimEnd()}…`;i.textAlign="right",i.fillStyle="#ffb347",i.fillText(h,n-js,s/2+c*.35)}function gM(i,e){const{w:t,h:n,cols:s=16,rows:r=4,padX:a=0,padY:o=0}=$l("steps"),l=(t-2*a)/s,c=(n-2*o)/r;i.textBaseline="alphabetic",e.slice(0,s*r).forEach((h,d)=>{const f=a+d%s*l,u=o+Math.floor(d/s)*c;i.fillStyle=h.play?"#1d3f86":h.kind==="empty"?"#150f09":"#2a1c0c",i.beginPath(),i.roundRect(f+.06,u+.06,l-.12,c-.12,.1),i.fill(),d%4===0&&(i.fillStyle="#5a4526",i.fillRect(f+.06,u+.16,.06,c-.32)),i.textAlign="left",i.fillStyle=h.play?"#9dbfff":"#8a6a3a",i.font=`500 0.48px ${Is}`,i.fillText(String(d+1),f+.22,u+.5),h.text&&(i.textAlign="center",i.fillStyle=h.play?"#e4eeff":h.kind==="rest"?"#b9782c":h.kind==="tie"?"#6fa2ff":"#ffb347",i.font=`600 0.72px ${Is}`,i.fillText(h.text,f+l/2,u+c-.24,l-.2)),h.next&&(i.strokeStyle="#ff5a4a",i.lineWidth=.06,i.beginPath(),i.roundRect(f+.09,u+.09,l-.18,c-.18,.08),i.stroke())})}function xM(i){const{display:e,seqView:t}=i.ui,n=new vt,s=Vh(n,"display",i.maxAnisotropy,d=>{const{name:f,value:u}=e.get();mM(d,f,u)}),r=Vh(n,"steps",i.maxAnisotropy,d=>gM(d,t.cells()));let a=!0,o=!0,l="",c=1/0,h=!1;return i.onDispose(e.subscribe(()=>a=!0)),i.onDispose(t.subscribe(()=>o=!0)),{object:n,setPowered(d,f){d!==h&&(h=d,c=f?0:1/0)},update(d){let f=0;if(a&&(a=!1,s.redraw(),f|=At),o){o=!1;const u=t.cells().map(p=>`${p.text}${p.play?">":""}${p.next?"<":""}`).join("|");u!==l&&(l=u,r.redraw(),f|=At)}if(c>=0){c+=d;const u=i.motion.reduced?1:Math.min(1,Math.max(0,(c-(h?Gh.start:0))/Gh.ramp)),p=u===1,_=h?u:1-u;s.setBrightness(_),r.setBrightness(_),c=p?-1:c,f|=p?At:At|Yn}return f}}}const{legX:Wh,legT:Xh,depth:Ca,radius:_M}=xv;function vM(){const i=Hs(Jt.tiltDeg),e=r=>({x:-(Jt.frontEdgeZ-r*Math.cos(i)-Ca*Math.sin(i)),y:Jt.frontEdgeY+r*Math.sin(i)-Ca*Math.cos(i)}),t=e(1.2),n=e(11.2),s=new ks;return s.moveTo(t.x+.2,0),s.lineTo(n.x,0),s.quadraticCurveTo(n.x+.5,0,n.x+.45,.6),s.lineTo(n.x,n.y+.12),s.lineTo(t.x,t.y+.12),s.quadraticCurveTo(t.x-.5,t.y-.6,t.x-.3,.5),s.quadraticCurveTo(t.x-.2,0,t.x+.2,0),s}function Yh(){const{r:i,len:e,collarR:t,collarLen:n,bootR:s,bootLen:r}=ga.plug;let a=.1;const o=(h,d,f)=>{const u=new Wn(d,h,f,24).translate(0,a+f/2,0);return a+=f,u},l=[o(.7,.7,.3)];a-=.1;const c=[o(t,t,n),o(i,i-.06,e),o(s+.05,.36,r)];return{metal:l,black:c}}function MM(i,e){const t=new vt,n=(x,v,M=!0,S=!0)=>{const T=Ut(new rt(x,v),M,S);return t.add(T),T};n(new fn(Jt.w,Jt.h,Ca,4,_M).translate(0,0,-Ca/2).applyMatrix4(Ln.matrix),new Ht({color:"#dcd5c7",roughness:.5,clearcoat:.12,clearcoatRoughness:.5}));const s=n(new zt(Jt.w,Jt.h).translate(0,0,.004).applyMatrix4(Ln.matrix),new Ht({map:pd(Ln,e),transparent:!0,depthWrite:!1,roughness:.5}),!1);s.renderOrder=1;const r=[-1,1].map(x=>new Tr(vM(),{depth:Xh-.3,bevelSize:.12,bevelThickness:.15,bevelSegments:3}).rotateY(Math.PI/2).translate(Jt.x+x*Wh-(Xh-.3)/2,.12,0)),a=Rn(r,!0);a.setAttribute("color",new Yt(new Float32Array(a.attributes.position.count*3).fill(1),3)),n(a,i);const o=new U(0,1,0),{out:l}=fd,{synthIn:c}=ga,h=Yh(),d=Yh(),f=new qe().makeRotationX(Math.PI/2).setPosition(l.x,l.y,0).premultiply(Ln.matrix),u=new qe().makeRotationFromQuaternion(new ji().setFromUnitVectors(o,new U(...c.dir))).setPosition(c.x,c.y,c.z),p=new Wn(1.05,1.05,.12,32).translate(0,.06,0);for(const x of[p,...h.metal,...h.black])x.applyMatrix4(f);for(const x of[...d.metal,...d.black])x.applyMatrix4(u);const _=new ku(ga.path.map(x=>new U(...x)),!1,"centripetal");n(Rn([p,...h.metal,...d.metal]),new vn({color:"#8d8880",metalness:1,roughness:.35})),n(Rn([...h.black,...d.black,new Wl(_,160,ga.radius,10)]),new Ht({color:"#1b1a19",roughness:.55}));const m=n(Rn([-1,1].map(x=>new zt(5.5,18).rotateX(-Math.PI/2).translate(Jt.x+x*Wh,.035,-32.3)),!0),new pn({map:gd(),transparent:!0,depthWrite:!1,toneMapped:!1}),!1,!1);return m.renderOrder=-1,t}const SM={unit:Ln,...fd.outLed,scale:1.28,color:"amber",halo:1.5};function yM(i,e,t){const{seqView:n}=i.ui,s=()=>n.cells().findIndex(c=>c.play);let r=s(),a=!0,o=!1;i.onDispose(n.subscribe(()=>a=!0));const l=c=>{o=c,e.set(t,c?li.amber:Ji.amber,c)};return{object:new vt,update(){if(o&&!i.motion.reduced&&l(!1),a){a=!1;const c=s();i.motion.reduced?l(c>=0):c>=0&&c!==r&&n.cells()[c].kind==="note"&&l(!0),r=c}return o&&!i.motion.reduced?Yn:0}}}const qh=30;function EM(){const{radius:i,width:e}=Ot,t=Array.from({length:qh*4},(o,l)=>{const c=l/(qh*4)*Math.PI*2,h=i-(l%4<2?0:.07);return new ae(Math.cos(c)*h,Math.sin(c)*h)}),n=new Tr(new ks(t),{depth:e-.2,bevelSize:.1,bevelOffset:-.1,bevelThickness:.1,bevelSegments:2});n.translate(0,0,-1.3/2).rotateY(Math.PI/2);const s=new Lt(e-.16,.06,.22).translate(0,i,0),r=[nn(n,"#1f1e1d"),nn(s,"#efe8d6")],a=Ia(r);for(const o of r)o.dispose();return a}function bM(i){const e=new vt,t=EM();let n=!0;const s=Ti.map(r=>{const a=new Ht({vertexColors:!0,roughness:.6}),o=Ut(new rt(t,a));o.position.set(r.x,Ot.axisY,r.z),e.add(o);const l=i.ui.controls.get(r.id),c=l?.kind==="wheel"?l:void 0,h={id:r.id,mesh:o,control:c,position:NaN,moving:!0,hover:0,hovered:!1,pressed:!1};return c&&i.onDispose(c.subscribe(()=>{h.moving=n=!0})),h});return{object:e,setHover(r){for(const a of s)a.hovered=a.id===r;n=!0},setPressed(r,a){for(const o of s)o.id===r&&(o.pressed=a)},update(r){if(!n)return 0;n=!1;let a=0;for(const o of s){if(o.moving){const c=o.control?.value()??0,h=o.control&&!o.control.bipolar?c*2-1:c,d=o.pressed||i.motion.reduced||Number.isNaN(o.position);o.position=d?h:ql(o.position,h,r,.045),o.moving=o.position!==h,o.mesh.rotation.x=-Hs(Ot.throwDeg)*o.position,a|=At}const l=o.hovered?1:0;o.hover!==l&&(o.hover=Ki(o.hover,l,r,.12),o.mesh.material.color.setScalar(1+.25*o.hover),a|=At),(o.moving||o.hover!==l)&&(n=!0)}return n?a|Yn:a}}}const wM=.05;function TM(i,e){const t=[],n={ui:i,maxAnisotropy:e.maxAnisotropy,motion:{reduced:!1},onDispose:v=>t.push(v)},s=new vt;s.name="synth";const r=new Lv(n),a=iM(n),o=Uv(n,r),l=Ov(n,r,[SM]),c=yM(n,r,l.extra[0]),h=eM(n,r),d=bM(n),f=xM(n),u=dM(n),p=oM(n);r.build(),a.onChange(p.knobChanged);const{maxAnisotropy:_}=n,m=Fv(_);s.add(kv(_,m),zv(_,Td()),MM(m,_),f.object,l.object,o.object,a.object,h.object,d.object,u.object,p.object,r.object),s.updateMatrixWorld(!0);const x=[a,o,h,d,f,u,p,c,r];return{root:s,hitTest:Zv(s),anchorOf:(v,M)=>Kv(v,M).applyMatrix4(s.matrixWorld),setHover(v){a.setHover(v?.kind==="knob"?v.id:null),o.setHover(v),d.setHover(v?.kind==="wheel"?v.id:null),u.setHover(v?.kind==="button"&&v.id===it.id),p.setHover(v)},setFocus:p.setFocus,setPressed(v,M){v.kind==="knob"?(a.setPressed(v.id,M),p.setPressed(v.id,M)):v.kind==="wheel"?d.setPressed(v.id,M):v.kind==="button"&&v.id===it.id?u.setPressed(M):o.setPressed(v,M)},setReducedMotion(v){n.motion.reduced=v},setPowered(v,M=!0){r.setPowered(v,M&&!n.motion.reduced),f.setPowered(v,M&&!n.motion.reduced)},setPower:u.set,update(v){const M=Math.min(v,wM);let S=0;for(const T of x)S|=T.update(M);return{dirty:(S&At)!==0,shadow:(S&Na)!==0,active:(S&Yn)!==0}},dispose(){for(const v of t)v();s.removeFromParent(),p.dispose(),s.traverse(v=>{if(v instanceof rt){v instanceof Nu&&v.dispose(),v.geometry.dispose();for(const M of[v.material].flat()){for(const S of Object.values(M))S instanceof Bt&&S.dispose();M.dispose()}}})}}}const ws=24,Nd={...dd,..._l.controls},AM=2*Jt.originZ-Jt.frontEdgeZ,Qn={elevation:[8,86],distance:[28,260],distancePortrait:480,target:new hi(new U(-32,0,-40),new U(32,14,22)),keepOut:new hi(new U(-66.4/2-4,-1,AM-4),new U(Ct.totalW/2+4,18,Ct.frontZ+4))},El=(i,e,t,n,s,r)=>[i,e].flatMap(a=>[t,n].flatMap(o=>[s,r].map(l=>new U(a,o,l)))),Ud=(i,e,t=0)=>[-.5,.5].flatMap(n=>[-.5,.5].map(s=>new U(e.x+n*e.w,e.y+s*e.h,t).applyMatrix4(i.matrix))),Od=(i,e)=>i.device.sections.filter(t=>!e||e.includes(t.id)).flatMap(t=>Ud(i,t)),Zh=Ct.totalW/2,Fd=Ud(Ln,{x:0,y:0,w:Jt.w,h:Jt.h},Jt.thickness),RM={az:-7,el:47,margin:.965,points:[...El(-Zh,Zh,0,7,Ct.backZ,Ct.frontZ),...Fd]},wi=(i,e,t,n=.97)=>({az:0,el:e,margin:n,points:Od(i,t),sections:t}),CM=["voice","osc1","osc2","mixer","lpf","hpf","filterEnv","ampEnv"],PM=["effects","arp","chord"],Kh=[wi(Pt,70,["effects"]),wi(Pt,70,["arp","chord"])],Jh=[wi(Ln,58,["steps","slots"]),wi(Ln,58,["transport","clock"])],Vs=[{id:"overview",name:"全体",frames:[RM]},{id:"panel",name:"パネル",frames:[{az:0,el:74,margin:.985,points:Od(Pt)}]},{id:"keys",name:"鍵盤",frames:[{az:0,el:54,margin:.97,points:El(-31,31,6,7.2,5.2,Ct.frontZ)}],portrait:[{az:0,el:54,margin:.98,points:El(-21.7,1.8,5.8,7,6.2,Ct.frontZ),bottomAlign:!0}]},{id:"sound",name:"音作り",frames:[wi(Pt,70,CM,.985),wi(Pt,70,["voice","osc1","lpf","hpf"]),wi(Pt,70,["osc2","mixer","filterEnv","ampEnv"])]},{id:"fx",name:"FX・コード",frames:[wi(Pt,70,PM,.985),...Kh],portrait:Kh},{id:"seq",name:"シーケンサー",frames:[{az:0,el:58,margin:.97,points:Fd,sections:["steps","slots","transport","clock"]},...Jh],portrait:Jh}],Os=i=>Math.max(0,Vs.findIndex(e=>e.id===i));function Ql(i,e){const{frames:t,portrait:n}=Vs[i];return n&&kd(e)?n:t}function LM(i,e){const t=Nd[i]?.section;if(!t)return{preset:Os(i==="pitch"||i==="mod"?"keys":"overview"),step:0};for(let n=0;n<Vs.length;n++){const s=Ql(n,e).findIndex(r=>r.sections?.includes(t));if(s>=0)return{preset:n,step:s}}return{preset:Os("panel"),step:0}}function $h(i,e,t){const n=Ql(i,t);return DM(n[Math.min(e,n.length-1)],t)}const kd=i=>i.width/i.height<.8,_s=Math.PI/180;function zd(i,e,t=new U){return t.set(Math.sin(i*_s)*Math.cos(e*_s),Math.sin(e*_s),Math.cos(i*_s)*Math.cos(e*_s))}function DM(i,e){const t=e.width/e.height,n=new hn(ws,t,1,1e3),s=zd(i.az,i.el),r=i.points.reduce((p,_)=>p.add(_),new U).divideScalar(i.points.length),a=Math.min(.5,e.bottom/e.height),o=2*i.margin,l=2*i.margin*(1-a),c=new U,h=new U,d=new U;let f=100;const u=()=>{n.position.copy(r).addScaledVector(s,f),n.lookAt(r),n.updateMatrixWorld()};for(let p=0;p<60;p++){u();let _=1/0,m=-1/0,x=1/0,v=-1/0;for(const T of i.points)d.copy(T).project(n),_=Math.min(_,d.x),m=Math.max(m,d.x),x=Math.min(x,d.y),v=Math.max(v,d.y);f*=Math.max((m-_)/o,(v-x)/l)**.8;const M=i.bottomAlign?-1+2*a+.03+(v-x)/2:a,S=f*Math.tan(ws/2*_s)*.8;c.setFromMatrixColumn(n.matrixWorld,0),h.setFromMatrixColumn(n.matrixWorld,1),r.addScaledVector(c,(_+m)/2*S*t).addScaledVector(h,((x+v)/2-M)*S)}return{az:i.az,el:i.el,dist:f,target:r}}const cn={sink:[0,.08],rise:[.08,.22],flash:[.04,.1],flashFade:[.16,.7],electronics:.1,view:[.12,1.6],plate:[.2,.6],light:[.2,1.3],rim:[.5,1.3],bar:1.3,end:1.6},Mi={rim:[0,.3],light:[.1,1],view:[.05,1.2],plate:[.75,1.15],end:1.2},Eo=.28,ms={low:.35,high:.75,period:3.5,still:.75},IM=30,NM=200,Bd=i=>Math.min(1,Math.max(0,i)),Tn=(i,[e,t])=>Bd((i-e)/(t-e)),Qh=i=>1-(1-i)**3,jh=i=>i<.5?4*i**3:1-(2-2*i)**3/2,jn=kt.lerp,bl=(i,e,t)=>new U(it.x+i,it.y+e,t).applyMatrix4(Pt.matrix);function bo({width:i,height:e}){const t=i<e,s=Math.max(4.2,(t?2.7:2.95)/(i/e));return{az:-3,el:t?66:60,dist:s/(2*Math.tan(kt.degToRad(ws/2))),target:bl(0,t?Math.min(-.7,1.35-s/2):-.45,.1)}}class UM{constructor(e){this.d=e,e.studio.setDaylight(0)}phase="standby";time=0;pointer=null;attended=!1;hovered=!1;light=0;plate=1;from={light:0,plate:1};sinceDrawn=0;centre=bl(0,0,it.ringH);edge=bl(it.ringR,0,it.ringH);get powered(){return this.phase==="opening"||this.phase==="on"}point(e){this.pointer=e,this.d.wake()}attend(e){this.attended=e,this.d.wake()}setPowered(e,t){const{hw:n,rig:s}=this.d;e===this.powered&&t||(this.from={light:this.light,plate:this.plate},this.time=0,this.phase=e?"opening":"closing",this.pointer=null,this.d.onChrome(!1),this.setHover(!1),e||n.setPowered(!1),(!t||s.reducedMotion)&&this.finish(t),this.d.wake())}resize(){if(this.powered)return;const e=this.phase==="closing"?Math.max(0,Mi.view[1]-this.time):0;this.d.rig.moveTo(bo(this.d.rig.viewport),e*1e3)}update(e){const t=this.time;this.time+=e;const n=s=>t<s&&this.time>=s;switch(this.phase){case"standby":return this.standBy(e);case"opening":this.open(n);break;case"closing":this.close(t);break}return this.phase!=="on"}standBy(e){const{hw:t,rig:n}=this.d,s=n.reducedMotion,r=this.nearness();if(this.setHover(this.attended||r>=1),this.sinceDrawn+=e,!s&&r===0&&this.sinceDrawn<.9/IM)return!0;this.sinceDrawn=0;const a=.5-.5*Math.cos(this.time/ms.period*Math.PI*2),o=s?ms.still:jn(ms.low,ms.high,a);return t.setPower({lamp:jn(o,1,kt.smoothstep(r,0,1)),rim:0,press:0,white:0,plate:1}),!s}setHover(e){e!==this.hovered&&(this.hovered=e,this.d.hw.setHover(e?{kind:"button",id:it.id}:null))}nearness(){const{rig:e}=this.d,t=e.toScreen(this.centre),n=e.toScreen(this.edge);if(!this.pointer||!t||!n)return 0;const s=Math.hypot(n.x-t.x,n.y-t.y);return Bd((3*s-Math.hypot(this.pointer.x-t.x,this.pointer.y-t.y))/(2*s))}open(e){const{hw:t,rig:n}=this.d,s=this.time;e(cn.electronics)&&t.setPowered(!0),e(cn.view[0])&&n.goTo(Os("overview"),{ms:(cn.view[1]-cn.view[0])*1e3}),e(cn.bar)&&this.d.onChrome(!0),this.show({lamp:1,rim:jn(1,Eo,Tn(s,cn.rim)),press:Tn(s,cn.sink)-Qh(Tn(s,cn.rise)),white:Tn(s,cn.flash)*(1-Qh(Tn(s,cn.flashFade))),plate:jn(this.from.plate,0,Tn(s,cn.plate)),light:jn(this.from.light,1,jh(Tn(s,cn.light)))}),s>=cn.end&&(this.phase="on")}close(e){const{rig:t}=this.d,n=this.time;e===0&&t.moveTo(bo(t.viewport),(Mi.view[1]-Mi.view[0])*1e3),this.show({lamp:jn(1,ms.low,Tn(n,Mi.rim)),rim:jn(Eo,0,Tn(n,Mi.rim)),press:0,white:0,plate:jn(this.from.plate,1,Tn(n,Mi.plate)),light:jn(this.from.light,0,jh(Tn(n,Mi.light)))}),!(n<Mi.end)&&(this.phase="standby",this.time=0)}finish(e){const{hw:t,rig:n,canvas:s}=this.d,r=this.phase==="opening";r?(t.setPowered(!0,!1),n.goTo(Os("overview"),{animate:!1,step:0}),this.d.onChrome(!0)):n.moveTo(bo(n.viewport),0),this.show({lamp:r?1:ms.still,rim:r?Eo:0,press:0,white:0,plate:r?0:1,light:r?1:0}),this.phase=r?"on":"standby",this.time=0,e&&s.animate([{opacity:0},{opacity:1}],NM)}show({light:e,...t}){this.light=e,this.plate=t.plate,this.d.hw.setPower(t),this.d.studio.setDaylight(e)}}const eu=120,wo=12;function jt(i,e="",t=""){const n=document.createElement(i);return e&&(n.className=e),n.textContent=t,n}function To(i,e){const t=jt("button","stage-btn",i);return t.type="button",t.addEventListener("click",e),t}function OM(i){const e=i.el.getAttribute("aria-label")??i.label;return e.startsWith(`${i.section} `)?i.label:e}function FM(i,e){if(e.kind==="key")return null;const t=i.controls.get(e.id);if(!t)return null;const n=OM(t);switch(t.kind){case"knob":return{name:n,value:t.text()};case"wheel":return{name:n,value:t.el.getAttribute("aria-valuetext")??""};case"button":return{name:n,value:t.momentary?"":t.isOn()?"ON":"OFF"};case"select":return{name:n,value:e.kind==="option"?t.options[e.index].label:""}}}const kM=[["つまみ","上下にドラッグ、またはホイール。Shiftで微調整、ダブルクリックで初期値"],["鍵盤","押すと発音。手前ほど強く、滑らせるとグリッサンド"],["PCキー","A〜' が鍵盤、Z / X でオクターブ"],["視点","余白をドラッグで回転、右ドラッグか2本指で移動、ホイールかピンチで拡大"],[`1〜${Vs.length}`,"視点の切り替え。4〜6は繰り返し押すと半分ずつ拡大"],["電源","もう一度押すと切れて、最初の画面に戻る。設定と録音は残る"],["全体に戻る","余白をダブルクリック"],["Tab","部品を順に選ぶ。矢印キーで値を変更"]];class zM{constructor(e,t,n){this.ui=e,this.wake=n;const s=jt("div","stage-views");s.setAttribute("role","group"),s.setAttribute("aria-label","視点"),this.presetButtons=Vs.map(({name:u},p)=>{const _=To("",()=>t.onPreset(p));return _.append(jt("span","stage-key",String(p+1)),u),_.setAttribute("aria-label",`視点 ${u}`),_.setAttribute("aria-keyshortcuts",String(p+1)),s.append(_),_});const r=jt("div","stage-help");r.hidden=!0;const a=jt("dl");for(const[u,p]of kM)a.append(jt("dt","",u),jt("dd","",p));r.append(a);const o=new Map,l=u=>{const p=this.el.dataset.open===u?"":u;this.el.dataset.open=p,r.hidden=p!=="help";for(const[_,m]of o)m.setAttribute("aria-expanded",String(p===_))},c=(u,p)=>{const _=To(p,()=>l(u));return _.setAttribute("aria-expanded","false"),o.set(u,_),_},h=jt("div","stage-tabs");h.append(c("midi","MIDI"),c("scale","Scale"),c("views","視点"));const d=c("help","?");d.setAttribute("aria-label","操作ヘルプ"),this.el.addEventListener("keydown",u=>{const p=this.el.dataset.open;u.key!=="Escape"||!p||(l(p),o.get(p).focus())});const f=To("2D",t.on2d);f.setAttribute("aria-label","2D表示に切り替え"),f.setAttribute("data-to-2d",""),this.bar.append(this.slot,s,h,f,d),this.tip.hidden=!0,this.tip.setAttribute("aria-hidden","true"),this.tip.append(this.tipName,this.tipValue),this.el.append(this.tip,r,this.bar)}el=jt("div","stage-ui");bar=jt("div","stage-bar");slot=jt("div","stage-slot");tip=jt("div","stage-tip");tipName=jt("span");tipValue=jt("b");presetButtons;tipSince=0;tipSize={w:0,h:0};tipTimer;adopt(e){this.slot.append(e)}setShown(e){this.el.classList.toggle("dark",!e),this.el.inert=!e,!e&&this.el.dataset.open&&this.el.querySelector("[aria-expanded=true]")?.click()}get inset(){return this.bar.offsetHeight+wo}onResize(e){const t=new ResizeObserver(e);return t.observe(this.bar),()=>t.disconnect()}setPreset(e){this.presetButtons.forEach((t,n)=>t.setAttribute("aria-pressed",String(n===e)))}setTooltip(e,t,n,s){const r=e&&FM(this.ui,e);if(!r){this.tipSince=0,clearTimeout(this.tipTimer),this.tip.hidden=!0;return}if(this.tipSince||(this.tipSince=n,this.tipTimer=window.setTimeout(this.wake,eu+5)),this.tip.hidden&&!s&&n-this.tipSince<eu)return;(this.tip.hidden||this.tipName.textContent!==r.name||this.tipValue.textContent!==r.value)&&(this.tip.hidden=!1,this.tipName.textContent=r.name,this.tipValue.textContent=r.value,this.tipSize={w:this.tip.offsetWidth,h:this.tip.offsetHeight});const{w:a,h:o}=this.tipSize,l=Math.min(innerWidth-a-8,Math.max(8,(t?.x??innerWidth/2)-a/2)),c=t?Math.max(8,t.y-wo-o):wo;this.tip.style.transform=`translate(${Math.round(l)}px, ${Math.round(c)}px)`}}const BM=.08,HM=600,ei=i=>({...i,target:i.target.clone()}),GM=i=>i<.5?4*i**3:1-(2-2*i)**3/2;class VM{constructor(e){this.wake=e}camera=new hn(ws,1,5,900);reducedMotion=!1;onPreset=()=>{};vp={width:1,height:1,bottom:0};pose={az:0,el:50,dist:120,target:new U};goal=ei(this.pose);move=null;preset=null;step=0;moved=!0;dir=new U;ray=new gr;hit=new U;raycaster=new ju;ndc=new ae;get currentPreset(){return this.preset}get presetStep(){return this.step}get current(){return this.pose}get destination(){return this.goal}get viewport(){return this.vp}resize(e){if(this.vp=e,this.camera.aspect=e.width/e.height,this.preset!==null){const t=$h(this.preset,this.step,e);this.move?(this.move.to=t,this.goal=ei(t)):this.jump(t)}this.moved=!0,this.wake()}goTo(e,{animate:t=!0,step:n,ms:s=HM}={}){this.step=n??(e===this.preset?(this.step+1)%Ql(e,this.vp).length:0),this.preset=e,this.onPreset(e);const r=$h(e,this.step,this.vp);t&&!this.reducedMotion?this.animate(this.pose,r,s):this.jump(r),this.wake()}moveTo(e,t){this.leavePreset(),t>0&&!this.reducedMotion?this.animate(this.pose,e,t):this.jump(e),this.wake()}stop(){this.move&&this.leavePreset(),this.move=null,this.goal=ei(this.pose)}rotate(e,t){this.free();const n=220/this.vp.height;this.goal.az-=e*n,this.goal.el=kt.clamp(this.goal.el+t*n,...Qn.elevation),this.wake()}pan(e,t){this.free();const n=this.goal,s=2*n.dist*Math.tan(kt.degToRad(ws/2))/this.vp.height,r=kt.degToRad(n.az),a=kt.degToRad(n.el),o=-e*s,l=-t*s/Math.max(.35,Math.sin(a));n.target.x+=o*Math.cos(r)+l*Math.sin(r),n.target.z+=-o*Math.sin(r)+l*Math.cos(r),Qn.target.clampPoint(n.target,n.target),this.wake()}zoom(e,t,n){this.free();const s=this.goal,[r,a]=Qn.distance,o=kt.clamp(s.dist*e,r,kd(this.vp)?Qn.distancePortrait:a),l=o/s.dist;s.dist=o,this.rayAt(t,n,this.raycaster);const{origin:c,direction:h}=this.raycaster.ray,d=(s.target.y-c.y)/h.y;d>0&&d<600&&(Qn.target.clampPoint(this.hit.copy(h).multiplyScalar(d).add(c),this.hit),s.target.x+=(this.hit.x-s.target.x)*(1-l),s.target.z+=(this.hit.z-s.target.z)*(1-l),Qn.target.clampPoint(s.target,s.target)),this.wake()}rayAt(e,t,n){return this.ndc.set(e/this.vp.width*2-1,1-t/this.vp.height*2),n.setFromCamera(this.ndc,this.camera),n}toScreen(e,t=!1){return t&&this.apply(this.goal),this.hit.copy(e).project(this.camera),t&&this.apply(this.pose),this.hit.z>1?null:{x:(this.hit.x+1)/2*this.vp.width,y:(1-this.hit.y)/2*this.vp.height}}get pixelsPerUnit(){return this.vp.height/(2*this.pose.dist*Math.tan(kt.degToRad(ws/2)))}update(e){let t=this.moved,n=!1;if(this.moved=!1,this.move){const s=this.move;s.t=Math.min(1,s.t+e*1e3/s.ms);const r=GM(s.t),{from:a,to:o}=s;this.pose.az=a.az+(o.az-a.az)*r,this.pose.el=a.el+(o.el-a.el)*r,this.pose.dist=a.dist*(o.dist/a.dist)**r;const l=o.dist-a.dist;this.pose.target.lerpVectors(a.target,o.target,Math.abs(l)>.01?(this.pose.dist-a.dist)/l:r),s.t===1&&(this.move=null),t=!0}else{const{pose:s,goal:r}=this,a=Math.abs(r.az-s.az)+Math.abs(r.el-s.el)+Math.abs(r.dist-s.dist)+r.target.distanceTo(s.target);if(a>0){if(a<.01||this.reducedMotion)this.pose=ei(r);else{const o=1-(1-BM)**(e*60);s.az+=(r.az-s.az)*o,s.el+=(r.el-s.el)*o,s.dist+=(r.dist-s.dist)*o,s.target.lerp(r.target,o),n=!0}t=!0}}return t&&this.apply(this.pose),{changed:t,active:this.move!==null||n}}free(){this.move&&this.stop(),this.leavePreset()}leavePreset(){this.preset!==null&&(this.preset=null,this.onPreset(null))}animate(e,t,n){e=ei(e),e.az=t.az+kt.euclideanModulo(e.az-t.az+180,360)-180,this.goal=ei(t),this.move={from:e,to:ei(t),t:0,ms:n}}jump(e){this.move=null,this.pose=ei(e),this.goal=ei(e),this.moved=!0}apply(e){const{camera:t,dir:n,ray:s}=this;zd(e.az,e.el,n),t.position.copy(e.target).addScaledVector(n,e.dist),Qn.keepOut.containsPoint(t.position)&&(s.origin.copy(e.target).addScaledVector(n,200),s.direction.copy(n).negate(),s.intersectBox(Qn.keepOut,t.position)),t.lookAt(e.target),t.near=Math.max(e.dist<Qn.distance[0]?3:4,e.dist-95),t.far=Math.max(420,e.dist*2.8),t.updateProjectionMatrix(),t.updateMatrixWorld()}}const tu="#b9b4ab",Ao={lights:.3,environment:.55/.85,background:.5},nu=1400,WM=89;function XM(i){const e=new Pu,t=(a,o,l,c)=>{const h=new rt(a,new pn({color:new Oe(o).multiplyScalar(l),side:c}));return e.add(h),h},n=(a,o,l,c,h,d,f)=>{const u=t(new zt(a,o),l,c,Fn);u.position.set(h,d,f),u.lookAt(0,0,0)};t(new Lt(20,12,20),"#a09c96",.9,Qt),n(7,3,"#fff6ea",9,-5,5.5,-4),n(3,5,"#dfe9ff",4,8,3,2),n(8,1.2,"#ffffff",3,0,5.8,5);const s=new yr(i),r=s.fromScene(e,.03);s.dispose();for(const a of e.children)a.geometry.dispose(),a.material.dispose();return r}function YM(i){const{canvas:e,ctx:t}=rn(1024,1024);t.fillStyle="#a8a198",t.fillRect(0,0,1024,1024);for(let r=0;r<26e3;r++){t.fillStyle=Math.random()<.5?"rgba(255,248,235,.05)":"rgba(60,45,30,.05)";const a=Math.random()*1024,o=1+Math.random()*26,l=Math.random()*1024;t.fillRect(a,l,o,1),a+o>1024&&t.fillRect(a-1024,l,o,1)}const n=mn(e,i);n.wrapS=n.wrapT=Ts,n.repeat.setScalar(2*nu/WM);const s=new rt(new Fs(nu,64),new vn({map:n,roughness:.82}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.name="desk",s}function qM(){const i=(t,n,s)=>new U(it.x+t,it.y+n,s).applyMatrix4(Pt.matrix),e=new om("#fff3e4",0,0,kt.degToRad(24),1,2);return e.position.copy(i(-11,9,9)),e.target.position.copy(i(.2,-.3,0)),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),Object.assign(e.shadow.camera,{near:4,far:40}),e.shadow.radius=6,e.shadow.bias=-6e-4,e.shadow.normalBias=.01,e.shadow.autoUpdate=!1,e.shadow.needsUpdate=!0,e}const ZM=1500;function KM(i){i.toneMapping=Tl,i.toneMappingExposure=1,i.outputColorSpace=en,i.shadowMap.enabled=!0,i.shadowMap.type=ar,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;const e=new Oe(tu),t=new kl(e.clone(),170,330),n=XM(i),s=.85,r=new po("#fff4e6",2.1);r.position.set(-55,90,-33),r.target.position.set(0,4,-8),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:50,bottom:-50,near:20,far:220}),r.shadow.bias=-4e-4,r.shadow.normalBias=.06,r.shadow.radius=5;const a=new po("#eaf0ff",1.3);a.position.set(40,18,90);const o=new po("#eaf0ff",1.2);o.position.set(-30,14,-90);const l=YM(i.capabilities.getMaxAnisotropy()),c=new vt;c.name="studio",c.add(l,r,r.target,a,a.target,o,o.target);const h=qM();c.add(h,h.target);const d=[r,a,o].map(p=>({light:p,full:p.intensity})),f=new Oe(tu);let u=null;return{background:e,environment:n.texture,environmentIntensity:s,fog:t,root:c,attach(p){u=p,u.background=e,u.environment=n.texture,u.environmentIntensity=s,u.fog=t,u.add(c)},setViewDistance(p){t.near=Math.max(170,p*1.3),t.far=Math.max(330,p*2.6)},setDaylight(p){const _=m=>m+(1-m)*p;for(const{light:m,full:x}of d)m.intensity=x*_(Ao.lights);h.intensity=ZM*(1-p),u&&(u.environmentIntensity=s*_(Ao.environment)),e.copy(f).multiplyScalar(_(Ao.background)),t.color.copy(e)},refreshShadows(){i.shadowMap.needsUpdate=!0,h.intensity>0&&(h.shadow.needsUpdate=!0)},setShadowSize(p){r.shadow.mapSize.x!==p&&(r.shadow.mapSize.set(p,p),r.shadow.map?.dispose(),r.shadow.map=null,i.shadowMap.needsUpdate=!0)},dispose(){c.removeFromParent(),n.dispose(),l.geometry.dispose(),l.material.map?.dispose(),l.material.dispose(),r.dispose(),a.dispose(),o.dispose(),h.dispose()}}}const JM=25,$M=45,iu=[2,1.5,1],QM=.85,su=[3,2],jM=45,eS=120,tS=["500 20px Inter","600 20px Inter","700 20px Inter",`500 20px ${Is}`,`600 20px ${Is}`],nS=2500;async function sS(i,e){const t=document.createElement("div");t.className="stage";const n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),t.append(n);let s;try{s=new ov({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch(Q){throw Object.assign(new Error("WebGL unavailable",{cause:Q}),{name:"NoWebGL"})}await Promise.race([Promise.all(tS.map(Q=>document.fonts.load(Q))).catch(()=>{}),new Promise(Q=>setTimeout(Q,nS))]);const r=new Pu,a=KM(s);a.attach(r);const o=TM(i,{maxAnisotropy:s.capabilities.getMaxAnisotropy()});r.add(o.root);let l=!1,c=0,h=0,d=!0;const f=()=>{l&&!c&&(c=requestAnimationFrame(S))},u=new VM(f),p=new dv({canvas:n,ui:i,hw:o,rig:u,wake:f,onHome:()=>u.goTo(Os("overview"))}),_=new zM(i,{onPreset:Q=>u.goTo(Q),on2d:e.on2d},f);u.onPreset=Q=>_.setPreset(Q),t.append(_.el);const m=new UM({rig:u,hw:o,studio:a,canvas:n,onChrome:Q=>_.setShown(Q),wake:f});_.setShown(!1);const x={at:1/0};let v=null;const M=new U,S=Q=>{c=0;const Me=h>0,ze=Me?Q-h:1e3/60;h=Q;const $=m.phase==="opening"&&m.time>=x.at?0:Math.min(.1,ze/1e3);i.notes.update();const le=m.update($),se=u.update($);p.updateHover(se.changed);const we=o.update($);we.shadow&&a.refreshShadows(),se.changed&&a.setViewDistance(u.current.dist),W(se.changed),(d||se.changed||we.dirty)&&(d=!1,s.render(r,u.camera),Me&&j(ze,Q),d&&(d=!1,s.render(r,u.camera))),T(Q),(le||se.active||we.active||!i.notes.idle)&&f(),c||(h=0)},T=Q=>{const Me=p.hover?.kind==="key"?null:p.hover,ze=p.active?.target??Me??v;if(!ze)return _.setTooltip(null,null,Q,!1);_.setTooltip(ze,p.active?.touch?null:w(ze),Q,!!p.active)},w=Q=>{const Me=u.toScreen(o.anchorOf(Q,M));if(!Me)return null;const ze=Q.kind==="knob"?Nd[Q.id]:void 0,$=ze?.kind==="knob"?$t.knob[ze.size].r:Q.kind==="button"&&Q.id===it.id?it.ringR:.4;return{x:Me.x,y:Me.y-$*u.pixelsPerUnit}};let g=0,E=0,P=0,R=0,N=0,L=!1,C=!1,D=0,k;const V=()=>Math.min(devicePixelRatio,C?su[D]:iu[g]),z=()=>{s.getPixelRatio()!==V()&&(s.setPixelRatio(V()),d=!0,f())},Z=Q=>{Q!==C&&(C=Q,R=P=0,z())},W=Q=>{if(m.phase!=="on"&&(Q=!0),Q)Z(!1);else if(C||k)return;clearTimeout(k),k=window.setTimeout(()=>{k=void 0,l&&m.phase==="on"&&Z(!0)},eS)},j=(Q,Me)=>{if(Me<E||Q>250||(R+=Q,++P<$M))return;const ze=R/P;if(R=P=0,C)return ze<=jM||D===su.length-1?void 0:(D++,E=Me+500,z());if(L)return;if(N&&ze>N*QM)return L=!0,g--,z();if(N=0,ze<=JM)return;const $=V();for(;g<iu.length-1&&V()===$;)g++;V()===$?a.setShadowSize(1024):N=ze,E=Me+500,re()},re=()=>{if(!l)return;const Q=innerWidth,Me=innerHeight;s.setPixelRatio(V()),s.setSize(Q,Me,!1),u.resize({width:Q,height:Me,bottom:_.inset}),m.resize(),d=!0,f()},_e=new AbortController,{signal:Ie}=_e,Y=[_.onResize(re),i.display.subscribe(f),i.seqView.subscribe(f),i.notes.subscribe(f),...[...i.controls.values()].map(Q=>Q.subscribe(f))];i.scale.onChange(f),window.addEventListener("resize",re,{signal:Ie}),document.fonts.addEventListener("loadingdone",()=>setTimeout(f,50),{signal:Ie});const ce=matchMedia("(prefers-reduced-motion: reduce)"),Te=()=>{u.reducedMotion=ce.matches,o.setReducedMotion(ce.matches),f()};ce.addEventListener("change",Te,{signal:Ie}),Te(),window.addEventListener("keydown",Q=>{if(!l||!m.powered||Q.repeat||Q.metaKey||Q.ctrlKey||Q.altKey||Q.target instanceof Element&&Q.target.matches("input, select, textarea"))return;const Me=/^[1-9]$/.test(Q.key)?Number(Q.key)-1:-1;Me in Vs&&u.goTo(Me)},{signal:Ie});const Ne=Q=>{for(const Me of i.controls.values())if(Me.el.contains(Q))return Me.kind!=="select"?{kind:Me.kind,id:Me.id}:{kind:"option",id:Me.id,index:Math.max(0,[...Me.el.querySelectorAll("[role=radio]")].indexOf(Q))};return null},pe=Q=>{xs(Q,v)||(v=Q,o.setFocus(Q),Q&&Ue(Q),f())},Ue=Q=>{if(Q.kind==="key")return;const Me=u.toScreen(o.anchorOf(Q,M),!0),{width:ze,height:$,bottom:le}=u.viewport,se=24,we=Me&&Me.x>se&&Me.x<ze-se&&Me.y>se&&Me.y<$-le-se,de=Math.cos(u.destination.az*Math.PI/180)>0||u.destination.el>45;if(we&&de)return;const{preset:Ve,step:Pe}=LM(Q.id,u.viewport);Ve===u.currentPreset&&Pe===u.presetStep?u.goTo(Os("overview")):u.goTo(Ve,{step:Pe})};document.addEventListener("focusin",Q=>{const Me=Q.target;pe(l&&Me.matches(":focus-visible")?Ne(Me):null)},{signal:Ie}),document.addEventListener("focusout",Q=>{Q.relatedTarget||pe(null)},{signal:Ie}),n.addEventListener("webglcontextlost",()=>e.onLost(),{signal:Ie}),await s.compileAsync(r,u.camera);const dt={el:t,standby:m,show(Q){l=!0,_.adopt(Q),re(),E=performance.now()+1500,f()},setPowered(Q,Me){p.cancelAll(),pe(null),E=performance.now()+2e3,m.setPowered(Q,Me)},hide(){p.cancelAll(),i.keyboard.releaseAll(),pe(null),l=!1,clearTimeout(k),k=void 0,C=!1,cancelAnimationFrame(c),c=h=0},dispose(){dt.hide(),_e.abort();for(const Q of Y)Q();p.dispose(),o.dispose(),a.dispose(),s.dispose(),t.remove()}};return dt}export{sS as createStage};
