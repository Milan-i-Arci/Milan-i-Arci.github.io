(()=>{var U1=Object.defineProperty;var tc=(n,e)=>{for(var t in e)U1(n,t,{get:e[t],enumerable:!0})};var fp={};tc(fp,{_:()=>FM,classStage:()=>EM,close:()=>Vh,open:()=>IM,relabel:()=>LM,setup:()=>AM,showClass:()=>RM});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Om=0,Vd=1,Bm=2;var zs=1,km=2,Qa=3,fr=0,An=1,Lt=2,Wr=0,eo=1,Xr=2,Hd=3,Wd=4,zm=5;var qr=100,Gm=101,Vm=102,Hm=103,Wm=104,Xm=200,qm=201,Ym=202,Km=203,Xd=204,qd=205,Zm=206,$m=207,Jm=208,jm=209,Qm=210,e0=211,t0=212,n0=213,i0=214,zc=0,Gc=1,Vc=2,Da=3,Hc=4,Wc=5,Xc=6,qc=7,bu=0,s0=1,r0=2,hs=0,Yd=1,Kd=2,Zd=3,$d=4,Jd=5,jd=6,Yr=7,Ed="attached",Mu="detached",Qd=300,Gs=301,pr=302,xl=303,_l=304,ar=1e3,Pi=1001,Yc=1002,un=1003,Su=1004;var ef=1005;var Bn=1006,a0=1007;var Ui=1008;var mi=1009,tf=1010,nf=1011,to=1012,wu=1013,qi=1014,jn=1015,wi=1016,Tu=1017,Au=1018,Kr=1020,sf=35902,rf=35899,af=1021,of=1022,Fi=1023,rs=1026,ds=1027,Eu=1028,Cu=1029,mr=1030,Ru=1031;var Pu=1033,vl=33776,yl=33777,bl=33778,Ml=33779,Iu=35840,Lu=35841,Du=35842,Nu=35843,Uu=36196,Fu=37492,Ou=37496,Bu=37488,ku=37489,Sl=37490,zu=37491,Gu=37808,Vu=37809,Hu=37810,Wu=37811,Xu=37812,qu=37813,Yu=37814,Ku=37815,Zu=37816,$u=37817,Ju=37818,ju=37819,Qu=37820,eh=37821,th=36492,nh=36494,ih=36495,sh=36283,rh=36284,wl=36285,ah=36286;var zo=2300,Kc=2301,Bc=2302,Cd=2303,Rd=2400,Pd=2401,Id=2402;var o0=3200,lf=3201;var Tl=0,l0=1,Ti="",mn="srgb",Go="srgb-linear",Vo="linear",Ht="srgb";var kc=7680;var cf=7682;var uf=514;var c0=519,u0=512,h0=513,d0=514,hf=515,f0=516,p0=517,df=518,ff=519,pf=35044,Al=35048;var mf="300 es",Ii=2e3,Na=2001;function F1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var O1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(O1.Float16Array=Float16Array);function B1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function m0(){let n=Ho("canvas");return n.style.display="block",n}var Hp={},Ua=null;function Wo(...n){let e="THREE."+n.shift();Ua?Ua("log",e,...n):console.log(e,...n)}function g0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function at(...n){n=g0(n);let e="THREE."+n.shift();if(Ua)Ua("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=g0(n);let e="THREE."+n.shift();if(Ua)Ua("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Li(...n){let e=n.join(" ");e in Hp||(Hp[e]=!0,at(...n))}function x0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var _0={[zc]:zc,[Vc]:Xc,[Hc]:Hc,[Da]:Wc,[Gc]:Gc,[Xc]:Vc,[qc]:qc,[Wc]:Da},as=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $h=Math.PI/180,Zc=180/Math.PI;function Vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function k1(n,e){return(n%e+e)%e}function Jh(n,e,t){return(1-t)*n+t*e}function oh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function v0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function y0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==m||u!==g){let f=l*h+c*m+u*g+d*_;f<0&&(h=-h,m=-m,g=-g,_=-_,f=-f);let p=1-o;if(f<.9995){let x=Math.acos(f),y=Math.sin(x);p=Math.sin(p*x)/y,o=Math.sin(o*x)/y,l=l*p+h*o,c=c*p+m*o,u=u*p+g*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+m*o,u=u*p+g*o,d=d*p+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*m-c*h,e[t+1]=l*g+u*h+c*d-o*m,e[t+2]=c*g+u*m+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*g,this._y=c*m*d-h*u*g,this._z=c*u*g+h*m*d,this._w=c*u*d-h*m*g;break;case"YXZ":this._x=h*u*d+c*m*g,this._y=c*m*d-h*u*g,this._z=c*u*g-h*m*d,this._w=c*u*d+h*m*g;break;case"ZXY":this._x=h*u*d-c*m*g,this._y=c*m*d+h*u*g,this._z=c*u*g+h*m*d,this._w=c*u*d-h*m*g;break;case"ZYX":this._x=h*u*d-c*m*g,this._y=c*m*d+h*u*g,this._z=c*u*g-h*m*d,this._w=c*u*d+h*m*g;break;case"YZX":this._x=h*u*d+c*m*g,this._y=c*m*d+h*u*g,this._z=c*u*g-h*m*d,this._w=c*u*d-h*m*g;break;case"XZY":this._x=h*u*d-c*m*g,this._y=c*m*d-h*u*g,this._z=c*u*g+h*m*d,this._w=c*u*d+h*m*g;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jh.copy(this).projectOnVector(e),this.sub(jh)}reflect(e){return this.sub(jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jh=new B,Wp=new rn,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],m=i[5],g=i[8],_=s[0],f=s[3],p=s[6],x=s[1],y=s[4],M=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*f+o*y+l*S,r[6]=a*p+o*M+l*v,r[1]=c*_+u*x+d*T,r[4]=c*f+u*y+d*S,r[7]=c*p+u*M+d*v,r[2]=h*_+m*x+g*T,r[5]=h*f+m*y+g*S,r[8]=h*p+m*M+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,g=t*d+i*h+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qh=new mt,Xp=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qp=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z1(){let n={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ht&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Go]:{primaries:e,whitePoint:i,transfer:Vo,toXYZ:Xp,fromXYZ:qp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Ht,toXYZ:Xp,fromXYZ:qp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}var Pt=z1();function Us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function La(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pa,$c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pa===void 0&&(pa=Ho("canvas")),pa.width=e.width,pa.height=e.height;let s=pa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=pa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Us(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Us(t[i]/255)*255):t[i]=Us(t[i]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G1=0,Fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ed(s[a].image)):r.push(ed(s[a]))}else r=ed(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ed(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var V1=0,td=new B,wn=class n extends as{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Bn,a=Ui,o=Fi,l=mi,c=n.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Vs(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(td).x}get height(){return this.source.getSize(td).y}get depth(){return this.source.getSize(td).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Qd;wn.DEFAULT_ANISOTROPY=1;var Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],g=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(m+1)/2,T=(p+1)/2,S=(u+h)/4,v=(d+_)/4,w=(g+f)/4;return y>M&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=v/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=w/r),this.set(i,s,r,t),this}let x=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends as{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xo=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jc=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,d,h,m,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,m,g,_,f)}set(e,t,i,s,r,a,o,l,c,u,d,h,m,g,_,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ma.setFromMatrixColumn(e,0).length(),r=1/ma.setFromMatrixColumn(e,1).length(),a=1/ma.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-m,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H1,e,W1)}lookAt(e,t,i){let s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),nr.crossVectors(i,vi),nr.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),nr.crossVectors(i,vi)),nr.normalize(),nc.crossVectors(vi,nr),s[0]=nr.x,s[4]=nc.x,s[8]=vi.x,s[1]=nr.y,s[5]=nc.y,s[9]=vi.y,s[2]=nr.z,s[6]=nc.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],m=i[13],g=i[2],_=i[6],f=i[10],p=i[14],x=i[3],y=i[7],M=i[11],T=i[15],S=s[0],v=s[4],w=s[8],P=s[12],C=s[1],D=s[5],F=s[9],U=s[13],G=s[2],O=s[6],H=s[10],z=s[14],Z=s[3],q=s[7],$=s[11],se=s[15];return r[0]=a*S+o*C+l*G+c*Z,r[4]=a*v+o*D+l*O+c*q,r[8]=a*w+o*F+l*H+c*$,r[12]=a*P+o*U+l*z+c*se,r[1]=u*S+d*C+h*G+m*Z,r[5]=u*v+d*D+h*O+m*q,r[9]=u*w+d*F+h*H+m*$,r[13]=u*P+d*U+h*z+m*se,r[2]=g*S+_*C+f*G+p*Z,r[6]=g*v+_*D+f*O+p*q,r[10]=g*w+_*F+f*H+p*$,r[14]=g*P+_*U+f*z+p*se,r[3]=x*S+y*C+M*G+T*Z,r[7]=x*v+y*D+M*O+T*q,r[11]=x*w+y*F+M*H+T*$,r[15]=x*P+y*U+M*z+T*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],g=e[3],_=e[7],f=e[11],p=e[15],x=l*m-c*h,y=o*m-c*d,M=o*h-l*d,T=a*m-c*u,S=a*h-l*u,v=a*d-o*u;return t*(_*x-f*y+p*M)-i*(g*x-f*T+p*S)+s*(g*y-_*T+p*v)-r*(g*M-_*S+f*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],g=e[12],_=e[13],f=e[14],p=e[15],x=t*o-i*a,y=t*l-s*a,M=t*c-r*a,T=i*l-s*o,S=i*c-r*o,v=s*c-r*l,w=u*_-d*g,P=u*f-h*g,C=u*p-m*g,D=d*f-h*_,F=d*p-m*_,U=h*p-m*f,G=x*U-y*F+M*D+T*C-S*P+v*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/G;return e[0]=(o*U-l*F+c*D)*O,e[1]=(s*F-i*U-r*D)*O,e[2]=(_*v-f*S+p*T)*O,e[3]=(h*S-d*v-m*T)*O,e[4]=(l*C-a*U-c*P)*O,e[5]=(t*U-s*C+r*P)*O,e[6]=(f*M-g*v-p*y)*O,e[7]=(u*v-h*M+m*y)*O,e[8]=(a*F-o*C+c*w)*O,e[9]=(i*C-t*F-r*w)*O,e[10]=(g*S-_*M+p*x)*O,e[11]=(d*M-u*S-m*x)*O,e[12]=(o*P-a*D-l*w)*O,e[13]=(t*D-i*P+s*w)*O,e[14]=(_*y-g*T-f*x)*O,e[15]=(u*T-d*y+h*x)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,g=r*d,_=a*u,f=a*d,p=o*d,x=l*c,y=l*u,M=l*d,T=i.x,S=i.y,v=i.z;return s[0]=(1-(_+p))*T,s[1]=(m+M)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(h+p))*S,s[6]=(f+x)*S,s[7]=0,s[8]=(g+y)*v,s[9]=(f-x)*v,s[10]=(1-(h+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ma.set(s[0],s[1],s[2]).length(),o=ma.set(s[4],s[5],s[6]).length(),l=ma.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gi.copy(this);let c=1/a,u=1/o,d=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=u,Gi.elements[5]*=u,Gi.elements[6]*=u,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,t.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ii,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Ii)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Na)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ii,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Ii)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Na)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ma=new B,Gi=new ot,H1=new B(0,0,0),W1=new B(1,1,1),nr=new B,nc=new B,vi=new B,Yp=new ot,Kp=new rn,Ln=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},X1=0,Zp=new B,ga=new rn,Ps=new ot,ic=new B,To=new B,q1=new B,Y1=new rn,$p=new B(1,0,0),Jp=new B(0,1,0),jp=new B(0,0,1),Qp={type:"added"},K1={type:"removed"},xa={type:"childadded",child:null},nd={type:"childremoved",child:null},id=!0,sd=!0,dn=class n extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Ln,i=new rn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new mt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=id,this.matrixWorldAutoUpdate=sd,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(Jp,e)}rotateZ(e){return this.rotateOnAxis(jp,e)}translateOnAxis(e,t){return Zp.copy(e).applyQuaternion(this.quaternion),this.position.add(Zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(Jp,e)}translateZ(e){return this.translateOnAxis(jp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ic.copy(e):ic.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(To,ic,this.up):Ps.lookAt(ic,To,this.up),this.quaternion.setFromRotationMatrix(Ps),s&&(Ps.extractRotation(s.matrixWorld),ga.setFromRotationMatrix(Ps),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qp),xa.child=e,this.dispatchEvent(xa),xa.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K1),nd.child=e,this.dispatchEvent(nd),nd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qp),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd=e}};dn.DEFAULT_UP=new B(0,1,0);var Et=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z1={type:"move"},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&h>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function rd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Pt.workingColorSpace){if(e=k1(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=rd(a,r,e+1/3),this.g=rd(a,r,e),this.b=rd(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function i(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let i=b0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Pt.workingToColorSpace(Jn.copy(this),e),Math.round(Mt(Jn.r*255,0,255))*65536+Math.round(Mt(Jn.g*255,0,255))*256+Math.round(Mt(Jn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=mn){Pt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,s=Jn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ir),Vi.s===0&&(Vi.h=Ir.h),Ir.s===0&&(Ir.h=Vi.h);let i=Jh(Vi.h,Ir.h,t),s=Jh(Vi.s,Ir.s,t),r=Jh(Vi.l,Ir.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Ze;Ze.NAMES=b0;var qo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Tn=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new B,Is=new B,ad=new B,Ls=new B,_a=new B,va=new B,em=new B,od=new B,ld=new B,cd=new B,ud=new Ct,hd=new Ct,dd=new Ct,ka=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hi.subVectors(e,t),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hi.subVectors(s,t),Is.subVectors(i,t),ad.subVectors(e,t);let a=Hi.dot(Hi),o=Hi.dot(Is),l=Hi.dot(ad),c=Is.dot(Is),u=Is.dot(ad),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ls.x),l.addScaledVector(a,Ls.y),l.addScaledVector(o,Ls.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ud.setScalar(0),hd.setScalar(0),dd.setScalar(0),ud.fromBufferAttribute(e,t),hd.fromBufferAttribute(e,i),dd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ud,r.x),a.addScaledVector(hd,r.y),a.addScaledVector(dd,r.z),a}static isFrontFacing(e,t,i,s){return Hi.subVectors(i,t),Is.subVectors(e,t),Hi.cross(Is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),Hi.cross(Is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;_a.subVectors(s,i),va.subVectors(r,i),od.subVectors(e,i);let l=_a.dot(od),c=va.dot(od);if(l<=0&&c<=0)return t.copy(i);ld.subVectors(e,s);let u=_a.dot(ld),d=va.dot(ld);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(_a,a);cd.subVectors(e,r);let m=_a.dot(cd),g=va.dot(cd);if(g>=0&&m<=g)return t.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(va,o);let f=u*g-m*d;if(f<=0&&d-u>=0&&m-g>=0)return em.subVectors(r,s),o=(d-u)/(d-u+(m-g)),t.copy(s).addScaledVector(em,o);let p=1/(f+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(_a,a).addScaledVector(va,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wi):Wi.fromBufferAttribute(r,a),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ao),rc.subVectors(this.max,Ao),ya.subVectors(e.a,Ao),ba.subVectors(e.b,Ao),Ma.subVectors(e.c,Ao),!fd($1,ya,ba,Ma,rc)))return!1;ir.subVectors(ba,ya),sr.subVectors(Ma,ba),Lr.subVectors(ya,Ma);let t=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Lr.z,Lr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Lr.z,0,-Lr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Lr.y,Lr.x,0];return fd(t,ya,ba,Ma,rc)?(ac.crossVectors(ir,sr),t=[ac.x,ac.y,ac.z],fd(t,ya,ba,Ma,rc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ds=[new B,new B,new B,new B,new B,new B,new B,new B],Wi=new B,sc=new gn,ya=new B,ba=new B,Ma=new B,ir=new B,sr=new B,Lr=new B,Ao=new B,rc=new B,ac=new B,Dr=new B,$1=[1,0,0,0,1,0,0,0,1];function fd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Dr.fromArray(n,r);let o=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),u=i.dot(Dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var vn=new B,oc=new le,J1=0,cn=class extends as{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pf,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):v0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):y0(e,this.array)}};var za=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ga=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},j1=new gn,Eo=new B,pd=new B,fi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):j1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(pd)),this.expandByPoint(Eo.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Q1=0,Ri=new ot,md=new dn,Sa=new B,yi=new gn,Co=new gn,ns=new B,lc=new B,cc=new B,It=class n extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(F1(e)?Ga:za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(lc.addVectors(this.boundingBox.min,yi.min),cc.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(lc),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Co.setFromBufferAttribute(o),this.morphTargetsRelative?(lc.addVectors(yi.min,Co.min),cc.addVectors(yi.max,Co.max),yi.expandByPoint(lc),yi.expandByPoint(cc)):(yi.expandByPoint(Co.min),yi.expandByPoint(Co.max))}yi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ns.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ns));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ns.fromBufferAttribute(o,c),l&&(Sa.fromBufferAttribute(e,c),ns.add(Sa)),s=Math.max(s,i.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,l[P]=new B;let u=new B,d=new B,h=new B,m=new le,g=new le,_=new le,f=new B,p=new B;function x(P,C,D){c[P]=c[C]=c[D]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),m.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),d.sub(u),h.sub(u),g.sub(m),_.sub(m);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(f.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(F),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(F),o[P].add(f),o[C].add(f),o[D].add(f),l[P].add(p),l[C].add(p),l[D].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,C=y.length;P<C;++P){let D=y[P],F=D.start,U=D.count;for(let G=F,O=Math.min(e.count,F+U);G<O;G+=3)x(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let M=new B,T=new B,S=new B,v=new B;function w(P){S.fromBufferAttribute(s,P),v.copy(S);let C=o[P];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,C);let F=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,F)}for(let P=0,C=i.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,d=new B;if(e)for(let h=0,m=e.count;h<m;h+=3){let g=e.getX(h+0),_=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ns.fromBufferAttribute(e,t),ns.normalize(),e.setXYZ(t,ns.x,ns.y,ns.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[m++]}return new cn(h,u,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pf,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function tm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Vs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var li=new B,Va=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?lh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):v0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):y0(e,this.data.array)}},gd=new B,ex=new B,tx=new mt,Xi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gd.subVectors(i,t).cross(ex.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tx.getNormalMatrix(e),s=this.coplanarPoint(gd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nx=0,Dn=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=eo,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xd,this.blendDst=qd,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ha=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wa,Ro=new B,Ta=new B,Aa=new B,Ea=new le,Po=new le,M0=new ot,uc=new B,Io=new B,hc=new B,nm=new le,xd=new le,im=new le,Ko=class extends dn{constructor(e=new Ha){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yo(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new Va(i,3,0,!1)),wa.setAttribute("uv",new Va(i,2,3,!1))}this.geometry=wa,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ta.setFromMatrixScale(this.matrixWorld),M0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ta.multiplyScalar(-Aa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;dc(uc.set(-.5,-.5,0),Aa,a,Ta,s,r),dc(Io.set(.5,-.5,0),Aa,a,Ta,s,r),dc(hc.set(.5,.5,0),Aa,a,Ta,s,r),nm.set(0,0),xd.set(1,0),im.set(1,1);let o=e.ray.intersectTriangle(uc,Io,hc,!1,Ro);if(o===null&&(dc(Io.set(-.5,.5,0),Aa,a,Ta,s,r),xd.set(0,1),o=e.ray.intersectTriangle(uc,hc,Io,!1,Ro),o===null))return;let l=e.ray.origin.distanceTo(Ro);l<e.near||l>e.far||t.push({distance:l,point:Ro.clone(),uv:ka.getInterpolation(Ro,uc,Io,hc,nm,xd,im,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function dc(n,e,t,i,s,r){Ea.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Po.x=r*Ea.x-s*Ea.y,Po.y=s*Ea.x+r*Ea.y):Po.copy(Ea),n.copy(e),n.x+=Po.x,n.y+=Po.y,n.applyMatrix4(M0)}var Ns=new B,_d=new B,fc=new B,pc=new B,or=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ns.copy(this.origin).addScaledVector(this.direction,t),Ns.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_d.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),pc.copy(this.origin).sub(_d);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fc),o=pc.dot(this.direction),l=-pc.dot(fc),c=pc.lengthSq(),u=Math.abs(1-a*a),d,h,m,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_d).addScaledVector(fc,h),m}intersectSphere(e,t){if(e.radius<0)return null;Ns.subVectors(e.center,this.origin);let i=Ns.dot(this.direction),s=Ns.dot(Ns)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ns)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,g=t.x-a.x,_=t.y-a.y,f=t.z-a.z,p=i.x-a.x,x=i.y-a.y,y=i.z-a.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(u),v,w,P,C,D,F,U,G,O,H,z,Z;if(M>=T&&M>=S?(P=l,F=d,O=g,Z=p,l>=0?(v=c,w=u,C=h,D=m,U=_,G=f,H=x,z=y):(v=u,w=c,C=m,D=h,U=f,G=_,H=y,z=x)):T>=S?(P=c,F=h,O=_,Z=x,c>=0?(v=u,w=l,C=m,D=d,U=f,G=g,H=y,z=p):(v=l,w=u,C=d,D=m,U=g,G=f,H=p,z=y)):(P=u,F=m,O=f,Z=y,u>=0?(v=l,w=c,C=d,D=h,U=g,G=_,H=p,z=x):(v=c,w=l,C=h,D=d,U=_,G=g,H=x,z=p)),P===0)return null;let q=v/P,$=w/P,se=1/P,de=C-q*F,Se=D-$*F,Q=U-q*O,we=G-$*O,Te=H-q*Z,We=z-$*Z,V=Te*we-We*Q,ue=de*We-Se*Te,Me=Q*Se-we*de;if(s){if(V<0||ue<0||Me<0)return null}else if((V<0||ue<0||Me<0)&&(V>0||ue>0||Me>0))return null;let be=V+ue+Me;if(be===0)return null;let $e=se*(V*F+ue*O+Me*Z);return(be>0?$e<0:$e>0)?null:this.at($e/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sm=new ot,Nr=new or,mc=new fi,rm=new B,gc=new B,xc=new B,_c=new B,am=new B,om=new B,lm=new B,vc=new le,yc=new le,bc=new le,vd=new Ct,Mc=new Ct,cm=new B,Sc=new B,ht=class extends dn{constructor(e=new It,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Mc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(vd.fromBufferAttribute(a[c],t),o?Mc.addScaledVector(vd,d):Mc.addScaledVector(vd.sub(i),d))}i.add(Mc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(r),Nr.copy(e.ray).recast(e.near),!(mc.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(mc,rm)===null||Nr.origin.distanceToSquared(rm)>(e.far-e.near)**2))&&(sm.copy(r).invert(),Nr.copy(e.ray).applyMatrix4(sm),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let f=h[g],p=a[f.materialIndex],x=Math.max(f.start,m.start),y=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let M=x,T=y;M<T;M+=3){let S=o.getX(M),v=o.getX(M+1),w=o.getX(M+2);s=wc(this,p,e,i,c,u,d,S,v,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let x=o.getX(f),y=o.getX(f+1),M=o.getX(f+2);s=wc(this,a,e,i,c,u,d,x,y,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let f=h[g],p=a[f.materialIndex],x=Math.max(f.start,m.start),y=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=x,T=y;M<T;M+=3){let S=M,v=M+1,w=M+2;s=wc(this,p,e,i,c,u,d,S,v,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let x=f,y=f+1,M=f+2;s=wc(this,a,e,i,c,u,d,x,y,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function ix(n,e,t,i,s,r,a,o){let l;if(e.side===An?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===fr,o),l===null)return null;Sc.copy(o),Sc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sc);return c<t.near||c>t.far?null:{distance:c,point:Sc.clone(),object:n}}function wc(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,gc),n.getVertexAttribute("position",l,xc),n.getVertexAttribute("position",c,_c);let u=ix(n,e,t,i,gc,xc,_c,cm);if(u){let d=new B;ka.getBarycoord(cm,gc,xc,_c,d),s&&(n.getVertexAttribute("uv",o,vc),n.getVertexAttribute("uv",l,yc),n.getVertexAttribute("uv",c,bc),u.uv=new le().addScaledVector(vc,d.x).addScaledVector(yc,d.y).addScaledVector(bc,d.z)),r&&(n.getVertexAttribute("uv1",o,vc),n.getVertexAttribute("uv1",l,yc),n.getVertexAttribute("uv1",c,bc),u.uv1=new le().addScaledVector(vc,d.x).addScaledVector(yc,d.y).addScaledVector(bc,d.z)),a&&(n.getVertexAttribute("normal",o,am),n.getVertexAttribute("normal",l,om),n.getVertexAttribute("normal",c,lm),u.normal=new B().addScaledVector(am,d.x).addScaledVector(om,d.y).addScaledVector(lm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new B,materialIndex:0};ka.getNormal(gc,xc,_c,h.normal),u.face=h,u.barycoord=d}return u}var Lo=new Ct,um=new Ct,hm=new Ct,dm=new Ct,Do=new Ct,Tc=new B,yd=new fi,fm=new ot,bd=new or,Zo=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ed,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Tc),this.boundingSphere.expandByPoint(Tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yd.copy(this.boundingSphere),yd.applyMatrix4(s),e.ray.intersectsSphere(yd)!==!1&&(fm.copy(s).invert(),bd.copy(e.ray).applyMatrix4(fm),!(this.boundingBox!==null&&bd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bd)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Do.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Do),i.x=Do.x,i.y=Do.y,i.z=Do.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ed?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mu?this.bindMatrixInverse.copy(this.bindMatrix).invert():at("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;um.fromBufferAttribute(s.attributes.skinIndex,e),hm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Lo.copy(t),t.set(0,0,0,0)):(Lo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=hm.getComponent(r);if(a!==0){let o=um.getComponent(r);dm.copy(Lo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(dm,a)}}return t.isVector4&&(t.w=Lo.w),t.applyMatrix4(this.bindMatrixInverse)}},Wa=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xa=class extends wn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=un,u=un,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pm=new ot,sx=new ot,$o=class n{constructor(e=[],t=[]){this.uuid=Vs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){at("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ot;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:sx;pm.multiplyMatrices(o,t[r]),pm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Xa(t,e,e,Fi,jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(at("Skeleton: No bone found with UUID:",r),a=new Wa),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},os=class extends cn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new ot,mm=new ot,Ac=[],gm=new gn,rx=new ot,No=new ht,Uo=new fi,Fr=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),gm.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(gm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),Uo.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),e.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ca),mm.multiplyMatrices(i,Ca),No.matrixWorld=mm,No.raycast(e,Ac);for(let a=0,o=Ac.length;a<o;a++){let l=Ac[a];l.instanceId=r,l.object=this,t.push(l)}Ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(s*this.count),s,this.count,Eu,jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ur=new fi,ax=new le(.5,.5),Ec=new B,ls=class{constructor(e=new Xi,t=new Xi,i=new Xi,s=new Xi,r=new Xi,a=new Xi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],g=r[8],_=r[9],f=r[10],p=r[11],x=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,m-u,p-g,T-x).normalize(),s[1].setComponents(c+a,m+u,p+g,T+x).normalize(),s[2].setComponents(c+o,m+d,p+_,T+y).normalize(),s[3].setComponents(c-o,m-d,p-_,T-y).normalize(),i)s[4].setComponents(l,h,f,M).normalize(),s[5].setComponents(c-l,m-h,p-f,T-M).normalize();else if(s[4].setComponents(c-l,m-h,p-f,T-M).normalize(),t===Ii)s[5].setComponents(c+l,m+h,p+f,T+M).normalize();else if(t===Na)s[5].setComponents(l,h,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=ax.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ec.x=s.normal.x>0?e.max.x:e.min.x,Ec.y=s.normal.y>0?e.max.y:e.min.y,Ec.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xm=new ot,Qc=class n{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ls),i[s].setFromProjectionMatrix(xm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ls),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var lr=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eu=new B,tu=new B,_m=new ot,Fo=new or,Cc=new fi,Md=new B,vm=new B,Or=class extends dn{constructor(e=new It,t=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)eu.fromBufferAttribute(t,s-1),tu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=eu.distanceTo(tu);e.setAttribute("lineDistance",new ut(i,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;_m.copy(s).invert(),Fo.copy(e.ray).applyMatrix4(_m);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=m,f=g-1;_<f;_+=c){let p=u.getX(_),x=u.getX(_+1),y=Rc(this,e,Fo,l,p,x,_);y&&t.push(y)}if(this.isLineLoop){let _=u.getX(g-1),f=u.getX(m),p=Rc(this,e,Fo,l,_,f,g-1);p&&t.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,f=g-1;_<f;_+=c){let p=Rc(this,e,Fo,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Rc(this,e,Fo,l,g-1,m,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(eu.fromBufferAttribute(o,s),tu.fromBufferAttribute(o,r),t.distanceSqToSegment(eu,tu,Md,vm)>i)return;Md.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Md);if(!(c<e.near||c>e.far))return{distance:c,point:vm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var qa=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ym=new ot,Ld=new or,Pc=new fi,Ic=new B,Jo=class extends dn{constructor(e=new It,t=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),Pc.radius+=r,e.ray.intersectsSphere(Pc)===!1)return;ym.copy(s).invert(),Ld.copy(e.ray).applyMatrix4(ym);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=h,_=m;g<_;g++){let f=c.getX(g);Ic.fromBufferAttribute(d,f),bm(Ic,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=h,_=m;g<_;g++)Ic.fromBufferAttribute(d,g),bm(Ic,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bm(n,e,t,i,s,r,a){let o=Ld.distanceSqToPoint(n);if(o<t){let l=new B;Ld.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class extends wn{constructor(e=[],t=Gs,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ci=class extends wn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends wn{constructor(e,t,i=qi,s,r,a,o=un,l=un,c,u=rs,d=1){if(u!==rs&&u!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qo=class extends Fs{constructor(e,t=qi,i=Gs,s,r,a=un,o=un,l,c=rs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},el=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Di=class n extends It{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function g(_,f,p,x,y,M,T,S,v,w,P){let C=M/v,D=T/w,F=M/2,U=T/2,G=S/2,O=v+1,H=w+1,z=0,Z=0,q=new B;for(let $=0;$<H;$++){let se=$*D-U;for(let de=0;de<O;de++){let Se=de*C-F;q[_]=Se*x,q[f]=se*y,q[p]=G,c.push(q.x,q.y,q.z),q[_]=0,q[f]=0,q[p]=S>0?1:-1,u.push(q.x,q.y,q.z),d.push(de/v),d.push(1-$/w),z+=1}}for(let $=0;$<w;$++)for(let se=0;se<v;se++){let de=h+se+O*$,Se=h+se+O*($+1),Q=h+(se+1)+O*($+1),we=h+(se+1)+O*$;l.push(de,Se,we),l.push(Se,Q,we),Z+=6}o.addGroup(m,Z,P),m+=Z,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},tl=class n extends It{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,m=2*d+h,g=i*2+r,_=s+1,f=new B,p=new B;for(let x=0;x<=g;x++){let y=0,M=0,T=0,S=0;if(x<=i){let P=x/i,C=P*Math.PI/2;M=-u-e*Math.cos(C),T=e*Math.sin(C),S=-e*Math.cos(C),y=P*d}else if(x<=i+r){let P=(x-i)/r;M=-u+P*t,T=e,S=0,y=d+P*h}else{let P=(x-i-r)/i,C=P*Math.PI/2;M=u+e*Math.sin(C),T=e*Math.cos(C),S=e*Math.sin(C),y=d+h+P*d}let v=Math.max(0,Math.min(1,y/m)),w=0;x===0?w=-.5/s:x===g&&(w=.5/s);for(let P=0;P<=s;P++){let C=P/s,D=C*Math.PI*2,F=Math.sin(D),U=Math.cos(D);p.x=-T*U,p.y=M,p.z=T*F,o.push(p.x,p.y,p.z),f.set(-T*U,S,T*F),f.normalize(),l.push(f.x,f.y,f.z),c.push(C+w,v)}if(x>0){let P=(x-1)*_;for(let C=0;C<s;C++){let D=P+C,F=P+C+1,U=x*_+C,G=x*_+C+1;a.push(D,F,U),a.push(F,G,U)}}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},nl=class n extends It{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,u=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let m=i+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cr=class n extends It{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],m=[],g=0,_=[],f=i/2,p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(m,2));function x(){let M=new B,T=new B,S=0,v=(t-e)/i;for(let w=0;w<=r;w++){let P=[],C=w/r,D=C*(t-e)+e;for(let F=0;F<=s;F++){let U=F/s,G=U*l+o,O=Math.sin(G),H=Math.cos(G);T.x=D*O,T.y=-C*i+f,T.z=D*H,d.push(T.x,T.y,T.z),M.set(O,v,H).normalize(),h.push(M.x,M.y,M.z),m.push(U,1-C),P.push(g++)}_.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let C=_[P][w],D=_[P+1][w],F=_[P+1][w+1],U=_[P][w+1];(e>0||P!==0)&&(u.push(C,D,U),S+=3),(t>0||P!==r-1)&&(u.push(D,F,U),S+=3)}c.addGroup(p,S,0),p+=S}function y(M){let T=g,S=new le,v=new B,w=0,P=M===!0?e:t,C=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,f*C,0),h.push(0,C,0),m.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let G=F/s*l+o,O=Math.cos(G),H=Math.sin(G);v.x=P*H,v.y=f*C,v.z=P*O,d.push(v.x,v.y,v.z),h.push(0,C,0),S.x=O*.5+.5,S.y=H*.5*C+.5,m.push(S.x,S.y),g++}for(let F=0;F<s;F++){let U=T+F,G=D+F;M===!0?u.push(G,G+1,U):u.push(G+1,G,U),w+=3}c.addGroup(p,w,M===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},il=class n extends cr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nu=class n extends It{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new B,M=new B,T=new B;for(let S=0;S<t.length;S+=3)m(t[S+0],y),m(t[S+1],M),m(t[S+2],T),l(y,M,T,x)}function l(x,y,M,T){let S=T+1,v=[];for(let w=0;w<=S;w++){v[w]=[];let P=x.clone().lerp(M,w/S),C=y.clone().lerp(M,w/S),D=S-w;for(let F=0;F<=D;F++)F===0&&w===S?v[w][F]=P:v[w][F]=P.clone().lerp(C,F/D)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){let C=Math.floor(P/2);P%2===0?(h(v[w][C+1]),h(v[w+1][C]),h(v[w][C])):(h(v[w][C+1]),h(v[w+1][C+1]),h(v[w+1][C]))}}function c(x){let y=new B;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let x=new B;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=f(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;a.push(M,1-T)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let y=a[x+0],M=a[x+2],T=a[x+4],S=Math.max(y,M,T),v=Math.min(y,M,T);S>.9&&v<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function m(x,y){let M=x*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let x=new B,y=new B,M=new B,T=new B,S=new le,v=new le,w=new le;for(let P=0,C=0;P<r.length;P+=9,C+=6){x.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),S.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),T.copy(x).add(y).add(M).divideScalar(3);let D=f(T);_(S,C+0,x,D),_(v,C+2,y,D),_(w,C+4,M,D)}}function _(x,y,M,T){T<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},sl=class n extends nu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,m=(a-u)/h;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new ot;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Mt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Mt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends bi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,m=c-this.aY;l=h*u-m*d+this.aX,c=h*d+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},iu=class extends Ya{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gf(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,m*=u,s(a,o,h,m)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Mm=new B,Sm=new B,Sd=new gf,wd=new gf,Td=new gf,Ka=class extends bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Sm.subVectors(s[0],s[1]).add(s[0]),c=Sm);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Mm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Mm),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(h),m),f=Math.pow(h.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),Sd.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,f),wd.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,f),Td.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,f)}else this.curveType==="catmullrom"&&(Sd.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),wd.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Td.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Sd.calc(l),wd.calc(l),Td.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function ox(n,e){let t=1-n;return t*t*e}function lx(n,e){return 2*(1-n)*n*e}function cx(n,e){return n*n*e}function Bo(n,e,t,i){return ox(n,e)+lx(n,t)+cx(n,i)}function ux(n,e){let t=1-n;return t*t*t*e}function hx(n,e){let t=1-n;return 3*t*t*n*e}function dx(n,e){return 3*(1-n)*n*n*e}function fx(n,e){return n*n*n*e}function ko(n,e,t,i,s){return ux(n,e)+hx(n,t)+dx(n,i)+fx(n,s)}var rl=class extends bi{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},su=class extends bi{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y),ko(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends bi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends bi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends bi{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Bo(e,s.x,r.x,a.x),Bo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends bi{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Bo(e,s.x,r.x,a.x),Bo(e,s.y,r.y,a.y),Bo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(wm(o,l.x,c.x,u.x,d.x),wm(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Dd=Object.freeze({__proto__:null,ArcCurve:iu,CatmullRomCurve3:Ka,CubicBezierCurve:rl,CubicBezierCurve3:su,EllipseCurve:Ya,LineCurve:al,LineCurve3:ru,QuadraticBezierCurve:ol,QuadraticBezierCurve3:au,SplineCurve:Br}),ou=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Dd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ni=class extends ou{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new al(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ol(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new rl(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Br(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ya(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zn=class extends Ni{constructor(e){super(e),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ni().fromJSON(s))}return this}};function px(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=S0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=vx(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let h=t;h<s;h+=t){let m=n[h],g=n[h+1];m<o&&(o=m),g<l&&(l=g),m>u&&(u=m),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ll(r,a,t,o,l,c,0),a}function S0(n,e,t,i,s){let r;if(s===Px(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Tm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Tm(a/i|0,n[a],n[a+1],r);return r&&Za(r,r.next)&&(ul(r),r=r.next),r}function kr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Za(t,t.next)||ln(t.prev,t,t.next)===0)){if(ul(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ll(n,e,t,i,s,r,a){if(!n)return;!a&&r&&wx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?gx(n,i,s,r):mx(n)){e.push(l.i,n.i,c.i),ul(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=xx(kr(n),e),ll(n,e,t,i,s,r,2)):a===2&&_x(n,e,t,i,s,r):ll(kr(n),e,t,i,s,r,1);break}}}function mx(n){let e=n.prev,t=n,i=n.next;if(ln(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),m=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=m&&Oo(s,o,r,l,a,c,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(ln(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,m=Math.min(o,l,c),g=Math.min(u,d,h),_=Math.max(o,l,c),f=Math.max(u,d,h),p=Nd(m,g,e,t,i),x=Nd(_,f,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=x;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&Oo(o,u,l,d,c,h,y.x,y.y)&&ln(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=m&&M.x<=_&&M.y>=g&&M.y<=f&&M!==s&&M!==a&&Oo(o,u,l,d,c,h,M.x,M.y)&&ln(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&Oo(o,u,l,d,c,h,y.x,y.y)&&ln(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=f&&M!==s&&M!==a&&Oo(o,u,l,d,c,h,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Za(i,s)&&T0(i,t,t.next,s)&&cl(i,s)&&cl(s,i)&&(e.push(i.i,t.i,s.i),ul(t),ul(t.next),t=n=s),t=t.next}while(t!==n);return kr(t)}function _x(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ex(a,o)){let l=A0(a,o);a=kr(a,a.next),l=kr(l,l.next),ll(a,e,t,i,s,r,0),ll(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function vx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=S0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Ax(c))}s.sort(yx);for(let r=0;r<s.length;r++)t=bx(s[r],t);return t}function yx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function bx(n,e){let t=Mx(n,e);if(!t)return e;let i=A0(t,n);return kr(i,i.next),kr(t,t.next)}function Mx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Za(n,t))return t;do{if(Za(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&w0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);cl(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Sx(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Sx(n,e){return ln(n.prev,n,e.prev)<0&&ln(e.next,n,n.next)<0}function wx(n,e,t,i){let s=n;do s.z===0&&(s.z=Nd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Tx(s)}function Tx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Nd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ax(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function w0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Oo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&w0(n,e,t,i,s,r,a,o)}function Ex(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Cx(n,e)&&(cl(n,e)&&cl(e,n)&&Rx(n,e)&&(ln(n.prev,n,e.prev)||ln(n,e.prev,e))||Za(n,e)&&ln(n.prev,n,n.next)>0&&ln(e.prev,e,e.next)>0)}function ln(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Za(n,e){return n.x===e.x&&n.y===e.y}function T0(n,e,t,i){let s=Dc(ln(n,e,t)),r=Dc(ln(n,e,i)),a=Dc(ln(t,i,n)),o=Dc(ln(t,i,e));return!!(s!==r&&a!==o||s===0&&Lc(n,t,e)||r===0&&Lc(n,i,e)||a===0&&Lc(t,n,i)||o===0&&Lc(t,e,i))}function Lc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Dc(n){return n>0?1:n<0?-1:0}function Cx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&T0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function cl(n,e){return ln(n.prev,n,n.next)<0?ln(n,e,n.next)>=0&&ln(n,n.prev,e)>=0:ln(n,e,n.prev)<0||ln(n,n.next,e)<0}function Rx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function A0(n,e){let t=Ud(n.i,n.x,n.y),i=Ud(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Tm(n,e,t,i){let s=Ud(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ul(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ud(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Px(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Fd=class{static triangulate(e,t,i=2){return px(e,t,i)}},ss=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Am(e),Em(i,e);let a=e.length;t.forEach(Am);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Em(i,t[l]);let o=Fd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Am(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Em(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Mi=class n extends It{constructor(e=new zn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ix,y,M=!1,T,S,v,w;if(p){y=p.getSpacedPoints(u),M=!0,h=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(u,ee),S=new B,v=new B,w=new B}h||(f=0,m=0,g=0,_=0);let P=o.extractPoints(c),C=P.shape,D=P.holes;!ss.isClockWise(C)&&(C=C.reverse());for(let ee=0,xe=D.length;ee<xe;ee++){let fe=D[ee];ss.isClockWise(fe)&&(D[ee]=fe.reverse())}function U(ee){let fe=10000000000000001e-36,Oe=ee[0];for(let Re=1;Re<=ee.length;Re++){let ct=Re%ee.length,Je=ee[ct],xt=Je.x-Oe.x,X=Je.y-Oe.y,Y=xt*xt+X*X,I=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(Oe.x),Math.abs(Oe.y)),qe=fe*I*I;if(Y<=qe){ee.splice(ct,1),Re--;continue}Oe=Je}}U(C),D.forEach(U);let G=D.length,O=C;for(let ee=0;ee<G;ee++){let xe=D[ee];C=C.concat(xe)}function H(ee,xe,fe){return xe||lt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(xe,fe)}let z=C.length;function Z(ee,xe,fe){let Oe,Re,ct,Je=ee.x-xe.x,xt=ee.y-xe.y,X=fe.x-ee.x,Y=fe.y-ee.y,I=Je*Je+xt*xt,qe=Je*Y-xt*X;if(Math.abs(qe)>Number.EPSILON){let He=Math.sqrt(I),rt=Math.sqrt(X*X+Y*Y),pe=xe.x-xt/He,ft=xe.y+Je/He,ze=fe.x-Y/rt,je=fe.y+X/rt,L=((ze-pe)*Y-(je-ft)*X)/(Je*Y-xt*X);Oe=pe+Je*L-ee.x,Re=ft+xt*L-ee.y;let A=Oe*Oe+Re*Re;if(A<=2)return new le(Oe,Re);ct=Math.sqrt(A/2)}else{let He=!1;Je>Number.EPSILON?X>Number.EPSILON&&(He=!0):Je<-Number.EPSILON?X<-Number.EPSILON&&(He=!0):Math.sign(xt)===Math.sign(Y)&&(He=!0),He?(Oe=-xt,Re=Je,ct=Math.sqrt(I)):(Oe=Je,Re=xt,ct=Math.sqrt(I/2))}return new le(Oe/ct,Re/ct)}let q=[];for(let ee=0,xe=O.length,fe=xe-1,Oe=ee+1;ee<xe;ee++,fe++,Oe++)fe===xe&&(fe=0),Oe===xe&&(Oe=0),q[ee]=Z(O[ee],O[fe],O[Oe]);let $=[],se,de=q.concat();for(let ee=0,xe=G;ee<xe;ee++){let fe=D[ee];se=[];for(let Oe=0,Re=fe.length,ct=Re-1,Je=Oe+1;Oe<Re;Oe++,ct++,Je++)ct===Re&&(ct=0),Je===Re&&(Je=0),se[Oe]=Z(fe[Oe],fe[ct],fe[Je]);$.push(se),de=de.concat(se)}let Se;if(f===0)Se=ss.triangulateShape(O,D);else{let ee=[],xe=[];for(let fe=0;fe<f;fe++){let Oe=fe/f,Re=m*Math.cos(Oe*Math.PI/2),ct=g*Math.sin(Oe*Math.PI/2)+_;for(let Je=0,xt=O.length;Je<xt;Je++){let X=H(O[Je],q[Je],ct);ue(X.x,X.y,-Re),Oe===0&&ee.push(X)}for(let Je=0,xt=G;Je<xt;Je++){let X=D[Je];se=$[Je];let Y=[];for(let I=0,qe=X.length;I<qe;I++){let He=H(X[I],se[I],ct);ue(He.x,He.y,-Re),Oe===0&&Y.push(He)}Oe===0&&xe.push(Y)}}Se=ss.triangulateShape(ee,xe)}let Q=Se.length,we=g+_;for(let ee=0;ee<z;ee++){let xe=h?H(C[ee],de[ee],we):C[ee];M?(v.copy(T.normals[0]).multiplyScalar(xe.x),S.copy(T.binormals[0]).multiplyScalar(xe.y),w.copy(y[0]).add(v).add(S),ue(w.x,w.y,w.z)):ue(xe.x,xe.y,0)}for(let ee=1;ee<=u;ee++)for(let xe=0;xe<z;xe++){let fe=h?H(C[xe],de[xe],we):C[xe];M?(v.copy(T.normals[ee]).multiplyScalar(fe.x),S.copy(T.binormals[ee]).multiplyScalar(fe.y),w.copy(y[ee]).add(v).add(S),ue(w.x,w.y,w.z)):ue(fe.x,fe.y,d/u*ee)}for(let ee=f-1;ee>=0;ee--){let xe=ee/f,fe=m*Math.cos(xe*Math.PI/2),Oe=g*Math.sin(xe*Math.PI/2)+_;for(let Re=0,ct=O.length;Re<ct;Re++){let Je=H(O[Re],q[Re],Oe);ue(Je.x,Je.y,d+fe)}for(let Re=0,ct=D.length;Re<ct;Re++){let Je=D[Re];se=$[Re];for(let xt=0,X=Je.length;xt<X;xt++){let Y=H(Je[xt],se[xt],Oe);M?ue(Y.x,Y.y+y[u-1].y,y[u-1].x+fe):ue(Y.x,Y.y,d+fe)}}}Te(),We();function Te(){let ee=s.length/3;if(h){let xe=0,fe=z*xe;for(let Oe=0;Oe<Q;Oe++){let Re=Se[Oe];Me(Re[2]+fe,Re[1]+fe,Re[0]+fe)}xe=u+f*2,fe=z*xe;for(let Oe=0;Oe<Q;Oe++){let Re=Se[Oe];Me(Re[0]+fe,Re[1]+fe,Re[2]+fe)}}else{for(let xe=0;xe<Q;xe++){let fe=Se[xe];Me(fe[2],fe[1],fe[0])}for(let xe=0;xe<Q;xe++){let fe=Se[xe];Me(fe[0]+z*u,fe[1]+z*u,fe[2]+z*u)}}i.addGroup(ee,s.length/3-ee,0)}function We(){let ee=s.length/3,xe=0;V(O,xe),xe+=O.length;for(let fe=0,Oe=D.length;fe<Oe;fe++){let Re=D[fe];V(Re,xe),xe+=Re.length}i.addGroup(ee,s.length/3-ee,1)}function V(ee,xe){let fe=ee.length;for(;--fe>=0;){let Oe=fe,Re=fe-1;Re<0&&(Re=ee.length-1);for(let ct=0,Je=u+f*2;ct<Je;ct++){let xt=z*ct,X=z*(ct+1),Y=xe+Oe+xt,I=xe+Re+xt,qe=xe+Re+X,He=xe+Oe+X;be(Y,I,qe,He)}}}function ue(ee,xe,fe){l.push(ee),l.push(xe),l.push(fe)}function Me(ee,xe,fe){$e(ee),$e(xe),$e(fe);let Oe=s.length/3,Re=x.generateTopUV(i,s,Oe-3,Oe-2,Oe-1);it(Re[0]),it(Re[1]),it(Re[2])}function be(ee,xe,fe,Oe){$e(ee),$e(xe),$e(Oe),$e(xe),$e(fe),$e(Oe);let Re=s.length/3,ct=x.generateSideWallUV(i,s,Re-6,Re-3,Re-2,Re-1);it(ct[0]),it(ct[1]),it(ct[3]),it(ct[1]),it(ct[2]),it(ct[3])}function $e(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function it(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Lx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dd[s.type]().fromJSON(s)),new n(i,e.options)}},Ix={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],m=e[s*3+1],g=e[s*3+2],_=e[r*3],f=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-d),new le(h,1-g),new le(_,1-p)]:[new le(o,1-l),new le(u,1-d),new le(m,1-g),new le(f,1-p)]}};function Lx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hl=class n extends It{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Mt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new B,h=new le,m=new B,g=new B,_=new B,f=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,m.x=p*1,m.y=-f,m.z=p*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:f=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,m.x=p*1,m.y=-f,m.z=p*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let x=0;x<=t;x++){let y=i+x*u*s,M=Math.sin(y),T=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*M,d.y=e[S].y,d.z=e[S].x*T,a.push(d.x,d.y,d.z),h.x=x/t,h.y=S/(e.length-1),o.push(h.x,h.y);let v=l[3*S+0]*M,w=l[3*S+1],P=l[3*S+0]*T;c.push(v,w,P)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let M=y+x*e.length,T=M,S=M+e.length,v=M+e.length+1,w=M+1;r.push(T,S,w),r.push(v,w,S)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Jt=class n extends It{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,m=[],g=[],_=[],f=[];for(let p=0;p<u;p++){let x=p*h-a;for(let y=0;y<c;y++){let M=y*d-r;g.push(M,-x,0),_.push(0,0,1),f.push(y/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let y=x+c*p,M=x+c*(p+1),T=x+1+c*(p+1),S=x+1+c*p;m.push(y,M,S),m.push(M,T,S)}this.setIndex(m),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},dl=class n extends It{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/s,m=new B,g=new le;for(let _=0;_<=s;_++){for(let f=0;f<=i;f++){let p=r+f/i*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let _=0;_<s;_++){let f=_*(i+1);for(let p=0;p<i;p++){let x=p+f,y=x,M=x+i+1,T=x+i+2,S=x+1;o.push(y,M,S),o.push(M,T,S)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},fl=class n extends It{constructor(e=new zn([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),m=h.shape,g=h.holes;ss.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,p=g.length;f<p;f++){let x=g[f];ss.isClockWise(x)===!0&&(g[f]=x.reverse())}let _=ss.triangulateShape(m,g);for(let f=0,p=g.length;f<p;f++){let x=g[f];m=m.concat(x)}for(let f=0,p=m.length;f<p;f++){let x=m[f];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let f=0,p=_.length;f<p;f++){let x=_[f],y=x[0]+d,M=x[1]+d,T=x[2]+d;i.push(y,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Dx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Dx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var pn=class n extends It{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new B,h=new B,m=[],g=[],_=[],f=[];for(let p=0;p<=i;p++){let x=[],y=p/i,M=a+y*o,T=e*Math.cos(M),S=Math.sqrt(e*e-T*T),v=0;p===0&&a===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let P=w/t,C=s+P*r;d.x=-S*Math.cos(C),d.y=T,d.z=S*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),f.push(P+v,1-y),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let y=u[p][x+1],M=u[p][x],T=u[p+1][x],S=u[p+1][x+1];(p!==0||a>0)&&m.push(y,M,S),(p!==i-1||l<Math.PI)&&m.push(M,T,S)}this.setIndex(m),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pl=class n extends It{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new B,m=new B,g=new B;for(let _=0;_<=i;_++){let f=a+_/i*o;for(let p=0;p<=s;p++){let x=p/s*r;m.x=(e+t*Math.cos(f))*Math.cos(x),m.y=(e+t*Math.cos(f))*Math.sin(x),m.z=t*Math.sin(f),c.push(m.x,m.y,m.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),g.subVectors(m,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){let p=(s+1)*_+f-1,x=(s+1)*(_-1)+f-1,y=(s+1)*(_-1)+f,M=(s+1)*_+f;l.push(p,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var cs=class extends Dn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Zr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Cm(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Cm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=Zr(n[t]);for(let s in i)e[s]=i[s]}return e}function Cm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var E0={clone:Zr,merge:Qn},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=Fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=Nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lu=class extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yn=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Os=class extends yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bs=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=bu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$a=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cu=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ur=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uu=class extends ur{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rd,endingEnd:Rd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pd:r=e,o=2*t-i;break;case Id:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pd:a=e,l=2*i-t;break;case Id:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),_=g*g,f=_*g,p=-h*f+2*h*_-h*g,x=(1+h)*f+(-1.5-2*h)*_+(-.5+h)*g+1,y=(-1-m)*f+(1.5+m)*_+.5*g,M=m*f-m*_;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+x*a[c+T]+y*a[l+T]+M*a[d+T];return r}},hu=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},du=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fu=class extends ur{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}let h=o*2,m=e-1;for(let g=0;g!==o;++g){let _=a[c+g],f=a[l+g],p=m*h+g*2,x=d[p],y=d[p+1],M=e*h+g*2,T=u[M],S=u[M+1],v=Bx(i,t,x,T,s);r[g]=C0(v,_,y,S,f)}return r}};function C0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ox(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Bx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=C0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ox(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Nc(e.settings)&&(i.settings={inTangents:Ra(e.settings.inTangents,Array),outTangents:Ra(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case Kc:t=this.InterpolantFactoryMethodLinear;break;case Bc:t=this.InterpolantFactoryMethodSmooth;break;case Cd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return at("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return Bc;case this.InterpolantFactoryMethodBezier:return Cd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Nc(this.settings)&&(Rm(this.settings.inTangents,e),Rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Nc(this.settings)&&(Pm(this.settings.inTangents,e),Pm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){lt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&B1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,m=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Kc;var hr=class extends Si{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=zo;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var pu=class extends Si{constructor(e,t,i,s){super(e,t,i,s)}};pu.prototype.ValueTypeName="color";var mu=class extends Si{constructor(e,t,i,s){super(e,t,i,s)}};mu.prototype.ValueTypeName="number";var gu=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ml=class extends Si{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gu(this.times,this.values,this.getValueSize(),e)}};ml.prototype.ValueTypeName="quaternion";ml.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Si{constructor(e,t,i){super(e,t,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=zo;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends Si{constructor(e,t,i,s){super(e,t,i,s)}};xu.prototype.ValueTypeName="vector";var _u=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R0=new _u,vu=class{constructor(e){this.manager=e!==void 0?e:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},us=class extends Ja{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ad=new ot,Im=new B,Lm=new B,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Im.setFromMatrixPosition(e.matrixWorld),t.position.copy(Im),Lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ad.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ad,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Na||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uc=new B,Fc=new rn,is=new B,zr=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uc,Fc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,is.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Uc,Fc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rr=new B,Dm=new le,Nm=new le,tn=class extends zr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($h*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan($h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,Dm,Nm),t.subVectors(Nm,Dm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($h*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Od=class extends gl{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},Gr=class extends Ja{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Od}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ks=class extends zr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bd=class extends gl{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Bd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vr=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pa=-90,Ia=1,ja=class extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Pa,Ia,e,t);s.layers=this.layers,this.add(s);let r=new tn(Pa,Ia,e,t);r.layers=this.layers,this.add(r);let a=new tn(Pa,Ia,e,t);a.layers=this.layers,this.add(a);let o=new tn(Pa,Ia,e,t);o.layers=this.layers,this.add(o);let l=new tn(Pa,Ia,e,t);l.layers=this.layers,this.add(l);let c=new tn(Pa,Ia,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yu=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _f="\\[\\]\\.:\\/",kx=new RegExp("["+_f+"]","g"),vf="[^"+_f+"]",zx="[^"+_f.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",vf),Vx=/(WCOD+)?/.source.replace("WCOD",zx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vf),Wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vf),Xx=new RegExp("^"+Gx+Vx+Hx+Wx+"$"),qx=["material","materials","bones","map"],Oc=["__proto__","constructor","prototype"],kd=class{constructor(e,t,i){let s=i||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},en=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kx,"")}static parseTrackName(e){let t=Xx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oc.includes(i)||Oc.includes(t.objectIndex)||Oc.includes(s)||Oc.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=kd;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uS=new Float32Array(1);var Um=new ot,Hr=class{constructor(e,t,i=0,s=1/0){this.ray=new or(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Um.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Um),this}intersectObject(e,t=!0,i=[]){return zd(e,this,i,t),i.sort(Fm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)zd(e[s],this,i,t);return i.sort(Fm),i}};function Fm(n,e){return n.distance-e.distance}function zd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)zd(r[a],e,t,!0)}}var Gd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function yf(n,e,t,i){let s=Yx(i);switch(t){case af:return n*e;case Eu:return n*e/s.components*s.byteLength;case Cu:return n*e/s.components*s.byteLength;case mr:return n*e*2/s.components*s.byteLength;case Ru:return n*e*2/s.components*s.byteLength;case of:return n*e*3/s.components*s.byteLength;case Fi:return n*e*4/s.components*s.byteLength;case Pu:return n*e*4/s.components*s.byteLength;case vl:case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lu:case Nu:return Math.max(n,16)*Math.max(e,8)/4;case Iu:case Du:return Math.max(n,8)*Math.max(e,8)/2;case Uu:case Fu:case Bu:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ou:case Sl:case zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $u:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ju:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case th:case nh:case ih:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sh:case rh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wl:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yx(n){switch(n){case mi:case tf:return{byteLength:1,components:1};case to:case nf:case wi:return{byteLength:2,components:1};case Tu:case Au:return{byteLength:2,components:4};case qi:case wu:case jn:return{byteLength:4,components:1};case sf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function J0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qx(n){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let g=1;g<h.length;g++){let _=h[m],f=h[g];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++m,h[m]=f)}h.length=m+1;for(let g=0,_=h.length;g<_;g++){let f=h[g];n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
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
#endif`,n_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a_=`#ifdef USE_AOMAP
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
#endif`,o_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l_=`#ifdef USE_BATCHING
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
#endif`,c_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f_=`#ifdef USE_IRIDESCENCE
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
#endif`,p_=`#ifdef USE_BUMPMAP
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S_=`#define PI 3.141592653589793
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
} // validated`,w_=`vec3 transformedNormal = objectNormal;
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
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z_=`#ifdef USE_GRADIENTMAP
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
}`,G_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X_=`#ifdef USE_ANISOTROPY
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
#endif`,q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$_=`PhysicalMaterial material;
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
#endif`,J_=`uniform sampler2D dfgLUT;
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
}`,j_=`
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
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fv=`#if defined( USE_MORPHCOLORS )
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
#endif`,pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,_v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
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
#endif`,wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bv=`float getShadowMask() {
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
}`,kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform float backgroundBlurriness;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,oy=`#define DISTANCE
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
}`,ly=`#define DISTANCE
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#define LAMBERT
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
}`,gy=`#define LAMBERT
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
}`,xy=`#define MATCAP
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
}`,_y=`#define MATCAP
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
}`,vy=`#define NORMAL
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
}`,yy=`#define NORMAL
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
}`,by=`#define PHONG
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
}`,My=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ty=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Py=`uniform vec3 color;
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
}`,Iy=`uniform float rotation;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:e_,alphahash_pars_fragment:t_,alphamap_fragment:n_,alphamap_pars_fragment:i_,alphatest_fragment:s_,alphatest_pars_fragment:r_,aomap_fragment:a_,aomap_pars_fragment:o_,batching_pars_vertex:l_,batching_vertex:c_,begin_vertex:u_,beginnormal_vertex:h_,bsdfs:d_,iridescence_fragment:f_,bumpmap_pars_fragment:p_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:x_,clipping_planes_vertex:__,color_fragment:v_,color_pars_fragment:y_,color_pars_vertex:b_,color_vertex:M_,common:S_,defaultnormal_vertex:w_,displacementmap_pars_vertex:T_,displacementmap_vertex:A_,emissivemap_fragment:E_,emissivemap_pars_fragment:C_,colorspace_fragment:R_,colorspace_pars_fragment:P_,envmap_fragment:I_,envmap_common_pars_fragment:L_,envmap_pars_fragment:D_,envmap_pars_vertex:N_,envmap_physical_pars_fragment:X_,envmap_vertex:U_,fog_vertex:F_,fog_pars_vertex:O_,fog_fragment:B_,fog_pars_fragment:k_,gradientmap_pars_fragment:z_,lightmap_pars_fragment:G_,lights_lambert_fragment:V_,lights_lambert_pars_fragment:H_,lights_pars_begin:W_,lights_toon_fragment:q_,lights_toon_pars_fragment:Y_,lights_phong_fragment:K_,lights_phong_pars_fragment:Z_,lights_physical_fragment:$_,lights_physical_pars_fragment:J_,lights_fragment_begin:j_,lights_fragment_maps:Q_,lights_fragment_end:ev,lightprobes_pars_fragment:tv,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:rv,map_fragment:av,map_pars_fragment:ov,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:hv,morphinstance_vertex:dv,morphcolor_vertex:fv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:xv,normal_fragment_maps:_v,normal_pars_fragment:vv,normal_pars_vertex:yv,normal_vertex:bv,normalmap_pars_fragment:Mv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:wv,clearcoat_pars_fragment:Tv,iridescence_pars_fragment:Av,opaque_fragment:Ev,packing:Cv,premultiplied_alpha_fragment:Rv,project_vertex:Pv,dithering_fragment:Iv,dithering_pars_fragment:Lv,roughnessmap_fragment:Dv,roughnessmap_pars_fragment:Nv,shadowmap_pars_fragment:Uv,shadowmap_pars_vertex:Fv,shadowmap_vertex:Ov,shadowmask_pars_fragment:Bv,skinbase_vertex:kv,skinning_pars_vertex:zv,skinning_vertex:Gv,skinnormal_vertex:Vv,specularmap_fragment:Hv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:qv,transmission_fragment:Yv,transmission_pars_fragment:Kv,uv_pars_fragment:Zv,uv_pars_vertex:$v,uv_vertex:Jv,worldpos_vertex:jv,background_vert:Qv,background_frag:ey,backgroundCube_vert:ty,backgroundCube_frag:ny,cube_vert:iy,cube_frag:sy,depth_vert:ry,depth_frag:ay,distance_vert:oy,distance_frag:ly,equirect_vert:cy,equirect_frag:uy,linedashed_vert:hy,linedashed_frag:dy,meshbasic_vert:fy,meshbasic_frag:py,meshlambert_vert:my,meshlambert_frag:gy,meshmatcap_vert:xy,meshmatcap_frag:_y,meshnormal_vert:vy,meshnormal_frag:yy,meshphong_vert:by,meshphong_frag:My,meshphysical_vert:Sy,meshphysical_frag:wy,meshtoon_vert:Ty,meshtoon_frag:Ay,points_vert:Ey,points_frag:Cy,shadow_vert:Ry,shadow_frag:Py,sprite_vert:Iy,sprite_frag:Ly},Rl=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new jo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Wr});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Bn),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},hh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ja(1,10,null),this._boxMesh=new ht(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Gs||e.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dh(n,e,t){return new Rl(n,{minFilter:Ui,generateMipmaps:e,type:wi,colorSpace:Go,depthBuffer:t})}function so(n,e,t){return new Nn({name:n,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:An,blending:Wr,depthTest:!1,depthWrite:!1})}function P0(n){return so(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function I0(n){return so(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dy=256,L0=256,Ny=512,Sf=class{constructor(e){this._cubeMapGenerator=new hh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oh(6/r),16),Dy),o=Math.min(2*a,L0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=dh(a,!1,!1),i.texture.minFilter=Bn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Uy());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gs||e.mapping===pr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oh(s),L0),Ny);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Uy(){return so("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},ps={basic:{uniforms:Qn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Qn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Qn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Qn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Qn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Qn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Qn([Ge.points,Ge.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Qn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Qn([Ge.common,Ge.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Qn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Qn([Ge.sprite,Ge.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Qn([Ge.common,Ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Qn([Ge.lights,Ge.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};ps.physical={uniforms:Qn([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var ch={r:0,b:0,g:0},Fy=new ot,j0=new mt;j0.set(-1,0,0,0,1,0,0,0,1);function Oy(n,e,t,i,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,g=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Gs||v===pr||v===xl||v===_l)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(T):S=e.get(S)}return S}function f(T){let S=T.background,v=m.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(T,v));let w=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==w){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Sf(n)),v.renderTarget=g.fromTexture(S,w,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function p(T){let S=!1,v=_(T);v===null?y(a,o):v&&v.isColor&&(y(v,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(T,S){let v=_(S);v&&v.isCubeTexture?(c===void 0&&(c=new ht(new Di(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Zr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(j0),c.material.toneMapped=Pt.getTransfer(v.colorSpace)!==Ht,(u!==v||d!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ht(new Jt(2,2),new Nn({name:"BackgroundMaterial",uniforms:Zr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(v.colorSpace)!==Ht,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,S){T.getRGB(ch,xf(n)),t.buffers.color.setClear(ch.r,ch.g,ch.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:p,addToRenderList:x,dispose:M}}function By(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,F,U,G,O){let H=!1,z=d(D,G,U,F);r!==z&&(r=z,c(r.object)),H=m(D,G,U,O),H&&g(D,G,U,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(D,F,U,G),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,F,U,G){let O=G.wireframe===!0,H=i[F.id];H===void 0&&(H={},i[F.id]=H);let z=D.isInstancedMesh===!0?D.id:0,Z=H[z];Z===void 0&&(Z={},H[z]=Z);let q=Z[U.id];q===void 0&&(q={},Z[U.id]=q);let $=q[O];return $===void 0&&($=h(l()),q[O]=$),$}function h(D){let F=[],U=[],G=[];for(let O=0;O<t;O++)F[O]=0,U[O]=0,G[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:G,object:D,attributes:{},index:null}}function m(D,F,U,G){let O=r.attributes,H=F.attributes,z=0,Z=U.getAttributes();for(let q in Z)if(Z[q].location>=0){let se=O[q],de=H[q];if(de===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(de=D.instanceColor)),se===void 0||se.attribute!==de||de&&se.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function g(D,F,U,G){let O={},H=F.attributes,z=0,Z=U.getAttributes();for(let q in Z)if(Z[q].location>=0){let se=H[q];se===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(se=D.instanceColor));let de={};de.attribute=se,se&&se.data&&(de.data=se.data),O[q]=de,z++}r.attributes=O,r.attributesNum=z,r.index=G}function _(){let D=r.newAttributes;for(let F=0,U=D.length;F<U;F++)D[F]=0}function f(D){p(D,0)}function p(D,F){let U=r.newAttributes,G=r.enabledAttributes,O=r.attributeDivisors;U[D]=1,G[D]===0&&(n.enableVertexAttribArray(D),G[D]=1),O[D]!==F&&(n.vertexAttribDivisor(D,F),O[D]=F)}function x(){let D=r.newAttributes,F=r.enabledAttributes;for(let U=0,G=F.length;U<G;U++)F[U]!==D[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function y(D,F,U,G,O,H,z){z===!0?n.vertexAttribIPointer(D,F,U,O,H):n.vertexAttribPointer(D,F,U,G,O,H)}function M(D,F,U,G){_();let O=G.attributes,H=U.getAttributes(),z=F.defaultAttributeValues;for(let Z in H){let q=H[Z];if(q.location>=0){let $=O[Z];if($===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let se=$.normalized,de=$.itemSize,Se=e.get($);if(Se===void 0)continue;let Q=Se.buffer,we=Se.type,Te=Se.bytesPerElement,We=we===n.INT||we===n.UNSIGNED_INT||$.gpuType===wu;if($.isInterleavedBufferAttribute){let V=$.data,ue=V.isInterleavedBuffer===!0?V.stride:V.itemSize,Me=$.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)p(q.location+be,V.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let be=0;be<q.locationSize;be++)f(q.location+be);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let be=0;be<q.locationSize;be++)y(q.location+be,de/q.locationSize,we,se,ue*Te,(Me+de/q.locationSize*be)*Te,We)}else{if($.isInstancedBufferAttribute){for(let V=0;V<q.locationSize;V++)p(q.location+V,$.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let V=0;V<q.locationSize;V++)f(q.location+V);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let V=0;V<q.locationSize;V++)y(q.location+V,de/q.locationSize,we,se,de*Te,de/q.locationSize*V*Te,We)}}else if(z!==void 0){let se=z[Z];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(q.location,se);break;case 3:n.vertexAttrib3fv(q.location,se);break;case 4:n.vertexAttrib4fv(q.location,se);break;default:n.vertexAttrib1fv(q.location,se)}}}}x()}function T(){P();for(let D in i){let F=i[D];for(let U in F){let G=F[U];for(let O in G){let H=G[O];for(let z in H)u(H[z].object),delete H[z];delete G[O]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let U in F){let G=F[U];for(let O in G){let H=G[O];for(let z in H)u(H[z].object),delete H[z];delete G[O]}}delete i[D.id]}function v(D){for(let F in i){let U=i[F];for(let G in U){let O=U[G];if(O[D.id]===void 0)continue;let H=O[D.id];for(let z in H)u(H[z].object),delete H[z];delete O[D.id]}}}function w(D){for(let F in i){let U=i[F],G=D.isInstancedMesh===!0?D.id:0,O=U[G];if(O!==void 0){for(let H in O){let z=O[H];for(let Z in z)u(z[Z].object),delete z[Z];delete O[H]}delete U[G],Object.keys(U).length===0&&delete i[F]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:f,disableUnusedAttributes:x}}function ky(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Fi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==mi&&v!==jn&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(at("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:S}}function Gy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Xi,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let x=r?0:i,y=x*4,M=p.clippingState||null;l.value=M,M=u(g,h,y,m);for(let T=0;T!==y;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,m,g){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let p=m+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<p)&&(f=new Float32Array(p));for(let y=0,M=m;y!==_;++y,M+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var D0=256,Vy=3,Hy=20,Q0=256,eg=16,Wy=3,Xy=new B,qy=new Ze,ms=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(qy));let f=new ja(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(D0,oh(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===pr?this._setSize(e.image.length===0?D0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=dh(e,!1,!1),i=Math.log2(e)-Vy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yy(),this._integrationMaterial=Ky());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/eg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Wy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Q0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Yy(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q0}u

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
	`)}function Ky(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eg}},`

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
	`)}function Zy(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hy}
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
	`)}function $y(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===xl||m===_l)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Rl(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,g=m===xl||m===_l,_=m===Gs||m===pr;if(g||_){let f=t.get(h),p=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new ms(n)),f=g?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let x=h.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new ms(n)),f=g?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,m){return m===xl?h.mapping=Gs:m===_l&&(h.mapping=pr),h}function l(h){let m=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&m++;return m===g}function c(h){let m=h.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Jy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Li("WebGLRenderer: "+i+" extension not supported."),s}}}function jy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let f in _)e.update(_[f],n.ARRAY_BUFFER)}function d(g){let _=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let x=_!==null?_.count:f.count-1,y=f.count>=65535?Ga:za,M=new y(Math.ceil(x/3)*6,1),T=M.array;if(_!==null){let v=_.array;p=_.version;for(let w=0,P=0;w<x;w+=3){let C=v[w+0],D=v[w+1],F=v[w+2];T[P++]=C,T[P++]=D,T[P++]=D,T[P++]=F,T[P++]=F,T[P++]=C}}else{p=f.version;for(let v=0,w=0;v<x;v+=3){let P=v+0,C=v+1,D=v+2;T[w++]=P,T[w++]=C,T[w++]=C,T[w++]=D,T[w++]=D,T[w++]=P}}M.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,M)}function h(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function Qy(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,d*a,m),t.update(h,i,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let _=0;for(let f=0;f<m;f++)_+=h[f];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function e2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function t2(n,e,t){let i=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*T*4*d),v=new Xo(S,M,T,d);v.type=jn,v.needsUpdate=!0;let w=y*4;for(let C=0;C<d;C++){let D=f[C],F=p[C],U=x[C],G=M*T*4*C;for(let O=0;O<D.count;O++){let H=O*w;m===!0&&(s.fromBufferAttribute(D,O),S[G+H+0]=s.x,S[G+H+1]=s.y,S[G+H+2]=s.z,S[G+H+3]=0),g===!0&&(s.fromBufferAttribute(F,O),S[G+H+4]=s.x,S[G+H+5]=s.y,S[G+H+6]=s.z,S[G+H+7]=0),_===!0&&(s.fromBufferAttribute(U,O),S[G+H+8]=s.x,S[G+H+9]=s.y,S[G+H+10]=s.z,S[G+H+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:v,size:new le(M,T)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function n2(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var i2={[Yd]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[Zd]:"CINEON_TONE_MAPPING",[$d]:"ACES_FILMIC_TONE_MAPPING",[jd]:"AGX_TONE_MAPPING",[Yr]:"NEUTRAL_TONE_MAPPING",[Jd]:"CUSTOM_TONE_MAPPING"};function s2(n,e,t,i,s,r){let a=new kn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new It;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let d=new lu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ht(u,d),m=new ks(-1,1,1,-1,0,1),g=null,_=null,f=!1,p,x=null,y=[],M=!1,T=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let w=0;w<y.length;w++){let P=y[w];P.setSize&&P.setSize(S,v)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,w=a.height;y.length>0&&o===null&&(o=new kn(v,w,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new kn(v,w,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&y.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Fs(v,w),r===!0&&(c.format=ds,c.type=Kr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<y.length;C++){let D=y[C];D.setSize&&D.setSize(v,w),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,v){if(f||S.toneMapping===hs&&y.length===0)return!1;if(x=v,v!==null){let w=v.width,P=v.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return M===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=hs,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,f=!0;let v=performance.now(),w=(v-T)/1e3;T=v;let P=a,C=o;for(let D=0;D<y.length;D++){let F=y[D];F.enabled!==!1&&(F.render(S,C,P,w),F.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,d.defines={},Pt.getTransfer(g)===Ht&&(d.defines.SRGB_TRANSFER="");let D=i2[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(x),S.render(h,m),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var tg=new wn,ng=new Fs(1,1),ig=new Qo(1),sg=new Xo,rg=new jc,ag=new jo,N0=[],U0=[],F0=new Float32Array(16),O0=new Float32Array(9),B0=new Float32Array(4);function ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=N0[s];if(r===void 0&&(r=new Float32Array(s),N0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fh(n,e){let t=U0[e];t===void 0&&(t=new Int32Array(e),U0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function c2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;B0.set(i),n.uniformMatrix2fv(this.addr,!1,B0),Cn(t,i)}}function u2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;O0.set(i),n.uniformMatrix3fv(this.addr,!1,O0),Cn(t,i)}}function h2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,i))return;F0.set(i),n.uniformMatrix4fv(this.addr,!1,F0),Cn(t,i)}}function d2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function f2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function p2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function m2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function g2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function v2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function ph(n){return n.version===0&&(n.compareFunction=ff,n.needsUpdate=!0),n}function y2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ph(ng):r=tg,t.setTexture2D(e||r,s)}function b2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||rg,s)}function M2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ph(ig):r=ag,t.setTextureCube(e||r,s)}function S2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||sg,s)}function w2(n){switch(n){case 5126:return r2;case 35664:return a2;case 35665:return o2;case 35666:return l2;case 35674:return c2;case 35675:return u2;case 35676:return h2;case 5124:case 35670:return d2;case 35667:case 35671:return f2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return x2;case 36295:return _2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return S2}}function T2(n,e){n.uniform1fv(this.addr,e)}function A2(n,e){let t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function E2(n,e){let t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function C2(n,e){let t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function R2(n,e){let t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function P2(n,e){let t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function I2(n,e){let t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L2(n,e){n.uniform1iv(this.addr,e)}function D2(n,e){n.uniform2iv(this.addr,e)}function N2(n,e){n.uniform3iv(this.addr,e)}function U2(n,e){n.uniform4iv(this.addr,e)}function F2(n,e){n.uniform1uiv(this.addr,e)}function O2(n,e){n.uniform2uiv(this.addr,e)}function B2(n,e){n.uniform3uiv(this.addr,e)}function k2(n,e){n.uniform4uiv(this.addr,e)}function z2(n,e,t){let i=this.cache,s=e.length,r=fh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ph(ng):a=tg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function G2(n,e,t){let i=this.cache,s=e.length,r=fh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rg,r[a])}function V2(n,e,t){let i=this.cache,s=e.length,r=fh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ph(ig):a=ag;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function H2(n,e,t){let i=this.cache,s=e.length,r=fh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sg,r[a])}function W2(n){switch(n){case 5126:return T2;case 35664:return A2;case 35665:return E2;case 35666:return C2;case 35674:return R2;case 35675:return P2;case 35676:return I2;case 5124:case 35670:return L2;case 35667:case 35671:return D2;case 35668:case 35672:return N2;case 35669:case 35673:return U2;case 5125:return F2;case 36294:return O2;case 36295:return B2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return G2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return H2}}var wf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=w2(t.type)}},Tf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W2(t.type)}},Af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},bf=/(\w+)(\])?(\[|\.)?/g;function k0(n,e){n.seq.push(e),n.map[e.id]=e}function X2(n,e,t){let i=n.name,s=i.length;for(bf.lastIndex=0;;){let r=bf.exec(i),a=bf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){k0(t,c===void 0?new wf(o,n,e):new Tf(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Af(o),k0(t,d)),t=d}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);X2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function z0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var q2=37297,Y2=0;function K2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var G0=new mt;function Z2(n){Pt._getMatrix(G0,Pt.workingColorSpace,n);let e=`mat3( ${G0.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case Vo:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function V0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+K2(n.getShaderSource(e),o)}else return r}function $2(n,e){let t=Z2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J2={[Yd]:"Linear",[Kd]:"Reinhard",[Zd]:"Cineon",[$d]:"ACESFilmic",[jd]:"AgX",[Yr]:"Neutral",[Jd]:"Custom"};function j2(n,e){let t=J2[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uh=new B;function Q2(){Pt.getLuminanceCoefficients(uh);let n=uh.x.toFixed(4),e=uh.y.toFixed(4),t=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function tb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cl(n){return n!==""}function H0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function W0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(n){return n.replace(ib,sb)}function sb(n,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ef(t)}var rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(n){return n.replace(rb,ab)}function ab(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var ob={[zs]:"SHADOWMAP_TYPE_PCF",[Qa]:"SHADOWMAP_TYPE_VSM"};function lb(n){return ob[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cb={[pr]:"ENVMAP_MODE_REFRACTION"};function ub(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hb={[bu]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function db(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hb[n.combine]||"ENVMAP_BLENDING_NONE"}function fb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=lb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ub(t),d=db(t),h=eb(t),m=tb(r),g=s.createProgram(),_,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Cl).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Cl).join(`
`),f.length>0&&(f+=`
`)):(_=[q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),f=[q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?St.tonemapping_pars_fragment:"",t.toneMapping!==hs?j2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,$2("linearToOutputTexel",t.outputColorSpace),Q2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cl).join(`
`)),a=Ef(a),a=H0(a,t),a=W0(a,t),o=Ef(o),o=H0(o,t),o=W0(o,t),a=X0(a),o=X0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=p+_+a,y=p+f+o,M=z0(s,s.VERTEX_SHADER,x),T=z0(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(T)||"",G=D.trim(),O=F.trim(),H=U.trim(),z=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,T);else{let q=V0(s,M,"vertex"),$=V0(s,T,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+q+`
`+$)}else G!==""?at("WebGLProgram: Program Info Log:",G):(O===""||H==="")&&(Z=!1);Z&&(C.diagnostics={runnable:z,programLog:G,vertexShader:{log:O,prefix:_},fragmentShader:{log:H,prefix:f}})}s.deleteShader(M),s.deleteShader(T),v=new no(s,g),w=nb(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,q2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var pb=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rf(e),t.set(e,i)),i}},Rf=class{constructor(e){this.id=pb++,this.code=e,this.usedTimes=0}};function mb(n){return n===mr||n===Sl||n===wl}function gb(n,e,t,i,s,r){let a=new Oa,o=new Cf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,w,P,C,D,F){let U=C.fog,G=D.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||O,H),Z=h[v.type],q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&at("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let $=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,se=$!==void 0?$.length:0,de=0;G.morphAttributes.position!==void 0&&(de=1),G.morphAttributes.normal!==void 0&&(de=2),G.morphAttributes.color!==void 0&&(de=3);let Se,Q,we,Te;if(Z){let ke=ps[Z];Se=ke.vertexShader,Q=ke.fragmentShader}else{Se=v.vertexShader,Q=v.fragmentShader;let ke=o.getVertexShaderStage(v),bt=o.getFragmentShaderStage(v);o.update(v,ke,bt),we=ke.id,Te=bt.id}let We=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),ue=D.isInstancedMesh===!0,Me=D.isBatchedMesh===!0,be=!!v.map,$e=!!v.matcap,it=!!z,ee=it&&z.isPMREMTexture===!0,xe=!!v.aoMap,fe=!!v.lightMap,Oe=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,ct=!!v.displacementMap,Je=!!v.emissiveMap,xt=!!v.metalnessMap,X=!!v.roughnessMap,Y=v.anisotropy>0,I=v.clearcoat>0,qe=v.diffuseRoughness>0,He=v.dispersion>0,rt=v.retroreflectivity>0,pe=v.iridescence>0,ft=v.sheen>0,ze=v.transmission>0,je=Y&&!!v.anisotropyMap,L=I&&!!v.clearcoatMap,A=I&&!!v.clearcoatNormalMap,K=I&&!!v.clearcoatRoughnessMap,ge=qe&&!!v.diffuseRoughnessMap,oe=pe&&!!v.iridescenceMap,me=pe&&!!v.iridescenceThicknessMap,_e=ft&&!!v.sheenColorMap,te=ft&&!!v.sheenRoughnessMap,ie=!!v.specularMap,Ce=!!v.specularColorMap,Xe=!!v.specularIntensityMap,k=ze&&!!v.transmissionMap,re=ze&&!!v.thicknessMap,ve=!!v.gradientMap,Ee=!!v.alphaMap,Ne=v.alphaTest>0,Be=!!v.alphaHash,dt=!!v.extensions,ye=hs;v.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ye=n.toneMapping);let vt=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,tt={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Se,fragmentShader:Q,defines:v.defines,customVertexShaderID:we,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Me,batchingColor:Me&&D._colorsTexture!==null,instancing:ue,instancingColor:ue&&D.instanceColor!==null,instancingMorph:ue&&D.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:be,matcap:$e,envMap:it,envMapMode:it&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?vt.length-1:null,envMapSize:ee?vt[0].width:null,aoMap:xe,lightMap:fe,bumpMap:Oe,normalMap:Re,displacementMap:ct,emissiveMap:Je,normalMapObjectSpace:Re&&v.normalMapType===l0,normalMapTangentSpace:Re&&v.normalMapType===Tl,packedNormalMap:Re&&v.normalMapType===Tl&&mb(v.normalMap.format),metalnessMap:xt,roughnessMap:X,anisotropy:Y,anisotropyMap:je,clearcoat:I,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:qe,diffuseRoughnessMap:ge,dispersion:He,retroreflection:rt,iridescence:pe,iridescenceMap:oe,iridescenceThicknessMap:me,sheen:ft,sheenColorMap:_e,sheenRoughnessMap:te,specularMap:ie,specularColorMap:Ce,specularIntensityMap:Xe,transmission:ze,transmissionMap:k,thicknessMap:re,gradientMap:ve,opaque:v.transparent===!1&&v.blending===eo&&v.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ne,alphaHash:Be,combine:v.combine,mapUv:be&&m(v.map.channel),aoMapUv:xe&&m(v.aoMap.channel),lightMapUv:fe&&m(v.lightMap.channel),bumpMapUv:Oe&&m(v.bumpMap.channel),normalMapUv:Re&&m(v.normalMap.channel),displacementMapUv:ct&&m(v.displacementMap.channel),emissiveMapUv:Je&&m(v.emissiveMap.channel),metalnessMapUv:xt&&m(v.metalnessMap.channel),roughnessMapUv:X&&m(v.roughnessMap.channel),anisotropyMapUv:je&&m(v.anisotropyMap.channel),clearcoatMapUv:L&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(v.sheenRoughnessMap.channel),specularMapUv:ie&&m(v.specularMap.channel),specularColorMapUv:Ce&&m(v.specularColorMap.channel),specularIntensityMapUv:Xe&&m(v.specularIntensityMap.channel),transmissionMapUv:k&&m(v.transmissionMap.channel),thicknessMapUv:re&&m(v.thicknessMap.channel),alphaMapUv:Ee&&m(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Re||Y),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(be||Ee),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:V,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:de,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:be&&v.map.isVideoTexture===!0&&Pt.getTransfer(v.map.colorSpace)===Ht,decodeVideoTextureEmissive:Je&&v.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(v.emissiveMap.colorSpace)===Ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Lt,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:dt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&v.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function _(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(f(w,v),p(w,v)),w.push(v.customProgramCacheKey),w.join()}function f(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let w=h[v.type],P;if(w){let C=ps[w];P=E0.clone(C.uniforms)}else P=v.uniforms;return P}function y(v,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new fb(n,w,v,s),c.push(P),u.set(w,P)),P}function M(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function xb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _b(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Y0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function K0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,g,_,f,p){let x=n[e];return x===void 0?(x={id:h.id,object:h,geometry:m,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:f,group:p},n[e]=x):(x.id=h.id,x.object=h,x.geometry=m,x.material=g,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=f,x.group=p),e++,x}function l(h,m,g,_,f,p,x){x.reversedDepth===!0&&(f=-f);let y=o(h,m,g,_,f,p);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(h,m,g,_,f,p){let x=o(h,m,g,_,f,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,m){t.length>1&&t.sort(h||_b),i.length>1&&i.sort(m||Y0),s.length>1&&s.sort(m||Y0)}function d(){for(let h=e,m=n.length;h<m;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function vb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new K0,n.set(i,[a])):s>=r.length?(a=new K0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function yb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ze};break;case"SpotLight":t={position:new B,direction:new B,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Mb=0;function Sb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wb(n){let e=new yb,t=bb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ot,a=new ot;function o(c){let u=0,d=0,h=0,m=0,g=0,_=0,f=0,p=0,x=0,y=0,M=0,T=0,S=0,v=0,w=0,P=0;c.sort(Sb);for(let D=0,F=c.length;D<F;D++){let U=c[D],G=U.color,O=U.intensity,H=U.distance,z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===mr?z=U.shadow.map.texture:z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=G.r*O,d+=G.g*O,h+=G.b*O;else if(U.isSunLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,$=t.get(U);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=$,i.sunShadowMap[g]=z;let se=q.getViewportCount();for(let de=0;de<se;de++)i.sunShadowMatrix[_+de]=q.getMatrix(de),i.sunShadowCascade[_+de]=q._cascadeData[de];_+=se,g++}i.sun[m]=Z,m++}else if(U.isDirectionalLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,$=t.get(U);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.directionalShadow[f]=$,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=U.shadow.matrix,T++}i.directional[f]=Z,f++}else if(U.isSpotLight){let Z=e.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(G).multiplyScalar(O),Z.distance=H,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,i.spot[x]=Z;let q=U.shadow;if(U.map&&(i.spotLightMap[w]=U.map,w++,q.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[x]=q.matrix,U.castShadow){let $=t.get(U);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.spotShadow[x]=$,i.spotShadowMap[x]=z,v++}x++}else if(U.isRectAreaLight){let Z=e.get(U);Z.color.copy(G).multiplyScalar(O),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=Z,y++}else if(U.isPointLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let q=U.shadow,$=t.get(U);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=U.shadow.matrix,S++}i.point[p]=Z,p++}else if(U.isHemisphereLight){let Z=e.get(U);Z.skyColor.copy(U.color).multiplyScalar(O),Z.groundColor.copy(U.groundColor).multiplyScalar(O),i.hemi[M]=Z,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.sunLength!==m||C.directionalLength!==f||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==y||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==w)&&(i.sun.length=m,i.directional.length=f,i.spot.length=x,i.rectArea.length=y,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,C.sunLength=m,C.directionalLength=f,C.pointLength=p,C.spotLength=x,C.rectAreaLength=y,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=w,i.version=Mb++)}function l(c,u){let d=0,h=0,m=0,g=0,_=0,f=0,p=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let M=c[x];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(M.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=i.point[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:i}}function Z0(n){let e=new wb(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Z0(n),e.set(s,[o])):r>=a.length?(o=new Z0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eb=`uniform sampler2D shadow_pass;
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
}`,Cb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Rb=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],$0=new ot,El=new B,Mf=new B;function Pb(n,e,t){let i=new ls,s=new le,r=new le,a=new Ct,o=new $a,l=new cu,c={},u=t.maxTextureSize,d={[fr]:An,[An]:fr,[Lt]:Lt},h=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Ab,fragmentShader:Eb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ht(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let p=this.type;this.render=function(S,v,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===km&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Wr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==this.type;U&&v.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(O=>O.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,O=S.length;G<O;G++){let H=S[G],z=H.shadow;if(z===void 0){at("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Qa){if(H.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new kn(s.x,s.y,{format:mr,type:wi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new Fs(s.x,s.y,jn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=rs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un}else H.isPointLight?(z.map=new Rl(s.x),z.map.depthTexture=new Qo(s.x,qi)):(z.map=new kn(s.x,s.y),z.map.depthTexture=new Fs(s.x,s.y,qi)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=rs,this.type===zs?(z.map.depthTexture.compareFunction=q?df:hf,z.map.depthTexture.minFilter=Bn,z.map.depthTexture.magFilter=Bn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,w);let se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let de=0;de<$;de++){let Se=z.getCamera(de);if(H.isPointLight){let Q=z.camera,we=z.matrix,Te=H.distance||Q.far;Te!==Q.far&&(Q.far=Te,Q.updateProjectionMatrix()),El.setFromMatrixPosition(H.matrixWorld),Q.position.copy(El),Mf.copy(Q.position),Mf.add(Cb[de]),Q.up.copy(Rb[de]),Q.lookAt(Mf),Q.updateMatrixWorld(),we.makeTranslation(-El.x,-El.y,-El.z),$0.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix($0,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,de),n.clear();else{de===0&&(n.setRenderTarget(z.map),n.clear());let Q=z.getViewport(de);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(a)}i=z.getFrustum(de),M(v,w,Se,H,se,this.type)}z.isPointLightShadow!==!0&&this.type===Qa&&x(z,w),z.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(P,C,D)};function x(S,v){let w=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(s.x,s.y,{format:mr,type:wi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,w,h,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,w,m,_,null)}function y(S,v,w,P){let C=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=C.uuid,U=v.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let O=G[U];O===void 0&&(O=C.clone(),G[U]=O,v.addEventListener("dispose",T)),C=O}if(C.visible=v.visible,C.wireframe=v.wireframe,P===Qa?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=w}return C}function M(S,v,w,P,C,D){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Qa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let G=e.update(S),O=S.material;if(Array.isArray(O)){let H=G.groups;for(let z=0,Z=H.length;z<Z;z++){let q=H[z],$=O[q.materialIndex];if($&&$.visible){let se=y(S,$,P,D);S.onBeforeShadow(n,S,v,w,G,se,q),n.renderBufferDirect(w,null,G,se,S,q),S.onAfterShadow(n,S,v,w,G,se,q)}}}else if(O.visible){let H=y(S,O,P,D);S.onBeforeShadow(n,S,v,w,G,H,null),n.renderBufferDirect(w,null,G,H,S,null),S.onAfterShadow(n,S,v,w,G,H,null)}}let U=S.children;for(let G=0,O=U.length;G<O;G++)M(U[G],v,w,P,C,D)}function T(S){S.target.removeEventListener("dispose",T);for(let w in c){let P=c[w],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Ib(n,e){function t(){let k=!1,re=new Ct,ve=null,Ee=new Ct(0,0,0,0);return{setMask:function(Ne){ve!==Ne&&!k&&(n.colorMask(Ne,Ne,Ne,Ne),ve=Ne)},setLocked:function(Ne){k=Ne},setClear:function(Ne,Be,dt,ye,vt){vt===!0&&(Ne*=ye,Be*=ye,dt*=ye),re.set(Ne,Be,dt,ye),Ee.equals(re)===!1&&(n.clearColor(Ne,Be,dt,ye),Ee.copy(re))},reset:function(){k=!1,ve=null,Ee.set(-1,0,0,0)}}}function i(){let k=!1,re=!1,ve=null,Ee=null,Ne=null;return{setReversed:function(Be){if(re!==Be){let dt=e.get("EXT_clip_control");Be?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),re=Be;let ye=Ne;Ne=null,this.setClear(ye)}},getReversed:function(){return re},setTest:function(Be){Be?V(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(Be){ve!==Be&&!k&&(n.depthMask(Be),ve=Be)},setFunc:function(Be){if(re&&(Be=_0[Be]),Ee!==Be){switch(Be){case zc:n.depthFunc(n.NEVER);break;case Gc:n.depthFunc(n.ALWAYS);break;case Vc:n.depthFunc(n.LESS);break;case Da:n.depthFunc(n.LEQUAL);break;case Hc:n.depthFunc(n.EQUAL);break;case Wc:n.depthFunc(n.GEQUAL);break;case Xc:n.depthFunc(n.GREATER);break;case qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Be}},setLocked:function(Be){k=Be},setClear:function(Be){Ne!==Be&&(Ne=Be,re&&(Be=1-Be),n.clearDepth(Be))},reset:function(){k=!1,ve=null,Ee=null,Ne=null,re=!1}}}function s(){let k=!1,re=null,ve=null,Ee=null,Ne=null,Be=null,dt=null,ye=null,vt=null;return{setTest:function(tt){k||(tt?V(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(tt){re!==tt&&!k&&(n.stencilMask(tt),re=tt)},setFunc:function(tt,ke,bt){(ve!==tt||Ee!==ke||Ne!==bt)&&(n.stencilFunc(tt,ke,bt),ve=tt,Ee=ke,Ne=bt)},setOp:function(tt,ke,bt){(Be!==tt||dt!==ke||ye!==bt)&&(n.stencilOp(tt,ke,bt),Be=tt,dt=ke,ye=bt)},setLocked:function(tt){k=tt},setClear:function(tt){vt!==tt&&(n.clearStencil(tt),vt=tt)},reset:function(){k=!1,re=null,ve=null,Ee=null,Ne=null,Be=null,dt=null,ye=null,vt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,g=[],_=null,f=!1,p=null,x=null,y=null,M=null,T=null,S=null,v=null,w=new Ze(0,0,0),P=0,C=!1,D=null,F=null,U=null,G=null,O=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=Z>=2);let $=null,se={},de=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),Q=new Ct().fromArray(de),we=new Ct().fromArray(Se);function Te(k,re,ve,Ee){let Ne=new Uint8Array(4),Be=n.createTexture();n.bindTexture(k,Be),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<ve;dt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(re+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return Be}let We={};We[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(n.DEPTH_TEST),a.setFunc(Da),Re(!1),ct(Vd),V(n.CULL_FACE),fe(Wr);function V(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function ue(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Me(k,re){return k===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===re&&h[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),h[n.DRAW_FRAMEBUFFER]=re,h[n.READ_FRAMEBUFFER]=re,!0):h[k]===re?!1:(n.bindFramebuffer(k,re),h[k]=re,!0)}function be(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),h[k]||null}function $e(k,re){let ve=g,Ee=!1;if(k){ve=m.get(re),ve===void 0&&(ve=[],m.set(re,ve));let Ne=k.textures;if(ve.length!==Ne.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let Be=0,dt=Ne.length;Be<dt;Be++)ve[Be]=n.COLOR_ATTACHMENT0+Be;ve.length=Ne.length,Ee=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(ve)}function it(k){return _!==k?(n.useProgram(k),_=k,!0):!1}let ee={[qr]:n.FUNC_ADD,[Gm]:n.FUNC_SUBTRACT,[Vm]:n.FUNC_REVERSE_SUBTRACT};ee[Hm]=n.MIN,ee[Wm]=n.MAX;let xe={[Xm]:n.ZERO,[qm]:n.ONE,[Ym]:n.SRC_COLOR,[Xd]:n.SRC_ALPHA,[Qm]:n.SRC_ALPHA_SATURATE,[Jm]:n.DST_COLOR,[Zm]:n.DST_ALPHA,[Km]:n.ONE_MINUS_SRC_COLOR,[qd]:n.ONE_MINUS_SRC_ALPHA,[jm]:n.ONE_MINUS_DST_COLOR,[$m]:n.ONE_MINUS_DST_ALPHA,[e0]:n.CONSTANT_COLOR,[t0]:n.ONE_MINUS_CONSTANT_COLOR,[n0]:n.CONSTANT_ALPHA,[i0]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(k,re,ve,Ee,Ne,Be,dt,ye,vt,tt){if(k===Wr){f===!0&&(ue(n.BLEND),f=!1);return}if(f===!1&&(V(n.BLEND),f=!0),k!==zm){if(k!==p||tt!==C){if((x!==qr||T!==qr)&&(n.blendEquation(n.FUNC_ADD),x=qr,T=qr),tt)switch(k){case eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xr:n.blendFunc(n.ONE,n.ONE);break;case Hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",k);break}else switch(k){case eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hd:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",k);break}y=null,M=null,S=null,v=null,w.set(0,0,0),P=0,p=k,C=tt}return}Ne=Ne||re,Be=Be||ve,dt=dt||Ee,(re!==x||Ne!==T)&&(n.blendEquationSeparate(ee[re],ee[Ne]),x=re,T=Ne),(ve!==y||Ee!==M||Be!==S||dt!==v)&&(n.blendFuncSeparate(xe[ve],xe[Ee],xe[Be],xe[dt]),y=ve,M=Ee,S=Be,v=dt),(ye.equals(w)===!1||vt!==P)&&(n.blendColor(ye.r,ye.g,ye.b,vt),w.copy(ye),P=vt),p=k,C=!1}function Oe(k,re){k.side===Lt?ue(n.CULL_FACE):V(n.CULL_FACE);let ve=k.side===An;re&&(ve=!ve),Re(ve),k.blending===eo&&k.transparent===!1?fe(Wr):fe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ee=k.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),xt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(k){D!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),D=k)}function ct(k){k!==Om?(V(n.CULL_FACE),k!==F&&(k===Vd?n.cullFace(n.BACK):k===Bm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),F=k}function Je(k){k!==U&&(z&&n.lineWidth(k),U=k)}function xt(k,re,ve){k?(V(n.POLYGON_OFFSET_FILL),(G!==re||O!==ve)&&(G=re,O=ve,a.getReversed()&&(re=-re,ve=-ve),n.polygonOffset(re,ve))):ue(n.POLYGON_OFFSET_FILL)}function X(k){k?V(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function Y(k){k===void 0&&(k=n.TEXTURE0+H-1),$!==k&&(n.activeTexture(k),$=k)}function I(k,re,ve){ve===void 0&&($===null?ve=n.TEXTURE0+H-1:ve=$);let Ee=se[ve];Ee===void 0&&(Ee={type:void 0,texture:void 0},se[ve]=Ee),(Ee.type!==k||Ee.texture!==re)&&($!==ve&&(n.activeTexture(ve),$=ve),n.bindTexture(k,re||We[k]),Ee.type=k,Ee.texture=re)}function qe(){let k=se[$];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function He(){try{n.compressedTexImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function pe(){try{n.texSubImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function ft(){try{n.texSubImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function L(){try{n.texStorage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function A(){try{n.texStorage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function K(){try{n.texImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function ge(){try{n.texImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function oe(k){return d[k]!==void 0?d[k]:n.getParameter(k)}function me(k,re){d[k]!==re&&(n.pixelStorei(k,re),d[k]=re)}function _e(k){Q.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Q.copy(k))}function te(k){we.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),we.copy(k))}function ie(k,re){let ve=c.get(re);ve===void 0&&(ve=new WeakMap,c.set(re,ve));let Ee=ve.get(k);Ee===void 0&&(Ee=n.getUniformBlockIndex(re,k.name),n.uniformBlockBinding(re,Ee,Ee),ve.set(k,Ee))}function Ce(k,re,ve){let Ne=c.get(re).get(k);l[Ne]!==ve&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ne,ve),l[Ne]=ve)}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,se={},h={},l={},m=new WeakMap,g=[],_=null,f=!1,p=null,x=null,y=null,M=null,T=null,S=null,v=null,w=new Ze(0,0,0),P=0,C=!1,D=null,F=null,U=null,G=null,O=null,Q.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:V,disable:ue,bindFramebuffer:Me,getBoundFramebuffer:be,drawBuffers:$e,useProgram:it,setBlending:fe,setMaterial:Oe,setFlipSided:Re,setCullFace:ct,setLineWidth:Je,setPolygonOffset:xt,setScissorTest:X,activeTexture:Y,bindTexture:I,unbindTexture:qe,compressedTexImage2D:He,compressedTexImage3D:rt,texImage2D:K,texImage3D:ge,pixelStorei:me,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:Ce,texStorage2D:L,texStorage3D:A,texSubImage2D:pe,texSubImage3D:ft,compressedTexSubImage2D:ze,compressedTexSubImage3D:je,scissor:_e,viewport:te,reset:Xe}}function Lb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,u=new WeakMap,d=new Set,h,m=new WeakMap,g=new Set,_=new FinalizationRegistry(L=>g.delete(L)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return f?new OffscreenCanvas(L,A):Ho("canvas")}function x(L,A,K){let ge=1,oe=je(L);if((oe.width>K||oe.height>K)&&(ge=K/Math.max(oe.width,oe.height)),ge<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let me=Math.floor(ge*oe.width),_e=Math.floor(ge*oe.height);h===void 0&&(h=p(me,_e));let te=A?p(me,_e):h;return te.width=me,te.height=_e,te.getContext("2d").drawImage(L,0,0,me,_e),at("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+me+"x"+_e+")."),te}else return"data"in L&&at("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function y(L){return L.type===jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){n.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,A,K,ge,oe,me=!1){if(L!==null){if(n[L]!==void 0)return n[L];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e;ge&&(_e=e.get("EXT_texture_norm16"),_e||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=A;if(A===n.RED&&(K===n.FLOAT&&(te=n.R32F),K===n.HALF_FLOAT&&(te=n.R16F),K===n.UNSIGNED_BYTE&&(te=n.R8),K===n.UNSIGNED_SHORT&&_e&&(te=_e.R16_EXT),K===n.SHORT&&_e&&(te=_e.R16_SNORM_EXT)),A===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(te=n.R8UI),K===n.UNSIGNED_SHORT&&(te=n.R16UI),K===n.UNSIGNED_INT&&(te=n.R32UI),K===n.BYTE&&(te=n.R8I),K===n.SHORT&&(te=n.R16I),K===n.INT&&(te=n.R32I)),A===n.RG&&(K===n.FLOAT&&(te=n.RG32F),K===n.HALF_FLOAT&&(te=n.RG16F),K===n.UNSIGNED_BYTE&&(te=n.RG8),K===n.UNSIGNED_SHORT&&_e&&(te=_e.RG16_EXT),K===n.SHORT&&_e&&(te=_e.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(te=n.RG8UI),K===n.UNSIGNED_SHORT&&(te=n.RG16UI),K===n.UNSIGNED_INT&&(te=n.RG32UI),K===n.BYTE&&(te=n.RG8I),K===n.SHORT&&(te=n.RG16I),K===n.INT&&(te=n.RG32I)),A===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(te=n.RGB8UI),K===n.UNSIGNED_SHORT&&(te=n.RGB16UI),K===n.UNSIGNED_INT&&(te=n.RGB32UI),K===n.BYTE&&(te=n.RGB8I),K===n.SHORT&&(te=n.RGB16I),K===n.INT&&(te=n.RGB32I)),A===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),K===n.UNSIGNED_INT&&(te=n.RGBA32UI),K===n.BYTE&&(te=n.RGBA8I),K===n.SHORT&&(te=n.RGBA16I),K===n.INT&&(te=n.RGBA32I)),A===n.RGB&&(K===n.UNSIGNED_SHORT&&_e&&(te=_e.RGB16_EXT),K===n.SHORT&&_e&&(te=_e.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),A===n.RGBA){let ie=me?Vo:Pt.getTransfer(oe);K===n.FLOAT&&(te=n.RGBA32F),K===n.HALF_FLOAT&&(te=n.RGBA16F),K===n.UNSIGNED_BYTE&&(te=ie===Ht?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&_e&&(te=_e.RGBA16_EXT),K===n.SHORT&&_e&&(te=_e.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(L,A){let K;return L?A===null||A===qi||A===Kr?K=n.DEPTH24_STENCIL8:A===jn?K=n.DEPTH32F_STENCIL8:A===to&&(K=n.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qi||A===Kr?K=n.DEPTH_COMPONENT24:A===jn?K=n.DEPTH_COMPONENT32F:A===to&&(K=n.DEPTH_COMPONENT16),K}function w(L,A){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==Bn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function P(L){let A=new WeakRef(L);i.get(L).__ref=A,g.add(A),_.register(L,A,A)}function C(L){let A=i.get(L).__ref;A!==void 0&&(g.delete(A),_.unregister(A))}function D(L){U(L.target)}function F(L){G(L.target)}function U(L){L.removeEventListener("dispose",D),C(L),H(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function G(L){L.removeEventListener("dispose",F),C(L),Z(L)}function O(){for(let L of g){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):U(A))}g.clear(),d.clear()}function H(L){let A=i.get(L);if(A.__webglInit===void 0)return;let K=L.source,ge=m.get(K);if(ge){let oe=ge[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&z(L),Object.keys(ge).length===0&&m.delete(K)}i.remove(L)}function z(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let K=L.source,ge=m.get(K);delete ge[A.__cacheKey],a.memory.textures--}function Z(L){let A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&U(K),L.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(A.__webglFramebuffer[oe]))for(let me=0;me<A.__webglFramebuffer[oe].length;me++)n.deleteFramebuffer(A.__webglFramebuffer[oe][me]);else n.deleteFramebuffer(A.__webglFramebuffer[oe]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[oe])}else{if(Array.isArray(A.__webglFramebuffer))for(let oe=0;oe<A.__webglFramebuffer.length;oe++)n.deleteFramebuffer(A.__webglFramebuffer[oe]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let oe=0;oe<A.__webglColorRenderbuffer.length;oe++)A.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[oe]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ge=L.textures;for(let oe=0,me=ge.length;oe<me;oe++){let _e=i.get(ge[oe]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(ge[oe])}i.remove(L)}let q=0;function $(){q=0}function se(){return q}function de(L){q=L}function Se(){let L=q;return L>=s.maxTextures&&at("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function Q(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function we(L,A){let K=i.get(L);if(L.isVideoTexture&&ft(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let ge=L.image;if(ge===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(K,L,A);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+A)}function Te(L,A){let K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){fe(K,L,A);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+A)}function We(L,A){let K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){fe(K,L,A);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+A)}function V(L,A){let K=i.get(L);if(L.version>0&&K.__version!==L.version){Oe(K,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+A)}let ue={[ar]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Yc]:n.MIRRORED_REPEAT},Me={[un]:n.NEAREST,[Su]:n.NEAREST_MIPMAP_NEAREST,[ef]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[a0]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},be={[u0]:n.NEVER,[ff]:n.ALWAYS,[h0]:n.LESS,[hf]:n.LEQUAL,[d0]:n.EQUAL,[df]:n.GEQUAL,[f0]:n.GREATER,[p0]:n.NOTEQUAL};function $e(L,A){let K=A.magFilter,ge=A.minFilter;if(A.type===jn&&A.format!==rs&&A.format!==ds&&e.has("OES_texture_float_linear")===!1&&((K!==un||ge!==un&&ge!==Su)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=un,ge=ge!==un&&ge!==Bn&&A.mipmaps.length>0?Su:un),n.texParameteri(L,n.TEXTURE_WRAP_S,ue[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ue[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ue[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Me[K]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Me[ge]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,be[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==ef&&A.minFilter!==Ui||A.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function it(L,A){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",D),P(A));let ge=A.source,oe=m.get(ge);oe===void 0&&(oe={},m.set(ge,oe));let me=Q(A);if(me!==L.__cacheKey){oe[me]===void 0&&(oe[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),oe[me].usedTimes++;let _e=oe[L.__cacheKey];_e!==void 0&&(oe[L.__cacheKey].usedTimes--,_e.usedTimes===0&&z(A)),L.__cacheKey=me,L.__webglTexture=oe[me].texture}return K}function ee(L,A,K){return Math.floor(Math.floor(L/K)/A)}function xe(L,A,K,ge){let me=L.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,K,ge,A.data);else{me.sort((Xe,k)=>Xe.start-k.start);let _e=0;for(let Xe=1;Xe<me.length;Xe++){let k=me[_e],re=me[Xe],ve=k.start+k.count,Ee=ee(re.start,A.width,4),Ne=ee(k.start,A.width,4);re.start<=ve+1&&Ee===Ne&&ee(re.start+re.count-1,A.width,4)===Ee?k.count=Math.max(k.count,re.start+re.count-k.start):(++_e,me[_e]=re)}me.length=_e+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Xe=0,k=me.length;Xe<k;Xe++){let re=me[Xe],ve=Math.floor(re.start/4),Ee=Math.ceil(re.count/4),Ne=ve%A.width,Be=Math.floor(ve/A.width),dt=Ee,ye=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,Ne,Be,dt,ye,K,ge,A.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function fe(L,A,K){let ge=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=n.TEXTURE_3D);let oe=it(L,A),me=A.source;t.bindTexture(ge,L.__webglTexture,n.TEXTURE0+K);let _e=i.get(me);if(me.version!==_e.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ye=Pt.getPrimaries(Pt.workingColorSpace),vt=A.colorSpace===Ti?null:Pt.getPrimaries(A.colorSpace),tt=A.colorSpace===Ti||ye===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=x(A.image,!1,s.maxTextureSize);ie=ze(A,ie);let Ce=r.convert(A.format,A.colorSpace),Xe=r.convert(A.type),k=S(A.internalFormat,Ce,Xe,A.normalized,A.colorSpace,A.isVideoTexture);$e(ge,A);let re,ve=A.mipmaps,Ee=A.isVideoTexture!==!0,Ne=_e.__version===void 0||oe===!0,Be=me.dataReady,dt=w(A,ie);if(A.isDepthTexture)k=v(A.format===ds,A.type),Ne&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,k,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,k,ie.width,ie.height,0,Ce,Xe,null));else if(A.isDataTexture)if(ve.length>0){Ee&&Ne&&t.texStorage2D(n.TEXTURE_2D,dt,k,ve[0].width,ve[0].height);for(let ye=0,vt=ve.length;ye<vt;ye++)re=ve[ye],Ee?Be&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,re.width,re.height,Ce,Xe,re.data):t.texImage2D(n.TEXTURE_2D,ye,k,re.width,re.height,0,Ce,Xe,re.data);A.generateMipmaps=!1}else Ee?(Ne&&t.texStorage2D(n.TEXTURE_2D,dt,k,ie.width,ie.height),Be&&xe(A,ie,Ce,Xe)):t.texImage2D(n.TEXTURE_2D,0,k,ie.width,ie.height,0,Ce,Xe,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ee&&Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,k,ve[0].width,ve[0].height,ie.depth);for(let ye=0,vt=ve.length;ye<vt;ye++)if(re=ve[ye],A.format!==Fi)if(Ce!==null)if(Ee){if(Be)if(A.layerUpdates.size>0){let tt=yf(re.width,re.height,A.format,A.type);for(let ke of A.layerUpdates){let bt=re.data.subarray(ke*tt/re.data.BYTES_PER_ELEMENT,(ke+1)*tt/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,ke,re.width,re.height,1,Ce,bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,re.width,re.height,ie.depth,Ce,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,k,re.width,re.height,ie.depth,0,re.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,re.width,re.height,ie.depth,Ce,Xe,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,k,re.width,re.height,ie.depth,0,Ce,Xe,re.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ee&&Ne&&t.texStorage2D(n.TEXTURE_2D,dt,k,ve[0].width,ve[0].height);for(let ye=0,vt=ve.length;ye<vt;ye++)re=ve[ye],A.format!==Fi?Ce!==null?Ee?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,re.width,re.height,Ce,re.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,k,re.width,re.height,0,re.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Be&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,re.width,re.height,Ce,Xe,re.data):t.texImage2D(n.TEXTURE_2D,ye,k,re.width,re.height,0,Ce,Xe,re.data)}else if(A.isDataArrayTexture)if(Ee){if(Ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,k,ie.width,ie.height,ie.depth),Be)if(A.layerUpdates.size>0){let ye=yf(ie.width,ie.height,A.format,A.type);for(let vt of A.layerUpdates){let tt=ie.data.subarray(vt*ye/ie.data.BYTES_PER_ELEMENT,(vt+1)*ye/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,vt,ie.width,ie.height,1,Ce,Xe,tt)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ce,Xe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,ie.width,ie.height,ie.depth,0,Ce,Xe,ie.data);else if(A.isData3DTexture)Ee?(Ne&&t.texStorage3D(n.TEXTURE_3D,dt,k,ie.width,ie.height,ie.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ce,Xe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,k,ie.width,ie.height,ie.depth,0,Ce,Xe,ie.data);else if(A.isFramebufferTexture){if(Ne)if(Ee)t.texStorage2D(n.TEXTURE_2D,dt,k,ie.width,ie.height);else{let ye=ie.width,vt=ie.height;for(let tt=0;tt<dt;tt++)t.texImage2D(n.TEXTURE_2D,tt,k,ye,vt,0,Ce,Xe,null),ye>>=1,vt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ye=n.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ye){ye.appendChild(ie),d.add(A),ye.onpaint=bt=>{let _n=bt.changedElements;for(let ki of d)_n.includes(ki.image)&&(ki.needsUpdate=!0)},ye.requestPaint();return}let vt;try{vt=ye.getElementImageDefaultSize(ie)}catch(bt){if(bt.name!=="InvalidStateError")throw bt;ye.requestPaint();return}let tt=Math.ceil(vt.width),ke=Math.ceil(vt.height);if(tt===0||ke===0)return;(Ne||L.__width!==tt||L.__height!==ke)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,tt,ke,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=tt,L.__height=ke),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ie,{width:tt,height:ke}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Ee&&Ne){let ye=je(ve[0]);t.texStorage2D(n.TEXTURE_2D,dt,k,ye.width,ye.height)}for(let ye=0,vt=ve.length;ye<vt;ye++)re=ve[ye],Ee?Be&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Ce,Xe,re):t.texImage2D(n.TEXTURE_2D,ye,k,Ce,Xe,re);A.generateMipmaps=!1}else if(Ee){if(Ne){let ye=je(ie);t.texStorage2D(n.TEXTURE_2D,dt,k,ye.width,ye.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Xe,ie)}else t.texImage2D(n.TEXTURE_2D,0,k,Ce,Xe,ie);y(A)&&A.mipmapsAutoUpdate===!0&&M(ge),_e.__version=me.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Oe(L,A,K){if(A.image.length!==6)return;let ge=it(L,A),oe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);let me=i.get(oe);if(oe.version!==me.__version||ge===!0){t.activeTexture(n.TEXTURE0+K);let _e=Pt.getPrimaries(Pt.workingColorSpace),te=A.colorSpace===Ti?null:Pt.getPrimaries(A.colorSpace),ie=A.colorSpace===Ti||_e===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Ce=A.isCompressedTexture||A.image[0].isCompressedTexture,Xe=A.image[0]&&A.image[0].isDataTexture,k=[];for(let ke=0;ke<6;ke++)!Ce&&!Xe?k[ke]=x(A.image[ke],!0,s.maxCubemapSize):k[ke]=Xe?A.image[ke].image:A.image[ke],k[ke]=ze(A,k[ke]);let re=k[0],ve=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),Ne=S(A.internalFormat,ve,Ee,A.normalized,A.colorSpace),Be=A.isVideoTexture!==!0,dt=me.__version===void 0||ge===!0,ye=oe.dataReady,vt=w(A,re);$e(n.TEXTURE_CUBE_MAP,A);let tt;if(A.isDepthTexture){if(Ne=v(A.format===ds,A.type),dt)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ne,re.width,re.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,re.width,re.height,0,ve,Ee,null)}else if(Ce){Be&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Ne,re.width,re.height);for(let ke=0;ke<6;ke++){tt=k[ke].mipmaps;for(let bt=0;bt<tt.length;bt++){let _n=tt[bt];A.format!==Fi?ve!==null?Be?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,0,0,_n.width,_n.height,ve,_n.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,Ne,_n.width,_n.height,0,_n.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,0,0,_n.width,_n.height,ve,Ee,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,Ne,_n.width,_n.height,0,ve,Ee,_n.data)}}}else{if(tt=A.mipmaps,Be&&dt){tt.length>0&&vt++;let ke=je(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Ne,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Xe){Be?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,k[ke].width,k[ke].height,ve,Ee,k[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,k[ke].width,k[ke].height,0,ve,Ee,k[ke].data);for(let bt=0;bt<tt.length;bt++){let ki=tt[bt].image[ke].image;Be?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,0,0,ki.width,ki.height,ve,Ee,ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,Ne,ki.width,ki.height,0,ve,Ee,ki.data)}}else{Be?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ve,Ee,k[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ne,ve,Ee,k[ke]);for(let bt=0;bt<tt.length;bt++){let _n=tt[bt];Be?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,0,0,ve,Ee,_n.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,Ne,ve,Ee,_n.image[ke])}}}y(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),me.__version=oe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Re(L,A,K,ge,oe,me){let _e=r.convert(K.format,K.colorSpace),te=r.convert(K.type),ie=S(K.internalFormat,_e,te,K.normalized,K.colorSpace),Ce=i.get(A),Xe=i.get(K);if(Xe.__renderTarget=A,!Ce.__hasExternalTextures){let k=Math.max(1,A.width>>me),re=Math.max(1,A.height>>me);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,me,ie,k,re,A.depth,0,_e,te,null):t.texImage2D(oe,me,ie,k,re,0,_e,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),pe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,oe,Xe.__webglTexture,0,rt(A)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,oe,Xe.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(L,A,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let ge=A.depthTexture,oe=ge&&ge.isDepthTexture?ge.type:null,me=v(A.stencilBuffer,oe),_e=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(A),me,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(A),me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,me,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,L)}else{let ge=A.textures;for(let oe=0;oe<ge.length;oe++){let me=ge[oe],_e=r.convert(me.format,me.colorSpace),te=r.convert(me.type),ie=S(me.internalFormat,_e,te,me.normalized,me.colorSpace);pe(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(A),ie,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(A),ie,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ie,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Je(L,A,K){let ge=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(A.depthTexture);oe.__renderTarget=A;let me=ge?A.depthTexture.image[0]:A.depthTexture.image;(!oe.__webglTexture||me.width!==A.width||me.height!==A.height)&&(me.width=A.width,me.height=A.height,A.depthTexture.needsUpdate=!0),ge?V(A.depthTexture,0):we(A.depthTexture,0);let _e=oe.__webglTexture,te=rt(A),ie=ge?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Ce=A.depthTexture.format===ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===rs)pe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ie,_e,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ie,_e,0);else if(A.depthTexture.format===ds)pe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ie,_e,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ie,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(L){let A=i.get(L),K=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ge=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){let oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",oe)};ge.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=ge}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let ge=0;ge<6;ge++)Je(A.__webglFramebuffer[ge],L,ge);else L.texture.mipmaps.length>0?Je(A.__webglFramebuffer[0],L,0):Je(A.__webglFramebuffer,L,0);else if(K){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=n.createRenderbuffer(),ct(A.__webglDepthbuffer[ge],L,!1);else{let oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,me)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ct(A.__webglDepthbuffer,L,!1);else{let oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function X(L,A,K){let ge=i.get(L);A!==void 0&&Re(ge.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&xt(L)}function Y(L){let A=L.texture,K=i.get(L),ge=i.get(A);L.addEventListener("dispose",F),P(L);let oe=L.textures,me=L.isWebGLCubeRenderTarget===!0,_e=oe.length>1;if(_e||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=A.version,a.memory.textures++),me){K.__webglFramebuffer=[];for(let te=0;te<6;te++)if(A.mipmaps.length>0){K.__webglFramebuffer[te]=[];for(let ie=0;ie<A.mipmaps.length;ie++)K.__webglFramebuffer[te][ie]=n.createFramebuffer()}else K.__webglFramebuffer[te]=n.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let te=0;te<A.mipmaps.length;te++)K.__webglFramebuffer[te]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(_e)for(let te=0,ie=oe.length;te<ie;te++){let Ce=i.get(oe[te]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&pe(L)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let te=0;te<oe.length;te++){let ie=oe[te];K.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[te]);let Ce=r.convert(ie.format,ie.colorSpace),Xe=r.convert(ie.type),k=S(ie.internalFormat,Ce,Xe,ie.normalized,ie.colorSpace,L.isXRRenderTarget===!0),re=rt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,k,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,K.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),$e(n.TEXTURE_CUBE_MAP,A);for(let te=0;te<6;te++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)Re(K.__webglFramebuffer[te][ie],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else Re(K.__webglFramebuffer[te],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);y(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let te=0,ie=oe.length;te<ie;te++){let Ce=oe[te],Xe=i.get(Ce),k=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Xe.__webglTexture),$e(k,Ce),Re(K.__webglFramebuffer,L,Ce,n.COLOR_ATTACHMENT0+te,k,0),y(Ce)&&M(k)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,ge.__webglTexture),$e(te,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)Re(K.__webglFramebuffer[ie],L,A,n.COLOR_ATTACHMENT0,te,ie);else Re(K.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,te,0);y(A)?M(te):A.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&xt(L)}function I(L){let A=L.textures;for(let K=0,ge=A.length;K<ge;K++){let oe=A[K];if(y(oe)&&oe.mipmapsAutoUpdate===!0){let me=T(L),_e=i.get(oe).__webglTexture;t.bindTexture(me,_e),M(me),t.unbindTexture()}}}let qe=[];function He(L){if(L.samples>0){if(pe(L)===!1){let A=L.textures,K=L.width,ge=L.height,oe=n.COLOR_BUFFER_BIT,me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(L),te=A.length>1;if(te)for(let Ce=0;Ce<A.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ce=0;Ce<A.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ce]);let Xe=i.get(A[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,K,ge,0,0,K,ge,oe,n.NEAREST),l===!0&&(qe.length=0,qe.push(n.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&qe.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let Ce=0;Ce<A.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ce]);let Xe=i.get(A[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function rt(L){return Math.min(s.maxSamples,L.samples)}function pe(L){let A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ft(L){let A=a.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function ze(L,A){let K=L.colorSpace,ge=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Go&&K!==Ti&&(Pt.getTransfer(K)===Ht?(ge!==Fi||oe!==mi)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",K)),A}function je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=$,this.getTextureUnits=se,this.setTextureUnits=de,this.setTexture2D=we,this.setTexture2DArray=Te,this.setTexture3D=We,this.setTextureCube=V,this.rebindTextures=X,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=pe,this.dispose=O}function Db(n,e){function t(i,s=Ti){let r,a=Pt.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===Tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Au)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tf)return n.BYTE;if(i===nf)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===wu)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===af)return n.ALPHA;if(i===of)return n.RGB;if(i===Fi)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===Eu)return n.RED;if(i===Cu)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===Ru)return n.RG_INTEGER;if(i===Pu)return n.RGBA_INTEGER;if(i===vl||i===yl||i===bl||i===Ml)if(a===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Iu||i===Lu||i===Du||i===Nu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Iu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Du)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uu||i===Fu||i===Ou||i===Bu||i===ku||i===Sl||i===zu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uu||i===Fu)return a===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ou)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bu)return r.COMPRESSED_R11_EAC;if(i===ku)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sl)return r.COMPRESSED_RG11_EAC;if(i===zu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gu||i===Vu||i===Hu||i===Wu||i===Xu||i===qu||i===Yu||i===Ku||i===Zu||i===$u||i===Ju||i===ju||i===Qu||i===eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ku)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$u)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ju)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ju)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qu)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eh)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===th||i===nh||i===ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===th)return a===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===wl||i===ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ub=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Nn({vertexShader:Nb,fragmentShader:Ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},If=class extends as{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,g=null,_=typeof XRWebGLBinding<"u",f=new Pf,p={},x=t.getContextAttributes(),y=null,M=null,T=[],S=[],v=new le,w=null,P=null,C=new tn;C.viewport=new Ct;let D=new tn;D.viewport=new Ct;let F=[C,D],U=new yu,G=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let we=T[Q];return we===void 0&&(we=new Ba,T[Q]=we),we.getTargetRaySpace()},this.getControllerGrip=function(Q){let we=T[Q];return we===void 0&&(we=new Ba,T[Q]=we),we.getGripSpace()},this.getHand=function(Q){let we=T[Q];return we===void 0&&(we=new Ba,T[Q]=we),we.getHandSpace()};function H(Q){let we=S.indexOf(Q.inputSource);if(we===-1)return;let Te=T[we];Te!==void 0&&(Te.update(Q.inputSource,Q.frame,c||a),Te.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<T.length;Q++){let we=S[Q];we!==null&&(S[Q]=null,T[Q].disconnect(we))}G=null,O=null,f.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(y),m=null,h=null,d=null,s=null,M=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,We=null,V=null;x.depth&&(V=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=x.stencil?ds:rs,We=x.stencil?Kr:qi);let ue={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ue),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new kn(h.textureWidth,h.textureHeight,{format:Fi,type:mi,depthTexture:new Fs(h.textureWidth,h.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new kn(m.framebufferWidth,m.framebufferHeight,{format:Fi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Z(Q){for(let we=0;we<Q.removed.length;we++){let Te=Q.removed[we],We=S.indexOf(Te);We>=0&&(S[We]=null,T[We].disconnect(Te))}for(let we=0;we<Q.added.length;we++){let Te=Q.added[we],We=S.indexOf(Te);if(We===-1){for(let ue=0;ue<T.length;ue++)if(ue>=S.length){S.push(Te),We=ue;break}else if(S[ue]===null){S[ue]=Te,We=ue;break}if(We===-1)break}let V=T[We];V&&V.connect(Te)}}function q(Q,we){we===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(we.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let we=Q.near,Te=Q.far;f.texture!==null&&(f.depthNear>0&&(we=f.depthNear),f.depthFar>0&&(Te=f.depthFar)),U.near=D.near=C.near=we,U.far=D.far=C.far=Te,(G!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,O=U.far),U.layers.mask=Q.layers.mask|6,C.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let We=Q.parent,V=U.cameras;q(U,We);for(let ue=0;ue<V.length;ue++)q(V[ue],We);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),$(Q,U,We)};function $(Q,we,Te){Te===null?Q.matrix.copy(we.matrixWorld):(Q.matrix.copy(Te.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(we.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(we.projectionMatrix),Q.projectionMatrixInverse.copy(we.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Zc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(Q){return p[Q]};let se=null;function de(Q,we){if(u=we.getViewerPose(c||a),g=we,u!==null){let Te=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let We=!1;Te.length!==U.cameras.length&&(U.cameras.length=0,We=!0);for(let be=0;be<Te.length;be++){let $e=Te[be],it=null;if(m!==null)it=m.getViewport($e);else{let xe=d.getViewSubImage(h,$e);it=xe.viewport,be===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let ee=F[be];ee===void 0&&(ee=new tn,ee.layers.enable(be),ee.viewport=new Ct,F[be]=ee),ee.matrix.fromArray($e.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray($e.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(it.x,it.y,it.width,it.height),be===0&&(U.matrix.copy(ee.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),We===!0&&U.cameras.push(ee)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let be=d.getDepthInformation(Te[0]);be&&be.isValid&&be.texture&&f.init(be,s.renderState)}if(V&&V.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let be=0;be<Te.length;be++){let $e=Te[be].camera;if($e){let it=p[$e];it||(it=new el,p[$e]=it);let ee=d.getCameraImage($e);it.sourceTexture=ee}}}}for(let Te=0;Te<T.length;Te++){let We=S[Te],V=T[Te];We!==null&&V!==void 0&&V.update(We,we,c||a)}se&&se(Q,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),g=null}let Se=new J0;Se.setAnimationLoop(de),this.setAnimationLoop=function(Q){se=Q},this.dispose=function(){}}},Fb=new ot,og=new mt;og.set(-1,0,0,0,1,0,0,0,1);function Ob(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,xf(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,x,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),h(f,p),p.isMeshPhysicalMaterial&&m(f,p,M)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),_(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,x,y):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===An&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===An&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,M=x.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(og),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,x,y){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*x,f.scale.value=y*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,x){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){let x=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bb(n,e,t,i){let s={},r={};function a(x,y){let M=y.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,y){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",f));let T=y.program;i.updateUBOMapping(x,T);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let y=n.createBuffer(),M=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(x){let y=s[x.id],M=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,v=M.length;S<v;S++){let w=M[S];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)u(w[P],S,P,T);else u(w,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,y,M,T){if(h(x,y,M,T)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let w=0;for(let P=0;P<v.length;P++){let C=v[P],D=_(C,!0);d(C,x.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function h(x,y,M,T){let S=x.value,v=y+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let w=T[v],P=!1;for(let C=0;C<S.length;C++)m(S[C],w,C)===!0&&(P=!0);return P}return m(S,T,v)}function m(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{let T=y[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let y=x.uniforms,M=0,T=16;for(let v=0,w=y.length;v<w;v++){let P=Array.isArray(y[v])?y[v]:[y[v]];for(let C=0,D=P.length;C<D;C++){let F=P[C],U=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(y[v])||Array.isArray(F.value),O=M;for(let z=0,Z=U.length;z<Z;z++){let q=U[z],$=_(q,G),se=M%T,de=se%$.boundary,Se=se+de;M+=de,Se!==0&&T-Se<$.storage&&(M+=T-Se),z===0&&(O=M),M+=$.storage}let H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((M-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let S=M%T;return S>0&&(M+=T-S),x.__size=M,x.__cache={},this}function _(x,y){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):at("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(x){let y=x.target;y.removeEventListener("dispose",f),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;function zb(){return fs===null&&(fs=new Xa(kb,16,16,mr,wi),fs.name="DFG_LUT",fs.minFilter=Bn,fs.magFilter=Bn,fs.wrapS=Pi,fs.wrapT=Pi,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var io=class{constructor(e={}){let{canvas:t=m0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=mi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=m,f=new Set([Pu,Ru,Cu]),p=new Set([mi,qi,to,Kr,Tu,Au]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,F=null,U=null,G=null,O=null;this._outputColorSpace=mn;let H=0,z=0,Z=null,q=-1,$=null,se=new Ct,de=new Ct,Se=null,Q=new Ze(0),we=0,Te=t.width,We=t.height,V=1,ue=null,Me=null,be=new Ct(0,0,Te,We),$e=new Ct(0,0,Te,We),it=!1,ee=new ls,xe=new Qc,fe=!1,Oe=!1,Re=new ot,ct=new B,Je=new Ct,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function Y(){return Z===null?V:1}let I=i;function qe(E,W){return t.getContext(E,W)}let He,rt,pe,ft,ze,je,L,A,K,ge,oe,me,_e,te,ie,Ce,Xe,k,re,ve,Ee,Ne,Be;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),I===null){let W="webgl2";if(I=qe(W,E),I===null)throw qe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(E){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),lt("WebGLRenderer: "+E.message),E}function dt(){He=new Jy(I),He.init(),Ee=new Db(I,He),rt=new zy(I,He,e,Ee),pe=new Ib(I,He),rt.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),U=I.createFramebuffer(),G=I.createFramebuffer(),O=I.createFramebuffer(),ft=new e2(I),ze=new xb,je=new Lb(I,He,pe,ze,rt,Ee,ft),L=new $y(C),A=new Qx(I),Ne=new By(I,A),K=new jy(I,A,ft,Ne),ge=new n2(I,K,A,Ne,ft),k=new t2(I,rt,je),ie=new Gy(ze),oe=new gb(C,L,He,rt,Ne,ie),me=new Ob(C,ze),_e=new vb,te=new Tb(He),Xe=new Oy(C,L,pe,ge,g,l),Ce=new Pb(C,ge,rt),Be=new Bb(I,ft,rt,pe),re=new ky(I,He,ft),ve=new Qy(I,He,ft),ft.programs=oe.programs,C.capabilities=rt,C.extensions=He,C.properties=ze,C.renderLists=_e,C.shadowMap=Ce,C.state=pe,C.info=ft}_!==mi&&(P=new s2(_,t.width,t.height,o,s,r));let ye=new If(C,I);this.xr=ye,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=He.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=He.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E===void 0||E===V||(V=E,this.setSize(Te,We,!1))},this.getSize=function(E){return E.set(Te,We)},this.setSize=function(E,W,ne=!0){if(ye.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=E,We=W,t.width=Math.floor(E*V),t.height=Math.floor(W*V),ne===!0&&(t.style.width=E+"px",t.style.height=W+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(Te*V,We*V).floor()},this.setDrawingBufferSize=function(E,W,ne){Te=E,We=W,V=ne,t.width=Math.floor(E*ne),t.height=Math.floor(W*ne),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,W)},this.setEffects=function(E){if(_===mi){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let W=0;W<E.length;W++)if(E[W].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(se)},this.getViewport=function(E){return E.copy(be)},this.setViewport=function(E,W,ne,J){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,W,ne,J),pe.viewport(se.copy(be).multiplyScalar(Y()).round())},this.getScissor=function(E){return E.copy($e)},this.setScissor=function(E,W,ne,J){E.isVector4?$e.set(E.x,E.y,E.z,E.w):$e.set(E,W,ne,J),pe.scissor(de.copy($e).multiplyScalar(Y()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(E){pe.setScissorTest(it=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){Me=E},this.getClearColor=function(E){return E.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,ne=!0){let J=0;if(E){let j=!1;if(Z!==null){let Ie=Z.texture.format;j=f.has(Ie)}if(j){let Ie=Z.texture.type,Ye=p.has(Ie),Le=Xe.getClearColor(),Ve=Xe.getClearAlpha(),st=Le.r,pt=Le.g,Rt=Le.b;Ye?(x[0]=st,x[1]=pt,x[2]=Rt,x[3]=Ve,I.clearBufferuiv(I.COLOR,0,x)):(y[0]=st,y[1]=pt,y[2]=Rt,y[3]=Ve,I.clearBufferiv(I.COLOR,0,y))}else J|=I.COLOR_BUFFER_BIT}W&&(J|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),P!==null&&P.dispose(),Xe.dispose(),_e.dispose(),te.dispose(),je.dispose(),ze.dispose(),L.dispose(),ge.dispose(),K.dispose(),Ne.dispose(),Be.dispose(),oe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Dp),ye.removeEventListener("sessionend",Np),Cr.stop()};function vt(E){E.preventDefault(),Wo("WebGLRenderer: Context Lost."),D=!0}function tt(){Wo("WebGLRenderer: Context Restored."),D=!1;let E=ft.autoReset,W=Ce.enabled,ne=Ce.autoUpdate,J=Ce.needsUpdate,j=Ce.type;dt(),ft.autoReset=E,Ce.enabled=W,Ce.autoUpdate=ne,Ce.needsUpdate=J,Ce.type=j}function ke(E){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bt(E){let W=E.target;W.removeEventListener("dispose",bt),_n(W)}function _n(E){ki(E),ze.remove(E)}function ki(E){let W=ze.get(E).programs;W!==void 0&&(W.forEach(function(ne){oe.releaseProgram(ne)}),(E.isShaderMaterial||E.isNodeMaterial)&&oe.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,ne,J,j,Ie){W===null&&(W=xt);let Ye=j.isMesh&&j.matrixWorld.determinantAffine()<0,Le=L1(E,W,ne,J,j);pe.setMaterial(J,Ye);let Ve=ne.index,st=1;if(J.wireframe===!0){if(Ve=K.getWireframeAttribute(ne),Ve===void 0)return;st=2}let pt=ne.drawRange,Rt=ne.attributes.position,Qe=pt.start*st,At=(pt.start+pt.count)*st;Ie!==null&&(Qe=Math.max(Qe,Ie.start*st),At=Math.min(At,(Ie.start+Ie.count)*st)),Ve!==null?(Qe=Math.max(Qe,0),At=Math.min(At,Ve.count)):Rt!=null&&(Qe=Math.max(Qe,0),At=Math.min(At,Rt.count));let hn=At-Qe;if(hn<0||hn===1/0)return;Ne.setup(j,J,Le,ne,Ve);let $t,Kt=re;if(Ve!==null&&($t=A.get(Ve),Kt=ve,Kt.setIndex($t)),j.isMesh)J.wireframe===!0?(pe.setLineWidth(J.wireframeLinewidth*Y()),Kt.setMode(I.LINES)):Kt.setMode(I.TRIANGLES);else if(j.isLine){let Kn=J.linewidth;Kn===void 0&&(Kn=1),pe.setLineWidth(Kn*Y()),j.isLineSegments?Kt.setMode(I.LINES):j.isLineLoop?Kt.setMode(I.LINE_LOOP):Kt.setMode(I.LINE_STRIP)}else j.isPoints?Kt.setMode(I.POINTS):j.isSprite&&Kt.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(He.get("WEBGL_multi_draw"))Kt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Kn=j._multiDrawStarts,Ke=j._multiDrawCounts,oi=j._multiDrawCount,Gt=Ve?A.get(Ve).bytesPerElement:1,Rr=ze.get(J).currentProgram.getUniforms();for(let Zn=0;Zn<oi;Zn++)Rr.setValue(I,"_gl_DrawID",Zn),Kt.render(Kn[Zn]/Gt,Ke[Zn])}else if(j.isInstancedMesh)Kt.renderInstances(Qe,hn,j.count);else if(ne.isInstancedBufferGeometry){let Kn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ke=Math.min(ne.instanceCount,Kn);Kt.renderInstances(Qe,hn,Ke)}else Kt.render(Qe,hn)};function Lp(E,W,ne,J){F!==null&&E.isNodeMaterial&&F.setObject(J,E),fe===!0&&ie.setState(E,ne,!1),E.transparent===!0&&E.side===Lt&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,wo(E,W,J),E.side=fr,E.needsUpdate=!0,wo(E,W,J),E.side=Lt):wo(E,W,J)}this.compile=function(E,W,ne=null){ne===null&&(ne=E),F!==null&&F.renderStart(E,W,ne),S=te.get(ne),S.init(W),w.push(S),ne.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),E!==ne&&E.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Oe=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Oe),fe===!0&&ie.setGlobalState(this.clippingPlanes,W),F!==null&&Ce.render(S.state.shadowsArray,ne,W);let J=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ie=j.material;if(Ie)if(Array.isArray(Ie))for(let Ye=0;Ye<Ie.length;Ye++){let Le=Ie[Ye];Lp(Le,ne,W,j),J.add(Le)}else Lp(Ie,ne,W,j),J.add(Ie)}),S=w.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(E,W,ne=null){let J=this.compile(E,W,ne);return new Promise(j=>{function Ie(){if(J.forEach(function(Ye){let Ve=ze.get(Ye).currentProgram;(Ve===void 0||Ve.isReady())&&J.delete(Ye)}),J.size===0){j(E);return}setTimeout(Ie,10)}He.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Kh=null;function P1(E){Kh&&Kh(E)}function Dp(){Cr.stop()}function Np(){Cr.start()}let Cr=new J0;Cr.setAnimationLoop(P1),typeof self<"u"&&Cr.setContext(self),this.setAnimationLoop=function(E){Kh=E,ye.setAnimationLoop(E),E===null?Cr.stop():Cr.start()},ye.addEventListener("sessionstart",Dp),ye.addEventListener("sessionend",Np),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(E,W);let ne=ye.enabled===!0&&ye.isPresenting===!0,J=P!==null&&(Z===null||ne)&&P.begin(C,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(W),W=ye.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,W,Z),S=te.get(E,w.length),S.init(W),S.state.textureUnits=je.getTextureUnits(),w.push(S),Re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?xe.setFromArrayCamera(W):ee.setFromProjectionMatrix(Re,Ii,W.reversedDepth),Oe=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Oe),T=_e.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Ye=C.xr.getDepthSensingMesh();Ye!==null&&Zh(Ye,W,-1/0,C.sortObjects)}Zh(E,W,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(ue,Me),X=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,X&&Xe.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ie.beginShadows();let j=S.state.shadowsArray;if(Ce.render(j,E,W),fe===!0&&ie.endShadows(),(J&&P.hasRenderPass())===!1){let Ye=T.opaque,Le=T.transmissive;if(S.setupLights(),W.isArrayCamera){let Ve=W.cameras;if(Le.length>0)for(let st=0,pt=Ve.length;st<pt;st++){let Rt=Ve[st];Fp(Ye,Le,E,Rt)}X&&Xe.render(E);for(let st=0,pt=Ve.length;st<pt;st++){let Rt=Ve[st];Up(T,E,Rt,Rt.viewport)}}else Le.length>0&&Fp(Ye,Le,E,W),X&&Xe.render(E),Up(T,E,W)}Z!==null&&z===0&&(je.updateMultisampleRenderTarget(Z),je.updateRenderTargetMipmap(Z)),J&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,W),Ne.resetDefaultState(),q=-1,$=null,w.pop(),w.length>0?(S=w[w.length-1],je.setTextureUnits(S.state.textureUnits),fe===!0&&ie.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function Zh(E,W,ne,J){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)ne=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ye=W.isArrayCamera?xe:ee;if(!E.frustumCulled||E.intersectsFrustum(Ye)){J&&Je.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Re);let Le=ge.update(E),Ve=E.material;Ve.visible&&T.push(E,Le,Ve,ne,Je.z,null,W)}}else if(E.isMesh||E.isLine||E.isPoints){let Ye=W.isArrayCamera?xe:ee;if(!E.frustumCulled||E.intersectsFrustum(Ye)){let Le=ge.update(E),Ve=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Je.copy(E.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Je.copy(Le.boundingSphere.center)),Je.applyMatrix4(E.matrixWorld).applyMatrix4(Re)),Array.isArray(Ve)){let st=Le.groups;for(let pt=0,Rt=st.length;pt<Rt;pt++){let Qe=st[pt],At=Ve[Qe.materialIndex];At&&At.visible&&T.push(E,Le,At,ne,Je.z,Qe,W)}}else Ve.visible&&T.push(E,Le,Ve,ne,Je.z,null,W)}}}let Ie=E.children;for(let Ye=0,Le=Ie.length;Ye<Le;Ye++)Zh(Ie[Ye],W,ne,J)}function Up(E,W,ne,J){let{opaque:j,transmissive:Ie,transparent:Ye}=E;S.setupLightsView(ne),fe===!0&&ie.setGlobalState(C.clippingPlanes,ne),J&&pe.viewport(se.copy(J)),j.length>0&&Ql(j,W,ne),Ie.length>0&&Ql(Ie,W,ne),Ye.length>0&&Ql(Ye,W,ne),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Fp(E,W,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let Qe=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new kn(1,1,{generateMipmaps:!0,type:Qe?wi:mi,minFilter:Ui,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Ie=S.state.transmissionRenderTarget[J.id],Ye=J.viewport||se;Ie.setSize(Ye.z*C.transmissionResolutionScale,Ye.w*C.transmissionResolutionScale);let Le=C.getRenderTarget(),Ve=C.getActiveCubeFace(),st=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(Q),we=C.getClearAlpha(),we<1&&C.setClearColor(16777215,.5),C.clear(),X&&Xe.render(ne);let pt=C.toneMapping;C.toneMapping=hs;let Rt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),fe===!0&&ie.setGlobalState(C.clippingPlanes,J),Ql(E,ne,J),je.updateMultisampleRenderTarget(Ie),je.updateRenderTargetMipmap(Ie),He.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let At=0,hn=W.length;At<hn;At++){let $t=W[At],{object:Kt,geometry:Kn,material:Ke,group:oi}=$t;if(Ke.side===Lt&&Kt.layers.test(J.layers)){let Gt=Ke.side;Ke.side=An,Ke.needsUpdate=!0,Op(Kt,ne,J,Kn,Ke,oi),Ke.side=Gt,Ke.needsUpdate=!0,Qe=!0}}Qe===!0&&(je.updateMultisampleRenderTarget(Ie),je.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Le,Ve,st),C.setClearColor(Q,we),Rt!==void 0&&(J.viewport=Rt),C.toneMapping=pt}function Ql(E,W,ne){let J=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Ie=E.length;j<Ie;j++){let Ye=E[j],{object:Le,geometry:Ve,group:st}=Ye,pt=Ye.material;pt.allowOverride===!0&&J!==null&&(pt=J),Le.layers.test(ne.layers)&&Op(Le,W,ne,Ve,pt,st)}}function Op(E,W,ne,J,j,Ie){F!==null&&j.isNodeMaterial&&F.setObject(E,j),E.onBeforeRender(C,W,ne,J,j,Ie),E.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(C,W,ne,J,E,Ie),j.transparent===!0&&j.side===Lt&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,C.renderBufferDirect(ne,W,J,j,E,Ie),j.side=fr,j.needsUpdate=!0,C.renderBufferDirect(ne,W,J,j,E,Ie),j.side=Lt):C.renderBufferDirect(ne,W,J,j,E,Ie),E.onAfterRender(C,W,ne,J,j,Ie)}function Bp(E){let W=0;for(let ne of E)ne.texture!==null&&W++;return W}function wo(E,W,ne){W.isScene!==!0&&(W=xt);let J=ze.get(E),j=S.state.lights,Ie=S.state.shadowsArray,Ye=j.state.version,Le=oe.getParameters(E,j.state,Ie,W,ne,S.state.lightProbeGridArray),Ve=oe.getProgramCacheKey(Le),st=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let pt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=L.get(E.envMap||J.environment,pt),J.envMapRotation=J.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,st===void 0&&(E.addEventListener("dispose",bt),st=new Map,J.programs=st,J.programVariants=new Map);let Rt=st.get(Ve);if(Rt!==void 0){if(J.currentProgram===Rt&&J.lightsStateVersion===Ye)return zp(E,Le),Rt}else Le.uniforms=oe.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,ne,Le),E.onBeforeCompile(Le,C),Rt=oe.acquireProgram(Le,Ve),st.set(Ve,Rt),J.uniforms=Le.uniforms;let Qe=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Qe.clippingPlanes=ie.uniform),zp(E,Le),J.needsLights=N1(E),J.lightsStateVersion=Ye,J.needsLights&&(Qe.ambientLightColor.value=j.state.ambient,Qe.sunLights.value=j.state.sun,Qe.sunLightShadows.value=j.state.sunShadow,Qe.directionalLights.value=j.state.directional,Qe.directionalLightShadows.value=j.state.directionalShadow,Qe.spotLights.value=j.state.spot,Qe.spotLightShadows.value=j.state.spotShadow,Qe.rectAreaLights.value=j.state.rectArea,Qe.ltc_1.value=j.state.rectAreaLTC1,Qe.ltc_2.value=j.state.rectAreaLTC2,Qe.pointLights.value=j.state.point,Qe.pointLightShadows.value=j.state.pointShadow,Qe.hemisphereLights.value=j.state.hemi,Qe.sunShadowMatrix.value=j.state.sunShadowMatrix,Qe.sunShadowCascade.value=j.state.sunShadowCascade,Qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Qe.spotLightMatrix.value=j.state.spotLightMatrix,Qe.spotLightMap.value=j.state.spotLightMap,Qe.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Bp(S.state.lightProbeGridArray),J.currentProgram=Rt,J.uniformsList=null,Rt}function I1(E,W,ne,J,j){let Ie=ze.get(E),Ye=Ie.currentProgram.id+","+J+","+j,Le=Ie.programVariants.get(Ye);return Le===void 0?(Le=wo(E,W,ne),Ie.programVariants.set(Ye,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=J,Ie.toneMapping=j),Le}function kp(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=no.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function zp(E,W){let ne=ze.get(E);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function L1(E,W,ne,J,j){W.isScene!==!0&&(W=xt),je.resetTextureUnits();let Ie=W.fog,Ye=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Le=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Pt.workingColorSpace,Ve=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,st=L.get(J.envMap||Ye,Ve),pt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Rt=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Qe=!!ne.morphAttributes.position,At=!!ne.morphAttributes.normal,hn=!!ne.morphAttributes.color,$t=hs;J.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&($t=C.toneMapping);let Kt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Kn=Kt!==void 0?Kt.length:0,Ke=ze.get(J),oi=S.state.lights;if(fe===!0&&(Oe===!0||E!==$)){let Qt=E===$&&J.id===q;ie.setState(J,E,Qt)}let Gt=!1,Rr=!1;J.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==oi.state.version||j.isBatchedMesh&&Ke.batching===!1||!j.isBatchedMesh&&Ke.batching===!0||j.isBatchedMesh&&Ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ke.instancing===!1||!j.isInstancedMesh&&Ke.instancing===!0||j.isSkinnedMesh&&Ke.skinning===!1||!j.isSkinnedMesh&&Ke.skinning===!0||j.isInstancedMesh&&Ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ke.instancingMorph===!1&&j.morphTexture!==null||Ke.envMap!==st||J.fog===!0&&Ke.fog!==Ie||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ie.numPlanes||Ke.numIntersection!==ie.numIntersection)||Ke.vertexAlphas!==pt||Ke.vertexTangents!==Rt||Ke.morphTargets!==Qe||Ke.morphNormals!==At||Ke.morphColors!==hn||Ke.morphTargetsCount!==Kn||Ke.numLightProbeGrids!==Bp(S.state.lightProbeGridArray)?Gt=!0:(Ke.outputColorSpace!==Le||Ke.toneMapping!==$t)&&(Rr=!0):(Gt=!0,Ke.__version=J.version);let Zn=Ke.currentProgram;(Gt===!0||Rr===!0)&&(Zn=Rr===!0?I1(J,W,j,Le,$t):wo(J,W,j),F&&J.isNodeMaterial&&F.onUpdateProgram(J,Zn,Ke));let ec=!1,tr=!1,Pr=!1,Nt=Zn.getUniforms(),In=Ke.uniforms;if(pe.useProgram(Zn.program)&&(ec=!0,tr=!0,Pr=!0),J.id!==q&&(q=J.id,tr=!0),ec||$!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Nt.setValue(I,"projectionMatrix",E.projectionMatrix),Nt.setValue(I,"viewMatrix",E.matrixWorldInverse);let Sn=Nt.map.cameraPosition;Sn!==void 0&&Sn.setValue(I,ct.setFromMatrixPosition(E.matrixWorld)),rt.logarithmicDepthBuffer&&Nt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Nt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,tr=!0,Pr=!0)}if(Ke.needsLights&&(oi.state.sunShadowMap.length>0&&Nt.setValue(I,"sunShadowMap",oi.state.sunShadowMap,je),oi.state.directionalShadowMap.length>0&&Nt.setValue(I,"directionalShadowMap",oi.state.directionalShadowMap,je),oi.state.spotShadowMap.length>0&&Nt.setValue(I,"spotShadowMap",oi.state.spotShadowMap,je),oi.state.pointShadowMap.length>0&&Nt.setValue(I,"pointShadowMap",oi.state.pointShadowMap,je)),j.isSkinnedMesh){Nt.setOptional(I,j,"bindMatrix"),Nt.setOptional(I,j,"bindMatrixInverse");let Qt=j.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Nt.setValue(I,"boneTexture",Qt.boneTexture,je))}j.isBatchedMesh&&(Nt.setOptional(I,j,"batchingTexture"),Nt.setValue(I,"batchingTexture",j._matricesTexture,je),Nt.setOptional(I,j,"batchingIdTexture"),Nt.setValue(I,"batchingIdTexture",j._indirectTexture,je),Nt.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null&&Nt.setValue(I,"batchingColorTexture",j._colorsTexture,je));let zi=ne.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&k.update(j,ne,Zn),(tr||Ke.receiveShadow!==j.receiveShadow)&&(Ke.receiveShadow=j.receiveShadow,Nt.setValue(I,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(In.envMapIntensity.value=W.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=zb()),tr){if(Nt.setValue(I,"toneMappingExposure",C.toneMappingExposure),Ke.needsLights&&D1(In,Pr),Ie&&J.fog===!0&&me.refreshFogUniforms(In,Ie),me.refreshMaterialUniforms(In,J,V,We,S.state.transmissionRenderTarget[E.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Qt=M,Sn=0;for(let ts of S.state.lightProbeGridArray)ts.texture!==null&&(Qt.textures[Sn]=ts.texture,Qt.min[Sn]=ts.boundingBox.min,Qt.max[Sn]=ts.boundingBox.max,Qt.resolution[Sn]=ts.resolution,Qt.intensity[Sn]=ts.intensity,Sn++);for(let ts in Qt)Qt[ts].length=Sn;In.probesSH.value=Qt.textures,In.probesMin.value=Qt.min,In.probesMax.value=Qt.max,In.probesResolution.value=Qt.resolution,In.probesIntensity.value=Qt.intensity}no.upload(I,kp(Ke),In,je)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(no.upload(I,kp(Ke),In,je),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Nt.setValue(I,"center",j.center),Nt.setValue(I,"modelViewMatrix",j.modelViewMatrix),Nt.setValue(I,"normalMatrix",j.normalMatrix),Nt.setValue(I,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Qt=J.uniformsGroups;for(let Sn=0,ts=Qt.length;Sn<ts;Sn++){let Vp=Qt[Sn];Be.update(Vp,Zn),Be.bind(Vp,Zn)}}return Zn}function D1(E,W){E.ambientLightColor.needsUpdate=W,E.sunLights.needsUpdate=W,E.sunLightShadows.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function N1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,W,ne){let J=ze.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ze.get(E.texture).__webglTexture=W,ze.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let ne=ze.get(E);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,ne=0){Z=E,H=W,z=ne;let J=null,j=!1,Ie=!1;if(E){let Le=ze.get(E);if(Le.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(I.FRAMEBUFFER,Le.__webglFramebuffer),se.copy(E.viewport),de.copy(E.scissor),Se=E.scissorTest,pe.viewport(se),pe.scissor(de),pe.setScissorTest(Se),q=-1;return}else if(Le.__webglFramebuffer===void 0)je.setupRenderTarget(E);else if(Le.__hasExternalTextures)je.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let pt=E.depthTexture;if(Le.__boundDepthTexture!==pt){if(pt!==null&&ze.has(pt)&&(E.width!==pt.image.width||E.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(E)}}let Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ie=!0);let st=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(st[W])?J=st[W][ne]:J=st[W],j=!0):E.samples>0&&je.useMultisampledRTT(E)===!1?J=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(st)?J=st[ne]:J=st,se.copy(E.viewport),de.copy(E.scissor),Se=E.scissorTest}else se.copy(be).multiplyScalar(V).round(),de.copy($e).multiplyScalar(V).round(),Se=it;if(ne!==0&&(J=U),pe.bindFramebuffer(I.FRAMEBUFFER,J)&&pe.drawBuffers(E,J),pe.viewport(se),pe.scissor(de),pe.setScissorTest(Se),j){let Le=ze.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le.__webglTexture,ne)}else if(Ie){let Le=W;for(let Ve=0;Ve<E.textures.length;Ve++){let st=ze.get(E.textures[Ve]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ve,st.__webglTexture,ne,Le)}}else if(E!==null&&ne!==0){let Le=ze.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,ne)}q=-1};function Gp(E){let W=ze.get(E);return(W.__readFormat!==E.format||W.__readType!==E.type)&&(W.__readFormat=E.format,W.__readType=E.type,W.__formatReadable=rt.textureFormatReadable(E.format),W.__typeReadable=rt.textureTypeReadable(E.type)),W}this.readRenderTargetPixels=function(E,W,ne,J,j,Ie,Ye,Le=0){if(!(E&&E.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ve=Ve[Ye]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let st=pe.getBoundFramebuffer(I.READ_FRAMEBUFFER);pe.bindFramebuffer(I.READ_FRAMEBUFFER,Ve);try{let pt=E.textures[Le],Rt=pt.format,Qe=pt.type;E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le);let At=Gp(pt);if(At.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-J&&ne>=0&&ne<=E.height-j&&I.readPixels(W,ne,J,j,Ee.convert(Rt),Ee.convert(Qe),Ie)}finally{pe.bindFramebuffer(I.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(E,W,ne,J,j,Ie,Ye,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ve=Ve[Ye]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(W>=0&&W<=E.width-J&&ne>=0&&ne<=E.height-j){let st=pe.getBoundFramebuffer(I.READ_FRAMEBUFFER);pe.bindFramebuffer(I.READ_FRAMEBUFFER,Ve);let pt=E.textures[Le],Rt=pt.format,Qe=pt.type;E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le);let At=Gp(pt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,hn),I.bufferData(I.PIXEL_PACK_BUFFER,Ie.byteLength,I.STREAM_READ),I.readPixels(W,ne,J,j,Ee.convert(Rt),Ee.convert(Qe),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(I.READ_FRAMEBUFFER,st);let $t=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await x0(I,$t,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,hn),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ie),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(hn),I.deleteSync($t),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,ne=0){let J=Math.pow(2,-ne),j=Math.floor(E.image.width*J),Ie=Math.floor(E.image.height*J),Ye=W!==null?W.x:0,Le=W!==null?W.y:0;je.setTexture2D(E,0),pe.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,ne,0,0,Ye,Le,j,Ie),pe.unbindTexture()},this.copyTextureToTexture=function(E,W,ne=null,J=null,j=0,Ie=0){let Ye,Le,Ve,st,pt,Rt,Qe,At,hn,$t=E.isCompressedTexture?E.mipmaps[Ie]:E.image;if(ne!==null)Ye=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,Ve=ne.isBox3?ne.max.z-ne.min.z:1,st=ne.min.x,pt=ne.min.y,Rt=ne.isBox3?ne.min.z:0;else{let Nt=Math.pow(2,-j);Ye=Math.floor(E.width*Nt),Le=Math.floor(E.height*Nt),E.isDataArrayTexture?Ve=$t.depth:E.isData3DTexture?Ve=Math.floor($t.depth*Nt):Ve=1,st=0,pt=0,Rt=0}J!==null?(Qe=J.x,At=J.y,hn=J.z):(Qe=0,At=0,hn=0);let Kt=Ee.convert(W.format),Kn=Ee.convert(W.type),Ke;W.isData3DTexture?(je.setTexture3D(W,0),Ke=I.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(je.setTexture2DArray(W,0),Ke=I.TEXTURE_2D_ARRAY):(je.setTexture2D(W,0),Ke=I.TEXTURE_2D),pe.activeTexture(I.TEXTURE0),pe.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,W.flipY),pe.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),pe.pixelStorei(I.UNPACK_ALIGNMENT,W.unpackAlignment);let oi=pe.getParameter(I.UNPACK_ROW_LENGTH),Gt=pe.getParameter(I.UNPACK_IMAGE_HEIGHT),Rr=pe.getParameter(I.UNPACK_SKIP_PIXELS),Zn=pe.getParameter(I.UNPACK_SKIP_ROWS),ec=pe.getParameter(I.UNPACK_SKIP_IMAGES);pe.pixelStorei(I.UNPACK_ROW_LENGTH,$t.width),pe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$t.height),pe.pixelStorei(I.UNPACK_SKIP_PIXELS,st),pe.pixelStorei(I.UNPACK_SKIP_ROWS,pt),pe.pixelStorei(I.UNPACK_SKIP_IMAGES,Rt);let tr=E.isDataArrayTexture||E.isData3DTexture,Pr=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let Nt=ze.get(E),In=ze.get(W),zi=ze.get(Nt.__renderTarget),Qt=ze.get(In.__renderTarget);pe.bindFramebuffer(I.READ_FRAMEBUFFER,zi.__webglFramebuffer),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Sn=0;Sn<Ve;Sn++)tr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,j,Rt+Sn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(W).__webglTexture,Ie,hn+Sn)),I.blitFramebuffer(st,pt,st+Ye,pt+Le,Qe,At,Qe+Ye,At+Le,I.DEPTH_BUFFER_BIT,I.NEAREST);pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||ze.has(E)){let Nt=ze.get(E),In=ze.get(W);pe.bindFramebuffer(I.READ_FRAMEBUFFER,G),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,O);for(let zi=0;zi<Ve;zi++)tr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.__webglTexture,j,Rt+zi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nt.__webglTexture,j),Pr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,In.__webglTexture,Ie,hn+zi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,In.__webglTexture,Ie),j!==0?I.blitFramebuffer(st,pt,st+Ye,pt+Le,Qe,At,Qe+Ye,At+Le,I.COLOR_BUFFER_BIT,I.NEAREST):Pr?I.copyTexSubImage3D(Ke,Ie,Qe,At,hn+zi,st,pt,Ye,Le):I.copyTexSubImage2D(Ke,Ie,Qe,At,st,pt,Ye,Le);pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pr?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ke,Ie,Qe,At,hn,Ye,Le,Ve,Kt,Kn,$t.data):W.isCompressedArrayTexture?I.compressedTexSubImage3D(Ke,Ie,Qe,At,hn,$t.width,$t.height,Ve,Kt,$t.data):I.texSubImage3D(Ke,Ie,Qe,At,hn,Ye,Le,Ve,Kt,Kn,$t):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ie,Qe,At,Ye,Le,Kt,Kn,$t.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ie,Qe,At,$t.width,$t.height,Kt,$t.data):I.texSubImage2D(I.TEXTURE_2D,Ie,Qe,At,Ye,Le,Kt,Kn,$t);pe.pixelStorei(I.UNPACK_ROW_LENGTH,oi),pe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Gt),pe.pixelStorei(I.UNPACK_SKIP_PIXELS,Rr),pe.pixelStorei(I.UNPACK_SKIP_ROWS,Zn),pe.pixelStorei(I.UNPACK_SKIP_IMAGES,ec),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&I.generateMipmap(Ke),pe.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?je.setTextureCube(E,0):E.isData3DTexture?je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?je.setTexture2DArray(E,0):je.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){H=0,z=0,Z=null,pe.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var mh=class extends Tn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Di;e.deleteAttribute("uv");let t=new yn({side:An}),i=new yn,s=new Gr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Fr(e,i,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ht(e,ao(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ht(e,ao(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ht(e,ao(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new ht(e,ao(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new ht(e,ao(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let m=new ht(e,ao(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ao(n){return new Bs({color:0,emissive:16777215,emissiveIntensity:n})}function gh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let d=n[u],h=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,d=[];for(let h=0;h<n.length;++h){let m=n[h].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=lg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let m=[];for(let _=0;_<a[u].length;++_)m.push(a[u][_][h]);let g=lg(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function lg(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?jn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new cn(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,m=u.count;h<m;h++)for(let g=0;g<t;g++){let _=u.getComponent(h,g);o.setComponent(h+d,g,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Gb=new Float64Array(1),Kw=new Int32Array(Gb.buffer);var De=(n=0,e=0,t=0)=>new B(n,e,t),Fe=(n,e,t)=>n+(e-n)*t,qt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),{sin:ug,cos:hg,PI:gs,sqrt:Vb,hypot:cg,abs:dg}=Math;function Hb(n,e,t,i){let s=new It;if(s.setAttribute("position",new ut(n,3)),s.setAttribute("uv",new ut(e,2)),i)for(let r=0;r<t.length;r+=3){let a=t[r];t[r]=t[r+1],t[r+1]=a}return s.setIndex(t),s.computeVertexNormals(),s}function Pe(n,{closed:e=!0,cap:t=!0,flip:i=!1,grain:s=0}={}){let r=n[0].length,a=n.length,o=[],l=[],c=[],u=e?r+1:r,d=0;for(let m=0;m<a;m++){m&&(d+=cg(...[0,1,2].map(_=>n[m][r>>2][_]-n[m-1][r>>2][_])));let g=0;for(let _=0;_<u;_++){let f=n[m][_%r];if(_){let p=n[m][(_-1)%r];g+=cg(f[0]-p[0],f[1]-p[1],f[2]-p[2])}o.push(...f),s?l.push(g,d):l.push(d,g)}}for(let m=0;m<a-1;m++)for(let g=0;g<u-1;g++){let _=m*u+g,f=_+1,p=_+u,x=p+1;c.push(_,p,f,f,p,x)}if(t&&e)for(let m of[0,a-1]){let g=[0,1,2].map(f=>n[m].reduce((p,x)=>p+x[f],0)/r),_=o.length/3;o.push(...g),l.push(g[0],g[2]);for(let f=0;f<=r;f++){let p=n[m][f%r];o.push(...p),l.push(p[0]+p[2],p[1])}for(let f=0;f<r;f++)m?c.push(_,_+2+f,_+1+f):c.push(_,_+1+f,_+2+f)}let h=Hb(o,l,c,i);if(e){let m=h.attributes.normal;for(let g=0;g<a;g++){let _=g*u,f=_+r,p=De(m.getX(_)+m.getX(f),m.getY(_)+m.getY(f),m.getZ(_)+m.getZ(f)).normalize();m.setXYZ(_,p.x,p.y,p.z),m.setXYZ(f,p.x,p.y,p.z)}}return h}var Ai=(n,e,t,i=0,s=0,r=28,a=1)=>Array.from({length:r},(o,l)=>{let c=l/r*2*gs,u=hg(c),d=ug(c),h=m=>Math.sign(m)*dg(m)**a;return[s+h(u)*e,i+h(d)*t,n]});function ei(n,e=32,t=4,i={}){let s=[],r=(o,l,c,u,d)=>.5*(2*l+(c-o)*d+(2*o-5*l+4*c-u)*d*d+(3*l-o-3*c+u)*d**3);for(let o=0;o<n.length-1;o++)for(let l=0;l<t;l++){let c=l/t,u=[-1,0,1,2].map(h=>n[qt(o+h,0,n.length-1)]),d=[0,1,2,3,4].map(h=>r(...u.map(m=>m[h]??(h===4?1:0)),c));if(i.lin)for(let h of[0,1,2,3])d[h]=Fe(n[o][h]||0,n[o+1][h]||0,c);s.push(Ai(d[0],Math.max(.004,d[1]),Math.max(.004,d[2]),d[3],0,e,d[4]))}let a=n.at(-1);return s.push(Ai(a[0],a[1],a[2],a[3]||0,0,e,a[4]??1)),Pe(s,{...i})}function ce(n,e=.1,t=10,i={}){let s=n.map(o=>De(...o)),r=[],a=null;for(let o=0;o<s.length;o++){let l=s[Math.min(o+1,s.length-1)].clone().sub(s[Math.max(0,o-1)]).normalize();a||(a=dg(l.y)<.9?De(0,1,0):De(1,0,0)),a.sub(l.clone().multiplyScalar(a.dot(l))).normalize();let c=l.clone().cross(a),u=typeof e=="function"?e(o/(s.length-1)):e;r.push(Array.from({length:t},(d,h)=>{let m=h/t*2*gs,g=s[o].clone().addScaledVector(a,hg(m)*u).addScaledVector(c,ug(m)*u);return[g.x,g.y,g.z]}))}return Pe(r,{flip:!0,...i})}var yt=(n,e=8)=>new Ka(n.map(t=>De(...t))).getPoints(e*(n.length-1)).map(t=>[t.x,t.y,t.z]);function Ft(n,e=32){let t=new hl(n.map(([i,s])=>new le(Math.max(i,1e-4),s)),e);return t.rotateX(gs/2),t}var _t=(n,e,t,i=24,s=n)=>Ft([[0,e],[n,e],[n,e],[s,t],[s,t],[0,t]],i),Dt=(n,e,t,i,s=28)=>Ft([[e,t],[n,t],[n,t],[n,i],[n,i],[e,i],[e,i],[e,t]],s);function he(n,e,t,i=0,s=0,r=0,a=0){let o;if(a){let l=new zn,c=n/2-a,u=e/2-a;l.moveTo(-c,-u-a),l.lineTo(c,-u-a),l.absarc(c,-u,a,-gs/2,0),l.lineTo(c+a,u),l.absarc(c,u,a,0,gs/2),l.lineTo(-c,u+a),l.absarc(-c,u,a,gs/2,gs),l.lineTo(-c-a,-u),l.absarc(-c,-u,a,gs,gs*1.5),o=new Mi(l,{depth:t,bevelEnabled:!1,curveSegments:6}),o.translate(0,0,-t/2)}else{o=new Di(n,e,t);let l=o.attributes.uv,c=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let u=0;u<6;u++)for(let d=0;d<4;d++){let h=u*4+d,m=c[u][0]>=c[u][1],g=l.getX(h)*c[u][0],_=l.getY(h)*c[u][1];m?l.setXY(h,g,_):l.setXY(h,_,g)}o=o}return o.translate(i,s,r),o}function gt(n,e,t="zy",i=[],s=0){let r=new zn(n.map(o=>new le(...o)));i.forEach(o=>{let l=new Ni,[c,u,d]=o;if(Array.isArray(c)){l.setFromPoints(o.map(h=>new le(...h))),r.holes.push(l);return}l.absarc(c,u,d,0,2*gs,!0),r.holes.push(l)});let a=new Mi(r,{depth:e-2*s,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:2,curveSegments:10});return a.translate(0,0,-(e-2*s)/2),t==="zy"&&a.applyMatrix4(new ot().set(0,0,-1,0,0,1,0,0,1,0,0,0,0,0,0,1)),t==="xz"&&a.applyMatrix4(new ot().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1)),a}var ae=(n,e=0,t=0,i=0,s=0,r=0,a=0,o=1)=>{let l=new ot().compose(De(e,t,i),new rn().setFromEuler(new Ln(s,r,a)),De(o,o,o)),c=n.clone();return c.applyMatrix4(l),c};function Un(n){let e=new Map;for(let[i,s]of n){e.has(s)||e.set(s,[]);let r=i.index?i.toNonIndexed():i;r=r.clone();for(let a of Object.keys(r.attributes))["position","normal","uv"].includes(a)||r.deleteAttribute(a);e.get(s).push(r)}let t=new Et;for(let[i,s]of e){let r=new ht(s.length>1?gh(s):s[0],i);r.castShadow=!i.transparent,r.receiveShadow=!0,i.transparent&&(r.renderOrder=2),t.add(r)}return t}function N(n,e,t=[0,0,0],i={}){let s=new Et;return s.userData={part:n,ex:De(...t),...i},(a=>{if(a)if(Array.isArray(a)&&a[0]?.isBufferGeometry)s.add(...Un([a]).children);else if(Array.isArray(a)){let o=a.filter(c=>Array.isArray(c)),l=a.filter(c=>c?.isObject3D);o.length&&s.add(...Un(o).children),l.forEach(c=>s.add(c))}else s.add(a)})(e),s}var Ae=(n,e=0,t=0,i=0,s=0,r=0,a=0,o=1)=>(n.position.set(e,t,i),n.rotation.set(s,r,a),n.scale.setScalar(o),n);function Ot(n,e,t){let i=o=>5*t*(.2969*Vb(o)-.126*o-.3516*o*o+.2843*o**3-.1036*o**4),s=o=>o<e?n/e**2*(2*e*o-o*o):n/(1-e)**2*(1-2*e+2*e*o-o*o),a=o=>Math.min(1,Math.max(0,o));return{up:o=>(o=a(o),s(o)+i(o)+.0025*o),lo:o=>(o=a(o),s(o)-i(o)-.0025*o),m:n,t}}var fg=7,Bt=()=>(fg=fg*16807%2147483647)/2147483647;function xi(n,e,t,i=[1,1],s=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new ci(r);return a.wrapS=a.wrapT=ar,a.repeat.set(1/i[0],1/i[1]),s&&(a.colorSpace=mn),a.anisotropy=8,a}var Yi=n=>new Ze(n),Lf=(n,e,t)=>(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r);for(let a=0;a<26;a++)i.fillStyle=`rgba(${e},${Bt()*.07})`,i.fillRect(0,Bt()*r,s,6+Bt()*34);for(let a=0;a<t;a++){let o=Bt()*r,l=Bt()*s,c=20+Bt()*190;i.strokeStyle=`rgba(${Bt()<.22?"255,246,220":e},${.08+Bt()*.22})`,i.lineWidth=.5+Bt()*.9;for(let u of[0,-s])i.beginPath(),i.moveTo(l+u,o),i.quadraticCurveTo(l+c/2+u,o+Bt()*2-1,l+c+u,o),i.stroke()}},pg=(n,e,t)=>(i,s,r)=>{let o=s/16;for(let l=0;l<16;l++)for(let c=0;c<16;c++){let u=(l+c>>1)%2^0,d=(l+c*t)%4<2,h=d?i.createLinearGradient(l*o,0,l*o+o,0):i.createLinearGradient(0,c*o,0,c*o+o),[m,g]=d?[n,e]:[e,n];h.addColorStop(0,m),h.addColorStop(.5,g),h.addColorStop(1,m),i.fillStyle=h,i.fillRect(l*o,c*o,o+.5,o+.5)}},Wb=(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t);for(let i=0;i<900;i++){let s=Bt()*e,r=Bt()*t,a=Bt()*7,o=6+Bt()*30;n.strokeStyle=`rgba(${Bt()<.5?"70,60,50":"255,255,255"},${Bt()*.13})`,n.lineWidth=.6,n.beginPath(),n.moveTo(s,r),n.quadraticCurveTo(s+Math.cos(a)*o*.5+3,r+Math.sin(a)*o*.5-2,s+Math.cos(a)*o,r+Math.sin(a)*o),n.stroke()}},Xb=(n,e,t)=>{n.fillStyle="#808080",n.fillRect(0,0,e,t);for(let i=0;i<5e3;i++){let s=90+Bt()*76|0;n.fillStyle=`rgba(${s},${s},${s},.5)`,n.fillRect(Bt()*e,Bt()*t,1.6,1.6)}},mg={},Hs=(n,e)=>mg[n]||(mg[n]=e()),ti={balsa:()=>Hs("balsa",()=>xi(512,512,Lf("#e6cfa2","140,98,48",1500),[9,5])),spruce:()=>Hs("spruce",()=>xi(512,256,Lf("#d9b276","120,72,28",1100),[9,3])),ply:()=>Hs("ply",()=>xi(256,256,Lf("#cfa468","100,60,24",700),[6,4])),weave:()=>Hs("weave",()=>xi(256,256,pg("#15171a","#43484e",1),[1.6,1.6])),ud:()=>Hs("ud",()=>xi(256,256,(n,e,t)=>{n.fillStyle="#1d1f22",n.fillRect(0,0,e,t);for(let i=0;i<700;i++)n.fillStyle=`rgba(${Bt()<.5?"110,116,124":"0,0,0"},${Bt()*.22})`,n.fillRect(0,Bt()*t,e,.8)},[6,2])),kev:()=>Hs("kev",()=>xi(256,256,pg("#a58a38","#dcc268",1),[1.6,1.6])),fibre:()=>Hs("fibre",()=>xi(512,512,Wb,[14,14])),speck:()=>Hs("speck",()=>xi(256,256,Xb,[4,4],!1)),lam:()=>Hs("lam",()=>xi(16,128,(n,e,t)=>{for(let i=0;i<32;i++)n.fillStyle=i%2?"#5d6165":"#9aa0a5",n.fillRect(0,i*4,e,4)},[1,.8]))},gg=new Map,Wt=(n,e)=>{let t=gg.get(n);return t||(t=e(),t.side=Lt,t.name=n,gg.set(n,t)),t},gr=n=>new Os(n),xn=n=>new yn(n),b={balsa:()=>Wt("balsa",()=>xn({map:ti.balsa(),bumpMap:ti.balsa(),bumpScale:.35,roughness:.82})),balsaD:()=>Wt("balsaD",()=>xn({map:ti.balsa(),color:14862235,bumpMap:ti.balsa(),bumpScale:.3,roughness:.5})),balsaL:()=>Wt("balsaL",()=>xn({map:ti.balsa(),color:new Ze(1.1,1.17,1.36),bumpMap:ti.balsa(),bumpScale:.35,roughness:.84})),spruce:()=>Wt("spruce",()=>xn({map:ti.spruce(),roughness:.62})),ply:()=>Wt("ply",()=>xn({map:ti.ply(),roughness:.7})),carbon:()=>Wt("carbon",()=>gr({map:ti.weave(),roughness:.42,metalness:.25,clearcoat:.7,clearcoatRoughness:.18})),ud:()=>Wt("ud",()=>gr({map:ti.ud(),roughness:.45,metalness:.25,clearcoat:.35,clearcoatRoughness:.35})),kevlar:()=>Wt("kevlar",()=>gr({map:ti.kev(),roughness:.5,clearcoat:.6,clearcoatRoughness:.2})),tissue:(n,e=.8)=>Wt("tissue"+n+e,()=>gr({color:Yi(n),map:ti.fibre(),transparent:!0,opacity:e,roughness:.55,sheen:.4,sheenRoughness:.6,side:Lt,depthWrite:!1})),film:(n,e=.62)=>Wt("film"+n+e,()=>gr({color:Yi(n),transparent:!0,opacity:e,roughness:.16,clearcoat:.8,clearcoatRoughness:.1,side:Lt,depthWrite:!1})),paint:(n,e=.3)=>Wt("paint"+n+e,()=>gr({color:Yi(n),roughness:e,clearcoat:.7,clearcoatRoughness:.12,side:Lt})),plastic:(n,e=.48)=>Wt("plastic"+n+e,()=>xn({color:Yi(n),roughness:e})),rubber:(n="#26282a")=>Wt("rubber"+n,()=>xn({color:Yi(n),roughness:.88,bumpMap:ti.speck(),bumpScale:.2})),latex:()=>Wt("latex",()=>gr({color:13214306,roughness:.42,transmission:0,sheen:.3})),foam:(n="#e4e2d9")=>Wt("foam"+n,()=>xn({color:Yi(n),roughness:.95,bumpMap:ti.speck(),bumpScale:.5})),alu:(n="#d6dbde")=>Wt("alu"+n,()=>xn({color:Yi(n),metalness:.82,roughness:.3})),cast:()=>Wt("cast",()=>xn({color:10725805,metalness:.8,roughness:.52,bumpMap:ti.speck(),bumpScale:.3})),steel:()=>Wt("steel",()=>xn({color:14738663,metalness:1,roughness:.17})),brass:()=>Wt("brass",()=>xn({color:15779432,metalness:.8,roughness:.3})),copper:()=>Wt("copper",()=>xn({color:13135930,metalness:.85,roughness:.32})),lam:()=>Wt("lam",()=>xn({map:ti.lam(),metalness:.7,roughness:.45})),magnet:()=>Wt("magnet",()=>xn({color:11449529,metalness:.95,roughness:.22})),pcb:(n="#12543c")=>Wt("pcb"+n,()=>xn({color:Yi(n),roughness:.42})),chip:()=>Wt("chip",()=>xn({color:1710877,roughness:.55})),ceramic:()=>Wt("ceramic",()=>xn({color:15327435,roughness:.5})),gold:()=>Wt("gold",()=>xn({color:15188570,metalness:1,roughness:.25})),led:n=>Wt("led"+n,()=>xn({color:Yi(n),emissive:Yi(n),emissiveIntensity:1.6,roughness:.3})),glass:(n="#a9cfe0",e=.34)=>Wt("glass"+n+e,()=>gr({color:Yi(n),transparent:!0,opacity:e,roughness:.04,clearcoat:1,side:Lt,depthWrite:!1})),blur:()=>Wt("blur",()=>new fn({color:3817282,transparent:!0,opacity:.12,side:Lt,depthWrite:!1})),label:(n,e,t=256,i=128)=>Wt("lbl"+n,()=>xn({map:xi(t,i,e),roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2,transparent:!0}))};var{sin:Pl,cos:xg,PI:xh,sqrt:qb,abs:Yb,max:Ws,min:xr,ceil:Kb,round:Zb}=Math;function _r(n){let e=n.st,t=n.foil||Ot(.05,.42,.08),i=n.side??1,s=[];for(let l=0;l<e.length-1;l++)s.push(Math.atan2(e[l+1][1]-e[l][1],e[l+1][0]-e[l][0]));let r=l=>{let c=0;for(;c<e.length-2&&l>e[c+1][0];)c++;let u=e[c],d=e[c+1],h=qt((l-u[0])/(d[0]-u[0]||1));return{x:l,y:Fe(u[1],d[1],h),z:Fe(u[2],d[2],h),c:Fe(u[3],d[3],h),w:Fe(u[4]||0,d[4]||0,h),f:s[c],i:c}},a=(l,c,u)=>n.vert?[c*1,l,u]:[i*l,c,u],o=(l,c,u)=>{let d=u*l.c,h=(.3-c)*l.c,m=xg(l.w),g=Pl(l.w),_=d*m+h*g,f=l.z-.3*l.c+h*m-d*g;return a(l.x-_*Pl(l.f),l.y+_*xg(l.f),f)};return{at:r,pt:o,map:a,F:t,S:e,x0:e[0][0],x1:e.at(-1)[0],up:(l,c,u=0)=>{let d=r(l);return o(d,c,t.up(c)+u/d.c)},lo:(l,c,u=0)=>{let d=r(l);return o(d,c,t.lo(c)-u/d.c)}}}function Ut(n,e,t=7,i=.55){let s=n.at(-1),r=n.at(-2),a=(s[1]-r[1])/(s[0]-r[0]),o=(s[2]-r[2])/(s[0]-r[0]),l=(s[3]-r[3])/(s[0]-r[0]),c=n.slice(0,-1),u=s[0]-e;for(let d=0;d<=t;d++){let h=Pl(d/t*xh/2),m=u+e*h*.995,g=s[3]+l*(m-s[0]),_=g*Ws(.12,qb(1-(h*.995)**2));c.push([m,s[1]+a*(m-s[0]),s[2]+o*(m-s[0])-(g-_)*i,_,s[4]||0])}return c}var xs=[0,.004,.012,.028,.055,.1,.16,.24,.33,.43,.54,.66,.78,.89,1],oo=(n,e,t=n.x0,i=n.x1)=>{let s=new Set([t,i]);for(let a of n.S)a[0]>t&&a[0]<i&&s.add(a[0]);let r=Ws(1,Kb((i-t)/e));for(let a=1;a<r;a++)s.add(t+(i-t)*a/r);return[...s].sort((a,o)=>a-o)},lo=(n,e,t,i=0,s=1,r=0,a)=>Pe(t.map(o=>xs.concat(i>0||s<1?[i,s]:[]).filter((l,c,u)=>l>=i&&l<=s&&u.indexOf(l)===c).sort((l,c)=>l-c).map(l=>n[e](o,l,r-(a?a(o,l):0)))),{closed:!1}),_g=(n,e,t=0)=>{let i=xs.slice().reverse();return Pe(e.map(s=>[...i.map(r=>n.up(s,r,t)),...xs.slice(1).map(r=>n.lo(s,r,t))]),{cap:!0})};function _s(n,e,t,i,s,r,a={}){let c=[],u=[],d=[];for(let g=0;g<=14;g++)for(let _=0;_<=8;_++){let f=Fe(e,t,g/14),p=Fe(i,s,_/8);c.push(...n[a.lo?"lo":"up"](f,p,a.d??.05)),u.push(a.rev?1-g/14:g/14,1-_/8)}for(let g=0;g<14;g++)for(let _=0;_<8;_++){let f=g*9+_;d.push(f,f+1,f+8+1,f+1,f+8+2,f+8+1)}let h=new It;h.setAttribute("position",new ut(c,3)),h.setAttribute("uv",new ut(u,2)),h.setIndex(d),h.computeVertexNormals();let m=new ht(h,r);return m.renderOrder=4,m}var $b=(n,e,t,i={})=>{let s=n.at(e),r=s.c,a=n.F,o=i.s0??.012,l=i.s1??.97,c=22,u=[];for(let g=0;g<=c;g++){let _=Fe(o,l,(g/c)**1.4);u.push([-_*r,a.up(_)*r-.02])}for(let g=c;g>=0;g--){let _=Fe(o,l,(g/c)**1.4);u.push([-_*r,a.lo(_)*r+.02])}let d=[];if(i.holes)for(let g of[.16,.4,.53,.65]){let _=(a.up(g)-a.lo(g))*r;_>.5&&d.push([-g*r,(a.up(g)+a.lo(g))/2*r,xr(_*.3,.06*r)])}let h=gt(u,t,"zy",d),m=n.map(s.x,s.y,s.z);return{g:h,a:m,q:s}};function Jb(n,e,t,i,s,r,a){let{g:o,a:l,q:c}=$b(n,e,t,s);return r?(o.rotateZ(-xh/2),o.translate(0,l[1],l[2])):(o.rotateZ(a*c.f),c.w&&(o.translate(0,0,.3*c.c),o.rotateX(-c.w),o.translate(0,0,-.3*c.c)),o.translate(...l)),[o,i]}function Rn(n){let e=_r(n),t=n.side??1,i=[],s=n.k||1,r=(x,y,M)=>n.vert?[y*s,x*s,M*s]:[t*x*s,y*s,M*s],a=n.pre||"",o=[];for(let x=0;x<e.S.length-1;x++){let y=e.S[x][0],M=xr(e.S[x+1][0],n.ribEnd??1e9);if(M-y<.6)continue;let T=Ws(1,Zb((M-y)/n.gap));for(let S=0;S<T;S++)o.push(y+(M-y)*S/T)}o.push(n.ribEnd??e.x1-.12);let l=n.ribM||b.balsa(),c=n.ribT||.15;if(o[0]+=c/2,o.forEach((x,y)=>{let M=!y||(n.breaks||[]).some(T=>Yb(T-x)<.3);i.push(N(a+"rebro",[Jb(e,x,M?c*1.7:c,M?b.ply():l,{holes:n.holes,s0:n.leR?.02:.01,s1:1-(n.te||.12)*.6},n.vert,t)],r(0,1.2,0),{n:y+1})),n.caps&&x<(n.capEnd??1e9)&&i.push(N(a+"kapica",[[Pe([-1,1].map(T=>xs.filter(S=>S>.02&&S<.97).map(S=>e.up(qt(x+T*.16,e.x0,e.x1),S,.035))),{closed:!1}),b.ud()],[Pe([-1,1].map(T=>xs.filter(S=>S>.02&&S<.97).map(S=>e.lo(qt(x+T*.16,e.x0,e.x1),S,.035))),{closed:!1}),b.ud()]],r(0,1.2,0),{n:y+1}))}),n.geo)for(let x=1;x<o.length-1;x++){let y=o[x],M=o[x+1],[T,S]=x%2?[y,M]:[M,y];i.push(N(a+"dijagonala",[[Pe([-1,1].map(v=>[...xs.filter(w=>w>=.28&&w<=.9).map(w=>e.up(Fe(T,S,(w-.28)/.62)+v*.07,w,-.02)),...xs.filter(w=>w>=.28&&w<=.9).reverse().map(w=>e.lo(Fe(T,S,(w-.28)/.62)+v*.07,w,-.02))]),{cap:!0}),l]],r(0,1.2,0),{n:x}))}let u=oo(e,n.res||3),d=n.le||.28;i.push(N(a+"napadna",[[ce(u.map(x=>{let y=e.at(x);return e.pt(y,.012*1+d*.3/y.c,(e.F.up(.02)+e.F.lo(.02))/2)}),x=>d*.55,10,{grain:n.leG??1}),n.leM||b.spruce()]],r(0,.6,5)));let h=n.te||.12;i.push(N(a+"izlazna",[[Pe(u.map(x=>[e.up(x,1-h,-.02),e.up(x,1-h*.5,-.01),e.up(x,1),e.lo(x,1),e.lo(x,1-h*.5,-.01),e.lo(x,1-h,-.02)]),{cap:!0}),n.teM||b.balsa()]],r(0,.3,-5)));for(let[x,y,M,T,S]of n.spars||[[.3,.5,.22,"spruce","both"]]){let v=[],w=P=>u.map(C=>{let D=e.at(C),F=x-y/2/D.c,U=x+y/2/D.c;return P==="up"?[e.up(C,F,-.03),e.up(C,U,-.03),e.up(C,U,-.03-M),e.up(C,F,-.03-M)]:[e.lo(C,F,-.03),e.lo(C,U,-.03),e.lo(C,U,-.03-M),e.lo(C,F,-.03-M)]});S!=="lo"&&v.push([Pe(w("up")),b[T]()]),S!=="up"&&v.push([Pe(w("lo")),b[T]()]),i.push(N(a+"ramenjaca",v,r(0,-1.4,0))),S==="both"&&!n.noWeb&&i.push(N(a+"web",[[Pe(u.map(P=>[e.up(P,x-.004,-M),e.up(P,x+.004,-M),e.lo(P,x+.004,-M),e.lo(P,x-.004,-M)])),n.webM||b.balsa()]],r(0,-2.4,0)))}let m=n.sag??.05,g=x=>{let y=-1e9,M=1e9;for(let T of o)T<=x?y=Ws(y,T):M=xr(M,T);return M>1e8||y<-1e8?0:Pl(qt((x-y)/(M-y))*xh)},_=oo(e,(n.gap||4)/5).concat(o).sort((x,y)=>x-y).filter((x,y,M)=>!y||x-M[y-1]>.04),f=n.dbox;if(f){let x=oo(e,3);i.push(N(a+"dbox",[[lo(e,"up",x,0,f[0],.02),b[f[1]]()],[lo(e,"lo",x,0,f[0],.02),b[f[1]]()]],r(0,1.2,3.4),{skin:!0}))}if(n.cover){let x=(M,T)=>T<(f?f[0]:.04)||T>1-h?0:g(M)*m*Pl(qt((T-.03)/(1-h))*xh),y=M=>n.cover.map(([T,S,v,w])=>[lo(e,M,_.filter(P=>P>T+.02&&P<S-.02).concat([Ws(T,e.x0),xr(S,e.x1)]).sort((P,C)=>P-C),0,1,.035,x),typeof v=="string"?n.film?b.film(v,w):b.tissue(v,w):v]);i.push(N(a+"presvlaka",y("up"),r(0,5,0),{skin:!0,cover:!0})),i.push(N(a+"presvlaka",y("lo"),r(0,-5,0),{skin:!0,cover:!0}))}let p=N(n.id||"krilo",i,n.ex||[0,0,0],{side:t});return p.userData.W=e,p}function jt(n){let e=_r(n),t=oo(e,n.res||.5),i=n.side??1,s=[[_g(e,t),n.mat||b.balsa()]];n.leW&&s.push([ce(t.map(o=>e.pt(e.at(o),.008,(e.F.up(.01)+e.F.lo(.01))/2)),n.leW,8),b.spruce()]);let r=[];if(n.tipCol){let o=n.tipCol[0],l=t.filter(c=>c>o).concat([o]).sort((c,u)=>c-u);r.push([lo(e,"up",l,0,1,.006),n.tipCol[1]])}let a=N(n.id||"krilo",[...s,...r],n.ex||[0,0,0],{side:i});return a.userData.W=e,a}function _h(n){let e=_r(n),t=oo(e,n.res||.6),i=n.side??1,s=n.leS??.28,r=n.k||1,a=(l,c)=>{let u=[l,...xs.filter(d=>d>l+.01&&d<c-.01),c];return Pe(t.map(d=>[...u.slice().reverse().map(h=>e.up(d,h)),...(l>0?u:u.slice(1)).map(h=>e.lo(d,h))]),{cap:!0})},o=N(n.id||"krilo",[N("napadna",[[a(0,s),n.leM||b.balsa()]],[i*.2*r,.3*r,3*r]),N("pena",[[a(s,1),n.mat||b.foam()],...n.tipCol?["up","lo"].map(l=>[lo(e,l,[n.tipCol[0],...t.filter(c=>c>n.tipCol[0])].sort((c,u)=>c-u),s,1,.008),n.tipCol[1]]):[],...n.add?.(e)||[]],[0,0,-1.2*r])],n.ex||[0,0,0],{side:i});return o.userData.W=e,o}function vs(n){let e=_r(n),t=n.side??1,i=oo(e,n.res||3),s=n.hinge||.74,r=n.k||1,a=[],o=(_,f,p)=>n.vert?[f*r,_*r,p*r]:[t*_*r,f*r,p*r],[l,c]=n.ail||[e.x0+1,e.x1-4],u=n.cols||[[0,1e9,"#e9e9e4"]],d=(_,f)=>i.filter(p=>p>_&&p<f).concat([Ws(_,e.x0),xr(f,e.x1)]).filter((p,x,y)=>y.indexOf(p)===x).sort((p,x)=>p-x),h=_=>typeof _=="string"?b.paint(_):_;for(let _ of["up","lo"]){let f=[];for(let[p,x,y,M]of u){if(p>=e.x1)continue;let T=h(_==="lo"&&M?M:y);for(let[S,v,w]of[[p,xr(x,l),1],[Ws(p,l),xr(x,c),s],[Ws(p,c),x,1]])xr(v,e.x1)-Ws(S,e.x0)>.05&&f.push([lo(e,_,d(S,v),0,w,.01),T])}a.push(N((n.pre||"")+"oplata",f,o(0,_==="up"?4:-4,0),{skin:!0}))}a.push(N((n.pre||"")+"jezgro",[[_g(e,d(e.x0,l),-.08),b.foam()],[Pe(d(l,c).map(_=>[...xs.filter(f=>f<s-.02).reverse().map(f=>e.up(_,f,-.09)),...xs.filter(f=>f&&f<s-.02).map(f=>e.lo(_,f,-.09))])),b.foam()]],o(0,0,0)));let m=n.sparS||.3;if(a.push(N((n.pre||"")+"ramenjaca",[[Pe(i.filter(_=>_<e.x1-2).map(_=>{let f=e.at(_).c,p=Fe(1.1,.4,_/e.x1)/f;return[e.up(_,m-p,-.03),e.up(_,m+p,-.03),e.lo(_,m+p,-.03),e.lo(_,m-p,-.03)]})),b.ud()]],o(0,-2,0))),c>l){let _=d(l+.1,c-.1),f=[[Pe(_.map(y=>[e.up(y,s+.012),e.up(y,.88),e.up(y,1),e.lo(y,1),e.lo(y,.88),e.lo(y,s+.012),e.pt(e.at(y),s+.004,(e.F.up(s)+e.F.lo(s))/2)])),h(n.ailC||u[0][2])]],p=Fe(l,c,.15),x=e.lo(p,s+.03);f.push([he(.16,.9,.5,x[0],x[1]-.4,x[2]),b.ply()]),a.push(N(n.ailId||"krilce",f,o(0,0,-3.5)))}let g=N(n.id||"krilo",a,n.ex||[0,0,0],{side:t});return g.userData.W=e,g}var Xs=(n,e,t,i={})=>b.label(n+e+t,(s,r,a)=>{s.clearRect(0,0,r,a);let o=r/2;s.font=`800 ${i.fs||a*.82}px Commissioner, Arial, sans-serif`,s.textBaseline="middle",s.textAlign="center";let l=s.measureText(e).width;s.save(),s.translate(o,a*.54),l>r*.96&&s.scale(r*.96/l,1),s.fillStyle=t,s.fillText(e,0,0),s.restore()},i.w||1024,i.h||192),vh=()=>b.label("flagrs",(n,e,t)=>{n.fillStyle="#fff",n.beginPath(),n.roundRect(0,0,e,t,14),n.fill();let i=9;["#c6363c","#0c4076","#ffffff"].forEach((s,r)=>{n.fillStyle=s,n.fillRect(i,i+r*(t-2*i)/3,e-2*i,(t-2*i)/3+.5)}),n.strokeStyle="rgba(0,0,0,.18)",n.strokeRect(i,i,e-2*i,t-2*i)},384,256);var Jr={};tc(Jr,{around:()=>ui,blade:()=>Gn,board:()=>qs,brushless:()=>Zi,cylX:()=>bs,cylY:()=>ys,esc:()=>Ss,gear:()=>_i,glow:()=>Df,gps:()=>Ms,helix:()=>$r,lipo:()=>bn,receiver:()=>Ei,screw:()=>Ki,servo:()=>Yt,spinner:()=>Ys,timerE:()=>co,timerM:()=>Ll,towhook:()=>Nf,vario:()=>Il,wheel:()=>si,wire:()=>hi});var{sin:ni,cos:ii,PI:Tt,max:yh,min:jb,abs:bh}=Math,pT=[Tt/2,0,0],ui=(n,e,t=0)=>Array.from({length:n},(i,s)=>e(t+s/n*2*Tt,s)),ys=(n,e,t,i=24,s)=>ae(_t(n,e,t,i,s),0,0,0,-Tt/2),bs=(n,e,t,i=24)=>ae(_t(n,e,t,i),0,0,0,0,Tt/2),Ki=(n,e,t,i=.13,s="z")=>[[_t(i,0,i*1.1,14),b.steel()],[ae(_t(i*.55,i*1.1,i*1.15,6)),b.chip()]].map(([a,o])=>[ae(a,n,e,t,s==="y"?-Tt/2:0,s==="x"?Tt/2:s==="-x"?-Tt/2:s==="-z"?Tt:0,0),o]),hi=(n,e="#b3261e",t=.055)=>[ce(yt(n,6),t,7),b.plastic(e,.4)],$r=(n,e,t,i,s=14)=>Array.from({length:i*s+1},(r,a)=>{let o=a/s*2*Tt;return[ii(o)*n,ni(o)*n,Fe(e,t,a/(i*s))]});function Df(n){let e=[];e.push(N("karter",[[Ft([[1,-1.35],[1.32,-1.3],[1.32,.55],[1.02,.85],[.82,1.25],[.78,2.55],[.72,2.6],[.5,2.6],[.5,1.2],[1.12,.5],[1.12,-1.35]],40),b.cast()],[ae(Dt(1.12,.86,0,1.35,32),0,.85,-.35,-Tt/2),b.cast()],[he(3.5,.32,1.9,0,-.02,-.4),b.cast()],[he(.5,.9,1.5,1.05,1.5,-.35),b.cast()],[he(.5,.9,1.5,-1.05,1.5,-.35),b.cast()],[ae(Dt(.52,.36,.55,1.35,20),0,0,1.6,-Tt/2),b.cast()],...[[-1.5,-.95],[1.5,-.95],[-1.5,.15],[1.5,.15]].flatMap(([l,c])=>Ki(l,.14,c,.15,"y"))],[0,-2.6,0],{skin:!0})),e.push(N("zadnjipoklopac",[[Ft([[0,-1.62],[.95,-1.6],[1.3,-1.5],[1.32,-1.36],[0,-1.36]],36),b.alu("#8f979d")],...ui(4,l=>Ki(ii(l)*1.08,ni(l)*1.08,-1.5,.1,"-z"),Tt/4).flat()],[0,0,-3.4])),e.push(N("lezaj",[[Dt(1.05,.86,.1,.5,32),b.steel()],[Dt(.62,.46,.1,.5,28),b.steel()],...ui(9,l=>[ae(new pn(.12,14,10),ii(l)*.74,ni(l)*.74,.3),b.steel()])],[0,0,2.3])),e.push(N("lezaj",[[Dt(.62,.5,2.3,2.58,28),b.steel()],[Dt(.42,.34,2.3,2.58,24),b.steel()],...ui(7,l=>[ae(new pn(.075,12,8),ii(l)*.46,ni(l)*.46,2.44),b.steel()])],[0,0,5])),e.push(N("radilica",[[_t(.45,.05,1.9,28),b.steel()],[_t(.33,1.9,4.1,24),b.steel()],[gt(ui(26,l=>[ii(l)*.98,ni(l)*.98]).filter(([l,c])=>!(c>.3&&bh(l)>.42)),.34,"xy"),b.steel()],[ae(_t(.24,-.75,-.15,20),0,.7,0),b.steel()],[ce($r(.335,3.1,4.05,9),.02,5),b.steel()]],[0,0,7]));let r=.7+1.62;e.push(N("klipnjaca",[[gt([[-.2,.7+.1],[-.13,r-.1],[.13,r-.1],[.2,.7+.1]],.22,"xy"),b.alu()],[ae(Dt(.42,.25,-.17,.17,24),0,.7,0),b.alu()],[ae(Dt(.3,.18,-.17,.17,24),0,r,0),b.alu()],[ae(Dt(.26,.24,-.18,.18,24),0,.7,0),b.brass()]].map(([l,c])=>[ae(l,0,0,-.45),c]),[-3,.5,0])),e.push(N("klip",[[ae(Ft([[0,.62],[.7,.62],[.75,.56],[.75,-.55],[.62,-.55],[.62,.42],[0,.42]],36),0,r,-.45,-Tt/2),b.alu("#aeb5ba")],[ae(bs(.175,-.66,.66),0,r,-.45),b.steel()]],[0,3.1,0])),e.push(N("cilindar",[[ae(Dt(.88,.76,0,2.35,36),0,.95,-.45,-Tt/2),b.brass()],[ae(Dt(1.12,.76,2.35,2.5,36),0,.95,-.45,-Tt/2),b.brass()],...[0,1,2].map(l=>[ae(he(.5,.28,.03),0,0,0),b.chip()]).map(([l,c],u)=>[ae(l,ni(u*2.1)*.885,1.75,-.45+ii(u*2.1)*.885,0,u*2.1),c])],[0,5.4,0])),e.push(N("hladnjak",[...Array.from({length:6},(l,c)=>[ae(Dt(1.42,.89,0,.09,40),0,2.28+c*.2,-.45,-Tt/2),b.alu("#3c4247")]),[ae(Dt(.98,.885,0,1.25,36),0,2.2,-.45,-Tt/2),b.alu("#3c4247")]],[0,7.6,0],{skin:!0})),e.push(N("glava",[[ae(Ft([[.3,0],[1.36,0],[1.42,.06],[1.42,.2],[1,.24],[1,.32],[1.36,.34],[1.36,.46],[.8,.5],[.8,.58],[1.2,.6],[1.2,.72],[.45,.8],[.45,.95],[.2,.95],[.2,.3]],40),0,3.48,-.45,-Tt/2),b.alu("#b9352a")],...ui(6,l=>Ki(ii(l)*1.12,4.22,-.45+ni(l)*1.12,.11,"y")).flat()],[0,9.6,0])),e.push(N("svecica",[[ae(Ft([[0,-.1],[.2,-.1],[.2,.3],[.34,.3],[.34,.5],[.18,.55],[.18,.72],[.1,.74],[.1,.95],[0,.98]],6),0,4.32,-.45,-Tt/2),b.brass()],[ae(_t(.12,.55,.75,16),0,4.32,-.45,-Tt/2),b.ceramic()],[ae(ce($r(.07,0,.24,5,10),.013,5),0,4.02,-.45,-Tt/2),b.steel()]],[0,12,0])),e.push(N("karburator",[[ae(Ft([[.3,0],[.46,0],[.46,.5],[.6,.8],[.6,.95],[.5,.95],[.3,.45]],28),0,1.3,1.6,-Tt/2),b.alu("#50565b")],[ae(bs(.11,-.75,1,14),0,1.62,1.6),b.brass()],[ae(bs(.2,1,1.35,18),0,1.62,1.6),b.alu("#c0392b")],[ae(bs(.07,-1.1,-.75,10),0,1.62,1.6),b.brass()]],[4,3.6,0])),e.push(N("izduv",[[ae(Pe([Ai(0,.55,.42,0,0,24,.5),Ai(.7,.5,.38,0,0,24,.6),Ai(1.5,.38,.3,.02,0,24,1),Ai(1.5,.3,.22,.02,0,24,1),Ai(0,.42,.3,0,0,24,.6)],{cap:!1}),0,1.9,-1.35,0,Tt),b.alu("#8d9499")]],[0,1.5,-5.6]));let a=n?4.7:0;n&&e.push(N("reduktor",[N("zupcanik",[[_i(.42,14,2.65,3.05),b.steel()]],[0,0,1]),N("zupcanik",ui(3,l=>[ae(_i(.46,15,2.65,3.05),ii(l)*.9,ni(l)*.9,0),b.brass()]),[0,0,2.4]),N("kuciste",[[Ft([[.7,2.5],[1.62,2.55],[1.62,3.25],[1.2,3.6],[.55,3.7],[.55,4.3],[.42,4.3],[.42,3.5],[1.45,3.15],[1.45,2.62],[.7,2.62]],44),b.alu("#6c747a")],...ui(6,l=>Ki(ii(l)*1.48,ni(l)*1.48,3.2,.09)).flat()],[0,0,4.4],{skin:!0})],[0,0,9])),e.push(N("prirubnica",[[ae(Ft([[.34,2.75],[.95,2.7],[1,2.8],[1,2.95],[.7,3.05],[.34,3.05]],36),0,0,a?1.55:0),b.alu("#d3d7da")]],[0,0,11]));let o=N("motor2t",e);return o.userData.front=a?4.6:3.05,o}var _i=(n,e,t,i)=>gt(Array.from({length:e*4},(s,r)=>{let a=r/(e*4)*2*Tt,o=r%4<2?n*1.12:n*.9;return[ii(a)*o,ni(a)*o]}),i-t,"xy",[[0,0,n*.4]]).translate(0,0,(t+i)/2);function Zi(n=2.8,e=2.6,t={}){let i=n/2,s=[],r=t.col||"#2b2f33",a=t.poles||14,o=12,l=e*.5,c=-l/2;s.push(N("nosacmotora",[[Ft([[.18*i,c-.42*i],[.5*i,c-.42*i],[.55*i,c-.2*i],[.26*i,c-.2*i],[.26*i,l/2],[.16*i,l/2]],32),b.alu("#9aa2a8")],...ui(4,d=>[ae(he(.95*i,.28*i,.14*i,.9*i,0,0,.1*i),0,0,c-.4*i,0,0,d),b.alu("#9aa2a8")],Tt/4),...ui(4,d=>Ki(ii(d)*1.22*i,ni(d)*1.22*i,c-.34*i,.1*i),Tt/4).flat()],[0,0,-2.6*i])),s.push(N("lezaj",[[Dt(.25*i,.11*i,c,c+.16*i),b.steel()],[Dt(.25*i,.11*i,l/2-.16*i,l/2),b.steel()]],[0,0,1.1*i])),s.push(N("stator",[[Dt(.4*i,.27*i,c,l/2,30),b.lam()],...ui(o,d=>[ae(he(.4*i,.1*i,l,.56*i),0,0,0,0,0,d),b.lam()]),...ui(o,d=>[ae(he(.07*i,.36*i,l,.79*i),0,0,0,0,0,d),b.lam()])],[0,0,-.6*i])),s.push(N("namotaji",ui(o,d=>[ae(ce(Array.from({length:113},(h,m)=>{let g=m/16*2*Tt,_=.12*i,f=m/112;return[Fe(.44,.72,bh(f*4%2-1))*i,Math.sign(ii(g))*bh(ii(g))**.5*_,Math.sign(ni(g))*bh(ni(g))**.5*(l/2+.05*i)]}),.035*i,6),0,0,0,0,0,d),b.copper()]),[0,0,.6*i])),s.push(N("magneti",ui(a,d=>[ae(he(.07*i,.34*i,l*.98,.9*i),0,0,0,0,0,d),b.magnet()]),[0,0,2.2*i])),s.push(N("zvono",[[Dt(i,.94*i,c-.05*i,l/2+.08*i,44),b.alu(r)],[Ft([[.12*i,l/2+.5*i],[.3*i,l/2+.5*i],[.36*i,l/2+.28*i],[.36*i,l/2+.12*i],[.12*i,l/2+.12*i]],30),b.alu(r)],...ui(7,d=>[ae(he(.72*i,.16*i,.12*i,.62*i),0,0,l/2+.16*i,0,-.12,d),b.alu(r)])],[0,0,3.6*i],{skin:!0})),s.push(N("osovina",[[_t(.11*i,c-.3*i,l/2+1.05*i,18),b.steel()],[Dt(.17*i,.11*i,c-.36*i,c-.3*i,18),b.steel()]],[0,0,5*i])),t.wires!==0&&s.push(N("kablovi",[-1,0,1].map(d=>hi([[d*.16*i,-.6*i,c-.1*i],[d*.2*i,-.95*i,c-.5*i],[d*.24*i,-.9*i,c-1.6*i]],["#1b1b1b","#c9a227","#b3261e"][d+1],.07*i)),[0,-1.4*i,-.6*i]));let u=N("emotor",s);return u.userData.front=l/2+.55*i,u}function Yt(n=1,e=1){let t=N("servo",[N("kucisteserva",[[he(2.2,1.6,1.1,0,0,0,.08),b.plastic("#20252b",.35)],[he(3,.16,1.1,0,.35,0,.05),b.plastic("#20252b",.35)],[he(2.21,.7,.9,0,-.25,.11),b.label("servo",(i,s,r)=>{i.fillStyle="#e6e9ea",i.fillRect(0,0,s,r),i.fillStyle="#c33",i.fillRect(0,0,s,26),i.fillStyle="#222",i.font="700 40px Arial",i.fillText("DIGITAL 5 g",12,76),i.font="24px Arial",i.fillText("4.8 – 6.0 V",12,110)})],...Ki(-1.32,.44,0,.1,"y"),...Ki(1.32,.44,0,.1,"y")],[0,0,0],{skin:!0}),N("motorserva",[[ae(ys(.42,-.7,.35),-.55,0,0),b.alu()],[ae(ys(.14,.35,.55,12),-.55,0,0),b.brass()]],[-2,-1.2,0]),N("zupcanik",[[ae(ae(_i(.5,26,0,.1),0,0,0,-Tt/2),-.1,.6,0),b.brass()],[ae(ae(_i(.42,22,0,.1),0,0,0,-Tt/2),.45,.72,0),b.steel()],[ae(ae(_i(.18,10,0,.26),0,0,0,-Tt/2),-.1,.72,0),b.steel()]],[0,1.6,0]),N("elektronikaserva",[[he(1.2,.1,.9,.35,-.62,0),b.pcb()],[he(.4,.1,.4,.3,-.52,0),b.chip()]],[1.6,-1.4,0]),N("poluga",[[ae(ys(.32,.8,1),.45,0,0),b.plastic("#f2f2ee")],...e?[[ae(ys(.13,.98,1.12,10),.45,0,0),b.steel()],[he(.28,.1,1.5,.45,.98,.65,.1),b.plastic("#f2f2ee")]]:[]],[0,2.8,0]),N("kablovi",[hi([[-1.1,-.5,-.1],[-1.9,-.7,-.1],[-2.6,-.4,-.5]],"#3a2417"),hi([[-1.1,-.5,0],[-1.9,-.7,0],[-2.6,-.4,-.4]],"#b3261e"),hi([[-1.1,-.5,.1],[-1.9,-.7,.1],[-2.6,-.4,-.3]],"#d88a1f")],[-1.6,0,0])]);return t.scale.setScalar(n),t}function bn(n,e,t,i,s={}){return N("baterija",[[he(n,e,t,0,0,0,jb(n,e)*.22),b.plastic(s.c||"#2d3238",.3)],[he(n*.99,.012,t*.8,0,e/2+.008),b.label("lipo"+i,(a,o,l)=>{a.fillStyle="#ffc81e",a.fillRect(0,0,o,l),a.fillStyle="#12211f",a.font="800 54px Arial",a.fillText("LiPo",14,58),a.font="600 30px Arial",a.fillText(i,14,104)})],hi([[-.1*n,e*.1,t/2],[-.12*n,e*.4,t/2+.5*e+.4],[-.1*n,e*.2,t/2+e+.9]],"#b3261e",s.r||.06),hi([[.1*n,e*.1,t/2],[.12*n,e*.4,t/2+.5*e+.4],[.1*n,e*.2,t/2+e+.9]],"#17181a",s.r||.06),[he(yh(.3,.3*n),yh(.22,.2*n),yh(.4,.3*n),0,e*.2,t/2+e+1),b.plastic("#e8b820")]])}var qs=(n,e,t,i)=>[[he(n,.09,e),b.pcb(t)],...Array.from({length:i},(s,r)=>{let a=.12+Bt()*.16*n,o=.12+Bt()*.12*e;return[he(a,.08,o,(Bt()-.5)*(n-a-.1),.08,(Bt()-.5)*(e-o-.1)),Bt()<.55?b.chip():Bt()<.5?b.ceramic():b.gold()]}),[he(n*.34,.11,n*.34,0,.09,e*.06),b.chip()]],co=()=>N("tajmer",[...qs(1.5,3.4,"#12543c",16),[he(1.2,.32,.35,0,.2,-1.45),b.plastic("#f0efe9")],...[-.4,-.13,.13,.4].map(n=>[he(.05,.05,.3,n,.2,-1.7),b.gold()]),[he(.35,.18,.35,.42,.13,1.3),b.steel()],[ae(ys(.09,.2,.3,12),.42,0,1.3),b.plastic("#c0392b")],[ae(new pn(.09,12,8),-.45,.14,1.35),b.led("#ff5a36")]]),Ms=()=>N("gps",[...qs(1.7,2.8,"#1a3b6b",12),[he(1.2,.32,1.2,0,.24,.55),b.ceramic()],[he(.95,.02,.95,0,.41,.55),b.gold()],[ae(ys(.05,.4,.44,10),.1,0,.6),b.steel()],[ce(yt([[.5,.1,-1.3],[.7,.5,-2.6],[.6,.5,-6]],8),.03,6),b.plastic("#17181a")]]),Ei=()=>N("prijemnik",[[he(1.7,.7,2.7,0,0,0,.1),b.plastic("#2b3036",.35)],[he(1.4,.01,1.7,0,.357,-.2),b.label("rx",(n,e,t)=>{n.fillStyle="#e9ecec",n.fillRect(0,0,e,t),n.fillStyle="#114b4a",n.font="800 50px Arial",n.fillText("2.4 GHz",16,60),n.font="600 26px Arial",n.fillText("RX · 6 CH",16,100)})],...[-.55,-.27,0,.27,.55].flatMap(n=>[0,.16].map(e=>[he(.05,.05,.3,n,e-.08,-1.45),b.gold()])),hi([[.5,.1,1.35],[1,.3,2.6],[1.1,.3,4.6]],"#6b6f73",.035),hi([[-.5,.1,1.35],[-1,.5,2.4],[-1,1.6,3.4]],"#6b6f73",.035)]),Ss=(n=1)=>Ae(N("regulator",[[he(2.2,.75,4.2,0,0,0,.2),b.film("#b3261e",.8)],...qs(1.8,3.6,"#1b1d20",14),[he(1.4,.28,1.5,0,.32,.3),b.alu("#555c61")],...[-.5,0,.5].map(e=>hi([[e,0,2],[e,.1,2.8],[e*1.2,0,3.8]],"#1b1b1b",.09)),hi([[-.45,0,-2],[-.45,.1,-2.8],[-.4,0,-3.8]],"#b3261e",.11),hi([[.45,0,-2],[.45,.1,-2.8],[.4,0,-3.8]],"#17181a",.11)]),0,0,0,0,0,0,n),Il=()=>N("vario",[...qs(1.2,1.9,"#4c1d5c",9),[he(.5,.16,.5,0,.12,.5),b.steel()],[ae(ys(.05,.2,.22,10),.1,0,.5),b.chip()]]),Ll=()=>N("tajmermeh",[N("plocatajmera",[[gt([[-1.4,-1.1],[1.4,-1.1],[1.4,1.1],[-1.4,1.1]],.1,"zy"),b.alu()],...[[-1.15,.85],[1.15,.85],[-1.15,-.85],[1.15,-.85]].flatMap(([n,e])=>Ki(.05,e,n,.12,"x"))],[0,0,0]),N("zupcanik",[[ae(ae(_i(.55,30,0,.08),0,0,0,0,Tt/2),-.3,.2,.3),b.brass()],[ae(ae(_i(.3,16,0,.08),0,0,0,0,Tt/2),-.4,-.45,-.2),b.brass()],[ae(ae(_i(.4,22,0,.08),0,0,0,0,Tt/2),-.5,.3,-.65),b.brass()]],[-1.6,0,0]),N("opruga",[[ae(ae(ce(Array.from({length:90},(n,e)=>{let t=e*.28,i=.12+e*.0065;return[ii(t)*i,ni(t)*i,0]}),.02,5),0,0,0,0,Tt/2),-.7,.2,.3),b.steel()]],[-3,0,0]),N("kotac",[[ae(ae(Ft([[0,0],[.85,0],[.85,.08],[.55,.08],[.55,.16],[.85,.16],[.85,.24],[0,.24]],40),0,0,0,0,Tt/2),.1,.1,.2),b.alu("#c7a23c")],[ae(bs(.14,.3,.5,12),0,.1,.2),b.steel()],[ce(yt([[.2,.1,1],[.2,.4,1.6],[.2,.3,2.4]],6),.02,5),b.plastic("#f3f3ee")]],[1.8,0,0])]),Nf=()=>N("kuka",[N("telokuke",[[he(.5,.7,2.6,0,.1,0,.08),b.alu("#aab1b6")],[he(.52,.16,1.5,0,-.05,-.1),b.chip()],...Ki(.25,.3,1,.1,"x"),...Ki(.25,.3,-1,.1,"x")],[0,1.4,0]),N("klizac",[[he(.26,.4,1,0,-.15,.15),b.steel()],[ce(yt([[0,-.2,.5],[0,-.65,.55],[0,-.95,.3],[0,-.9,-.02],[0,-.7,-.05]],8),.07,10),b.steel()]],[0,-1.4,.6]),N("opruga",[[ae(ce($r(.13,-1.05,-.3,9),.022,6),0,.1,0),b.steel()]],[0,0,-1.8]),N("osigurac",[[gt([[-.3,-.5],[.25,-.35],[.3,.1],[-.2,.15]],.1,"zy").translate(.18,-.4,.1),b.steel()],[ae(bs(.06,-.3,.32,10),0,-.05,-.1),b.steel()]],[1.4,-.4,0])]);function Gn(n,e,t,i,s={}){let r=s.r0??.12*n,a=[];for(let o=0;o<=16;o++){let l=o/16,c=Fe(r,n,l),u=e*(s.shape?s.shape(l):(.38+2.2*l*(1-l)**.62)*(l>.92?Math.sqrt(1-((l-.92)/.083)**2)||.05:1)*.92),d=Math.atan2(t,2*Tt*yh(c,.15*n)),h=u*Fe(.16,.06,l),m=10,g=[];for(let _=0;_<=m;_++){let f=_/m;g.push([(.5-f)*u,h*1.5*Math.sin(Math.min(1,f*1.35)*Tt*(f<.74?1:.9999))*(1-f*.35)*.7+.015])}for(let _=m-1;_>0;_--)g.push([(.5-_/m)*u,-.01]);a.push(g.map(([_,f])=>[_*ii(d)-f*ni(d),c,_*-ni(d)*-1*(s.rev?-1:1)+f*ii(d)]))}return[Pe(a),i]}var Ys=(n,e,t="#cf2f14",i=0)=>N("kapaprop",[[ae(Ft([[0,e],[n*.18,e*.985],[n*.45,e*.85],[n*.75,e*.55],[n*.95,e*.2],[n,0],[0,0]],40),0,0,i),b.paint(t)]],[0,0,e*2.4],{skin:!0});function si(n,e,t="#e8e8e2",i={}){return N("tocak",[[ae(Ft([[n*.62,-e*.42],[n*.8,-e*.5],[n*.95,-e*.36],[n,0],[n*.95,e*.36],[n*.8,e*.5],[n*.62,e*.42]],40),0,0,0,0,Tt/2),b.rubber()],[ae(Ft([[0,-e*.3],[n*.2,-e*.42],[n*.24,-e*.28],[n*.62,-e*.36],[n*.64,e*.36],[n*.24,e*.28],[n*.2,e*.42],[0,e*.3]],32),0,0,0,0,Tt/2),i.spokes?b.alu():b.paint(t)],[bs(n*.07,-e*.8,e*.8,12),b.steel()]])}var{sin:On,cos:di,PI:et,min:yT,max:Sg,abs:vg}=Math,{around:bT,cylX:Qr,cylY:Fn,wire:Uf,screw:wg}=Jr,qf=Ot(.055,.4,.075),Qb=Ot(.05,.42,.045),Hn=Ot(0,.4,.08),Nl=Ot(.028,.4,.11),eM=Ot(.025,.42,.06),Xf=Ot(0,.4,.035),Ul=Ot(.02,.38,.13),Ff=Ot(.022,.4,.07),Xt=(n,e,t=[34,14,0])=>[1,-1].map(i=>n({...e,side:i,ex:[i*t[0],t[1],t[2]]})),tM=[["#6a2f92","#e6dc3c","#6a2f92","#e6dc3c"],["#d3281a","#27984a","#17191b","#d3281a"],["#ff7a1e","#f4f4f0","#f4f4f0","#ff7a1e"],["#f4f4f0","#ffb52e","#ffb52e","#f4f4f0"]],Ts=null,Tg=(n,e)=>{Ts=tM[e];try{return n()}finally{Ts=null}},Vn=(...n)=>{if(Ts){let i=n[0][0],s=Sg(.8,n[0][2]||1),r=Ts;n=[[i,r[0],s],[i*1.34,r[1],s],[300,r[2],s]]}let e=[],t=-1;for(let[i,s,r]of n)e.push([t,i,s,r]),t=i;return e},an=(n,e={})=>{let t=new Et;return n.flat(3).filter(Boolean).forEach(i=>t.add(i)),t.userData={root:!0,...e},t},Ag=(n,e,t=.55,i=3)=>N("olovo",[[_t(t,n-i/2,n+i/2,24),b.alu("#6d747a")]].map(([s,r])=>[ae(s,0,e),r]),[0,-3,14]),Wn=(n,e,t=[0,0,0],i={})=>N(i.id||"trup",[[ei(n,36,5),e],...i.add||[]],t,{skin:!0}),vr=(n,e,t,i,s,r,a,o=[0,0,-16],l="repnacev")=>N(l,[[Pe(Array.from({length:9},(c,u)=>Ai(Fe(n,e,u/8),Fe(t,i,u/8),Fe(t,i,u/8),Fe(s,r,u/8),0,22))),a],...[.02,.97].map(c=>[Dt(Fe(t,i,c)+.03,Fe(t,i,c)-.05,Fe(n,e,c)-.5,Fe(n,e,c)+.5).translate(0,Fe(s,r,c),0),b.alu()])],o);function Fl(n){let e=n.z,t=n.y,i=Ut([[0,t+.35,e,n.c],[n.s,t+.35+(n.dih||0),e-n.c*.12,n.c*.78]],n.c*.5),s={st:i,foil:eM,gap:n.gap||3.2,ribT:.1,pre:"s_",id:"horizontalacpola",le:.22,te:.13,leM:n.leM,teM:n.teM,sag:.035,cover:[[-1,99,n.col,n.op]],film:n.film,holes:!1,spars:[[.32,.3,.12,n.sp||"spruce","both"]],dbox:n.dbox,k:.6,caps:n.caps},r=N("horizontalac",[...Xt(Rn,s,[6,0,0]),N("lezistestaba",[[he(1.5,.3,3.6,0,t+.06,e-n.c*.4,.1),b.ply()],...wg(0,t+.25,e-1,.12,"y")],[0,-3,0]),n.dt!==0&&N("dtkonac",[[ce(yt([[0,t+.5,e-n.c*.95],[.2,t+1.3,e-n.c*.5],[0,t+.6,e+3]],8),.018,5),b.plastic("#e8e4d8")],[ce($r(.12,e-n.c-.2,e-n.c+1.6,9).map(f=>[f[0],f[1]+t-.2,f[2]]),.02,5),b.steel()]],[0,3,-5])],n.exS||[0,11,-26]),a=n.vz??e+13,o=n.vh||8.5,l=n.vc||7,c={vert:!0,foil:Xf,pre:"v_",id:"peraja",k:.6},u=[[t+.1,0,a,l],[t+o*.7,0,a-l*.28,l*.72],[t+o,0,a-l*.5,l*.42]],d=n.finSolid?jt({...c,st:u,mat:n.finM||b.balsa(),ex:[0,0,0]}):Rn({...c,st:u,gap:2.3,ribT:.1,le:.2,te:.3,spars:[[.45,.25,.1,"spruce","both"]],cover:[[-99,99,n.fcol||n.col,n.op]],film:n.film,sag:.02}),h=o*.72,m=a-l*.97,g=N("kormilo",[[gt([[m,t+.06],[m,t+h*.82],[m-l*.32,t+h*.8],[m-l*.42,t+.06]],.16,"zy"),b.balsa()],[Fn(.03,t+.3,t+h*.8,8).translate(0,0,m+.05),b.steel()],[he(1.2,.1,.4,.4,t+1,m-.5),b.ply()],[ce(yt([[.9,t+1,m-.5],[.7,t+.6,m+8],[.5,t+.4,m+26]],6),.015,5),b.plastic("#e8e4d8")]],[0,0,-5]),_=[Pe([[-.44,.3,1.03],[-.24,.27,1.02],[-.08,.2,1],[.12,.13,.98],[.34,.07,.95]].map(([f,p,x])=>Array.from({length:24},(y,M)=>{let T=M/24*2*et,S=.5-.5*di(T);return[On(T)*p,t+f,a+.15-l*(1.03-x)-l*x*.97*S]}))),n.finM||b.balsa()];return[r,N("vertikalac",[_,d,g],n.exV||[0,17,-9])]}var nM=(n,e)=>{let t=n.userData.W,i=e.userData.W,s="#ffffff";n.add(N("natpis",[],[0,6,0],{skin:!0,cover:!0})),n.children.at(-1).add(_s(t,22,57,.32,.74,Xs("ak","AK SOMBOR",s,{w:1200,h:200}),{d:.1})),e.add(N("natpis",[],[0,6,0],{skin:!0,cover:!0})),e.children.at(-1).add(_s(i,24,50,.32,.74,Xs("sr","SERBIA",s,{w:900,h:200}),{d:.1,rev:!0}),_s(i,52,60,.3,.76,vh(),{d:.1,rev:!0}))};function uo(n){Ts&&(n={...n,marks:!1,tail:{...n.tail,col:Ts[3],fcol:Ts[0]}});let e=n.w,t=e.span/2,i=e.inner,s=e.dy,r=[[0,0,0,e.c],[i,s[0],0,e.c*(e.ti||1)],[t,s[1],-e.c*(e.sw||.16),e.ct]],a=-(n.podH||2.3),o=n.nose,l=n.elec,c={st:Ut(r,e.c*(e.rt||.5)),foil:e.foil||qf,gap:e.gap||3.6,ribT:e.ribT||.15,holes:e.holes,geo:e.geo,caps:e.caps,spars:e.spars,noWeb:e.noWeb,webM:e.webM,dbox:e.dbox,le:e.le||.3,te:e.te||.15,leM:e.leM,teM:e.teM,cover:e.cover,film:e.film,breaks:[i],sag:e.sag},[u,d]=Xt(Rn,c,[30,12,0]);n.marks&&nM(d,u),e.flap&&[u,d].forEach((S,v)=>S.add(N("zakrilce",[[Pe([1,i*.5,i-.5].map(w=>{let P=S.userData.W;return[P.up(w,.72,.06),P.up(w,.86,.07),P.up(w,.995,.04),P.lo(w,.995,.04),P.lo(w,.86,.05),P.lo(w,.72,.04)]})),b.carbon()],[Qr(.05,2,i-2,8).translate((v?-1:1)*0-(v?i:0),1,-e.c*.72),b.steel()]],[0,4,-5])));let h=n.sec||[[o,.12,.12,a],[o-1.2,.85,.95,a],[o-6,1.25,1.5,a],[4,1.3,1.75,a],[-e.c*.7,1.15,1.6,a],[-e.c-5,.72,.8,a]],m=[];l?m.push(Ae(co(),0,a+.1,o-14,0,0,et/2),Ae(bn(1.5,1.3,3.4,"1S 250 mAh"),0,a,o-8.4),Ae(Yt(.62),0,a-.1,-4,0,et/2,0),Ae(Yt(.62),0,a-.1,-8,0,et/2,0),Ae(Ms(),.1,a+.3,o-19.5,0,0,0,.75),N("kablovi",[Uf([[.3,a-.6,o-10],[.7,a-.8,6],[.3,a-.7,-3]],"#b3261e",.045),Uf([[.2,a-.7,o-10],[.5,a-1,6],[.2,a-.8,-7]],"#d88a1f",.045),Uf([[-.3,a-.7,o-11],[-.6,a-.9,5],[-.2,a-.8,-4]],"#17181a",.045)],[0,-6,0])):m.push(Ae(Ll(),1.25,a+.1,o-13)),m.forEach((S,v)=>{S.userData.ex=De((v%2?1:-1)*(6+v*1.5),-9-v*1.6,4-v*2)});let g=Ae(Nf(),0,a-(h[3][2]||1.7)-.1,-e.c*.5);g.userData.ex=De(0,-14,2);let _=N("leziste",[[gt([[1,a+1.2],[.4,-.05+e.c*.008],[-e.c*.5,e.c*.02],[-e.c*.96,0],[-e.c-.5,a+1]],1.2,"zy",[],.12),n.podM||b.carbon()]],[0,5,0],{skin:!0}),f=N("spoj",[[ce([[-9,.55+s[0]/i*9,-e.c*.3],[0,.5,-e.c*.3],[9,.55+s[0]/i*9,-e.c*.3]],.2,12),l?b.ud():b.steel()],[ce([[-4,.45,-e.c*.7],[4,.45,-e.c*.7]],.1,10),b.steel()]],[0,9,0]),p=N("nos",[[ei([[o+.05,.13,.13,a],[o-1.2,.9,1,a],[o-3,1.08,1.25,a]],28,5),n.noseM||b.plastic("#cf2f14",.3)]],[0,0,22],{skin:!0}),x=-e.c-4,y=-(n.tail.z0||92),M=a,T=a+(n.rise||.9);return an([u,d,f,Wn(h,n.podM||b.carbon(),[0,-2,6]),p,_,Ag(o-3.8,a),m,g,vr(x,y,.72,.42,M,T,n.boomM||b.ud()),Fl({...n.tail,y:T+.35})])}var nn={F1A:[()=>uo({nose:30,marks:!0,w:{span:226,inner:72,dy:[3.4,15],c:14.6,ct:9.4,ti:.97,rt:.55,gap:4,holes:!0,geo:!1,spars:[[.3,.5,.25,"spruce","both"],[.62,.3,.18,"spruce","lo"]],le:.42,te:.17,cover:Vn([72,"#e0341a",.78],[104,"#ffc21a",.8],[200,"#e0341a",.8])},podM:b.balsaD(),noseM:b.spruce(),boomM:b.spruce(),tail:{z:-78,s:23,c:9.6,col:"#ffc21a",fcol:"#e0341a"}}),()=>uo({nose:27,elec:!0,w:{span:236,inner:78,dy:[3.2,15.5],c:13.4,ct:8,rt:.6,gap:3.4,caps:!0,foil:qf,spars:[[.27,.9,.06,"ud","both"]],dbox:[.3,"carbon"],le:.2,te:.13,leM:b.ud(),teM:b.ud(),film:!0,cover:Vn([78,"#f0f2ee",.5],[110,"#d3281a",.62],[200,"#1f4f9c",.62]),sag:.03},tail:{z:-80,s:22,c:8.6,col:"#f0f2ee",op:.5,film:!0,leM:b.ud(),teM:b.ud(),sp:"ud",caps:!0,finSolid:!0,finM:b.carbon(),vh:7.5,vc:6},boomM:b.paint("#eceeec")}),()=>uo({nose:27,elec:!0,w:{flap:!0,span:224,inner:76,dy:[3,14.5],c:13,ct:8.4,rt:.4,gap:3.2,caps:!0,foil:Qb,spars:[[.27,.9,.06,"ud","both"]],dbox:[.34,"carbon"],le:.2,te:.13,leM:b.ud(),teM:b.ud(),film:!0,cover:Vn([76,"#ffc81e",.6],[200,"#17191b",.72]),sag:.03},tail:{z:-80,s:21,c:8.4,col:"#ffc81e",op:.6,film:!0,leM:b.ud(),teM:b.ud(),sp:"ud",caps:!0,finSolid:!0,finM:b.carbon(),vh:7.5,vc:6},boomM:b.ud()})],F1H:[()=>uo({nose:24,podH:2,w:{span:150,inner:48,dy:[2.4,10.5],c:12,ct:8.6,rt:.5,gap:4.2,foil:Nl,noWeb:!0,spars:[[.32,.5,.22,"spruce","both"]],le:.42,te:.2,cover:Vn([48,"#f3efe4",.8],[200,"#2563a8",.78])},podM:b.spruce(),boomM:b.spruce(),noseM:b.spruce(),tail:{z0:72,z:-60,s:18,c:8.4,col:"#2563a8",vz:-48,vh:7.5}}),()=>uo({nose:22,podH:2.1,w:{span:166,inner:54,dy:[2.4,11.5],c:11,ct:7.4,rt:.6,gap:3.4,holes:!0,geo:!0,spars:[[.3,.4,.2,"spruce","both"]],le:.34,te:.16,cover:Vn([54,"#2f8f4e",.76],[82,"#f3efe4",.8],[200,"#2f8f4e",.78])},podM:b.balsaD(),boomM:b.ud(),tail:{z0:74,z:-62,s:18,c:7.6,col:"#f3efe4",fcol:"#2f8f4e",vz:-50,vh:7}}),()=>uo({nose:20,podH:2.1,elec:!0,w:{span:176,inner:58,dy:[2.4,12],c:10,ct:6.2,rt:.6,gap:3,caps:!0,spars:[[.27,.7,.06,"ud","both"]],dbox:[.3,"kevlar"],le:.18,te:.13,leM:b.ud(),teM:b.ud(),film:!0,cover:Vn([58,"#ff6a3d",.6],[200,"#f3f4f0",.55]),sag:.02},sec:[[20,.1,.1,-2.1],[18.8,.85,.9,-2.1],[13,1.2,1.35,-2.1],[3,1.2,1.5,-2.1],[-7,1.05,1.4,-2.1],[-15,.72,.78,-2.1]],boomM:b.ud(),tail:{z0:72,z:-61,s:17,c:6.8,col:"#ff6a3d",op:.6,film:!0,leM:b.ud(),teM:b.ud(),sp:"ud",caps:!0,finSolid:!0,finM:b.carbon(),vz:-50,vh:6.4,vc:5.2}})]};function Of(n){Ts&&(n={...n,tail:{...n.tail,col:Ts[3],fcol:Ts[0]}});let e=n.w,t=e.span/2,i=n.pyl,s=1.75,r=27,a=-13,o=-i-s,[l,c]=Xt(Rn,{st:Ut([[0,0,0,e.c],[e.inner,e.dy[0],0,e.c],[t,e.dy[1],-e.c*.2,e.ct]],e.c*.6),foil:qf,gap:e.gap||3,ribT:.12,caps:e.caps,holes:e.holes,geo:e.geo,spars:e.spars,dbox:e.dbox,le:e.le||.26,te:.14,leM:e.leM,teM:e.teM,film:e.film,cover:e.cover,sag:.03,breaks:[e.inner]},[28,12,0]),u=N("glavaelise",[N("telogl",[[Ft([[.35,r+1.2],[1.5,r+1.2],[1.78,r+.6],[1.78,r],[1.5,r-.4],[.35,r-.4]],36),b.alu("#868e94")],[_t(.16,r-2.6,r+3.6,14),b.steel()]],[0,0,0]),N("lezaj",[[Dt(.5,.18,r-.3,r+.1),b.steel()]],[0,0,-3]),N("opruga",[[ce($r(.36,r+1.3,r+2.4,5),.05,8),b.steel()]],[0,0,3]),N("klackalica",[[he(2.6,.5,.7,0,0,r+2.8,.1),b.alu()],...[1,-1].map(p=>[ae(Qr(.17,.9,3.2,14),0,0,r+2.8,0,p<0?et:0),b.steel()])],[0,0,6]),N("kukagume",[[ce(yt([[0,0,r-2.5],[0,.35,r-3],[0,.4,r-3.6],[0,0,r-3.9],[0,-.3,r-3.4]],6),.1,8),b.steel()]],[0,0,-5])],[0,0,20]),d=n.prop/2,h=N("krakelise",[Gn(d,5,d*2.6,n.propM||b.carbon())],[0,0,0]),m=[0,et].map((p,x)=>{let y=N("krakelise",[Gn(d,5,d*2.6,n.propM||b.carbon(),{r0:3})],[0,0,27]);return y.rotation.z=p+et/2,y.position.z=r+2.8,y}),g=[];for(let p=0;p<14;p++){let x=p/14*2*et;g.push([ce(Array.from({length:80},(y,M)=>{let T=M/79,S=x+T*et*13,v=.74*Math.min(1,On(T*et)*5+.22)+.1*On(T*46+p);return[di(S)*v,On(S)*v,Fe(r-3.4,a+1.6,T)]}),.15,6),b.latex()])}let _=p=>(p.position.y=o,p),f=[[r-.4,s,s],[0,s,s],[a,s,s],[a-8,.85,.85]].map(p=>[...p,0]);return an([l,c,N("spoj",[[ce([[-8,.5+e.dy[0]/e.inner*8,-e.c*.3],[0,.45,-e.c*.3],[8,.5+e.dy[0]/e.inner*8,-e.c*.3]],.17,12),b.ud()]],[0,9,0]),N("pilon",[[gt([[4,-i-.6],[1,-.1],[-e.c*.5,e.c*.02],[-e.c,0],[-e.c-3,-i-.6]],1,"zy",[],.2),n.podM||b.carbon()],[gt([[.8,-.1],[-e.c*.5,e.c*.025],[-e.c*1.02,.02],[-e.c,-.45],[.8,-.5]],2.2,"zy",[],.08),b.balsaD()]],[0,6,0],{skin:!0}),_(Wn(f,n.tubeM||b.kevlar(),[0,-2,0],{id:"cevmotora"})),_(N("gumenimotor",g,[0,-13,0])),_(u),...m.map(_),_(N("zadnjacivija",[[Qr(.22,-2,2,14).translate(0,0,a+1.4),b.alu()],[Qr(.5,-.5,.5,18).translate(0,0,a+1.4),b.plastic("#f2f2ee")]],[0,-8,-5])),(()=>{let p=Ae(n.elec?co():Ll(),n.elec?0:1,-i*.55,1.5-e.c*.55,0,0,n.elec?et/2:0,(n.elec,.8));return p.userData.ex=De(15,0,0),p})(),n.elec&&(()=>{let p=Ae(bn(1,.9,2,"1S 120 mAh"),0,o,a-3);return p.userData.ex=De(-9,-8,-4),p})(),vr(a-7,-84,.85,.4,o,o+1,b.ud(),[0,0,-14]),Fl({z:-72,y:o+1.4,s:19,c:7.6,vz:-61,vh:8,vc:5.6,...n.tail})],{spin:!0})}nn.F1B=[()=>Of({prop:58,pyl:3.4,propM:b.balsaD(),podM:b.balsaD(),tubeM:b.balsaD(),w:{span:146,inner:48,dy:[2.6,11],c:11.8,ct:8.6,holes:!0,spars:[[.3,.4,.22,"spruce","both"],[.6,.25,.16,"spruce","up"]],le:.36,cover:Vn([48,"#f4ecd2",.8],[200,"#c92a1c",.78])},tail:{col:"#f4ecd2",fcol:"#c92a1c"}}),()=>Of({prop:62,pyl:3.6,elec:!0,w:{span:160,inner:52,dy:[2.5,11.5],c:10.6,ct:7,caps:!0,spars:[[.27,.8,.06,"ud","both"]],dbox:[.3,"carbon"],leM:b.ud(),teM:b.ud(),le:.16,film:!0,cover:Vn([52,"#eef0ec",.5],[200,"#e5531f",.62])},tail:{col:"#eef0ec",op:.5,film:!0,leM:b.ud(),teM:b.ud(),sp:"ud",caps:!0,finSolid:!0,finM:b.carbon()}}),()=>Of({prop:64,pyl:3.6,elec:!0,tubeM:b.alu("#dfe3e5"),w:{span:176,inner:58,dy:[2.5,12.5],c:9.4,ct:5.8,caps:!0,gap:2.8,spars:[[.27,.8,.06,"ud","both"]],dbox:[.34,"kevlar"],leM:b.ud(),teM:b.ud(),le:.16,film:!0,cover:Vn([58,"#1f7f5c",.6],[200,"#f2f3ee",.52])},tail:{col:"#1f7f5c",op:.6,film:!0,leM:b.ud(),teM:b.ud(),sp:"ud",caps:!0,finSolid:!0,finM:b.carbon()}})];function Bf(n){let e=n.w,t=e.span/2,i=5.2,s=-i-1.4,r=22,[a,o]=Xt(n.sheet?vs:Rn,n.sheet?{st:n.fold?[[0,0,0,e.c],[e.inner,e.dy[0],0,e.c]]:Ut([[0,0,0,e.c],[e.inner,e.dy[0],0,e.c],[t,e.dy[1],-e.c*.2,e.ct]],e.c*.5),foil:Ff,cols:e.cols,hinge:.76,ail:e.flap?[2,e.inner-1]:[0,0],ailId:"zakrilce",sparS:.32}:{st:Ut([[0,0,0,e.c],[e.inner,e.dy[0],0,e.c],[t,e.dy[1],-e.c*.2,e.ct]],e.c*.5),foil:Ff,gap:3,ribT:.15,dbox:e.dbox,caps:e.caps,spars:e.spars,le:.3,te:.16,leM:e.leM,teM:e.teM,film:e.film,cover:e.cover,sag:.03,breaks:[e.inner]},[30,13,0]);n.fold&&[a,o].forEach((y,M)=>{let T=M?-1:1,S=t-e.inner,v=Math.atan2(e.dy[0],e.inner),w=Math.atan2(e.dy[1]-e.dy[0],S),P=vs({side:T,id:"krilokraj",st:Ut([[0,0,0,e.c],[S,e.dy[1]-e.dy[0],-e.c*.16,e.ct]],e.c*.5),foil:Ff,cols:e.cols2,ail:[0,0],sparS:.32,ex:[T*14,3,0]});P.position.set(T*e.inner,e.dy[0],0),P.userData.fold={a:T*(v-et-w),y:-.42},y.add(P)}),n.fold&&[a,o].forEach((y,M)=>y.add(N("sarka",[[he(.7,.5,e.c*.5,(M?-1:1)*e.inner,e.dy[0]+e.c*.06,-e.c*.4,.1),b.alu()],...[-.2,.2].map(T=>[_t(.12,-e.c*.4+T*e.c-.8,-e.c*.4+T*e.c+.8,12).translate((M?-1:1)*e.inner,e.dy[0]+e.c*.08,0),b.steel()])],[0,4,0])));let l=Ae(Df(n.gear),0,s,r);l.userData.ex=De(0,0,14);let c=r+l.userData.front,u=n.prop/2,d=N("nosacelise",[[he(2.6,.8,.9,0,s,c+.3,.2),b.alu()],...[1,-1].map(y=>[_t(.13,c-.3,c+.95,12).translate(y*.95,s,0),b.steel()]),[_t(.33,c-.3,c+1.3,6).translate(0,s,0),b.steel()]],[0,0,24]),h=n.single?1:2,m=Array.from({length:h},(y,M)=>{let T=N("krakelise",[Gn(u,n.gear?2.5:2,n.gear?13:8,b.carbon(),{r0:.9})],[0,0,26]);return T.rotation.z=M*et+et/2,T.position.set(0,s,c+.3),T});n.single&&m.push(N("protivteg",[[ae(_t(.42,-.5,.5,20),2.6,s,c+.3),b.brass()],[he(2.2,.4,.4,1.5,s,c+.3),b.steel()]],[0,0,26]));let g=Ys(1.05,2.4,n.col,c+.85);g.position.y=s,g.userData.ex=De(0,0,34);let _=[[r-1.7,1.35,1.35,s],[r-5,1.45,1.5,s],[6,1.4,1.5,s],[-e.c,1.1,1.2,s],[-e.c-9,.8,.85,s]],f=Ae(co(),0,s+.1,5,0,0,et/2),p=Ae(bn(1.3,1.1,3,"1S 250 mAh"),0,s-.1,-.5),x=Ae(Yt(.62),0,s,-6,0,et/2);return[f,p,x].forEach((y,M)=>{y.userData.ex=De([-11,11,-9][M],-9,[3,0,-4][M])}),an([a,o,N("pilon",[[gt([[5,s+1],[1.2,-.05],[-e.c*.5,e.c*.02],[-e.c,0],[-e.c-3,s+.8]],1,"zy",[],.25),b.carbon()]],[0,6,0],{skin:!0}),N("spoj",[[ce([[-9,.5+e.dy[0]/e.inner*9,-e.c*.33],[0,.45,-e.c*.33],[9,.5+e.dy[0]/e.inner*9,-e.c*.33]],.22,12),b.ud()]],[0,9,0]),Wn(_,n.podM||b.carbon(),[0,-2,0]),N("nosacmotora",[[he(3.6,.5,4.4,0,s-.5,r-2.4,.12),b.alu("#a5acb1")],[he(.5,.9,4.6,1.5,s-.1,r-3.4),b.alu("#a5acb1")],[he(.5,.9,4.6,-1.5,s-.1,r-3.4),b.alu("#a5acb1")]],[0,-7,5]),l,d,m,g,N("rezervoar",[[ei([[r-6,.2,.3,s+.1],[r-6.4,.8,.95,s+.1],[r-10.4,.8,.95,s+.1],[r-10.8,.2,.3,s+.1]],24,4),b.glass("#f0e9d2",.5)],[ei([[r-6.5,.5,.5,s-.15],[r-7,.72,.6,s-.15],[r-10,.72,.6,s-.15],[r-10.5,.4,.4,s-.15]],20,3),b.glass("#d8502a",.6)],[ce(yt([[.2,s+.3,r-6],[.9,s+1.3,r-3],[1.2,s+1.7,r+1],[.6,s+1.65,r+1.6]],8),.12,8),b.glass("#7ec0e6",.75)]],[0,-13,8]),N("kocnica",[[Dt(1,.8,c-1.9,c-1.5).translate(0,s,0),b.rubber()],[he(.3,1.3,.25,1.15,s-.5,c-1.7),b.steel()]],[6,0,16]),f,p,x,vr(-e.c-8,-92,.8,.42,s,s+1.1,b.ud(),[0,0,-14]),Fl({z:-80,y:s+1.5,s:21,c:8,vz:-68,vh:8.5,vc:6,leM:b.ud(),teM:b.ud(),sp:"ud",caps:!0,film:!0,finSolid:!0,finM:b.carbon(),...n.tail})],{spin:!0})}nn.F1C=[()=>Bf({prop:18,col:"#cf2f14",podM:b.paint("#20262b"),w:{span:200,inner:66,dy:[3.6,15.5],c:13,ct:8.6,spars:[[.3,.5,.25,"spruce","both"],[.6,.3,.2,"spruce","both"]],dbox:[.34,"alu"],cover:Vn([66,"#f3c21e",.78],[300,"#cf2f14",.78])},tail:{col:"#f3c21e",op:.75,film:!1}}),()=>Bf({prop:26,gear:!0,sheet:!0,col:"#1f4f9c",w:{flap:!0,span:224,inner:74,dy:[3.6,16],c:12,ct:7,cols:[[0,74,b.alu("#dfe3e6")],[74,96,"#1f4f9c"],[96,1e9,b.alu("#dfe3e6")]]},tail:{col:"#f0f2ee",op:.5}}),()=>Bf({prop:27,gear:!0,single:!0,fold:!0,sheet:!0,col:"#1b1f22",w:{span:206,inner:51,dy:[2.6,12.5],c:13,ct:9.6,cols:[[0,1e9,b.carbon()]],cols2:[[0,40,b.carbon()],[40,1e9,"#e9ebe8"]]},tail:{col:"#f1f1ec",op:.97,s:23,c:9}})];function kf(n){let e=n.w,t=e.span/2,i=-5.4,s=n.nose,[r,a]=Xt(Rn,{st:Ut([[0,0,0,e.c],[e.inner,e.dy[0],0,e.c],[t,e.dy[1],-e.c*.12,e.ct]],e.c*.28,5),foil:Ot(.045,.4,.085),gap:e.gap||4,ribT:.16,caps:e.caps,holes:e.holes,spars:e.spars,dbox:e.dbox,le:.3,te:.14,leM:e.leM,teM:e.teM,film:e.film,cover:e.cover,sag:.05,breaks:[e.inner]},[32,12,0]),o=s-8,l=(m,g,_,f,p,x=9)=>Array.from({length:x},(y,M)=>{let T=f+(p-f)*M/(x-1);return[m+di(T)*_,g+On(T)*_]}),c=[[o+.24,i+2.4],[o+3.7,i+2.4],[o+3.86,i+3.2],[o+3.9,i+5],[o+3.7,i+7.2],[o+3.35,i+8.9],...l(o+1.5,i+9.1,1.72,.1,et/2,11),[o+.24,i+10.82]],u=[[o-.08,i+2.7],[o-.08,i+10.8],...l(o-.75,i+9.35,1.45,et/2,et,9),[o-2.3,i+7],[o-2.28,i+4.4],...l(o-1.55,i+3.45,.75,et,et*1.5,6)],d=N("pilot",[N("trupic",[[ei([[s,.3,.3,i],[s-1.2,1.7,1.5,i],[s-5,2.5,1.9,i],[s-10,1.9,1.6,i],[s-17,.9,.9,i]],36,6),b.paint("#f2f2ee")],[Dt(1.2,1.05,0,.25,32).rotateX(-et/2).translate(0,i+1.72,s-5.6),b.alu()]],[0,-5,0],{skin:!0}),N("prednjaperaja",[[gt(c,.3,"zy",[],.13),n.wood||b.balsa()],[ce(c.slice(3,17).map(([m,g])=>[0,g,m+.02]),.15,10),n.wood?b.alu():b.spruce()],[he(1.5,.14,4.4,0,i+1.93,o+1.75,.06),b.ply()],[he(.62,.5,3.5,0,i+2.2,o+1.8,.1),n.wood||b.spruce()],...[.35,3.1].flatMap(m=>[-.13,0,.13].map(g=>[ce(yt([[-1.75,i+.75,o+m+g*.5],[-1.05,i+1.72,o+m+g],[-.78,i+2.06,o+m+g],[.78,i+2.06,o+m+g],[1.05,i+1.72,o+m+g],[1.75,i+.75,o+m+g*.5]],6),.055,7),b.rubber("#c79a55")])),...[.35,3.1].flatMap(m=>[-1,1].map(g=>[Fn(.12,i+.55,i+1,12).rotateZ(g*-1.15).translate(g*1.02+g*.3,0,o+m).translate(g*-(i+.77)*.91,(i+.77)*.59,0),b.spruce()]))],[0,9,2]),N("upravljackokormilo",[[gt(u,.2,"zy",[],.09),n.wood||b.balsa()],[Fn(.055,i-.9,i+11,12).translate(0,0,o+.08),b.steel()],...[3.4,6.6,9.8].map(m=>[Fn(.12,i+m-.28,i+m+.28,14).translate(0,0,o+.08),b.brass()]),[Fn(.95,i+1.98,i+2.06,48).translate(0,0,o+.08),b.alu("#e9ecee")],...Array.from({length:24},(m,g)=>[he(g%6?.035:.06,.02,g%6?.16:.28,0,i+2.075,g%6?.84:.78,.005).rotateY(g*et/12).translate(0,0,o+.08),b.plastic(g%6?"#20262b":"#c0392b",.6)]),[Fn(.34,i+2.06,i+2.46,20).translate(0,0,o+.08),b.brass()],[Fn(.09,.3,.72,12).rotateX(-et/2).translate(0,i+2.26,o+.08),b.steel()]],[0,9,-7]),N("magnet",[[he(.8,.7,4.6,0,i-.1,o+.08,.1),b.magnet()],[he(.82,.72,1.5,0,i-.1,o+1.7,.1),b.paint("#c0392b")]],[0,-9,0]),N("lezajmagneta",[[ae(Ft([[0,0],[.35,0],[.35,.3],[.12,.3],[0,.12]],20),0,i-1.3,o+.08,-et/2),b.brass()],[ae(new pn(.09,12,10),0,i-1,o+.08),b.steel()]],[0,-14,0])],[0,0,22]),h=Ae(n.elec?co():Ll(),n.elec?0:.9,i+2.2,-e.c*.6,0,0,n.elec?et/2:0,.85);return h.userData.ex=De(12,-3,0),an([r,a,N("spoj",[[ce([[-10,.6+e.dy[0]/e.inner*10,-e.c*.3],[0,.55,-e.c*.3],[10,.6+e.dy[0]/e.inner*10,-e.c*.3]],.26,12),b.ud()]],[0,9,0]),d,N("pilon",[[gt([[3,i+.5],[1,-.1],[-e.c*.5,e.c*.03],[-e.c*.96,0],[-e.c-1,i+.5]],.9,"zy",[],.3),b.paint("#f2f2ee")]],[0,5,0],{skin:!0}),h,N("trup",[[Dt(.95,.8,-e.c-6,s-15,24).translate(0,i,0),b.kevlar()]],[0,-3,0]),N("balast",[0,1,2].map(m=>[_t(.62,-4.2-m*2.6,-2-m*2.6,20).translate(0,i,0),b.brass()]),[-10,-8,0]),vr(-e.c-5,-(n.tz+14),.9,.55,i,i+.6,b.ud(),[0,0,-14]),Fl({z:-n.tz,y:i+1,s:n.ts,c:n.tc,vz:-n.tz+10,vh:9,vc:5,finSolid:!0,finM:n.wood||b.spruce(),...n.tail})])}nn.F1E=[()=>kf({nose:34,tz:72,ts:25,tc:11,w:{span:180,inner:56,dy:[2.4,11],c:16,ct:13,spars:[[.3,.5,.3,"spruce","both"]],dbox:[.3,"balsa"],cover:Vn([56,"#cf2f14",.8],[300,"#f3efe4",.8])},tail:{col:"#cf2f14"}}),()=>kf({nose:36,wood:b.ud(),tz:84,ts:29,tc:12,elec:!0,w:{span:226,inner:74,dy:[3,14],c:16.5,ct:13.5,caps:!0,spars:[[.28,.9,.07,"ud","both"]],dbox:[.3,"carbon"],leM:b.ud(),teM:b.ud(),film:!0,cover:Vn([74,"#eef0ea",.55],[96,"#a4d43a",.66],[300,"#ff5a3c",.66])},tail:{col:"#eef0ea",op:.55,film:!0,leM:b.ud(),teM:b.ud(),sp:"ud"}}),()=>kf({nose:38,tz:98,ts:34,tc:13,w:{span:300,inner:100,dy:[3.6,18],c:17,ct:13,gap:4.4,holes:!0,spars:[[.3,.6,.32,"spruce","both"],[.6,.3,.2,"spruce","lo"]],dbox:[.3,"kevlar"],cover:Vn([100,"#f3efe4",.8],[130,"#1f4f9c",.78],[400,"#ffc21a",.8])},tail:{col:"#1f4f9c"}})];var iM="#a8d4dc",sM="#dfeaf0",rM="#eab9b4",jr=(n,e,t,{e:i=2,le:s=.35,end:r=.3,n:a=14,z:o=0}={})=>Array.from({length:a+1},(l,c)=>{let u=On(c/a*et/2)*.9975,d=e*Sg(.1,r+(1-r)*(1-u**i)**.5-r*(u>.9?1-Math.sqrt(1-((u-.9)/.1)**2):0));return[n*u,t(u),o-(e-d)*s,d]});function zf(n){let e=n.w,t=n.yb??-.75,i=-n.tz,s=e.foil||Ot(.045,.36,.055),r=e.balsa?jt:_h,a=Xt(r,{st:e.st,foil:s,mat:e.mat,leM:e.leM,leS:e.leS,id:"krilo",res:.7,k:1.4,tipCol:e.tip},[8,4,0]),o=e.tips&&Xt(r,{st:e.tips,foil:s,mat:e.tipM||e.mat,leM:e.leM,leS:e.leS,id:"uska",res:.45,k:1.4},[15,7,0]),l=(y,M,T=.03)=>a[0].userData.W.up(y,M,T),c=(y,M,T,S,v=1)=>Pe([y,M].map(w=>Array.from({length:9},(P,C)=>{let D=l(Math.abs(w),Fe(T,S,C/8));return[w<0?-D[0]:D[0],D[1],D[2]]})),{closed:!1}),u=e.st[0][3],d=e.st.at(-1)[0],h=N("spojlepak",[[c(-.55,.55,.02,.98),b.tissue("#f7efd8",.5)],...(n.strips||[]).flatMap(([y,M])=>[[ce([-M,0,M].map(T=>{let S=l(Math.abs(T),y,.05);return[T<0?-S[0]:S[0],S[1],S[2]]}),.13,6),b.ud()]]),...o?[1,-1].map(y=>{let M=a[0].userData.W;return[Pe([-.4,0].map(T=>Array.from({length:9},(S,v)=>{let w=M.up(d+T,v/8,.03);return[y*w[0],w[1],w[2]]})),{closed:!1}),b.tissue("#f7efd8",.5)]}):[]],[0,9,0]),m=n.tail,g=m.foam?_h:jt,_=m.foam?b.foam(m.foam):b.balsa(),f=(o||a)[1].userData.W,p=f.x1-2.2,x=[.4,.56].flatMap(y=>[f.lo(p-.9,y,.02),f.lo(p+.9,y,.02)]);return an([a,o,h,N("trup",[[ce([[0,t,n.nose],[0,t,i-m.c*.9]],y=>Fe(.27,.11,y),14),b.ud()],[gt([[-u*.04,t+.1],[-u*.1,s.lo(.1)*u+.08],[-u*.45,s.lo(.45)*u+.08],[-u*.86,s.lo(.86)*u+.08],[-u*.95,t+.1]],.5,"zy",[],.06),b.balsa()]],[0,-4,0]),N("olovo",[[ae(Ft([[.05,1.1],[.3,.95],[.46,.45],[.5,0],[.42,-.55],[.27,-.8]],22),0,t,n.nose),b.rubber(n.clay||"#e06a1f")]],[0,0,7]),n.tipRest&&N("oslonacprsta",[[Pe([0,1].map(y=>[[0,0],[1,0],[1,1],[0,1]].map(([M,T])=>{let S=x[(y?2:0)+M];return[(Math.sign(x[0][0])||1)<0?S[0]:-S[0],S[1]-T*(.55+y*.25),S[2]]})),{cap:!0}),b.ply()]],[-6,-4,0]),n.rest&&N("oslonacprsta",[[gt([[-u*.62,t-.2],[-u*.66,t-1.5],[-u*.78,t-1.6],[-u*.94,t-.16]],.5,"zy",[],.06),b.ply()]],[0,-6,-1]),N("horizontalac",Xt(jt,{st:m.st.map(([y,M,T,S])=>[y,t+.16+M,i+T,S]),foil:Xf,mat:_,id:"horizontalacpola",res:.5},[0,0,0]),[0,3,-9]),N("vertikalac",[jt({vert:!0,st:m.fin.map(([y,M,T])=>[t+y,0,i+M,T]),foil:Xf,mat:_,id:"peraja",res:.4})],[0,7,-6])])}nn.F1N=[()=>zf({nose:27,tz:45.5,yb:-.55,tipRest:!0,clay:"#f07a1c",w:{mat:b.balsaL(),leM:b.foam("#f4f4ef"),leS:.24,tip:[33.9,b.foam("#f4f4ef")],st:jr(36,17.6,n=>8.6*n,{e:2.5,le:1,end:.4})},tail:{c:7.4,foam:"#f4f4ef",st:jr(9.6,7.4,n=>5.4*n,{e:2.2,le:.85,end:.3}),fin:[[-4.6,-2,2.2],[-4.2,-1.8,2.7],[-2,-1.4,3.3],[.05,-1,3.8]]}}),()=>zf({nose:21,tz:34,tipRest:!0,clay:"#23282c",w:{mat:b.foam("#8d9096"),tipM:b.foam("#1f8f86"),leS:.2,st:[[0,0,0,12.4],[18,2.2,0,11.8]],tips:Ut([[18,2.2,0,11.8],[31,9.4,-3.2,7.2]],4.5,9,.75)},tail:{c:6,st:jr(8.4,6,n=>2.4*n,{e:2,le:.8,end:.25}),fin:[[-3.6,-1.5,1.8],[-3.2,-1.3,2.4],[.05,-.6,3.4]]}}),()=>zf({nose:14,tz:24,rest:!0,clay:"#17191b",w:{balsa:!0,mat:b.balsa(),foil:Ot(.04,.36,.05),st:jr(22,10,n=>5.2*n,{e:2.8,le:.8,end:.34})},tail:{c:5,st:jr(6.6,5,n=>1.2*n,{e:2,le:.8,end:.3}),fin:[[.1,0,4.4],[2.4,-.8,3.7],[3.7,-1.6,2.5],[4.2,-2.1,1.4]]}})];function Gf(n){let e=n.w,t=-.2,i=-n.tz,s=Ot(.035,.35,.055),r=n.tail,a=e.st[0][3],o=N("horizontalac",Xt(jt,{st:r.st.map(([p,x,y,M])=>[p,t+.06+x,i+y,M]),foil:Ot(0,.4,.035),mat:b.balsa(),id:"horizontalacpola",res:.3},[0,0,0]),[0,.8,-2.2]),l=N("vertikalac",[jt({vert:!0,st:r.fin.map(([p,x,y])=>[t+p,0,i+x,y]),foil:Ot(0,.4,.04),mat:b.balsa(),id:"peraja",res:.25})],[0,1.9,-1.4]),c=[[ce([[0,t,n.nose],[0,t,i-r.c*.95]],p=>Fe(.085,.045,p),14),b.ud()],[gt([[0,t+.05],[-a*.08,s.lo(.08)*a+.02],[-a*.5,s.lo(.5)*a+.02],[-a*.92,s.lo(.92)*a+.02],[-a,t+.05]],.15,"zy",[],.02),b.balsa()]],u=n.nose-.75,d=N("kukica",[[ce(yt([[0,t-.07,u+.4],[0,t-.13,u+.1],[0,t-.5,u-.02],[0,t-.58,u-.2],[0,t-.44,u-.32]],8),.028,8),b.steel()],[Dt(.13,.085,u+.02,u+.36,14).translate(0,t,0),b.rubber("#8a1f14")]],[0,-1.3,.6]),h=n.nose+5.2,m=-2.6,g=N("pracka",[N("drska",[[_t(.27,0,8.5,22).rotateX(et/2).translate(0,m+1.2,h),b.spruce()],[he(.09,.75,.7,0,m+1.05,h),b.chip()]],[0,-1,1.2]),N("gumapracke",[[ce(yt([[0,m+1.05,h],[.45,m+1.2,h-1.6],[.36,-1.5,h-3.6],[0,t-.56,u-.14],[-.36,-1.5,h-3.6],[-.45,m+1.2,h-1.6],[0,m+1.05,h]],14),.055,8),b.latex()],[ae(new pn(.13,12,9),0,m+1.05,h-.16),b.latex()]],[0,1,0])],[0,-1.5,5]),_=Xt(_h,{st:e.st,foil:s,mat:e.mat,leS:e.leS,id:"krilo",res:.2,k:.3},[2.4,1.6,0]),f=_[0].userData.W;return an([_,N("spojlepak",[[Pe([-.16,.16].map(p=>Array.from({length:8},(x,y)=>{let M=f.up(Math.abs(p),.02+y/7*.96,.012);return[p,M[1],M[2]]})),{closed:!1}),b.tissue("#f7efd8",.55)]],[0,2.6,0]),N("trup",c,[0,-.8,0]),N("olovo",[[ae(Ft([[.03,.34],[.13,.26],[.19,.05],[.18,-.16],[.085,-.3]],18),0,t,n.nose),b.rubber(n.clay||"#e06a1f")]],[0,0,1.6]),d,o,l,g],{small:!0})}nn.F1T=[()=>Gf({nose:5,tz:7.6,w:{mat:b.foam(iM),leS:.32,st:jr(7.46,3.9,n=>.5*n+1.15*n*n,{e:2.6,le:.45,end:.3})},tail:{c:2,st:jr(2.7,2,()=>0,{le:.45,end:.3}),fin:[[.05,-.1,1.9],[.9,-.3,1.7],[1.5,-.65,1.2],[1.85,-1.05,.5]]}}),()=>Gf({nose:5.6,tz:9.4,clay:"#e8c42c",w:{mat:b.foam(sM),leS:.24,st:Ut([[0,0,0,3.1],[7.46,1.75,-.95,1.45]],.6,6,.9)},tail:{c:1.6,st:[[0,0,0,1.7],[2.9,0,-.75,.85],[3,0,-.85,.65]],fin:[[-1.35,-.75,.7],[-1.2,-.65,.9],[.05,0,1.75],[.35,-.12,1.6]]}}),()=>Gf({nose:4.6,tz:6.8,clay:"#3f6f9e",w:{mat:b.foam(rM),leS:.28,st:[[0,0,0,3.7],[7.3,1.45,0,3.7],[7.46,1.48,-.12,3.45]]},tail:{c:1.9,st:[[0,0,0,2],[2.8,0,0,2],[2.9,0,-.1,1.8]],fin:[[.05,0,2],[1.75,-.7,1.3],[1.85,-.8,1.1]]}})];var wh=(n,e,t)=>[he(.12,.7,.35,n,e,t),b.ply()],Eg=(n,e,t=1,i={})=>{let s=[Ae(bn(1.8,1.4,4,i.bat||"2S 350 mAh"),0,n,e[0],0,0,0,t),Ae(Ei(),0,n,e[1],0,0,et/2,.8*t),Ae(Yt(.6*t),.1,n,e[2],0,et/2),Ae(Yt(.6*t),.1,n,e[3],0,et/2),...i.noVario?[]:[Ae(Il(),0,n+.1,e[4],0,0,et/2,.9*t)]];return s.forEach((r,a)=>{r.userData.ex=De((a%2?1:-1)*(8+a),-8-a,3-a)}),s};function yg(n){let e=n.span/2,t=-1.7,i=22,s=76,r={st:Ut([[0,0,0,n.c],[e*.55,3.2,-.6,n.c*.9],[e,7.2,-n.c*.3,n.c*.5]],n.c*.5,8,.75),foil:Ot(.017,.3,.068),cols:n.cols,hinge:.73,ail:[2,e*.8],sparS:.3},[a,o]=Xt(vs,r,[22,10,0]);return(n.left?a:o).add(N("zahvat",[[he(.35,1.1,2.6,(n.left?1:-1)*(e-.8),6.9,-n.c*.55,.12),b.carbon()]],[n.left?5:-5,0,0])),an([a,o,Wn([[i,.1,.1,t-.2],[i-1.4,.9,.8,t-.15],[i-7,1.35,1.35,t],[5,1.2,1.5,t+.1],[-7,.9,1.35,t+.2],[-n.c-4,.6,.7,t+.3]],n.podM||b.paint(n.pod||"#f2c21c"),[0,-2,4]),Eg(t-.1,[i-6.5,i-11.5,i-15.3,i-18,i-21]),Ag(i-2.4,t-.1,.6,1.8),vr(-n.c-3,-s-8,.6,.3,t+.3,t+.9,b.ud(),[0,0,-10]),N("horizontalac",[...Xt(jt,{st:Ut([[0,t+2.4,-s+4,6.4],[15,t+2.4,-s+2.6,4]],3),foil:Hn,mat:b.foam(),id:"horizontalacpola",res:1},[0,0,0]),N("lezistestaba",[[gt([[-s+4,t+.9],[-s+3,t+2.3],[-s-1.5,t+2.3],[-s-2.4,t+.9]],.35,"zy"),b.carbon()]],[0,-3,0]),N("kormilovisine",[[gt([[-s-.9,-14.5],[-s-.9,14.5],[-s-2.4,13],[-s-2.7,0],[-s-2.4,-13]].map(([l,c])=>[c,l]),.22,"xz").translate(0,t+2.4,0),b.paint(n.cols[0][2])],wh(.8,t+2,-s-1.4)],[0,0,-4])],[0,8,-14]),N("vertikalac",[jt({vert:!0,st:[[t-6,0,-s-2.6,5],[t+.8,0,-s-2,7],[t+11,0,-s-4.6,4.6]],foil:Hn,mat:b.foam(),id:"peraja",res:1}),N("kormilo",[[gt([[-s-7.2,t-5],[-s-7.2,t+10.4],[-s-9,t+10],[-s-9.4,t-4.6]],.24,"zy"),b.paint(n.cols[0][2])]],[0,0,-4])],[0,0,-22])])}function aM(n){let r=Ut([[0,0,0,20],[48,2,0,19.5],[100,13,-5,12]],12,8),a={st:r,foil:Ot(.03,.36,.085),gap:5,ribT:.2,holes:!0,spars:[[.3,.5,.3,"ud","both"]],dbox:[.3,"balsa"],le:.5,te:.13,cover:Vn([48,"#ffc21a",.66],[70,"#f4f2e9",.6],[200,"#cf2f14",.66]),film:!0,breaks:[48],sag:.05},[o,l]=Xt(Rn,a,[32,12,0]);return[o,l].forEach((c,u)=>{let d=c.userData.W;c.add(N("spojler",[[Pe([18,40].map(m=>[d.up(m,.42,.08),d.up(m,.5,.08),d.up(m,.5,.22),d.up(m,.42,.22)])),b.balsaD()]],[0,7,0]));let h=Ae(Yt(.55),(u?-1:1)*16,1.4,-9);h.userData.ex=De(0,-7,0),c.add(h)}),an([o,l,N("spoj",[[ce([[-14,1,-6],[0,.55,-6],[14,1,-6]],.4,14),b.ud()]],[0,9,0]),Wn([[27,.5,.6,-2.4,.8],[27-1.6,1.8,1.9,-2.4,.55],[12,2.4,2.6,-2.4,.45],[-4,2.4,2.4,-2.4,.45],[-22,1.6,1.7,-2.4+.2,.5],[-34,.8,.8,-2.4+.4,.8]],b.balsaD(),[0,-2,5],{add:Array.from({length:5},(c,u)=>[he(3.6,3.8,.25,0,-2.4,16-u*8),b.ply()])}),N("poklopac",[[Pe([22,16,9].map(c=>Array.from({length:9},(u,d)=>{let h=d/8*et,m=c===22?1.5:2.1;return[di(h)*m,-2.4+1.2+On(h)*m*.8,c]})),{closed:!1}),b.film("#cf2f14",.85)]],[0,7,3],{skin:!0}),Eg(-2.4,[21,15,9,27-21.5,1],1.2),N("kukarc",[[ce(yt([[0,-2.4-2.3,-5],[0,-2.4-3.4,-5.4],[0,-2.4-3.5,-6.4]],6),.12,9),b.steel()]],[0,-8,0]),vr(-33,-88,.8,.5,-2.4+.4,-2.4+.9,b.ud(),[0,0,-14]),Fl({z:-72,y:-2.4+1.6,s:26,c:12,vz:-69,vh:20,vc:13,col:"#ffc21a",op:.66,fcol:"#cf2f14",film:!0,dt:0,exV:[0,18,-14]})])}nn["F3K · F3L"]=[()=>yg({span:149,c:16.5,cols:[[0,34,"#f2f2ec"],[34,58,"#ff5a1f","#17191b"],[58,1e9,"#f2f2ec","#17191b"]],pod:"#23282c",podM:b.carbon()}),()=>yg({span:100,c:14,left:!0,cols:[[0,28,"#1f8f6a"],[28,1e9,"#f2f2ec","#1f8f6a"]],pod:"#f2f2ec"}),()=>aM({})];function Yf(n){return N("stajnitrap",n.map(e=>{let t=new Et,i=e.len,s=e.thin||.42,r=e.w||1.7,a=e.two;t.userData={leg:{ax:e.ax,ang:e.ang||0,side:e.s||0,fix:e.fix}};let o=e.thin?[[ce([[0,0,0],[0,-i*.55,0],[0,-i+.2,-1]],s,10),b.steel()]]:[[Fn(s*1.5,-i*.56,.5,18),b.alu("#c6cdd1")],[Fn(s*.95,-i,-i*.5,16),b.steel()],...[.56,.1].map(l=>[Fn(s*1.85,-i*l-.22,-i*l+.22,18),b.alu("#7d868c")]),[ce([[0,-i*.5,-s*1.6],[0,-i*.66,-s*4.4],[0,-i*.84,-s*1.2]],s*.34,8),b.alu("#7d868c")],[he(2.1,1.1,2.7,0,.2,0,.15),b.plastic("#23282b")],...[-1,1].flatMap(l=>wg(l*.7,.78,.9,.16,"y")),[Qr(s*.62,a?-r*1.25:-r*.5-.5,a?r*1.25:r*.5+.5,12).translate(a?0:(e.s||1)*.35,-i,0),b.steel()]];t.add(...Un(o).children);for(let l of a?[-1,1]:[0])t.add(Ae(si(e.r,a?r*.8:r),a?l*r*.95:e.thin?0:(e.s||1)*(r*.5+.35),-i,e.thin?-1:0));return t.position.set(...e.at),t}),[0,-13,0])}function Sh(n){let e=n.w,t=e.span/2,i=n.y,s=[],[r,a]=Xt(n.built?Rn:vs,n.built?{st:e.st,foil:e.foil||Nl,gap:e.gap||6,ribT:.3,holes:!0,spars:[[.3,.8,.5,"spruce","both"],[.68,.4,.3,"spruce","lo"]],dbox:[.3,"balsa"],le:.7,te:.14,film:!0,cover:e.cover,sag:.06,breaks:e.breaks}:{st:e.st,foil:e.foil||Ul,cols:e.cols,ail:e.ail,hinge:e.hinge||.76,ailC:e.ailC},e.ex||[36,14,0]);[r,a].forEach((g,_)=>{if(n.built){let p=g.userData.W,x=e.ail;g.add(N("krilce",[[Pe([x[0],(x[0]+x[1])/2,x[1]].map(y=>[p.up(y,.8,.06),p.up(y,.9,.07),p.up(y,1,.06),p.lo(y,1,.06),p.lo(y,.9,.07),p.lo(y,.8,.06)])),b.paint(e.ailC||"#cf2f14")]],[0,0,-6]))}let f=Ae(Yt(.9),(_?-1:1)*(e.ail[0]+(e.ail[1]-e.ail[0])*.3),e.sy??1.2,e.sz??-e.st[0][3]*.5);f.userData.ex=De(0,-9,0),g.add(f)});let o=Ae(Zi(n.md||3.5,n.mh||3.6),0,n.my??i,n.mz);o.userData.ex=De(0,0,14);let l=n.mz+o.userData.front,c=[0,et].map(g=>{let _=N("krakelise",[Gn(n.prop/2,n.prop*.09,n.prop*.5,n.propM||b.plastic("#1b1d20",.35),{r0:.8})],[0,0,26]);return _.rotation.z=g+et/2,_.position.set(0,n.my??i,l+.3),_}),u=Ys(n.sr||2,n.sl||4,n.sc||"#cf2f14",l-.2);u.position.y=n.my??i,u.userData.ex=De(0,0,32);let d=[Ae(bn(3.4,2.6,10,n.bat||"3S 2200 mAh",{r:.13}),0,i-.4,n.bz),Ae(Ss(1),0,i+1.4,n.bz+1),Ae(Ei(),0,i,n.bz-11,0,0,0,1.1),Ae(Yt(1),-1.4,i,n.bz-17,0,et/2),Ae(Yt(1),1.4,i,n.bz-17,0,et/2),Ae(Ms(),0,i+1.5,n.bz-14)];d.forEach((g,_)=>{g.userData.ex=De((_%2?1:-1)*(11+_*2),-12-_*1.5,2)});let h=n.t,m=[N("horizontalac",[...Xt(jt,{st:Ut([[0,h.y,-h.z,h.c],[h.s,h.y,-h.z-h.c*.25,h.c*.66]],h.c*.25),foil:Hn,mat:h.m,id:"horizontalacpola",res:2},[0,0,0]),N("kormilovisine",[[gt([[-h.s*.96,-h.z-h.c*.92],[h.s*.96,-h.z-h.c*.92],[h.s*.92,-h.z-h.c*1.25],[0,-h.z-h.c*1.4],[-h.s*.92,-h.z-h.c*1.25]],.45,"xz").translate(0,h.y,0),h.r],wh(2,h.y-.5,-h.z-h.c)],[0,0,-6])],[0,8,-22]),N("vertikalac",[jt({vert:!0,st:[[h.y,0,-h.z+1,h.c*1.05],[h.y+h.h*.8,0,-h.z-h.c*.4,h.c*.68],[h.y+h.h,0,-h.z-h.c*.62,h.c*.4]],foil:Hn,mat:h.m,id:"peraja",res:2}),N("kormilo",[[gt([[-h.z-h.c*1.04,h.y-1],[-h.z-h.c*1.06,h.y+h.h*.95],[-h.z-h.c*1.3,h.y+h.h*.93],[-h.z-h.c*1.48,h.y]],.45,"zy"),h.r]],[0,0,-6])],[0,20,-22]),N("poluge",[1,-1].map(g=>[ce([[g*1.4,i+.6,n.bz-18],[g*1.1,h.y-.6,-h.z-h.c]],.07,6),b.steel()]),[0,-9,-8])];return n.gear?.retr?s.push(Yf([...[1,-1].map(g=>({s:g,at:[g*n.gear.w,n.gear.hy,n.gear.z],len:n.gear.hy-n.gear.y,r:n.gear.r,ax:"z",ang:-g*1.56})),{at:[0,i-1.4,n.gear.nz],len:i-1.4-n.gear.y-.6,r:n.gear.r*.45,w:.8,thin:.2,fix:1}])):n.gear&&s.push(N("stajnitrap",[[ce(yt([[-n.gear.w,n.gear.y,n.gear.z],[-n.gear.w*.82,n.gear.y+.4,n.gear.z],[-2,i-n.gear.fy,n.gear.z],[2,i-n.gear.fy,n.gear.z],[n.gear.w*.82,n.gear.y+.4,n.gear.z],[n.gear.w,n.gear.y,n.gear.z]],5),.28,10),b.alu()],[ce([[0,i-2,n.gear.nz],[0,n.gear.y,n.gear.nz+(n.gear.tail?-1:1)]],.2,10),b.steel()],...[-1,1].map(g=>Ae(si(n.gear.r,1.9),g*(n.gear.w+.3),n.gear.y,n.gear.z)),Ae(si(n.gear.r*(n.gear.tail?.45:.85),n.gear.tail?.8:1.7),0,n.gear.y+(n.gear.tail?.6:0),n.gear.nz+(n.gear.tail?-1:1))],[0,-13,0])),n.canopy&&s.push(N("kabina",[[Pe(n.canopy.map(([g,_,f,p])=>Array.from({length:13},(x,y)=>{let M=y/12*et;return[di(M)*_,p+On(M)*f,g]})),{closed:!1}),b.glass(n.cg||"#33536b",.6)]],[0,12,0],{skin:!0})),an([r,a,Wn(n.sec,n.fm,[0,-2,0],{add:n.frames?n.frames.map(([g,_,f])=>[he(g,_,.3,0,i,f),b.ply()]):[]}),o,u,c,d,m,s,n.extra||[]],{spin:!0})}var oM=()=>b.camo??=(()=>{let t=xi(1024,1024,s=>{let r=(l,c)=>l+Bt()*(c-l),a=l=>{for(let c of[0,1024])for(let u of[0,1024])s.setTransform(10.24,0,0,-10.24,c,u),l()};s.fillStyle="#9ba4ab",s.fillRect(0,0,1024,1024);let o=(l,c,u,d,h)=>{let m=Array.from({length:13},(g,_)=>{let f=_/13*2*et,p=u*r(.7,1.25);return[l+di(f)*p*1.3,c+On(f)*p]});a(()=>{s.globalAlpha=h,s.fillStyle=d,s.beginPath(),m.forEach(([g,_],f)=>{let[p,x]=m[(f+1)%13];f?s.quadraticCurveTo(g,_,(g+p)/2,(_+x)/2):s.moveTo((g+m[12][0])/2,(_+m[12][1])/2)}),s.fill(),s.globalAlpha=1})};for(let[l,c,u]of[[-20,-6,8],[19,-9,7],[4,22,6],[-5,-30,7],[13,-36,6],[-14,-40,5],[28,-13,4],[-29,-14,4],[-3,38,4],[1,2,6]])o(l,c,u,"#6f7a83",.95),o(l+r(-1,1),c+r(-1,1),u*.8,"#6a757e",.5);for(let l=0;l<420;l++){let c=r(-50,50),u=r(-50,50),d=r(2,7),h=Bt()<.5?"255,255,255":"40,50,60";a(()=>{s.strokeStyle=`rgba(${h},${.05+l%7*.012})`,s.lineWidth=.14,s.beginPath(),s.moveTo(c,u),s.lineTo(c+d,u+d*.12),s.stroke()})}a(()=>{s.strokeStyle="rgba(45,55,64,.75)",s.lineWidth=.16;for(let l of[1,-1])for(let c of[[[l*9,-20.6],[l*30,-14.2]],[[l*20,-17.2],[l*20,-13.4]],[[l*9.6,9],[l*30,-9.6]],[[l*4,30],[l*4,8]],[[l*11,-31],[l*19.4,-39]]])s.beginPath(),c.forEach(([u,d],h)=>h?s.lineTo(u,d):s.moveTo(u,d)),s.stroke()})},[100,100]),i=new yn({map:t,roughness:.78,side:Lt});return i.name="camo",i})();function Dl(n,e,t,i,s=[]){let r=new zn(n.map(o=>new le(...o)));s.forEach(o=>r.holes.push(new Ni(o.map(l=>new le(...l)))));let a=new Mi(r,{depth:e,bevelEnabled:!1});return a.translate(0,0,-e/2),a.applyMatrix4(t==="xz"?new ot().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1):new ot().set(0,0,-1,0,0,1,0,0,1,0,0,0,0,0,0,1)),a.groups.map((o,l)=>{let c=new It;for(let u of["position","normal","uv"]){let d=a.attributes[u],h=d.itemSize;c.setAttribute(u,new cn(d.array.slice(o.start*h,(o.start+o.count)*h),h))}return[c,l?b.foam("#eef0ec"):i]})}function lM(){let n=oM(),e=b.foam("#eef0ec"),t=b.film("#c3c9cc",.55),i=.6,s=-19,r=f=>[...f,...f.slice().reverse().map(([p,x])=>[-p,x])],a=f=>{let p=M=>M.map(([T,S])=>[f*T,S]),x=N("krilo",[...Dl(p([[8.6,14.4],[33,-7.6],[33.4,-9.4],[31.6,-14.4],[24,-16.7],[24,-13.6],[10.6,-17.4],[10.6,-20.9],[8.6,-21.6]]),i,"xz",n),[ce(p([[8.8,14.2],[33,-7.7]]).map(([M,T])=>[M,0,T]),.34,8),t],[he(.5,.16,21,0,-i/2,0).rotateY(f*-.95).translate(f*19.5,0,-8.4),b.ud()],N("krilce",[...Dl(p([[10.8,-17.7],[23.8,-14],[23.8,-16.6],[10.8,-20.9]]),i,"xz",n).map(([M,T])=>[M.translate(0,-.05,0),T]),[he(13.6,.05,1.1,0,i/2+.03,0).rotateY(f*-.277).translate(f*17.3,0,-15.75),t],[he(.14,1.2,.7,f*13,-.9,-18.6),b.ply()]],[0,0,-4]),N("traka",[[he(3.4,.05,1.8,0,i/2+.04,0).rotateY(f*.3).translate(f*(f>0?25:14),0,f>0?-9:1),b.film("#e8e6da",.7)]],[0,3,0])],[f*14,0,0],{side:f}),y=Ae(Yt(.75),f*13.2,-.75,-8.4,0,et/2,0);return y.userData.ex=De(0,-7,0),x.add(y,N("poluge",[[ce([[f*13,-1.2,-9.4],[f*13,-1.4,-18.4]],.05,6),b.steel()]],[0,-4,0])),x},o=f=>N("horizontalacpola",[...Dl([[8.9,-28.4],[21.4,-39.6],[21.8,-41],[20.8,-43.4],[14.2,-46.6],[8.9,-43]].map(([p,x])=>[f*p,x]),i,"xz",n),[ce([[f*9,0,-28.5],[f*21.4,0,-39.7]],.33,8),t],[Qr(.16,0,5).translate(f>0?5:-10,0,-35.6),b.ud()],[he(.14,1.3,.7,f*9.6,-.9,-34),b.ply()]],[f*6,0,0],{side:f}),l=f=>{let p=N("peraja",[...Dl([[-14.4,0],[-22.8,11.6],[-24,12],[-30.4,11.2],[-33.4,3.4],[-31.6,0]],i,"zy",n),[ce([[0,0,-14.6],[0,11.6,-22.9]],.33,8),t],[ce([[f*-.35,.15,-15],[f*-.35,.15,-31]],.22,7),b.film("#f1e9c9",.8)]],[0,0,0],{side:f});return p.rotation.z=f*-(28+(f>0?0:1.6))*et/180,p.position.set(f*8.2,i/2-.1,0),p},c=[[45,.3,.1,-.2,.1],[40,1.7,1,-.5,.8],[34,3.2,1.9,-.7,1.7],[27,4.7,2.9,-.8,2.5],[20,5.7,3.4,-.7,3],[10,6.4,3.2,-.5,3.1],[-2,6.6,2.4,-.4,3],[-15,6.6,1.3,-.4,2.8]].map(([f,p,x,y,M])=>[[p,y,f],[p*.52,y+x*.82,f],[0,y+x,f],[-p*.52,y+x*.82,f],[-p,y,f],[-p*.72,y-M,f],[p*.72,y-M,f]]),u=f=>{let p=f.toNonIndexed();return p.computeVertexNormals(),p},d=(f,p)=>u(Pe(p.map(([x,y,M,T,S])=>[[f*y,S,x],[f*M,S-.2,x],[f*(M-.7),T,x],[f*y,T,x]]),{cap:!1})),h=f=>{let p=f.attributes.position,x=f.attributes.uv;for(let y=0;y<p.count;y++)x.setXY(y,p.getX(y)+p.getY(y)*.4,p.getZ(y));return f},m=Ae(Zi(2.8,2.4,{col:"#2b2f33"}),0,.2,-14.6,0,et,0);m.userData.ex=De(0,9,-2);let g=[0,et].map(f=>{let p=N("krakelise",[Gn(7.6,1.5,11,b.plastic("#e8622a",.4),{r0:.5})],[0,0,-7]);return p.rotation.z=f+.5,p.position.set(0,.2,s),p}),_=[[bn(3.2,2,7.2,"3S 1300 mAh",{r:.1}),0,-1.2,21,[0,-11,9]],[Ei(),0,-1.4,10,[-12,-9,6]],[Ss(.85),0,-1.6,-1,[12,-10,0]],[Yt(.8),3.6,-1.4,-29,[6,-8,0]],[Yt(.8),-3.6,-1.4,-29,[-6,-8,0]]].map(([f,p,x,y,M],T)=>(Ae(f,p,x,y,0,T>2?et/2:0,0,f.scale.x),f.userData.ex=De(...M),f));return an([a(1),a(-1),N("trup",[[h(u(Pe(c,{cap:!0}))),n],...Dl(r([[0,-8],[8.7,8],[8.7,-34],[7.6,-40.4],[4.2,-41.6],[1.2,-39]].filter((f,p)=>p)),i,"xz",n,[[[-8.1,-17.6],[8.1,-17.6],[8.1,-20.8],[-8.1,-20.8]]]),...[1,-1].map(f=>[ce([[f*1,.75,38.5],[f*2.6,1.55,30],[f*3.3,1.9,21]],.1,6),b.film("#f1e9c9",.8)]),[he(17.6,.05,1.2,0,i/2+.04,-23),t],[he(1.2,1,5,0,.1,-11.8),b.ply()]],[0,0,0],{skin:!0}),N("usisnik",[1,-1].flatMap(f=>[[h(d(f,[[21,5.2,8.6,-4.2,-.2],[12,5.4,9.2,-4.1,-.3],[-2,5.6,9,-3.5,-.3],[-16.5,5.6,8.6,-2.4,-.3]])),n],[h(d(f,[[20.98,5.5,8.2,-3.8,-.5],[14,5.6,8.4,-3.8,-.5]])),e],[he(3,3.4,.1,f*7,-2.1,14.2),b.chip()]]),[0,-7,3],{skin:!0}),N("horizontalac",[o(1),o(-1)],[0,0,-10]),N("vertikalac",[l(1),l(-1)],[0,10,-4]),N("kabina",[[Pe([[33.6,.35,.2,1.15],[30,1.75,1.7,1.2],[25,2.3,2.7,1.5],[19,2.1,2.3,1.8],[13,.9,.8,2.3],[11,.2,.1,2.6]].map(([f,p,x,y])=>Array.from({length:15},(M,T)=>{let S=T/14*et;return[di(S)*p,y+On(S)*x,f]})),{closed:!1}),b.glass("#7a5a1c",.72)],...[1,-1].map(f=>[ce([[f*.4,1.2,33.4],[f*1.8,1.25,30],[f*2.32,1.55,25],[f*2.12,1.85,19],[f*.95,2.35,13]],.1,6),b.chip()])],[0,9,4],{skin:!0}),m,g,_,N("poluge",[1,-1].map(f=>[ce([[f*4.4,-2.1,-30],[f*9.5,-1.3,-34]],.06,6),b.steel()]),[0,-6,-4]),N("natpis",[],[0,3,0],{skin:!0,cover:!0}),(()=>{let f=new ht(new Jt(13,2.45),Xs("sokol","SOMBOR","#2c363d",{w:700,h:132}));return f.rotation.set(-et/2,0,-et/2+et),f.position.set(-19.5,i/2+.05,-8.2),f.rotation.z=0,f})()],{spin:!0})}nn.RC=[()=>Sh({built:!0,y:-5,mz:25,prop:27,bz:12,sr:2.6,sl:4,w:{span:150,st:[[0,0,0,24],[75,4,0,24]],cover:Vn([22,"#f4f2e9",.72],[50,"#cf2f14",.72],[80,"#f4f2e9",.72]),ail:[40,72],sy:1.8},sec:[[25,2.8,3,-5,.6],[20,4,4.4,-5,.4],[2,4.4,5.2,-5,.35],[-24,4.2,5,-5,.35],[-60,2.2,2.8,-4,.4],[-88,.7,2,-3,.5]],frames:[[7.4,8,18],[8,9.4,2],[7.8,9,-22],[5,6,-46]],fm:b.film("#1f4f9c",.88),t:{y:-2.4,z:70,c:15,s:28,h:20,m:b.paint("#f4f2e9"),r:b.paint("#cf2f14")},gear:{w:14,y:-16.5,z:4,fy:4.6,r:3.4,nz:17},canopy:[[2.4,4.1,.4,-1],[1.4,4.1,1.3,-.8],[-.4,4,1.6,-1]]}),()=>Sh({y:0,mz:24,prop:28,bz:9,sr:2.7,sl:5,sc:"#ffc21a",bat:"4S 2200 mAh",w:{span:120,ex:[36,-6,0],st:Ut([[0,-2.6,0,26],[60,.6,-6,15]],5),foil:Hn,cols:[[0,26,"#f2f2ec","#17191b"],[26,42,"#cf2f14","#ffc21a"],[42,1e9,"#1f4f9c","#17191b"]],ail:[8,55],ailC:"#cf2f14",sy:-2.8},sec:[[25,2.7,2.7,0],[18,4.2,4.4,0],[2,4.6,5.4,.4,.9],[-18,4,5,.8,.9],[-50,2,3,1.4],[-76,.5,1.6,2]],fm:b.paint("#f2f2ec"),t:{y:2,z:58,c:15,s:24,h:19,m:b.paint("#f2f2ec"),r:b.paint("#1f4f9c")},gear:{w:13,y:-13.5,z:6,fy:4.6,r:3,nz:-72,tail:!0,retr:!0,hy:-4.6},canopy:[[8,.6,.3,5],[3,3,3,5],[-6,3.2,4,5.2],[-16,2.4,2.4,5.4],[-24,.8,.4,5]]}),()=>lM()];var Vf=(n,e,t,i,s,r,a,o)=>{let l=N("rotor",Array.from({length:s},(c,u)=>{let[d,h]=Gn(i,i*.27,i*1.5,r,{r0:i*.1,rev:a});return[ae(d,0,0,0,0,0,u/s*2*et),h]}).concat([[_t(i*.1,-i*.05,i*.08,20),r],o?[Ft([[i*.095,i*.08],[i*.07,i*.115],[0,i*.125]],20),o]:[_t(i*.055,i*.08,i*.17,6),b.alu("#cf2f14")]]),[0,5,0]);return Ae(l,n,e,t,-et/2)},Hf=[[1,1],[-1,1],[1,-1],[-1,-1]],Wf=n=>n%3===0,bg=(n,e)=>N("motorcetkice",[[Ft([[0,-e],[n*.8,-e],[n,-e+n*.3],[n,-n*.1],[n*.8,0],[n*.3,0],[n*.3,n*.3],[0,n*.3]],28),b.alu("#c9ced1")],[_t(n*.13,0,e*.42,12),b.steel()],[Dt(n*1.02,n*.9,-e*.98,-e*.8,24),b.plastic("#e9ecec")],hi([[n*.4,0,-e],[n*.6,0,-e-.5],[n*1.4,0,-e-.6]],"#b3261e",.05),hi([[-n*.4,0,-e],[-n*.2,.1,-e-.5],[n*1.1,.2,-e-.7]],"#1f4f9c",.05)],[0,3,0]),Mg=(n,e,t,i,s,r,a,o=40)=>ce(Array.from({length:o+1},(l,c)=>{let u=Fe(s,r,c/o);return[n+di(u)*i,e,t+On(u)*i]}),a,9),ws=(n,e,t,i,s,...r)=>(Ae(n,e,t,i,...r),n.userData.ex=De(...s),n),Mh=(n,e,t,i)=>[[_t(n,i-.3,i,28).translate(e,t,0),b.chip()],[ae(new pn(n*.78,22,12,0,2*et,0,et/2),e,t,i-n*.25,et/2),b.glass("#27407a",.75)]];nn.Dronovi=[()=>{let n=b.plastic("#f1f2ef",.3),e=b.plastic("#3b4146",.5),t=b.plastic("#c9cdcd",.45),i=Hf.map(([s,r])=>[s*4.05,r*3.95]);return an([Wn([[4.75,.9,.5,.35,.7],[4.5,1.55,.95,.3,.55],[3,1.95,1.2,.3,.5],[0,2.05,1.25,.3,.5],[-3.2,1.95,1.15,.25,.5],[-4.6,1.6,.85,.15,.55]],n,[0,4,0],{id:"kuciste",add:[[he(2.5,.03,4.4,0,1.56,-.5,.01),b.plastic("#e2e4e1",.22)],...Array.from({length:5},(s,r)=>[he(1.5,.05,.12,0,1.52,-2.9-r*.24),e])]}),N("ram",[[ei([[4.2,1.5,.45,-.85,.5],[0,2,.5,-.9,.45],[-4.4,1.55,.45,-.85,.5]],28,5),e],...i.flatMap(([s,r])=>[[ce(yt([[s*.38,-.3,r*.5],[s*.7,-.1,r*.82],[s,0,r]],7),a=>Fe(.42,.3,a),12),n],[ae(Fn(.52,-.95,.75,26,.5),s,0,r),n],[ae(Fn(.3,-1.45,-.95,16,.42),s,0,r),e]])],[0,-2,0]),i.map(([s,r])=>ws(bg(.42,1.5),s,.95,r,[s*.5,3,r*.5],-et/2)),i.map(([s,r],a)=>{let o=Vf(s,1.5,r,3.75,2,t,Wf(a),e);return o.userData.ex=De(s*.5,6.5,r*.5),o}),N("stitnik",i.flatMap(([s,r],a)=>{let o=Math.atan2(r,s);return[[Mg(s,1.35,r,4.2,o-1.05,o+1.05,.11),t],...[-.8,0,.8].map(l=>[ce([[s+di(o+l*.45)*.55,.5,r+On(o+l*.45)*.55],[s+di(o+l)*4.2,1.35,r+On(o+l)*4.2]],.085,7),t])]}),[0,0,0]),N("kamera",[[he(1.5,1.15,.5,0,.3,4.6,.3),e],...Mh(.4,0,.35,4.98)],[0,0,4]),N("svetla",[[ae(new pn(.13,14,10),.95,.55,4.62),b.led("#46d07a")]],[2,1,3]),ws(bn(2.3,1.1,4.4,"1S 1100 mAh",{r:.05,c:"#e9ebe8"}),0,.35,-1.3,[0,0,-9]),ws(N("letnikontroler",qs(2.8,5,"#17191b",26)),0,-.55,.2,[0,-4.5,0]),N("senzori",[...[-.55,.55].map(s=>[ae(Fn(.28,-1.46,-1.38,18),s,0,1.4),b.glass("#1b2c44",.85)]),[he(.5,.06,.5,0,-1.4,.5),b.chip()]],[0,-4,3])],{spin:!0})},()=>{let n=b.plastic("#1d2226",.42),e=b.plastic("#f3b90f",.32),t=9.2,i=Hf.map(([s,r])=>[s*t,r*t]);return an([Wn([[7.4,.7,.35,1.1,.8],[6.4,2.6,1.5,1.1,.7],[2.5,3.9,2.7,1,.7],[-3,3.7,2.6,1,.7],[-7,2,1.3,1,.7],[-7.9,.8,.5,1,.8]],e,[0,8,0],{id:"kuciste",add:[1,-1].map(s=>[ce(yt([[s*.9,1.9,6.2],[s*1.9,3.35,2.4],[s*1.7,3.2,-3],[s*.8,2,-6.8]],8),.2,8),n]).concat([[ei([[2.2,4.03,2.83,1,.7],[.4,4.1,2.9,1,.7],[-1.4,4.03,2.84,1,.7]],40,4),n],[ei([[4.2,3.72,2.52,1.02,.7],[3.7,3.85,2.65,1.02,.7]],40,2),n]])}),N("ram",[[ei([[6.2,2,.7,-.6,.5],[0,3.3,.9,-.7,.5],[-6.2,2,.7,-.6,.5]],28,5),n],...i.flatMap(([s,r])=>[[ce(yt([[s*.2,-.2,r*.25],[s*.6,.3,r*.6],[s,.2,r]],7),a=>Fe(.85,.5,a),12),n],[ae(Fn(1.05,-.9,.7,26,.85),s,0,r),e],[ce(yt([[s,-.8,r],[s*1.02,-2.4,r*1.02],[s*.98,-3.2,r*.98]],6),a=>Fe(.45,.28,a),10),n],[ae(new pn(.42,14,10),s*.98,-3.3,r*.98),b.rubber()]])],[0,-3,0]),i.map(([s,r])=>ws(bg(.55,2),s*.93,.9,r*.93,[s*.4,-4,r*.4],-et/2)),N("zupcanik",i.map(([s,r])=>[ae(_i(1.25,34,0,.22),s,1,r,-et/2),b.plastic("#e9ecec")]),[0,3,0]),i.map(([s,r],a)=>{let o=Vf(s,2,r,6.6,2,a<2?e:n,Wf(a),b.steel());return o.userData.ex=De(s*.35,11,r*.35),o}),N("stitnik",i.flatMap(([s,r])=>[[Mg(s,1.9,r,7.3,0,2*et,.27,60),n],...[0,1,2].map(a=>{let o=Math.atan2(r,s)+et+(a-1)*2.1;return[ce([[s+di(o)*.9,.3,r+On(o)*.9],[s+di(o)*4,.9,r+On(o)*4],[s+di(o)*7.3,1.9,r+On(o)*7.3]],.2,8),n]})]),[0,5,0]),N("svetla",i.map(([s,r],a)=>[ae(new pn(.32,16,12),s*1.09,-.25,r*1.09),b.led(a<2?"#46d07a":"#ff3b2f")]),[0,-4,0]),ws(bn(2.4,1.3,4.8,"1S 500 mAh",{r:.06,c:"#c8cdd0"}),0,-.5,-1.6,[0,-7,-7]),ws(N("letnikontroler",qs(3.4,5,"#12543c",18)),0,.7,0,[0,4,0])],{spin:!0})},()=>{let n=b.plastic("#ad3527",.28),e=b.plastic("#2a2f33",.5),t=Hf.map(([s,r])=>[s*6.1,r*5.7]),i=(s,r,a,o)=>{let l=Array.from({length:73},(c,u)=>{let d=u/72*2*et,h=1/Math.pow(Math.pow(vg(di(d))/s,2.6)+Math.pow(vg(On(d))/r,2.6),1/2.6);return[di(d)*h,On(d)*h]}).slice(0,72);return Pe([[a,.9],[a+(o-a)*.18,.985],[(a+o)/2,1],[o-(o-a)*.2,.97],[o,.84]].map(([c,u])=>l.map(([d,h])=>[d*u,c,h*u])),{cap:!0,flip:!0})};return an([N("kuciste",[[i(2.75,7,.7,2.6),n],...t.map(([s,r])=>[ce(yt([[s*.25,1.35,r*.72],[s*.62,1.45,r*.92],[s,1.4,r]],8),a=>Fe(1.75,1.12,a),22).translate(0,-1.4,0).scale(1,.56,1).translate(0,1.42,0),n]),[ae(Fn(.75,2.58,2.63,32),0,0,-3.4),e],...[0,1,2,3].map(s=>[he(.26,.04,.1,-.75+s*.5,2.6,-5.1),b.led("#d9f7e6")])],[0,6,0],{skin:!0}),N("ram",[[i(2.7,6.9,-1.25,.7),e],...t.flatMap(([s,r])=>[[ae(Fn(.98,.3,1.75,30,1),s,0,r),e],[ae(Fn(.35,-.35,.3,20,.8),s,0,r),e]]),...[1,-1].flatMap(s=>[[he(.6,.35,5.4,s*1.8,-1.35,-2.2,.12),b.rubber()]])],[0,-3,0]),t.map(([s,r])=>ws(Zi(1.55,1,{wires:0,col:"#8b9398"}),s,2.15,r,[s*.5,5,r*.5],-et/2)),t.map(([s,r],a)=>{let o=Vf(s,2.85,r,5.9,2,e,Wf(a),b.plastic("#50575c"));return o.userData.ex=De(s*.5,11,r*.5),o}),N("gimbal",[N("kamera",[[he(1.75,1.6,1.5,0,-.55,6.6,.3),b.plastic("#4a5156",.4)],...Mh(.52,0,-.55,7.55)],[0,0,4]),N("nosackamere",[[ce(yt([[-1.05,.5,5.6],[-1.35,0,6],[-1.2,-.55,6.6]],6),.2,9),b.alu("#7d868c")],[ce(yt([[1.05,.5,5.6],[1.35,0,6],[1.2,-.55,6.6]],6),.2,9),b.alu("#7d868c")],[Qr(.42,.85,1.35,20).translate(0,-.55,6.6),b.alu("#50565b")]],[0,3,0])],[0,-5,5]),N("senzori",[...Mh(.34,-.7,1.55,7.02),...Mh(.34,.7,1.55,7.02),...[-.8,.8].map(s=>[ae(Fn(.3,-1.32,-1.24,18),s,0,1.6),b.glass("#1b2c44",.85)])],[0,2,7]),ws(bn(3.4,1.4,7.4,"3S 1480 mAh",{r:.06,c:"#3a4045"}),0,-.35,-1.8,[0,-8,-5]),ws(Ms(),0,1.75,-3.2,[-7,5,-3],0,0,0,.85),ws(N("letnikontroler",qs(3.4,5.4,"#12543c",26)),0,.85,1.6,[7,3,0])],{spin:!0})}];var Cg=Ot(0,.4,.045),{sin:Pn,cos:Xn,PI:on}=Math,{around:Eh,cylX:cM,cylY:CT,screw:Rg}=Jr,Pg=(n,e)=>[[Ft([[e*.55,0],[e*.55,n],[0,n]],22),b.cast()],...Array.from({length:9},(t,i)=>[Dt(e,e*.5,n*(.12+i*.1),n*(.12+i*.1)+n*.035,26),b.alu("#4c5358")]),[he(e*1.5,e*.7,n*.16,0,0,n*1.04,.06),b.cast()]],uM=(n,e,t)=>{let i=[N("karter",[[Ft([[0,-1.1],[e*.42,-1.1],[e*.46,.5],[e*.3,1.1],[.35,2.1],[0,2.1]],36),b.cast()],...Eh(n,r=>Rg(Xn(r+.5)*e*.38,Pn(r+.5)*e*.38,.6,.1)).flat()],[0,0,3]),...Eh(n,r=>{let a=N("cilindar",Pg(e*.62,e*.2).map(([o,l])=>[ae(ae(o,0,0,0,0,on/2),e*.4,0,-.2),l]).concat([[ce([[e*.4,.35,.9],[e*1.04,.3,.3]],.07,7),b.steel()],[ce([[e*.4,-.35,.9],[e*1.04,-.3,.3]],.07,7),b.steel()],[ce(yt([[e*.95,.2,-.7],[e*.8,.5,-1.6],[e*.5,.5,-2.2]],6),.28,10),b.alu("#6b4a35")]]),[Xn(r)*e*.5,Pn(r)*e*.5,0]);return a.rotation.z=r,a},on/2)],s=N("zvezdasti",i,[0,0,11]);return s.position.z=t,s},Th=(n,e,t,i,s={})=>{let r=Ae(Zi(s.md||3,s.mh||2.8),0,n,e-(s.back||3));r.userData.ex=De(0,-13,13);let a=[0,on].map(o=>{let l=N("krakelise",[Gn(t/2,t*.105,t*.5,i,{r0:.6})],[0,0,19]);return l.rotation.z=o+on/2,l.position.set(0,n,e+1),l});return[r,a,N("glavcina",[[_t(.9,e+.4,e+1.5,24).translate(0,n,0),b.alu()],...Eh(6,o=>Rg(Xn(o)*.55,n+Pn(o)*.55,e+1.5,.1)).flat()],[0,0,23])]},Ah=(n,e,t=1)=>{let i=[Ae(bn(3,2.4,7,"3S 1300 mAh",{r:.1}),0,n,e),Ae(Ss(.75),0,n+2.4,e),Ae(Ei(),0,n-.4,e-8),Ae(Yt(.75),-1.2,n-.6,e-13,0,on/2),Ae(Yt(.75),1.2,n-.6,e-13,0,on/2)];return i.forEach((s,r)=>{s.scale.multiplyScalar(t),s.userData.ex=De((r%2?1:-1)*(13+r*3),-13-r,0)}),i},yr=(n,e,t,i=1,s="#5a4632")=>N("pilotfigura",[[ae(new pn(1.05,22,16),0,2.6,0),b.plastic("#d8a27e",.7)],[ae(new pn(1.14,22,12,0,2*on,0,1.75),0,2.72,-.08),b.plastic(s,.75)],[ei([[-1.1,.5,.4,0],[-.4,1.9,1.1,0],[.5,1.8,1.2,0],[1,.8,.7,0]],20,4).rotateX(-on/2).translate(0,.6,0),b.plastic(s,.8)],...[-.4,.4].map(r=>[ae(_t(.36,.8,1.12,18),r,2.75,0),b.glass("#26343c",.8)])].map(([r,a])=>[ae(r,n,e,t,0,0,0,i),a]),[0,9,0]),Kf=(n,e,t)=>[N("horizontalac",[...Xt(jt,{st:Ut([[0,n.y,-n.z,n.c],[n.s,n.y,-n.z-n.c*(n.sw??.25),n.c*(n.k||.7)]],n.c*(n.rt||.5),7,1),foil:Hn,mat:e,id:"horizontalacpola",res:1.5},[0,0,0]),N("kormilovisine",Xt(jt,{st:Ut([[.5,n.y,-n.z-n.c*.97,n.c*.62],[n.s*.98,n.y,-n.z-n.c*((n.sw??.25)+(n.k||.7)-.04),n.c*.46]],n.c*(n.rt||.5),7,0),foil:Hn,mat:t,res:1.5,id:"kormilovisine"},[0,0,0]),[0,0,-5])],[0,7,-16]),N("vertikalac",[jt({vert:!0,st:Ut([[n.y,0,-n.z+n.vf,n.vc],[n.y+n.h,0,-n.z+n.vf-n.vc*(n.vs??.6),n.vc*.5]],n.h*.3,7,1),foil:Hn,mat:e,id:"peraja",res:1.2}),N("kormilo",[jt({vert:!0,st:Ut([[n.y-(n.rd||0),0,-n.z+n.vf-n.vc*.97,n.vc*.62],[n.y+n.h,0,-n.z+n.vf-n.vc*((n.vs??.6)+.47),n.vc*.46]],n.h*.3,7,0),foil:Hn,mat:t,id:"kormilo",res:1.2})],[0,0,-5])],[0,15,-16])];nn.Makete=[()=>{let n=b.paint("#4c5b38",.62),e=b.paint("#9fb9c4",.6),t=(c,u,d,h)=>{let m=Ut([[0,c,u,16.4],[d,c+h,u,16.4]],9,8,.5);return Xt(g=>{let _=Rn({...g,st:m,foil:Nl,gap:5,ribT:.22,spars:[[.2,.5,.4,"spruce","both"],[.65,.5,.4,"spruce","both"]],le:.5,te:.1,cover:[[-1,200,b.tissue("#55663c",.93)]],sag:.07},0),f=_.userData.W;return _.add(N("krilce",[[Pe([d*.52,d*.74,d*.9].map(p=>[f.up(p,.76,.08),f.up(p,.88,.08),f.up(p,.99,.07),f.lo(p,.99,.07),f.lo(p,.88,.08),f.lo(p,.76,.08)])),b.paint("#5d6e44",.6)]],[0,0,-5])),_},{},[22,c>0?13:-9,0])},i=7.4,s=-8.8,r=37,a=[],o=(c,u,d,h)=>[ce([c,u],d,7),h];for(let c of[1,-1])for(let u of[-3.6,-11.2])a.push(o([c*r,s+1.5,u],[c*r,i+1,u+3],.3,b.spruce())),a.push(o([c*3,-1,u+(u>-5?2:0)],[c*5,i+.3,u+3],.24,b.spruce()));let l=[];for(let c of[1,-1])for(let u of[-3.4,-11.4])l.push(o([c*4,s+1,u],[c*r,i+1,u+3],.035,b.steel()),o([c*5,i+.4,u+3],[c*r,s+1.5,u],.035,b.steel()));return l.push(o([0,5.5,-58],[r,i+1,-8],.02,b.steel())),an([t(i,3,57,1.6),t(s,0,52,1.6),N("upornice",a,[0,0,0]),N("zatege",l,[0,0,0]),Wn([[15.5,3.4,3.4,-3,.9],[14,4.2,4.6,-3,.7],[4,4.2,5.8,-3.6,.45],[-12,4.2,5.8,-3.4,.42],[-28,3.7,4.9,-2.4,.42],[-62,.7,1.9,-.6,.5]],n,[0,0,0],{add:[-7,-19.5].map(c=>[ce(Array.from({length:29},(u,d)=>{let h=d/28*2*on;return[Xn(h)*2.6,2+Xn(h)**2*.3,c+Pn(h)*3.2]}),.26,8),b.rubber("#3a2a1c")])}),...[-7,-19.5].map(c=>N("vetrobran",[[Pe([[2.2,2.2,c+3.8],[1.8,4.4,c+2.6]].map(([u,d,h])=>[-u,-u*.5,u*.5,u].map((m,g)=>[m,d,h-(g%3?0:1.4)])),{closed:!1}),b.glass("#cfe6ee",.4)]],[0,11,0])),yr(0,.2,-7,.95),yr(0,.2,-19.5,.95),(()=>{let c=uM(5,7.4,17.2);return c.position.y=-3,c})(),Th(-3,18.6,30,b.spruce(),{back:5}),Ah(-4,6),Kf({y:1.2,z:54,c:8,s:20,k:.8,sw:.12,rt:.9,vf:0,vc:9,h:10,vs:.5,rd:2},n,b.paint("#5d6e44",.6)),N("stajnitrap",[...[1,-1].flatMap(c=>[o([c*3.4,s+1,1],[c*9,-17,2.5],.32,b.paint("#4c5b38",.6)),o([c*3.4,s+1,-9],[c*9,-17,2.2],.28,b.paint("#4c5b38",.6))]),[cM(.2,-10.5,10.5).translate(0,-17,2.4),b.steel()],...[1,-1].map(c=>Ae(si(4,1.2,"#4c5b38"),c*10,-17,2.4)),[ce(yt([[0,-2,-56],[0,-5,-58],[0,-5.6,-61]],6),.3,9),b.spruce()]],[0,-10,0]),void 0],{spin:!0})},()=>{let n=b.paint("#f3f3ee"),e=b.paint("#c62f22"),t=Ut([[0,-5.2,0,17],[20,-5.2,0,17],[48.6,-1.6,-1.2,12.4]],3,5),[i,s]=Xt(vs,{st:t,foil:Ul,cols:[[0,24,"#f3f3ee"],[24,28,"#c62f22"],[28,44,"#f3f3ee"],[44,99,"#c62f22"]],ail:[26,46],hinge:.76,sparS:.3},[28,-7,0]);return[i,s].forEach((r,a)=>{let o=Ae(Yt(.7),(a?-1:1)*27,-4.6,-9);o.userData.ex=De(0,-7,0),r.add(o)}),s.add(_s(s.userData.W,27,43,.22,.62,Xs("utva","YU-DGU","#17191b",{w:800,h:200}),{rev:!0,d:.06})),an([i,s,Wn([[24,2.4,2.2,-2.2,.7],[22,4.2,3.6,-2.2,.55],[12,5.4,4.6,-2,.5],[2,5.8,4.9,-1.8,.5],[-16,5.4,4.6,-1.4,.55],[-34,2.6,2.7,.1,.7],[-50,.9,1.4,1.2,.8]],n,[0,0,0],{add:[[he(.1,.1,.1,0,-2,10),n]]}),N("pruga",[1,-1].map(r=>[Pe([[21,4.1],[12,5.44],[2,5.84],[-16,5.44],[-34,2.64],[-46,1.3]].map(([a,o],l)=>[[r*(o+.06),-1.6+l*.5,a],[r*(o+.05),-.5+l*.4,a]]),{closed:!1}),e]),[0,0,0],{skin:!0}),N("kabina",[[Pe([[9,.8,.2,2.4],[5,4.6,3.8,2.2],[-2,5,5.4,2.4],[-10,4.6,5,2.8],[-18,2.6,2.2,2.8],[-22,.6,.3,2.6]].map(([r,a,o,l])=>Array.from({length:17},(c,u)=>{let d=u/16*on;return[Xn(d)*a,l+Pn(d)*o,r]})),{closed:!1}),b.glass("#9fc4d6",.36)],...[5,-4].map(r=>[ce(Array.from({length:15},(a,o)=>{let l=o/14*on;return[Xn(l)*(r>0?4.65:5),2.3+Pn(l)*(r>0?3.85:5.4),r]}),.18,7),n])],[0,13,0],{skin:!0}),yr(2.3,.8,-5,.95,"#2a4a6b"),yr(-2.3,.8,-5,.95,"#6b2a2a"),Th(-1.6,24.4,20,b.plastic("#33383c",.35),{back:6}),(()=>{let r=Ys(2.1,4,"#c62f22",25);return r.position.y=-1.6,r.userData.ex=De(0,0,30),r})(),Ah(-3,13,.9),Kf({y:1.4,z:38,c:9,s:19,k:.75,sw:.12,rt:.16,vf:2,vc:12,h:13,vs:.75,rd:.4},n,e),N("stajnitrap",[...[1,-1].flatMap(r=>[[ce([[r*11,-5.6,-8],[r*13,-13.4,-9]],.42,10),b.alu()],Ae(si(2.4,1.3),r*13.2,-13.6,-9)]),[ce([[0,-5,17],[0,-12.4,18]],.4,10),b.alu()],[he(1.7,.2,.5,0,-12.2,18),b.alu()],Ae(si(2.1,1.2),0,-13.9,18)],[0,-9,0])],{spin:!0})},()=>{let n="#f6b81c",e=b.paint(n,.4),[t,i]=Xt(s=>{let r=Rn({...s,st:Ut([[2.4,0,0,16],[53.5,1.4,0,16]],8,8,.5),foil:Nl,gap:5,ribT:.22,spars:[[.25,.6,.4,"spruce","both"],[.65,.5,.4,"spruce","both"]],dbox:[.16,"balsa"],le:.5,te:.1,film:!0,cover:[[-1,200,b.film(n,.9)]],sag:.07}),a=r.userData.W;return r.add(N("krilce",[[Pe([28,40,48].map(o=>[a.up(o,.78,.07),a.up(o,.9,.07),a.up(o,.99,.06),a.lo(o,.99,.06),a.lo(o,.9,.07),a.lo(o,.78,.07)])),e]],[0,0,-5])),r},{},[26,13,0]);return an([t,i,Wn([[16,1.6,1.4,-6,.8],[15,3.4,2.7,-6,.6],[6,3.6,4.6,-5.2,.4],[1,3.7,5.4,-4.6,.35],[-14,3.7,5.2,-4.6,.35],[-30,2.4,3.3,-4.4,.4],[-60,.5,1.2,-3.2,.6]],e,[0,0,0],{add:[1,-1].map(s=>[he(.05,2.8,12,s*3.72,-1.6,-7),b.glass("#8fb7c9",.5)])}),N("pruga",[1,-1].map(s=>[Pe([[13,3.62],[4,3.7],[-14,3.76],[-30,2.46],[-54,.84]].map(([r,a],o)=>[[s*(a+.05),-6+o*.5,r],[s*(a+.05),-5.4+o*.5,r]]),{closed:!1}),b.plastic("#17191b")]),[0,0,0],{skin:!0}),N("vetrobran",[[Pe([[3.5,-.8,4.4],[3.2,.8,.4]].map(([s,r,a])=>[-1,-.6,0,.6,1].map(o=>[o*s,r,a+(1-o*o)*1.4])),{closed:!1}),b.glass("#cfe6ee",.4)]],[0,9,5]),N("glavemotora",[1,-1].flatMap(s=>[11.4,7.6].flatMap(r=>Pg(2.2,1.25).map(([a,o])=>[ae(ae(a,0,0,0,0,s*on/2),s*2.6,-6,r),o]))),[0,-4,9]),yr(0,-4.6,-9.5,.95,"#39424a"),Th(-6,16,24,b.spruce(),{back:3.6}),Ah(-6.4,5,.85),N("upornice",[1,-1].flatMap(s=>[-4,-10.6].map(r=>[ce([[s*3.6,-9,-5],[s*30,.5,r]],.26,8),e])),[0,-6,0]),Kf({y:-2,z:47,c:8,s:14.5,k:.8,sw:.35,rt:1,vf:1,vc:9.6,h:9,vs:.7,rd:1},e,e),N("stajnitrap",[...[1,-1].flatMap(s=>[[ce([[s*3,-9.4,2],[s*9,-16,2]],.34,9),e],[ce([[s*3,-9.4,-4],[s*9,-16,1.8]],.28,9),e],[ce([[0,-11.6,1],[s*9,-16,2]],.22,9),b.steel()],Ae(si(2.9,2,n),s*10,-16,2)]),[ce(yt([[0,-4.4,-57],[0,-6.6,-60],[0,-7.2,-62]],5),.14,7),b.steel()],Ae(si(.9,.5),0,-7.6,-62)],[0,-9,0])],{spin:!0})},()=>{let n=b.balsaL(),e=b.balsaD(),t=b.tissue("#efe6d0",.55),i=b.plastic("#5b5348",.9),s=5,r=-13,a=-44,o=12.4,l=.16,c=V=>{let ue=V.toNonIndexed();return ue.computeVertexNormals(),ue},u=V=>V>s?Fe(3.1,1.75,((V-s)/(o-s))**1.5):V>r?3.1:Fe(3.1,.42,(r-V)/(r-a)),d=V=>V>s?Fe(-4.5,-2.5,((V-s)/(o-s))**1.6):V>r?-4.5:Fe(-4.5,.5,((r-V)/(r-a))**1.08),h=V=>V>s?Fe(1.5,.75,(V-s)/(o-s)):V>r?2.5:Fe(2.5,1.9,(r-V)/(r-a)),m=V=>V>s?.7:V>r?1.35:Fe(1.35,.3,(r-V)/(r-a)),g=(V,ue,Me=9)=>Array.from({length:Me+1},(be,$e)=>Fe(V,ue,$e/Me)),_=(V,ue,Me)=>[c(Pe(g(ue,Me).map(be=>[[V*u(be),d(be),be],[V*u(be),h(be),be],[V*(u(be)-l),h(be),be],[V*(u(be)-l),d(be),be]]),{flip:V>0})),n],f=(V,ue,Me)=>[Pe(g(V,ue).map(be=>{let $e=Array.from({length:13},(fe,Oe)=>Oe/12*on),it=u(be),ee=m(be),xe=h(be);return[...$e.map(fe=>[Xn(fe)*it,xe+Pn(fe)**.75*ee,be]),...$e.reverse().map(fe=>[Xn(fe)*(it-l),xe+Pn(fe)**.75*(ee-l),be])]}),{flip:!0}),Me],p=(V,ue)=>[c(Pe(g(V,ue).map(Me=>[[-u(Me),d(Me),Me],[u(Me),d(Me),Me],[u(Me),d(Me)+l,Me],[-u(Me),d(Me)+l,Me]]))),n],x=[2.6,.2,-2.2,-4.6,-8,-10.3].map(V=>[[V,.35],[V+1.35,.35],[V+1.35,1.6],[V,1.6]]),y=V=>[gt([[r,d(-5)],[s,d(-5)],[s,2.5],[r,2.5]],l,"zy",x).translate(V*(3.1-l/2),0,0),n],M=V=>[ce([[-u(V)-.012,d(V),V],[-u(V)-.012,h(V),V],...Array.from({length:13},(ue,Me)=>{let be=on-Me/12*on;return[Xn(be)*(u(V)+.012),h(V)+Pn(be)**.75*m(V)+.012,V]}),[u(V)+.012,d(V),V]],.018,5),i],T=V=>[ce([[-12.4,-3.4],[-12.4,1.9],[-10-.1,1.9],[-10.1,-3.4],[-12.4,-3.4]].map(([ue,Me])=>[V*3.105,Me,ue]),.016,5),i],S=V=>{let ue=u(V)-l,Me=d(V)+l,be=h(V);return[[he(ue*2,.55,.2,0,Me+.27,V),e],[he(ue*2,.5,.2,0,be-.1,V),e],...[1,-1].map($e=>[he(.5,be-Me,.2,$e*(ue-.25),(Me+be)/2,V),e])]},v=()=>{let ue=N("zvezdasti",[[Ft([[0,-.5],[.7,-.5],[.75,.3],[.45,.7],[.2,1],[0,1]],28),b.cast()],...Eh(9,ee=>[...[.86,1.02,1.18,1.34,1.5,1.66].map(xe=>[ae(Dt(.33,.12,-.035,.035,18),Xn(ee)*xe,Pn(ee)*xe,0,0,on/2,0).rotateZ(0),b.alu("#565d62")]),[ce([[Xn(ee)*.6,Pn(ee)*.6,0],[Xn(ee)*2*.9,Pn(ee)*2*.9,0]],.2,10),b.cast()],[ce([[Xn(ee+.1)*.6,Pn(ee+.1)*.6,.34],[Xn(ee+.06)*2*.88,Pn(ee+.06)*2*.88,.25]],.035,6),b.steel()]]).flat()],[0,0,4]);ue.position.z=-.9;let Me=N("kapota",[[Ft([[1.92,0],[2.06,.16],[2.2,.1],[2.34,-.4],[2.38,-1.4],[2.3,-2.5],[2.16,-2.95],[2.02,-2.95],[2.12,-2.4],[2.16,-1.4],[2.1,-.5],[1.92,0]],48),n],[ce(Array.from({length:41},(ee,xe)=>{let fe=xe/40*2*on;return[Xn(fe)*2.386,Pn(fe)*2.386,-1.5]}),.016,5),i]],[0,0,9]),[be,$e,it]=Th(0,0,24,b.alu("#b9bfc2"),{md:2.4,mh:2.2,back:7});for(let ee of[be,...$e,it])ee.scale.multiplyScalar(.4),ee.position.multiplyScalar(.4),ee.position.z+=.25,ee.userData.ex=De(0,0,ee===be?-4:13);return[Me,ue,be,...$e,it]},w=V=>Fe(12.6,6.5,(V-3.1)/45.4),P=V=>Fe(0,-7.4,(V-3.1)/45.4),C=V=>Fe(-3.55,1.9,(V-3.1)/45.4),D=Ot(.03,.36,.15),F=[3.1,48.5],U=Xt(V=>{let ue=Rn({...V,st:[[3.1,C(3.1),0,12.6],[47.2,C(47.2),P(47.2),w(47.2)],[48.5,C(48.5),P(48.5)-.5,w(48.5)-1]],foil:D,gap:2.95,ribT:.18,spars:[[.32,.42,.34,"balsa","both"]],le:.5,te:.07,leM:n,leG:0,teM:n,cover:[[-1,99,t]],sag:.05},0),Me=ue.userData.W,be=V.side;ue.add(N("dbox",[[Pe([3.1,4.4,5.7].map(it=>[...[0,.02,.06,.14,.3,.5,.7,.88,1].map(ee=>Me.up(it,ee,.05))]),{closed:!1}),n],[Pe([3.1,4.4,5.7].map(it=>[...[0,.02,.06,.14,.3,.5,.7,.88,1].map(ee=>Me.lo(it,ee,.05))]),{closed:!1}),n]],[0,2,0],{skin:!0}));let $e=jt({side:be,id:"dvokrilo",ex:[0,-.6,-5],foil:Ot(.02,.3,.13),mat:n,res:3,st:[[3.4,C(3.4)-.42,-13,3.5],[30,C(30)-.34,P(30)-w(30)-.32,2.75],[49.6,C(49.6)-.28,P(49.6)-w(49.6)-.1,2.2]]});return ue.add($e),ue.add(N("nosackrilca",[6.4,14,22,30,38,46].map(it=>{let ee=Me.lo(it,.93,-.05),xe=ee[2];return[he(.14,.6,1.5,ee[0],ee[1]-.1,xe-.5),e]}),[0,-1,-2])),ue},{},[15,6,0]),G=[1,-1].map(V=>{let Me=N("gondola",[[Pe([[-2.7,1.98,1.98,0],[-4.6,1.7,1.75,.02],[-6.6,1.25,1.35,.1],[-9.4,.75,.95,.35],[-12.4,.3,.45,.7],[-14,.06,.1,.95]].map(([be,$e,it,ee])=>Ai(be,$e,it,ee,0,28)),{}),n],...v()],[V*5,0,13]);return Me.position.set(V*14.6,C(14.6)+.15,P(14.6)+6.6),Me.rotation.y=V*.075,Me}),O=N("gondola",v(),[0,0,15]);O.position.set(0,-.85,16);let H=N("nos",[[Pe(g(s,o,8).map(V=>{let ue=((V-s)/(o-s))**1.4,Me=u(V),be=d(V),$e=h(V)+m(V)*.6,it=(be+$e)/2,ee=($e-be)/2;return Ai(V,Fe(Me,1.95,ue),Fe(ee,1.95,ue),Fe(it,-.85,ue),0,36,Fe(.42,1,ue))}),{}),n],[_t(1.95,o,13.4,36).translate(0,-.85,0),e]],[0,0,8]),z=[3.6,6.9],Z=[[s+2.6,1.9,1.75],[s+.4,2.55,3.55],[s-1.2,2.75,3.8]],q=N("kabina",[[Pe(Z.map(([V,ue,Me])=>[[-ue,1.7,V],[-ue*.92,Me-.45,V],[-ue*.5,Me,V],[ue*.5,Me,V],[ue*.92,Me-.45,V],[ue,1.7,V]]),{closed:!1}),b.glass("#b9d3dc",.32)],...Z.map(([V,ue,Me])=>[ce([[-ue,1.7,V],[-ue*.92,Me-.45,V],[-ue*.5,Me,V],[ue*.5,Me,V],[ue*.92,Me-.45,V],[ue,1.7,V]],.07,6),n]),...[-1,-.92,-.5,0,.5,.92,1].map(V=>[ce(Z.map(([ue,Me,be])=>[V*Me,Math.abs(V)>.95?1.7:Math.abs(V)>.9?be-.45:be,ue]),.06,6),n])],[0,6,3],{skin:!0}),$=[1,-1].map(V=>{let ue=yr(0,0,0,.52,"#4b5560");return ue.position.set(V*1.15,.75,4.6),ue}),se=Ah(-2.2,2,.55);se.forEach(V=>{V.userData.ex.multiplyScalar(.55)});let de=1.75,Se=-36.4,Q=N("horizontalac",[...Xt(Rn,{st:[[.2,de,Se,4.4],[15.6,de,Se-.5,3.7],[16.3,de,Se-.9,2.9]],foil:Hn,gap:3.1,ribT:.16,pre:"s_",id:"horizontalacpola",le:.34,te:.1,leM:n,leG:0,teM:n,spars:[],cover:[[-1,99,t]],sag:.03,k:.5},[3,0,0]),N("kormilovisine",Xt(jt,{st:[[.35,de,Se-4.55,2.5],[15.9,de,Se-4.35,2.2],[17.7,de,Se-4.1,2.3]],foil:Hn,mat:n,id:"kormilovisine",res:2}),[0,0,-4])],[0,5,-8]),we=-36.6,Te=N("vertikalac",[Rn({vert:!0,st:[[1.9,0,we,5.4],[6.6,0,we-2.6,2.8]],foil:Hn,gap:1.6,ribT:.15,pre:"v_",id:"peraja",le:.34,te:.12,leM:n,leG:0,teM:n,spars:[],cover:[[-9,99,t]],sag:.02,k:.5}),N("kormilo",[[gt([[-42.15,1],[-42.15,7.3],[-42.5,7.65],[-46.2,7.5],[-46.9,6.9],[-47.3,1.6],[-46.9,1.1]],.3,"zy",[],.1),n]],[0,0,-5])],[0,10,-8]),We=N("stajnitrap",[...[1,-1].flatMap(V=>[[ce([[V*6.6,C(6.6)-.7,-2.6],[V*6.9,-8.9,-2]],.26,9),n],[ce([[V*3,d(0)+.1,-.6],[V*6.9,-8.9,-2]],.16,8),e],[ce([[V*3,d(0)+.1,-5.4],[V*6.9,-8.9,-2]],.16,8),e],Ae(si(1.75,.85),V*7.4,-8.9,-2)]),[ce([[0,d(-40.5),-40],[0,-1.6,-41.6]],.12,7),b.steel()],Ae(si(.72,.4),0,-1.9,-41.8)],[0,-7,0]);return an([U,G,O,H,q,$,se,N("trup",[y(1),y(-1),...[1,-1].map(V=>_(V,r,a)),p(s,r),p(r,a),f(s-1.2,r,n),f(r,a,n),M(r),M(-27),T(1),T(-1)],[0,0,0],{skin:!0}),N("pregrada",[s-.3,-.9,-5.9,-12.8,-19,-26,-33].flatMap(S).concat([[he(2*u(-43.6)-.3,1.6,.5,0,1.2,-43.6),e]]),[0,0,0]),N("prozori",[1,-1].map(V=>[he(.04,1.5,15.4,V*2.88,1,-3.4),b.glass("#8fb0bd",.4)]),[0,0,0],{skin:!0}),Q,Te,We,N("upornice",[1,-1].map(V=>[ce([[V*.9,d(-38)+.2,-38],[V*7.4,de-.15,-38.6]],.12,7),n]),[0,-3,-3])],{spin:!0})}];nn.Školski=[()=>{let e=Ot(.022,.35,.04),t=[[0,0,0,6.9],[7.5,.95,-.75,6.2],[14.2,4.5,-3,3.9]],i=u=>u>-7?-.42+.42:-.42+.42-(-7-u)*.012,s=u=>u>1?-.42-.5:Fe(-.42-.5,-.42+.02,Math.min(1,(1-u)/19)),r=[12,9,5,1,-4,-9,-14,-19.6],a=(u,d,h,m)=>Pe(r.map(g=>{let _=i(g)-s(g),f=s(g)+_*h,p=s(g)+_*m;return[[u,f,g],[d,f,g],[d,p,g],[u,p,g]]}),{cap:!0}),o=Xt(jt,{st:t,foil:e,mat:b.balsaL(),id:"krilo",res:.5},[7,4,0]),l=o[0].userData.W,c=(u,d)=>[ce(Array.from({length:9},(h,m)=>{let g=l.up(u,m/8*.98+.01,.012);return[d*g[0],g[1],g[2]]}),.035,5),b.tissue("#c8924a",.85)];return an([o,N("spojlepak",[c(.02,1),c(7.5,1),c(7.5,-1),...[-1,1].map(u=>[ce([[u*.21,-.42+.45,.1],[u*.21,-.42+.45,-6.8]],.05,5),b.tissue("#c8924a",.8)])],[0,6,0]),N("trup",[[a(-.2,-.07,0,1),b.balsaL()],[a(-.07,.07,.01,.99),b.balsaD()],[a(.07,.2,0,1),b.balsaL()]],[0,-3,0]),N("olovo",Array.from({length:13},(u,d)=>{let h=11.9-d*.095;return[ce([[-.235,s(h)-.03,h],[.235,s(h)-.03,h],[.235,i(h)+.03,h],[-.235,i(h)+.03,h],[-.235,s(h)-.03,h]],.055,5),b.plastic("#16181a",.9)]}),[0,0,5]),N("horizontalac",Xt(jt,{st:[[0,-.42+.33,-16.2,3],[4.7,-.42+.33,-17,2]],foil:Cg,mat:b.balsaL(),id:"horizontalacpola",res:.5},[0,0,0]),[0,3,-6]),N("vertikalac",[jt({vert:!0,st:[[-.42+.36,0,-16.2,3],[-.42+4.2,0,-17.2,1.9]],foil:Cg,mat:b.balsaL(),id:"peraja",res:.5})],[0,6,-5])])},()=>{let e=b.tissue("#e0341a",.75),t=(o,l)=>[ce([...o,o[0],o[1]].map(c=>c),l,4),b.balsa()],i=o=>{let l=new zn(o.map(([u,,d])=>new le(u,d))),c=new fl(l);return c.rotateX(on/2),c},s=o=>N("krilo",[N("okvir",[[ce([[0,0,0],[o*25,4.6,0]],.16,4),b.balsa()],[ce([[0,0,-8],[o*25,4.6,-8]],.16,4),b.balsa()],...[0,8.3,16.6,25].map(l=>[ce(Array.from({length:7},(c,u)=>[o*l,l*.184+Pn(u/6*on)*.55,-8*u/6]),.12,4),b.balsa()])],[0,0,0]),N("presvlaka",[[Pe([0,8.3,16.6,25].map(l=>Array.from({length:9},(c,u)=>[o*l,l*.184+.1+Pn(u/8*on)*.55,-8*u/8])),{closed:!1}),e]],[0,4,0],{skin:!0})],[o*7,6,0]),r=Array.from({length:4},(o,l)=>[ce(Array.from({length:60},(c,u)=>{let d=u/59,h=d*40+l*on/2,m=.22*Math.min(1,Pn(d*on)*6+.1);return[Xn(h)*m,-2.4-1.1+Pn(h)*m,Fe(12.4,-20,d)]}),.09,5),b.latex()]),a=[0,on].map(o=>{let l=N("krakelise",[Gn(7.6,1.9,13,b.plastic("#e0341a",.35),{r0:.4})],[0,0,6]);return l.rotation.z=o+on/2,l.position.set(0,-2.4-1.1,15.2),l});return an([s(1),s(-1),N("trup",[[he(.6,.85,36,0,-2.4,-4),b.spruce()]],[0,0,0]),N("pilon",[[gt([[1.6,-2.4+.4],[.4,0],[-8.4,0],[-9.4,-2.4+.4]],.3,"zy"),b.balsa()]],[0,3,0]),N("nosacelise",[[he(.9,.9,2.2,0,-2.4-.1,13.4,.1),b.plastic("#f2f2ee")],[he(.4,1.4,.5,0,-2.4-.9,14.2),b.plastic("#f2f2ee")],[ce(yt([[0,-2.4-1.1,15.9],[0,-2.4-1.1,13.2],[0,-2.4-.85,12.8],[0,-2.4-1.1,12.2],[0,-2.4-1.3,12.5]],6),.06,7),b.steel()]],[0,0,3]),a,N("gumenimotor",r,[0,-5,0]),N("kukagume",[[ce(yt([[0,-2.4-.3,-20.4],[0,-2.4-1.1,-20.8],[0,-2.4-1.3,-20.2],[0,-2.4-.9,-19.9]],6),.06,7),b.steel()]],[0,-2,-4]),N("horizontalac",[[i([[-10,0,-19],[10,0,-19],[9,0,-24.5],[-9,0,-24.5]]).translate(0,-2.4+.55,0),e],...[[[-10,0,-19],[10,0,-19]],[[-9,0,-24.5],[9,0,-24.5]],[[-10,0,-19],[-9,0,-24.5]],[[10,0,-19],[9,0,-24.5]],[[0,0,-19],[0,0,-24.5]]].map(o=>[ce(o.map(l=>[l[0],-2.4+.55,l[2]]),.12,4),b.balsa()])],[0,3,-5]),N("vertikalac",[[gt([[-19.6,-2.4+.5],[-22,-2.4+7],[-25,-2.4+6.6],[-24.6,-2.4+.5]],.02,"zy"),e],...[[-19.6,.5,-22,7],[-22,7,-25,6.6],[-25,6.6,-24.6,.5],[-24.6,.5,-19.6,.5]].map(([o,l,c,u])=>[ce([[0,-2.4+l,o],[0,-2.4+u,c]],.12,4),b.balsa()])],[0,6,-4])],{spin:!0})}];var{sin:Ks,cos:Zs,PI:kt,abs:Ig,max:Ch,sqrt:Lg}=Math,Rh=ys,ho=bs,Mn=(n,e,t,i)=>(n.userData.ex=De(e,t,i),n),Ng=n=>Pe(n.map(([e,t,i,s])=>Array.from({length:17},(r,a)=>{let o=a/16*kt;return[Zs(o)*t,s+Ks(o)*i,e]})),{closed:!1});function hM(){let i=Ot(.024,.32,.082),s=Ut([[0,0,0,22],[70,3.2,-.8,20],[108,6.6,-3.4,14.5],[125,9.4,-6.4,8.6]],6,8,.7),r=[[0,30,"#f4f4ef"],[30,70,"#f4f4ef","#12211f"],[70,82,"#ffc21a","#ffc21a"],[82,1e9,"#f4f4ef","#12211f"]],[a,o]=Xt(vs,{st:s,foil:i,cols:r,ail:[72,116],hinge:.76,ailC:"#ffc21a",sparS:.3},[38,14,0]);[a,o].forEach((m,g)=>{let _=g?-1:1,f=m.userData.W;m.add(N("zakrilce",[[Pe([8,38,69].map(p=>[f.up((_*p<0,p),.77,.05),f.up(p,.88,.06),f.up(p,.99,.05),f.lo(p,.99,.05),f.lo(p,.88,.05),f.lo(p,.77,.05)])),b.paint("#f4f4ef")]],[0,0,-5]));for(let[p,x]of[[36,-10],[78,-9.6]])m.add(Mn(Ae(Yt(.62),_*p,f.up(p,.45)[1]-.5,x,0,kt/2),0,-8,0))}),o.add(_s(o.userData.W,32,66,.2,.66,Xs("solar","AK SOMBOR","#12211f",{w:1024,h:180}),{d:.05})),a.add(_s(a.userData.W,88,98,.25,.62,vh(),{d:.05}));let l=Mn(Ae(Zi(3,4),0,-2.2,38-6.4),0,0,12),c=[0,kt].map(m=>{let g=N("krakelise",[Gn(17.5,2.7,14,b.carbon(),{r0:1.7})],[0,0,22]);return g.rotation.z=m+kt/2,g.position.set(0,-2.2,38+1.2),g}),u=m=>{let g=N("horizontalacpola",[],[m*9,9,-14],{side:m}),_=jt({st:Ut([[0,0,0,12.5],[27,0,-3.6,7]],3.4,7),foil:Hn,mat:b.paint("#f4f4ef"),id:"horizontalacpola",res:1});return g.add(_),g.add(N("kormilovisine",[[gt([[1.5,-9.7],[26.4,-9.2],[25.6,-11.6],[1.5,-12.9]],.32,"xz").translate(0,.02,0),b.paint("#ffc21a")],wh(3,-.5,-10)],[0,0,-5])),g.position.set(m*.5,-2.2+1.5,-82),g.rotation.z=m*38*kt/180,m<0&&(g.scale.x=1),g},d=u(1),h=u(-1);return h.children[0].rotation.z=kt,h.children[1].scale.x=-1,h.rotation.z=-38*kt/180,an([a,o,Wn([[38,1.75,1.75,-2.2,1],[35,2.05,2.1,-2.2,.95],[28,2.5,2.9,-2.2,.85],[20,2.75,3.4,-2.2+.1,.85],[4,2.7,3.2,-2.2+.2,.85],[-14,2.3,2.6,-2.2+.4,.9],[-30,1.4,1.5,-2.2+.8,1]],b.paint("#f4f4ef"),[0,-3,5]),N("poklopac",[[Ng([[31,.5,.3,-2.2+2.4],[27,2.2,2,-2.2+1.5],[20,2.6,2.9,-2.2+1.6],[10,2.5,2.7,-2.2+1.8],[5.5,.8,.4,-2.2+3.2]]),b.glass("#1d3a4a",.72)]],[0,11,5],{skin:!0}),vr(-29,-96,1.35,.75,-2.2+.8,-2.2+1.5,b.carbon(),[0,0,-14]),d,h,N("lezistestaba",[[he(1.6,.5,9,0,-2.2+1.9,-87,.2),b.carbon()]],[0,4,-10]),l,c,Mn(Ae(Ys(1.75,3.4,"#ffc21a",0),0,-2.2,38+.2),0,0,30),Mn(Ae(bn(3,2.2,10.5,"3S 2200 mAh",{r:.12}),0,-2.2-.2,21),-14,-12,2),Mn(Ae(Ss(.85),0,-2.2-.3,13),12,-10,2),Mn(Ae(Ei(),0,-2.2+.2,3),-11,-11,0),Mn(Ae(Ms(),0,-2.2+.3,-4),12,-9,0),Mn(Ae(Il(),0,-2.2+.4,-9),-9,-8,-2),N("klizac",[[ce(yt([[0,-2.2-3.2,18],[0,-2.2-3.55,8],[0,-2.2-3.1,-6]],8),.22,8),b.rubber("#22282b")]],[0,-6,0])],{spin:!0})}function dM(){let n=b.paint("#f1ede0"),e=b.paint("#1c5a63"),t=b.paint("#f0a818"),i=-5.4,s=Ut([[0,0,0,25],[28,.6,0,25],[84,4.4,-3.2,16]],6,6),[r,a]=Xt(vs,{st:s,foil:Ul,cols:[[0,34,"#f1ede0"],[34,60,"#f1ede0","#1c5a63"],[60,68,"#f0a818"],[68,1e9,"#1c5a63","#1c5a63"]],ail:[44,80],hinge:.75,ailC:"#f1ede0",sparS:.3},[34,16,0]);[r,a].forEach((c,u)=>{let d=u?-1:1,h=c.userData.W;c.add(N("zakrilce",[[Pe([7,24,42].map(m=>[h.up(m,.74,.06),h.up(m,.87,.07),h.up(m,.99,.06),h.lo(m,.99,.06),h.lo(m,.87,.06),h.lo(m,.74,.06)])),b.paint("#1c5a63")]],[0,-1,-6]));for(let m of[16,58])c.add(Mn(Ae(Yt(.8),d*m,h.up(m,.5)[1]-1.2,-12,0,kt/2),0,-9,0))}),a.add(_s(a.userData.W,36,58,.2,.62,Xs("teretnjak","SOMBOR","#1c5a63",{w:800,h:190}),{d:.06}));let o=c=>{let u=c*27,d=N("gondola",[],[c*5,-4,16],{side:c}),h=Wn([[13.6,2.2,2.2,-1.4,1],[12,2.9,2.9,-1.4,.95],[4,3.2,3.3,-1.5,.85],[-10,2.6,2.7,-1.6,.85],[-22,.8,1,-1,.9]],e,[0,-3,0],{id:"gondolaoplata"});d.add(h,Mn(Ae(Zi(3,2.9),0,-1.4,9.2),0,0,9),Mn(Ae(Ss(.8),0,-1.9,1),c*7,-4,0));for(let m of[0,kt]){let g=N("krakelise",[Gn(12,2.6,13,b.plastic("#1b1d20",.35),{r0:.8,rev:c<0})],[0,0,17]);g.rotation.z=m+kt/2,g.position.set(0,-1.4,14.4),d.add(g)}return d.add(Mn(Ae(Ys(2.15,3.8,"#f0a818",0),0,-1.4,13.6),0,0,25)),d.position.set(u,.4,0),d},l=c=>jt({vert:!0,st:Ut([[i+7,0,-64,19],[i+27,0,-72,11.5]],3,6),foil:Hn,mat:n,id:"peraja",res:1.4});return an([r,a,o(1),o(-1),Wn([[38,1.2,1.1,i-1.6,.9],[35.5,3.6,3.4,i-1.2,.75],[30,5.4,5.6,i-.6,.55],[20,6.3,6.9,i,.42],[0,6.4,7.1,i,.38],[-22,6.3,6.9,i+.1,.4],[-40,5,5.2,i+1.9,.5],[-60,2.9,3.1,i+4.2,.6],[-80,.8,1.5,i+5.6,.7]],n,[0,-4,0],{add:[he(.05,.05,.05,0,i,0)].map(c=>[c,n])}),N("pruga",[1,-1].flatMap(c=>[[Pe([[31,5.25],[20,6.28],[0,6.4],[-22,6.28],[-40,4.98],[-60,2.88]].map(([u,d],h)=>[[c*(d+.26),i-1.8+[0,0,0,.1,1.6,3.6][h],u],[c*(d+.26),i+.6+[0,0,0,.1,1.4,3.1][h],u]]),{closed:!1}),e],...[14,8,2,-4,-10].map(u=>[he(.05,2,2.6,c*6.5,i+2.4,u,.02),b.glass("#20323c",.85)])]),[0,0,0],{skin:!0}),N("kabina",[[Ng([[35,.4,.2,i+1.6],[32,4.5,3.4,i+1.4],[27,5.7,5.5,i+1.6],[22,6.2,6.1,i+1.7],[20,5.9,5.4,i+1.7]]),b.glass("#29414e",.72)]],[0,9,9],{skin:!0}),N("rampa",[[gt([[-24,i-6.75],[-42,i-3],[-41.6,i-2.6],[-24,i-6.3]],9.4,"zy"),e],...[-28,-33,-38].map(c=>[he(8.6,.12,.5,0,i-5.85+(-28-c)*.208,c),b.alu()])],[0,-7,-8]),N("vertikalac",[l(),N("kormilo",[[gt([[-83.2,i+7.6],[-83.4,i+25.6],[-87,i+25],[-90,i+7.6]],.5,"zy"),t]],[0,0,-6])],[0,11,-12]),N("horizontalac",[...Xt(jt,{st:Ut([[0,i+26,-74,15],[31,i+26,-76.6,10]],4,6),foil:Hn,mat:n,id:"horizontalacpola",res:1.4},[0,0,0]),N("kormilovisine",[[gt([[-29,-86.4],[29,-86.4],[28,-89.6],[0,-92],[-28,-89.6]],.45,"xz").translate(0,i+26,0),e]],[0,0,-7])],[0,18,-16]),Mn(Ae(bn(4.2,3,13,"4S 3300 mAh",{r:.14}),0,i-1.5,15),-16,-13,5),Mn(Ae(Ei(),0,i-2,2),14,-12,0),Mn(Ae(Ms(),0,i+5,0),-9,9,0),Mn(Ae(Yt(.9),2,i-2,-14,0,kt/2),13,-10,-4),Mn(Ae(Yt(.9),-2,i-2,-14,0,kt/2),-13,-10,-4),Yf([...[1,-1].map(c=>({s:c,at:[c*7.2,i-5.2,-6],len:7,r:3.1,w:1.7,two:!0,ax:"z",ang:-c*1.75})),{at:[0,i-4.6,27.6],len:8.1,r:2.5,w:1.2,two:!0,ax:"x",ang:1.7}])],{spin:!0})}function fM(n){let e=b.paint("#f4f2e9"),t=b.paint("#cf2f14"),i=s=>Wn([[34,.3,.3,n+1.9,.9],[32,1.7,1.3,n+1.2,.7],[26,3,2.3,n+.3,.55],[12,3.5,2.9,n-.2,.45],[-7,3.5,3,n-.2,.42],[-7.6,3.5,2.4,n+.4,.42],[-24,2.8,1.9,n+.9,.5],[-38,1.1,.9,n+1.8,.7]],e,[s*5,-9,0],{id:"plovak",add:[[Pe([[30,2.1],[18,3.42],[2,3.56],[-22,2.96]].map(([r,a])=>[[a+.2,n-.1,r],[a+.16,n+.9,r]]),{closed:!1}),t],[Pe([[30,2.1],[18,3.42],[2,3.56],[-22,2.96]].map(([r,a])=>[[-a-.2,n-.1,r],[-a-.16,n+.9,r]]),{closed:!1}),t],[gt([[-37,n+2.4],[-37,n-1.6],[-39.4,n-1.6],[-39,n+2.4]],.22,"zy"),b.alu()]]});return[1,-1].map(s=>{let r=i(s);return r.position.x=s*15,r.userData.side=s,r}).concat(N("upornice",[...[1,-1].flatMap(s=>[[14,13],[-9,-10]].flatMap(([r,a])=>[[ce([[s*3.6,-8.6,r],[s*14.6,n+2.6,a]],.3,9),b.alu()]])),...[13,-10].map(s=>[ho(.28,-14.8,14.8,10).translate(0,n+2.4,s),b.alu()]),...[1,-1].map(s=>[ce([[s*3.6,-8.8,14],[s*14.6,n+2.6,-10]],.1,6),b.steel()])],[0,-5,0]))}var pM=()=>Sh({built:!0,y:-5,mz:25,prop:28,bz:12,sr:2.6,sl:4.4,sc:"#cf2f14",propM:b.spruce(),w:{span:156,st:[[0,0,0,25],[78,5,0,25]],cover:Vn([30,"#ffc21a",.74],[36,"#f4f2e9",.72],[70,"#ffc21a",.74],[90,"#cf2f14",.74]),ail:[44,74],sy:1.8,ailC:"#f4f2e9"},sec:[[25,2.9,3,-5,.7],[20,4.1,4.4,-5,.45],[2,4.4,5.3,-5,.36],[-24,4.2,5,-5,.36],[-60,2.2,2.8,-4,.42],[-92,.7,2,-3,.5]],frames:[[7.6,8.2,18],[8,9.6,2],[7.8,9,-22],[5,6,-46]],fm:b.film("#ffc21a",.9),t:{y:-2.4,z:73,c:15,s:29,h:21,m:b.paint("#f4f2e9"),r:b.paint("#cf2f14")},canopy:[[3.4,4.1,.4,-1],[2,4.2,1.5,-.8],[-.4,4.1,1.8,-1]],extra:[fM(-20.5)]}),Dg=(n,e)=>Array.from({length:n},(t,i)=>e(i/n*2*kt,i));function mM(){let n=b.paint("#cf2f14"),e=b.paint("#f4f4ef"),t=b.paint("#17191b"),i=b.carbon(),s=b.alu("#aab2b8"),r=b.alu("#cf2f14"),a=b.plastic("#1d2124",.4),o=11.4,l=-68,c=1.6,u=[];u.push(N("ramheli",[...[1,-1].map(f=>[gt([[15,-6],[15,-2.6],[7,1.2],[4.6,5.4],[-4.6,5.4],[-8,2.6],[-14,2.2],[-14,-1.4],[-7,-3],[-3,-7.4],[8,-7.4]],.22,"zy",[[[11,-4.6],[11,-3],[7.4,-1],[6,-4.6]],[[2.6,1.4],[2.6,4],[-2.6,4],[-2.6,1.4]],[[3.8,-5.6],[2,-2],[-2,-2],[-1.6,-5.6]]]).translate(f*2.3,0,0),i]),...[[12,-5],[6,3],[-5,4],[-11,.6],[-3,-5],[6,-6.6]].flatMap(([f,p])=>[[ae(ho(.34,-2.2,2.2,14),0,p,f),s],...[1,-1].map(x=>[ae(ho(.3,0,.18,6),x*2.42-(x<0?.18:0),p,f),b.steel()])])],[0,-2,0]));let d=[[25,.25,.3,-3.2],[23.6,1.9,1.9,-3.1],[20,3.5,3.9,-2.4],[15,4.4,5.8,-1.2],[9,4.7,7,.1],[2,4.5,6.9,.4],[-4,3.9,5.2,.9],[-8.5,3.2,3.8,1.3]],h=(f,p,x=0,y=26)=>d.map(([M,T,S,v])=>Array.from({length:y+1},(w,P)=>{let C=Fe(f,p,P/y),D=Zs(C),F=Math.sin(C);return[Math.sign(D)*Ig(D)**.86*(T+x),v+Math.sign(F)*Ig(F)**.9*(S+x),M]}));u.push(N("kabina",[[Pe(h(-.62,.42),{closed:!1}),e],[Pe(h(kt-.42,kt+.62),{closed:!1}),e],[Pe(h(.42,kt-.42),{closed:!1}),n],[Pe(h(-.62,-kt/2+.34),{closed:!1,flip:!0}),t],[Pe(h(kt+.62,3*kt/2-.34),{closed:!1}),t],[Pe(d.slice(1,5).map(([f,p,x,y])=>Array.from({length:19},(M,T)=>{let S=Fe(.5,kt-.5,T/18);return[Zs(S)*(p+.1),y+Ks(S)*(x+.1),f]})),{closed:!1}),b.glass("#1f3038",.82)],...[1,-1].map(f=>[Pe(d.slice(2,7).map(([p,x,y,M])=>[.06,.2].map(T=>[f*(Zs(T)*x+.07),M+Ks(T)*y,p])),{closed:!1}),b.paint("#ffc81e")])],[0,0,26],{skin:!0}));let m=Ae(Zi(4.4,3.6),0,-1.6,4.6,-kt/2);m.userData.ex=De(0,-13,4),u.push(m),u.push(N("glavnizupcanik",[[ae(_i(3.7,56,-.35,.35),0,2.6,0,-kt/2),b.plastic("#f0efe9")],[ae(_t(1.1,-.6,.9,24),0,2.6,0,-kt/2),r],[ae(_i(.72,12,-.6,.6),0,2.6,4.6,-kt/2),b.steel()]],[0,-9,-6])),u.push(N("vratilo",[[Rh(.42,-4.4,o+.6,20),b.steel()],...[4.6,.4,-3.4].map(f=>[Rh(1.05,f-.3,f+.3,24),s])],[0,9,0])),u.push(N("ciklicna",[[Rh(2.1,6.5,6.9,40),s],[Rh(1.75,6.95,7.4,40),r],[ae(new pn(.85,20,14),0,6.9,0),b.brass()],...Dg(3,f=>[ae(new pn(.26,12,8),Zs(f+.5)*2.5,6.7,Ks(f+.5)*2.5),b.steel()]),...Dg(2,f=>[ce([[Ks(f)*2.2,7.2,Zs(f)*2.2],[Ks(f+.5)*2.7,o-.3,Zs(f+.5)*2.7]],.13,8),b.steel()])],[0,12,0])),[[1,4.4],[-1,4.4],[1,-7]].forEach(([f,p],x)=>{let y=Ae(Yt(.95),f*.5,p>0?1.6:.4,p,0,f*kt/2,0);y.userData.ex=De(f*13,2,x===2?-8:5),u.push(y,N("poluge",[[ce([[f*2.9,p>0?3:1.8,p],[f*2.2,6.6,p>0?1.3:-2.2]],.12,8),b.steel()]],[f*13,5,0]))});let g=N("rotor",[],[0,20,0]);g.add(N("glavarotora",[[ae(he(2.2,1.5,1.3,0,0,0,.2),0,0,0),s],[_t(.75,-.5,1.1,20),r],[ho(.36,-4.6,4.6,16),b.steel()],...[-1,1].flatMap(f=>[[ae(he(2.5,1.7,1.15,0,0,0,.2),f*3.4,0,0),r],[ae(ho(.62,0,.5,16),f*1.75-.25,0,0),b.rubber()],[ae(he(1.7,1.5,.28,0,0,0,.1),f*5.1,0,.5),s],[ae(he(1.7,1.5,.28,0,0,0,.1),f*5.1,0,-.5),s],[ae(_t(.2,-.85,.85,12),f*5.3,0,0),b.steel()],[ae(he(.5,1.5,.3,0,0,0,.1),f*3.3,f*1.4,0),s]])],[0,0,0]));for(let f of[-1,1])g.add(N("krakrotora",[[Pe([4.7,6,7.4,20,40,54,57.4,59.5,60].map((p,x)=>{let y=[1.1,2.2,4.9,5.2,5.2,5.2,5,4,2.6][x],M=[.5,.5,.62,.62,.6,.55,.5,.36,.14][x];return Array.from({length:22},(T,S)=>{let v=S/22*2*kt,w=.5-.5*Zs(v),P=Math.sign(Ks(v))*Lg(Ch(0,w))*Ch(0,1-w)**.8*1.5*M;return[f*p,f*(y*.32-y*w),P*.62]})}),{flip:f<0}),i],...[[44,"#cf2f14"],[48.5,"#f4f4ef"]].map(([p,x])=>[Pe([p,p+4.4].map(y=>Array.from({length:22},(M,T)=>{let S=T/22*2*kt,v=.5-.5*Zs(S),w=Math.sign(Ks(S))*Lg(Ch(0,v))*Ch(0,1-v)**.8*.95;return[f*y,f*(1.67-5.22*v)+f*.01,w*.62+Math.sign(Ks(S))*.02]})),{flip:f<0}),b.paint(x)])],[f*9,0,0],{side:f}));u.push(Ae(g,0,o,0,-kt/2)),u.push(N("repnacev",[[ae(_t(1.15,l,-12,28),0,c-.4,0),i],[ae(Dt(1.75,1.15,-15.5,-11.5,28),0,c-.4,0),r],...[1,-1].map(f=>[ce([[f*1.9,-4.4,-9],[f*.9,c-1.2,-44]],.3,10),i]),[ae(Dt(1.6,1.15,-45,-43.4,24),0,c-.4,0),r]],[0,0,-14])),u.push(N("repnistab",[[gt([[-11,-47],[-11,-50.4],[11,-50.4],[11,-47],[4,-45.4],[-4,-45.4]],.24,"xz").translate(0,c-1.7,0),n]],[0,-8,-14])),u.push(N("repnireduktor",[[he(2.2,3.4,4.4,0,c-.4,l,.3),s],[ho(.3,-1.2,3.4,14).translate(0,c-.4,l-.6),b.steel()],[he(1.4,.5,.5,1.7,c+.8,l+1,.1),r],[ce([[1.9,c+.9,l+1.2],[2.3,c-.2,-14]],.1,7),b.steel()]],[0,0,-20])),u.push(N("repnoperaje",[[gt([[l+2.4,c-.6],[l-3.4,c+11.4],[l-7.4,c+11.8],[l-4.6,c+1.4],[l-5.6,c-8.6],[l-3.4,c-8.8],[l+1.6,c-2]],.3,"zy").translate(-1.25,0,0),n]],[-9,6,-18]));let _=N("repnirotor",[...[0,kt].map(f=>[ae(Gn(10.5,2.7,3.4,i,{r0:1.5})[0],0,0,0,0,0,f),i]),[_t(.85,-.5,.9,18),r],...[0,kt].map(f=>[ae(he(1,1.7,.9,0,1.4,0,.15),0,0,0,0,0,f),s])],[0,0,22]);return u.push(Ae(_,3.4,c-.4,l-.6,0,kt/2)),u.push(Mn(Ae(bn(4.2,3.4,11.5,"6S 3300 mAh",{r:.15}),0,-4.7,12.6,0,kt),0,-14,8),Mn(Ae(Ss(1.05),0,-4.2,3.4),11,-11,2),Mn(Ae(Ei(),0,.4,-10.6),-12,-5,-8),N("ziroskop",[[he(2.4,1.1,2.4,0,3.1,-10.6,.15),b.plastic("#15181a")],[he(1.7,.02,1.7,0,3.67,-10.6),b.label("flybarless",(f,p,x)=>{f.fillStyle="#cf2f14",f.fillRect(0,0,p,x),f.fillStyle="#fff",f.font="800 60px Commissioner, Arial",f.textAlign="center",f.textBaseline="middle",f.fillText("3 GX",p/2,x/2)})]],[0,9,-12])),u.push(N("skije",[...[1,-1].map(f=>[ce(yt([[f*8.6,-12.2,18],[f*8.4,-13.6,14],[f*8.4,-14,9],[f*8.4,-14,-9],[f*8.4,-13.8,-14]],7),.42,12),a]),...[7.4,-4.4].map(f=>[ce(yt([[-8.4,-13.8,f],[-6.8,-10.4,f],[-2.8,-7.8,f],[2.8,-7.8,f],[6.8,-10.4,f],[8.4,-13.8,f]],7),.46,12),e])],[0,-13,0])),an(u,{spin:!0,heli:!0})}nn.RC.push(hM,dM,pM,mM);var ea={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,e){try{localStorage.setItem(n,e)}catch{}}},{min:fo,max:po,sqrt:gM}=Math,xM=matchMedia("(pointer: coarse)").matches,Ih=new Set,Ug="aks-kvalitet-5",Ol="aks-kvalitet-5-mera",Ph=null;function Lh(){if(Ph===null){Ph="";try{let n=document.createElement("canvas"),e=n.getContext("webgl2")||n.getContext("webgl"),t=e&&e.getExtension("WEBGL_debug_renderer_info");Ph=e?String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)):"none",e?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}}return Ph}var Zf=()=>/swiftshader|llvmpipe|software|basic render/i.test(Lh()),$f=()=>{let n=Lh().match(/ANGLE \([^,]*,\s*(.+?)(?:\s*\(0x|\s+Direct3D|\s+vs_|,|\)$)/);return(n?n[1]:Lh()).replace(/\((R|TM)\)/gi,"").replace(/^ANGLE Metal Renderer: /,"").slice(0,46)};function _M(){let n=Lh(),e=navigator,t=e.deviceMemory||8,i=e.hardwareConcurrency||4,s=e.connection||{},r=1;return Zf()||n==="none"?0:(/nvidia|geforce|quadro|radeon (rx|pro)|apple m\d|arc\b/i.test(n)?r=3:/iris|\bxe\b|radeon|vega/i.test(n)?r=2:/intel|uhd|hd graphics/i.test(n)?r=1:xM&&(r=/adreno.*[78]\d\d|apple gpu|immortalis|mali-g[67]1[05]/i.test(n)?2:1),(t<=4||i<=4)&&(r=fo(r,1)),(t<=2||s.saveData||/(^|-)2g|^3g/.test(s.effectiveType||""))&&(r=0),r)}var Fg=["0","1","2","3","4"],Oi={mode:ea.get(Ug),auto:null};Fg.includes(Oi.mode)||(Oi.mode="auto");var vM=4,Og=()=>Oi.mode==="auto",Dh=()=>{if(Oi.auto===null){let n=ea.get(Ol);Oi.auto=Fg.includes(n)?fo(3,+n):_M()}return Oi.auto},Zt=()=>Og()?Dh():+Oi.mode,Jf=()=>Oi.mode;function Bg(n){Oi.mode=String(n),ea.set(Ug,Oi.mode),Ih.forEach(e=>e("izbor"))}var ia=n=>(Ih.add(n),()=>Ih.delete(n)),kg=()=>[0,0,1,2,2][Zt()],jf=()=>Zt()===0,zg=()=>Zt()>1,Gg=()=>[0,1024,2048,2048,4096][Zt()],Vg=()=>[0,1024,2048,2048,4096][Zt()],Bl=(n,e)=>{let t=Zt(),i=devicePixelRatio||1,s=gM([62e4,125e4,24e5,46e5,9e6][t]/po(1,n*e));return po(.3,fo(t<3?[.6,.85,1.1][t]*fo(i,1.7)**.7:po([1.4,2][t-3],fo(i,[1.75,2.5][t-3])),s))},ta=class{constructor(){this.n=0,this.t=[],this.k=1}skip(){let e=performance.now();if(this.last&&this.t.length<40){let t=e-this.last;if(t<60&&this.t.push(t),this.t.length===40){let i=this.t.slice().sort((s,r)=>s-r)[16];this.k=Zt()===vM?1:po(1,Math.round(1e3/i/62))}}return this.last=e,this.k>1&&++this.n%this.k!==0}},na=class{constructor(e){this.who=e,this.fps=0,this.ds=1,this.reset()}reset(){this.n=0,this.t=0,this.last=0,this.skip=14,this.m=0,this.mt=0}tick(){let e=performance.now(),t=e-this.last;if(this.last=e,(t>700||document.hidden)&&(this.skip=po(this.skip,4),t>5e3||t>700&&this.slow!==void 0&&++this.slow<3))return;if(this.skip-- >0){this.slow=0;return}if(this.m++,this.mt+=t,this.mt>650){let r=this.now=this.m*1e3/this.mt;this.m=this.mt=0;let a=Zt(),o=[.55,.6,.7,.8,1][a];r<44?(this.good=0,this.ds>o&&(this.ds=po(o,this.ds*(r<28?.8:.9)))):r>57&&this.ds<1&&(this.good=(this.good||0)+1)>7&&(this.good=0,this.ds=fo(1,this.ds*1.1))}if(this.n++,this.t+=t,this.t<2600)return;let i=this.n*1e3/this.t;if(this.n=this.t=0,this.fps=i,!Og())return;let s=Dh();i<36&&s>0?(Oi.auto=s-1,ea.set(Ol,Oi.auto),ea.set(Ol+"-pad",s),this.skip=20,this.ds=1,Ih.forEach(r=>r("pad"))):i>57&&s<3&&this.ds===1&&+(ea.get(Ol+"-pad")||9)>s+1&&!this.up&&(this.up=1,ea.set(Ol,s+1))}};var qn=matchMedia("(prefers-reduced-motion: reduce)").matches,sa=matchMedia("(pointer: coarse)").matches,Wg=Object.keys(nn);function $i(n,e={}){let t;try{t=new io({canvas:n,antialias:e.aa!==!1,alpha:!!e.alpha,stencil:!!e.stencil,powerPreference:"high-performance"})}catch{return n.closest("[data-gl]")?.classList.add("nogl"),null}return t.debug.checkShaderErrors=!1,t.toneMapping=Yr,t.toneMappingExposure=e.exp||1.05,t.shadowMap.enabled=e.shadow!==!1,t.shadowMap.type=zs,e.alpha&&t.setClearColor(0,0),t}function $s(n,e,t=.5){let i=new ms(n);e.environment=i.fromScene(new mh,.03).texture,e.environmentIntensity=t,i.dispose()}function ra(n,e=2.4){let t=new pi(16774890,e);return n.add(t,t.target),n.add(new us(14674674,10128240,.5)),t}function Js(n,e,t,i,s){let r=t.getBoundingClientRect(),a=s?i:Math.min(i||(sa?1.75:2),devicePixelRatio||1),o=Math.max(2,Math.round(r.width)),l=Math.max(2,Math.round(r.height));if(n._w!==o||n._h!==l||n._d!==a)return n._w=o,n._h=l,n._d=a,n.setPixelRatio(a),n.setSize(o,l,!1),e&&(e.aspect=o/l,e.updateProjectionMatrix()),!0}var br=(n,e,t)=>n.compileAsync(e,t).catch(()=>{}),Ji=()=>new Promise(n=>window.requestIdleCallback?requestIdleCallback(n,{timeout:250}):setTimeout(n,20)),ep=n=>{let e=document.querySelectorAll("dialog[open]");return e.length>0&&n.closest("dialog")!==e[e.length-1]};function As(n,e,t,i){let s=!1,r=0,a=0,o=0,l=!0,c=!t,u=!1,d=()=>{u||c||(u=!0,Promise.resolve(t()).catch(f=>console.warn(f)).then(()=>{c=!0,m()}))},h=f=>{if(r=0,!l)return;if(!c)return d();if(ep(n)){r=requestAnimationFrame(h);return}let p=(f-a)/1e3,x=Math.min(.05,p||0);a=f,o+=x;let y=e(o,x);s&&y!==!1&&(r=requestAnimationFrame(h))},m=()=>{s&&l&&!r&&(a=performance.now(),r=requestAnimationFrame(h))},g=i&&t&&new IntersectionObserver(f=>{f.at(-1).isIntersecting&&(g.disconnect(),Ji().then(d))},{rootMargin:i});g&&g.observe(n);let _=new IntersectionObserver(f=>{s=f.at(-1).isIntersecting,m()},{rootMargin:"80px"});return _.observe(n),addEventListener("resize",m),{wake:m,stop(){l=!1,_.disconnect(),cancelAnimationFrame(r),removeEventListener("resize",m)}}}var mo=new Map,Nh=(n,e)=>{let t=n+e;if(!mo.has(t)){let i=nn[n][e]();i.userData.k=n,i.userData.i=e,mo.set(t,i),mo.size>(jf()?1:5)&&mo.delete(mo.keys().next().value)}return mo.get(t)},xo=n=>nn[n].length,go=new Map,Hg=n=>{let e=n.clone();return e.userData.box=n.userData.box,e.children.forEach((t,i)=>{for(let s of["gear","fold"])n.children[i].userData[s]&&(t.userData[s]=n.children[i].userData[s])}),e},Qf,yM=()=>{if(Qf)return Qf;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createConicGradient(0,128,128),i=e.createRadialGradient(128,128,0,128,128,128);for(let s=0;s<=32;s++){let r=s/32,a=Math.min(r%.5,.5-r%.5)*4;t.addColorStop(r,`rgba(255,255,255,${.16+.5*(1-a)**3})`)}return e.fillStyle=t,e.fillRect(0,0,256,256),i.addColorStop(0,"rgba(0,0,0,.4)"),i.addColorStop(.7,"rgba(0,0,0,.75)"),i.addColorStop(.96,"rgba(0,0,0,1)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.globalCompositeOperation="destination-in",e.fillStyle=i,e.fillRect(0,0,256,256),Qf=new ci(n)};function js(n,e,t=0){let i=n+e+":"+t;if(go.has(i))return Hg(go.get(i));let[s,r]=String(e).split("~"),a=r?Tg(nn[n][s],+r):nn[n][s]();a.updateMatrixWorld(!0);let o=[],l=new Et,c=[];a.traverse(d=>{if(!d.isMesh)return;let h=d,m=null;for(;h;){let _=h.userData;if(!m&&(["krakelise","rotor","repnirotor"].includes(_.part)||_.leg||_.fold||_.part==="stajnitrap")&&(m=h),_.part==="pracka")return;h=h.parent}if(t&&!m&&(d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),d.geometry.boundingSphere.radius<t))return;if(m){c.push([m,d]);return}let g=d.geometry.clone();g.applyMatrix4(d.matrixWorld),o.push([g,d.material])}),l.add(...Un(o).children);let u=new Map;for(let[d,h]of c)u.has(d)||u.set(d,[]),u.get(d).push(h);for(let[d,h]of u){let m=new Et;d.matrixWorld.decompose(m.position,m.quaternion,m.scale);let g=d.userData.fold;g&&(m.userData.fold={...g,y0:m.position.y});let _=d.userData.leg||(d.userData.part==="stajnitrap"?{}:null);_?m.userData.gear={..._,p:m.position.clone(),q:m.quaternion.clone()}:g||(m.userData.rot=d.userData.part);{let y=[];for(let M of h){let T=M.geometry.clone();M.updateMatrixWorld(),T.applyMatrix4(new ot().copy(d.matrixWorld).invert().multiply(M.matrixWorld)),y.push([T,M.material])}m.add(...Un(y).children),m.children.forEach(M=>{M.castShadow=!0})}if(_||g){l.add(m);continue}let f=new gn().setFromObject(m),p=f.getSize(De()).length()/2,x=new ht(new nl(p*.98,40),new fn({color:5857375,transparent:!0,opacity:.17,side:Lt,depthWrite:!1}));/otor/.test(d.userData.part)&&(x.material.map=yM(),x.material.color.set(2830127),x.material.opacity=.8),x.visible=!1,x.name="disc",m.userData.R=p,m.add(x),l.add(m)}if(l.userData.box=new gn().setFromObject(l),go.set(i,l),go.size>(jf()?7:26)){let[d,h]=go.entries().next().value;go.delete(d),h.traverse(m=>m.geometry?.dispose())}return Hg(l)}var Uh=(n,e)=>n.children.forEach((t,i)=>{t.userData.rot&&t.rotateZ(e*(t.userData.rot==="repnirotor"?1.6:t.userData.rot==="rotor"&&i%2?-1:1))}),Xg=n=>new gn().setFromObject(n),kl=n=>n<.5?4*n**3:1-(-2*n+2)**3/2;var qg=[new Map,new Map,new Map],tp=new Map,Zg=/^(balsa|balsaD|spruce|ply|carbon|ud|kevlar|lam|tissue.*)$/,Yg=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");return t(s,n,e),i},Fh=n=>{let e=n.color?n.color.clone():new Ze(1,1,1),t=n.map?.image;if(!t)return e;if(!tp.has(t)){let s=Yg(1,1,r=>{r.imageSmoothingQuality="high";let a=t.width,o=t.height,l=t;for(;a>2||o>2;){let c=Yg(Math.max(1,a>>1),Math.max(1,o>>1),(u,d,h)=>u.drawImage(l,0,0,d,h));if(l=c,a=c.width,o=c.height,a===1&&o===1)break}r.drawImage(l,0,0,1,1)}).getContext("2d").getImageData(0,0,1,1).data;tp.set(t,s)}let i=tp.get(t);return i[3]<110?null:e.multiply(new Ze().setRGB(i[0]/255,i[1]/255,i[2]/255,mn))},np=["transparent","opacity","side","alphaTest","depthWrite","depthTest","vertexColors","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaToCoverage","visible","name","fog","blending"];function bM(n,e){let t=new Bs;for(let i of np)t[i]=n[i];if(t.color.copy(n.color),t.map=n.map,n.emissive&&(t.emissive.copy(n.emissive),t.emissiveIntensity=n.emissiveIntensity),n.metalness>.5&&t.color.multiplyScalar(.8),e&&n.map&&Zg.test(n.name)){let i=Fh(n);i&&(t.color.copy(i),t.map=null)}if(t.forceSinglePass=!0,n.customProgramCacheKey!==Dn.prototype.customProgramCacheKey){t.onBeforeCompile=n.onBeforeCompile;let i=n.customProgramCacheKey;t.customProgramCacheKey=()=>"L"+i.call(n)}else n.onBeforeCompile!==Dn.prototype.onBeforeCompile&&(t.onBeforeCompile=n.onBeforeCompile);return t.userData=n.userData,t}var zl={gD:{value:new B(0,1,0)},gS:{value:new B(1,1,1)},gU:{value:new B(1,1,1)},gL:{value:new B(.5,.5,.5)}};function Oh(n,e,t,i,s,r){let a=1/Math.PI;zl.gD.value.copy(n).normalize(),zl.gS.value.set(e.r,e.g,e.b).multiplyScalar(t*a),zl.gU.value.set(i.r,i.g,i.b).multiplyScalar(r*a),zl.gL.value.set(s.r,s.g,s.b).multiplyScalar(r*a)}function MM(n){let e=new fn;for(let r of np)e[r]=n[r];if(e.color.copy(n.color),e.map=n.map,n.metalness>.5&&e.color.multiplyScalar(.8),n.map&&Zg.test(n.name)){let r=Fh(n);r&&(e.color.copy(r),e.map=null)}n.emissive&&n.emissiveIntensity&&e.color.add(n.emissive.clone().multiplyScalar(.5)),e.forceSinglePass=!0,e.userData=n.userData;let t=n.side===Lt,i=n.onBeforeCompile!==Dn.prototype.onBeforeCompile?n.onBeforeCompile:null,s=n.customProgramCacheKey!==Dn.prototype.customProgramCacheKey?n.customProgramCacheKey.call(n):i?"o"+n.id:"";return e.onBeforeCompile=(r,a)=>{i?.(r,a),Object.assign(r.uniforms,zl),r.vertexShader=r.vertexShader.replace(/#if defined ?\( ?USE_ENVMAP ?\) \|\| defined ?\( ?USE_SKINNING ?\)/,"#if 1").replace("#include <common>",`#include <common>
varying vec3 vLi;uniform vec3 gD,gS,gU,gL;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec3 n=normalize(transformedNormal);${t?"if(dot(n,mvPosition.xyz)>0.)n=-n;":""}vec3 y=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;vLi=gS*max(dot(n,(viewMatrix*vec4(gD,0.)).xyz),0.)+mix(gL,gU,dot(n,y)*.5+.5);}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLi;`).replace("#include <opaque_fragment>",`outgoingLight*=vLi;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"G"+(t?2:1)+s,e}function SM(n){let e=new yn;for(let t of np)e[t]=n[t];return e.color.copy(n.color),e.map=n.map,e.roughness=Math.min(1,n.roughness+.06),e.metalness=n.metalness,e.emissive.copy(n.emissive),e.emissiveIntensity=n.emissiveIntensity,e.envMapIntensity=n.envMapIntensity,e.forceSinglePass=!0,e}function Kg(n,e=Zt()){if(e>2||!n||!(n.isMeshStandardMaterial||e===0&&n.isMeshLambertMaterial))return n;let t=qg[e].get(n);return t||(t=e===0?MM(n):e<2?bM(n,!1):n.isMeshPhysicalMaterial||n.bumpMap?SM(n):n,qg[e].set(n,t),t)}function _o(n,e=Zt(),t){return n.traverse(i=>{if(!i.isMesh||i.userData.hl||!i.material)return;let s=i.userData;if(s.mo??=s.m0||i.material,Array.isArray(s.mo)){i.material=s.mo.map(a=>Kg(a,e));return}let r=Kg(s.mo,e);s.m0?(i.material===s.m0&&(i.material=r),s.m0=r):(!t||i.material!==t)&&(i.material=r)}),n}function ip(n,e,t=Object.keys(n.attributes)){let i=n.attributes.position,s=n.attributes.normal,r=n.attributes.color,a=i.count,o=new Map,l=new Uint32Array(a),c=[],u=[],d=Math.round;for(let f=0;f<a;f++){let p=d(i.getX(f)/e),x=d(i.getY(f)/e),y=d(i.getZ(f)/e),M=p*73856093^x*19349663^y*83492791;s&&(M=M*27+(d(s.getX(f))+1)*9+(d(s.getY(f))+1)*3+d(s.getZ(f))+1),r&&(M=M*65+d(r.getX(f)*3)*16+d(r.getY(f)*3)*4+d(r.getZ(f)*3));let T=o.get(M);T===void 0&&(o.set(M,T=u.length),u.push(f),c.push([0,0,0,0]));let S=c[T];S[0]+=i.getX(f),S[1]+=i.getY(f),S[2]+=i.getZ(f),S[3]++,l[f]=T}let h=new It,m=n.index,g=m?m.count:a,_=[];for(let f=0;f<g;f+=3){let[p,x,y]=[0,1,2].map(M=>l[m?m.getX(f+M):f+M]);p!==x&&x!==y&&p!==y&&_.push(p,x,y)}for(let f of t){let p=n.attributes[f],x=p.itemSize,y=new Float32Array(u.length*x);u.forEach((M,T)=>{for(let S=0;S<x;S++)y[T*x+S]=f==="position"?c[T][S]/c[T][3]:p.getComponent(M,S)}),h.setAttribute(f,new cn(y,x))}return h.setIndex(_),h}var Bh=(n,e)=>(n.traverse(t=>{t.isMesh&&!t.isSkinnedMesh&&!t.isInstancedMesh&&t.geometry.attributes.position.count>400&&t.geometry.attributes.normal&&(t.geometry=ip(t.geometry,e))}),n);var aa=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Gl=["kvMin","kvLow","kvMid","kvHigh","kvMax"],wM=n=>`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">${[0,1,2,3,4].map(e=>`<rect x="${1.4+e*3.6}" y="${13.6-e*2.8}" width="2.5" height="${3.6+e*2.8}" fill="currentColor" opacity="${e<=n?1:.32}"/>`).join("")}</svg>`;function Vl(n,e,t){if(!n)return;let i=l=>{n.className="q-menu"+(l?" open":""),n.innerHTML=`<button type="button" class="q-btn" aria-haspopup="true" aria-expanded="${!!l}" aria-label="${aa(e("kv"))}: ${aa(e(Gl[Zt()]))}">${wM(Zt())}<span>${aa(e("kv"))}</span></button>${l?`<div class="q-pop" role="menu">${[["auto",`${e("kvAuto")}`,e(Gl[Dh()])],...Gl.map((c,u)=>[String(u),e(c)]).reverse()].map(([c,u,d])=>`<button type="button" role="menuitemradio" aria-checked="${Jf()===c}" data-q="${c}">${aa(u)}${d?`<small>${aa(d)}</small>`:""}</button>`).join("")}<p>${aa(e("kvHelp"))}</p>${$f()?`<p class="q-gpu">${aa(e(Zf()?"kvSoft":"kvGpu",{g:$f()}))}</p>`:""}</div>`:""}`};i(!1);let s=l=>{n.classList.contains("open")&&(i(!1),l&&n.firstElementChild.focus())};n.onclick=l=>{l.stopPropagation();let c=l.target.closest("button");if(!c)return;if(c.dataset.q===void 0){let d=n.classList.contains("open");i(!d),d||n.closest(".sim,.studio,.ex-stage")?.querySelector(".q-note")?.remove(),d||n.querySelector("[aria-checked=true]")?.focus();return}let u=Zt();Bg(c.dataset.q),s(!0),t?.(Zt()!==u)},n.onkeydown=l=>{if(!n.classList.contains("open"))return;let c=[...n.querySelectorAll("[data-q]")],u=c.indexOf(document.activeElement);l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),s(!0)),(l.key==="ArrowDown"||l.key==="ArrowUp")&&(l.preventDefault(),l.stopPropagation(),c[(u+(l.key==="ArrowDown"?1:c.length-1))%c.length].focus()),l.stopPropagation()};let r=n.closest("dialog")||document,a=l=>{if(!n.isConnected)return r.removeEventListener("pointerdown",a,!0);n.contains(l.target)||s()};r.addEventListener("pointerdown",a,!0);let o=ia(()=>{if(!n.isConnected)return o();n.classList.contains("open")||i(!1)});n.redraw=()=>i(!1)}var $g=!1;function vo(n,e,t){if(!n||t==="let"&&($g||Jf()!=="auto"||Zt()===2))return;$g=!0,n.querySelector(".q-note")?.remove();let i=document.createElement("p");i.className="q-note",i.setAttribute("role","status"),i.textContent=e(t==="pad"?"kvDrop":"kvNote",{l:e(Gl[Zt()]).toLowerCase()}),n.append(i),setTimeout(()=>i.classList.add("out"),7e3),setTimeout(()=>i.remove(),7600)}function sp(n,e){if(!n)return;n.querySelector(".q-note")?.remove();let t=document.createElement("p");t.className="q-note",t.setAttribute("role","status"),t.textContent=`${e("kv")}: ${e(Gl[Zt()]).toLowerCase()}`,n.append(t),setTimeout(()=>t.classList.add("out"),2200),setTimeout(()=>t.remove(),2800)}var{sin:bo,cos:yo,PI:Sr,max:oa,min:Es,abs:Cs,hypot:Qg,round:sA}=Math,TM=n=>document.querySelector(n),Bi=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Vt={t:n=>n,part:n=>[n,""],variant:()=>["",""],fly(){},lock(){}},AM=n=>{Vt={...Vt,...n}},Ue=null,hp="F1A";function zh(n){let e=Zt(),t=n.r;t.shadowMap.enabled=e>0,n.d.castShadow=e>0,e>1&&!n.s.environment&&$s(t,n.s,n.ek),n.am||=n.s.children.find(i=>i.isHemisphereLight),n.am.intensity=e>1?.5:1.55,n.d.shadow.mapSize.setScalar(Vg()||1024),n.d.shadow.map?.dispose(),n.d.shadow.map=null,n.lv=e}var rp=null,e1=()=>{if(!rp){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,2,32,32,32);i.addColorStop(0,"rgba(10,24,22,.34)"),i.addColorStop(.5,"rgba(10,24,22,.15)"),i.addColorStop(1,"rgba(10,24,22,0)"),t.fillStyle=i,t.fillRect(0,0,64,64),rp=new ci(e)}let n=new ht(new Jt(1,1).rotateX(-Sr/2),new fn({map:rp,transparent:!0,depthWrite:!1}));return n.renderOrder=-1,n},Mr=()=>Zt()>0,t1=n=>{n.lv||Oh(n.d.position.clone().sub(n.d.target.position),n.d.color,n.d.intensity,n.am.color,n.am.groundColor,n.am.intensity)};function EM(n,e){let t=$i(n,{alpha:!0,aa:Mr()});if(!t)return;let i=new Tn,s=new tn(24,1,1,6e3),r=ra(i,2.3);r.shadow.autoUpdate=!1,r.shadow.radius=6,r.shadow.bias=-4e-4;let a=new ht(new Jt(1,1),new cs({opacity:.2}));a.rotation.x=-Sr/2,a.receiveShadow=!0,i.add(a),Ue={r:t,s:i,cam:s,d:r,floor:a,rows:[],cols:3,G:[],hov:-1,show:0,tags:TM("#exTags"),ek:.5,aa:Mr()},zh(Ue);let o=0,l=new na("klase"),c=new ta,u=()=>As(n,(g,_)=>{if(!Ue.G.length)return!1;if(Ue.wait||c.skip())return!0;l.tick(),t1(Ue);let f=n.clientHeight;(Js(t,null,n,Es(Bl(n.clientWidth,Es(f,innerHeight*1.5))*l.ds,4096/oa(1,f)),!0)||Ue.re)&&(Ue.re=0,CM()),Ue.show=qn?1:Es(1,Ue.show+_*1.3),Ue.G.forEach((M,T)=>{let S=M.userData,v=kl(qt(Ue.show*1.5-T%3*.22));S.h+=((Ue.hov===T?1:0)-S.h)*Es(1,_*7),M.rotation.y=S.yaw+(qn?0:bo(g*.28+T*.5)*.34)+(1-v)*1.1,M.position.set(S.x,S.h*Ue.R*.05,S.z),M.scale.setScalar((S.sc||1)*(.72+.28*v)*(1+S.h*.05)),Uh(M,_*9),S.bl&&S.bl.position.set(S.x,Ue.floor.position.y+.01,S.z)});let x=n.getBoundingClientRect().top,y=t._h;return t.setScissorTest(!1),t.clear(),t.setScissorTest(!0),o++,Ue.rows.forEach((M,T)=>{!qn&&(x+M.y>innerHeight||x+M.y+M.h<0)||(Ue.G.forEach((S,v)=>{S.visible=Math.floor(v/Ue.cols)===T,S.userData.bl&&(S.userData.bl.visible=S.visible)}),t.setViewport(M.x,y-M.y-M.h,M.w,M.h),t.setScissor(M.x,y-M.y-M.h,M.w,M.h),(Ue.rows.length>1||o&1)&&(r.shadow.needsUpdate=!0),t.render(i,s))}),!qn},()=>ap(),"120% 0px"),d=Ue.L=u();t.autoClear=!1;let h=new ResizeObserver(()=>{Ue.re=1,d.wake()});h.observe(n);let m=g=>{let _=g.target.closest(".ex-slot");if(!_)return-1;let f=_.getBoundingClientRect(),p=+_.dataset.r;return Es(Ue.G.length-1,p+qt(Math.floor((g.clientX-f.left)/f.width*Ue.cols),0,Ue.cols-1))};Ue.tags.addEventListener("pointermove",g=>{if(g.pointerType!=="mouse")return;let _=g.target.closest("[data-v]");Ue.hov=_?+_.dataset.v:m(g),d.wake()}),Ue.tags.addEventListener("pointerleave",()=>{Ue.hov=-1}),Ue.menu=document.querySelector("#exQ"),Vl(Ue.menu,(g,_)=>Vt.t(g,_),()=>{sp(n.parentElement,Vt.t)}),ia(g=>{if(Ue.aa!==Mr()){Ue.aa=Mr(),d.stop(),h.disconnect();let _=n.cloneNode();if(n.replaceWith(_),t.dispose(),t.forceContextLoss?.(),n=_,t=Ue.r=$i(n,{alpha:!0,aa:Ue.aa}),!t)return;t.autoClear=!1,i.environment=null,h.observe(n),d=Ue.L=u()}zh(Ue),l.ds=1,Ue.live&&ap(1),d.wake(),g==="pad"&&!R?.el.open&&!document.querySelector("dialog.sim[open]")&&vo(n.parentElement,Vt.t,"pad")}),Ue.tags.addEventListener("click",g=>{let _=m(g);_>=0&&e(hp,_)})}function CM(){let n=Ue.r.domElement,e=n.getBoundingClientRect(),t=[...Ue.tags.querySelectorAll(".ex-slot")].map(m=>m.getBoundingClientRect()).filter(m=>m.width>2);if(!t.length)return;let i=Ue.G.length,s=Ue.cols=Math.ceil(i/t.length);Ue.rows=t.map(m=>({x:m.left-e.left,y:m.top-e.top,w:m.width,h:m.height}));let{w:r,h:a}=Ue.rows[0],o=Es(s,i),l=0;Ue.G.forEach(m=>{let g=m.userData.box.getSize(De());l=oa(l,m.userData.r0=Qg(g.x,g.z)/2)}),Ue.R=l;let c=Math.tan(Ue.cam.fov*Sr/360),u=r/a,d=oa(l*.9*o/c/u,l*.66/c);Ue.G.forEach((m,g)=>{let _=m.userData.box.getCenter(De()),f=m.userData.box.min.y,p=g%s-((t.length>1?s:i)-1)/2;m.children.forEach(x=>{x.userData.c0??=x.position.clone(),x.position.copy(x.userData.c0).sub(De(_.x,f,_.z))}),Object.assign(m.userData,{sc:(l/m.userData.r0)**.6,x:p*l*1.62,z:Cs(p)*-l*.1,yaw:s===1?.5:.74-p*.14}),m.userData.h??=0,m.userData.bl&&m.userData.bl.scale.set(m.userData.r0*m.userData.sc*2.1,1,m.userData.r0*m.userData.sc*2.1)}),Object.assign(Ue.cam,{near:d/20,far:d*4,aspect:u}),Ue.cam.position.set(0,d*bo(.5),d*yo(.5)),Ue.cam.lookAt(0,l*.1,0),Ue.cam.updateProjectionMatrix(),Ue.floor.scale.set(l*14,l*14,1),Ue.floor.position.y=-l*.04;let h=l*o*1.15;Ue.d.position.set(l*1.2,l*4,l*1.6),Object.assign(Ue.d.shadow.camera,{left:-h,right:h,top:h,bottom:-h,near:l*.5,far:l*14}),Ue.d.shadow.camera.updateProjectionMatrix()}function RM(n){hp=n,Ue?.live&&ap()}async function ap(n){Ue.live=!0;let e=hp,t=Ue.job={},i=[],s=Zt();for(let l=0;l<xo(e);l++){if(await Ji(),Ue.job!==t)return;let c=js(e,l,s?0:.5);s||Bh(c,c.userData.box.getSize(De()).x*.0032),_o(c,s),c.userData={...c.userData,h:0},s||(c.userData.bl=e1()),i.push(c)}let r=new Et;r.add(...i),Ue.s.add(r),r.visible=!0;let a=Ue.G.map(l=>l),o=Ue.r;r.position.y=1e6,await br(o,Ue.s,Ue.cam),Ue.s.remove(r),!(Ue.job!==t||Ue.r!==o)&&(a.forEach(l=>{Ue.s.remove(l),l.userData.bl&&Ue.s.remove(l.userData.bl)}),Ue.G=i,i.forEach(l=>{Ue.s.add(l),l.userData.bl&&Ue.s.add(l.userData.bl)}),n||(Ue.show=0),Ue.hov=-1,Ue.re=1,Ue.L.wake())}var R=null;function PM(){let n=document.createElement("dialog");n.className="studio no-tr",n.id="studio",n.dataset.gl="",n.innerHTML=`<canvas id="stCv" tabindex="0"></canvas><header class="st-top"><button class="st-back" id="stBack"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2"/></svg><span></span></button><nav class="st-crumb" id="stCrumb"></nav><button class="st-close" id="stClose"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="1.8"/></svg></button></header>
    <aside class="st-side" id="stSide" aria-live="polite"></aside><div class="st-tip" id="stTip" hidden></div><div class="st-bar" role="toolbar"><div class="st-var" id="stVar"></div><button data-a="skel" aria-pressed="false"></button><label class="st-ex"><span></span><input type="range" min="0" max="1" step=".01" value="0"></label><div class="st-zoom"><button data-a="out">−</button><button data-a="fit"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button><button data-a="in">+</button></div><span class="q-slot"></span><button class="st-fly" data-a="fly"></button></div>`,document.body.append(n);let e=n.querySelector("#stCv"),t=$i(e,{aa:Mr()});if(R={el:n,cv:e,r:t,aa:Mr(),ek:.55,pace:new ta,path:[],ex:0,exT:0,skel:!1,dead:!t},!t)return;let i=R.s=new Tn;i.background=new Ze(15330795),R.cam=new tn(32,1,.1,5e3);let s=R.d=ra(i,2.5);zh(R),s.shadow.bias=-5e-4,s.shadow.normalBias=.02;let r=new pi(14018303,.9);r.position.set(-1,.6,-1.2),i.add(r),R.floor=new ht(new Jt(1,1),new cs({opacity:.16})),R.floor.rotation.x=-Sr/2,R.floor.receiveShadow=!0,i.add(R.floor),R.bl=e1(),i.add(R.bl),R.mir=new ht(new Jt(1,1).rotateX(-Sr/2),new fn({color:15330795,transparent:!0,opacity:.84,toneMapped:!1})),R.mir.visible=!1,i.add(R.mir),Object.assign(R,{yaw:.7,tilt:.5,dist:100,tgt:De(),want:null,hl:new fn({color:16757760,transparent:!0,opacity:.38,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,side:Lt})}),R.met=new na("radionica"),R.L=As(e,Jg),jg(e),Vl(n.querySelector(".q-slot"),(a,o)=>Vt.t(a,o),()=>{sp(n,Vt.t),R.idle=3,R.L.wake()}),ia(a=>{if(R.aa!==Mr()){R.aa=Mr(),R.L.stop();let o=R.cv.cloneNode();if(R.cv.replaceWith(o),R.r.dispose(),R.r.forceContextLoss?.(),R.cv=o,R.r=$i(o,{aa:R.aa}),!R.r)return;i.environment=null,R.L=As(o,Jg),jg(o)}if(zh(R),R.bl.visible=!R.lv,R.met.ds=1,R.g&&(_o(R.g,Zt(),Wl),op()),R.still=0,R.idle=6,n.open&&R.g){let o=R.job={},l=R.r;R.rdy=!1,br(l,i,R.cam).then(()=>{R.job===o&&(R.rdy=!0,R.idle=6,R.L.wake())})}a==="pad"&&n.open&&!document.querySelector("dialog.sim[open]")&&vo(n,Vt.t,"pad")}),R.el.classList.add("wait"),n.querySelector("#stBack").onclick=lp,n.querySelector("#stClose").onclick=Vh,n.addEventListener("cancel",a=>{a.preventDefault(),R.path.length>1?lp():Vh()}),n.querySelector(".st-bar").addEventListener("click",a=>{let o=a.target.closest("button");if(!o)return;let l=o.dataset.a;if(o.dataset.v)return i1(R.k,+o.dataset.v);if(l==="in"&&Hh(.72),l==="out"&&Hh(1.38),l==="fit"&&up(ji(),!0),l==="skel"&&(R.skel=!R.skel,o.setAttribute("aria-pressed",R.skel),op()),l==="fly"){let c=R.k,u=R.i;Vt.fly(c,u)}}),n.querySelector(".st-ex input").addEventListener("input",a=>{R.exT=+a.target.value,up(ji(),!qn,.35)}),n.querySelector("#stSide").addEventListener("click",a=>{let o=a.target.closest("[data-p]");if(o){let c=ji(),u=wr(c)[+o.dataset.p];u&&dp(u)}let l=a.target.closest("[data-n]");l&&NM(+l.dataset.n)}),n.querySelector("#stSide").addEventListener("pointerover",a=>{let o=a.target.closest("[data-p]");Xl(o?wr(ji())[+o.dataset.p]:null)}),n.querySelector("#stSide").addEventListener("pointerleave",()=>Xl(null)),n.querySelector("#stCrumb").addEventListener("click",a=>{let o=a.target.closest("[data-c]");o&&(R.path.length=+o.dataset.c+1,ql())})}var ji=()=>R.path.at(-1),wr=n=>n.children.filter(e=>e.userData.part&&e.userData.part!=="natpis"),Gh=()=>innerWidth<860;function n1(){let n=(e,t)=>{let i=R.el.querySelector(e);i.textContent=Vt.t(t)};n("[data-a=skel]","stSkel"),n(".st-ex span","stEx"),n("[data-a=fly]","stFly"),R.el.querySelector("#stClose").setAttribute("aria-label",Vt.t("stSite"));for(let[e,t]of[["in","stIn"],["out","stOut"],["fit","stFit"]])R.el.querySelector(`[data-a=${e}]`).setAttribute("aria-label",Vt.t(t));R.cv.setAttribute("aria-label",Vt.t("stHint")),R.el.querySelector(".q-menu")?.redraw?.()}function IM(n,e,t={}){return R||PM(),R.dead?!1:(R.el.open||(R.el.showModal(),Vt.lock(!0)),n1(),i1(n,e,t),R.cv.focus({preventScroll:!0}),!0)}function Vh(){R.el.close(),Vt.lock(!1)}var LM=()=>{Ue?.menu?.redraw?.(),R?.el.open&&(n1(),s1())};function i1(n,e){R.g&&R.s.remove(R.g),Object.assign(R,{k:n,i:e,g:Nh(n,e),ex:0,exT:0,skel:!1}),R.el.querySelector(".st-ex input").value=0,R.el.querySelector("[data-a=skel]").setAttribute("aria-pressed",!1),R.g.traverse(s=>{(s.userData.part||s===R.g)&&(s.userData.p0??=s.position.clone(),s.position.copy(s.userData.p0),s.visible=!0)}),_o(R.g,Zt(),Wl),R.s.add(R.g),R.path=[R.g],R.yaw=.75,R.tilt=.52;let t=R.job={};R.rdy=!1,R.el.classList.add("wait"),br(R.r,R.s,R.cam).then(()=>{R.job===t&&(R.rdy=!0,R.el.classList.remove("wait"),vo(R.el,Vt.t,"let"),R.idle=2,R.L.wake(),clearTimeout(R.wt),R.wt=setTimeout(()=>{R.el.open&&R.job===t&&Vt.warm?.(n,e)},2500))}),ql(!0),R.el.classList.toggle("six",xo(n)>3);let i=R.el.querySelector("#stVar");i.innerHTML=Array.from({length:xo(n)},(s,r)=>`<button data-v="${r}" aria-pressed="${r===e}">${Bi(Vt.variant(n,r)[0])}</button>`).join("");{let s=i.children[e];s&&(i.scrollLeft=s.offsetLeft-i.offsetLeft-(i.clientWidth-s.offsetWidth)/2)}}var Wl=null,DM=(n,e)=>{Wl??=new yn({color:6123641,transparent:!0,opacity:.2,roughness:.4,depthWrite:!1,side:Lt}),n.children.forEach(t=>{!t.isMesh||t.userData.hl||(t.userData.m0??=t.material,t.material=e?Wl:t.userData.m0,t.castShadow=!e)})};function op(){let n=ji(),e=new Set;n.traverse(t=>e.add(t)),n.traverseAncestors(t=>e.add(t)),R.g.traverse(t=>{t.userData.part&&(t.visible=e.has(t)&&!(R.skel&&t.userData.cover&&t!==n),t.userData.skin&&!t.userData.cover&&DM(t,R.skel&&t!==n))}),R.L.wake()}var kh=n=>n.charAt(0).toUpperCase()+n.slice(1),Hl=n=>n===R.g?Vt.variant(R.k,R.i)[0]:Vt.part(n.userData.part,R.k)[0]+(n.userData.n?" "+n.userData.n:"");function s1(){let n=ji(),e=n===R.g,t=wr(n),[i,s]=e?Vt.variant(R.k,R.i):Vt.part(n.userData.part,R.k),r=!e&&wr(R.path.at(-2)),a=new Map;t.forEach((o,l)=>{let c=o.userData.part;a.has(c)||a.set(c,[]),a.get(c).push([o,l])}),R.el.querySelector("#stSide").innerHTML=`<h2>${Bi(e?i:Hl(n))}</h2><p>${Bi(s)}</p>${r&&r.length>1?`<div class="st-step"><button data-n="-1"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M12 4l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>${Bi(Vt.t("prevP"))}</button><button data-n="1">${Bi(Vt.t("nextP"))}<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M8 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></div>`:""}
    ${t.length?`<h3>${Bi(Vt.t(e?"stParts":"stSub"))}</h3><ul>${[...a].map(([o,l])=>l.length>3?`<li class="many"><span>${Bi(kh(Vt.part(o,R.k)[0]))}</span><div>${l.map(([c,u])=>`<button data-p="${u}" aria-label="${Bi(Hl(c))}">${c.userData.n||l.findIndex(d=>d[0]===c)+1}</button>`).join("")}</div></li>`:l.map(([c,u],d)=>`<li><button data-p="${u}">${Bi(Vt.part(o,R.k)[0])}${l.length>1?c.userData.side?" "+Bi(Vt.t(c.userData.side>0?"left":"right")):" "+(d+1):""}</button></li>`).join("")).join("")}</ul>`:""}`,R.el.querySelector("#stSide").scrollTop=0,R.el.querySelector("#stCrumb").innerHTML=R.path.map((o,l)=>l===R.path.length-1?`<b>${Bi((l?"":Vt.kod(R.k)+" ")+kh(Hl(o)))}</b>`:`<button data-c="${l}">${Bi((l?"":Vt.kod(R.k)+" ")+kh(Hl(o)))}</button>`).join("<i>/</i>"),R.el.querySelector("#stBack span").textContent=Vt.t(e?"stSite":R.path.length>2?"stUp":"stWhole")}function ql(n){Xl(null),op(),s1(),up(ji(),!n&&!qn)}var dp=n=>{R.path.push(n),ql()};function lp(){R.path.length>1?(R.path.pop(),ql()):Vh()}function NM(n){let e=R.path.pop(),t=wr(ji());R.path.push(t[(t.indexOf(e)+n+t.length)%t.length]),ql()}function UM(n){let e=new gn;return n.updateWorldMatrix(!0,!0),n.traverse(t=>{if(t.isMesh&&!t.userData.hl){let i=t,s=!0;for(;i&&i!==n;)i.visible||(s=!1),i=i.parent;s&&e.expandByObject(t)}}),e.isEmpty()&&e.setFromObject(n),e}function cp(n){R.g.traverse(t=>{t.userData.ex&&t.position.copy(t.userData.p0)});let e=(t,i)=>wr(t).forEach(s=>{s.position.copy(s.userData.p0).addScaledVector(s.userData.ex,n*(i?.55:1)*(t===R.g?1.15:1)),i<1&&wr(s).length<90&&e(s,i+1)});e(ji(),0)}function up(n,e,t=.85){cp(R.exT);let i=UM(n);cp(R.ex);let s=i.getCenter(De()),r=oa(.15,i.getSize(De()).length()/2);R.R=r;let a=R.r._w?R.cam.aspect:innerWidth/innerHeight,o=R.cam.fov*Sr/360,l=Gh(),c=Math.tan(o),u=i.getSize(De()).multiplyScalar(.5),d=yo(R.yaw),h=bo(R.yaw),m=yo(R.tilt),g=bo(R.tilt),_=r/c/Es(1,a*(l?1.05:.8))*(l?.72:.56);for(let x=0;x<8;x++){let y=u.x*(x&1?1:-1),M=u.y*(x&2?1:-1),T=u.z*(x&4?1:-1),S=y*h+T*d,v=M*m-S*g,w=M*g+S*m;_=oa(_,w+Cs(v)/c/(l?.6:.88),w+Cs(y*d-T*h)/c/a/(l?.98:.84))}R.min=r*.12,R.max=oa(_*2.4,r*6),R.want={t:0,dur:t,a:{tgt:R.tgt.clone(),dist:R.dist},b:{tgt:s,dist:_}},e||(R.tgt.copy(s),R.dist=_,R.want=null);let f=Xg(R.g),p=f.getSize(De()).length();R.floor.position.y=i.min.y-r*.12,R.floor.scale.set(r*14,r*14,1),R.d.position.copy(s).add(De(.5,1.5,.7).multiplyScalar(r*2)),R.d.target.position.copy(s),Object.assign(R.d.shadow.camera,{left:-r*1.4,right:r*1.4,top:r*1.4,bottom:-r*1.4,near:r*.1,far:r*8}),R.d.shadow.camera.updateProjectionMatrix(),R.G=p,R.bl.visible=!R.lv,R.bl.position.set(s.x,R.floor.position.y,s.z),R.bl.scale.set(u.x*2.3,1,u.z*2.3),R.mir.position.set(s.x,R.floor.position.y-r*.002,s.z),R.mir.scale.set(r*60,1,r*60),R.fy=R.floor.position.y,R.L.wake()}function Hh(n){R.want=null,R.dist=qt(R.dist*n,R.min,R.max),R.L.wake()}function Xl(n){if(R.hq!==n){if(R.hq=n,(R.hm||[]).forEach(e=>e.parent?.remove(e)),R.hm=[],n){let e=[];n.traverse(t=>{t.isMesh&&!t.userData.hl&&e.push(t)}),e.forEach(t=>{let i=new ht(t.geometry,R.hl);i.userData.hl=!0,i.renderOrder=9,t.add(i),R.hm.push(i)})}R.L.wake()}}function Jg(n,e){if(!R.el.open||!R.rdy)return!1;if(R.pace.skip())return!0;let t=Cs(R.vy||0)>1e-4||!!R.want||Cs(R.ex-R.exT)>.001||!!R.drag;t?(R.met.tick(),R.still=0):(R.met.skip=6,R.still=(R.still||0)+1),t1(R),Js(R.r,R.cam,R.cv,Bl(R.cv.clientWidth,R.cv.clientHeight)*(t||R.still<3?R.met.ds:R.lv?R.lv===1?1.5:1:2.2),!0);let i=R.cam;if(R.want){let o=R.want;o.t=Es(1,o.t+e/o.dur);let l=kl(o.t);R.tgt.lerpVectors(o.a.tgt,o.b.tgt,l),R.dist=Math.exp(Fe(Math.log(o.a.dist),Math.log(o.b.dist),l)),o.t>=1&&(R.want=null)}Cs(R.ex-R.exT)>.001&&(R.ex+=(R.exT-R.ex)*Es(1,e*9),cp(R.ex)),R.vy=(R.vy||0)*.92,R.drag||(R.yaw+=R.vy);let s=Gh()?0:.13;i.position.set(R.tgt.x+bo(R.yaw)*yo(R.tilt)*R.dist,R.tgt.y+bo(R.tilt)*R.dist,R.tgt.z+yo(R.yaw)*yo(R.tilt)*R.dist),i.near=oa(.01,R.dist*.02),i.far=R.dist*6+R.G*3,i.lookAt(R.tgt);let r=R.r._w,a=R.r._h;i.setViewOffset(r,a,r*s,Gh()?a*.16:a*.03,r,a),i.updateProjectionMatrix();{let o=R.mir,l=R.lv===4&&i.position.y>R.fy+.02*R.R&&R.exT<.001;if(o.visible=!1,l){let c=R.g,u=c.position.y,d=R.d.position.y,h=R.d.target.position.y,m=R.s.background;R.r.autoClear=!0,c.scale.y=-1,c.position.y=2*R.fy-u,R.d.position.y=2*R.fy-d,R.d.target.position.y=2*R.fy-h,R.floor.visible=!1,R.d.castShadow=!1,R.r.render(R.s,i),c.scale.y=1,c.position.y=u,R.d.position.y=d,R.d.target.position.y=h,R.floor.visible=!0,R.d.castShadow=!0,R.r.autoClear=!1,R.r.clearDepth(),R.s.background=null,o.visible=!0,R.r.render(R.s,i),R.s.background=m,R.r.autoClear=!0,o.visible=!1}else R.r.render(R.s,i)}return Cs(R.vy)>1e-4||!!R.want||Cs(R.ex-R.exT)>.001||!!R.drag||R.idle-- >0||R.still<4}function jg(n){let e=new Map,t=new Hr,i=R.el.querySelector("#stTip"),s=0,r=0,a=null;R.idle=0;let o=u=>{let d=n.getBoundingClientRect(),h=new le((u.clientX-d.left)/d.width*2-1,1-(u.clientY-d.top)/d.height*2);t.setFromCamera(h,R.cam);let m=ji(),g=[];m.traverseVisible(p=>{p.isMesh&&!p.userData.hl&&g.push(p)});let _=t.intersectObjects(g,!1),f=null;for(let p of _){let x=p.object,y=[];for(;x&&x!==m;)x.userData.part&&y.unshift(x),x=x.parent;let M=y[0];if(M&&M.userData.part!=="natpis"){if(p.object.material===Wl){f??=M;continue}return M}}return f};n.addEventListener("pointerdown",u=>{n.setPointerCapture(u.pointerId),e.set(u.pointerId,[u.clientX,u.clientY]),s=0,R.drag=!0,R.vy=0,R.want=null,r=0,a=null,R.btn=u.button,R.L.wake()}),n.addEventListener("pointermove",u=>{if(!e.has(u.pointerId)){if(u.pointerType==="mouse"){if(performance.now()-(R.pt||0)<40)return;R.pt=performance.now();let g=o(u);Xl(g),i.hidden=!g,g&&(i.textContent=kh(Hl(g)),i.style.transform=`translate(${Es(u.clientX+16,innerWidth-220)}px,${u.clientY+18}px)`),n.style.cursor=g?"pointer":"grab"}return}let d=e.get(u.pointerId),h=u.clientX-d[0],m=u.clientY-d[1];if(s+=Cs(h)+Cs(m),e.set(u.pointerId,[u.clientX,u.clientY]),e.size===2){let[g,_]=[...e.values()],f=Qg(g[0]-_[0],g[1]-_[1]),p=[(g[0]+_[0])/2,(g[1]+_[1])/2];r&&(R.dist=qt(R.dist*r/f,R.min,R.max),c(p[0]-a[0],p[1]-a[1])),r=f,a=p}else R.btn===2||u.shiftKey?c(h,m):(R.vy=-h*.0062,R.yaw+=R.vy,R.tilt=qt(R.tilt+m*.0062,-1.5,1.5));i.hidden=!0});let l=u=>{let d=e.delete(u.pointerId);if(e.size||(R.drag=!1),d&&s<8&&u.type==="pointerup"&&R.btn!==2){let h=o(u);h&&dp(h)}s<8&&(R.vy=0),R.idle=2,R.L.wake()};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),n.addEventListener("pointerleave",()=>{i.hidden=!0,Xl(null)}),n.addEventListener("contextmenu",u=>u.preventDefault());let c=(u,d)=>{let h=R.dist*Math.tan(R.cam.fov*Sr/360)*2/R.r._h,m=De().setFromMatrixColumn(R.cam.matrix,0),g=De().setFromMatrixColumn(R.cam.matrix,1);R.tgt.addScaledVector(m,-u*h).addScaledVector(g,d*h)};n.addEventListener("wheel",u=>{u.preventDefault();let d=n.getBoundingClientRect(),h=Math.exp(qt(u.deltaY*(u.deltaMode?20:1),-140,140)*.0013),m=qt(R.dist*h,R.min,R.max),g=1-m/R.dist,_=R.dist*Math.tan(R.cam.fov*Sr/360),f=(u.clientX-d.left)/d.width*2-1+(Gh()?0:.26),p=1-(u.clientY-d.top)/d.height*2-.06;R.tgt.addScaledVector(De().setFromMatrixColumn(R.cam.matrix,0),f*_*R.cam.aspect*g).addScaledVector(De().setFromMatrixColumn(R.cam.matrix,1),p*_*g),R.dist=m,R.want=null,R.idle=2,R.L.wake()},{passive:!1}),n.addEventListener("keydown",u=>{let d={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[u.key];d&&(R.yaw+=d[0],R.tilt=qt(R.tilt+d[1],-1.5,1.5),u.preventDefault(),R.idle=2,R.L.wake()),(u.key==="+"||u.key==="=")&&Hh(.8),u.key==="-"&&Hh(1.25),u.key==="Backspace"&&lp()})}var FM=()=>({W:R,S:Ue,enter:dp,kids:wr,focus:ji});var gp={};tc(gp,{heroScene:()=>zM});var{sin:r1,cos:OM,PI:pp,min:a1,max:BM,abs:mp,hypot:lA,exp:cA}=Math,la=(n,e,t,i="YXZ")=>new rn().setFromEuler(new Ln(n,e,t,i)),kM=[["presvlaka",0,-26,-62,66],["rebro",9,-40,66,0],["napadna",1,34,44,-92],["ramenjaca",2,26,78,-46],["trup",0,62,40,0],["horizontalac",0,74,30,0],["vertikalac",0,-62,26,0]],o1={presvlaka:33,natpis:33,napadna:2.5,s_presvlaka:20};function zM(n,e,t){let i=$i(n,{alpha:!0,exp:1.06});if(!i)return{wake(){},ready:Promise.resolve()};let s=new Tn,r=new tn(26,1,40,8e3);$s(i,s,.55);let a=ra(s,2.7);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-6e-4,a.shadow.radius=5;let o=new ht(new Jt(9e3,9e3),new cs({opacity:0}));o.receiveShadow=!0,s.add(o);let l,c=new Promise(P=>{l=P}),u=null,d=[],h=[],m=[],g=0,_=1300,f=t.labels,p=[0,0],x=[0,0];addEventListener("pointermove",P=>{p[0]=P.clientX/innerWidth-.5,p[1]=P.clientY/innerHeight-.5},{passive:!0});let y=()=>{u=nn.F1A[0]();let P=new Et;P.add(u),u.position.set(0,0,18),s.add(P),P.userData.in=u,u.traverse(D=>{if(D.userData.ex){D.userData.p0=D.position.clone(),d.push(D);let F=0,U=D.parent;for(;U&&U!==u;)U.userData.part&&F++,U=U.parent;D.userData.lv=F}if(D.isMesh){let F=D,U=!1;for(;F&&F!==u;)F.userData.cover&&(U=!0),F=F.parent;if(U){D.material=D.material.clone(),D.material.transparent=!0,D.userData.o0=D.material.opacity;{let G=D;for(;G&&!G.userData.cover;)G=G.parent;D.userData.lo=G.userData.ex.y<0}h.push(D)}}}),u=P;let C={};P.traverse(D=>{D.userData.part&&(C[D.userData.part]??=[]).push(D)}),m=kM.map(([D,F,U,G,O])=>{let H=(C[D]||[])[F];if(!H)return null;let z=new gn().setFromObject(H).getCenter(De()),Z=null,q=1e9;H.traverse(Te=>{if(!Te.isMesh)return;if(!O){Z??=Te;return}Te.geometry.computeBoundingBox();let We=Te.geometry.boundingBox,V=BM(0,We.min.x-O,O-We.max.x)+(Te.userData.o0===void 0&&D==="krilo"?50:0);V<q&&(q=V,Z=Te)});let $=Z.geometry.attributes.position,se=(()=>{if(!O)return Math.floor($.count*.5);let Te=0,We=1e9;for(let V=0;V<$.count;V++){let ue=mp($.getX(V)-O)+mp($.getZ(V)+6)*(D==="presvlaka"||D==="krilo"?.3:0);ue<We&&(We=ue,Te=V)}return Te})(),de=De($.getX(se),$.getY(se),$.getZ(se)),Se=document.createElement("div");Se.className="hl",Se.innerHTML="<span></span>",f.append(Se);let Q=document.createElementNS("http://www.w3.org/2000/svg","path"),we=document.createElementNS("http://www.w3.org/2000/svg","circle");return we.setAttribute("r",3.4),f.querySelector("svg").append(Q,we),{id:D,m:Z,a:de,dx:U,dy:G,e:Se,ln:Q,dt:we}}).filter(Boolean),T(),M()},M=()=>{let P=u.userData.in;u.updateMatrixWorld(!0);let C=d.filter(H=>o1[H.userData.part]),D=H=>{for(;H&&H!==P;){if(C.includes(H))return H;H=H.parent}return P},F=new Map,U=new Map;P.traverse(H=>{if(!H.isMesh)return;let z=D(H);F.has(z)||F.set(z,[]),F.get(z).push(H)}),m.forEach(H=>{let z=D(H.m);H.a.applyMatrix4(H.m.matrixWorld).applyMatrix4(z.matrixWorld.clone().invert()),H.m=z}),h=[];let G=[],O=[];for(let[H,z]of F){let Z=H.matrixWorld.clone().invert(),q=[[],[],[]];for(let $ of z){let se=$.userData,de=se.o0!==void 0,Se=$.material;if(de){let Q=Se.name+(se.lo?1:0)+se.o0;Se=U.get(Q)||(U.set(Q,Se),Se),Se.userData={o0:se.o0,lo:se.lo}}q[de?1:0].push([$.geometry.clone().applyMatrix4(Z.clone().multiply($.matrixWorld)),Se]),O.push($)}q.forEach(($,se)=>{if($.length)for(let de of[...Un($).children])se&&(de.userData={...de.material.userData},h.push(de)),G.push([H,de])})}O.forEach(H=>H.removeFromParent()),G.forEach(([H,z])=>H.add(z)),d=C},T=()=>m.forEach(P=>{P.e.firstChild.textContent=t.t(P.id)}),S=new Or(new It().setAttribute("position",new cn(new Float32Array(270),3)).setAttribute("color",new cn(new Float32Array(360),4)),new lr({vertexColors:!0,transparent:!0,depthWrite:!1}));S.frustumCulled=!1;{let P=S.geometry.attributes.color;for(let C=0;C<90;C++)P.setXYZW(C,1,1,1,.85*(1-C/90))}s.add(S);let v=As(n,(P,C)=>{let D=Js(i,r,n,sa?1.6:1.8),F=i._w,U=i._h,G=2*_*Math.tan(r.fov*pp/360),O=G/U,H=F<U*.95||F<861;r.position.set(0,0,_);for(let X of[0,1])x[X]+=(p[X]-x[X])*.05;let z=X=>(X-F/2)*O,Z=X=>(U/2-X)*O,$=1.62-(qn?0:P)*.34,se=.6-x[1]*.1,de=la(se,0,0),Se=(1-e.intro)**2,Q=(H?F*.5:a1(F*.3,U*.56))*O/226,we=205,Te=H?[z(F*.5),Z(U*.3)]:[z(F*.72),Z(U*.315)],We=X=>De(OM(X)*we,r1(X*2)*9,r1(X)*we).applyQuaternion(de).multiplyScalar(Q).add(De(Te[0],Te[1],0)),V=We($).add(De(Se*700,-Se*160,-Se*2600)),ue=de.clone().multiply(la(-.02,-$+pp,.36)),Me=(H?F*.8:a1(F*.44,U*.82))*O/226*(1-.13*e.ex),be=la(.94+x[1]*.16,0,0).multiply(la(0,pp+.5-e.spin*.62+x[0]*.3,0)),$e=H?[z(F*.5),Z(U*.3)]:[z(F*.705),Z(U*(.5+.05*e.ex))],it=la(.35,2.5,-.55),ee=H?[z(F*.55),Z(U*.27)]:[z(F*.73),Z(U*.42)],xe=e.plan,fe=e.fly,Oe=V.clone().lerp(De($e[0],$e[1],0),xe).lerp(De(ee[0],ee[1],0),fe),Re=ue.clone().slerp(be,xe).slerp(it,fe),ct=Fe(Fe(Q,Me,xe),Me*1.1,fe);u.position.copy(Oe),u.quaternion.copy(Re),u.scale.setScalar(ct),(mp(g-e.ex)>1e-4||e.ex>0)&&(g=e.ex,d.forEach(X=>{let Y=o1[X.userData.part];if(!Y)return;let I=X.userData.ex;X.position.copy(X.userData.p0),I.y>0&&Math.abs(I.y)>Math.abs(I.z)?X.position.y+=Y*e.ex:I.z>0&&(X.position.z+=Y*e.ex)}));for(let X of h)X.material.opacity=X.userData.o0*e.skin*(X.userData.lo?1-.82*e.ex:1),X.visible=e.skin>.01,X.castShadow=e.skin>.4;let Je=xe<.9;if(S.visible=Je&&e.intro>.2,S.visible){let X=S.geometry.attributes.position;for(let Y=0;Y<90;Y++){let I=We($+.12+Y*.024);X.setXYZ(Y,I.x,I.y,I.z)}X.needsUpdate=!0,S.material.opacity=(1-xe/.9)*qt(e.intro*2-1)}o.material.opacity=.15*xe*(1-fe),o.visible=xe>.02;let xt=De(0,1,0).applyQuaternion(la(.94,0,0));o.quaternion.setFromUnitVectors(De(0,0,1),xt),o.position.copy(Oe).addScaledVector(xt,-62*ct),a.position.copy(Oe).add(De(-150,620,420).applyQuaternion(la(0,0,0))),a.target.position.copy(Oe);{let X=a.shadow.camera,Y=190*ct;X.left=-Y,X.right=Y,X.top=Y,X.bottom=-Y,X.near=100,X.far=1700,X.updateProjectionMatrix()}return i.render(s,r),w(F,U,qt((e.ex-.5)/.4)*(1-fe),H),!qn},()=>(y(),br(i,s,r).then(l)));function w(P,C,D,F){if(f.style.opacity=D,f.style.visibility=D>0?"":"hidden",D<=0)return;let U=(F?.55:1)*(.5+.5*D);for(let G of m){let O=G.a.clone().applyMatrix4(G.m.matrixWorld).project(r),H=(O.x+1)*P/2,z=(1-O.y)*C/2,Z=G.e.offsetWidth,q=H+G.dx*U,$=z+G.dy*U,se=qt(G.dx<0?q-Z-7:q+7,8,P-Z-8);G.e.style.transform=`translate(${se}px,${$-13}px)`,G.ln.setAttribute("d",`M${H} ${z}L${q} ${$}`),G.dt.setAttribute("cx",H),G.dt.setAttribute("cy",z)}}return{wake:v.wake,names:T,ready:c}}var xp={};tc(xp,{fly:()=>HM,game:()=>qM,setupSim:()=>VM,shut:()=>XM,warm:()=>WM});var GM=()=>window.AKS_BASE||"",l1=null,u1=null,h1=()=>l1||=new Promise((n,e)=>{let t=document.createElement("script");t.src=GM()+"assets/js/igra/let.js",t.onload=()=>{window.AKS_LET.setupSim(u1||{}),n(window.AKS_LET)},t.onerror=()=>{l1=null,t.remove(),e(new Error("let.js"))},document.head.append(t)}),VM=n=>{u1=n,window.AKS_LET?.setupSim(n)},c1=0;async function HM(n,e,t){let i=++c1;document.documentElement.classList.add("ceka-let");try{let s=await h1();i===c1&&s.fly(n,e,t)}catch(s){console.warn(s)}finally{document.documentElement.classList.remove("ceka-let")}}var WM=(n,e)=>{let t=navigator.connection;t?.saveData||/2g|3g/.test(t?.effectiveType||"")||h1().then(i=>i.zagrej(n,e)).catch(()=>{})},XM=()=>window.AKS_LET?.shut(),qM=()=>window.AKS_LET?.game();var{sin:Ar,cos:ca,PI:ri,abs:Sp,min:wp,max:Tp,sign:YM}=Math,wt={w:"#f6f5ef",r:"#d5311a",y:"#ffc21a",p:"#0d4744",k:"#12211f"},KM=n=>e=>{let t=0;for(;t<n.length-2&&e<n[t+1][0];)t++;let i=n[t],s=n[t+1],r=n[Tp(0,t-1)],a=n[wp(n.length-1,t+2)],o=s[0]-i[0],l=qt((e-i[0])/o);return i.map((c,u)=>{if(!u)return e;let d=(s[u]-r[u])/(s[0]-r[0])*o,h=(a[u]-i[u])/(a[0]-i[0])*o,m=l*l,g=m*l;return(2*g-3*m+1)*c+(g-2*m+l)*d+(3*m-2*g)*s[u]+(g-m)*h})},Ap=KM([[63,10.6,8.6,-10.8,.84],[58,12.8,11,-13.2,.8],[46,14,12.8,-14.6,.72],[30,14.2,13.6,-15,.64],[8,14,14,-15,.62],[-18,12.8,14.2,-14,.66],[-48,9.4,13,-11,.74],[-82,5,10.8,-6.6,.86],[-108,2,9.4,-3.2,1],[-119,1,9,-2,1]]),Wh=(n,e)=>YM(n)*Sp(n)**e,Yl=(n,e=44,t=0)=>{let[,i,s,r,a]=Ap(n),o=(s+r)/2,l=(s-r)/2;return Array.from({length:e},(c,u)=>{let d=u/e*2*ri;return[Wh(ca(d),a)*(i-t),o+Wh(Ar(d),a)*(l-t),n]})},ZM=(n,e,t=0)=>{let[,i,s,r,a]=Ap(n),o=(s+r)/2,l=(s-r)/2;return(i+t)*Tp(0,1-wp(1,Sp((e-o)/l))**(2/a))**(a/2)},Tr=(n,e)=>{let t=n.attributes.position,i=n.attributes.uv;for(let s=0;s<t.count;s++)i.setXY(s,...e(t.getX(s),t.getY(s),t.getZ(s)));return n},Kl=(n,e,t,i)=>{let s=new Os({map:xi(e,t,i),roughness:.24,clearcoat:1,clearcoatRoughness:.05,side:Lt});return s.map.wrapS=s.map.wrapT=Pi,s.name=n,s},p1=(n,e,t,i,s,r,a)=>{n.save(),n.translate(t,i),n.font=`800 ${s}px Commissioner,Arial,sans-serif`,n.textAlign="center",n.textBaseline="middle";let o=n.measureText(e).width;n.scale(wp(1,r/o),1),n.fillStyle=a,n.fillText(e,0,0),n.restore()},Xh=112,vp=30,yp=-36,_p=(n,e,t)=>[(n+Xh)/(2*Xh),(t-yp)/(vp-yp)],d1=n=>(e,t,i)=>{let s=t/(2*Xh),r=l=>(l+Xh)*s,a=l=>(vp-l)/(vp-yp)*i,o=(l,c)=>{e.fillStyle=c,e.beginPath(),l.forEach(([u,d],h)=>h?e.lineTo(r(u),a(d)):e.moveTo(r(u),a(d))),e.fill()};e.fillStyle=n?wt.w:wt.y,e.fillRect(0,0,t,i);for(let l of[1,-1])if(n){let c=[l*14,46],u=(d,h,m)=>o([c,[c[0]+l*260*ca(d),c[1]-260*Ar(d)],[c[0]+l*260*ca(h),c[1]-260*Ar(h)]],m);u(.17,.245,wt.r),u(.245,.275,wt.y),u(.345,.44,wt.r),u(.44,.485,wt.y),u(.58,.72,wt.r),u(.72,.79,wt.y),u(.95,1.2,wt.p),o([[l*97,40],[l*120,40],[l*120,-40],[l*90,-40]],wt.p),o([[l*95,40],[l*97,40],[l*90,-40],[l*87.4,-40]],wt.y)}else{o([[l*40,40],[l*120,40],[l*120,-40],[l*30,-40]],wt.w);let c=7.4;for(let u=0;u<12;u++)for(let d=0;d<10;d++)if((u+d)%2){let h=56+u*c,m=30-d*c;o([[l*h,m],[l*(h+c),m],[l*(h+c),m-c],[l*h,m-c]],wt.p)}o([[l*40,40],[l*43,40],[l*33,-40],[l*30,-40]],wt.r)}e.strokeStyle="rgba(20,35,33,.13)",e.lineWidth=1.2;for(let l=16;l<106;l+=9)for(let c of[1,-1])e.beginPath(),e.moveTo(r(c*l),0),e.lineTo(r(c*l),i),e.stroke();n||p1(e,"AK SOMBOR",r(0),a(-6),12*s,62*s,wt.k)},qh=66,m1=-130,bp=-18,Mp=18,$M=(n,e,t)=>[(qh-t)/(qh-m1),(e-bp)/(Mp-bp)],JM=(n,e,t)=>{let i=a=>(qh-a)/(qh-m1)*e,s=a=>(Mp-a)/(Mp-bp)*t,r=(a,o,l)=>{n.fillStyle=l,n.beginPath(),n.moveTo(i(a[0][0]),s(a[0][1]));let c=u=>{for(let d=1;d<u.length-1;d++)n.quadraticCurveTo(i(u[d][0]),s(u[d][1]),i((u[d][0]+u[d+1][0])/2),s((u[d][1]+u[d+1][1])/2));n.lineTo(i(u.at(-1)[0]),s(u.at(-1)[1]))};c(a),n.lineTo(i(o[0][0]),s(o[0][1])),c(o),n.fill()};n.fillStyle=wt.w,n.fillRect(0,0,e,t),r([[70,30],[40,30],[22,12],[-10,2],[-60,3],[-131,12]],[[-131,-30],[-60,-30],[40,-30],[70,-30]],wt.p),r([[70,30],[44,30],[26,10],[-6,-1],[-60,0],[-131,8.8]],[[-131,7.4],[-60,-3],[-6,-4.6],[30,0],[70,2]],wt.y),r([[70,30],[48,30],[30,7],[0,-3.4],[-60,-2.4],[-131,7.6]],[[-131,7],[-60,-3.4],[-6,-8],[30,-10],[70,-12]],wt.r),n.fillStyle="#18211f",n.beginPath(),n.moveTo(i(25),s(11.5)),n.lineTo(i(-49),s(11.2)),n.lineTo(i(-49),0),n.lineTo(i(25),0),n.fill(),n.strokeStyle="rgba(15,25,24,.55)",n.lineWidth=2;for(let a of[30,-50])n.beginPath(),n.moveTo(i(a),0),n.lineTo(i(a),t),n.stroke();n.lineWidth=1.4,n.strokeRect(i(6),s(-6),i(-10)-i(6),s(-12)-s(-6)),n.fillStyle="rgba(20,30,29,.7)";for(let a=0;a<9;a++)for(let o of[9,-9])n.beginPath(),n.arc(i(32),s(o-(a-4)*.8*(a%2?3:0)),2.2,0,7),n.fill();for(let a=0;a<5;a++)n.save(),n.translate(i(36-a*0+a*3.2),s(-3)),n.rotate(.25),n.fillRect(-3,-30,6,60),n.restore()},f1=n=>(e,t,i)=>{e.fillStyle=wt.w,e.fillRect(0,0,t,i);for(let[s,r,a]of n?[[0,.3,wt.p],[.3,.36,wt.y],[.52,.74,wt.r],[.74,.8,wt.y]]:[[0,.14,wt.p],[.14,.18,wt.y],[.32,.42,wt.r],[.58,.68,wt.r],[.82,.86,wt.y],[.86,1,wt.p]])e.fillStyle=a,n&&e.beginPath(),n?(e.moveTo(0,i*s),e.lineTo(t,i*(s-.16)),e.lineTo(t,i*(r-.16)),e.lineTo(0,i*r),e.fill()):e.fillRect(t*s,0,t*(r-s),i)};function Ep(){let n=new Et,e=new Et,t=new Et,i={},s=[],r=[],a=[],o=new Et;n.add(t,e,o);let l=Kl("akroT",4096,1216,d1(!0)),c=Kl("akroB",4096,1216,d1(!1)),u=Kl("akroF",4096,752,JM),d=Kl("akroH",1024,256,f1(0)),h=Kl("akroV",512,512,f1(1)),m=b.carbon(),g=b.plastic("#0c1010",.8),_=Ut([[11.5,-2.6,23,47],[108,.6,9.5,23.5]],3.4,7,.5),f=Ot(0,.4,.145),p=.735,x=[0,.004,.012,.028,.055,.1,.16,.24,.33,.43,.54,.64,p],y=15,M=103.5,T=.012;for(let X of[1,-1]){let Y=_r({st:_,foil:f,side:X}),I=Array.from({length:34},(me,_e)=>Fe(11.5,Y.x1,_e/33)),qe=(me,_e)=>[me,...I.filter(te=>te>me+.05&&te<_e-.05),_e];for(let[me,_e]of[["up",l],["lo",c]]){s.push([Tr(Pe([...new Set([...I,y,M])].sort((te,ie)=>te-ie).map(te=>x.map(ie=>Y[me](te,ie))),{closed:!1}),_p),_e]);for(let[te,ie]of[[11.5,y-.15],[M+.15,Y.x1]])s.push([Tr(Pe(qe(te,ie).map(Ce=>[p,.8,.87,.94,1].map(Xe=>Y[me](Ce,Xe))),{closed:!1}),_p),_e])}let He=new Et,rt=Y.pt(Y.at(y),p+T,0),pe=Y.pt(Y.at(M),p+T,0),ft=[],ze=De(...rt),je=De(...pe).sub(ze).normalize();for(let[me,_e]of[["up",l],["lo",c]])ft.push([Tr(Pe(qe(y+.15,M-.15).map(te=>[p+T,p+T+.02,.82,.88,.94,1].map((ie,Ce)=>Ce?Y[me](te,ie):Y.pt(Y.at(te),ie,0))),{closed:!1}),_p).translate(-ze.x,-ze.y,-ze.z),_e]);for(let me of[y+.2,M-.2])ft.push([Pe([0,1].map(_e=>[p+T,p+T+.02,.82,.88,.94,1].map(te=>Y[_e?"up":"lo"](me,te)).map(te=>[te[0],te[1]-ze.y,te[2]-ze.z]).map(te=>[te[0]-ze.x,te[1],te[2]])),{closed:!1}),b.paint(wt.w)]);let L=46,A=Y.lo(L,p+.045);ft.push([gt([[0,0],[2.4,0],[1,-4.6],[.2,-4.6]].map(([me,_e])=>[A[2]-ze.z-1.6+me,A[1]-ze.y+_e]),.3,"zy").translate(A[0]-ze.x,0,0),m]),He.add(...Un(ft).children),He.position.copy(ze),He.userData.ax=je,e.add(He),i[X>0?"aR":"aL"]=He;let K=Y.lo(L,.46);r.push([ce([[K[0],K[1]-3.2,K[2]],[A[0],A[1]-4.2,A[2]-.6]],.16,8),b.steel()],[he(.35,3.6,1,K[0],K[1]-1.7,K[2]),b.alu("#cf2f14")],[he(2.2,.3,5,K[0]-X*.9,K[1]+.05,K[2]-.6),b.plastic("#20252b",.35)]);let ge=Y.at(Y.x1-1.2),oe=[[4,1],[1,5.8],[-9,8.4],[-17,7.4],[-20,2],[-20,-2],[-17,-7.4],[-9,-8.4],[1,-5.8],[4,-1]].map(([me,_e])=>[ge.z+me-1,ge.y+_e]);r.push([gt(new Br([...oe,oe[0]].map(me=>new le(...me))).getPoints(60).slice(0,-1).map(me=>[me.x,me.y]),.3,"zy",[],.1).translate(X*(Y.x1+.1),0,0),b.paint(wt.r)]),t.add(Rn({st:[[12,-2.6,22.4,45.6],[106,.5,9.4,23.4]],foil:Ot(0,.4,.135),side:X,gap:7.8,ribT:.32,holes:!0,spars:[[.27,1,.7,"spruce","both"],[.7,.7,.5,"spruce","both"]],dbox:[.16,"balsa"],le:1,te:.1}));for(let me of[L,78]){let _e=Y.up(me,.42);t.add(Ae(Yt(1.75),X*me,_e[1]-3.4,_e[2],ri,ri/2)),a.push(...[["#b3261e",0],["#17181a",.35],["#e6b51e",.7]].map(([te,ie])=>[ce(yt([[X*me,_e[1]-3,_e[2]+2+ie],[X*(me-9),-1.4,9+ie],[X*26,-1.8,8+ie],[X*14,-2,5+ie],[X*3,-4,2+ie]],8),.11,6),b.plastic(te,.4)]))}}let S=Array.from({length:62},(X,Y)=>Fe(63,-119,Y/61));s.push([Tr(Pe(S.map(X=>Yl(X)),{cap:!1}),$M),u]);{let X=Yl(63).map(([rt,pe])=>new le(rt,pe)),Y=new zn(X),I=rt=>Y.holes.push(new Ni(rt)),qe=(rt,pe,ft,ze,je=0)=>Array.from({length:30},(L,A)=>{let K=-A/30*2*ri,ge=Wh(ca(K),.8)*ft,oe=Wh(Ar(K),.8)*ze;return new le(rt+ge*ca(je)-oe*Ar(je),pe+ge*Ar(je)+oe*ca(je))});I(qe(7.1,.2,2.3,4.7,-.12)),I(qe(-7.1,.2,2.3,4.7,.12)),I(qe(0,-8.2,4.2,1.35));let He=new Mi(Y,{depth:.6,bevelEnabled:!0,bevelSize:.9,bevelOffset:-.9,bevelThickness:1.5,bevelSegments:5,curveSegments:20});He.translate(0,0,62.7),s.push([He,b.paint(wt.r,.24)]),s.push([gt(Yl(56,40,.8).map(([rt,pe])=>[rt,pe]),.2,"xy").translate(0,0,53),g])}let v=X=>{let Y=qt((25-X)/75),I=Ar(ri*Y**.72)**.62;return[I*(9.6-2.6*Y),11.7+I*(12.4-1.5*Y)]},w=(X,Y=0,I=25)=>{let[qe,He]=v(X);return Array.from({length:I},(rt,pe)=>{let ft=pe/(I-1)*ri;return[ca(ft)*(qe+Y),11.4+Ar(ft)**.92*(He-11.4+Y),X]})},P=Array.from({length:34},(X,Y)=>Fe(24.8,-49.8,Y/33));s.push([Pe(P.map(X=>w(X)),{closed:!1}),b.glass("#16323a",.62)]);for(let X of[4.5])s.push([ce(w(X,.12),.42,8),b.paint(wt.p)]);s.push(...[1,-1].map(X=>[ce(P.map(Y=>[X*v(Y)[0],11.5,Y]),.5,8),b.paint(wt.p)])),yr(0,13.4,-13,2.75,"#cf2f14").traverse(X=>{X.isMesh&&r.push([X.geometry,X.material])}),r.push([he(13,.5,40,0,11,-13),b.ply()],[he(13,3,5,0,13,5,1),g]);let D=4.4,F=Ut([[1.2,D,-88,28],[43,D,-94,18]],4,7,.4),U=Ot(0,.4,.085),G=.46,O=(X,Y,I)=>[(X+44)/88,(I+122)/36],H=[0,.01,.03,.07,.14,.24,.35,G],z=new Et,Z=[],q=-88-28*G-.4;for(let X of[1,-1]){let Y=_r({st:F,foil:U,side:X}),I=Array.from({length:18},(qe,He)=>Fe(1.2,Y.x1,He/17));for(let qe of["up","lo"]){let He=pe=>{let ft=Y.at(pe);return qt((q-ft.z)/-ft.c,.1,.95)};s.push([Tr(Pe(I.map(pe=>H.map(ft=>Y[qe](pe,ft/G*(He(pe)-.012)))),{closed:!1}),O),d]);let rt=I.map(pe=>Tp(pe,4.2));Z.push([Tr(Pe(rt.map(pe=>[0,.02,.3,.65,1].map((ft,ze)=>{let je=Fe(He(pe)+.012,1,ft);return ze?Y[qe](pe,je):Y.pt(Y.at(pe),je,0)})),{closed:!1}),O).translate(0,-D,-q),d])}Z.push([gt([[0,0],[2,0],[.8,-3.6],[.1,-3.6]].map(([qe,He])=>[qe-1.8,He-.6]),.28,"zy").translate(X*7,0,0),m])}z.add(...Un(Z).children),z.position.set(0,D,q),z.userData.ax=De(1,0,0),e.add(z),i.el=z;let $=Ut([[7,0,-90,27],[40,0,-108,17]],4,7,.4),se=_r({st:$,foil:U,vert:!0}),de=-113.4,Se=(X,Y,I)=>[(I+136)/48,(Y+4)/46],Q=Array.from({length:18},(X,Y)=>Fe(7,se.x1,Y/17)),we=X=>{let Y=se.at(X);return qt((de-Y.z)/-Y.c,.12,.96)};for(let X of["up","lo"])s.push([Tr(Pe(Q.map(Y=>H.map(I=>se[X](Y,I/G*(we(Y)-.014)))),{closed:!1}),Se),h]);let Te=new Et,We=[],V=Array.from({length:24},(X,Y)=>Fe(-3.6,43,Y/23)),ue=X=>{let Y=(X+3.6)/46.6;return(18.5-6*Y)*(Y>.9?Math.sqrt(1-((Y-.9)/.101)**2)*.9+.1:Y<.08?.72+.28*Math.sqrt(1-((.08-Y)/.08)**2):1)};for(let X of[1,-1])We.push([Tr(Pe(V.map(Y=>{let I=ue(Y),qe=Y<8?1.15:Fe(1.15,.75,(Y-8)/35);return[[0,Y,.1],[X*qe,Y,-.3],[X*qe*.8,Y,-I*.35],[X*qe*.42,Y,-I*.7],[X*.06,Y,-I]]}),{closed:!1}),(Y,I,qe)=>Se(Y,I,qe+de)),h]);Te.add(...Un(We).children),Te.position.set(0,0,de),Te.userData.ax=De(0,1,0),e.add(Te),i.ru=Te;for(let X of[1,-1])t.add(Rn({st:[[1.6,D,-89.4,25.4],[41,D,-95,16]],foil:Ot(0,.4,.05),side:X,gap:6.6,ribT:.3,holes:!0,spars:[[.42,.8,.5,"spruce","both"],[.52,.8,.5,"spruce","both"]],le:.8,te:.1}));t.add(Rn({vert:!0,st:[[7,0,-91.6,38],[38.4,0,-109,20.4]],foil:Ot(0,.4,.03),gap:6.4,ribT:.3,holes:!0,spars:[[.52,.8,.5,"spruce","both"]],le:.8,te:.1}));{let X=b.label("akroime",(Y,I,qe)=>{Y.clearRect(0,0,I,qe),p1(Y,"SOMBOR",I/2,qe*.54,qe*.92,I*.98,wt.w)},1024,220);for(let Y of[1,-1]){let He=Array.from({length:17},(ft,ze)=>{let je=Fe(-52,-86,ze/16);return Array.from({length:6},(L,A)=>{let K=Fe(-7.4,-.9,A/5)+ze/16*3.2;return[Y*(ZM(je,K)+.08),K,je]})}),rt=Pe(He,{closed:!1}),pe=rt.attributes.uv;for(let ft=0;ft<=16;ft++)for(let ze=0;ze<=5;ze++)pe.setXY(ft*6+ze,Y>0?ft/16:1-ft/16,ze/5);s.push([rt,X])}}let Me=21;r.push([(()=>{let X=yt([[-25,-36.5,Me+1],[-20,-30,Me+.6],[-11,-17,Me],[-6,-14.7,Me],[6,-14.7,Me],[11,-17,Me],[20,-30,Me+.6],[25,-36.5,Me+1]],7),Y=I=>Fe(1.7,3.6,1-Sp(I/(X.length-1)*2-1));return Pe(X.map(([I,qe,He],rt)=>[[I,qe,He+Y(rt)],[I,qe+.35,He+Y(rt)*.4],[I,qe+.4,He-Y(rt)*.4],[I,qe,He-Y(rt)],[I,qe-.3,He-Y(rt)*.4],[I,qe-.3,He+Y(rt)*.4]]))})(),m]);for(let X of[1,-1]){r.push([ei([[Me+10,.3,.3,-37.4],[Me+7.6,2.3,2.6,-37.2],[Me+2,3.1,3.7,-36.6],[Me-5,2.5,2.9,-35.7],[Me-12.5,.5,.7,-34.7]],30,6).translate(X*26.4,0,0),b.paint(wt.r,.24)]);let Y=Ae(si(4.3,2.6,wt.w),X*26.4,-38.6,Me+1.4);Y.updateMatrixWorld(!0),Y.traverse(I=>I.isMesh&&r.push([I.geometry.clone().applyMatrix4(I.matrixWorld),I.material]))}r.push([ce(yt([[0,-2.6,-106],[0,-5.4,-114],[0,-9.6,-122]],6),.5,8),m]);{let X=Ae(si(1.9,1.1,wt.w),0,-10.6,-122.6);X.updateMatrixWorld(!0),X.traverse(Y=>Y.isMesh&&r.push([Y.geometry.clone().applyMatrix4(Y.matrixWorld),Y.material]))}for(let X of[1,-1])r.push([ce(yt([[X*5,-11.5,41],[X*5,-15,38],[X*5.2,-17.6,33]],6),1.15,14,{cap:!1}),b.steel()],[ce([[X*1.1,8,-92],[X*1.6,4,-112]],.07,5),b.steel()]);e.add(...Un(s).children),o.add(...Un(r).children);let be=new Et,$e=[[Ft([[0,12.4],[1.3,12.2],[3.1,10.6],[4.8,7.6],[5.9,3.8],[6.4,0],[0,0]],56),b.paint(wt.y,.16)],[_t(6.45,-.5,0,48),b.alu()]];for(let X of[0,ri]){let[Y,I]=Gn(33,5.4,26,m,{r0:2});$e.push([ae(Y,0,0,2.2,0,0,X),I])}be.add(...Un($e).children);let it=be.children.find(X=>X.material===m);be.position.set(0,0,65),n.add(be);let ee=document.createElement("canvas");ee.width=ee.height=256;{let X=ee.getContext("2d"),Y=X.createRadialGradient(128,128,0,128,128,127);Y.addColorStop(0,"rgba(40,46,46,.5)"),Y.addColorStop(.3,"rgba(70,78,78,.34)"),Y.addColorStop(.86,"rgba(96,104,103,.2)"),Y.addColorStop(.93,"rgba(236,196,70,.42)"),Y.addColorStop(.98,"rgba(236,196,70,.3)"),Y.addColorStop(1,"rgba(0,0,0,0)"),X.fillStyle=Y,X.fillRect(0,0,256,256);let I=X.createConicGradient(.4,128,128);[0,.5].forEach(qe=>{I.addColorStop(qe,"rgba(255,255,255,.55)"),I.addColorStop(qe+.1,"rgba(255,255,255,0)"),I.addColorStop(qe+.4,"rgba(255,255,255,0)")}),I.addColorStop(1,"rgba(255,255,255,.55)"),X.globalCompositeOperation="source-atop",X.globalAlpha=.28,X.fillStyle=I,X.fillRect(0,0,256,256)}let xe=new ci(ee);xe.colorSpace=mn;let fe=new ht(new Jt(67,67),new fn({map:xe,transparent:!0,side:Lt,depthWrite:!1}));fe.position.z=2.2,fe.visible=!1,fe.renderOrder=3,be.add(fe);for(let X of[30,21,6,-12,-30,-48,-64,-78,-91,-103]){let Y=Yl(X,40,.7),I=new zn(Y.map(([qe,He])=>new le(qe,He)));if(X<29){let[,,qe,He]=Ap(X),rt=(qe+He)/2;I.holes.push(new Ni(Y.map(([pe,ft])=>new le(pe*.74,rt+(ft-rt)*.76)).reverse()))}a.push([new Mi(I,{depth:X>29?.9:.4,bevelEnabled:!1}).translate(0,0,X),X>5?b.ply():b.balsa()])}for(let X of[3,8,14,19,25,30,36,41])a.push([ce(S.filter(Y=>Y<30&&Y>-106).map(Y=>Yl(Y,44,1)[X]),.34,5),b.spruce()]);a.push([ae(_t(1.5,-50,50,26),0,-2.4,9,0,ri/2),m],[he(19,.5,26,0,-8,14),b.ply()],[he(15,.4,20,0,-7,-26),b.ply()]);let Oe=b.cast(),Re=b.alu("#aab1b5");a.push([Ft([[0,38],[4.6,38],[5,39],[5,51],[3.8,53],[2.3,53.6],[2.3,64],[0,64]],36),Oe],[_t(5.6,36.4,37.4,36),Re]);for(let[X,Y]of[[3.6,3.6],[-3.6,3.6],[3.6,-3.6],[-3.6,-3.6]])a.push([_t(.7,30.6,38,14).translate(X,Y,0),b.alu("#cf2f14")]);for(let X of[1,-1]){let Y=I=>X*I;a.push([ae(_t(2.7,4.4,11,30),0,0,46,0,X*ri/2),Oe]);for(let I=0;I<8;I++)a.push([ae(Dt(I>5?3.6:3.95,2.6,5.2+I*.74,5.46+I*.74,34),0,0,46,0,X*ri/2),Re]);a.push([ae(_t(.75,10.6,12.6,12),0,1.2,46,0,X*ri/2),b.ceramic()],[ce(yt([[Y(12.2),1.2,46],[Y(12.4),5,43],[Y(7),8.6,37],[Y(2.4),8.8,33]],8),.32,8),b.rubber("#22282b")],[ce(yt([[Y(6.6),-3.4,46],[Y(6.4),-8,45],[Y(5.4),-10.6,42],[Y(5),-12,40]],8),1.15,14),b.steel()])}a.push([he(4.4,4,3.8,0,5.6,44,.5),Oe],[he(5,3,4.4,0,8.4,33.6,.3),b.plastic("#20252b",.35)],[ae(_t(1.4,0,3,20),0,0,34.8),b.brass()]);let ct=(X,Y,I,qe,He)=>{a.push([ei([[I+7.4,.4,.4,Y],[I+6.8,2.8,2.8,Y],[I+5,3.6,3.6,Y],[I-5,3.6,3.6,Y],[I-6.8,2.8,2.8,Y],[I-7.4,.4,.4,Y]],26,4).translate(X,0,0),b.glass("#f3f1e6",.3)],[ei([[I+6.4,2.4,1.2,Y-1.4],[I+4.8,3.3,He,Y-1.2],[I-4.8,3.3,He,Y-1.2],[I-6.4,2.4,1.2,Y-1.4]],22,2).translate(X,0,0),b.glass(qe,.72)],[_t(1.1,I+7.2,I+8.8,18).translate(X,Y,0),b.alu("#cf2f14")],[ce(yt([[X,Y+.4,I+8.8],[X*.8,Y+3,I+13],[X*.3,Y+5,31],[0,5.6,42]],8),.28,8),b.plastic(qe,.35)])};ct(-4,-3.6,15,"#d2583a",2),ct(4,-3.6,15,"#d9a21e",1.6),t.add(Ae(bn(4.6,3,11,"6S 5000 mAh",{r:.2}),5,-5,-24),Ae(bn(4.6,3,11,"6S 5000 mAh",{r:.2}),-5,-5,-24),Ae(Ei(),0,-5.4,-11,0,0,0,1.9),Ae(Ms(),0,-5,-38,0,0,0,1.8),Ae(Yt(1.9),0,1,-60,0,ri/2),Ae(Yt(1.7),2.6,4,-86,0,ri/2,ri/2),Ae(Yt(1.7),-2.6,4,-86,0,ri/2,-ri/2)),a.push(...[["#b3261e",.3],["#17181a",0],["#e6b51e",-.3]].map(([X,Y])=>[ce(yt([[Y,-4.6,-13],[2+Y,-3,-32],[1.5+Y,-1,-50],[.6+Y,2,-72],[Y,4,-84]],10),.12,6),b.plastic(X,.4)])),t.add(...Un(a).children),t.updateMatrixWorld(!0);let Je=[];t.traverse(X=>X.isMesh&&Je.push([X.geometry.clone().applyMatrix4(X.matrixWorld),X.material])),t.clear(),t.add(...Un(Je).children),n.traverse(X=>{X.isMesh&&(X.castShadow=!X.material.transparent,X.receiveShadow=!0)});let xt=new rn;return{root:n,skin:e,fix:o,guts:t,prop:be,spin(X){it.visible=!X,fe.visible=X},set(X,Y){let I=i[X];I.quaternion.copy(xt.setFromAxisAngle(I.userData.ax,Y))}}}var jM=[["#ffffff",[1,1,1]],["#d8301c",[.86,.1,.05]],["#2a67d8",[.09,.26,.86]],["#f2b61a",[1,.6,.05]],["#2f9a48",[.1,.52,.17]]],{random:ua,sqrt:QM,cos:eS,sin:tS,min:g1,max:x1}=Math,Qs=1700,_1=15,nS=()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");for(let t=0;t<90;t++){let i=ua()*7,s=QM(ua())*74,r=16+ua()*40,a=128+eS(i)*s,o=128+tS(i)*s,l=e.createRadialGradient(a,o,0,a,o,r);l.addColorStop(0,`rgba(255,255,255,${.07+ua()*.13})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,256,256)}return new ci(n)},Yh=class{constructor(e,t,i=1,s=1){let r=this.g=new Vr,a=new Jt(1,1);r.index=a.index,r.setAttribute("position",a.attributes.position),r.setAttribute("uv",a.attributes.uv);let o=(l,c)=>{let u=new os(new Float32Array(Qs*c),c);return u.setUsage(Al),r.setAttribute(l,u),u};this.P=o("iP",4),this.U=o("iV",4),this.C=o("iC",3);for(let l=0;l<Qs;l++)this.P.array[l*4+3]=-99;r.instanceCount=Qs,this.m=new Nn({transparent:!0,depthWrite:!1,fog:!1,uniforms:{t:{value:nS()},now:{value:0},wd:{value:De()},sun:{value:t.clone().normalize()},k:{value:i},op:{value:s},hi:{value:De(1.16,1.12,1.05)},lo:{value:De(.5,.55,.63)}},vertexShader:`attribute vec4 iP,iV;attribute vec3 iC;varying vec3 kc;uniform float now,k,op;uniform vec3 wd,sun;varying vec2 u,w;varying float a;varying vec3 l;
void main(){kc=iC;float t=now-iP.w,q=t/${_1.toFixed(1)};if(t<0.||q>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
vec3 p=iP.xyz+wd*t+iV.xyz*(1.-exp(-t*1.6))/1.6;float s=iV.w*6.2831,b=smoothstep(0.,9.,t)*k;p+=vec3(sin(iP.x*.42+iP.y*.31+t*.33),.55*sin(iP.z*.37+iP.x*.23+t*.27),sin(iP.y*.45+iP.z*.29-t*.3))*b*.62;
float r=k*(.17+.62*sqrt(t)+.07*t)*(.8+.45*fract(iV.w*7.3));p.y=max(p.y,r*.22);vec4 v=viewMatrix*vec4(p,1.);float c=cos(s+t*(fract(iV.w*3.7)-.5)*.35),n=sin(s+t*(fract(iV.w*3.7)-.5)*.35);w=position.xy*2.;v.xy+=mat2(c,n,-n,c)*position.xy*r;u=uv;w=mat2(c,n,-n,c)*w;
l=mat3(viewMatrix)*sun;a=op*min(1.,t*14.)*pow(1.-q,1.35)*mix(.62,.17,smoothstep(0.,7.,t))*smoothstep(.35,2.6,-v.z);gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform sampler2D t;varying vec2 u,w;varying float a;varying vec3 l,kc;uniform vec3 hi,lo;void main(){float d=dot(w,w);if(d>1.)discard;float m=texture2D(t,u).a*smoothstep(1.,.35,d)*a;if(m<.003)discard;vec3 n=normalize(vec3(w,sqrt(1.-d)*.8));float s=.5+.5*dot(n,l);s=mix(s,1.,.25*pow(max(0.,-l.z),2.));gl_FragColor=vec4(mix(lo,hi,smoothstep(.05,.95,s))*mix(kc,vec3(1.),.07),m);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.o=new ht(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=11,this.o.visible=!1,e.add(this.o),this.i=0,this.t=0,this.k=i,this.last=null}light(e){let t=this.m.uniforms,i=Math.min(1.2,e.k/3.3);t.sun.value.copy(e.dir).normalize(),t.lo.value.set(e.gr.r,e.gr.g,e.gr.b).multiplyScalar(1.05),t.hi.value.set(e.c.r,e.c.g,e.c.b).multiplyScalar(.75*i).add(t.lo.value)}clear(){this.P.array.forEach((e,t,i)=>{t%4===3&&(i[t]=-99)}),this.P.addUpdateRange(0,Qs*4),this.P.needsUpdate=!0,this.last=null,this.o.visible=!1,this.end=0}update(e,t,i,s,r,a=0,o=jM[0]){this.t+=e;let l=this.m.uniforms;if(l.now.value=this.t,l.wd.value.lerp(r,g1(1,e*2)),!t)this.last=null;else{this.last||(this.last=i.clone());let c=this.last.distanceTo(i),u=x1(.13*this.k,c/40);this.acc=(this.acc||0)+x1(c,a*e*u);let d=0,h=this.P.array,m=this.U.array,g=this.i;for(;this.acc>=u&&d<60;){this.acc-=u;let _=c>u*.5?1-g1(1,this.acc/c):ua(),f=this.i++%Qs,p=()=>(ua()-.5)*.5;h[f*4]=this.last.x+(i.x-this.last.x)*_,h[f*4+1]=this.last.y+(i.y-this.last.y)*_,h[f*4+2]=this.last.z+(i.z-this.last.z)*_,h[f*4+3]=this.t-e*(1-_),m[f*4]=s.x*.1+p(),m[f*4+1]=s.y*.1+p()+.05,m[f*4+2]=s.z*.1+p(),m[f*4+3]=ua(),this.C.array.set(o[1],f*3),d++}if(this.last.copy(i),d){let _=g%Qs;for(let f of[this.P,this.U,this.C]){let p=f.itemSize;f.updateRanges.length>40&&(f.clearUpdateRanges(),f.addUpdateRange(0,Qs*p)),_+d<=Qs?f.addUpdateRange(_*p,d*p):f.addUpdateRange(0,Qs*p),f.needsUpdate=!0}this.end=this.t+_1}}this.o.visible=this.t<(this.end||0)}};var{sin:zt,cos:Rs,PI:ai,min:Ci,max:Qi,abs:So,floor:ha,hypot:v1,atan2:M1,round:y1}=Math,sn=(n,e,t)=>n+(e-n)*t,Yn=(n,e=0,t=1)=>Ci(t,Qi(e,n)),er=(n,e,t)=>(t=Yn((t-n)/(e-n)),t*t*(3-2*t)),nt=null,Cp=!1,S1=n=>n,iS=n=>()=>(n=n*16807%2147483647)/2147483647,w1=()=>{Er.forEach(n=>n.sc?.text?.()),da()};function sS(){if(nt||Cp)return nt;try{nt=new io({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return Cp=!0,null}return nt.debug.checkShaderErrors=!1,nt.autoClear=!1,nt.toneMapping=Yr,nt.setPixelRatio(1),nt.shadowMap.enabled=!0,nt.shadowMap.type=zs,nt._w=nt._h=0,nt.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),Cp=!0,nt=null,Er.forEach(e=>{e.sc=null})}),nt}var rS=`precision highp float;uniform vec2 R;uniform float t,p;
float h21(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(q);q=q*2.03+vec2(17.1,9.2);a*=.5;}return s;}
vec2 cover(vec2 uv,float asp,float ia,vec2 f,float z){vec2 s=(asp>ia?vec2(1.,ia/asp):vec2(asp/ia,1.))/z;return (1.-s)*f+uv*s;}
vec3 dith(vec3 c){return c+(h21(gl_FragCoord.xy)-.5)/170.;}
`,fa=(n,e={})=>{let t=new Tn,i=new zr,s=new Nn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:rS+n,uniforms:{R:{value:new le},t:{value:0},p:{value:0},...e},depthTest:!1,depthWrite:!1}),r=new ht(new Jt(2,2),s);return r.frustumCulled=!1,t.add(r),{u:s.uniforms,ready:nt.compileAsync(t,i),draw(a,o,l,c){s.uniforms.R.value.set(a,o),s.uniforms.t.value=l,s.uniforms.p.value=c,nt.render(t,i)}}};function aS(n){let e=i=>new Promise((s,r)=>{let a=new Image;a.onload=()=>{try{let o=document.createElement("canvas");o.width=o.height=1;let l=o.getContext("2d");l.drawImage(a,0,0,1,1),l.getImageData(0,0,1,1),s(a)}catch(o){r(o)}},a.onerror=r,a.src=i}),t=()=>new Promise((i,s)=>{let r=document.createElement("script");r.src=`assets/js/slike/${n}.js`,r.onload=()=>e(window.AKS_SLIKE[n]).then(i,s),r.onerror=s,document.head.append(r)});return(location.protocol==="file:"?t():e(`assets/img/foto/${n}.webp`).catch(t)).then(i=>{let s=new wn(i);return s.colorSpace=Ti,s.minFilter=Ui,s.anisotropy=4,s.needsUpdate=!0,s})}async function T1(n,e){let t=new Tn,i=new tn(30,1,10,3e4);$s(nt,t,e.env??.35);let s=new pi(e.sun,e.k);s.position.set(...e.dir),t.add(s);let r=new us(e.sky,e.gnd,e.hk);t.add(r);let a=[];for(let o of n){await Ji();let l=new Et,c=js(o.k,o.i,.8),u=c.userData.box.getCenter(new B);c.position.copy(u).negate(),l.add(c),l.rotation.order="YXZ",t.add(l),a.push({g:l,...o})}return await nt.compileAsync(t,i),{s:t,cam:i,sun:s,hem:r,draw(o,l,c,u){i.aspect=o/l,i.updateProjectionMatrix();let d=Yn((o/l-.6)/.9);a.forEach(h=>{let m=c*h.w+h.a,g=sn(h.xm??0,h.x,d),_=u(h,c);h.g.position.set(g*h.d+Rs(m)*h.r,h.y*h.d+_+zt(c*.21+h.a)*20,-h.d+zt(m)*h.r);let f=Math.sign(h.w);h.g.rotation.set(.03,-m+(f<0?ai:0),f*(h.b??.42)+.03*zt(c*.9+h.a))}),nt.render(t,i)}}}var es={};es.zalazak={bg:"#24424d",photo:"zalazak",async init(n){let e=fa(`uniform sampler2D tx;const float IA=1.5;
float mk(vec2 q){vec2 a=(q-vec2(.43,.44))/vec2(.24,.34),b=(q-vec2(.77,.34))/vec2(.1,.13);return max(smoothstep(1.,.35,length(a)),smoothstep(1.,.4,length(b)));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y,wide=smoothstep(.7,1.4,asp);vec2 q=cover(uv,asp,IA,vec2(mix(.4,.15,wide),mix(.75,.0,smoothstep(0.,.9,p))),mix(1.04,1.16,wide));
 float m=mk(q);vec2 n=vec2(fbm(q*9.+vec2(0.,-t*.02)),fbm(q*9.+vec2(31.,-t*.02)))-.47;
 vec2 v=m*(vec2((q.x-.43)*.35,.55)+n*2.6)*.016+(1.-m)*smoothstep(.42,.7,q.y)*vec2(.022,.002);v*=smoothstep(.13,.24,q.y);
 float a=fract(t/16.),b=fract(t/16.+.5);vec3 c=mix(texture2D(tx,q-v*(a-.5)).rgb,texture2D(tx,q-v*(b-.5)).rgb,abs(2.*a-1.));
 float d=smoothstep(.12,1.,p),L=dot(c,vec3(.3,.59,.11));
 vec3 nt=c*vec3(.3,.37,.56)+vec3(.012,.022,.05);nt+=vec3(.42,.13,.05)*exp(-abs(q.y-.2)*8.)*(.35+L);nt+=c*vec3(.35,.12,.1)*m*L;c=mix(c,nt,d*.93);
 vec2 g=q*vec2(IA,1.)*92.;vec2 i=floor(g),f=fract(g)-.5;float r=h21(i);vec2 o=(vec2(h21(i+7.),h21(i+13.))-.5)*.7;float st=smoothstep(.09,.0,length(f-o)*mix(1.9,.7,h21(i+3.)))*step(.83,r)*(.55+.45*sin(t*(1.+r*2.)+r*90.));
 c+=vec3(.86,.93,1.)*st*smoothstep(.38,.72,q.y)*(1.-m*.95)*smoothstep(.35,.95,p)*(1.-smoothstep(.25,.6,L)*.8);
 float k=floor(t/8.),z=h21(vec2(k,3.)),e=fract(t/8.)*8.-1.5-z*4.;e=e>0.?exp(-e*3.2)*(1.-exp(-e*22.)):0.;vec2 lp=vec2(.34+.2*h21(vec2(k,9.)),.3+.24*h21(vec2(k,5.)));c+=vec3(.78,.72,1.)*e*m*exp(-dot(q-lp,q-lp)*46.)*smoothstep(.2,.7,p)*(.25+L)*1.15;
 float lx=q.x*420.,li=floor(lx),lh=h21(vec2(li,2.)),ly=.121+.012*h21(vec2(li,8.));vec2 ld=vec2((fract(lx)-.5)/420.*IA,q.y-ly);c+=vec3(1.,.72,.36)*step(.9,lh)*exp(-dot(ld,ld)*mix(9e5,3e6,lh))*smoothstep(.3,.8,p)*(.8+.2*sin(t*2.+lh*60.));
 float sc=mix(.56*smoothstep(1.,.45,uv.y),.6*smoothstep(.74,.08,uv.x),wide);c*=1.-sc;gl_FragColor=vec4(dith(c),1.);}`,{tx:{value:n}}),t=await T1([{k:"F1A",i:1,x:.2,xm:-.02,y:.07,d:1500,r:250,w:.34,a:.4},{k:"F1H",i:1,x:.33,xm:.1,y:.02,d:2100,r:300,w:.3,a:2.6},{k:"F1A",i:0,x:.12,xm:-.08,y:.13,d:3100,r:420,w:.24,a:4.4},{k:"F1H",i:2,x:.27,xm:.05,y:.165,d:4600,r:520,w:.2,a:1.2}],{sun:16753229,k:3.4,dir:[-1,.22,.9],sky:7316405,gnd:5909538,hk:1.1});return{draw(i,s,r,a){e.draw(i,s,r,a);let o=er(.15,1,a);t.sun.intensity=sn(3.4,.5,o),t.sun.color.setRGB(1,sn(.42,.3,o),sn(.14,.2,o)),t.hem.intensity=sn(1.1,.42,o),t.s.environmentIntensity=sn(.3,.1,o),nt.clearDepth(),t.draw(i,s,r,l=>a*l.d*.05)}}}};es.polja={bg:"#dbe6ea",photo:"polja",async init(n){let e=fa(`uniform sampler2D tx;void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 q=cover(uv,asp,1.5,vec2(.46,1.-smoothstep(0.,1.,p)),1.22);vec3 c=texture2D(tx,q).rgb;
 float g=.686-q.y;if(g>0.){float d=.1/(g+.014);vec2 w=vec2((q.x-.5)*d*2.4,d);float f=fbm(w*vec2(1.5,.9)+vec2(-t*.05,t*.022)),s=smoothstep(.45,.57,f)*smoothstep(.004,.05,g);c=mix(c*vec3(1.05,1.03,.98),c*vec3(.44,.53,.66),s*.95);}
 else{float f=fbm(vec2(q.x*2.6-t*.012,q.y*11.));c=mix(c,vec3(.985,.992,.995),smoothstep(.35,.75,f)*.45);c=mix(c,c*vec3(.86,.93,.97),smoothstep(.6,.3,f)*.55);}
 gl_FragColor=vec4(dith(c),1.);}`,{tx:{value:n}}),t=await T1([{k:"F3K · F3L",i:0,x:.27,xm:.06,y:-.02,d:1150,r:260,w:-.42,a:1},{k:"F1A",i:2,x:.16,xm:-.05,y:.1,d:2600,r:380,w:.27,a:3.2},{k:"F3K · F3L",i:2,x:.32,xm:.12,y:.07,d:3900,r:430,w:.22,a:5}],{sun:16773852,k:2.6,dir:[.8,1,.5],sky:15398138,gnd:9413482,hk:1.2,env:.5});return{draw(i,s,r,a){e.draw(i,s,r,a),nt.clearDepth(),t.draw(i,s,r,o=>a*o.d*.1)}}}};es.tunel={bg:"#0b3533",init(){let n=fa(`const vec2 MU=vec2(-.085,.085);uniform float al;
vec2 cm(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}vec2 cd(vec2 a,vec2 b){return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/dot(b,b);}
vec2 cs(vec2 z){float r=length(z);return vec2(sqrt(max(0.,.5*(r+z.x))),(z.y<0.?-1.:1.)*sqrt(max(0.,.5*(r-z.x))));}
void main(){float asp=R.x/R.y,wide=smoothstep(.8,1.5,asp);vec2 uv=gl_FragCoord.xy/R;float S=mix(6.4,5.1,wide);vec2 z=(uv-vec2(mix(.5,.63,wide),mix(.5,.47,wide)))*vec2(asp,1.)*S/mix(.75,1.,wide);
 float ca=cos(al),sa=sin(al),rr=length(vec2(1.,0.)-MU);vec2 zb=vec2(z.x*ca-z.y*sa,z.x*sa+z.y*ca);
 vec2 sq=cs(cm(zb,zb)-vec2(4.,0.)),k1=.5*(zb+sq)-MU,k2=.5*(zb-sq)-MU;vec2 k=dot(k1,k1)>dot(k2,k2)?k1:k2;float d=length(k);
 vec2 e=vec2(ca,-sa);vec2 kr=cm(k,e);float th=atan(-kr.y,-kr.x);float G=2.*rr*sin(al+asin(MU.y/rr));vec2 W=kr+cd(vec2(rr*rr,0.),kr);float ph=W.x-G*th,ps=W.y+G*log(d/rr);
 float x=z.x,wk=smoothstep(1.2,4.5,x)*exp(-pow(ps*(1.5-smoothstep(1.5,7.,x)*.9),2.)),far=smoothstep(-6.,8.,x);
 vec2 tb=vec2(fbm(vec2(x*1.1-t*1.5,ps*2.2+3.)),fbm(vec2(x*1.1-t*1.5+40.,ps*2.2)))-.47;float py=ps+tb.x*(.05+wk*1.15+far*.1);float px=mix(ph,x,smoothstep(1.5,2.4,x))+tb.y*wk;
 float N=3.1,u=py*N,ln=fract(u)-.5,id=floor(u),wd=.085+.06*far+wk*.22;float sm=exp(-ln*ln/(wd*wd));float pf=.5+.75*fbm(vec2(px*.55-t*.85+id*7.3,id*3.1));float hz=fbm(vec2(x*.4-t*.62,py*1.6))*.5;
 vec3 b=mix(vec3(.022,.115,.112),vec3(.052,.235,.225),uv.y*.55+.3*exp(-length((uv-vec2(.63,.5))*vec2(1.3,1.))*2.));
 float lt=.45+.55*exp(-pow((uv.y-.5)*1.7,2.));float I=(sm*pf*.62+hz*.12+wk*hz*.45)*lt;vec3 sc=mix(vec3(.62,.86,.84),vec3(1.,.86,.5),step(.5,h21(vec2(id,4.)))*.0+exp(-pow(id+.5-u+u-(-.5),2.)*.8)*.55);vec3 c=b+sc*I*.62;
 // rebro od balze sa otvorima
 float sd=(d-rr);float px1=S/R.y*1.4;float in_=smoothstep(px1,-px1,sd);float s=(zb.x+2.05)/4.1;float gr=ns(vec2(zb.x*3.,zb.y*70.))*.13+ns(vec2(zb.x*9.,zb.y*190.))*.1;vec3 wd3=vec3(.86,.72,.49)*(.72+gr+.22*uv.y);
 float hole=1e3;hole=min(hole,length(zb-vec2(-1.300,0.093))-0.124);hole=min(hole,length(zb-vec2(0.020,0.157))-0.097);hole=min(hole,length(zb-vec2(0.620,0.142))-0.064);hole=min(hole,length(zb-vec2(1.120,0.108))-0.036);
 float hm=smoothstep(-px1,px1,hole);wd3*=1.-.5*smoothstep(.03,.0,abs(hole))-.35*smoothstep(.035,.0,-sd)*0.;float ed=smoothstep(.05,.0,abs(sd));wd3=mix(wd3,vec3(.98,.88,.66),ed*.6);
 float sp=max(abs(zb.x+.62)-.05,abs(zb.y-.24)-.9);wd3=mix(wd3,vec3(.09,.1,.11),smoothstep(px1,-px1,sp)*.92);
 c=mix(c,mix(b*.6,wd3*(.55+.45*lt),max(hm,smoothstep(px1,-px1,sp))),in_);
 c=mix(c,vec3(.043,.208,.2),smoothstep(.16,.75,p)*.62);gl_FragColor=vec4(dith(c),1.);}`,{al:{value:.1}});return{ready:n.ready,draw(e,t,i,s){n.u.al.value=.1+.085*zt(i*.23)+.03*zt(i*.61),n.draw(e,t,i+20,s)}}}};es.svetlo={bg:"#f1f4f3",init(){let n=fa(`float leaf(vec2 q,float sc,float s,float sd){q*=sc;q.x+=.25*sin(q.y*.6+t*.35+sd);vec2 i0=floor(q);float m=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 i=i0+vec2(x,y);float r=h21(i+sd);if(r<.3)continue;vec2 c=i+.5+(vec2(h21(i+sd+5.),h21(i+sd+9.))-.5)*.8;c+=vec2(sin(t*.8+r*30.),cos(t*.63+r*21.))*.07;float a=r*6.28+sin(t*.7+r*40.)*.22;vec2 d=q-c;d=vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));float w=.17*(1.-pow(abs(d.x)/.62,1.7));float e=max(abs(d.y)-max(w,0.),abs(d.x)-.6);m=max(m,smoothstep(s,-s,e));}return m;}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 q=(uv-.5)*vec2(asp,1.);vec2 w=vec2(q.x+q.y*.42-.12+p*.28,q.y*1.05-q.x*.16);
 vec2 g=vec2(w.x*1.55+.5,w.y*1.3+.5);float bl=.035+.03*(1.-uv.y);vec2 f=abs(fract(g)-.5);float pn=smoothstep(.485,.485-bl,f.x)*smoothstep(.485,.485-bl,f.y);vec2 f2=abs(fract(g*vec2(2.,1.))-.5);pn*=smoothstep(.492,.492-bl*.8,f2.x)*.3+.7;pn*=smoothstep(-.62,-.5,w.x)*smoothstep(1.05,.9,w.x)*smoothstep(-.62,-.5,w.y)*smoothstep(.66,.54,w.y);
 float br=smoothstep(-.35,.5,w.x*.8+w.y*.6+.16*sin(t*.17));float lf=max(leaf(w+vec2(0.,.01*sin(t*.5)),5.2,.13,1.)*br,leaf(w*1.03+.2,8.4,.2,7.)*.7*smoothstep(-.2,.6,w.x*.7+w.y*.7));
 float L=pn*(1.-lf*.8)*(.9+.1*sin(t*.12));float pap=(fbm(gl_FragCoord.xy*.35)-.47)*.022+(fbm(gl_FragCoord.xy*.02)-.47)*.02;vec3 sh=vec3(.898,.922,.925),li=vec3(1.,.985,.935);vec3 c=mix(sh,li,L)+pap;gl_FragColor=vec4(dith(c),1.);}`);return{ready:n.ready,draw(e,t,i,s){n.draw(e,t,i+30,s)}}}};es.presvlaka={bg:"#ffc81e",init(){let n=fa(`void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 q=(uv-.5)*vec2(asp,1.);q=vec2(q.x*.985+q.y*.17,q.y*.985-q.x*.17);q.y+=(p-.5)*.5;float sp=mix(.3,.235,smoothstep(.8,1.6,asp));
 float rx=q.x/sp,f=fract(rx)-.5,id=floor(rx);float sun=sin(t*.09)*.8+.2;vec2 lp=vec2(sin(t*.07)*.75*asp*.5,.25+.15*cos(t*.05));float gl=exp(-dot(q-lp,q-lp)*2.3);
 float bow=.012*cos(q.y*3.);float rb=smoothstep(.034,.012,abs(abs(f)-.5+bow*.3));float rs=smoothstep(.13,.0,abs(abs(f)-.5));
 float y=q.y;float ch=0.;for(int i=0;i<2;i++){float o=float(i)*1.32-.66;float d=y-o;ch=max(ch,smoothstep(.024,.013,abs(d-.12)));ch=max(ch,smoothstep(.011,.004,abs(d+.2))*.8);ch=max(ch,smoothstep(.017,.008,abs(d-.38))*.95);ch=max(ch,smoothstep(.022,.012,abs(d+.42)));}
 vec2 hf=vec2(f*sp,mod(y+.66,1.32)-.66);float sag=cos(f*3.1416);float n1=fbm(q*vec2(9.,3.)+id*3.7),fb=fbm(q*vec2(70.,240.))*.5+fbm(vec2(q.y*85.,q.x*260.))*.5;
 float wr=sin((q.y*26.+sin(f*5.)*1.6+n1*5.))*.5+.5;float ten=wr*smoothstep(.18,.5,abs(f))*.028;
 vec3 b=vec3(1.,.784,.118);float L=1.+.045*gl+.035*sag*(.5+gl)-.02+ten*(.5+gl)+(fb-.47)*.085;float dk=max(rb*.115,ch*.13)+rs*.035;dk=max(dk,rb*ch*.2);vec3 c=b*L;c=mix(c,vec3(.80,.50,.02),dk*(1.1+.4*gl));c+=vec3(.0,.055,.17)*gl*(.7+.3*sag)*(1.-rb*.7)*.8;
 gl_FragColor=vec4(dith(c),1.);}`);return{ready:n.ready,draw(e,t,i,s){n.draw(e,t,i+8,s)}}}};function oS(){let n=new Tn,e=(s,r,a,o,l,c,u=16777215)=>{let d=new ht(new Jt(s,r),new fn({color:new Ze(u).multiplyScalar(c),side:Lt}));d.position.set(a,o,l),d.lookAt(0,0,0),n.add(d)};n.background=new Ze(.018,.04,.043),e(1.1,16,0,9,0,9),e(1,14,5.5,7.4,0,6,16773594),e(1,14,-5.5,7.4,0,6,15004927),e(14,.8,0,3.4,9,5),e(14,.7,0,2.6,-9,4,12575712),e(3.4,5,10,2,5,1.3,16767392),e(30,30,0,-9,0,.05);let t=new ms(nt),i=t.fromScene(n,.012).texture;return t.dispose(),i}es.sken={bg:"#071f22",async init(){let n=new Tn,e=new tn(27,1,20,2600),t=466722;n.environment=oS(),n.environmentIntensity=.95,await Ji();let i=Ep(),s=new Et,r={value:0},a=new Ze(1,.9,.72),o=O=>(O.onBeforeCompile=H=>{H.uniforms.uG=r,H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying float vGx;`).replace("#include <project_vertex>",`#include <project_vertex>
vGx=(modelMatrix*vec4(transformed,1.)).x;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying float vGx;uniform float uG;`).replace("void main() {",`void main() {
float gd=vGx-uG;if(gd<0.)discard;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(${a.r.toFixed(2)},${a.g.toFixed(2)},${a.b.toFixed(2)})*(exp(-gd*gd*3.)*1.6+exp(-gd*.09)*.1);`)},O.customProgramCacheKey=()=>"sken"+O.type,O),l=new Map;i.skin.traverse(O=>{O.isMesh&&(l.has(O.material)||l.set(O.material,o(O.material.clone())),O.material=l.get(O.material),O.customDepthMaterial=o(new $a({depthPacking:lf,side:Lt})))});let c=Math.atan(30.4/144.6);i.root.rotation.x=-c,i.root.position.y=43*Rs(c)-22*zt(c)+.2,s.add(i.root),n.add(s);let u=new Et;u.scale.y=-1;let d=[],h=(O,H)=>O.children.forEach(z=>{let Z=z.clone(!1);z.isMesh&&(Z.castShadow=Z.receiveShadow=!1,Z.customDepthMaterial=void 0),H.add(Z),d.push([z,Z]),h(z,Z)});h(s,u),n.add(u);let m=new Map(d),g=new ht(new Jt(2400,2400).rotateX(-ai/2),new Nn({transparent:!0,uniforms:{g:r,c:{value:new B}},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`uniform float g;uniform vec3 c;varying vec3 w;float ln(float v,float t){float f=fwidth(v);return smoothstep(t+f,t,abs(v))*min(1.,t*2./f);}
void main(){vec3 b=vec3(.0275,.1216,.1333);float r=length(w.xz-vec2(0.,-28.)),d=w.x-g,z=w.z+28.;float pool=exp(-d*d/2600.)*smoothstep(190.,90.,abs(z));float amb=exp(-r*r/60000.);
vec3 q=b*(1.+.22*amb)+vec3(1.,.9,.74)*pool*.085;float a=atan(z,w.x)*57.29578,in_=step(abs(w.x),215.);
float l=ln(r-182.,.35)*.5+ln(r-196.,.35)*.35;float k5=abs(fract(a/5.+.5)-.5)*5.*r/57.3,k15=abs(fract(a/15.+.5)-.5)*15.*r/57.3;float f=fwidth(r)*.7+.12;l+=smoothstep(f+.3,.3,k5)*step(182.,r)*step(r,187.)*.55+smoothstep(f+.4,.4,k15)*step(182.,r)*step(r,193.)*.7;
float tx=abs(fract(w.x/10.+.5)-.5)*10.;float sc=smoothstep(f+.3,.3,tx)*in_*(step(130.,z)*step(z,mod(floor(w.x/10.+.5),5.)==0.?139.:134.));l+=sc*.7;l+=ln(w.x,.25)*step(abs(z),180.)*.16+ln(z+0.,.25)*step(abs(w.x),180.)*.16;
q+=vec3(.55,.78,.76)*l*(.16+pool*.9);float fr=pow(1.-normalize(c-w).y,3.);float o=mix(.9,.66,fr);o=mix(o,1.,smoothstep(150.,330.,r));q=mix(q,b,smoothstep(240.,760.,r));gl_FragColor=vec4(q,o);}`}));g.renderOrder=1,n.add(g);let _=new ht(new Jt(620,620).rotateX(-ai/2),new cs({opacity:.42,depthWrite:!1}));_.position.y=.06,_.receiveShadow=!0,_.renderOrder=1.5,n.add(_);let f=new yn({color:10465456,metalness:.7,roughness:.42}),p=new yn({color:2371633,metalness:.4,roughness:.5}),x=new fn({color:new Ze(1.9,1.72,1.42)}),y=new Et,M=(O,H,z,Z,q,$,se,de=y,Se=.7)=>{let Q=new ht(he(O,H,z,Z,q,$,Se),se);return Q.castShadow=!1,de.add(Q),Q},T=98,S=-156,v=116,w=(T+S)/2;for(let O of[T,S]){let H=Math.sign(O);M(6,v,5,0,v/2,O,f),M(1.1,v-12,.5,0,v/2+1,O-H*2.7,x,y,.2),M(26,6,10,0,5,O,p),M(9,11,8,11,12,O+H*1.5,f);for(let z of[-9,9]){let Z=new ht(new cr(2.6,2.6,3,28).rotateX(ai/2),f);Z.position.set(z,2.7,O),y.add(Z)}M(440,1.4,3,0,.7,O,f,n,.3)}M(6,6,T-S+5,0,v,w,f),M(1.1,.5,T-S-8,0,v-3.3,w,x,y,.2);let P=new ht(new Jt(T-S-6,v-4).rotateY(ai/2),new Nn({transparent:!0,depthWrite:!1,side:Lt,blending:Xr,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float e=exp(-(1.-u.y)*3.4)+.75*exp(-u.x*9.)+.75*exp(-(1.-u.x)*9.);gl_FragColor=vec4(vec3(1.,.9,.72)*(e*.085+.012),1.);}"}));P.position.set(0,v/2,w),P.renderOrder=4,y.add(P);let C=y.clone();C.children.at(-1).visible=!1,C.scale.y=-1;let D=[46,-52,-120].map(O=>{let H=new Gr(16770752,5200,210,1.55);return H.position.set(0,v-14,O),y.add(H),H});n.add(y,C);let F=new pi(15398645,1.5);F.position.set(-150,330,210),F.castShadow=!0,F.shadow.mapSize.set(2048,2048),F.shadow.radius=6,F.shadow.bias=-.0012,F.shadow.normalBias=.5,Object.assign(F.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:60,far:800}),n.add(F);let U=new pi(16763274,1.1);U.position.set(260,120,-240),n.add(U),await nt.compileAsync(n,e),await Ji();let G=O=>O<.5?4*O**3:1-(-2*O+2)**3/2;return{draw(O,H,z,Z){let q=O/H,$=Yn((q-.6)/.9),se=(qn?4.3:z+3)%25,de=se<9?G(se/9):se<12.5?1:se<21.5?1-G((se-12.5)/9):0;r.value=sn(-196,204,de),y.position.x=C.position.x=r.value,i.guts.visible=r.value>-114,i.skin.visible=r.value<114;for(let V of[i.guts,i.skin])m.get(V).visible=V.visible;n.environmentRotation.y=z*.13,n.environmentRotation.z=zt(z*.11)*.25;let Se=z%13/13,Q=(V,ue,Me)=>Se>V&&Se<ue?zt((Se-V)/(ue-V)*ai*2*Me)*zt((Se-V)/(ue-V)*ai):0;i.set("aL",.42*Q(.05,.35,2)),i.set("aR",-.42*Q(.05,.35,2)),i.set("el",.5*Q(.38,.62,2)),i.set("ru",.5*Q(.66,.92,2)),i.prop.rotation.z=1.05+z*.5;for(let[V,ue]of d)ue.position.copy(V.position),ue.quaternion.copy(V.quaternion);let we=sn(.82,.3,er(0,1,Z))+zt(z*.07)*.16,Te=sn(.2,.42,er(0,1,Z))+zt(z*.09)*.02,We=sn(930,625,$);e.aspect=q,e.position.set(zt(we)*Rs(Te)*We,44+zt(Te)*We,-28+Rs(we)*Rs(Te)*We),e.lookAt(0,46,-28),e.setViewOffset(O,H,-O*sn(0,.13,$),H*sn(.17,.115,$),O,H),e.updateMatrixWorld(),g.material.uniforms.c.value.copy(e.position),nt.setClearColor(t,1),nt.clear(),nt.render(n,e)}}}};es.akro={bg:"#0b3533",async init(){let n=fa("void main(){vec2 uv=gl_FragCoord.xy/R;vec3 a=vec3(.0431,.2078,.2),b=vec3(.0275,.1216,.1333);vec3 c=mix(a,b,smoothstep(.0,1.,uv.y));vec2 w=vec2(uv.x*R.x/R.y,uv.y);float f=fbm(w*vec2(1.3,2.6)+vec2(-t*.012,0.));float m=smoothstep(.42,.8,f)*smoothstep(0.,.35,uv.y)*smoothstep(1.,.6,uv.y);c+=vec3(.05,.105,.1)*m+vec3(.09,.075,.03)*exp(-length((uv-vec2(.86,.62))*vec2(1.6,1.9))*3.2);gl_FragColor=vec4(dith(c),1.);}");await Ji();let e=new Tn,t=new tn(26,1,.3,400),i=Ep(),s=new Et,r=new B(.62,.5,.42).normalize();i.guts.visible=!1,i.root.scale.setScalar(.01),s.add(i.root),e.add(s),$s(nt,e,.42);let a=new pi(16769720,3);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-6e-4,a.shadow.normalBias=.012,Object.assign(a.shadow.camera,{left:-1.7,right:1.7,top:1.7,bottom:-1.7,near:.5,far:8}),e.add(a,a.target,new us(10275273,1919557,1.15));let o=new Yh(e,r,1.15,.78);i.spin(!0);let l=[[0,-28,8.4,-37],[1.7,-14.5,6.5,-25.5],[3,-4.6,5.35,-14.2],[4,.3,5.05,-8.9],[5,2.1,5.45,-7.4],[6.2,2.35,5.95,-7.1],[8.4,2.05,6.03,-7.1],[9.6,1.95,7.1,-7.4],[10.8,1.7,11.6,-11],[12.6,5,14.6,-27],[14.4,15,9,-38],[16,5,5.4,-41],[17.6,-10,6,-42],[19.4,-28,9,-42],[20.8,-36,9.4,-42]],c=22,u=1100,d=l.length,h=D=>{let F=ha(D/d),U=l[D-F*d];return[U[0]+F*c,U[1],U[2],U[3]]},m=D=>{let F=0;for(;F<d-1&&D>=l[F+1][0];)F++;let U=h(F-1),G=h(F),O=h(F+1),H=h(F+2),z=O[0]-G[0],Z=(D-G[0])/z,q=Z*Z,$=q*Z;return new B(...[1,2,3].map(se=>{let de=(O[se]-U[se])/(O[0]-U[0])*z,Se=(H[se]-G[se])/(H[0]-G[0])*z;return(2*$-3*q+1)*G[se]+($-2*q+Z)*de+(3*q-2*$)*O[se]+($-q)*Se}))},g=D=>ai*2*er(1.2,2.9,D)-ai*2*er(5.6,9.4,D)+ai*.5*er(14.4,15.2,D)+ai*1.5*er(17.4,18.8,D),_=[],f=0,p=new B(0,1,0),x=D=>{f=D;let F=Array.from({length:u},(q,$)=>{let se=m($/u*c);return se.x*=D,se}),U=q=>F[(q%u+u)%u],G=c/u,O=p.clone(),H=new B,z=new B,Z=new ot;_=[];for(let q=-u/4|0;q<u;q++){let $=U(q+3).clone().sub(U(q-3)).divideScalar(6*G),se=U(q+14).clone().add(U(q-14)).addScaledVector(U(q),-2).divideScalar((14*G)**2),de=$.length(),Se=$.clone().addScaledVector(p,Qi(0,5.5-de)*1.6).normalize();q>(-u/4|0)&&O.applyQuaternion(new rn().setFromUnitVectors(H,Se));let Q=se.addScaledVector(p,9.8);if(Q.addScaledVector(Se,-Q.dot(Se)),O.addScaledVector(Q,G*.34).addScaledVector(Se,-O.dot(Se)).normalize(),H.copy(Se),q<0)continue;z.crossVectors(O,Se);let we=new rn().setFromRotationMatrix(Z.makeBasis(z,O,Se)).multiply(new rn().setFromAxisAngle(new B(0,0,1),g(q*G)));_.push({p:U(q),v:$,Q:we,f:Se,sp:de})}};x(1);let y=.9,M=new B,T=new rn,S=new B,v=new B,w=new B(.2,.06,-.12),P=(D,F)=>{y=(y+D)%c;let U=y/c*u,G=ha(U)%u,O=_[G],H=_[(G+1)%u],z=U-ha(U);M.lerpVectors(O.p,H.p,z),T.slerpQuaternions(O.Q,H.Q,z);let Z=Yn(1-O.sp/3.4);s.position.copy(M).add(S.set(zt(F*1.7)*.05,zt(F*2.3)*.03,zt(F*1.3)*.05).multiplyScalar(Z)),s.quaternion.copy(T).multiply(new rn().setFromEuler(new Ln(zt(F*2.1)*.035*Z,zt(F*1.6)*.035*Z,0)));let q=_[(G+8)%u],$=(g(Ci(c,y+.06))-g(Qi(0,y-.06)))/.12,se=new B().copy(q.f).sub(O.f).applyQuaternion(T.clone().invert()).y;i.set("aL",Yn($*.1+zt(F*5.3)*.1*Z,-.45,.45)),i.set("aR",Yn(-$*.1-zt(F*5.3)*.1*Z,-.45,.45)),i.set("el",Yn(se*2.4+zt(F*6.1)*.16*Z,-.6,.6)),i.set("ru",zt(F*4.7)*.28*Z+zt(F*1.9)*.04),i.prop.rotation.z+=D*21;let de=y>.5&&y<11.4||y>13.6&&y<19.2;S.set(0,-.19,.24).applyQuaternion(s.quaternion).add(s.position),v.copy(O.v).addScaledVector(O.f,-74*Z),o.update(D,de,S,v,w,34*Z)},C=D=>{let F=Yn((D-1.1)/1.3);So(sn(.32,1,F)-f)>.02&&x(sn(.32,1,F)),t.aspect=D,t.fov=Yn(2*Math.atan(Math.tan(sn(23,32,F)*ai/180)/D)*180/ai,20,50),t.position.set(0,6,0),t.lookAt(0,6,-10),t.updateProjectionMatrix()};if(qn)for(let D=0;D<230;D++)P(1/30,D/30);return await nt.compileAsync(e,t),{ready:n.ready,draw(D,F,U,G,O){if(C(D/F),!qn)for(let H=Ci(O,.1);H>0;H-=.034)P(Ci(H,.034),U);a.position.copy(s.position).addScaledVector(r,4),a.target.position.copy(s.position),n.draw(D,F,U,G),nt.clearDepth(),nt.render(e,t)}}}};es.senke={bg:"#e9eeeb",async init(){let e=[["F1N",0],["F1T",1],["F1N",2]].map(([u,d])=>[u,Ci(d,nn[u].length-1)]),t=[],i=new fn({color:16777215,side:Lt}),s=new Tn,r=new ks(-1,1,1,-1,-500,500);s.overrideMaterial=i,r.position.set(0,100,0),r.up.set(0,0,-1),r.lookAt(0,0,0);for(let[u,d]of e){await Ji();let h=js(u,d),m=h.userData.box,g=m.getCenter(new B),_=m.getSize(new B),f=Qi(_.x,_.z)*.62;h.position.copy(g).negate(),s.add(h),Object.assign(r,{left:-f,right:f,top:f,bottom:-f}),r.updateProjectionMatrix();let p=new kn(512,512,{generateMipmaps:!0,minFilter:Ui,samples:4}),x=nt.getClearColor(new Ze),y=nt.getClearAlpha();nt.setRenderTarget(p),nt.setClearColor(0,1),nt.clear(),nt.render(s,r),nt.setRenderTarget(null),nt.setClearColor(x,y),s.remove(h),t.push(p.texture)}let a=Array.from({length:4},()=>new Ct),o=Array.from({length:4},()=>new le),l=fa(`uniform sampler2D a,b,c_;uniform vec4 g[4];uniform vec2 h[4];float sh(vec2 w,vec4 g,vec2 h,int k){vec2 d=w-g.xy;float C=cos(g.z),S=sin(g.z);d=vec2(d.x*C+d.y*S,-d.x*S+d.y*C)/g.w;d=d*.5+.5;if(d.x<.0||d.y<.0||d.x>1.||d.y>1.)return 0.;float e=smoothstep(0.,.06,d.x)*smoothstep(1.,.94,d.x)*smoothstep(0.,.06,d.y)*smoothstep(1.,.94,d.y),s=0.;for(int i=0;i<12;i++){float n=float(i)*2.39996;vec2 o=vec2(cos(n),sin(n))*sqrt((float(i)+.5)/12.)*h.x;vec2 u=d+o;s+=k==0?texture2D(a,u,h.y).r:k==1?texture2D(b,u,h.y).r:texture2D(c_,u,h.y).r;}return s/12.*e;}
float ln(float v,float t,float f){return smoothstep(t+f,t,abs(v));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 w=(uv-.5)*vec2(asp,1.)*2.;vec2 z=w+vec2(0.,(.5-p)*1.1);float f=2.4/R.y;
 vec3 c=vec3(.909,.931,.918);c+=.03*exp(-dot(w-vec2(-.5,.7),w-vec2(-.5,.7))*.9)-.018*smoothstep(.2,1.8,length(w-vec2(.4,-.5)));
 vec2 r=vec2(z.x*.966+z.y*.259,z.y*.966-z.x*.259);float bd=floor(r.y*7.);c+=(h21(vec2(floor(r.x*1.1+h21(vec2(bd,1.))*3.),bd))-.5)*.013;c-=.016*smoothstep(f*7.,0.,abs(fract(r.y*7.)-.5)-.5+f*7.)*.6;c+=(fbm(vec2(r.x*3.,r.y*60.))-.47)*.012;
 float m=ln(length(r-vec2(.55,-.1))-.62,.012,f)+ln(r.x-.55,.012,f);c=mix(c,vec3(1.,.80,.2),min(1.,m)*.36);c=mix(c,vec3(.05,.42,.4),ln(r.y-.86,.009,f)*.34);c=mix(c,vec3(.81,.24,.12),ln(r.x+1.28,.009,f)*.26);
 float gl=exp(-pow((z.x*.8-z.y*.35+.35),2.)*2.2);c+=vec3(.03,.028,.02)*gl;
 float s=0.;s=max(s,sh(w,g[0],h[0],0)*.25);s=max(s,sh(w,g[1],h[1],1)*.24);s=max(s,sh(w,g[2],h[2],2)*.22);s=max(s,sh(w,g[3],h[3],0)*.17);c=mix(c,vec3(.10,.23,.24),s);gl_FragColor=vec4(dith(c),1.);}`,{a:{value:t[0]},b:{value:t[1]},c_:{value:t[2]},g:{value:a},h:{value:o}}),c=[[-.62,-.1,.62,.3,.4,.3,.012,0],[.5,.15,.42,-.46,2,.16,.006,0],[.75,-.35,.8,.24,4,.4,.028,1.5],[-.3,.5,.95,-.19,1,.54,.05,2.6]];return{ready:l.ready,draw(u,d,h,m){let g=u/d;c.forEach(([_,f,p,x,y,M,T,S],v)=>{let w=h*x+y,P=1+.08*zt(h*.5+v),C=p*P,D=Ci(1,g/1.5);a[v].set(_*g*.62+Rs(w)*C*D+zt(h*.11+v)*.12,f+zt(w)*C*.8+(m-.5)*.5,M1(Rs(w)*.8*x,-zt(w)*D*x)-ai/2,M*sn(.72,1,Yn(g/1.6))),o[v].set(T,S)}),l.draw(u,d,h,m)}}}};es.plan={bg:"#f1f4f0",flat:!0,init(){let n=[],e=(p,x={})=>{let y=0;for(let M=1;M<p.length;M++)y+=v1(p[M][0]-p[M-1][0],p[M][1]-p[M-1][1]);n.push({P:p,l:y,w:1,...x})},t=(p,x,y,M=0,T=2*ai,S=40)=>Array.from({length:S+1},(v,w)=>{let P=sn(M,T,w/S);return[p+Rs(P)*y,x+zt(P)*y]}),i=[],s=(p,x=1)=>{let y=So(p),M=y<78?13.4:sn(13.4,8,(y-78)/40),T=y<78?0:sn(0,2.1,(y-78)/40),S=y>112?Math.sqrt(Qi(.02,1-((y-112)/6)**2)):1;return[p,T+(M-M*S)*.6+M*S*x]},r=Array.from({length:119},(p,x)=>-118+x*2),a=0,o=(p,x)=>p.map(([y,M])=>[y,M+x]);e(o(r.map(p=>s(p,0)),a),{w:1.7}),e(o(r.map(p=>s(p,1)),a),{w:1.7}),e(o(r.map(p=>s(p,.28)),a),{w:1});for(let p=0;p<=34;p++)for(let x of[1,-1]){let y=x*(p*3.4+.4);So(y)<117&&e([s(y,0),s(y,1)],{w:.8})}e([[0,-31],[0,100]],{w:.8,dash:[7,2,1.4,2]}),e([[-1.2,-8],[-1.2,17],[-.6,88],[.6,88],[1.2,17],[1.2,-8],[.9,-25],[0,-27],[-.9,-25],[-1.2,-8]],{w:1.4}),e([[-22,79],[-22,85],[-20,87],[20,87],[22,85],[22,79],[19,77.6],[-19,77.6],[-22,79]],{w:1.4});for(let p=-6;p<=6;p++)e([[p*3.3,77.6],[p*3.3,87]],{w:.7});let l=p=>{let x=So(p);return-(x<78?3.2*x/78:3.2+12.3*(x-78)/40)},c=118;e(r.map(p=>[p,c+l(p)]),{w:1.7}),e(r.map(p=>[p,c+l(p)+1.1]),{w:1}),e(t(0,c+2.6,1.7),{w:1.3}),e([[-122,c+2],[122,c+2]],{w:.7,dash:[2.4,2.4]});let u=p=>{let y=.375*(.2969*Math.sqrt(p)-.126*p-.3516*p*p+.2843*p**3-.1036*p**4),M=p<.4?.055/.16*(.8*p-p*p):.055/.36*(.2+.8*p-p*p);return[M+y,M-y]},d=-112,h=62,m=78;for(let p of[0,1])e(Array.from({length:50},(x,y)=>{let M=(y/49)**1.6;return[d+M*m,h-u(M)[p]*m]}),{w:1.8});for(let p of[.27,.3])e([[d+p*m,h-u(p)[0]*m],[d+p*m,h-u(p)[1]*m]],{w:1.4});for(let[p,x]of[[.15,1.7],[.43,2.1],[.56,1.8],[.69,1.4]])e(t(d+p*m,h-(u(p)[0]+u(p)[1])/2*m,x),{w:1});e([[d-3,h],[d+m+3,h]],{w:.7,dash:[2,2]});let g=(p,x,y,M,T)=>{e([[p,T],[p,y+1.6]],{w:.7}),e([[x,T],[x,y+1.6]],{w:.7}),e([[p,y],[x,y]],{w:.8,arr:1}),i.push([(p+x)/2,y-1.4,M])};g(-118,118,-38,"2360",2),g(0,78,-17,"780",0),g(-118,-78,-17,"400",0),g(d,d+m,h+11,"134",h+2),e([[121,c],[121,c-15.5]],{w:.8,arr:1}),i.push([126.5,c-6.6,"155"]),i.push([d+m/2,h-17,"F1A · 1 : 1"]),e([[62,58],[118,58],[118,84],[62,84],[62,58]],{w:1.4}),e([[62,67],[118,67]],{w:.8}),e([[62,76],[118,76]],{w:.8}),e([[94,67],[94,84]],{w:.8}),i.push([90,64.6,"AK SOMBOR",1.15],[78,73.6,"F1A"],[106,73.6,"1 : 5"],[78,82.4,"min. 410 g"],[106,82.4,"32–34 dm²"]);let _=n.reduce((p,x)=>p+x.l**.6,0),f=0;return n.forEach(p=>{p.a=f/_,f+=p.l**.6,p.b=f/_}),{draw2(p,x,y,M,T,S,v){p.fillStyle="#f1f4f0",p.fillRect(0,0,x,y);let w=Ci(x/262,y/184)*(x<y?1.55:1),P=x*(x<y?.56:.5),C=y*(x<y?.4:sn(.55,.24,er(0,1,S))),D=5*w;p.lineWidth=M*.6;for(let[O,H]of[[D,.05],[D*5,.11]]){p.strokeStyle=`rgba(17,75,74,${H})`,p.beginPath();for(let z=P%O;z<x;z+=O)p.moveTo(z,0),p.lineTo(z,y);for(let z=C%O;z<y;z+=O)p.moveTo(0,z),p.lineTo(x,z);p.stroke()}let F=Yn(v*1.25),U=.8;p.lineCap="round",p.lineJoin="round";let G=null;for(let O of n){let H=Yn((F*1.06-O.a)/Qi(O.b-O.a,.02));if(H<=0)continue;p.strokeStyle=`rgba(14,62,66,${U})`,p.lineWidth=O.w*M*.95,p.setLineDash(O.dash?O.dash.map(q=>q*w):[]);let z=O.l*H;p.beginPath(),p.moveTo(P+O.P[0][0]*w,C+O.P[0][1]*w);let Z=O.P[0];for(let q=1;q<O.P.length&&z>0;q++){let $=O.P[q-1],se=O.P[q],de=v1(se[0]-$[0],se[1]-$[1])||1e-6,Se=Ci(1,z/de);Z=[sn($[0],se[0],Se),sn($[1],se[1],Se)],p.lineTo(P+Z[0]*w,C+Z[1]*w),z-=de}if(p.stroke(),H<1&&(G=Z),O.arr&&H===1){p.setLineDash([]);let[q,$]=O.P,se=M1($[1]-q[1],$[0]-q[0]);p.beginPath();for(let[de,Se]of[[q,1],[$,-1]])for(let Q of[.3,-.3])p.moveTo(P+de[0]*w,C+de[1]*w),p.lineTo(P+(de[0]+Rs(se+Q)*3*Se)*w,C+(de[1]+zt(se+Q)*3*Se)*w);p.stroke()}}p.setLineDash([]),p.fillStyle=`rgba(14,62,66,${U*er(.7,.95,F)})`,p.textAlign="center",i.forEach(([O,H,z,Z=1])=>{p.font=`600 ${3.7*Z*w}px Commissioner,sans-serif`,p.fillText(S1(z),P+O*w,C+H*w)}),G&&(p.fillStyle="#cf2f14",p.beginPath(),p.arc(P+G[0]*w,C+G[1]*w,2.6*M,0,7),p.fill())}}}};es.balza={bg:"#f1e3c4",flat:!0,init(){let n=null,e=0,t=0,i=(a,o,l)=>c=>{let u=5*l*(.2969*Math.sqrt(c)-.126*c-.3516*c*c+.2843*c**3-.1036*c**4),d=c<o?a/o**2*(2*o*c-c*c):a/(1-o)**2*(1-2*o+2*o*c-c*c);return[d+u,d-u]},s=i(.06,.4,.09),r=(a,o,l)=>{let c=[];for(let h=0;h<=46;h++){let m=(1-h/46)**2;c.push([a+m*l,o-s(Qi(0,m))[0]*l])}for(let h=1;h<=46;h++){let m=(h/46)**2;c.push([a+m*l,o-s(m)[1]*l])}let u=[[.15,.021],[.43,.027],[.56,.024],[.69,.018]].map(([h,m])=>Array.from({length:33},(g,_)=>{let f=_/32*2*ai;return[a+h*l+Rs(f)*m*l,o-(s(h)[0]+s(h)[1])/2*l+zt(f)*m*l]})),d=[.3-.012,.3+.012].map(h=>[[a+h*l,o-s(h)[0]*l],[a+h*l,o-s(h)[0]*l+.022*l]]);return[...u,...d,c]};return{draw2(a,o,l,c,u,d,h){if(!n||So(e-o)>2||So(t-l)>60){n=document.createElement("canvas"),n.width=e=o,n.height=t=l;let y=n.getContext("2d"),M=iS(911);y.fillStyle="#f0e1c0",y.fillRect(0,0,o,l);let T=210*c;for(let S=0,v=0;S<l;S+=T,v++)y.fillStyle=`rgba(${v%2?"255,246,222":"214,180,122"},${.12+M()*.16})`,y.fillRect(0,S,o,T),y.fillStyle="rgba(120,84,40,.22)",y.fillRect(0,S,o,c),y.fillStyle="rgba(255,250,232,.5)",y.fillRect(0,S+c,o,c);for(let S=0;S<o*l/(c*c)/420;S++){let v=M()*o-60,w=M()*l,P=(30+M()*260)*c;y.strokeStyle=`rgba(${M()<.3?"255,250,230":"140,98,48"},${.05+M()*.13})`,y.lineWidth=(.5+M()*.9)*c,y.beginPath(),y.moveTo(v,w),y.quadraticCurveTo(v+P/2,w+(M()-.5)*5*c,v+P,w+(M()-.5)*3*c),y.stroke()}}a.drawImage(n,0,0,o,l);let m=Qi(o*.74,300*c),g=m*.2,_=Qi(3,ha(l/g)),f=Yn((h-.12)*1.35)*_,p=o*.2,x=null;for(let y=0;y<_;y++){let M=Yn(f-y);if(M<=0)break;let T=r(p+(y%2?o*.05:0),g*(y+.72),m*(1-y*.018)),S=T.reduce((w,P)=>w+P.length,0),v=M*S;a.lineJoin="round";for(let w of T){if(v<=0)break;let P=Ci(w.length,v);v-=w.length;for(let[C,D,F]of[[1.3*c,"rgba(255,252,238,.6)",1.4*c],[0,"rgba(94,54,20,.25)",1.35*c]]){a.strokeStyle=D,a.lineWidth=F,a.beginPath();for(let U=0;U<ha(P);U++)U?a.lineTo(w[U][0],w[U][1]+C):a.moveTo(w[0][0],w[0][1]+C);if(P<w.length&&P>=1){let U=w[ha(P)-1],G=w[Ci(w.length-1,ha(P))],O=P%1;x=[sn(U[0],G[0],O),sn(U[1],G[1],O)],a.lineTo(x[0],x[1]+C)}a.stroke()}}}if(x){let y=26*c*(1+.12*zt(u*31)),M=a.createRadialGradient(x[0],x[1],0,x[0],x[1],y);M.addColorStop(0,"rgba(255,255,255,1)"),M.addColorStop(.12,"rgba(255,196,90,.9)"),M.addColorStop(.4,"rgba(255,120,30,.28)"),M.addColorStop(1,"rgba(255,120,30,0)"),a.fillStyle=M,a.fillRect(x[0]-y,x[1]-y,y*2,y*2);for(let T=0;T<7;T++){let S=(u*.55+T/7)%1;a.fillStyle=`rgba(120,96,70,${.09*(1-S)})`,a.beginPath(),a.arc(x[0]+zt(T*2.3+u)*9*c*S+S*16*c,x[1]-S*74*c,(3+S*17)*c,0,7),a.fill()}}}}}};var Er=[],$l=0,Pp=0,A1=0,Jl=sa?1.1:1.4,Zl=0,jl=qn,Rp=0,Mo=()=>innerHeight;function lS(n,e){let t=n.cv.getBoundingClientRect(),i=n.sec.getBoundingClientRect();if(t.width<2||t.bottom<0||t.top>Mo())return;let s=Ci(devicePixelRatio||1,Jl),r=y1(t.width*s),a=y1(t.height*s);(n.cv.width!==r||n.cv.height!==a)&&(n.cv.width=r,n.cv.height=a);let o=i.height-Mo()>60?Yn(-i.top/(i.height-Mo())):Yn(.5-i.top/Mo()*.5),l=Yn((Mo()-i.top)/(Mo()*.35+i.height*.75)),c=qn?14:A1,u=n.cx;if(n.def.flat){n.sc.draw2(u,r,a,s,c,o,qn?1:l),n.cv.classList.add("on");return}nt&&((r>nt._w||a>nt._h)&&(nt._w=Qi(r,nt._w),nt._h=Qi(a,nt._h),nt.setSize(nt._w,nt._h,!1)),nt.setViewport(0,0,r,a),nt.setScissor(0,0,r,a),nt.setScissorTest(!0),n.sc.draw(r,a,c,o,e),u.drawImage(nt.domElement,0,nt._h-a,r,a,0,0,r,a),n.cv.classList.add("on"))}function Ip(n){if($l=0,ep(document.body)){$l=requestAnimationFrame(Ip);return}let e=Ci(.1,(n-Pp)/1e3||0);Pp=n,A1+=Ci(e,.05);let t=!1;for(let i of Er)if(i.on&&i.sc){t=!0;try{lS(i,e)}catch(s){console.warn("bg",i.name,s),i.on=!1,i.sc=null,i.bad=!0}}t&&(!jl&&e&&(Rp++,Zl=sn(Zl,e,.06),Rp>50&&(Zl>.045&&Jl>.5?(Jl*=.75,Rp=0):Zl>.09&&Jl<=.5&&(jl=!0))),jl||($l=requestAnimationFrame(Ip)))}function da(){!$l&&Er.some(n=>n.on&&n.sc)&&(Pp=performance.now(),$l=requestAnimationFrame(Ip))}async function b1(n){if(n.sc||n.bad||n.busy)return da();n.busy=!0,n.def.photo&&n.cv.parentNode.classList.add("foto-"+n.def.photo);try{if(!n.def.flat&&!sS())throw 0;let e=n.def.photo?await aS(n.def.photo):null;e&&(nt.initTexture(e),await Ji());let t=await n.def.init(e,n.cv);await t?.ready,n.sc=t,t||(n.bad=!0)}catch(e){n.bad=!0,e&&console.warn("bg",n.name,e.message||e)}n.busy=!1,da()}function E1(n={}){n.tr&&(S1=n.tr);let e=new IntersectionObserver(i=>i.forEach(s=>{let r=Er.find(a=>a.cv===s.target);r.on=s.isIntersecting,r.on&&b1(r)}),{rootMargin:"120px"}),t=new IntersectionObserver(i=>i.forEach(s=>{if(s.isIntersecting){t.unobserve(s.target);let r=Er.find(a=>a.cv===s.target);Ji().then(()=>b1(r))}}),{rootMargin:"110% 0px"});document.querySelectorAll("canvas[data-bg]").forEach(i=>{let s=es[i.dataset.bg];if(!s)return;let r={cv:i,def:s,name:i.dataset.bg,sec:i.closest("[data-bgs]")||i.closest("section"),cx:i.getContext("2d",{alpha:!1}),on:!1};Er.push(r),e.observe(i),t.observe(i)}),addEventListener("scroll",()=>{jl&&da()},{passive:!0}),addEventListener("resize",da),document.fonts?.ready.then(da),document.addEventListener("visibilitychange",da)}var C1=()=>({Q:Jl,slow:Zl,still:jl,L:Er,R:nt});var R1={three:{Quaternion:rn,BufferGeometry:It,Matrix4:ot,PerspectiveCamera:tn,Line:Or,Float32BufferAttribute:ut,LineBasicMaterial:lr,BufferAttribute:cn,MeshBasicMaterial:fn,EqualStencilFunc:uf,IncrementStencilOp:cf,DoubleSide:Lt,Mesh:ht,SkinnedMesh:Zo,DetachedBindMode:Mu,Group:Et,Box3:gn,PlaneGeometry:Jt,MeshLambertMaterial:Bs,ConeGeometry:il,CanvasTexture:ci,SRGBColorSpace:mn,CylinderGeometry:cr,MeshStandardMaterial:yn,RingGeometry:dl,TorusGeometry:pl,MeshPhysicalMaterial:Os,BoxGeometry:Di,Shape:zn,ExtrudeGeometry:Mi,CapsuleGeometry:tl,Points:Jo,PointsMaterial:qa,Euler:Ln,OrthographicCamera:ks,WebGLRenderTarget:kn,LinearMipmapLinearFilter:Ui,Color:Ze,Object3D:dn,Sphere:fi,Frustum:ls,InstancedMesh:Fr,SphereGeometry:pn,ShaderMaterial:Nn,Vector4:Ct,InstancedBufferGeometry:Vr,InstancedBufferAttribute:os,Scene:Tn,FogExp2:qo,LinearFilter:Bn,BackSide:An,HalfFloatType:wi,RepeatWrapping:ar,HemisphereLight:us,DirectionalLight:pi,Vector2:le,DodecahedronGeometry:sl,PMREMGenerator:ms,AdditiveBlending:Xr,Vector3:B,Texture:wn,NoColorSpace:Ti,Bone:Wa,Skeleton:$o,DynamicDrawUsage:Al,Sprite:Ko,SpriteMaterial:Ha,Raycaster:Hr},bgu:{mergeGeometries:gh},core:{coarse:sa,V:De,gl:$i,fit:Js,loop:As,flat:js,spin:Uh,ease:kl,compile:br},geo:{clamp:qt,lerp:Fe,V:De},quality:{level:Zt,world:kg,aa:zg,dens:Bl,shadow:Gg,onQuality:ia,Meter:na,Pace:ta},kvalitet:{qualityMenu:Vl,notice:vo},tier:{dress:_o,cluster:ip,clusterAll:Bh,sunce:Oh,tint:Fh}};window.AKS3={pozadine:E1,bgText:w1,bgState:C1,...fp,...gp,...xp,flat:js,gl:$i,env:$s,sun:ra,model:Nh,KOD:Wg,count:xo,A:nn,loop:As,fit:Js,$:R1};})();
